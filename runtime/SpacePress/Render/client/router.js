// Region navigation for SpacePress's <Link> (docs/spec/rendering.md §4.3). A click on a same-site link
// fetches the next page and swaps the router region in place with @wordpress/interactivity-router;
// a modified click, another target or a download stays a normal navigation. Without JavaScript the
// links are ordinary links.
//
// The JavaScript submit for `<form action={name}>` (docs/decisions/2026-11-14-forms-without-javascript.md):
// the same form-encoded post, sent with `fetch`. `fetch` follows the action's 303 to the page with
// `?_flash=<id>`, so that one page request reads the read-once flash, and the router gets that HTML
// handed to it (`html`, as client/live-region.js does): it diffs the region, so client components
// and scroll stay, and nothing reloads. Without JavaScript the form posts as before.
//
// A form whose action succeeded starts over once its page is in, with the values the server
// rendered, as a page load would leave it; a form whose submit was refused keeps what was typed.
//
// A file field of an `f.upload()` input is uploaded first, in parts that continue after a dropped connection,
// and the form posts a reference to the stored file. A submit after a failure uploads nothing twice. While files
// go, the form shows a `<progress>`, `sp:upload` events on it carry each file's state, and resetting it cancels them.
//
// Once a post may have reached the server, it is never sent again: a failure after that shows a
// message in the form. Only when the router module can't load (nothing was sent) does the browser
// post the form itself.
import { store, watch, withSyncEvent, getElement, getConfig, getServerState } from "@wordpress/interactivity";

const MARKER = "_flash";
const PENDING = "data-sp-pending";
const SUBMITS = 'button:not([type]), button[type="submit"], input[type="submit"], input[type="image"]';

// What submits and `<Live>` swaps share on this page (client/live-region.js reads it):
// - `pending`, `idle`: how many submits are in flight, and a promise for when none is;
// - `ticket`, `last`: each submit's number, and the number of the last one rendered, so an answer
//   older than one already on the page is dropped;
// - `renders`: how many submit answers were rendered, so a `<Live>` answer held during one knows;
// - `living`, `live`: whether a `<Live>` swap is in progress, and a promise for its end, which a
//   submit waits for before rendering;
// - `navigations`: how many `<Link>` navigations started, so a submit's answer that arrives after
//   one is dropped (the router changes the URL only once the next page has loaded);
// - `going`: a promise for the end of the `<Link>` navigation in progress, which a `<Live>` swap waits
//   for, or null;
// - `patched`, `typing`, `drawing`, `drawn`: set by client/live-region.js: how often an update has patched the page,
//   whether someone is typing in a `<Live>` region, what the router should draw for a page's HTML, and what to call
//   once it has;
// - `refresh`: from there too, brings the patched regions of a page Back or Forward goes to up to date.
const forms = (globalThis[Symbol.for("sp/forms")] ??= { pending: 0, idle: Promise.resolve(), ticket: 0, last: 0, renders: 0, living: false, live: Promise.resolve(), navigations: 0, going: null });
forms.navigations ??= 0;
let idleNow = () => {};
const begin = () => {
  if (forms.pending++ === 0) forms.idle = new Promise((resolve) => { idleNow = resolve; });
  return ++forms.ticket;
};
const end = () => {
  if (--forms.pending === 0) idleNow();
};

