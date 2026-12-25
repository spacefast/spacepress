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
let islandEpoch = 0;

// `<Link>` and `<form action>` carry the router's directives, which makes each one an island root.
// They hold no client state: their address, fields and text are the server's, so they are patched
// like any other element.
const isRouterElement = (el) => el.getAttribute("data-wp-interactive") === "sp/router";
const COMPONENTS = '[data-wp-interactive]:not([data-wp-interactive="sp/router"]), [data-sp-react-island]';
// A region that has had a component in it. Only the component knows what the visitor did with it, so such a
// region is patched by place, as if its rows had no `key` (Render/Live.php leaves it out there), and its links
// and forms stay as they are until WordPress's router draws them.
const mixed = new Set();
const isMixed = (id, ...roots) => {
  if (roots.some((root) => root.querySelector(COMPONENTS))) mixed.add(id);
  return mixed.has(id);
};
const FORM_ERROR = "data-sp-form-error"; // router.js's message on a form it couldn't send
const RUNTIME_FIELD = /^_(sp_|wp)/;

// A field can be named "elements", "id" or "closest", which hides the form's own.
const elementsOf = (form) => [...Object.getOwnPropertyDescriptor(HTMLFormElement.prototype, "elements").get.call(form)];
const closest = (el, selector) => Element.prototype.closest.call(el, selector);
const parentOf = (el) => Object.getOwnPropertyDescriptor(Node.prototype, "parentElement").get.call(el);
const childrenOf = (root) => [...Object.getOwnPropertyDescriptor(Node.prototype, "childNodes").get.call(root)].filter((node) => node.nodeType === 1);
const HIDES = /^(childNodes|classList|cloneNode|contains|firstChild|getAttribute|hasAttribute|insertBefore|isConnected|localName|namespaceURI|nextSibling|nodeType|nodeValue|parentElement|parentNode|querySelector|querySelectorAll|removeAttribute|removeChild|replaceWith|setAttribute|tagName)$/;
// Whether the patch can work on `form`. One with a field named like something the patch asks of an element
// is left as it is, as every form was before.
const isPlain = (form) => !elementsOf(form).some((el) => HIDES.test(el.name) || HIDES.test(el.getAttribute("id") ?? ""));
const formsIn = (root) => [...root.querySelectorAll("form")].filter(isPlain);

// What a field holds now, and what it held when the server's HTML was loaded. The browser fills in what
// the server left out: a select's first option, the middle of a range.
function fieldState(el) {
  if (el.tagName === "SELECT") {
    const options = [...el.options];
    const values = (list) => JSON.stringify(list.map((o) => o.value));
    const written = options.filter((o) => o.defaultSelected);
    const first = el.multiple || el.size > 1 ? [] : options.filter((o) => !o.disabled).slice(0, 1);
    return { now: values(options.filter((o) => o.selected)), served: values(written.length ? written : first) };
  }
  if (el.type === "file") return { now: el.value, served: "" };
  if (el.type === "checkbox" || el.type === "radio") return { now: el.checked, served: el.defaultChecked };
  if (el.value === el.defaultValue) return { now: el.value, served: el.value };
  const fresh = document.createElement("template");
  fresh.innerHTML = el.outerHTML;
  return { now: el.value, served: fresh.content.firstElementChild.value };
}

// Gives a field back what the server wrote in it.
function clear(el) {
  if (el.tagName === "SELECT") for (const o of el.options) o.selected = o.defaultSelected;
  else if (el.type === "checkbox" || el.type === "radio") el.checked = el.defaultChecked;
  else el.value = el.type === "file" ? "" : el.defaultValue;
}

// Whether the visitor has put something in `form` that isn't sent yet, or is about to: the cursor is in a
// field where `next`, the form in the answer, has another text. The server writes a text it refused back
// into the form, so then `next` says what the field was.
function isEdited(form, next) {
  const editable = (list) => list.filter((el) => /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) && el.type !== "hidden");
  const refused = form.getAttribute("data-sp-form-state") === "error";
  const theirs = editable([...next.querySelectorAll("input, textarea, select")]);
  return editable(elementsOf(form)).some((el, i) => {
    const { now, served } = fieldState(el);
    const other = theirs[i] ? fieldState(theirs[i]).served : served;
    return now !== (refused ? other : served) || (!refused && el === document.activeElement && other !== served);
  });
}

