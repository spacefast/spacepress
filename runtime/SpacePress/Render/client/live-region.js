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
const REACT = "[data-sp-react-island]";
const COMPONENTS = `[data-wp-interactive]:not([data-wp-interactive="sp/router"]), ${REACT}`;
// Disclosure, Modal, Tabs, CopyButton and ThemeToggle (Render/Ui.php) hold only whether they are open and the
// like. What is in them is the server's, unlike in `OWN`, the components that draw their own.
const UI = '[data-wp-interactive="spacepress/ui"]';
const OWN = `[data-wp-interactive]:not([data-wp-interactive="sp/router"], ${UI})`;
const FORM_ERROR = "data-sp-form-error"; // router.js's message on a form it couldn't send
const RUNTIME_FIELD = /^_(sp_|wp)/;

// A field can be named "elements", "id" or "closest", which hides the form's own.
const elementsOf = (form) => [...Object.getOwnPropertyDescriptor(HTMLFormElement.prototype, "elements").get.call(form)];
const closest = (el, selector) => Element.prototype.closest.call(el, selector);
const parentOf = (el) => Object.getOwnPropertyDescriptor(Node.prototype, "parentElement").get.call(el);
const slotsOf = (...components) => components.map((root) => [...root.querySelectorAll("sp-slot")].find((slot) => closest(slot, REACT) === root));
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

// Whether a component may hold part of what `form` sends. Such a form is patched as little as before: only
// the component knows what the visitor did with it.
const hasComponent = (form) => Element.prototype.querySelector.call(form, COMPONENTS) !== null;
const serverForms = new WeakMap(); // a kept form -> the form the server has in its place
let keptKeys = new WeakMap(); // a kept form, and its copy in the answer -> what pairs the two

// Whether a React component in `form` names its record: it gets new props, and what it wrote in a field the
// visitor can't type in is one of the old ones. It starts again then, or the form would stay about the old
// record. That loses a text typed in it, which is better than sending it for another one.
function namesOther(form, next) {
  const theirs = next.querySelectorAll(REACT);
  return [...form.querySelectorAll(REACT)].some((el, i) => {
    const props = el.getAttribute("data-sp-props");
    if (!props || !theirs[i] || props === theirs[i].getAttribute("data-sp-props")) return false;
    const values = new Set();
    JSON.parse(props, (_, value) => { if (value !== null && typeof value !== "object") values.add(String(value)); return value; });
    const fixed = 'button, select, input:is([type="hidden"], [type="checkbox"], [type="radio"], [readonly])';
    return [...el.querySelectorAll(fixed)].some((field) => (field.name === "id" || values.has(field.value)) && closest(field, `sp-slot, ${REACT}`) === el);
  });
}