// A swap (a <Link>, Back, a submit's answer) keeps the first page's <html>. Its language and
// direction follow the page shown, each only when it differs from the page before, so a direction the
// site sets on <html> itself stays until a page with its own language is shown.
const page = document.querySelector("[data-wp-router-region][data-sp-lang]");
if (page) {
  const apply = (names) => {
    for (const name of names) {
      if (name === "islands") {
        // WordPress's router would load these as copies of its own, with a second React in them, and an
        // island in another one's children couldn't read its context. The browser loads a module once.
        for (const src of (page.getAttribute("data-sp-islands") ?? "").split(" ").filter(Boolean)) import(src).catch((error) => console.error(error));
        continue;
      }
      const value = page.getAttribute(`data-sp-${name}`);
      // A page cached by an earlier build may omit this field. Keep the one shown.
      if (value === null) continue;
      if (name === "next-head") {
        // Keep plugin tags in place. A page may have several images or no card at all.
        const { canonical, meta } = JSON.parse(value);
        const tags = document.createDocumentFragment();
        if (canonical) {
          const link = document.createElement("link");
          link.rel = "canonical";
          link.href = canonical;
          link.dataset.spNext = "";
          tags.append(link);
        }
        for (const [key, content] of meta) {
          const tag = document.createElement("meta");
          tag.setAttribute(key.startsWith("og:") ? "property" : "name", key);
          tag.content = content;
          tag.dataset.spNext = "";
          tags.append(tag);
        }
        const previous = document.head.querySelectorAll("link[data-sp-next],meta[data-sp-next]");
        document.head.insertBefore(tags, previous[0] ?? null);
        for (const tag of previous) tag.remove();
        continue;
      }
      if (name === "title") {
        document.title = value;
        continue;
      }
      if (name === "description") {
        // A plugin can add a description of its own, even before the app's tag.
        const tag = document.head.querySelector("meta[data-sp-description]");
        if (!value) tag?.remove();
        else if (tag) tag.content = value;
        else {
          const meta = document.createElement("meta");
          meta.name = "description";
          meta.content = value;
          meta.dataset.spDescription = "";
          document.head.append(meta);
        }
        continue;
      }
      if (value) document.documentElement.setAttribute(name, value);
      else document.documentElement.removeAttribute(name);
    }
  };
  if (page.hasAttribute("data-sp-title")) apply(["title", "description"]);
  new MutationObserver((changes) => apply(new Set(changes.map((change) => change.attributeName.slice("data-sp-".length)))))
    .observe(page, { attributes: true, attributeFilter: ["data-sp-lang", "data-sp-dir", "data-sp-title", "data-sp-description", "data-sp-next-head", "data-sp-islands"] });
}

const routerLink = (ref) =>
  ref instanceof HTMLAnchorElement &&
  (ref.target === "" || ref.target === "_self") &&
  !ref.hasAttribute("download") &&
  ref.origin === window.location.origin;

// App pages share a document marker. Load other destinations in full, including
// unmarked WordPress URLs and pages from earlier builds with different wrappers.
const sameTemplate = (ref) => {
  const target = ref.dataset.spTemplate;
  return target !== undefined && target === document.body.dataset.spTemplate;
};

// Attributes are read with getAttribute: a field named `action`, `method` or `target` shadows the
// form's own properties.
const attr = (el, name) => (el && el.hasAttribute(name) ? el.getAttribute(name) : null);

// The form's post URL when this submit is one the script sends: a form-encoded post, in this tab,
// to this site, from a form inside the router region. Anything else stays the browser's.
const submitUrl = (form, submitter) => {
  if (!(form instanceof HTMLFormElement) || !form.closest("[data-wp-router-region]")) return null;
  const method = (attr(submitter, "formmethod") ?? attr(form, "method") ?? "get").toLowerCase();
  const target = attr(submitter, "formtarget") ?? attr(form, "target") ?? "";
  const encoding = (attr(submitter, "formenctype") ?? attr(form, "enctype") ?? "application/x-www-form-urlencoded").toLowerCase();
  if (method !== "post" || (target !== "" && target !== "_self") || encoding !== "application/x-www-form-urlencoded") return null;
  let url;
  try {
    url = new URL(attr(submitter, "formaction") ?? attr(form, "action") ?? "", document.baseURI);
  } catch {
    return null;
  }
  return url.origin === window.location.origin ? url : null;
};

// A URL without the flash marker: the history entry and the router's page cache use it, so the
// marker never reaches a URL someone copies, bookmarks or shares.
const withoutMarker = (href) => {
  const url = new URL(href, window.location.href);
  url.searchParams.delete(MARKER);
  return url.href;
};
const pagePath = (href) => {
  const url = new URL(withoutMarker(href));
  return url.pathname + url.search;
};

// A page the browser loaded with the marker (a form posted without this script, or the fallback
// below): the address bar shows it without. The flash was read with this document already.
if (new URL(window.location.href).searchParams.has(MARKER)) {
  window.history.replaceState(window.history.state, "", withoutMarker(window.location.href));
}

