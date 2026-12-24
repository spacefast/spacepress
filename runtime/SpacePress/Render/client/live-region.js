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
const serverIslands = new WeakMap(); // component island root -> its element in the last server answer applied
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
    if (kept) serverIslands.set(kept, el);
  }
}

const FORM_ERROR = "data-sp-form-error"; // router.js's message on a form it couldn't send
const FIELDS = "input:not([type=hidden]), textarea, select";

// Whether `el` is the form's own, not part of a component inside the form.
const isOwn = (form, el) => {
  const island = el.closest("[data-wp-interactive]");
  return !island || island === form || !form.contains(island);
};

// Names for the record a form acts on. `exact` is where it posts, the hidden fields its author wrote and
// its named buttons. `about` keeps only the ones that name the record, for when the others change with
// it: its id, or without one everything that isn't a version or a status. The runtime's own fields
// (`_sp_form` counts forms down the page) and WordPress's nonce say nothing about it.
const NAMES_RECORD = /^(id|key|slug|uuid)$|[_-]id$|[a-z]I[dD]$/;
const CHANGES_WITH_IT = /version|revision|status|state|updated|modified|etag/i;
function formRecord(form) {
  const pairs = [...form.querySelectorAll('input[type="hidden"], button[name], input[type="submit"][name]')]
    .filter((el) => isOwn(form, el) && !/^_(sp_|wp)/.test(el.name))
    .map((el) => [el.name, el.getAttribute("value")]);
  const action = form.getAttribute("action");
  const ids = pairs.filter(([name]) => NAMES_RECORD.test(name));
  return {
    form,
    exact: JSON.stringify([action, pairs]),
    about: JSON.stringify([action, ids.length > 0 ? ids : pairs.filter(([name]) => !CHANGES_WITH_IT.test(name))]),
  };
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

const holdField = (el) => ({ el, name: el.name, type: el.type, ...fieldState(el) });

// Puts back what was typed into `el`, unless the server sent the field something new meanwhile.
function restoreField(el, from, was, reset) {
  const same = (a) => !!a && a.name === el.name && a.type === el.type;
  if (el.type === "file") {
    if (reset) el.value = ""; // a chosen file can't be moved
    return;
  }
  if (!same(from)) return;
  const keep = same(was) && was.now !== was.served && (was.focused || was.served === fieldState(from).served);
  if (keep || reset) setField(el, from, keep ? was.now : undefined);
}

/**
 * Rows are patched by position, so once one goes, a form element can belong to the next record. Call
 * this before a patch, and its `restore` after, with the answer applied: what the visitor typed, the
 * focus and a failed submit's message are then with the record they were about, or gone with it. `swapped`
 * says WordPress's router drew the region, which resets fields it redraws and takes a moment, so
 * typing in the meantime counts.
 */
function holdForms(target) {
  const focused = target.contains(document.activeElement) ? document.activeElement : null;
  const held = [...target.querySelectorAll("form")].map((form) => ({
    ...formRecord(form),
    fields: [...form.querySelectorAll(FIELDS)].map((el) => ({ ...holdField(el), focused: el === focused })),
    error: form.querySelector(`:scope > [${FORM_ERROR}]`),
    focus: focused ? [...form.elements].indexOf(focused) : -1,
  }));
  const loose = [...target.querySelectorAll(FIELDS)].filter((el) => !el.form).map(holdField);
  const caret = () => (typeof focused?.selectionStart === "number" ? [focused.selectionStart, focused.selectionEnd] : null);
  let range = caret();
  const address = focused && !focused.form ? focused.getAttribute("href") : null;
  const typing = (event) => {
    const was = [...held.flatMap((h) => h.fields), ...loose].find((f) => f.el === event.target);
    if (was) was.now = fieldState(was.el).now;
    if (event.target === focused) range = caret();
  };
  document.addEventListener("input", typing, true);
  const release = () => document.removeEventListener("input", typing, true);

  const restore = (now, answer, swapped) => {
    const forms = [...now.querySelectorAll("form")].map(formRecord);
    const left = new Set(held);
    const owner = new Map(); // a form now -> the held form about the same record
    const pair = (find) => {
      for (const now of forms) {
        const was = owner.has(now) ? undefined : find(now);
        if (!was) continue;
        owner.set(now, was);
        left.delete(was);
      }
    };
    const only = (list, about) => (list.filter((x) => x.about === about).length === 1 ? list.find((x) => x.about === about) : undefined);
    pair((f) => [...left].find((h) => h.form === f.form && h.exact === f.exact));
    pair((f) => [...left].find((h) => h.exact === f.exact));
    pair((f) => only(forms.filter((x) => !owner.has(x)), f.about) && only([...left], f.about));

    const served = [...answer.querySelectorAll("form")].map(formRecord);
    for (const f of forms) {
      const i = served.findIndex((x) => x.exact === f.exact);
      const from = i < 0 ? null : served.splice(i, 1)[0];
      const was = owner.get(f);
      // The element is another record's now, or the record has another element.
      const moved = was ? was.form !== f.form : held.some((h) => h.form === f.form);
      if (!from || !(moved || swapped)) continue;
      const theirs = [...from.form.querySelectorAll(FIELDS)];
      [...f.form.querySelectorAll(FIELDS)].forEach((el, n) => {
        // A component stays where it is on the page, and its fields with it.
        if (!moved || isOwn(f.form, el)) restoreField(el, theirs[n], was?.fields[n], moved);
      });
    }
    if (swapped) {
      const theirs = [...answer.querySelectorAll(FIELDS)].filter((el) => !el.form);
      loose.forEach((was, n) => { if (was.el.isConnected) restoreField(was.el, theirs[n], was, false); });
    }

    const about = new Map([...owner].map(([f, was]) => [was, f.form]));
    for (const h of held) if (h.error && h.error.parentNode !== (about.get(h) ?? null)) h.error.remove();
    for (const h of held) if (h.error && !h.error.isConnected) {
      const form = about.get(h);
      if (form && !form.hasAttribute("data-sp-pending")) form.append(h.error); // not one sent again since
    }

    const was = held.find((h) => h.focus >= 0);
    if (was ? about.get(was) === was.form : !address || focused.getAttribute("href") === address) return;
    const el = was ? about.get(was)?.elements[was.focus] : [...now.querySelectorAll("a[href]")].find((a) => a.getAttribute("href") === address);
    if (el) {
      el.focus({ preventScroll: true });
      if (range && typeof el.selectionStart === "number") el.setSelectionRange(...range);
    } else if (document.activeElement === focused) {
      focused.blur(); // Its record left: typing or pressing Enter would act on another one.
    }
  };
  return { restore, release };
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
  going: null,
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

// What a component's directives write: the attribute of a `data-wp-bind--x`, and `class` or `style`.
const isDriven = (el, name) =>
  name.startsWith("data-wp-") || el.hasAttribute(`data-wp-bind--${name}`) ||
  ((name === "class" || name === "style") && [...el.attributes].some((a) => a.name.startsWith(`data-wp-${name}--`)));

// The nodes the server wrote in `el`: not WordPress's comments, or router.js's message on a form.
const serverNodes = (el) => [...el.childNodes].filter((n) => n.nodeType !== 8 && !(n.nodeType === 1 && n.hasAttribute(FORM_ERROR)));

/**
 * Patches the server's content inside a component that stays (the same component and props, around
 * another record's text) and leaves what the component itself draws. `was` is the element in the last
 * answer: an attribute the server didn't change is left as the page has it. False when elements were
 * added or removed, which only WordPress's router can draw. With `write` off, only answers that.
 */
function patchComponent(live, was, next, write) {
  if (live.nodeName !== next.nodeName) return false;
  if (next.nodeType === 3) {
    if (write && live.nodeValue !== next.nodeValue) live.nodeValue = next.nodeValue;
    return true;
  }
  if (next.hasAttribute("data-sp-react-island")) return live.getAttribute("data-sp-props") === next.getAttribute("data-sp-props");
  if (write) {
    morphField(live, next, () => {
      if (isRouterElement(next)) return syncAttributes(live, next);
      for (const { name, value } of next.attributes) {
        if (!isDriven(next, name) && was?.getAttribute(name) !== value && live.getAttribute(name) !== value) live.setAttribute(name, value);
      }
      for (const { name } of was?.attributes ?? []) if (!next.hasAttribute(name) && !isDriven(next, name)) live.removeAttribute(name);
    });
  }
  const theirs = serverNodes(next);
  if (next.nodeName === "TEXTAREA" || next.hasAttribute("data-wp-text") || theirs.some((n) => n.nodeName === "TEMPLATE")) return true;
  const mine = serverNodes(live);
  const before = was ? serverNodes(was) : [];
  const known = before.length === theirs.length;
  return mine.length === theirs.length && theirs.every((n, i) =>
    patchComponent(mine[i], known && before[i].nodeName === n.nodeName ? before[i] : undefined, n, write));
}

// Whether a component that stays has other elements now, which only the router can draw.
function needsRedraw(target, incomingRoot) {
  const existing = existingIslands(target);
  return [...incomingRoot.querySelectorAll("[data-wp-interactive]")].some((el) => {
    const kept = existing.get(islandIdentityKey(el, el.getAttribute("data-wp-context")))?.shift();
    return !!kept && !isRouterElement(el) && !patchComponent(kept.el, serverIslands.get(kept.el), el, false);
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
  if (node.hasAttribute(FORM_ERROR)) return FORM_ERROR;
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

// Runs `sync` on an element's attributes, keeping a field's typed state. Whether it was such a field.
function morphField(current, incoming, sync) {
  // Preserve user-typed text in <textarea> when the server rendered identical default content.
  if (current.tagName === "TEXTAREA" && incoming.tagName === "TEXTAREA") {
    const prevDefault = current.defaultValue;
    const nextDefault = incoming.textContent ?? "";
    sync();
    if (prevDefault !== nextDefault) {
      current.defaultValue = nextDefault;
      if (document.activeElement !== current) current.value = nextDefault;
    }
    return true;
  }

  // Preserve user-typed text / checked state in <input> unless server changed default value/checked.
  if (current.tagName === "INPUT" && incoming.tagName === "INPUT") {
    const prevDefaultVal = current.getAttribute("value");
    const nextDefaultVal = incoming.getAttribute("value");
    const prevDefaultChecked = current.hasAttribute("checked");
    const nextDefaultChecked = incoming.hasAttribute("checked");
    sync();
    if (prevDefaultVal !== nextDefaultVal && nextDefaultVal !== null && document.activeElement !== current) {
      current.value = nextDefaultVal;
    }
    if (prevDefaultChecked !== nextDefaultChecked && document.activeElement !== current) {
      current.checked = nextDefaultChecked;
    }
    return true;
  }

  sync();
  return false;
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
      patchComponent(current, serverIslands.get(current), incoming, true);
      return;
    }
    islandSnapshots.set(current, nextContext);
  }

  if (morphField(current, incoming, () => syncAttributes(current, incoming))) return;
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
        if (cursorKey !== FORM_ERROR) currentParent.removeChild(cursor);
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
    if (nodeKey(cursor) !== FORM_ERROR) currentParent.removeChild(cursor);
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
  const held = holdForms(target);
  const run = (async () => {
    try {
      const template = document.createElement("template");
      template.innerHTML = region;
      const redraw = needsIslandHydration(target, template.content) || needsRedraw(target, template.content);
      if (redraw && forms.going) {
        // A clicked link's page is loading: the router would drop it for this one.
        const { pathname, search } = window.location;
        await forms.going;
        if (!target.isConnected || window.location.pathname !== pathname || window.location.search !== search) return;
      }
      const { scrollX, scrollY } = window;
      const swapped = redraw && (await hydrateViaRouter(id, target, region));
      const shown = swapped ? document.querySelector(`[data-sp-live="${CSS.escape(id)}"]`) : target;
      if (!shown) return;
      // The router goes to the address's fragment, as if the visitor had followed a link to it.
      if (swapped && window.location.hash) window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
      // The router compares with what it drew last, which misses a change patched in since then.
      morphRegion(shown, template.content);
      held.restore(shown, template.content, swapped);
      rememberIslands(shown, template.content);
    } finally {
      held.release();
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
  rememberIslands(element, element.cloneNode(true));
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
