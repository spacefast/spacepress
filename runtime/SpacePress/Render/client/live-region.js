// `<Live>` regions in the browser (targeted fragment patching). Each region carries its first
// answer (`data-sp-live-seed`: the URL it was asked for, its token and the kinds it read). The
// page's shared normalized `@spacepress/client` subscribes to each region with those kinds as its
// dependencies, so an SSE invalidation, `_sync` revision bump, or client mutation refreshes ONLY
// the affected region. Changed HTML is morphed directly into `[data-sp-live="<id>"]` in place —
// never cloning `document.documentElement` or running a full-document router navigation — while
// preserving hydrated `[data-wp-interactive]` island nodes and user-edited form inputs.
import { createClient, pageRead } from "@spacepress/client";

const PAGE_CLIENT = Symbol.for("sp/pageClient");

const client = (globalThis[PAGE_CLIENT] ??= createClient((() => {
  try {
    const nonce = JSON.parse(
      document.querySelector('script[type="application/json"][id="wp-script-module-data-@spacepress/client"]')?.textContent || "{}",
    ).nonce;
    return typeof nonce === "string" ? { nonce, wordpress: true } : {};
  } catch {
    return {};
  }
})()));

const html = new Map(); // region id -> last normalized HTML applied to the region
const islandSnapshots = new WeakMap(); // live interactive island root -> initial server-rendered data-wp-context
const serverIslands = new WeakMap(); // component island root -> its HTML in the last server answer applied
let islandEpoch = 0;

// `<Link>` and `<form action>` carry the router's directives, which makes each one an island root.
// They hold no client state: their address, fields and text are the server's, so they are patched
// like any other element.
const isRouterElement = (el) => el.getAttribute("data-wp-interactive") === "sp/router";

// Pairs each component island under `root` with its HTML in the answer `incomingRoot`, in order.
function rememberIslands(root, incomingRoot) {
  const queues = new Map();
  for (const el of root.querySelectorAll("[data-wp-interactive]")) {
    if (isRouterElement(el)) continue;
    const key = islandIdentityKey(el, islandContext(el));
    if (queues.has(key)) queues.get(key).push(el);
    else queues.set(key, [el]);
  }
  for (const el of incomingRoot.querySelectorAll("[data-wp-interactive]")) {
    if (isRouterElement(el)) continue;
    const kept = queues.get(islandIdentityKey(el, el.getAttribute("data-wp-context")))?.shift();
    if (kept) serverIslands.set(kept, el.outerHTML);
  }
}

// A form's own fields. One inside a component in the form is that component's to keep.
const editableFields = (form) => [...form.querySelectorAll("input, textarea, select")].filter((el) => {
  const island = el.closest("[data-wp-interactive]");
  return el.type !== "hidden" && (!island || island === form || !form.contains(island));
});

// The record a form acts on: where it posts and the hidden fields its author wrote. The runtime's own
// (`_sp_form` counts forms down the page) and WordPress's nonce say nothing about the record.
function formRecord(form) {
  const hidden = [...form.querySelectorAll('input[type="hidden"]')]
    .filter((el) => !/^_(sp_|wp)/.test(el.name))
    .map((el) => [el.name, el.getAttribute("value")]);
  return JSON.stringify([form.getAttribute("action"), hidden]);
}

// What a field holds now, and what the server gave it.
function fieldState(el) {
  if (el.tagName === "SELECT") {
    const values = (on) => JSON.stringify([...el.options].filter(on).map((o) => o.value));
    return { now: values((o) => o.selected), served: values((o) => o.defaultSelected) };
  }
  if (el.type === "checkbox" || el.type === "radio") return { now: el.checked, served: el.defaultChecked };
  return { now: el.value, served: el.defaultValue };
}

// Gives `el` the server's own state from its counterpart in the answer, then what was typed, if any.
function setField(el, from, typed) {
  if (el.tagName === "SELECT") {
    const chosen = typed === undefined ? null : JSON.parse(typed);
    [...el.options].forEach((o, i) => { o.defaultSelected = from.options[i]?.defaultSelected ?? false; });
    [...el.options].forEach((o, i) => { o.selected = chosen ? chosen.includes(o.value) : (from.options[i]?.selected ?? false); });
  } else if (el.type === "checkbox" || el.type === "radio") {
    el.defaultChecked = from.defaultChecked;
    el.checked = typed ?? from.defaultChecked;
  } else {
    el.defaultValue = from.defaultValue;
    const value = typed ?? from.defaultValue;
    if (el.value !== value) el.value = value;
  }
}