// The browser's own submit, when the router can't load: nothing has been sent. False when the browser refused it, such as
// for a required field emptied since (it then sends no submit event), or the page's own listener did. The pressed button
// is enabled for the moment the browser reads it; the submit event this fires is let through.
const native = new WeakSet();
const nativeSubmit = (form, submitter, refs = []) => {
  // Its uploaded files are in the post as their references.
  const attach = ({ formData }) => { for (const [name, ref] of refs) formData.set(name, ref); };
  let prevented = false;
  const last = (event) => { prevented = event.defaultPrevented; };
  form.addEventListener("formdata", attach);
  window.addEventListener("submit", last);
  native.add(form);
  const pressed = submitter?.isConnected && submitter.form === form ? submitter : null;
  const wasDisabled = pressed?.disabled;
  if (pressed) pressed.disabled = false;
  try {
    form.requestSubmit(pressed);
  } catch {
    native.delete(form);
    HTMLFormElement.prototype.submit.call(form);
    return true;
  } finally {
    form.removeEventListener("formdata", attach);
    window.removeEventListener("submit", last);
    if (pressed) pressed.disabled = wasDisabled;
  }
  return !native.delete(form) && !prevented;
};

// A failure after the post may have reached the server: said in the form, in a live region, and
// not sent again. Also said on a form whose answer a later submit's answer overtook.
const showError = (form, message = (getConfig("sp/router") ?? {}).failed || "Something went wrong sending this form. Reload the page to see whether it went through.") => {
  let box = form.querySelector(":scope > [data-sp-form-error]");
  if (!box) {
    box = document.createElement("p");
    box.className = "sp-form-error";
    box.setAttribute("data-sp-form-error", "");
    box.setAttribute("role", "alert");
    box.setAttribute("aria-live", "assertive");
    form.append(box);
  }
  box.textContent = message;
};
const overtaken = () => (getConfig("sp/router") ?? {}).overtaken || "Another form on this page was sent after this one, and its result is the one shown.";

// The form's chosen files that are uploaded before it posts.
const chosenFiles = (form) => [...form.elements].filter((el) => el.type === "file" && !el.matches(":disabled") && el.name && el.hasAttribute("data-sp-upload") && el.files.length > 0);
class MissingFileReference extends Error {}
const pageClient = Symbol.for("sp/pageClient");
const formUpload = (input) => `form ${input.getAttribute("data-sp-for")}`;

// The fields this script marked as refused. The server's own mark stays: the router would not set it again.
const refused = new WeakMap();
const refuse = (input) => {
  if (input.hasAttribute("aria-invalid")) return;
  const { form } = input;
  const accept = () => {
    refused.delete(input);
    input.removeAttribute("aria-invalid");
    input.removeEventListener("change", accept);
    form?.removeEventListener("reset", accept);
  };
  refused.set(input, accept);
  input.setAttribute("aria-invalid", "true");
  input.addEventListener("change", accept);
  form?.addEventListener("reset", accept);
};

/** Uploads the files of `inputs`. Resolves to each one's reference by field name, once every file is stored, or to null after a reset. */
const uploadFiles = async (form, inputs, signal) => {
  const config = getConfig("sp/router") ?? {};
  const files = inputs.map((input) => [input, input.files[0]]);
  let list;
  const cancel = () => list.cancel();
  const bar = document.createElement("progress");
  let failed = null;
  let stop = () => {};
  try {
    const { createClient, uploadList, uploadOnce } = await import(inputs[0].getAttribute("data-sp-client"));
    if (signal.aborted) return null;
    const shared = (globalThis[pageClient] ??= createClient());
    // The client of a page opened before a deploy doesn't know a new bucket. The form's own module does.
    const takes = (input) => typeof shared.files?.[input.getAttribute("data-sp-upload")]?.uploadTask === "function";
    const client = inputs.every(takes) ? shared : createClient();
    for (const input of inputs) refused.get(input)?.();
    bar.setAttribute("data-sp-form-progress", "");
    bar.setAttribute("aria-label", config.uploading || "Uploading");
    form.append(bar);
    list = uploadList();
    signal.addEventListener("abort", cancel);
    stop = list.subscribe(() => {
      const state = list.getSnapshot();
      if (state.total > 0) {
        bar.max = state.total;
        bar.value = state.loaded;
      }
      form.dispatchEvent(new CustomEvent("sp:upload", { bubbles: true, detail: state }));
    });
    const refs = new Map(await Promise.all(files.map(async ([input, file]) => {
      // A listener of `sp:upload` can reset the form as soon as the first file starts.
      if (signal.aborted) return [];
      const purpose = input.getAttribute("data-sp-for");
      const task = uploadOnce(file, formUpload(input), () => client.files[input.getAttribute("data-sp-upload")].uploadTask(file, { for: purpose }));
      list.add(task);
      try {
        const ref = (await task.result)?.ref;
        // An older bucket may store the file without signing a reference for this input.
        if (typeof ref !== "string" || !ref.trim()) throw new MissingFileReference(config.attach || "Your file was saved, but this form couldn't attach it. Keep your answers and contact the site owner before trying again.");
        return [input.name, ref];
      } catch (error) {
        failed ??= input;
        throw error;
      }
    })));
    return signal.aborted ? null : refs;
  } catch (error) {
    // A refused field stops its siblings. Leave failed and stored tasks alone so a retry can recover them.
    for (const { uploadId, phase } of list?.getSnapshot().files ?? []) {
      if (phase === "uploading" || phase === "paused") list.cancel(uploadId);
    }
    if (signal.aborted || error?.code === "upload_cancelled") return null;
    if (failed) refuse(failed);
    if (error instanceof MissingFileReference) throw error;
    if (error?.code === "outcome_unknown") throw new Error(config.choose || "The connection dropped, and the site can't say whether it has the file. Choose the file again, then send the form.", { cause: error });
    // The site's own words when it refused the file; else what to do about a connection that failed.
    throw new Error((error?.status >= 400 && error.status < 500 && error.message) || config.upload || "The file could not be uploaded. Send the form again to continue.", { cause: error });
  } finally {
    stop();
    signal.removeEventListener("abort", cancel);
    bar.remove();
  }
};