// Each form in `target` with the one in its place in `answer`, if any. A place is the row by the author's
// `key`, the elements around with their ids, and the count there. A form's own id decides first, but it can
// name the newest record, so what is left is paired without it, and then by its row and the values it names:
// the row can have gone to another list.
function pairForms(target, answer) {
  // Between a React component and the server's content in it is what React drew.
  const above = (el) => (el.localName === "sp-slot" ? closest(el, REACT) : el.parentElement);
  const [mine, theirs] = [target, answer].map((root) => formsIn(root).map((form) => {
    const path = [rowKey(form), form.getAttribute("action")];
    for (let el = form.parentElement; el && !el.hasAttribute("data-sp-live"); el = above(el)) path.push(`${el.tagName}#${el.getAttribute("id") ?? ""}`);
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
const startsAgain = (target, answer) => [...pairForms(target, answer)].some(([form, next]) => next && hasComponent(form) && namesOther(form, next));

/**
 * Leaves the forms the visitor has filled in as they are, so each is sent for the record it was filled
 * in for: the answer gets a copy of them in place of its own. Returns the kept forms with their copies.
 */
function keepEdited(target, answer) {
  const kept = [];
  for (const [form, next] of pairForms(target, answer)) {
    if (hasComponent(form) || staysIn(form)) continue;
    if (!next || hasComponent(next)) {
      // Its place is gone: its text, or what is typed next, must not end up in another form. One inside a
      // component that draws its own isn't patched.
      if (closest(form, OWN)) continue;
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
function holdTyped(target) {
  const read = (el) => ({ value: el.value, checked: el.checked, picked: el.tagName === "SELECT" ? [...el.options].map((o) => o.selected) : null });
  const range = (el) => (el === document.activeElement && typeof el.selectionStart === "number" ? [el.selectionStart, el.selectionEnd] : null);
  const typed = new Map();
  for (const el of document.querySelectorAll('[data-wp-router-region] :is(input:not([type="hidden"], [type="file"]), textarea, select)')) {
    // What a component drew is its own. What the server wrote between a React component's tags isn't.
    if ((closest(el, `sp-slot, ${OWN}, ${REACT}`)?.localName ?? "sp-slot") !== "sp-slot") continue;
    const { now, served } = fieldState(el);
    const form = el.form;
    // A form in the region that isn't kept is about whatever the answer says.
    if (form && target.contains(form) && !staysIn(form) && !(serverForms.has(form) && isEdited(form, serverForms.get(form)))) continue;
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
function existingIslands(root, rows = true) {
  snapshotIslands(root);
  const existing = new Map();
  for (const el of root.querySelectorAll("[data-wp-interactive]")) {
    const ctx = islandContext(el);
    const key = islandIdentityKey(el, ctx, rows);
    const list = existing.get(key);
    const info = { el, ns: el.getAttribute("data-wp-interactive"), ctx, tagName: el.tagName };
    if (list) list.push(info);
    else existing.set(key, [info]);
  }
  return existing;
}

// The existing island that the incoming island `el` keeps (taking it from `existing`): same identity,
// tag, namespace and context.
function keepsIsland(existing, el, rows = true) {
  const nextCtx = el.getAttribute("data-wp-context");
  const queue = existing.get(islandIdentityKey(el, nextCtx, rows));
  const match = queue && queue.length > 0 ? queue.shift() : null;
  return match && match.tagName === el.tagName && match.ns === el.getAttribute("data-wp-interactive") && match.ctx === nextCtx ? match.el : null;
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

function islandIdentityKey(el, contextValue, rows = true) {
  const id = el.getAttribute("id");
  // A generated id is only a count, which starts again in each answer (`keepIds`).
  if (!rows && numbered(el)) return `ui:${id.replace(/\d+$/, "")}:${contextValue ?? ""}:${tabsOf(el).map((tab) => tab.dataset.spTabId).join()}`;
  if (id) return `id:${id}`;
  const row = rows ? rowKey(parentOf(el)) : "";
  const wpKey = rows || el.hasAttribute("data-sp-react-island") ? baseWpKey(el) : null;
  if (wpKey) return `${row}wp:${wpKey}`;
  const ns = el.getAttribute("data-wp-interactive") ?? "";
  return `${row}island:${el.tagName}:${ns}:${contextValue ?? ""}`;
}

/**
 * Inspect whether applying `incomingRoot` into `target` inserts a brand-new `[data-wp-interactive]`
 * island root or changes `data-wp-context` (or namespace) on an existing hydrated island root.
 * When false, targeted in-place DOM morphing handles the update with zero router overhead.
 */
function needsIslandHydration(target, incomingRoot, rows) {
  if (!target || !incomingRoot || typeof incomingRoot.querySelectorAll !== "function") return false;
  const incomingIslands = [...incomingRoot.querySelectorAll("[data-wp-interactive]")];
  if (incomingIslands.length === 0) return false;
  const existing = existingIslands(target, rows);
  return incomingIslands.some((el) => !keepsIsland(existing, el, rows));
}

const tabsOf = (ui) => [...ui.querySelectorAll("[data-sp-tab-id]")].filter((tab) => closest(tab, UI) === ui);

// Whether the visitor has opened or closed `el`, a component of Render/Ui.php, or picked another tab in it.
function isOpened(el) {
  if (!Element.prototype.matches.call(el, UI)) return false;
  const { open, active } = JSON.parse(islandContext(el) || "{}");
  if (active !== undefined) return tabsOf(el).some((tab) => tab.getAttribute("aria-selected") === "true" && tab.dataset.spTabId !== active);
  const trigger = [...el.querySelectorAll("[data-wp-bind--aria-expanded]")].find((button) => closest(button, UI) === el);
  return trigger !== undefined && trigger.getAttribute("aria-expanded") !== String(open);
}
// Puts an opened one back as the server wrote it, so another row can have it. The events don't bubble: they are
// nobody's click.
function shut(el) {
  const at = document.activeElement;
  const { active, open } = JSON.parse(islandContext(el) || "{}");
  const own = (selector) => [...el.querySelectorAll(selector)].find((one) => closest(one, UI) === el);
  const button = active !== undefined ? tabsOf(el).find((tab) => tab.dataset.spTabId === active)
    : (!open && own(".sp-modal-close")) || own("[data-wp-bind--aria-expanded]");
  button?.dispatchEvent(new MouseEvent("click"));
  if (document.activeElement !== at) at.focus({ preventScroll: true });
}

// Whether a text waits in `ui`. React writes what is typed in a field as its value, so there any text counts.
const hasText = (ui) => [...ui.querySelectorAll('input:not([type="hidden"], [type="submit"], [type="button"]), textarea, select')].some((el) => {
  const { now, served } = fieldState(el);
  return now !== served || (typeof now === "string" && now !== "" && el.tagName !== "SELECT" && closest(el, `sp-slot, ${REACT}`)?.localName !== "sp-slot" && closest(el, REACT) !== null);
});
const isBusy = (ui) => isOpened(ui) || hasText(ui);

// What the visitor can act on in `ui`, by the row it is in: each form with its action and what it is about, each
// component with its props and each link with its address.
function aboutOf(ui) {
  const about = new Map();
  for (const el of ui.querySelectorAll(`form, a[href], ${OWN}, ${REACT}`)) {
    if (el instanceof HTMLFormElement && !isPlain(el)) continue;
    const says = el instanceof HTMLFormElement ? `${el.getAttribute("action")} ${names(el)}` : el.getAttribute("href") ?? el.getAttribute("data-sp-props") ?? islandContext(el);
    about.set(rowKey(el), `${about.get(rowKey(el)) ?? ""}\n${says}`);
  }
  return about;
}

const sayAll = (ui) => [...aboutOf(ui).values()].join("");

// Whether the visitor is busy in `from`, a component of Render/Ui.php, and could act on something else in `to`. A
// list in it can gain and lose rows.
function staysAbout(from, to) {
  if (!Element.prototype.matches.call(from, UI) || !isBusy(from)) return false;
  if (rowKey(from) !== rowKey(to)) return true;
  const [mine, theirs, own] = [aboutOf(from), aboutOf(to), rowKey(from)];
  return mine.get(own) !== theirs.get(own) || [...mine].some(([row, says]) => theirs.has(row) && theirs.get(row) !== says);
}

let opened = new Map(); // a component that stays as it is, all of it -> its copy in the answer
const staysIn = (el) => [...opened.keys()].some((ui) => Node.prototype.contains.call(ui, el));

/**
 * Leaves each component the visitor is busy in on its record until it is closed: the answer gets a copy of it, so
 * neither the patch nor WordPress's router has anything to change there. `gone` are those the answer has no
 * component for, with the element they were in.
 */
function holdOpen({ same, gone, reused }) {
  opened = new Map();
  const isFree = (el) => !staysIn(el) && !reused.some((row) => row.contains(el));
  const hold = (from, to, put) => {
    const copy = from.cloneNode(true);
    // The router would add what React drew once more.
    const theirs = to ? [...to.querySelectorAll(REACT)] : [];
    [...copy.querySelectorAll(REACT)].filter((el) => !closest(parentOf(el) ?? copy, REACT)).forEach((el) => {
      const server = theirs.find((one) => one.getAttribute("data-sp-react-island") === el.getAttribute("data-sp-react-island"));
      if (!server) return;
      const own = server.cloneNode(true);
      const props = el.getAttribute("data-sp-props");
      if (props !== null) own.setAttribute("data-sp-props", props);
      el.replaceWith(own);
    });
    put(copy);
    for (const el of [from, copy]) keptKeys.set(el, `held:${opened.size}`);
    opened.set(from, copy);
  };
  for (const [from, to] of same) if (isFree(from) && staysAbout(from, to)) hold(from, to, (copy) => to.replaceWith(copy));
  for (const [from, there, at] of gone) {
    if (isFree(from) && isBusy(from) && aboutOf(from).size > 0) hold(from, null, (copy) => there.insertBefore(copy, childrenOf(there)[at] ?? null));
  }
}

// A row is an element with the author's `key`. A component's own key names the component.
const isRow = (el) => el.hasAttribute("data-wp-key") && !Element.prototype.matches.call(el, `${COMPONENTS}, [data-wp-router-region]`);
// What an element can be paired with: one of its tag that is the same component, if it is one.
const kindOf = (el) => `${el.tagName} ${numbered(el)?.replace(/\d+$/, "") ?? el.getAttribute("data-wp-interactive") ?? ""}`;
let newKeys = 0;

/**
 * WordPress's router knows a row by the key it drew it with, and keeps that key for the element. So each row
 * in `theirs` gets the key of the element that shows it in `mine`, and its own in `data-sp-row` if that is
 * another one. A row that came gets a key the router never saw, or with `reuse` the element of a row that
 * left: its links, forms and components have started already. With `place` every row is shown in the element
 * at its place, as before rows had keys. Returns the reused elements, the pairs of components, and the components
 * of Render/Ui.php that have none, each with the element it was in and its place there.
 */
function matchRows(mine, theirs, { reuse = false, place = false } = {}) {
  const nameOf = (el) => `${el.tagName} ${place ? "" : authorKey(el)}`;
  const reused = [];
  const same = [];
  const gone = [];
  const walk = (here, there) => {
    const rows = new Map(); // what a row is -> its elements
    const others = new Map(); // a kind -> the elements without a key, and the components
    const take = (el) => {
      const list = others.get(kindOf(el)) ?? [];
      const key = baseWpKey(el);
      // Two of one kind side by side, such as an "Edit" and a "Delete", differ in their class or in what they do.
      const alike = (one) => one.getAttribute("class") === el.getAttribute("class");
      const does = numbered(el) && list.length > 1 ? sayAll(el) : null;
      let at = key ? list.findIndex((one) => baseWpKey(one) === key) : numbered(el) ? list.findIndex(alike) : 0;
      if (does && !key) at = Math.max(list.findIndex((one) => alike(one) && sayAll(one) === does), at);
      return at < 0 ? undefined : list.splice(at, 1)[0];
    };
    for (const el of childrenOf(here)) {
      const [list, name] = isRow(el) ? [rows, nameOf(el)] : [others, kindOf(el)];
      if (list.has(name)) list.get(name).push(el);
      else list.set(name, [el]);
    }
    const pairs = [];
    const came = [];
    const rest = [];
    for (const el of childrenOf(there)) {
      const row = isRow(el);
      const match = row ? rows.get(nameOf(el))?.shift() : take(el);
      if (match) pairs.push([match, el, row]);
      else (row ? came : rest).push(el);
    }
    for (const el of rest) {
      const match = others.get(kindOf(el))?.shift();
      if (match) pairs.push([match, el, false]);
    }
    for (const el of [...others.values()].flat()) if (Element.prototype.matches.call(el, UI)) gone.push([el, there, childrenOf(here).indexOf(el)]);
    const left = reuse ? [...rows.values()].flat() : [];
    for (const el of came) {
      const at = left.findIndex((one) => one.tagName === el.tagName);
      if (at >= 0) {
        reused.push(left[at]);
        pairs.push([...left.splice(at, 1), el, true]);
      } else {
        const own = authorKey(el);
        el.setAttribute("data-wp-key", `${own}~${++newKeys}`);
        el.setAttribute(ROW, own);
      }
    }
    for (const [from, to, row] of pairs) {
      if (to.hasAttribute("data-wp-interactive")) {
        same.push([from, to]);
        // Without the stamp of `hydrateViaRouter` the router starts it again, and the form beside it.
        const [stamp] = /sp-live-\d+$/.exec(from.getAttribute("data-wp-key") ?? "") ?? [];
        if (stamp && !row && islandContext(from) === to.getAttribute("data-wp-context") && from.getAttribute("data-wp-interactive") === to.getAttribute("data-wp-interactive")) {
          to.setAttribute("data-wp-key", [baseWpKey(to), stamp].filter(Boolean).join("::"));
        }
      }
      if (row) {
        const own = authorKey(to);
        to.setAttribute("data-wp-key", from.getAttribute("data-wp-key"));
        if (baseWpKey(from) === own) to.removeAttribute(ROW);
        else to.setAttribute(ROW, own);
      }
      if (![from, to].every((el) => !(el instanceof HTMLFormElement) || isPlain(el))) continue;
      // Between a React component and the server's content in it is what React drew.
      if (!Element.prototype.matches.call(to, REACT)) walk(from, to);
      else {
        const [slot, next] = slotsOf(from, to);
        if (slot && next) walk(slot, next);
      }
    }
  };
  walk(mine, theirs);
  keepIds(mine, theirs, same);
  return { reused, same, gone };
}

// Render/Ui.php numbers its components in the order it renders them, so a row that goes changes the ids after
// it. Each component in `theirs` gets the id of the one it is in `mine`, and one that came an id of its own.
const NUMBERED = /\bsp-(copy|disclosure|modal|tabs|theme)-(\d+)\b/g;
const numbered = (el) => (el.getAttribute("id") ?? "").replace(NUMBERED, "") === "" ? el.getAttribute("id") : null;
function keepIds(mine, theirs, same) {
  const ids = new Map();
  for (const [from, to] of same) if (numbered(to) && numbered(from)?.replace(/\d+$/, "") === numbered(to).replace(/\d+$/, "")) ids.set(numbered(to), numbered(from));
  const taken = new Set([...document.querySelectorAll("[id]"), ...theirs.querySelectorAll("[id]")].map((el) => el.getAttribute("id")));
  for (const el of theirs.querySelectorAll("[data-wp-interactive][id]")) {
    const id = numbered(el);
    if (!id || ids.has(id)) continue;
    const here = document.getElementById(id);
    let own = id;
    // Its number is free, unless another component has it or keeps it.
    if ((here && !(mine.contains(here) && !same.some(([from]) => from === here))) || [...ids.values()].includes(id)) {
      let n = 1;
      while (taken.has(own = id.replace(/\d+$/, String(n)))) n++;
      taken.add(own);
    }
    ids.set(id, own);
  }
  renumber([...theirs.querySelectorAll("*")], ids);
  // A whole page: what is outside the region there makes way for an id kept in it.
  const page = theirs.getRootNode();
  if (page.nodeType !== 9) return;
  const outside = [...page.querySelectorAll("*")].filter((el) => !theirs.contains(el));
  const free = new Map();
  for (const el of outside) {
    const id = numbered(el);
    if (!id || ![...ids.values()].includes(id)) continue;
    let n = 1;
    while (taken.has(id.replace(/\d+$/, String(n))) || page.getElementById(id.replace(/\d+$/, String(n)))) n++;
    free.set(id, id.replace(/\d+$/, String(n)));
    taken.add(free.get(id));
  }
  renumber(outside, free);
}
function renumber(elements, ids) {
  if ([...ids].every(([id, own]) => id === own)) return;
  for (const name of ["id", "for", "aria-controls", "aria-labelledby", "aria-describedby"]) {
    for (const el of elements) {
      const value = el.getAttribute(name);
      if (value?.includes("sp-")) el.setAttribute(name, value.replace(NUMBERED, (id) => ids.get(id) ?? id));
    }
  }
}

// Whether `answer`, once its rows are matched, has a component where none has started.
function movesComponent(target, answer) {
  const [here, wanted] = [target, answer].map((root) => [...root.querySelectorAll('[data-wp-interactive]:not([data-wp-interactive="sp/router"])')].map((el) => {
    const path = [kindOf(el), islandContext(el)];
    for (let row = closest(el, "[data-wp-key]"); row; row = parentOf(row) && closest(parentOf(row), "[data-wp-key]")) if (isRow(row)) path.push(baseWpKey(row));
    return path.join(" ");
  }));
  return wanted.some((name) => {
    const at = here.indexOf(name);
    if (at >= 0) here.splice(at, 1);
    return at < 0;
  });
}

// Whether `answer`, with its rows matched by place, has a component of Render/Ui.php where there is none of its kind.
function startsUi(target, answer) {
  const [here, wanted] = [target, answer].map((root) => [...root.querySelectorAll(UI)].map((el) => {
    let place = kindOf(el);
    for (let row = closest(el, "[data-wp-key]"); row; row = parentOf(row) && closest(parentOf(row), "[data-wp-key]")) if (isRow(row)) place += ` ${baseWpKey(row)}`;
    return place;
  }));
  return wanted.some((name) => {
    const at = here.indexOf(name);
    if (at >= 0) here.splice(at, 1);
    return at < 0;
  });
}

// The HTML of `root`, which the browser writes without the line break its parser skips after these tags.
function htmlOf(root) {
  const first = [...(root.content ?? root).querySelectorAll("pre, textarea, listing")].map((el) => el.firstChild).filter((node) => node?.nodeType === 3 && node.data.startsWith("\n"));
  for (const node of first) node.data = `\n${node.data}`;
  const written = root instanceof HTMLTemplateElement ? root.innerHTML : root.outerHTML;
  for (const node of first) node.data = node.data.slice(1);
  return written;
}

// Whether WordPress's router draws this answer: something in it has to start, or a form's component names
// another record now. Not when rows only move: the router is given the page as it stands, with what scripts
// and components have added to it, and draws that once more.
const needsRouter = (target, answer) => needsIslandHydration(target, answer, false) || startsAgain(target, answer);

function nodeKey(node) {
  if (!node || node.nodeType !== 1) return null;
  if (keptKeys.has(node)) return keptKeys.get(node);
  if (node.hasAttribute(FORM_ERROR)) return FORM_ERROR;
  const id = node.getAttribute("id");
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

// While `forms.drawn` patches: components, and a `<dialog>` the visitor opened, stay as the router left them.
// The next update starts a component again whose props have changed.
let routerDrew = false;

// Whether `el` is a part of a component of Render/Ui.php.
const isPart = (el) => { const at = closest(el, `${UI}, ${OWN}`); return at !== null && at !== el && Element.prototype.matches.call(at, UI); };

function syncAttributes(current, incoming) {
  // Such a component writes these itself.
  const bound = (attr) => current.hasAttribute(`data-wp-bind--${attr.name}`) && isPart(current);
  const attributesOf = (el) => [...Object.getOwnPropertyDescriptor(Element.prototype, "attributes").get.call(el)];
  // router.js marks a link it prefetches itself, so WordPress's speculation rules leave it alone.
  const prefetched = isRouterElement(incoming) && current.classList.contains("no-prefetch");
  for (const attr of attributesOf(current)) {
    if (!incoming.hasAttribute(attr.name) && !bound(attr)) {
      // Preserve runtime-only markers like `data-sp-pending` when absent on server.
      if (attr.name === "data-sp-pending" || (attr.name === "open" && (routerDrew || current.tagName === "DETAILS"))) continue;
      current.removeAttribute(attr.name);
    }
  }
  for (const attr of attributesOf(incoming)) {
    if (current.getAttribute(attr.name) !== attr.value && !bound(attr)) {
      current.setAttribute(attr.name, attr.value);
    }
  }
  if (prefetched) current.classList.add("no-prefetch");
}

// Whether a React component stays: it draws itself, with new props too, around the server's content in it.
function patchReact(live, next) {
  if (live.dataset.spHydrated !== "1" || live.getAttribute("data-sp-react-island") !== next.getAttribute("data-sp-react-island")) return false;
  // One that sends by itself, with a text in it: that must not go to the record the new props name.
  const writes = () => [...live.querySelectorAll('input:not([type="hidden"]), textarea, select')].some((el) => closest(el, `sp-slot, ${REACT}`) === live);
  if (live.getAttribute("data-sp-props") !== next.getAttribute("data-sp-props") && !closest(live, "form") && writes()) {
    live.replaceWith(document.importNode(next, true));
    return true;
  }
  const [mine, theirs] = slotsOf(live, next);
  if (mine && theirs) morphChildren(mine, theirs);
  // Shown elsewhere on the page, like a dialog's, or not at all: packages/frontend takes a new one. Not from
  // a component with server-rendered HTML: its closed drawer would show what is added here.
  else if (theirs && live.dataset.spSsr !== "1") live.append(document.importNode(theirs, true));
  const props = next.getAttribute("data-sp-props");
  if (props !== null && live.getAttribute("data-sp-props") !== props) live.setAttribute("data-sp-props", props);
  return true;
}

function morphElement(current, incoming) {
  if (opened.has(current)) return;
  if (current instanceof HTMLFormElement && incoming instanceof HTMLFormElement && !(isPlain(current) && isPlain(incoming))) return;
  if (Element.prototype.matches.call(incoming, REACT) && patchReact(current, incoming)) return;
  if (current.tagName === "FORM" && isRouterElement(current) && hasComponent(current)) return;
  // Hydrated Interactivity API island roots keep their live DOM node, signals, and context untouched
  // when the island namespace and initial SSR context are unchanged.
  if (
    current.hasAttribute("data-wp-interactive") &&
    !isRouterElement(current) &&
    current.getAttribute("data-wp-interactive") === incoming.getAttribute("data-wp-interactive")
  ) {
    const initialContext = islandContext(current);
    const nextContext = incoming.getAttribute("data-wp-context");
    if (initialContext === nextContext && Element.prototype.matches.call(current, UI)) {
      const key = incoming.getAttribute("data-wp-key");
      if (key) current.setAttribute("data-wp-key", key);
      if (!current.hasAttribute("data-wp-class--is-copied") && incoming.hasAttribute("class")) current.setAttribute("class", incoming.getAttribute("class"));
      morphChildren(current, incoming);
    }
    if (routerDrew || initialContext === nextContext) return;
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
  if (!current.hasAttribute("data-wp-text") || !isPart(current)) morphChildren(current, incoming);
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
      // A link or a form holds no state, and a stamp on it would drop what is typed in it at the next one.
      for (const el of targetCopy.querySelectorAll("[data-wp-interactive]")) {
        const form = el.tagName === "FORM" && hasComponent(el);
        if (isRouterElement(el) && !form) continue;
        const was = keepsIsland(existing, el);
        const kept = was && form && isPlain(el) && namesOther(was, el) ? null : was;
        // One that stays keeps the stamp it has: Preact would start it again without.
        const base = baseWpKey(el);
        const stamp = kept ? /sp-live-\d+$/.exec(kept.getAttribute("data-wp-key") ?? "")?.[0] : `sp-live-${++islandEpoch}`;
        if (stamp) el.setAttribute("data-wp-key", `${base ? `${base}::` : ""}${stamp}`);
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
  const running = [...document.querySelectorAll(`${REACT}[data-sp-hydrated="1"]`)].map((el) => [el, el.dataset.spReactIsland]);
  const docHtml = `<!DOCTYPE html><html><head>${headParts.join("")}</head><body>${bodyParts.join("")}</body></html>`;
  await router.actions.navigate(window.location.href, {
    html: docHtml,
    force: true,
    replace: true,
    loadingAnimation: false,
    screenReaderAnnouncement: false,
  });
  // The router takes away what the server didn't write, this mark of packages/frontend too.
  for (const [el, name] of running) if (el.isConnected && el.dataset.spReactIsland === name) el.dataset.spHydrated = "1";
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
  if (find() && needsRouter(find(), template.content)) await import("@wordpress/interactivity-router").catch(() => {});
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
    if (forms.going && !waited && target && needsRouter(target, template.content)) {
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
      let draws = needsRouter(target, template.content);
      let matched = matchRows(target, template.content, { reuse: !draws });
      // Nothing would start a component that went to another row.
      if (!draws && movesComponent(target, template.content)) {
        matched = matchRows(target, template.content, { place: true });
        draws = startsUi(target, template.content);
      }
      const { reused } = matched;
      for (const row of reused) for (const el of row.querySelectorAll(UI)) if (isOpened(el)) shut(el);
      keptKeys = new WeakMap();
      holdOpen(matched);
      ours = ours.filter((node) => node.isConnected);
      const served = htmlOf(template);
      const kept = keepEdited(target, template.content);
      if (kept.length > 0 || opened.size > 0) waiting.set(id, { region, again, at: pathname + search, opened: [...opened.keys()] });
      else waiting.delete(id);
      patched.set(id, (patched.get(id) ?? 0) + 1);
      typed = holdTyped(target);
      const { scrollX, scrollY } = window;
      const focused = target.contains(document.activeElement) && !reused.some((row) => row.contains(document.activeElement)) ? document.activeElement : null;
      const range = typeof focused?.selectionStart === "number" ? [focused.selectionStart, focused.selectionEnd] : null;
      const { anchorNode, anchorOffset, focusNode, focusOffset } = window.getSelection() ?? {};
      // The router remembers the page it is given, so that has the server's forms, not the kept ones.
      const swapped = draws && (await hydrateViaRouter(id, target, served));
      // The router can have put another element in its place.
      if (swapped) for (const [from, copy] of opened) if (!from.isConnected) {
        keptKeys.delete(copy);
        opened.delete(from);
      }
      const shown = swapped ? find() : target;
      if (!shown) return;
      // The router goes to the address's fragment, as if the visitor had followed a link to it.
      if (swapped && window.location.hash) window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
      // A reused row makes way first: moving the ones that stay would drop their focus.
      for (const row of reused) {
        if (row.contains(document.activeElement)) document.activeElement.blur();
        for (const el of row.querySelectorAll("input, textarea, select")) if (!el.form && !closest(el, `${OWN}, ${REACT}`)) clear(el);
        parentOf(row).append(row);
      }
      // The router compares with what it drew last, which misses a change patched in since then.
      morphRegion(shown, template.content);
      // The patch leaves alone what a component holds, but the router has drawn there too.
      if (swapped) for (const [form, copy] of kept) if (form.isConnected) morphElement(form, copy);
      typed.putBack();
      // Moving a row drops its focus.
      if (focused?.isConnected && document.activeElement === document.body) {
        focused.focus({ preventScroll: true });
        if (range) focused.setSelectionRange(...range);
        else if (focused.isContentEditable && focused.contains(anchorNode)) window.getSelection().setBaseAndExtent(anchorNode, anchorOffset, focusNode, focusOffset);
      }
    } finally {
      typed?.release();
      opened = new Map();
      forms.living = false;
    }
  })();
  forms.live = run.catch((error) => console.error(error));
  await forms.live;
}

const patched = new Map(); // the regions patched here -> how often
const asks = new Map(); // region id -> asks for its answer once more
const addresses = new Map(); // region id -> the address its subscription asks for

// Whether `answer` has a component that isn't in `target`, whatever the two hold.
function missesComponent(target, answer) {
  const [here, wanted] = [target, answer].map((root) => [...root.querySelectorAll(`[data-wp-interactive]:not([data-wp-interactive="sp/router"], ${REACT})`)].map((el) => islandIdentityKey(el, "")));
  return wanted.some((name) => {
    const at = here.indexOf(name);
    if (at >= 0) here.splice(at, 1);
    return at < 0;
  });
}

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
    // The router took a component that is gone to be there still. The next update has it draw one that starts.
    if (id !== except && missesComponent(target, answer)) continue;
    dropAdded(target, added);
    if (id === except) continue;
    routerDrew = true;
    try {
      morphRegion(target, answer);
    } catch (error) { // the page is drawn: what drew it still has to finish
      console.error(error);
    } finally {
      routerDrew = false;
    }
  }
  keptKeys = keys;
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
forms.patched = () => [...patched.values()].reduce((sum, n) => sum + n, 0);

// router.js has the router draw a page it has the HTML of as this, and calls `forms.drawn` after.
forms.drawing = (page) => {
  drawing = null;
  if (patched.size === 0) return page;
  drawing = new DOMParser().parseFromString(page, "text/html");
  for (const id of patched.keys()) {
    const [target, answer] = [document, drawing].map((root) => regionIn(root, id));
    if (target && answer) matchRows(target, answer);
  }
  return `<!DOCTYPE html>${htmlOf(drawing.documentElement)}`;
};
forms.drawn = () => {
  if (drawing) settle(drawing);
  drawing = null;
};

// router.js calls this on Back or Forward, and when an update came while a link's page was loading, with whether the visitor is still there. The router shows that page as
// it kept it, which can be from before an update, so each patched region gets its answer of now, as an update.
forms.refresh = (stays) => {
  const url = window.location.pathname + window.location.search;
  return Promise.all([...patched.keys()].map(async (id) => {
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

// Once the visitor has closed a component that stayed as it was, it is its row's again.
function closed() {
  setTimeout(() => { // once it has drawn that
    for (const [id, last] of waiting) {
      if (last.opened.length === 0 || last.at !== window.location.pathname + window.location.search || last.opened.some((el) => el.isConnected && isBusy(el))) continue;
      last.opened = [];
      void apply(id, last.region, last.again, last);
    }
  }, 100);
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
  for (const type of ["click", "keydown", "change", "reset"]) document.addEventListener(type, closed, true);
  document.addEventListener("sp:navigated", () => waiting.clear());
  document.querySelectorAll("[data-sp-live][data-sp-live-seed]").forEach(watch);
}