/**
 * Rows are patched by position, so once one goes, a form element can belong to the next record, and
 * the router's diff leaves a field's default behind. Call this before a patch, and the function it
 * returns after, with the answer that was applied: every form's fields then hold what the server sent
 * for its record, and what the visitor typed, with their focus, stays with the record they typed it
 * for. Typed text gives way when the server sent that field something new and they have left it.
 */
function holdDrafts(target) {
  const drafts = new Map(); // record -> the fields of each form that acts on it, in order
  const focused = target.contains(document.activeElement) ? document.activeElement : null;
  const files = new Map(); // file field -> its form's record; a chosen file can't be moved
  for (const form of target.querySelectorAll("form")) {
    const record = formRecord(form);
    const fields = editableFields(form).map((el) => {
      if (el.type === "file") files.set(el, record);
      const { now, served } = fieldState(el);
      const range = el === focused && typeof el.selectionStart === "number" ? [el.selectionStart, el.selectionEnd] : null;
      return { name: el.name, type: el.type, now, served, edited: now !== served, focused: el === focused, range };
    });
    if (drafts.has(record)) drafts.get(record).push(fields);
    else drafts.set(record, [fields]);
  }
  const inField = !!focused?.closest("form") && focused.matches("input, textarea, select");
  return (now, answer) => {
    const answers = new Map(); // record -> the answer's forms that act on it, in order
    for (const form of answer.querySelectorAll("form")) {
      const record = formRecord(form);
      if (answers.has(record)) answers.get(record).push(form);
      else answers.set(record, [form]);
    }
    let focus = null;
    for (const form of now.querySelectorAll("form")) {
      const record = formRecord(form);
      const held = drafts.get(record)?.shift();
      const served = answers.get(record)?.shift();
      const theirs = served ? editableFields(served) : [];
      editableFields(form).forEach((el, i) => {
        const from = theirs[i];
        if (!from || from.name !== el.name || from.type !== el.type) return;
        const was = held?.[i]?.name === el.name && held[i].type === el.type ? held[i] : null;
        if (was?.focused) focus = [el, was.range];
        if (el.type === "file") {
          if (files.has(el) && files.get(el) !== record) el.value = "";
          return;
        }
        const keep = was?.edited && (was.focused || was.served === fieldState(from).served);
        setField(el, from, keep ? was.now : undefined);
      });
    }
    if (focus && (focus[0] !== document.activeElement || focus[1])) {
      focus[0].focus({ preventScroll: true });
      if (focus[1]) focus[0].setSelectionRange(...focus[1]);
    } else if (!focus && inField && focused === document.activeElement) {
      focused.blur(); // Its record left: typing on would go to another one.
    }
  };
}

// Shared with client/router.js's form submit (the same object, whichever module runs first).
const forms = (globalThis[Symbol.for("sp/forms")] ??= {
  pending: 0,
  idle: Promise.resolve(),
  ticket: 0,
  last: 0,
  renders: 0,
  living: false,
  live: Promise.resolve(),
  navigations: 0,
});

function snapshotIslands(root, overwrite = false) {
  if (!root || typeof root.querySelectorAll !== "function") return;
  for (const el of root.querySelectorAll("[data-wp-interactive]")) {
    if (overwrite || !islandSnapshots.has(el)) {
      islandSnapshots.set(el, el.getAttribute("data-wp-context"));
    }
  }
}

// An island root's initial server-rendered context: the snapshot taken when it was first seen.
function islandContext(el) {
  return islandSnapshots.has(el) ? islandSnapshots.get(el) : el.getAttribute("data-wp-context");
}

// The hydrated island roots under `root`, by identity key, each as { ns, ctx, tagName }.
function existingIslands(root) {
  snapshotIslands(root);
  const existing = new Map();
  for (const el of root.querySelectorAll("[data-wp-interactive]")) {
    const ctx = islandContext(el);
    const key = islandIdentityKey(el, ctx);
    const list = existing.get(key);
    const info = { el, ns: el.getAttribute("data-wp-interactive"), ctx, tagName: el.tagName };
    if (list) list.push(info);
    else existing.set(key, [info]);
  }
  return existing;
}