/** An action that succeeded has the files: the same ones chosen again are new. So is one the site no longer takes. */
const releaseFiles = async (form, files) => {
  const stale = form.isConnected && form.getAttribute("data-sp-form-state") !== "success";
  for (const [input, file, url] of files) {
    if (stale && !input.hasAttribute("data-sp-upload-again")) continue;
    (await import(url)).uploadUsed(file, formUpload(input));
  }
};

// After a submit's page is swapped in: a polite announcement of what came back. A paragraph the
// page shows with `role="status"` or `role="alert"` (a flash message) is what it says, else the
// page's title. One visually hidden live region per page, outside the router region.
const announce = () => {
  let region = document.getElementById("sp-form-announcer");
  if (!region) {
    region = document.createElement("div");
    region.id = "sp-form-announcer";
    region.setAttribute("aria-live", "polite");
    region.setAttribute("aria-atomic", "true");
    region.style.cssText = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0";
    document.body.append(region);
  }
  const said = document.querySelector('[data-wp-router-region] [role="status"], [data-wp-router-region] [role="alert"]:not([data-sp-form-error])');
  const text = (said?.textContent ?? "").trim() || document.title;
  region.textContent = "";
  setTimeout(() => { region.textContent = text; }, 50);
};

// After a success, each field of the form shows what the server rendered for it in `html`, as a
// page load would: what the visitor typed goes. The router's diff sets a field's `value`, `checked`
// and `selected` only where its own record of them changed, and never the attributes `reset()`
// reads, so the state is copied from the answer itself. The form is found by its place among the
// forms with the same `action`; a field by its place in the form.
const settle = (form, html) => {
  const action = attr(form, "action");
  const live = [...document.querySelectorAll("form")].filter((f) => attr(f, "action") === action);
  const doc = new DOMParser().parseFromString(html, "text/html");
  const served = [...doc.querySelectorAll("form")].filter((f) => attr(f, "action") === action)[live.indexOf(form)];
  if (!served) return;
  const mine = [...form.querySelectorAll("input, textarea, select")];
  const theirs = [...served.querySelectorAll("input, textarea, select")];
  if (mine.length !== theirs.length) return;
  mine.forEach((el, i) => {
    const from = theirs[i];
    if (el.tagName !== from.tagName || el.name !== from.name) return;
    if (el instanceof HTMLSelectElement) {
      const options = [...from.options];
      [...el.options].forEach((o, j) => {
        o.defaultSelected = options[j]?.defaultSelected ?? false;
        o.selected = o.defaultSelected;
      });
    } else if (el instanceof HTMLTextAreaElement) {
      el.defaultValue = from.defaultValue;
      el.value = from.defaultValue;
    } else if (el.type === "checkbox" || el.type === "radio") {
      el.defaultChecked = from.defaultChecked;
      el.checked = from.defaultChecked;
    } else if (el.type === "file") {
      el.value = "";
    } else if (el.type !== "hidden") {
      el.defaultValue = from.defaultValue;
      el.value = from.defaultValue;
    }
  });
};

