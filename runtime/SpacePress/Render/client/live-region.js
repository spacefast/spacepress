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

// `form.id` is the field named "id" when the form has one.
const idOf = (el) => el.getAttribute("id");

// The roots of components that run in the browser, WordPress's and React's.
const COMPONENTS = '[data-wp-interactive]:not([data-wp-interactive="sp/router"]), [data-sp-react-island]';

const REACT = "[data-sp-react-island]";
// Where a React component shows the content the server wrote between its tags. A dialog can show it
// elsewhere on the page: packages/frontend says where (`spSlot`), and whose it is (`spIsland`).
const isAway = (island) => !!island.spSlot?.isConnected && !island.contains(island.spSlot);
const slotOf = (island) => (isAway(island) ? island.spSlot : [...island.querySelectorAll("sp-slot")].find((slot) => slot.closest(REACT) === island));
const islandOf = (slot) => (slot.spIsland && isAway(slot.spIsland) ? slot.spIsland : slot.closest(REACT));

// `querySelectorAll`, `closest` and `contains` as the server wrote the page, so also for what a component
// shows elsewhere.
function within(root, selector) {
  if (![...root.querySelectorAll(REACT)].some(isAway)) return [...root.querySelectorAll(selector)];
  const found = new Set();
  for (const el of root.querySelectorAll(`${selector}, ${REACT}`)) {
    if (el.matches(selector)) found.add(el);
    if (el.matches(REACT) && isAway(el)) for (const inner of within(el.spSlot, selector)) found.add(inner);
  }
  return [...found];
}
function nearest(el, selector) {
  if (!el?.closest("sp-slot")) return el?.closest(selector) ?? null;
  let at = el;
  while (at && !at.matches(selector)) at = at.localName === "sp-slot" && at.spIsland && isAway(at.spIsland) ? at.spIsland : at.parentElement;
  return at;
}
function holds(root, el) {
  for (let slot = el; slot; slot = slot.spIsland) {
    if (root.contains(slot)) return true;
    do slot = slot.parentElement?.closest("sp-slot"); while (slot && !(slot.spIsland && isAway(slot.spIsland)));
    if (!slot) return false;
  }
  return false;
}

// Pairs each component island under `root` with its HTML in the answer `incomingRoot`, in order.
function rememberIslands(root, incomingRoot) {
  const queues = new Map();
  for (const el of within(root, COMPONENTS)) {
    const key = islandIdentityKey(el, islandContext(el));
    if (queues.has(key)) queues.get(key).push(el);
    else queues.set(key, [el]);
  }
  for (const el of incomingRoot.querySelectorAll(COMPONENTS)) {
    const kept = queues.get(islandIdentityKey(el, el.getAttribute("data-wp-context")))?.shift();
    if (kept) serverIslands.set(kept, el);
  }
}

const FORM_ERROR = "data-sp-form-error"; // router.js's message on a form it couldn't send
const FIELDS = "input:not([type=hidden]), textarea, select";

const chosen = (options) => JSON.stringify(options.map((o) => o.value));