// Whether the incoming island `el` keeps an existing island (taking it from `existing`): same
// identity, tag, namespace and context.
function keepsIsland(existing, el) {
  const nextCtx = el.getAttribute("data-wp-context");
  const queue = existing.get(islandIdentityKey(el, nextCtx));
  const match = queue && queue.length > 0 ? queue.shift() : null;
  return !!match && match.tagName === el.tagName && match.ns === el.getAttribute("data-wp-interactive") && match.ctx === nextCtx;
}

function baseWpKey(el) {
  const raw = el.getAttribute("data-wp-key");
  if (!raw) return null;
  const cleaned = raw.replace(/(?:^|::)sp-live-\d+$/, "");
  return cleaned || null;
}

function islandIdentityKey(el, contextValue) {
  if (el.id) return `id:${el.id}`;
  const wpKey = baseWpKey(el);
  if (wpKey) return `wp:${wpKey}`;
  const ns = el.getAttribute("data-wp-interactive") ?? "";
  return `island:${el.tagName}:${ns}:${contextValue ?? ""}`;
}

/**
 * Whether a component island that stays now has other server-rendered content: the same component
 * and props, around another row's text. Its live DOM is Preact's, so the router's diff brings the
 * content in and keeps the component's state. Until an answer has been applied, what the server
 * last sent for it isn't known, and the diff decides.
 */
function islandContentChanged(target, incomingRoot) {
  const existing = existingIslands(target);
  return [...incomingRoot.querySelectorAll("[data-wp-interactive]")].some((el) => {
    const kept = existing.get(islandIdentityKey(el, el.getAttribute("data-wp-context")))?.shift();
    return !!kept && !isRouterElement(el) && serverIslands.get(kept.el) !== el.outerHTML;
  });
}

/**
 * Inspect whether applying `incomingRoot` into `target` inserts a brand-new `[data-wp-interactive]`
 * island root or changes `data-wp-context` (or namespace) on an existing hydrated island root.
 * When false, targeted in-place DOM morphing handles the update with zero router overhead.
 */
export function needsIslandHydration(target, incomingRoot) {
  if (!target || !incomingRoot || typeof incomingRoot.querySelectorAll !== "function") return false;
  const incomingIslands = [...incomingRoot.querySelectorAll("[data-wp-interactive]")];
  if (incomingIslands.length === 0) return false;
  const existing = existingIslands(target);
  return incomingIslands.some((el) => !keepsIsland(existing, el));
}

function nodeKey(node) {
  if (!node || node.nodeType !== 1) return null;
  if (node.id) return `id:${node.id}`;
  const liveId = node.getAttribute("data-sp-live");
  if (liveId) return `live:${liveId}`;
  const wpKey = baseWpKey(node);
  if (wpKey) return `wp:${wpKey}`;
  const interactive = node.getAttribute("data-wp-interactive");
  if (interactive) {
    return `island:${node.tagName}:${interactive}:${islandContext(node) ?? ""}`;
  }
  return null;
}

function syncAttributes(current, incoming) {
  // router.js marks a link it prefetches itself, so WordPress's speculation rules leave it alone.
  const prefetched = isRouterElement(incoming) && current.classList.contains("no-prefetch");
  for (const attr of [...current.attributes]) {
    if (!incoming.hasAttribute(attr.name)) {
      // Preserve runtime-only markers like `data-sp-pending` when absent on server.
      if (attr.name === "data-sp-pending") continue;
      current.removeAttribute(attr.name);
    }
  }
  for (const attr of [...incoming.attributes]) {
    if (current.getAttribute(attr.name) !== attr.value) {
      current.setAttribute(attr.name, attr.value);
    }
  }
  if (prefetched) current.classList.add("no-prefetch");
}