// What `form` is about: the values in it that the visitor can't change.
const names = (form) => elementsOf(form).filter((el) => /^(hidden|submit)$/.test(el.type) && el.name && !RUNTIME_FIELD.test(el.name)).map((el) => `${el.name}=${el.value}`).join("&");
const serverForms = new WeakMap(); // a kept form -> the form the server has in its place
let keptKeys = new WeakMap(); // a kept form, and its copy in the answer -> what pairs the two

// Each form in `target` with the one in its place in `answer`, if any. A place is the row by the author's
// `key`, the elements around with their ids, and the count there. A form's own id decides first, but it can
// name the newest record, so what is left is paired without it, and then by its row and the values it names:
// the row can have gone to another list.
function pairForms(target, answer) {
  const [mine, theirs] = [target, answer].map((root) => formsIn(root).map((form) => {
    const path = [rowKey(form), form.getAttribute("action")];
    for (let el = form.parentElement; el && !el.hasAttribute("data-sp-live"); el = parentOf(el)) path.push(`${el.tagName}#${el.getAttribute("id") ?? ""}`);
    return { form, place: path.join(" "), id: form.getAttribute("id") ?? "", row: path[0] && `${path[0].split("/")[0]} ${path[1]} ${names(form)}` };
  }));
  const pairs = new Map(mine.map(({ form }) => [form, undefined]));
  const taken = new Set();
  for (const name of [({ place, id }) => `${place} ${id}`, ({ place }) => place, ({ row }) => row]) {
    const queues = new Map();
    for (const one of theirs) if (!taken.has(one) && name(one)) queues.set(name(one), [...(queues.get(name(one)) ?? []), one]);
    for (const one of mine) {
      const next = pairs.get(one.form) ? undefined : queues.get(name(one))?.shift();
      if (!next) continue;
      taken.add(next);
      pairs.set(one.form, next.form);
    }
  }
  return pairs;
}

/**
 * Leaves the forms the visitor has filled in as they are, so each is sent for the record it was filled
 * in for: the answer gets a copy of them in place of its own. Returns the kept forms with their copies.
 */
function keepEdited(target, answer) {
  const kept = [];
  for (const [form, next] of pairForms(target, answer)) {
    if (!next) {
      // Its place is gone: its text, or what is typed next, must not end up in another form.
      if (form.contains(document.activeElement)) document.activeElement.blur();
      HTMLFormElement.prototype.reset.call(form);
      continue;
    }
    if (!isEdited(form, next)) continue;
    serverForms.set(form, next);
    const copy = form.cloneNode(true);
    copy.querySelectorAll(`[${FORM_ERROR}]`).forEach((box) => box.remove());
    // WordPress's nonce, and the count that finds the form after a submit, are the answer's.
    for (const from of next.querySelectorAll('input[type="hidden"]')) {
      if (!RUNTIME_FIELD.test(from.name)) continue;
      for (const el of copy.querySelectorAll('input[type="hidden"]')) if (el.name === from.name) el.setAttribute("value", from.getAttribute("value") ?? "");
    }
    // Its fields and buttons elsewhere name it by its id.
    const [mine, its] = [form, next].map((el) => el.getAttribute("id"));
    const apart = mine && its ? [...answer.querySelectorAll(`[form="${CSS.escape(its)}"]`)] : [];
    for (const el of apart) el.setAttribute("form", mine);
    kept.push([form, copy]);
    // They stay with the form when it moves to another row.
    const held = elementsOf(form).filter((el) => !form.contains(el));
    const same = (el, other) => el.tagName === other?.tagName && el.type === other.type && el.name === other.name
      && (!/^(checkbox|radio)$/.test(el.type) || el.value === other.value);
    if (held.length === apart.length && held.every((el, i) => same(el, apart[i]))) {
      held.forEach((el, i) => {
        const twin = el.cloneNode(true);
        for (const one of [el, twin]) keptKeys.set(one, `kept:${kept.length}:${i}`);
        apart[i].replaceWith(twin);
      });
    }
    for (const el of [form, copy]) keptKeys.set(el, `kept:${kept.length}`);
    next.replaceWith(copy);
  }
  return kept;
}

