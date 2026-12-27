// Pure helpers of the portable text renderers. Runs without a site:
//   node --test packages/astro/test/emdash-portable.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { featuredImage, shapeContentRows, postText } from "../src/emdash/content-fields.js";
import { resolveBlockRenderer } from "../src/emdash/portable/components/blocks.ts";
import { buildHtmlBlockFrame, htmlBlockFrameSrc } from "../src/emdash/portable/utils/html-block.ts";
import { sanitizeContent } from "../src/emdash/portable/utils/sanitize.ts";

test("WordPress titles undo one WordPress character escape before Astro renders text", () => {
  for (const route of ["/wp/v2/posts", "/wp/v2/pages"]) {
    assert.equal(postText({ route }, "Water &amp; sky &amp;amp; &lt;i&gt; &amp;lt;"), "Water & sky &amp; <i> &lt;");
  }
  const projects = { route: "/wp/v2/sp_projects", type: "post", title: "title" };
  assert.equal(postText(projects, "A &amp; B &amp;amp;"), "A & B &amp;");
  assert.equal(postText(projects, "A &amp; B", "excerpt"), "A &amp; B");
  assert.equal(postText({ type: "table", title: "title" }, "A &amp; B"), "A &amp; B");
});

test("Astro requests copied images from WordPress and hides uncopied local files", () => {
  const backend = "https://journal.example";
  const image = { src: "/emdash-media/a.png", alt: "Canal", url: "/_emdash/api/media/file/a.png" };
  assert.deepEqual(featuredImage(image, backend), { ...image, id: image.src, src: backend + image.src });
  assert.equal(featuredImage({ url: image.url }, backend), null);
  assert.equal(featuredImage({ file: "draft.png" }, backend), null);
  const external = { src: "https://photos.example/a.png" };
  assert.deepEqual(featuredImage(external, backend), external);
});

test("imported section and gallery photos use the backend while draft-only files stay out of templates", async () => {
  const image = { type: "json" };
  const columns = {
    emdashContent: { type: "blocks", layouts: { hero: { image } } },
    gallery: { type: "repeater", fields: { image, details: image } },
  };
  const row = {
    id: 8,
    emdashContent: [{ layout: "hero", image: { $media: { src: "/emdash-media/a.png" } } }],
    gallery: [
      { image: { $media: { file: "draft.png" } }, details: { src: "/local" } },
      { image: { $media: { src: "https://photos.example/sky.jpg" } } },
    ],
  };
  const [shaped] = await shapeContentRows([row], columns, assert.fail, assert.fail, "https://journal.example");
  assert.equal(shaped.emdashContent[0]._type, "hero");
  assert.equal(shaped.emdashContent[0].image.src, "https://journal.example/emdash-media/a.png");
  assert.deepEqual(shaped.gallery, [
    { image: null, details: { src: "/local" } },
    { image: { src: "https://photos.example/sky.jpg" } },
  ]);
});

test("block renderers come from own properties only", () => {
  const hero = () => "hero";
  const fallback = () => "fallback";
  const block = (_type) => ({ _type, _version: 1, _key: "k" });
  assert.deepEqual(resolveBlockRenderer(block("hero"), { hero }, fallback, false), { kind: "component", component: hero });
  for (const type of ["toString", "constructor", "__proto__", "hasOwnProperty"]) {
    assert.deepEqual(resolveBlockRenderer(block(type), {}, fallback, false), { kind: "fallback", component: fallback }, type);
  }
  assert.deepEqual(resolveBlockRenderer(block("toString"), {}, undefined, false), { kind: "none" });
  assert.deepEqual(resolveBlockRenderer(block("toString"), {}, fallback, true), { kind: "diagnostic" });
  const own = () => "own";
  assert.deepEqual(resolveBlockRenderer(block("toString"), { toString: own }, fallback, false), { kind: "component", component: own });
});

test("an isolated frame is a data: URL that carries no page URL", () => {
  const frame = buildHtmlBlockFrame({ html: "<p>x</p>", js: "document.querySelector('base')?.remove()", base: "https://example.test/" });
  assert.match(frame, /<base href="https:\/\/example\.test\/" target="_top">/);
  assert.match(buildHtmlBlockFrame({ html: "" }), /<base href="\/" target="_top">/);
  assert.match(buildHtmlBlockFrame({ html: "", base: 'x"><script>' }), /<base href="x&#34;&#62;&#60;script&#62;"/);
  const src = htmlBlockFrameSrc(frame);
  assert.match(src, /^data:text\/html;charset=utf-8,/);
  assert.doesNotMatch(src, /[<>"]/);
  assert.equal(decodeURIComponent(src.slice(src.indexOf(",") + 1)), frame);
});

test("sanitized content embeds only the listed iframe hosts, as a browser resolves them", () => {
  for (const src of ["https://www.youtube.com/embed/x", "//www.youtube.com/embed/x", "https://player.vimeo.com/video/1"]) {
    assert.match(sanitizeContent(`<iframe src="${src}"></iframe>`), new RegExp(`src="${src}"`), src);
  }
  // A browser reads the backslash as a slash, so every one of these loads evil.example.
  for (const src of [
    "https://evil.example/embed/x",
    "//evil.example\\@www.youtube.com/embed/x",
    "https://evil.example\\@www.youtube.com/embed/x",
    "\\\\evil.example\\@www.youtube.com/embed/x",
    "/\\evil.example\\@www.youtube.com/embed/x",
  ]) {
    assert.equal(new URL(src, "https://site.example/").hostname, "evil.example", src);
    assert.doesNotMatch(sanitizeContent(`<iframe src="${src}"></iframe>`), /evil\.example/, src);
  }
});