function morphElement(current, incoming) {
  // Hydrated Interactivity API island roots keep their live DOM node, signals, and context untouched
  // when the island namespace and initial SSR context are unchanged.
  if (
    current.hasAttribute("data-wp-interactive") &&
    !isRouterElement(current) &&
    current.getAttribute("data-wp-interactive") === incoming.getAttribute("data-wp-interactive")
  ) {
    const initialContext = islandContext(current);
    const nextContext = incoming.getAttribute("data-wp-context");
    if (initialContext === nextContext) {
      return;
    }
    islandSnapshots.set(current, nextContext);
  }

  // Preserve user-typed text in <textarea> when the server rendered identical default content.
  if (current.tagName === "TEXTAREA" && incoming.tagName === "TEXTAREA") {
    const prevDefault = current.defaultValue;
    const nextDefault = incoming.textContent ?? "";
    syncAttributes(current, incoming);
    if (prevDefault !== nextDefault) {
      current.defaultValue = nextDefault;
      if (document.activeElement !== current) current.value = nextDefault;
    }
    return;
  }

  // Preserve user-typed text / checked state in <input> unless server changed default value/checked.
  if (current.tagName === "INPUT" && incoming.tagName === "INPUT") {
    const prevDefaultVal = current.getAttribute("value");
    const nextDefaultVal = incoming.getAttribute("value");
    const prevDefaultChecked = current.hasAttribute("checked");
    const nextDefaultChecked = incoming.hasAttribute("checked");
    syncAttributes(current, incoming);
    if (prevDefaultVal !== nextDefaultVal && nextDefaultVal !== null && document.activeElement !== current) {
      current.value = nextDefaultVal;
    }
    if (prevDefaultChecked !== nextDefaultChecked && document.activeElement !== current) {
      current.checked = nextDefaultChecked;
    }
    return;
  }

  syncAttributes(current, incoming);
  morphChildren(current, incoming);
}

function morphChildren(currentParent, incomingParent) {
  const incomingNodes = [...incomingParent.childNodes];
  const keyedExisting = new Map();
  for (const child of [...currentParent.childNodes]) {
    const key = nodeKey(child);
    if (key) {
      const list = keyedExisting.get(key);
      if (list) list.push(child);
      else keyedExisting.set(key, [child]);
    }
  }
  const incomingKeyCounts = new Map();
  for (const incoming of incomingNodes) {
    const key = nodeKey(incoming);
    if (key) incomingKeyCounts.set(key, (incomingKeyCounts.get(key) ?? 0) + 1);
  }

  let cursor = currentParent.firstChild;
  for (const incoming of incomingNodes) {
    const key = nodeKey(incoming);
    if (key) {
      const remaining = (incomingKeyCounts.get(key) ?? 1) - 1;
      if (remaining > 0) incomingKeyCounts.set(key, remaining);
      else incomingKeyCounts.delete(key);
    }
    const queue = key ? keyedExisting.get(key) : null;
    const match = queue && queue.length > 0 ? queue.shift() : null;

    if (match) {
      if (match.tagName === incoming.tagName && match.namespaceURI === incoming.namespaceURI) {
        if (match !== cursor) {
          currentParent.insertBefore(match, cursor);
        } else {
          cursor = cursor.nextSibling;
        }
        morphElement(match, incoming);
      } else {
        if (match === cursor) cursor = cursor.nextSibling;
        match.parentNode?.removeChild(match);
        const inserted = document.importNode ? document.importNode(incoming, true) : incoming;
        currentParent.insertBefore(inserted, cursor);
        if (inserted.nodeType === 1) snapshotIslands(inserted);
      }
      continue;
    }

    if (!key) {
      // Remove any dead keyed node at the cursor so it neither blocks unkeyed reuse nor leaks.
      while (cursor) {
        const cursorKey = nodeKey(cursor);
        if (!cursorKey || incomingKeyCounts.has(cursorKey)) break;
        const next = cursor.nextSibling;
        currentParent.removeChild(cursor);
        cursor = next;
      }

      const cursorKey = cursor ? nodeKey(cursor) : null;
      if (cursor && !cursorKey && cursor.nodeType === incoming.nodeType) {
        if (cursor.nodeType === 3 || cursor.nodeType === 8) {
          if (cursor.nodeValue !== incoming.nodeValue) cursor.nodeValue = incoming.nodeValue;
          cursor = cursor.nextSibling;
          continue;
        }
        if (cursor.nodeType === 1 && cursor.tagName === incoming.tagName && cursor.namespaceURI === incoming.namespaceURI) {
          const next = cursor.nextSibling;
          morphElement(cursor, incoming);
          cursor = next;
          continue;
        }
      }
    }

    // Insert a brand-new node from the fragment (only this node, never cloning the document).
    const inserted = document.importNode ? document.importNode(incoming, true) : incoming;
    currentParent.insertBefore(inserted, cursor);
    if (inserted.nodeType === 1) snapshotIslands(inserted);
  }

  // Remove trailing nodes that no longer exist in the new region HTML.
  while (cursor) {
    const next = cursor.nextSibling;
    currentParent.removeChild(cursor);
    cursor = next;
  }
}

