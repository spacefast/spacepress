// Loaded only by the embedded editor. This frame can select and render text.
// WordPress owns authentication, staging, validation and publishing.
(() => {
  const parent = window.parent;
  const origin = document.currentScript.dataset.backend;
  if (parent === window || !/^https?:\/\//.test(origin)) return;
  const fields = new Map();
  const send = (type, payload) => parent.postMessage({ type: "spacepress:" + type, ...payload }, origin);
  const same = (a, b) => a && b && a.collection === b.collection && a.id === b.id && a.field === b.field
    && a.index === b.index && a.layout === b.layout;
  const plain = (el, ref) => el.childElementCount === 0 && !el.isContentEditable
    && !el.matches("input,textarea,select,button,img,video,iframe,script,style")
    && !["content", "layout", "gallery", "featured_image"].includes(ref.field) && ref.index === undefined;

  // Ordinary links keep editing active. A signed preview applies to one record only.
  for (const link of document.querySelectorAll("a[href]:not([download])")) {
    const href = link.getAttribute("href").trim();
    if (!href || href.startsWith("#") || (link.target && link.target !== "_self")) continue;
    let url;
    try { url = new URL(href, document.baseURI); } catch { continue; }
    if (!url || url.origin !== window.location.origin || !/^https?:$/.test(url.protocol)
        || /^\/(?:_emdash|_astro|api|wp-admin|wp-json|wp-content|wp-includes|wp-[^/]+\.php)(?:\/|$)/.test(url.pathname)
        || url.searchParams.has("rest_route")) continue;
    url.searchParams.delete("preview");
    url.searchParams.delete("sp_preview");
    url.searchParams.set("sp_edit", "1");
    link.href = url.href;
  }

  // Attach section markers to the rendered roots so the original layout and sibling selectors survive.
  for (const wrapper of document.querySelectorAll("[data-sp-section]")) {
    for (const root of wrapper.children) {
      if (!root.hasAttribute("data-emdash-ref")) root.dataset.emdashRef = wrapper.dataset.spSection;
    }
    wrapper.replaceWith(...wrapper.childNodes);
  }
  for (const el of document.querySelectorAll("[data-emdash-ref]")) {
    let source;
    try { source = JSON.parse(el.dataset.emdashRef); } catch { continue; }
    const { collection, id, field, layout, index } = source ?? {};
    if (typeof collection !== "string" || typeof id !== "string" || !/^[1-9]\d*$/.test(id)
        || typeof field !== "string" || !field) continue;
    const ref = { collection, id, field };
    if (Number.isSafeInteger(index) && index >= 0 && typeof layout === "string") Object.assign(ref, { index, layout });
    fields.set(el, ref);
    if (!el.closest('[aria-hidden="true"]') && el.tabIndex < 0) el.tabIndex = 0;
  }
  const value = (el, ref, text) => {
    for (const [other, key] of fields) {
      if (other !== el && same(ref, key) && plain(other, key) && other.textContent !== text) other.textContent = text;
    }
  };
  let selected, editing, pending;
  function finish(cancel) {
    if (!editing) return;
    const { el, ref, original } = editing;
    editing = null;
    el.removeAttribute("contenteditable");
    if (cancel) {
      el.textContent = original;
      value(el, ref, original);
      send("input", { ref, value: original });
    }
  }
  function select(event) {
    const el = event.target.closest("[data-emdash-ref]");
    const ref = fields.get(el);
    if (pending && !same(pending, ref) && (ref || event.target.closest("a[href]"))) {
      event.preventDefault();
      event.stopPropagation();
      send("blocked", { ref: pending });
      return;
    }
    if (!ref) return;
    // A marked section can contain its own links and controls. Only an explicit
    // marker inside one of those controls should take precedence over using it.
    const control = event.target.closest("a[href],button,input,textarea,select,summary");
    if (control && control !== el && el.contains(control)) {
      if (pending && control.matches("a[href]")) {
        event.preventDefault();
        event.stopPropagation();
        send("blocked", { ref: pending });
      }
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    if (editing?.el === el) return;
    finish(false);
    selected?.removeAttribute("data-sp-selected");
    selected = el;
    el.dataset.spSelected = "";
    send("select", { ref, inline: plain(el, ref) });
  }
  document.addEventListener("click", select, true);
  document.addEventListener("keydown", event => {
    if (event.isComposing) return;
    if (!editing) {
      if (event.key === "Enter" || event.key === " ") select(event);
    } else if (event.key === "Enter" || event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      finish(event.key === "Escape");
    }
  }, true);
  document.addEventListener("blur", event => {
    if (editing?.el === event.target) finish(false);
  }, true);
  document.addEventListener("input", event => {
    if (editing?.el !== event.target) return;
    const { el, ref } = editing;
    value(el, ref, el.textContent);
    send("input", { ref, value: el.textContent });
  });
  window.addEventListener("message", event => {
    if (event.source !== parent || event.origin !== origin) return;
    const { type, ref, value: text } = event.data ?? {};
    if (type === "spacepress:dirty") {
      pending = text === true ? ref : undefined;
      return;
    }
    if (type === "spacepress:close") {
      finish(false);
      selected?.removeAttribute("data-sp-selected");
      selected = null;
      return;
    }
    if (type === "spacepress:value" && typeof text === "string") {
      // The inspector can stay open after the frame reloads. Preserve any active caret.
      value(editing?.el, ref, text);
      return;
    }
    const el = selected;
    const key = fields.get(el);
    if (type !== "spacepress:edit" || editing || !same(key, ref) || !plain(el, key)) return;
    // Browsers without plaintext-only support keep the inspector as their input.
    el.setAttribute("contenteditable", "plaintext-only");
    if (el.contentEditable !== "plaintext-only") {
      el.removeAttribute("contenteditable");
      return;
    }
    editing = { el, ref: key, original: el.textContent };
    el.focus({ preventScroll: true });
    const selection = window.getSelection();
    if (selection && !el.contains(selection.anchorNode)) selection.selectAllChildren(el);
  });
  send("ready", { pathname: window.location.pathname });
})();