// What a field holds now, and what it held when the server's HTML was loaded. The browser fills in what
// the server left out: a select's first option, the middle of a range.
function fieldState(el) {
  if (el.tagName === "SELECT") {
    const options = [...el.options];
    const written = options.filter((o) => o.defaultSelected);
    const first = el.multiple || el.size > 1 ? [] : options.filter((o) => !o.disabled).slice(0, 1);
    return { now: chosen(options.filter((o) => o.selected)), served: chosen(written.length ? written : first) };
  }
  if (el.type === "checkbox" || el.type === "radio") return { now: el.checked, served: el.defaultChecked };
  if (el.value === el.defaultValue) return { now: el.value, served: el.value };
  const fresh = document.createElement("template");
  fresh.innerHTML = el.outerHTML;
  return { now: el.value, served: fresh.content.firstElementChild.value };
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

// The component in the form that may set `el`, if any. SpacePress's own components only show what the
// server wrote in them.
function componentOf(form, el) {
  let root = el;
  do {
    root = root.closest(`sp-slot, ${REACT}, [data-wp-interactive]:not([data-wp-interactive="spacepress/ui"], [data-wp-interactive="sp/router"])`);
    if (root?.localName !== "sp-slot") return root && form.contains(root) ? root : null;
    root = islandOf(root)?.parentElement;
  } while (root);
  return null;
}
// The form's fields, also those elsewhere that name it. In a template `form.elements` misses those.
const naming = new WeakMap(); // an answer -> its fields that name their form
const elementsOf = (form) => [...Object.getOwnPropertyDescriptor(HTMLFormElement.prototype, "elements").get.call(form)]; // a field can have that name
function fieldsOf(form) {
  if (form.isConnected) return elementsOf(form).filter((el) => el.matches(FIELDS));
  const inside = [...form.querySelectorAll(FIELDS)];
  const root = form.getRootNode();
  if (!idOf(form) || root.nodeType !== 11) return inside;
  if (!naming.has(root)) naming.set(root, [...root.querySelectorAll("[form]")].filter((el) => el.matches(FIELDS)));
  return [...inside, ...naming.get(root).filter((el) => el.getAttribute("form") === idOf(form) && !form.contains(el))];
}
const isOwn = (form, el) => !componentOf(form, el);

const NAMES_RECORD = /^(id|key|slug|uuid)$/;
const NAMES_A_RECORD = /[_-]id$|[a-z]I[dD]$/;
const RUNTIME_FIELD = /^_(sp_|wp)/;
const CHANGES_WITH_IT = /version|revision|status|state|updated|modified|etag/i;

// What tells a form apart: `exact` is where it posts with its hidden and read-only fields and its named
// buttons, or without any of those, the values the server gave its fields. `about` keeps only its id, or
// without one everything that isn't a version or a status, for when the others change with the record.
// `spot` is where it is on the page and what it asks for, however many rows of that it has.
// The runtime's own fields (`_sp_form` counts forms down the page) and WordPress's nonce say nothing about it.
function formRecord(form) {
  const own = (selector) => [...form.querySelectorAll(selector)].filter((el) => el.name && isOwn(form, el) && !RUNTIME_FIELD.test(el.name));
  const fixed = own('input[type="hidden"], input[readonly]').map((el) => [el.name, el.getAttribute("value")]);
  const buttons = own('button[name], input[type="submit"][name]').map((el) => [el.name, el.getAttribute("value")]);
  const plain = fixed.length + buttons.length === 0;
  const all = plain ? own(FIELDS).map((el) => [el.name, fieldState(el).served]) : [...fixed, ...buttons];
  const ids = [NAMES_RECORD, NAMES_A_RECORD].map((names) => all.filter(([name]) => names.test(name))).find((found) => found.length > 0);
  const action = form.getAttribute("action");
  const row = rowKey(form);
  const asks = new Set(own("input, textarea, select, button").map((el) => `${el.type} ${el.name.replace(/\d+/g, "#")}`));
  const path = [];
  // Between a React component and the server's content in it is what React drew.
  const above = (el) => (el.localName === "sp-slot" ? islandOf(el) : el.parentElement);
  for (let el = form.parentElement; el && !el.hasAttribute("data-sp-live"); el = above(el)) path.push(el.tagName);
  const exact = JSON.stringify([action, all, plain && row]);
  return {
    form,
    row,
    exact,
    own: JSON.stringify([exact, row]),
    about: JSON.stringify([action, ids ?? all.filter(([name]) => !CHANGES_WITH_IT.test(name))]),
    spot: JSON.stringify([action, row, path, [...asks].sort()]),
  };
}

// The records in `list` by what they have as `key`, in order.
function grouped(list, key) {
  const found = new Map();
  for (const x of list) {
    if (found.has(x[key])) found.get(x[key]).push(x);
    else found.set(x[key], [x]);
  }
  return found;
}

// Takes a form alike from `list` that nothing took yet: one in the same row, or else any.
function taker(list) {
  const taken = new Set();
  const [here, anywhere] = ["own", "exact"].map((key) => grouped(list, key));
  const take = (x) => { if (x) taken.add(x); return x; };
  const first = (queue = []) => {
    while (taken.has(queue[0])) queue.shift();
    return take(queue[0]);
  };
  return { taken, take, same: (f) => first(here.get(f.own)), alike: (f) => first(anywhere.get(f.exact)) };
}

// Pairs each of the forms in an answer with the held form about the same record, as its `was`.
function pairForms(held, next) {
  const { taken, take, same, alike } = taker(held);
  const [before, after] = [held, next].map((list) => ["about", "spot"].map((key) => grouped(list, key)));
  // What a component or a chosen file holds can't be moved to another element: such a form stays in place.
  for (const h of held) {
    if (!h.edited || !h.fixed) continue;
    const f = after[1].get(h.spot)?.[before[1].get(h.spot).indexOf(h)];
    if (f && !f.was) f.was = take(h);
  }
  // Two forms can come to name one record: each stays where it is.
  for (const [spot, forms] of after[1]) {
    forms.forEach((f, i) => {
      const was = before[1].get(spot)?.[i];
      if (!f.was && was?.own === f.own && !taken.has(was)) f.was = take(was);
    });
  }
  for (const f of next) f.was ??= same(f);
  for (const f of next) f.was ??= alike(f);
  // Else the form at the same count: a message box that carries the last id, a row whose version changed.
  after.forEach((groups, n) => {
    for (const [value, forms] of groups) {
      const was = before[n].get(value) ?? [];
      // Rows with other keys are other records, also when their forms share an id.
      const one = forms.length === 1 && was.length === 1;
      forms.forEach((f, i) => { if (!f.was && was[i] && (one || was[i].row === f.row) && !taken.has(was[i])) f.was = take(was[i]); });
    }
  });
}

const stateOf = (component) => [...component.querySelectorAll("input, textarea, select")].map((el) => (el.type === "hidden" ? el.value : fieldState(el).now)).join("\n");
const components = new WeakMap(); // a component in a form -> what its fields held before the visitor used it

// A component may set its fields by itself when it starts. Only what changes after the visitor used it is theirs.
function noteUse(event) {
  if (!event.target?.closest?.("form")) return;
  for (let el = event.target.closest(COMPONENTS); el; el = el.parentElement?.closest(COMPONENTS)) {
    if (!components.get(el)?.used) components.set(el, { state: stateOf(el), used: event.type !== "focusin" });
  }
}

const serverFields = new WeakMap(); // a kept form -> the fields of the form the server has in its place

// Whether the visitor has put something in the form that isn't sent yet: typed or chose it, set it with
// a component, or had it refused. The server writes what it refused back into the form, so then
// `server`, the fields of the form in the next answer, says what they were.
function isEdited(form, server = serverFields.get(form)) {
  const own = fieldsOf(form).filter((el) => !el.readOnly && isOwn(form, el)).map(holdField);
  if ([...form.querySelectorAll(COMPONENTS)].some((el) => components.get(el)?.used && components.get(el).state !== stateOf(el))) return true;
  if (own.some((x) => x.type === "file" && x.el.value !== "")) return true;
  if (!server || form.getAttribute("data-sp-form-state") !== "error") return own.some((x) => x.type !== "file" && x.now !== x.served);
  const same = (x) => (y) => y.name === x.name && y.type === x.type && (!isTick(x) || y.value === x.value);
  return own.some((x) => {
    const at = own.filter(same(x)).indexOf(x);
    return x.type !== "file" && x.now !== server.filter(same(x))[at]?.now;
  });
}

const keptForms = new WeakMap(); // a form in an answer -> the form on the page it is a copy of, which stays as it is

// Puts a copy of `form`, as the server wrote it, in the place of `next` in an answer.
function keepForm(next, form, answer) {
  const copy = form.cloneNode(true);
  const inside = (root) => [...root.querySelectorAll(COMPONENTS)];
  const live = inside(form);
  inside(copy).forEach((el, i) => {
    const server = serverIslands.get(live[i]);
    if (server && copy.contains(el)) el.replaceWith(server.cloneNode(true));
  });
  copy.querySelectorAll(`[${FORM_ERROR}]`).forEach((box) => box.remove());
  for (const el of [copy, ...copy.querySelectorAll("[data-sp-pending]")]) el.removeAttribute("data-sp-pending");
  copy.removeAttribute("aria-busy");
  // Where the form is on the page, and WordPress's nonce, are the answer's.
  if (next.hasAttribute("data-wp-key")) copy.setAttribute("data-wp-key", next.getAttribute("data-wp-key"));
  else copy.removeAttribute("data-wp-key");
  for (const from of next.querySelectorAll('input[type="hidden"]')) {
    if (!RUNTIME_FIELD.test(from.name)) continue;
    for (const el of [...copy.querySelectorAll('input[type="hidden"]'), ...form.querySelectorAll('input[type="hidden"]')]) {
      if (el.name === from.name) el.setAttribute("value", from.value);
    }
  }
  // Its fields and buttons elsewhere on the page name it by its id.
  if (idOf(next) && idOf(form)) for (const el of answer.querySelectorAll(`[form="${CSS.escape(idOf(next))}"]`)) el.setAttribute("form", idOf(form));
  next.replaceWith(copy);
  keptForms.set(copy, form);
  return copy;
}

const isTick = (x) => x.type === "checkbox" || x.type === "radio";
const holdField = (el) => ({ el, name: el.name, type: el.type, value: el.getAttribute("value"), ...fieldState(el) });

// Puts back what was typed into `el`; else, with `reset`, it shows what the server sent.
function restoreField(el, from, was, reset) {
  const same = (a) => !!a && a.name === el.name && a.type === el.type;
  if (el.type === "file") {
    if (reset) el.value = ""; // a chosen file can't be moved
    return;
  }
  if (!same(from)) return;
  const keep = same(was) && was.now !== was.served && (!isTick(el) || was.value === from.value);
  if (keep || reset) setField(el, from, keep ? was.now : undefined);
}

/**
 * Rows are patched by position, so once one goes, a form element can belong to the next record. Call
 * this before a patch, and its `restore` after: what the visitor typed, the focus and a failed submit's
 * message are then with the record they were about, or gone with it. A form the visitor has filled in
 * stays as it is until it is sent, so it is sent for the record it was filled in for. `swapped` says
 * WordPress's router drew the region, which resets fields it redraws and takes a moment, so typing in
 * the meantime counts.
 */
function holdForms(target, answer) {
  const focused = holds(target, document.activeElement) ? document.activeElement : null;
  const held = within(target, "form").map((form) => ({
    ...formRecord(form),
    fields: fieldsOf(form).map(holdField),
    edited: form.getAttribute("data-sp-form-state") === "error" || isEdited(form),
    fixed: [...form.querySelectorAll('[type="file"]')].some((el) => el.value !== "")
      || [...form.querySelectorAll(COMPONENTS)].some((el) => componentOf(form, el)),
    error: form.querySelector(`:scope > [${FORM_ERROR}]`),
    focus: focused ? elementsOf(form).indexOf(focused) : -1,
  }));
  const next = [...answer.querySelectorAll("form")].map(formRecord);
  pairForms(held, next);
  let kept = false;
  const served = next.map((f) => {
    if (!f.was?.edited) return f;
    const { form } = f.was;
    const server = fieldsOf(f.form).map(holdField);
    // A refused form without fields shows its message for as long as it is about the same record.
    if (!isEdited(form, server) && (f.was.fields.length > 0 || f.was.exact !== f.exact)) return f;
    kept = true;
    serverFields.set(form, server);
    return { ...formRecord(keepForm(f.form, form, answer)), was: f.was };
  });
  // A field in none of the region's forms. The region may be inside a form.
  const isLoose = (root) => (el) => {
    const form = el.closest("form");
    const named = el.getAttribute("form");
    return !(form && holds(root, form)) && !(named && within(root, `form[id="${CSS.escape(named)}"]`).length > 0);
  };
  const loose = within(target, FIELDS).filter(isLoose(target)).map(holdField);
  // React keeps what it wrote in its fields to itself, and WordPress's router writes the server's over it.
  // So in every region: it draws the whole page.
  const drawn = () => within(document, `${REACT} :is(input, textarea, select)`)
    .filter((el) => el.type !== "file" && el.closest(`sp-slot, ${REACT}`).localName !== "sp-slot")
    .map((el) => ({ el, value: el.value, checked: el.checked, island: el.closest(REACT), props: el.closest(REACT).getAttribute("data-sp-props") }));
  let react = drawn();
  let restored = false;
  const acted = () => setTimeout(() => { if (!restored) react = drawn(); }); // once React has handled it
  const caret = () => (typeof focused?.selectionStart === "number" ? [focused.selectionStart, focused.selectionEnd] : null);
  let range = caret();
  const address = focused && !focused.form ? focused.getAttribute("href") : null;
  const typing = (event) => {
    const was = [...held.flatMap((h) => h.fields), ...loose].find((f) => f.el === event.target);
    if (was) was.now = fieldState(was.el).now;
    if (event.target === focused) range = caret();
  };
  document.addEventListener("input", typing, true);
  for (const type of ["input", "click"]) document.addEventListener(type, acted, true);
  const release = () => {
    document.removeEventListener("input", typing, true);
    for (const type of ["input", "click"]) document.removeEventListener(type, acted, true);
  };

  const restore = (now, swapped) => {
    restored = true;
    const { same, alike } = taker(served);
    const about = new Map(); // a held form -> the form about the same record now
    const shown = within(now, "form").map(formRecord);
    for (const f of shown) f.from = same(f);
    for (const f of shown) f.from ??= alike(f);
    for (const { form, from } of shown) {
      if (!from) continue;
      const { was } = from;
      if (was) about.set(was, form);
      // The element is another record's now, or the record has another element.
      const moved = was ? was.form !== form : held.some((h) => h.form === form);
      const [mine, theirs] = [fieldsOf(form), fieldsOf(from.form)];
      // Its fields elsewhere are patched like the rows they are in, also when the form stays.
      const apart = mine.length === theirs.length && mine.some((el) => !form.contains(el));
      if (!moved && !swapped && !apart) continue;
      mine.forEach((el, n) => {
        const reset = moved || !form.contains(el);
        const held = isTick(el) ? was?.fields.find((x) => x.name === el.name && x.type === el.type && x.value === theirs[n]?.getAttribute("value")) : was?.fields[n];
        if (reset || isOwn(form, el)) restoreField(el, theirs[n], held, reset);
      });
    }
    if (swapped) {
      for (const { el, value, checked, island, props } of react) {
        if (!el.isConnected) continue;
        // New props can say something else in a field the visitor doesn't write in: React has drawn that.
        if ((el.type === "hidden" || el.tagName === "SELECT") && island.getAttribute("data-sp-props") !== props) continue;
        if (el.value !== value) el.value = value;
        if (el.checked !== checked) el.checked = checked;
      }
      const theirs = [...answer.querySelectorAll(FIELDS)].filter(isLoose(answer));
      within(now, FIELDS).filter(isLoose(now)).forEach((el, n) => restoreField(el, theirs[n], loose.find((was) => was.el === el), false));
    }

    for (const h of held) if (h.error && h.error.parentNode !== (about.get(h) ?? null)) h.error.remove();
    for (const h of held) if (h.error && !h.error.isConnected) {
      const form = about.get(h);
      if (form && !form.hasAttribute("data-sp-pending")) form.append(h.error); // not one sent again since
    }

    const was = held.find((h) => h.focus >= 0);
    // The visitor has moved on, or nothing has moved: a row the patch moved in the page lost its focus.
    if (document.activeElement !== focused && document.activeElement !== document.body) return;
    const kept = was ? about.get(was) === was.form : !address || focused.getAttribute("href") === address || focused.closest("[data-wp-key]") !== null;
    if (kept) {
      if (focused?.isConnected && document.activeElement !== focused) {
        focused.focus({ preventScroll: true });
        if (range && typeof focused.selectionStart === "number") focused.setSelectionRange(...range);
      }
      return;
    }
    const el = was ? about.has(was) && elementsOf(about.get(was))[was.focus] : within(now, "a[href]").find((a) => a.getAttribute("href") === address);
    if (el) {
      el.focus({ preventScroll: true });
      if (document.activeElement !== el) return void document.activeElement?.blur(); // in a closed panel
      if (range && typeof el.selectionStart === "number") el.setSelectionRange(...range);
    } else if (was && document.activeElement === focused) {
      focused.blur(); // Its record left: typing or pressing Enter would act on another one.
    }
  };
  return { restore, release, kept };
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
  for (const el of within(root, "[data-wp-interactive]")) {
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
  for (const el of within(root, "[data-wp-interactive]")) {
    const ctx = islandContext(el);
    const key = islandIdentityKey(el, ctx);
    const list = existing.get(key);
    const info = { el, ns: el.getAttribute("data-wp-interactive"), ctx, tagName: el.tagName };
    if (list) list.push(info);
    else existing.set(key, [info]);
  }
  return existing;
}

// The existing island that the incoming island `el` keeps (taking it from `existing`): same identity,
// tag, namespace and context.
function keepsIsland(existing, el) {
  const nextCtx = el.getAttribute("data-wp-context");
  const queue = existing.get(islandIdentityKey(el, nextCtx));
  const match = queue && queue.length > 0 ? queue.shift() : null;
  return match && match.tagName === el.tagName && match.ns === el.getAttribute("data-wp-interactive") && match.ctx === nextCtx ? match.el : null;
}

function baseWpKey(el) {
  const raw = el.getAttribute("data-wp-key");
  if (!raw) return null;
  const cleaned = raw.replace(/(?:^|::)sp-live-\d+$/, "");
  return cleaned || null;
}

// The author's `key` of the rows `el` is in, outermost last. The router's own regions aren't rows, and an
// answer doesn't have what is around its region.
function rowKey(el) {
  let key = "";
  const next = (from) => nearest(from, "[data-wp-key], [data-sp-live]");
  for (let row = next(el); row && !row.hasAttribute("data-sp-live"); row = next(row.parentElement)) {
    if (!row.hasAttribute("data-wp-router-region") && baseWpKey(row)) key += `${baseWpKey(row)}/`;
  }
  return key;
}

// The rows under `root`, in order. A component's own key names the component.
const rowKeys = (root) => within(root, "[data-wp-key]:not([data-wp-interactive], [data-wp-router-region])").map(baseWpKey).join();

// `Render/Ui.php` counts its components down the page, so such an id is a place, not a name.
const isCounted = (el) => el.getAttribute("data-wp-interactive") === "spacepress/ui" && /^sp-[a-z]+-\d+$/.test(idOf(el));

function islandIdentityKey(el, contextValue) {
  if (idOf(el) && !isCounted(el)) return `id:${idOf(el)}`;
  const row = rowKey(el.parentElement);
  const wpKey = baseWpKey(el);
  if (wpKey) return `${row}wp:${wpKey}`;
  const ns = el.getAttribute("data-wp-interactive") ?? "";
  return `${row}island:${el.tagName}:${ns}:${contextValue ?? el.getAttribute("data-sp-props") ?? ""}`;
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
  if (keptForms.get(next) === live) return true;
  if (live.nodeName !== next.nodeName) return false;
  if (next.nodeType === 3) {
    // Text the server didn't change may be the component's own by now.
    if (write && was?.nodeValue !== next.nodeValue && live.nodeValue !== next.nodeValue) live.nodeValue = next.nodeValue;
    return true;
  }
  if (next.matches(REACT)) return patchReact(live, next, write);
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
  if (next.nodeName === "TEXTAREA" || next.hasAttribute("data-wp-text")) return true;
  const mine = serverNodes(live);
  // The component adds nodes of its own beside these: only the router can tell them apart.
  if (theirs.some((n) => n.nodeName === "TEMPLATE") || mine.length !== theirs.length) return !!was?.isEqualNode(next);
  const before = was ? serverNodes(was) : [];
  const known = before.length === theirs.length;
  return theirs.every((n, i) =>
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
function needsIslandHydration(target, incomingRoot) {
  if (!target || !incomingRoot || typeof incomingRoot.querySelectorAll !== "function") return false;
  const incomingIslands = [...incomingRoot.querySelectorAll("[data-wp-interactive]")];
  if (incomingIslands.length === 0) return false;
  const existing = existingIslands(target);
  return incomingIslands.some((el) => !keepsIsland(existing, el));
}

function nodeKey(node) {
  if (!node || node.nodeType !== 1) return null;
  if (node.hasAttribute(FORM_ERROR)) return FORM_ERROR;
  if (idOf(node) && !isCounted(node)) return `id:${idOf(node)}`;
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
      if (attr.name === "data-sp-pending" || (attr.name === "open" && current.tagName === "DETAILS")) continue;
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
  // Preserve user-typed text in <textarea>.
  if (current.tagName === "TEXTAREA" && incoming.tagName === "TEXTAREA") {
    const prevDefault = current.defaultValue;
    const typed = current.value !== prevDefault;
    const nextDefault = incoming.textContent ?? "";
    sync();
    if (!isDriven(incoming, "value") && prevDefault !== nextDefault) {
      current.defaultValue = nextDefault;
      if (document.activeElement !== current && !typed) current.value = nextDefault;
    }
    return true;
  }

  // Preserve user-typed text / checked state in <input>.
  if (current.tagName === "INPUT" && incoming.tagName === "INPUT") {
    const { now, served } = fieldState(current);
    const typed = now !== served;
    const prevDefaultVal = current.getAttribute("value");
    const nextDefaultVal = incoming.getAttribute("value");
    const prevDefaultChecked = current.hasAttribute("checked");
    const nextDefaultChecked = incoming.hasAttribute("checked");
    sync();
    if (!isDriven(incoming, "value") && prevDefaultVal !== nextDefaultVal && nextDefaultVal !== null && document.activeElement !== current && !typed) {
      current.value = nextDefaultVal;
    }
    if (!isDriven(incoming, "checked") && prevDefaultChecked !== nextDefaultChecked && document.activeElement !== current && !typed) {
      current.checked = nextDefaultChecked;
    }
    return true;
  }

  sync();
  return false;
}

// Whether a React component stays. It draws itself, with the new props too, around the server's content in
// it. One that hasn't started is still the server's HTML.
function patchReact(live, next, write) {
  const given = ["data-sp-props", "data-sp-has-children"];
  const same = given.every((name) => live.getAttribute(name) === next.getAttribute(name));
  if (live.getAttribute("data-sp-react-island") !== next.getAttribute("data-sp-react-island") || !(same || live.dataset.spHydrated === "1")) return false;
  if (!write) return true;
  const [mine, theirs] = [slotOf(live), slotOf(next)];
  if (mine && theirs) morphChildren(mine, theirs);
  else if (theirs && !live.hasAttribute("data-sp-has-children")) live.append(document.importNode(theirs, true));
  for (const name of same ? [] : given) {
    if (next.hasAttribute(name)) live.setAttribute(name, next.getAttribute(name));
    else live.removeAttribute(name);
  }
  return true;
}

function morphElement(current, incoming) {
  if (keptForms.get(incoming) === current) return;
  if (incoming.matches(REACT) && patchReact(current, incoming, true)) return;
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

// Morph an already-parsed fragment into the region (morphChildren imports nodes, so the fragment stays reusable).
function morphRegion(target, fragment) {
  snapshotIslands(target);
  morphChildren(target, fragment);
  snapshotIslands(target);
}

const FIELD_PARTS = "input, textarea, option";

// A copy of `el` as the server would write it now: its fields hold what they do on the page, and a React
// component has the server's HTML instead of what it drew, which the router would add once more.
function written(el) {
  if (el.nodeType !== 1) return el.cloneNode(true);
  let from = el.childNodes;
  if (el.matches(REACT)) {
    const slot = slotOf(el);
    const server = serverIslands.get(el);
    if (server) {
      const copy = server.cloneNode(true);
      if (slot) slotOf(copy)?.replaceWith(written(slot)); // what the visitor typed in it counts
      return copy;
    }
    if (el.dataset.spSsr !== "1") from = slot ? [slot] : [];
  } else if (!el.querySelector(REACT)) {
    const copy = el.cloneNode(true);
    const parts = (root) => [...(root.matches(FIELD_PARTS) ? [root] : []), ...root.querySelectorAll(FIELD_PARTS)];
    const now = parts(el);
    parts(copy).forEach((field, i) => writeField(field, now[i]));
    return copy;
  }
  const copy = el.cloneNode(false);
  copy.append(...[...from].map(written));
  return copy;
}
function writeField(field, el) {
  if (el.tagName === "OPTION") field.toggleAttribute("selected", el.selected);
  else if (el.tagName === "TEXTAREA") field.textContent = el.value;
  else if (el.type === "checkbox" || el.type === "radio") field.toggleAttribute("checked", el.checked);
  else if (el.type !== "file" && el.type !== "password") field.setAttribute("value", el.value);
}

// The page as it is now, with `answers` (region id -> HTML) in its `<Live>` regions. Only top-level
// `[data-wp-router-region]` elements and the `<head>` metadata the router inspects (title, stylesheets,
// interactivity data, router scripts) are written, never the whole document.
function pageHtml(answers) {
  const head = document.head?.querySelectorAll(
    'title, style, link[rel="stylesheet"], script[id="wp-script-module-data-@wordpress/interactivity"], script[type="module"][src][data-wp-router-options]',
  ) ?? [];
  const body = [...document.querySelectorAll("[data-wp-router-region]")].filter((r) => !r.parentElement?.closest("[data-wp-router-region]")).map((region) => {
    const copy = written(region);
    const regions = [...answers].map(([id, html]) => {
      const [live, target] = [document, copy].map((root) => root.querySelector(`[data-sp-live="${CSS.escape(id)}"]`));
      return { live, target, html };
    }).filter(({ target }) => target);
    for (const { live, target, html } of regions) {
      const existing = existingIslands(live);
      target.innerHTML = html;
      // Stamp a fresh `data-wp-key` on any inserted or context-changed island so Preact mounts a
      // fresh hydrated instance with the new server context rather than keeping stale client state.
      // One that stays keeps the stamp it has: Preact would start it again without. A link or a form
      // holds no state, and a stamp on it would start the components in it again.
      for (const el of target.querySelectorAll("[data-wp-interactive]")) {
        if (isRouterElement(el)) continue;
        const kept = keepsIsland(existing, el);
        const base = baseWpKey(el);
        const stamp = kept ? /sp-live-\d+$/.exec(kept.getAttribute("data-wp-key") ?? "")?.[0] : `sp-live-${++islandEpoch}`;
        if (stamp) el.setAttribute("data-wp-key", `${base ? `${base}::` : ""}${stamp}`);
      }
    }
    for (const el of copy.querySelectorAll("[data-sp-pending]")) {
      el.removeAttribute("data-sp-pending");
      if (el.tagName === "FORM") el.removeAttribute("aria-busy");
      else el.removeAttribute("disabled");
    }
    copy.querySelectorAll(`[${FORM_ERROR}]`).forEach((box) => box.remove());
    return copy.outerHTML;
  });
  return `<!DOCTYPE html><html><head>${[...head].map((el) => el.outerHTML).join("")}</head><body>${body.join("")}</body></html>`;
}

// The router writes what the fields outside `target` hold into them as the server's own. The answer
// puts the server's back, so what a visitor typed there still counts as typed.
function holdDefaults(target) {
  const held = [...document.querySelectorAll("[data-wp-router-region] :is(input:not([type=hidden], [type=file]), textarea, select)")]
    .filter((el) => !holds(target, el))
    .map((el) => [el, el.tagName === "SELECT" ? [...el.options].map((o) => [o, o.defaultSelected]) : isTick(el) ? el.defaultChecked : el.defaultValue]);
  return () => {
    for (const [el, was] of held) {
      if (!el.isConnected) continue;
      if (el.tagName === "SELECT") {
        const now = [...el.options].map((o) => o.selected);
        for (const [option, selected] of was) option.defaultSelected = selected;
        [...el.options].forEach((o, i) => { o.selected = now[i]; });
      } else if (isTick(el)) {
        const now = el.checked;
        el.defaultChecked = was;
        el.checked = now;
      } else if (el.defaultValue !== was) {
        const now = el.value;
        el.defaultValue = was;
        if (el.value !== now) el.value = now;
      }
    }
  };
}

/**
 * Re-hydrate a `<Live>` update via `@wordpress/interactivity-router` when the update inserts a new
 * `[data-wp-interactive]` island root or changes `data-wp-context` on an existing island root.
 * Context-changed islands receive a fresh `data-wp-key` so Preact unmounts the stale instance and
 * hydrates a fresh one with the new server context.
 */
async function hydrateViaRouter(id, liveTarget, regionHtml) {
  if (!nearest(liveTarget, "[data-wp-router-region]")) return false;
  let router;
  try {
    router = await import("@wordpress/interactivity-router");
  } catch {
    return false;
  }
  if (!router?.actions?.navigate) return false;
  const putDefaults = holdDefaults(liveTarget);
  const running = [...document.querySelectorAll(`${REACT}[data-sp-hydrated="1"]`)].map((el) => [el, el.dataset.spReactIsland]);
  await router.actions.navigate(window.location.href, {
    html: pageHtml(new Map([[id, regionHtml]])),
    force: true,
    replace: true,
    loadingAnimation: false,
    screenReaderAnnouncement: false,
  });
  putDefaults();
  // The router takes away what the server didn't write, this mark of packages/frontend too.
  for (const [el, name] of running) if (el.isConnected && el.dataset.spReactIsland === name) el.dataset.spHydrated = "1";
  const refreshed = document.querySelector(`[data-sp-live="${CSS.escape(id)}"]`);
  if (refreshed) snapshotIslands(refreshed, true);
  return true;
}

const waiting = new Map(); // region id -> the last answer, while a form in the region is kept instead of its own

// Going back to a page shows the server's forms, not ones kept for what was typed in them. The router
// draws a page from memory at a click on a fragment too, so it gets that page once the visitor has left.
forms.leaving = () => {
  if (waiting.size === 0) return undefined;
  const [{ href }] = waiting.values();
  const html = pageHtml(new Map([...waiting].map(([id, { region }]) => [id, region])));
  return (actions) => {
    waiting.clear();
    void actions.prefetch(href, { html, force: true });
  };
};

// Once nothing is waiting in a kept form any more, the form is the server's again.
function letGo(event) {
  const form = event.target?.form ?? event.target?.closest?.("form");
  if (!form || event.isComposing || !serverFields.has(form)) return;
  setTimeout(() => { // once a reset, or the component, has acted
    const id = nearest(form, "[data-sp-live]")?.dataset.spLive;
    const last = waiting.get(id);
    if (!last || !form.isConnected || form.hasAttribute("data-sp-pending") || isEdited(form)) return;
    void apply(id, last.region, last.again, undefined, last);
  });
}

function parse(region) {
  const template = document.createElement("template");
  template.innerHTML = region;
  return template;
}

// Shows the answer `region`. `template` is that answer parsed, which this changes. `last` is its entry in
// `waiting` when it is shown once more: a newer answer shown in the meantime wins.
async function apply(id, region, again, template = parse(region), last = undefined) {
  const find = () => document.querySelector(`[data-sp-live="${CSS.escape(id)}"]`);
  // A row that came or went goes through the router too: it compares the next page with what it drew last.
  const needsRouter = (target) => rowKeys(target) !== rowKeys(template.content) || needsIslandHydration(target, template.content) || needsRedraw(target, template.content);
  const { pathname, search } = window.location;
  // Loaded before the forms are read, so nobody types in one while it loads.
  if (find() && needsRouter(find())) await import("@wordpress/interactivity-router").catch(() => {});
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
    if (forms.going && !waited && target && needsRouter(target)) {
      const late = new Promise((resolve) => { setTimeout(resolve, 10_000, true); });
      while (forms.going && !waited) waited = (await Promise.race([forms.going, late])) === true;
      continue;
    }
    break;
  }

  const target = find();
  if (!target || (last && waiting.get(id) !== last)) return;
  if (window.location.pathname !== pathname || window.location.search !== search) return again();

  let held = { restore() {}, release() {}, kept: false };
  try {
    held = holdForms(target, template.content);
  } catch (error) { // the update is worth more than what it would keep
    console.error(error);
    template = parse(region);
  }
  forms.living = true;
  if (held.kept) waiting.set(id, { region, again, href: window.location.href });
  else waiting.delete(id);
  const run = (async () => {
    try {
      const redraw = needsRouter(target);
      const { scrollX, scrollY } = window;
      const swapped = redraw && (await hydrateViaRouter(id, target, template.innerHTML));
      const shown = swapped ? find() : target;
      if (!shown) return;
      // The router goes to the address's fragment, as if the visitor had followed a link to it.
      if (swapped && window.location.hash) window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
      // The router compares with what it drew last, which misses a change patched in since then.
      morphRegion(shown, template.content);
      held.restore(shown, swapped);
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
      const parsed = parse(answer.html);
      const normalized = parsed.innerHTML;
      if (normalized === html.get(id)) return;
      html.set(id, normalized);
      apply(id, answer.html, () => {
        const current = element.isConnected ? element : document.querySelector(`[data-sp-live="${CSS.escape(id)}"]`);
        html.set(id, current?.innerHTML ?? "");
        subscribe(kinds, undefined);
      }, parsed);
    }, undefined, initial);
  };
  subscribe(kinds, seed.token ? { token: seed.token, data: { html: element.innerHTML, kinds } } : undefined);
}

if (typeof document !== "undefined" && typeof document.querySelectorAll === "function") {
  for (const type of ["focusin", "pointerdown", "keydown", "beforeinput", "click"]) document.addEventListener(type, noteUse, true);
  for (const type of ["input", "change", "click", "reset", "compositionend"]) document.addEventListener(type, letGo, true);
  // Sent: what its components hold now is no longer waiting.
  document.addEventListener("sp:navigated", () => {
    waiting.clear();
    for (const el of document.querySelectorAll('form[data-sp-form-state="success"] :is([data-wp-interactive], [data-sp-react-island])')) components.delete(el);
  });
  // Before the router draws the other page.
  window.addEventListener("popstate", () => {
    const [last] = waiting.values();
    const page = (url) => url.pathname + url.search;
    if (!last || page(new URL(last.href)) === page(window.location)) return;
    const left = forms.leaving();
    void import("@wordpress/interactivity-router").then(({ actions }) => left?.(actions)).catch(() => {});
  }, true);

  document.querySelectorAll("[data-sp-live][data-sp-live-seed]").forEach(watch);
}