/** Patch ONLY the targeted `[data-sp-live]` element in place with updated fragment HTML. */
export function patchRegion(target, regionHtml) {
  const template = document.createElement("template");
  template.innerHTML = regionHtml;
  const needsHydration = needsIslandHydration(target, template.content);
  morphRegion(target, template.content);
  return { needsHydration };
}

// Morph an already-parsed fragment into the region (morphChildren imports nodes, so the fragment stays reusable).
function morphRegion(target, fragment) {
  snapshotIslands(target);
  morphChildren(target, fragment);
  snapshotIslands(target);
}

/**
 * Re-hydrate a `<Live>` update via `@wordpress/interactivity-router` when the update inserts a new
 * `[data-wp-interactive]` island root or changes `data-wp-context` on an existing island root.
 * Only top-level `[data-wp-router-region]` elements and `<head>` styles/data are serialized — never
 * cloning the whole document. Context-changed islands receive a fresh `data-wp-key`
 * so Preact unmounts the stale instance and hydrates a fresh one with the new server context.
 */
async function hydrateViaRouter(id, liveTarget, regionHtml) {
  const hostRegion = liveTarget.closest("[data-wp-router-region]");
  if (!hostRegion) return false;
  let router;
  try {
    router = await import("@wordpress/interactivity-router");
  } catch {
    return false;
  }
  if (!router?.actions?.navigate) return false;

  // Map existing hydrated island roots in the live target so context-changed islands get remounted.
  const existing = existingIslands(liveTarget);

  // Serialize only the `<head>` metadata the router inspects (title, stylesheets, interactivity data, router scripts).
  const headParts = [];
  for (const el of document.head?.querySelectorAll(
    'title, style, link[rel="stylesheet"], script[id="wp-script-module-data-@wordpress/interactivity"], script[type="module"][src][data-wp-router-options]',
  ) ?? []) {
    headParts.push(el.outerHTML);
  }

  // Clone only top-level `[data-wp-router-region]` containers so sibling regions stay intact.
  const topRegions = [...document.querySelectorAll("[data-wp-router-region]")].filter(
    (r) => !r.parentElement?.closest("[data-wp-router-region]"),
  );
  const bodyParts = [];
  for (const region of topRegions) {
    const copy = region.cloneNode(true);
    if (region === hostRegion) {
      const targetCopy = copy.querySelector(`[data-sp-live="${CSS.escape(id)}"]`);
      if (!targetCopy) return false;
      // Preserve live form values outside the updated `<Live>` region.
      const nowFields = [...region.querySelectorAll("input, textarea, option")];
      [...copy.querySelectorAll("input, textarea, option")].forEach((fieldCopy, i) => {
        const el = nowFields[i];
        if (!el || el.tagName !== fieldCopy.tagName || targetCopy.contains(fieldCopy) || liveTarget.contains(el)) return;
        if (el.tagName === "OPTION") fieldCopy.toggleAttribute("selected", el.selected);
        else if (el.tagName === "TEXTAREA") fieldCopy.textContent = el.value;
        else if (el.type === "checkbox" || el.type === "radio") fieldCopy.toggleAttribute("checked", el.checked);
        else if (el.type !== "file" && el.type !== "password") fieldCopy.setAttribute("value", el.value);
      });
      targetCopy.innerHTML = regionHtml;
      // Stamp a fresh `data-wp-key` on any inserted or context-changed island so Preact mounts a
      // fresh hydrated instance with the new server context rather than keeping stale client state.
      for (const el of targetCopy.querySelectorAll("[data-wp-interactive]")) {
        if (!keepsIsland(existing, el)) {
          const prevWpKey = baseWpKey(el);
          el.setAttribute("data-wp-key", `${prevWpKey ? `${prevWpKey}::` : ""}sp-live-${++islandEpoch}`);
        }
      }
      for (const el of copy.querySelectorAll("[data-sp-pending]")) {
        el.removeAttribute("data-sp-pending");
        if (el.tagName === "FORM") el.removeAttribute("aria-busy");
        else el.removeAttribute("disabled");
      }
      copy.querySelectorAll("[data-sp-form-error]").forEach((box) => box.remove());
    }
    bodyParts.push(copy.outerHTML);
  }

  const docHtml = `<!DOCTYPE html><html><head>${headParts.join("")}</head><body>${bodyParts.join("")}</body></html>`;
  await router.actions.navigate(window.location.href, {
    html: docHtml,
    force: true,
    replace: true,
    loadingAnimation: false,
    screenReaderAnnouncement: false,
  });
  const refreshed = document.querySelector(`[data-sp-live="${CSS.escape(id)}"]`);
  if (refreshed) snapshotIslands(refreshed, true);
  return true;
}