const canPrefetch = (ref) => routerLink(ref) && sameTemplate(ref) && !getConfig("core/router")?.clientNavigationDisabled;

// A page load starts at the element the fragment names, or else at the top. The router only swaps the
// region, so the window stays where the click was: it is put where a load would put it, instantly, past a
// page's `scroll-behavior: smooth`. Callers check that no later click or submit took over, and that the
// router showed this page (it returns early when it didn't).
const settleScroll = (href) => {
  let id = new URL(href).hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    // A malformed escape names an id as written, as a page load reads it.
  }
  const target = id === "" ? null : document.getElementById(id);
  if (target) target.scrollIntoView();
  else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
};

// WordPress's router turns off every stylesheet the next page's HTML doesn't name, also the ones scripts
// added (CSS-in-JS, a lazy component's CSS), and turns on every one it knew the page with. So each one a
// script added gets back the state it had before, each time the router has drawn a page. The router can draw
// for as long as it says `navigating`, also once more in the frame after a page is in (Back, a new fragment, a
// `<Live>` swap), so the record is kept until then. The router's own stylesheets arrive as `preload`.
const added = new Set();
let was = null;
const states = () => {
  // One that is put back into the page is added again.
  for (const node of added) if (!node.isConnected) added.delete(node);
  return new Map([...added].map((node) => [node, node.sheet?.disabled ?? false]));
};
new MutationObserver((changes) => {
  for (const change of changes) for (const node of change.addedNodes) {
    if (!/^(style|link)$/i.test(node.nodeName) || node.media === "preload") continue;
    added.add(node);
    was?.set(node, node.sheet?.disabled ?? false);
  }
}).observe(document.head, { childList: true });
const core = store("core/router");
watch(() => {
  if (core.state.navigating) was ??= states();
  else was = null;
});
watch(() => {
  // It changes with every page the router draws, and with nothing else.
  getServerState("core/router");
  for (const [{ sheet, isConnected }, disabled] of was ?? []) if (sheet && isConnected) sheet.disabled = disabled;
});
// Navigations WordPress's router is loading: it has to see Back to give them up.
let loading = 0;
const show = async (actions, href, options) => {
  was = states();
  loading++;
  try {
    await actions.navigate(href, options);
  } finally {
    loading--;
  }
};
// The page at `href`, or null if it isn't one the router would show.
const pageAt = async (href) => {
  try {
    const response = await fetch(href, { signal: AbortSignal.timeout(10_000) });
    const type = (response.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
    return response.status === 200 && type === "text/html" && new URL(response.url).origin === window.location.origin ? await response.text() : null;
  } catch {
    return null;
  }
};
// The address of the page WordPress's router shows. It has no page for an address an island added with
// `pushState({ ...history.state, spShown })` for the page it is on, and would reload on Back to it.
let shown = pagePath(window.location.href);
let moved = false;
watch(() => {
  const { url } = core.state;
  // The first value is the server's own spelling of this page's address.
  if (moved && url) shown = pagePath(url);
  moved = true;
});
// A new fragment (`location.hash = "a"`) also fires `popstate`, and isn't Back or Forward.
let entry = null;
window.navigation?.addEventListener("currententrychange", (event) => {
  entry = event.navigationType;
});
// Without the Navigation API its entry has no state at first. WordPress's own marks it, so Back to it has one.
const { wpInteractivityId } = window.history.state ?? {};
let pops = 0;
// Whether the visitor has gone nowhere, and sent nothing, since this was called.
const staying = () => {
  const [left, navigations, ticket, { href }] = [pops, forms.navigations, forms.ticket, window.location];
  return () => pops === left && forms.navigations === navigations && forms.ticket === ticket && window.location.href === href;
};
window.addEventListener("popstate", (event) => {
  // The router may draw again without a new `navigating`. What a script changed since it last did stays.
  if (was) was = states();
  if (!window.navigation && event.state === null) window.history.replaceState({ wpInteractivityId }, "");
  if (window.navigation ? entry !== "traverse" : event.state === null) return;
  pops++;
  if (event.state?.spShown === undefined || event.state.spShown !== shown || loading) {
    void forms.refresh?.(staying());
    return;
  }
  event.stopImmediatePropagation();
  document.dispatchEvent(new CustomEvent("sp:navigated", { detail: { href: window.location.href, back: true } }));
}, { capture: true });

// A React island's own links and `router.push()` ask for a page with a cancelable `sp:navigate` event
// (`detail`: href, replace, scroll). Taking it cancels it; when nothing does, the island loads the page.
// Only the server knows which addresses are app pages, so the page is fetched first, and anything that
// isn't one with the same document marker (a file, an API route, another site after a redirect)
// is loaded by the browser.
const visit = async ({ href, replace = false, scroll = true }) => {
  const navigation = ++forms.navigations;
  const ticket = forms.ticket;
  const latest = () => forms.navigations === navigation && forms.ticket === ticket;
  // Back or Forward wins until the page is shown. An address the app itself changes doesn't.
  const left = pops;
  const current = () => latest() && pops === left;
  const load = () => (replace ? window.location.replace(href) : window.location.assign(href));
  const { pathname, searchParams } = new URL(href);
  // WordPress's own files answer without asking the app. Signing out is one.
  if (/\/wp-(admin|json|content|includes)(\/|$)|\.php$/.test(pathname)) return load();
  // Any plugin can act on a query name (`?add-to-cart=1`), and a page that can't be swapped in is asked for
  // again. So only names the app's pages declare in `search` are fetched here.
  const declared = getConfig("sp/router")?.search ?? [];
  if ([...searchParams.keys()].some((name) => !declared.includes(name.split("[")[0]))) return load();
  try {
    const response = await fetch(href, { credentials: "same-origin", headers: { Accept: "text/html", "X-SP-Navigate": "1" } });
    const type = (response.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
    // The app's own 404 or error page is shown from this answer too: asking again could act twice.
    const page = type === "text/html" && new URL(response.url).origin === window.location.origin;
    const html = page ? await response.text() : "";
    if (!current()) return;
    const template = /<body\b[^>]*\sdata-sp-template="([^"]*)"/.exec(html)?.[1];
    if (template === undefined || template !== document.body.dataset.spTemplate || !html.includes("data-wp-router-region")) return load();
    const { actions } = await import("@wordpress/interactivity-router");
    if (!current()) return;
    const next = new URL(response.url);
    next.hash = new URL(href).hash;
    try {
      await show(actions, next.href, { html: forms.drawing?.(html) ?? html, force: true, replace });
    } catch {
      // As in `navigate` below: the page is in, and its fragment isn't a valid selector.
    }
    if (pops !== left || shown !== pagePath(next.href)) return;
    forms.drawn?.();
    document.dispatchEvent(new CustomEvent("sp:navigated", { detail: { href: next.href, asked: href } }));
    if (scroll && latest()) settleScroll(next.href);
  } catch {
    if (current()) load();
  }
};
document.addEventListener("sp:navigate", (event) => {
  const { href } = event.detail ?? {};
  if (typeof href !== "string" || new URL(href, window.location.href).origin !== window.location.origin || getConfig("core/router")?.clientNavigationDisabled) return;
  event.preventDefault();
  void visit({ ...event.detail, href: new URL(href, window.location.href).href });
});

