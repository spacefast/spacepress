import assert from "node:assert/strict";
import { test } from "node:test";
import { parseHTML } from "linkedom";
import { annotate, getEditMeta } from "../src/emdash/edit.js";

test("the section ref uses the template field even when WordPress stores a separate column", () => {
  const sections = [{ _type: "hero" }];
  const page = { data: { id: "8", content: sections, emdashContent: sections, layout: [] } };
  annotate(page, "pages", false);
  assert.deepEqual(getEditMeta(sections), { collection: "pages", id: "8", field: "content" });
  assert.deepEqual(getEditMeta(page.data.layout), { collection: "pages", id: "8", field: "layout" });
});

test("only the configured parent can activate the selected field, and updates stay text", async () => {
  const { document, window: dom } = parseHTML(`<!doctype html><html>
    <head><base href="https://frontend.example/"></head>
    <body>
      <a href="/news?a=b&preview=secret&sp_preview=other#today"><h1>News</h1></a>
      <a href="/api/search">Search</a><a href="#today">Today</a><a href="https://external.example/">Elsewhere</a>
      <div data-sp-section='{"collection":"pages","id":"4","field":"layout","layout":"hero","index":0}'><section>Hero<a href="/contact">Contact</a></section></div>
      <script data-backend="https://wp.example"></script>
    </body></html>`);
  const el = document.querySelector("h1");
  const ref = { collection: "pages", id: "4", field: "title" };
  el.dataset.emdashRef = JSON.stringify(ref);
  // Linkedom exposes contentEditable as a boolean. Browsers return the editing mode.
  Object.defineProperty(el, "contentEditable", { get() { return this.getAttribute("contenteditable"); } });
  document.currentScript = document.querySelector("script");
  const sent = [];
  const parent = { postMessage(data, origin) { assert.equal(origin, "https://wp.example"); sent.push(data); } };
  const frame = Object.assign(new dom.EventTarget(), { parent, location: new URL("https://frontend.example/"),
    getSelection: () => null });
  const reply = (data, origin = "https://wp.example", source = parent) =>
    frame.dispatchEvent(Object.assign(new dom.Event("message"), { origin, source, data }));
  globalThis.window = frame;
  globalThis.document = document;
  try {
    await import("../src/emdash/edit-frame.js");
    assert.deepEqual(sent.shift(), { type: "spacepress:ready", pathname: "/" });
    assert.deepEqual([...document.querySelectorAll("a")].map(link => link.getAttribute("href")), [
      "https://frontend.example/news?a=b&sp_edit=1#today", "/api/search", "#today", "https://external.example/",
      "https://frontend.example/contact?sp_edit=1",
    ]);
    const navigate = new dom.Event("click", { bubbles: true, cancelable: true });
    document.querySelector("section a").dispatchEvent(navigate);
    assert.equal(navigate.defaultPrevented, false);
    assert.deepEqual(sent, []);
    const click = new dom.Event("click", { bubbles: true, cancelable: true });
    el.dispatchEvent(click);
    assert.equal(click.defaultPrevented, true);
    assert.deepEqual(sent.shift(), { type: "spacepress:select", ref, inline: true });
    const edit = { type: "spacepress:edit", ref };
    reply(edit, "https://unrelated.example");
    reply(edit, "https://wp.example", {});
    reply({ ...edit, ref: { ...ref, id: "5" } });
    assert.equal(el.getAttribute("contenteditable"), null);
    reply(edit);
    assert.equal(el.getAttribute("contenteditable"), "plaintext-only");
    el.textContent = "Changed";
    el.dispatchEvent(new dom.Event("input", { bubbles: true }));
    assert.deepEqual(sent.shift(), { type: "spacepress:input", ref, value: "Changed" });
    el.dispatchEvent(Object.assign(new dom.Event("keydown", { bubbles: true }), { key: "Escape" }));
    assert.equal(el.textContent, "News");
    assert.deepEqual(sent.shift(), { type: "spacepress:input", ref, value: "News" });
    reply({ type: "spacepress:value", ref, value: "<b>Today</b>" });
    assert.equal(el.textContent, "<b>Today</b>");
    assert.equal(el.childElementCount, 0);
    reply(edit);
    el.dispatchEvent(Object.assign(new dom.Event("keydown", { bubbles: true }), { key: "Enter" }));
    assert.equal(el.getAttribute("contenteditable"), null);
    reply({ type: "spacepress:dirty", ref, value: true });
    const blocked = new dom.Event("click", { bubbles: true, cancelable: true });
    document.querySelector("section a").dispatchEvent(blocked);
    assert.equal(blocked.defaultPrevented, true);
    assert.deepEqual(sent.shift(), { type: "spacepress:blocked", ref });
    reply({ type: "spacepress:dirty", ref, value: false });
    reply({ type: "spacepress:close", ref });
    assert.equal(el.hasAttribute("data-sp-selected"), false);
    document.querySelector("section").dispatchEvent(new dom.Event("click", { bubbles: true }));
    assert.deepEqual(sent.shift(), { type: "spacepress:select", inline: false,
      ref: { ...ref, field: "layout", layout: "hero", index: 0 } });
  } finally {
    delete globalThis.window;
    delete globalThis.document;
  }
});