async function apply(id, region, again) {
  // Coordinate with in-flight form submits (client/router.js) so a stale region answer never
  // overwrites a form submit's fresher render.
  for (;;) {
    if (forms.pending > 0) {
      const seen = forms.renders;
      await forms.idle;
      if (forms.renders !== seen) {
        again();
        return;
      }
      continue;
    }
    if (forms.living) {
      await forms.live;
      continue;
    }
    break;
  }

  const target = document.querySelector(`[data-sp-live="${CSS.escape(id)}"]`);
  if (!target) return;

  forms.living = true;
  const run = (async () => {
    try {
      const template = document.createElement("template");
      template.innerHTML = region;
      const restoreDrafts = holdDrafts(target);
      if (needsIslandHydration(target, template.content) || islandContentChanged(target, template.content)) {
        const hydrated = await hydrateViaRouter(id, target, region);
        if (hydrated) {
          const refreshed = document.querySelector(`[data-sp-live="${CSS.escape(id)}"]`);
          if (refreshed) {
            restoreDrafts(refreshed, template.content);
            rememberIslands(refreshed, template.content);
          }
          return;
        }
      }
      morphRegion(target, template.content);
      restoreDrafts(target, template.content);
      rememberIslands(target, template.content);
    } finally {
      forms.living = false;
    }
  })();
  forms.live = run.catch(() => {});
  await run;
}

function watch(element) {
  const id = element.dataset.spLive;
  let seed;
  try {
    seed = JSON.parse(element.dataset.spLiveSeed ?? "null");
  } catch {
    return;
  }
  if (!seed) return;
  snapshotIslands(element);
  html.set(id, element.innerHTML);
  rememberIslands(element, element);
  let kinds = seed.kinds;
  let stop = () => {};
  const subscribe = (deps, initial) => {
    stop();
    stop = pageRead(client, seed.url, id, deps).subscribe((answer) => {
      // A region whose render now reads other kinds subscribes again with them as its dependencies.
      const next = answer.kinds ?? [];
      if (next.join("\n") !== kinds.join("\n")) {
        kinds = next;
        queueMicrotask(() => subscribe(kinds, undefined));
      }
      // Compare normalized inert fragment HTML so only a real change patches the DOM.
      const parsed = document.createElement("template");
      parsed.innerHTML = answer.html;
      if (parsed.innerHTML === html.get(id)) return;
      html.set(id, parsed.innerHTML);
      apply(id, answer.html, () => {
        const current = element.isConnected ? element : document.querySelector(`[data-sp-live="${CSS.escape(id)}"]`);
        html.set(id, current?.innerHTML ?? "");
        subscribe(kinds, undefined);
      });
    }, undefined, initial);
  };
  subscribe(kinds, seed.token ? { token: seed.token, data: { html: element.innerHTML, kinds } } : undefined);
}

if (typeof document !== "undefined" && typeof document.querySelectorAll === "function") {
  document.querySelectorAll("[data-sp-live][data-sp-live-seed]").forEach(watch);
}