/**
 * WordPress's router writes the server's value over what is typed in a field, and what a field outside
 * the region holds into it as the server's own. Call this before it draws and `putBack` after, once the
 * kept forms are in place. Typing in the meantime counts.
 */
function holdTyped(target, plain) {
  const read = (el) => ({ value: el.value, checked: el.checked, picked: el.tagName === "SELECT" ? [...el.options].map((o) => o.selected) : null });
  const range = (el) => (el === document.activeElement && typeof el.selectionStart === "number" ? [el.selectionStart, el.selectionEnd] : null);
  const typed = new Map();
  for (const el of document.querySelectorAll('[data-wp-router-region] :is(input:not([type="hidden"], [type="file"]), textarea, select)')) {
    // What a component drew is its own. What the server wrote between a React component's tags isn't.
    if ((!plain && target.contains(el)) || (closest(el, `sp-slot, ${COMPONENTS}`)?.localName ?? "sp-slot") !== "sp-slot") continue;
    const { now, served } = fieldState(el);
    const form = el.form;
    // A form in the region that isn't kept is about whatever the answer says.
    if (form && target.contains(form) && !(serverForms.has(form) && isEdited(form, serverForms.get(form)))) continue;
    if (now === served && el !== document.activeElement) continue;
    typed.set(el, { ...read(el), range: range(el), text: el.defaultValue, tick: el.defaultChecked, options: el.tagName === "SELECT" ? [...el.options].map((o) => o.defaultSelected) : null });
  }
  const note = ({ target: el }) => { if (typed.has(el)) Object.assign(typed.get(el), read(el), { range: range(el) }); };
  document.addEventListener("input", note, true);
  return {
    release: () => document.removeEventListener("input", note, true),
    putBack() {
      for (const [el, was] of typed) {
        if (!el.isConnected) continue;
        if (was.picked) {
          if (el.options.length !== was.picked.length) continue;
          [...el.options].forEach((o, i) => { o.defaultSelected = was.options[i]; });
          [...el.options].forEach((o, i) => { o.selected = was.picked[i]; });
        } else if (el.type === "checkbox" || el.type === "radio") {
          el.defaultChecked = was.tick;
          el.checked = was.checked;
        } else {
          if (el.defaultValue !== was.text) el.defaultValue = was.text;
          if (el.value === was.value) continue;
          el.value = was.value;
          if (was.range && el === document.activeElement) el.setSelectionRange(...was.range);
        }
      }
    },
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
    const info = { ns: el.getAttribute("data-wp-interactive"), ctx, tagName: el.tagName };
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

// The author's `key` of a row, which can be shown in an element the router knows by another one.
const ROW = "data-sp-row";
const authorKey = (el) => el.getAttribute(ROW) ?? baseWpKey(el);

// The author's `key` of the rows `el` is in, outermost last, up to its `<Live>` region.
function rowKey(el) {
  let key = "";
  const next = (from) => (from ? closest(from, "[data-wp-key], [data-sp-live]") : null);
  for (let row = next(el); row && !row.hasAttribute("data-sp-live"); row = next(parentOf(row))) {
    if (authorKey(row)) key += `${authorKey(row)}/`;
  }
  return key;
}

function islandIdentityKey(el, contextValue) {
  // A form's field named "id" stands in for its own here, which keeps such forms apart from the others.
  if (el.id) return `id:${el.id}`;
  // The key of a link or form names a row, not what it is.
  const wpKey = isRouterElement(el) ? null : baseWpKey(el);
  if (wpKey) return `wp:${wpKey}`;
  const ns = el.getAttribute("data-wp-interactive") ?? "";
  return `island:${el.tagName}:${ns}:${contextValue ?? ""}`;
}

/**
 * Inspect whether applying `incomingRoot` into `target` inserts a brand-new `[data-wp-interactive]`
 * island root or changes `data-wp-context` (or namespace) on an existing hydrated island root.
 * When false, targeted in-place DOM morphing handles the update with zero router overhead.
 */
function needsIslandHydration(target, incomingRoot) {
  if (!target || !incomingRoot || typeof incomingRoot.querySelectorAll !== "function") return false;
  const incomingIslands = [...incomingRoot.querySelectorAll("[data-wp-interactive]")];
  if (incomingIslands.length === 0) return false;
  const existing = existingIslands(target);
  return incomingIslands.some((el) => !keepsIsland(existing, el));
}

// A row is an element with the author's `key`.
const isRow = (el) => el.hasAttribute("data-wp-key") && !el.hasAttribute("data-wp-router-region");
const plainPair = (from, to) => [from, to].every((el) => !(el instanceof HTMLFormElement) || isPlain(el));
let newKeys = 0;

/**
 * WordPress's router knows a row by the key it drew it with, and keeps that key for the element. So each row
 * in `theirs` gets the key of the element that shows it in `mine`, and its own in `data-sp-row` if that is
 * another one. A row that came gets a key the router never saw, or with `reuse` the element of a row that
 * left: its links and forms have started already. Returns the reused elements.
 */
function matchRows(mine, theirs, reuse = false) {
  const nameOf = (el) => (isRow(el) ? `${el.tagName} ${authorKey(el)}` : el.tagName);
  const reused = [];
  const walk = (here, there) => {
    const left = new Map(); // a row, or a tag -> its elements
    for (const el of childrenOf(here)) left.set(nameOf(el), [...(left.get(nameOf(el)) ?? []), el]);
    const pairs = [];
    const came = [];
    for (const el of childrenOf(there)) {
      const match = left.get(nameOf(el))?.shift();
      if (match) pairs.push([match, el]);
      else if (isRow(el)) came.push(el);
    }
    const free = reuse ? [...left.values()].flat().filter(isRow) : [];
    for (const el of came) {
      const at = free.findIndex((one) => one.tagName === el.tagName);
      if (at >= 0) {
        reused.push(free[at]);
        pairs.push([...free.splice(at, 1), el]);
      } else {
        const own = authorKey(el);
        el.setAttribute("data-wp-key", `${own}~${++newKeys}`);
        el.setAttribute(ROW, own);
      }
    }
    for (const [from, to] of pairs) {
      if (isRow(to)) {
        const own = authorKey(to);
        to.setAttribute("data-wp-key", from.getAttribute("data-wp-key"));
        if (baseWpKey(from) === own) to.removeAttribute(ROW);
        else to.setAttribute(ROW, own);
      }
      if (plainPair(from, to)) walk(from, to);
    }
  };
  walk(mine, theirs);
  return reused;
}

// Html::keyed() writes sixteen hex digits. Another key is the author's own `data-wp-key`, which says for every region
// what belongs together.
const isOwnKey = (el) => !!authorKey(el) && !/^[0-9a-f]{16}$/.test(authorKey(el));
// Whether rows in `root` have a key that a region with a component goes without.
const hasRows = (root) => [...root.querySelectorAll(`[data-wp-key], [${ROW}]`)].some((el) => el.hasAttribute(ROW) || (baseWpKey(el) && !isOwnKey(el)));

// For a region that has had a component: each element in `theirs` gets the key, or none, of the one in its place in
// `mine`, so its rows stay where they are, as they do without keys. A component's own key stays.
function matchPlaces(mine, theirs) {
  const isComponent = (el) => Element.prototype.matches.call(el, COMPONENTS);
  const left = new Map(); // a tag, or the author's own key -> its elements
  const nameOf = (el) => (isOwnKey(el) ? `${el.tagName} ${authorKey(el)}` : el.tagName);
  const known = childrenOf(mine).filter((el) => !isComponent(el));
  for (const el of known) left.set(nameOf(el), [...(left.get(nameOf(el)) ?? []), el]);
  for (const el of childrenOf(theirs)) {
    if (isComponent(el)) continue;
    const from = left.get(nameOf(el))?.shift();
    if (from || !isOwnKey(el)) {
      // Not the stamp of `hydrateViaRouter`: without it the router starts a form again, for the record it is about now.
      for (const [name, value] of [["data-wp-key", from && baseWpKey(from)], [ROW, from?.getAttribute(ROW)]]) {
        if (value) el.setAttribute(name, value);
        else el.removeAttribute(name);
      }
    } else if (known.some((one) => baseWpKey(one) === baseWpKey(el))) {
      // The router knows that key by an element that shows another row now.
      el.setAttribute(ROW, authorKey(el));
      el.setAttribute("data-wp-key", `${authorKey(el)}~${++newKeys}`);
    }
    if (from && !plainPair(from, el)) continue;
    // A region in this one goes by what is in itself.
    const inner = el.getAttribute("data-sp-live");
    (from && inner && !isMixed(inner, from, el) ? matchRows : matchPlaces)(from ?? document.createDocumentFragment(), el);
  }
}

// The HTML of `root`, which the browser writes without the line break its parser skips after these tags.
function htmlOf(root) {
  const first = [...(root.content ?? root).querySelectorAll("pre, textarea, listing")].map((el) => el.firstChild).filter((node) => node?.nodeType === 3 && node.data.startsWith("\n"));
  for (const node of first) node.data = `\n${node.data}`;
  const written = root instanceof HTMLTemplateElement ? root.innerHTML : root.outerHTML;
  for (const node of first) node.data = node.data.slice(1);
  return written;
}

function nodeKey(node) {
  if (!node || node.nodeType !== 1) return null;
  if (keptKeys.has(node)) return keptKeys.get(node);
  if (node.hasAttribute(FORM_ERROR)) return FORM_ERROR;
  const id = plainRegion ? node.getAttribute("id") : node.id;
  if (id) return `id:${id}`;
  const liveId = node.getAttribute("data-sp-live");
  if (liveId) return `live:${liveId}`;
  const wpKey = baseWpKey(node);
  if (wpKey) return `wp:${wpKey}`;
  const interactive = node.getAttribute("data-wp-interactive");
  if (interactive) {
    return `island:${node.tagName}:${interactive}:${routerDrew ? "" : (islandContext(node) ?? "")}`;
  }
  return null;
}

// While `settle` patches: components, and a `<dialog>` the visitor opened, stay as the router left them.
let routerDrew = false;

let plainRegion = true; // whether the region being patched is one without components

function syncAttributes(current, incoming) {
  const attributesOf = (el) => [...Object.getOwnPropertyDescriptor(Element.prototype, "attributes").get.call(el)];
  // router.js marks a link it prefetches itself, so WordPress's speculation rules leave it alone.
  const prefetched = isRouterElement(incoming) && current.classList.contains("no-prefetch");
  for (const attr of attributesOf(current)) {
    if (!incoming.hasAttribute(attr.name)) {
      // Preserve runtime-only markers like `data-sp-pending` when absent on server.
      if (attr.name === "data-sp-pending" || (attr.name === "open" && (routerDrew || current.tagName === "DETAILS"))) continue;
      current.removeAttribute(attr.name);
    }
  }
  for (const attr of attributesOf(incoming)) {
    if (current.getAttribute(attr.name) !== attr.value) {
      current.setAttribute(attr.name, attr.value);
    }
  }
  if (prefetched) current.classList.add("no-prefetch");
}

function morphElement(current, incoming) {
  if (current instanceof HTMLFormElement && incoming instanceof HTMLFormElement && !(isPlain(current) && isPlain(incoming))) return;
  if (routerDrew && Element.prototype.matches.call(current, COMPONENTS)) return;
  // Hydrated Interactivity API island roots keep their live DOM node, signals, and context untouched
  // when the island namespace and initial SSR context are unchanged.
  if (
    current.hasAttribute("data-wp-interactive") &&
    !(plainRegion && isRouterElement(current)) &&
    current.getAttribute("data-wp-interactive") === incoming.getAttribute("data-wp-interactive")
  ) {
    const initialContext = islandContext(current);
    const nextContext = incoming.getAttribute("data-wp-context");
    if (initialContext === nextContext) return;
    islandSnapshots.set(current, nextContext);
  }

  // Another form was sent: a text the visitor hasn't sent yet stays, as the router left it.
  const typed = routerDrew && /^(INPUT|TEXTAREA)$/.test(current.tagName) && fieldState(current).now !== fieldState(current).served;

  // Preserve user-typed text in <textarea> when the server rendered identical default content.
  if (current.tagName === "TEXTAREA" && incoming.tagName === "TEXTAREA") {
    const prevDefault = current.defaultValue;
    const nextDefault = incoming.textContent ?? "";
    syncAttributes(current, incoming);
    if (prevDefault !== nextDefault) {
      const { value } = current;
      current.defaultValue = nextDefault;
      if (typed) current.value = value;
      else if (document.activeElement !== current) current.value = nextDefault;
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
    if (typed) return;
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
      // Rows that left go first: moving the ones that stay would drop their focus.
      while (cursor && cursor !== match) {
        const cursorKey = nodeKey(cursor);
        if (!cursorKey || cursorKey === FORM_ERROR || incomingKeyCounts.has(cursorKey)) break;
        const next = cursor.nextSibling;
        currentParent.removeChild(cursor);
        cursor = next;
      }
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
        ours.push(inserted);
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
    ours.push(inserted);
    if (inserted.nodeType === 1) snapshotIslands(inserted);
  }

  // Remove trailing nodes that no longer exist in the new region HTML.
  while (cursor) {
    const next = cursor.nextSibling;
    if (nodeKey(cursor) !== FORM_ERROR) currentParent.removeChild(cursor);
    cursor = next;
  }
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
async function hydrateViaRouter(id, liveTarget, regionHtml, plain) {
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
    // A dialog the visitor opened isn't the server's: the router would close it when it draws the next page.
    const dialogs = [...region.querySelectorAll("dialog")];
    copy.querySelectorAll("dialog").forEach((el, i) => { if (dialogs[i].matches(":modal")) el.removeAttribute("open"); });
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
      // Without a component there are only links and forms. They hold no state, and a stamp on a form would drop what
      // is typed in it at the next one.
      for (const el of plain ? [] : targetCopy.querySelectorAll("[data-wp-interactive]")) {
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

  const shown = new DOMParser().parseFromString(bodyParts.join(""), "text/html");
  const docHtml = `<!DOCTYPE html><html><head>${headParts.join("")}</head><body>${bodyParts.join("")}</body></html>`;
  await router.actions.navigate(window.location.href, {
    html: docHtml,
    force: true,
    replace: true,
    loadingAnimation: false,
    screenReaderAnnouncement: false,
  });
  settle(shown, id);
  const refreshed = regionIn(document, id);
  if (refreshed) snapshotIslands(refreshed, true);
  return true;
}

const waiting = new Map(); // region id -> the last answer, while a form in the region is kept instead of its own

function parse(region) {
  const template = document.createElement("template");
  template.innerHTML = region;
  return template;
}

// Shows the answer `region`. `last` is its entry in `waiting` when it is shown once more: a newer one wins.
async function apply(id, region, again, last = undefined) {
  const find = () => document.querySelector(`[data-sp-live="${CSS.escape(id)}"]`);
  const template = parse(region);
  const { pathname, search } = window.location;
  // Loaded before the forms are read, so nobody types in one while it loads.
  if (find() && needsIslandHydration(find(), template.content)) await import("@wordpress/interactivity-router").catch(() => {});
  let waited = false;
  // Coordinate with in-flight form submits (client/router.js) so a stale region answer never
  // overwrites a form submit's fresher render, and with a clicked link, whose page the router would
  // drop for this one. A page that never arrives must not hold the region for good.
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
    const target = find();
    if (forms.going && !waited && target && needsIslandHydration(target, template.content)) {
      const late = new Promise((resolve) => { setTimeout(resolve, 10_000, true); });
      while (forms.going && !waited) waited = (await Promise.race([forms.going, late])) === true;
      continue;
    }
    break;
  }

  const target = find();
  if (!target || (last && waiting.get(id) !== last)) return;
  if (window.location.pathname !== pathname || window.location.search !== search) return again();

  forms.living = true;
  const run = (async () => {
    let typed;
    try {
      const plain = !isMixed(id, target, template.content);
      // The rows had an identity before the first component came, or get one now that the last is gone.
      const turned = !plain && (hasRows(target) || hasRows(template.content));
      if (turned) matchPlaces(target, template.content);
      const draws = needsIslandHydration(target, template.content);
      const reused = plain ? matchRows(target, template.content, !draws) : [];
      ours = ours.filter((node) => node.isConnected);
      const served = htmlOf(template);
      keptKeys = new WeakMap(); // the forms of the update before
      const kept = plain ? keepEdited(target, template.content) : [];
      if (kept.length > 0) waiting.set(id, { region, again, at: pathname + search });
      else waiting.delete(id);
      updates++;
      if (plain || turned) patched.set(id, (patched.get(id) ?? 0) + 1);
      typed = holdTyped(target, plain);
      const { scrollX, scrollY } = window;
      const focused = target.contains(document.activeElement) && !reused.some((row) => row.contains(document.activeElement)) ? document.activeElement : null;
      const range = typeof focused?.selectionStart === "number" ? [focused.selectionStart, focused.selectionEnd] : null;
      const { anchorNode, anchorOffset, focusNode, focusOffset } = window.getSelection() ?? {};
      // The router remembers the page it is given, so that has the server's forms, not the kept ones.
      const swapped = draws && (await hydrateViaRouter(id, target, served, plain));
      const shown = swapped ? find() : target;
      if (!shown) return;
      // The router goes to the address's fragment, as if the visitor had followed a link to it.
      if (swapped && window.location.hash) window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
      // A reused row makes way first: moving the ones that stay would drop their focus.
      for (const row of reused) {
        if (row.contains(document.activeElement)) document.activeElement.blur();
        for (const el of row.querySelectorAll("input, textarea, select")) if (!el.form) clear(el);
        parentOf(row).append(row);
      }
      // The router compares with what it drew last, which misses a change patched in since then.
      if (plain || !swapped) {
        plainRegion = plain;
        morphRegion(shown, template.content);
        if (plain) moved.add(id);
      } else if (moved.delete(id)) {
        redraw(shown, template.content);
      }
      typed.putBack();
      // Moving a row drops its focus.
      if (focused?.isConnected && document.activeElement === document.body) {
        focused.focus({ preventScroll: true });
        if (range) focused.setSelectionRange(...range);
        else if (focused.isContentEditable && focused.contains(anchorNode)) window.getSelection().setBaseAndExtent(anchorNode, anchorOffset, focusNode, focusOffset);
      }
    } finally {
      typed?.release();
      plainRegion = true;
      forms.living = false;
    }
  })();
  forms.live = run.catch((error) => console.error(error));
  await forms.live;
}

let updates = 0; // how often a region was patched here
const patched = new Map(); // the ones whose rows have, or had, an identity -> how often
const moved = new Set(); // the ones where links and forms were patched too, which the router doesn't know
const asks = new Map(); // region id -> asks for its answer once more
const addresses = new Map(); // region id -> the address its subscription asks for

let ours = []; // what the patch added to the page, which the router doesn't know
let drawing = null; // the page the router is drawing

const regionIn = (root, id) => root.querySelector(`[data-sp-live="${CSS.escape(id)}"]`);

// Puts the patched regions right once the router has drawn `doc`, but not `except`. The router compares a page
// with what it drew last, so it misses what was patched in or kept since then, and adds what was added here.
function settle(doc, except = null) {
  const added = ours.filter((node) => node.isConnected);
  ours = [];
  const keys = keptKeys; // of the region an update is about to patch
  keptKeys = new WeakMap();
  for (const id of patched.keys()) {
    const [target, answer] = [document, doc].map((root) => regionIn(root, id));
    if (!target || !answer) continue;
    dropAdded(target, added);
    // With a component in it the region is the router's again, once what was patched before is right.
    if (id === except || (mixed.has(id) && !moved.delete(id))) continue;
    redraw(target, answer);
  }
  keptKeys = keys;
}

// Patches what the router drew, or left alone, in `target` to be as `answer`. Components stay as they are.
function redraw(target, answer) {
  routerDrew = true;
  try {
    morphRegion(target, answer);
  } catch (error) { // the page is drawn: what drew it still has to finish
    console.error(error);
  } finally {
    routerDrew = false;
  }
}

// Takes away what the patch added in `target`: the router has drawn it now. Not a text someone is typing.
function dropAdded(target, added) {
  for (const node of added) {
    if (!target.contains(node) || node.contains(document.activeElement)) continue;
    const fields = node.nodeType === 1 ? [...node.querySelectorAll("input, textarea, select")] : [];
    if (fields.every((el) => fieldState(el).now === fieldState(el).served)) node.parentNode.removeChild(node);
  }
}

// router.js asks this when a link goes to a page: how often an update has patched this one. The router can't
// draw the next page by itself then.
forms.patched = () => updates;
// Nor can it when someone is typing in a region: its rows lose or get their identity if the next page brings the first
// component, or takes the last.
forms.typing = () => [...document.querySelectorAll("[data-sp-live] :is(input:not([type=hidden]), textarea, select)")].some((el) => el === document.activeElement || fieldState(el).now !== fieldState(el).served);

// router.js has the router draw a page it has the HTML of as this, and calls `forms.drawn` after.
forms.drawing = (page) => {
  drawing = null;
  const regions = [...document.querySelectorAll("[data-sp-live]")];
  if (regions.length === 0) return page;
  const next = new DOMParser().parseFromString(page, "text/html");
  for (const target of regions) {
    const id = target.dataset.spLive;
    const answer = regionIn(next, id);
    if (!answer) continue;
    const plain = !isMixed(id, target, answer);
    if (!plain && (patched.has(id) || hasRows(target) !== hasRows(answer))) patched.set(id, (patched.get(id) ?? 0) + 1);
    if (!patched.has(id)) continue;
    (plain ? matchRows : matchPlaces)(target, answer);
    drawing = next;
  }
  return drawing ? `<!DOCTYPE html>${htmlOf(drawing.documentElement)}` : page;
};
forms.drawn = () => {
  if (drawing) settle(drawing);
  drawing = null;
};

// router.js calls this on Back or Forward, and when an update came while a link's page was loading, with whether the
// visitor is still there. The router shows that page as it kept it, which can be from before an update, so each
// patched region gets its answer of now, as an update.
forms.refresh = (stays) => {
  const url = window.location.pathname + window.location.search;
  return Promise.all([...patched.keys()].filter((id) => !mixed.has(id)).map(async (id) => {
    for (let left = 3; left > 0; left--) {
      const seen = patched.get(id);
      const answer = await pageRead(client, url, id, []).catch(() => null);
      await forms.live;
      if (typeof answer?.html !== "string" || !stays() || !regionIn(document, id)) return;
      if (patched.get(id) !== seen) continue; // this one may be older than the update
      // The subscription still asks for the address the page was loaded at.
      if (addresses.get(id) === url) html.set(id, parse(answer.html).innerHTML);
      await apply(id, answer.html, asks.get(id) ?? (() => {}));
      return;
    }
  }));
};

// Once nothing is waiting in a kept form any more, the form is the server's again.
function letGo(event) {
  const form = event.target?.form ?? (event.target && closest(event.target, "form"));
  if (!form || event.isComposing || !serverForms.has(form)) return;
  if (event.type === "focusout" && event.relatedTarget && closest(event.relatedTarget, "form") === form) return;
  setTimeout(() => { // once a reset has acted
    const id = closest(form, "[data-sp-live]")?.dataset.spLive;
    const last = waiting.get(id);
    if (last?.at === window.location.pathname + window.location.search && form.isConnected && !form.hasAttribute("data-sp-pending") && !isEdited(form, serverForms.get(form))) void apply(id, last.region, last.again, last);
  });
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
      apply(id, answer.html, asks.get(id));
    }, undefined, initial);
  };
  addresses.set(id, seed.url);
  asks.set(id, () => {
    const current = element.isConnected ? element : regionIn(document, id);
    html.set(id, current?.innerHTML ?? "");
    subscribe(kinds, undefined);
  });
  subscribe(kinds, seed.token ? { token: seed.token, data: { html: element.innerHTML, kinds } } : undefined);
}

if (typeof document !== "undefined" && typeof document.querySelectorAll === "function") {
  for (const type of ["input", "change", "reset", "compositionend", "focusout"]) document.addEventListener(type, letGo, true);
  document.addEventListener("sp:navigated", () => waiting.clear());
  document.querySelectorAll("[data-sp-live][data-sp-live-seed]").forEach(watch);
}