store("sp/router", {
  callbacks: {
    // On the element after the region (Navigation::ready): React may draw in the region now.
    ready() {
      if (document.documentElement.dataset.spRouter === "ready") return;
      document.documentElement.dataset.spRouter = "ready";
      document.dispatchEvent(new CustomEvent("sp:router-ready"));
    },
    preparePrefetch() {
      const { ref } = getElement();
      // Core's document speculation and its region router have separate prefetch caches.
      if (!canPrefetch(ref) || ref.classList.contains("no-prefetch")) return;
      ref.classList.add("no-prefetch");
      return () => ref.classList.remove("no-prefetch");
    },
  },
  actions: {
    navigate: withSyncEvent(function* (event) {
      const { ref } = getElement();
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
          !routerLink(ref) || !sameTemplate(ref)) return;
      event.preventDefault();
      // Counted before anything waits: a submit whose answer comes in after this click drops it.
      const navigation = ++forms.navigations;
      const ticket = forms.ticket;
      const href = ref.href;
      let arrived;
      const going = (forms.going = new Promise((resolve) => { arrived = resolve; }));
      try {
        const { actions } = yield import("@wordpress/interactivity-router");
        // Once an update has patched the page, client/live-region.js needs the next one too.
        const left = pops;
        const patched = forms.patched?.();
        const asks = patched || forms.typing?.();
        const html = asks ? yield pageAt(href) : null;
        if (asks) yield forms.live;
        if (forms.navigations !== navigation || pops !== left) return;
        if (asks && !html) return window.location.assign(href);
        try {
          yield show(actions, href, html ? { html: forms.drawing(html), force: true } : undefined);
        } catch {
          // The router swapped the page and pushed its URL, then failed to scroll to a fragment that
          // isn't a valid selector (`#1intro`); the fragment is found by id below instead.
        }
        if (html && forms.navigations === navigation && shown === pagePath(href)) {
          forms.drawn();
          if (forms.patched() !== patched) void forms.refresh(staying());
        }
      } finally {
        if (forms.going === going) forms.going = null;
        arrived();
      }
      document.dispatchEvent(new CustomEvent("sp:navigated", { detail: { href } }));
      if (forms.navigations === navigation && forms.ticket === ticket && window.location.href === href) settleScroll(href);
    }),
    *prefetch() {
      const { ref } = getElement();
      if (!canPrefetch(ref)) return;
      const { actions } = yield import("@wordpress/interactivity-router");
      yield actions.prefetch(ref.href);
    },
    submit: withSyncEvent(function* (event) {
      const { ref: form } = getElement();
      const submitter = event.submitter ?? null;
      if (native.delete(form) || event.defaultPrevented) return;
      // A page core marks as not client-navigable would be loaded again by the router, and the
      // flash is read once: the browser posts it, as without JavaScript.
      const url = getConfig("core/router")?.clientNavigationDisabled ? null : submitUrl(form, submitter);
      const inputs = submitter?.hasAttribute("formaction") ? [] : chosenFiles(form);
      if (!url && inputs.length === 0) return;
      event.preventDefault();
      // One submit at a time per form: another while one is in flight does nothing.
      if (form.hasAttribute(PENDING)) return;
      // The body the browser would send, with the pressed button, collected before anything is disabled.
      const body = new URLSearchParams();
      // `new FormData(form, submitter)` adds the pressed button in browsers since 2023; an older one
      // ignores (or rejects) the second argument, and the button is added here instead.
      let data;
      try {
        data = new FormData(form, submitter);
      } catch {
        data = new FormData(form);
      }
      for (const [name, value] of data) body.append(name, typeof value === "string" ? value : value.name);
      if (submitter?.name && !data.getAll(submitter.name).includes(submitter.value ?? "")) body.append(submitter.name, submitter.value ?? "");
      // Pending: `aria-busy` on the form (style `form[aria-busy="true"]`) and its enabled submit
      // buttons (inside it, or outside with `form="id"`) disabled, each marked so only those are
      // enabled again. The focused element gets focus back if the swap drops it.
      const focused = document.activeElement;
      const buttons = [...document.querySelectorAll(SUBMITS)].filter((b) => b.form === form && !b.disabled);
      form.querySelectorAll("[data-sp-form-error]").forEach((box) => box.remove());
      form.setAttribute(PENDING, "");
      form.setAttribute("aria-busy", "true");
      for (const b of buttons) {
        b.setAttribute(PENDING, "");
        b.disabled = true;
      }
      // The buttons back as they were before the swap, so the router's diff applies the server's
      // `disabled` to them (it never touches what the page set by hand), and only the ones this
      // submit disabled.
      const release = () => {
        for (const b of buttons) {
          if (!b.hasAttribute(PENDING)) continue;
          b.removeAttribute(PENDING);
          b.disabled = false;
        }
      };
      const done = () => {
        form.removeAttribute(PENDING);
        form.removeAttribute("aria-busy");
        release();
        if (focused instanceof HTMLElement && focused.isConnected && (document.activeElement === document.body || document.activeElement === null)) focused.focus({ preventScroll: true });
      };
      // Where the visitor is now: a navigation while the post is in flight wins over its answer.
      const from = pagePath(window.location.href);
      const navigations = forms.navigations;
      const left = pops;
      const files = inputs.map((input) => [input, input.files[0], input.getAttribute("data-sp-client")]);
      // Reset still wins after a file was stored, including while the router module loads.
      const transfer = files.length > 0 ? new AbortController() : null;
      const reset = () => transfer.abort();
      const current = () => !transfer || (!transfer.signal.aborted && forms.navigations === navigations &&
        pops === left && pagePath(window.location.href) === from && form.isConnected);
      let ticket;
      let keepPending = false;
      try {
        let refs;
        if (transfer) {
          form.addEventListener("reset", reset);
          try {
            refs = yield uploadFiles(form, inputs, transfer.signal);
          } catch (error) {
            if (current()) showError(form, error.message);
            return;
          }
          if (refs === null || !current()) return;
          for (const [name, ref] of refs) body.set(name, ref);
        }
        let actions;
        if (url) {
          ticket = begin();
          try {
            ({ actions } = yield import("@wordpress/interactivity-router"));
          } catch {
            // Nothing was sent. Fall back to the browser's own submit below.
          }
        }
        if (!current()) return;
        if (!actions) {
          const posted = nativeSubmit(form, submitter, refs);
          // This page stays when the post opens elsewhere, and can come back from the browser's cache.
          keepPending = posted && ["", "_self"].includes(attr(submitter, "formtarget") ?? attr(form, "target") ?? "");
          if (keepPending) window.addEventListener("pageshow", done, { once: true });
          return;
        }
        let html = null;
        let response = null;
        try {
          response = yield fetch(url.href, { method: "POST", body, credentials: "same-origin", redirect: "follow", headers: { Accept: "text/html", "X-SP-Template": document.body.dataset.spTemplate ?? "", "X-SP-From": from } });
          const type = (response.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
          // A page from this site: a 2xx, or any page the action's 303 came back to. The action ran
          // and the page it returns to may now answer 404 (a deleted post's own page) or 500; that
          // page is what the visitor sees, as without JavaScript. Handed to the router as `html`,
          // it is swapped in like any other (the router's own 200-only check is for pages it fetches).
          const page = type === "text/html" && new URL(response.url).origin === window.location.origin;
          if (page && (response.ok || (response.redirected && response.status >= 400))) html = yield response.text();
        } catch {
          // No answer, or one cut off: the post may have run. Not sent again.
          html = null;
        }
        if (html === null) {
          showError(form);
          return;
        }
        // A `<Live>` swap in progress finishes first; then this answer takes effect only if the
        // visitor is still where they submitted from, the form is still on the page, and no later
        // submit's answer is on the page already. Checked before the full-page fallback branches so
        // a stale answer with a different document marker (or without a router region) never overrides a
        // later navigation or submit.
        yield forms.live;
        if (forms.navigations !== navigations || pagePath(window.location.href) !== from || !form.isConnected) return;
        if (ticket < forms.last) {
          showError(form, overtaken());
          return;
        }
        // An answer at another address with a different document marker cannot share this
        // region: it loads in full, as a <Link> to it would. The server kept its flash for that load
        // (the fetch said which template and page this is, `X-SP-Template`, `X-SP-From`), so the page
        // reads it once more, with the marker. The page the form is on, come back as its 404, swaps.
        const answerTemplate = /<body\b[^>]*\sdata-sp-template="([^"]*)"/.exec(html)?.[1];
        if (answerTemplate !== undefined && answerTemplate !== document.body.dataset.spTemplate && response.redirected && pagePath(response.url) !== from) {
          keepPending = true;
          forms.last = ticket;
          forms.navigations++;
          window.location.assign(response.url);
          return;
        }
        if (!html.includes("data-wp-router-region")) {
          // It came back to a page the router can't swap into: that page loads in full.
          if (response.redirected) {
            keepPending = true;
            forms.last = ticket;
            forms.navigations++;
            window.location.assign(withoutMarker(response.url));
          } else {
            showError(form);
          }
          return;
        }
        forms.last = ticket;
        forms.renders++;
        const href = withoutMarker(response.url);
        release();
        // `force` puts this render in the router's page cache under the page's URL, so going back
        // to it shows what the visitor last saw, and nothing fetches the page again. Coming back to
        // the page the form is on replaces its history entry instead of adding one.
        yield show(actions, href, {
          html: forms.drawing?.(html) ?? html,
          force: true,
          replace: pagePath(href) === from,
          screenReaderAnnouncement: false,
        });
        forms.drawn?.();
        document.dispatchEvent(new CustomEvent("sp:navigated", { detail: { href } }));
        // A form whose action succeeded starts over, as it does when the browser loads the page
        // without this script (Forms::outcome marks the form).
        if (form.isConnected && form.getAttribute("data-sp-form-state") === "success") settle(form, html);
        if (files.length > 0) yield releaseFiles(form, files);
        announce();
      } finally {
        if (transfer) form.removeEventListener("reset", reset);
        if (!keepPending) done();
        if (ticket !== undefined) end();
      }
    }),
  },
});
