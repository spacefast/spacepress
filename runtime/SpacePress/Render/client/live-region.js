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

// What a field holds now, and what it held when the server's HTML was loaded.
function fieldState(el) {
  if (el.type === "checkbox" || el.type === "radio") return { now: el.checked, served: el.defaultChecked };
  const chosen = (select, on) => JSON.stringify([...select.options].filter(on).map((o) => o.value));
  const read = (field) => (field.tagName === "SELECT" ? chosen(field, (o) => o.selected) : field.value);
  const now = read(el);
  const written = el.tagName === "SELECT" ? chosen(el, (o) => o.defaultSelected) : el.defaultValue;
  if (now === written) return { now, served: written };
  // The browser fills in what the server left out: a select's first option, the middle of a range.
  const fresh = document.createElement("template");
  fresh.innerHTML = el.outerHTML;
  return { now, served: read(fresh.content.firstElementChild) };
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

// Whether `el` is the form's own, not one a component inside the form may set. SpacePress's own
// components only show what the server wrote in them.
const isOwn = (form, el) => {
  const island = el.closest('[data-wp-interactive]:not([data-wp-interactive="spacepress/ui"])');
  return !island || island === form || !form.contains(island);
};

const NAMES_RECORD = /^(id|key|slug|uuid)$/;
const NAMES_A_RECORD = /[_-]id$|[a-z]I[dD]$/;
const RUNTIME_FIELD = /^_(sp_|wp)/;
const CHANGES_WITH_IT = /version|revision|status|state|updated|modified|etag/i;

// What tells a form apart: `exact` is where it posts with its hidden and read-only fields and its named
// buttons, or without any of those, the values the server gave its fields. `about` keeps only its id, or
// without one everything that isn't a version or a status, for when the others change with the record.
// `place` is where it is on the page and what it asks for, and `spot` the same whatever its buttons say.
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
  const exact = JSON.stringify([action, all, plain && row]);
  const spot = [action, row, all.map(([name]) => name), own(FIELDS).map((el) => [el.type, el.name])];
  return {
    form,
    named: ids !== undefined,
    exact,
    own: JSON.stringify([exact, row]),
    about: JSON.stringify([action, ids ?? all.filter(([name]) => !CHANGES_WITH_IT.test(name))]),
    place: JSON.stringify([spot, buttons]),
    spot: JSON.stringify(spot),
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
  for (const f of next) f.was = same(f);
  for (const f of next) f.was ??= alike(f);
  // Else the form at the same count, when as many are alike as before. Forms in one place that name records
  // are about others now, unless there is only one: a message box that carries the last id, or a row's
  // with an id we don't know.
  for (const key of ["about", "place", "spot"]) {
    const before = grouped(held, key);
    for (const [value, forms] of grouped(next, key)) {
      const was = before.get(value);
      if (was?.length !== forms.length || (key !== "about" && forms.length > 1 && forms[0].named)) continue;
      forms.forEach((f, i) => { if (!f.was && !taken.has(was[i])) f.was = take(was[i]); });
    }
  }
}

// Whether the visitor has put something in the held form that isn't sent yet: typed it, had it refused
// (the server then wrote it back into the form), or set it with a component.
function isEdited({ form, fields }) {
  if (form.getAttribute("data-sp-form-state") === "error" || fields.some((x) => !x.fixed && x.now !== x.served)) return true;
  const hidden = (el) => [...el.querySelectorAll('input[type="hidden"]')].map((x) => x.value).join("\n");
  return [...form.querySelectorAll("[data-wp-interactive]")].some((el) => serverIslands.has(el) && hidden(el) !== hidden(serverIslands.get(el)));
}

// Whether the form `next` can still hold what the form `form` does: the fields it has, the options chosen.
function fits(form, next) {
  const theirs = [...next.querySelectorAll(FIELDS)];
  const picks = (el) => el.type === "checkbox" || el.type === "radio";
  return [...form.querySelectorAll(FIELDS)].filter((el) => el.name && isOwn(form, el) && (!picks(el) || el.checked)).every((el) => {
    const same = theirs.filter((x) => x.name === el.name && x.type === el.type && (!picks(el) || x.value === el.value));
    if (el.tagName !== "SELECT") return same.length > 0;
    return [...el.selectedOptions].every((o) => same.some((x) => [...x.options].some((y) => y.value === o.value)));
  });
}

// Replaces the form `next` in an answer with the one on the page, as the server wrote it.
function keepForm(next, form) {
  const copy = form.cloneNode(true);
  const islands = (root) => [...root.querySelectorAll("[data-wp-interactive]")];
  const live = islands(form);
  islands(copy).forEach((el, i) => {
    const server = serverIslands.get(live[i]);
    if (server && copy.contains(el)) el.replaceWith(server.cloneNode(true));
  });
  copy.querySelectorAll(`[${FORM_ERROR}]`).forEach((box) => box.remove());
  for (const el of [copy, ...copy.querySelectorAll("[data-sp-pending]")]) el.removeAttribute("data-sp-pending");
  copy.removeAttribute("aria-busy");
  // Where the form is on the page, and WordPress's nonce, are the answer's.
  if (next.hasAttribute("data-wp-key")) copy.setAttribute("data-wp-key", next.getAttribute("data-wp-key"));
  else copy.removeAttribute("data-wp-key");
  for (const el of copy.querySelectorAll('input[type="hidden"]')) {
    const from = RUNTIME_FIELD.test(el.name) && [...next.elements].find((x) => x.name === el.name);
    if (from) el.setAttribute("value", from.value);
  }
  next.replaceWith(copy);
}

const holdField = (el) => ({ el, name: el.name, type: el.type, fixed: el.readOnly === true, ...fieldState(el) });

// Puts back what was typed into `el`; else, with `reset`, it shows what the server sent.
function restoreField(el, from, was, reset) {
  const same = (a) => !!a && a.name === el.name && a.type === el.type;
  if (el.type === "file") {
    if (reset) el.value = ""; // a chosen file can't be moved
    return;
  }
  if (!same(from)) return;
  const keep = same(was) && was.now !== was.served;
  if (keep || reset) setField(el, from, keep ? was.now : undefined);
}

/**
 * Rows are patched by position, so once one goes, a form element can belong to the next record. Call
 * this before a patch, and its `restore` after: what the visitor typed, the focus and a failed submit's
 * message are then with the record they were about, or gone with it. A form the visitor has filled in
 * stays whole in `answer` when the server would now make it about something else, so it is sent for
 * the record it was filled in for. `swapped` says WordPress's router drew the region, which resets
 * fields it redraws and takes a moment, so typing in the meantime counts.
 */
function holdForms(target, answer) {
  const focused = target.contains(document.activeElement) ? document.activeElement : null;
  const held = [...target.querySelectorAll("form")].map((form) => ({
    ...formRecord(form),
    fields: [...form.querySelectorAll(FIELDS)].map((el) => ({ ...holdField(el), focused: el === focused })),
    error: form.querySelector(`:scope > [${FORM_ERROR}]`),
    focus: focused ? [...form.elements].indexOf(focused) : -1,
  }));
  const next = [...answer.querySelectorAll("form")].map(formRecord);
  pairForms(held, next);
  for (const { form, exact, was } of next) {
    if (was && isEdited(was) && (was.exact !== exact || !fits(was.form, form))) keepForm(form, was.form);
  }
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

  const restore = (now, swapped) => {
    const served = [...answer.querySelectorAll("form")].map((form, i) => ({ ...formRecord(form), was: next[i].was }));
    const { same, alike } = taker(served);
    const about = new Map(); // a held form -> the form about the same record now
    const shown = [...now.querySelectorAll("form")].map(formRecord);
    for (const f of shown) f.from = same(f);
    for (const f of shown) f.from ??= alike(f);
    for (const { form, from } of shown) {
      if (!from) continue;
      const { was } = from;
      if (was) about.set(was, form);
      // The element is another record's now, or the record has another element.
      const moved = was ? was.form !== form : held.some((h) => h.form === form);
      if (!moved && !swapped) continue;
      const theirs = [...from.form.querySelectorAll(FIELDS)];
      [...form.querySelectorAll(FIELDS)].forEach((el, n) => restoreField(el, theirs[n], was?.fields[n], moved));
    }
    if (swapped) {
      const theirs = [...answer.querySelectorAll(FIELDS)].filter((el) => !el.form);
      loose.forEach((was, n) => { if (was.el.isConnected) restoreField(was.el, theirs[n], was, false); });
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
    const el = was ? about.get(was)?.elements[was.focus] : [...now.querySelectorAll("a[href]")].find((a) => a.getAttribute("href") === address);
    if (el) {
      el.focus({ preventScroll: true });
      if (document.activeElement !== el) return void document.activeElement?.blur(); // in a closed panel
      if (range && typeof el.selectionStart === "number") el.setSelectionRange(...range);
    } else if (was && document.activeElement === focused) {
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

// The author's `key` of the rows `el` is in, outermost last. The router's own regions aren't rows.
function rowKey(el) {
  let key = "";
  for (let row = el?.closest("[data-wp-key]"); row; row = row.parentElement?.closest("[data-wp-key]")) {
    if (!row.hasAttribute("data-wp-router-region")) key += `${baseWpKey(row)}/`;
  }
  return key;
}

// The rows under `root`, in order. A component's own key names the component.
const rowKeys = (root) => [...root.querySelectorAll("[data-wp-key]:not([data-wp-interactive], [data-wp-router-region])")].map(baseWpKey).join();

// `Render/Ui.php` counts its components down the page, so such an id is a place, not a name.
const isCounted = (el) => el.getAttribute("data-wp-interactive") === "spacepress/ui" && /^sp-[a-z]+-\d+$/.test(el.id);

function islandIdentityKey(el, contextValue) {
  if (el.id && !isCounted(el)) return `id:${el.id}`;
  const row = rowKey(el.parentElement);
  const wpKey = baseWpKey(el);
  if (wpKey) return `${row}wp:${wpKey}`;
  const ns = el.getAttribute("data-wp-interactive") ?? "";
  return `${row}island:${el.tagName}:${ns}:${contextValue ?? ""}`;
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
    // Text the server didn't change may be the component's own by now.
    if (write && was?.nodeValue !== next.nodeValue && live.nodeValue !== next.nodeValue) live.nodeValue = next.nodeValue;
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
  if (node.id && !isCounted(node)) return `id:${node.id}`;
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
    if (prevDefault !== nextDefault) {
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
    if (prevDefaultVal !== nextDefaultVal && nextDefaultVal !== null && document.activeElement !== current && !typed) {
      current.value = nextDefaultVal;
    }
    if (prevDefaultChecked !== nextDefaultChecked && document.activeElement !== current && !typed) {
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
  const template = document.createElement("template");
  template.innerHTML = region;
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
  if (!target) return;
  if (window.location.pathname !== pathname || window.location.search !== search) return again();

  forms.living = true;
  const held = holdForms(target, template.content);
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
