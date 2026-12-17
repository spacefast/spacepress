import { test } from "node:test";
import assert from "node:assert/strict";
import { ImageCache, exportImage, serveImage, type ImageSource } from "./images.ts";

const png = new Uint8Array(Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
  "base64",
));
const path = "/cards/example.png";
const url = "https://example.test" + path;
const source = { path, contentType: "image/png", revision: "a", render: () => png } satisfies ImageSource;
const fail = (): never => { throw new Error("cold render"); };

test("one provider serves a route, a conditional request and a static export", async () => {
  const cache = new ImageCache();
  let open = true;
  const resolve = (requested: string) => requested === path ? { ...source, allowed: () => open } : null;
  const response = await serveImage(new Request(url), resolve, { cache });
  assert.equal(response?.status, 200);
  assert.equal(response.headers.get("content-type"), "image/png");
  assert.equal(response.headers.get("cache-control"), "private, no-store");
  assert.deepEqual(new Uint8Array(await response.arrayBuffer()), png);
  const etag = response.headers.get("etag");
  assert.ok(etag);
  const request = new Request(url, { headers: { "if-none-match": `"old,tag", W/${etag}` } });
  const hit = await serveImage(request, () => ({ ...source, render: fail }), { cache });
  assert.equal(hit?.status, 304);
  assert.equal(hit.body, null);
  const bad = new Request(url, { headers: { "if-none-match": `${etag} invalid` } });
  assert.equal((await serveImage(bad, resolve, { cache }))?.status, 200);
  const head = await serveImage(new Request(url, { method: "HEAD" }), resolve, { cache });
  assert.equal(head?.headers.get("etag"), etag);
  assert.equal(head.body, null);
  assert.equal(await serveImage(new Request(url + "/other"), resolve, { cache }), null);
  assert.equal(await serveImage(new Request(url, { method: "POST" }), resolve, { cache }), null);
  const exported = await exportImage({ ...source, render: fail }, (out, bytes) => ({ out, bytes }), cache);
  assert.deepEqual(exported, { out: path, bytes: png });
  exported.bytes.fill(0);
  assert.deepEqual(await cache.read(source), png);
  open = false;
  assert.equal((await serveImage(request, resolve, { cache }))?.status, 404);
  await assert.rejects(exportImage(resolve(path)!, fail, cache), /denied/);
});

test("in-flight work is shared per revision and revoked work cannot warm the cache", async () => {
  const cache = new ImageCache();
  const gate = Promise.withResolvers<Uint8Array>();
  const first = cache.read({ ...source, render: () => gate.promise });
  const joined = cache.read({ ...source, render: fail });
  await assert.rejects(cache.read({ ...source, revision: "b", render: fail }), /cold render/);
  gate.resolve(png);
  assert.deepEqual(await first, png);
  assert.deepEqual(await joined, png);
  let open = true;
  const changed = { ...source, revision: "b", allowed: () => open };
  assert.equal(await cache.read({ ...changed, render: () => { open = false; return png; } }), null);
  open = true;
  await assert.rejects(cache.read({ ...changed, render: fail }), /cold render/);
  assert.deepEqual(await cache.read(changed), png);
});

test("expiry, eviction, failures and unversioned renders leave no reusable bytes", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 1000 });
  const cache = new ImageCache({ maxEntries: 1 });
  await cache.read({ ...source, ttl: 1 });
  t.mock.timers.tick(1000);
  await assert.rejects(cache.read({ ...source, ttl: 1, render: fail }), /cold render/);
  await cache.read(source);
  await cache.read({ ...source, path: "/other.png" });
  await assert.rejects(cache.read({ ...source, render: fail }), /cold render/);
  await cache.read({ ...source, revision: "" });
  await assert.rejects(cache.read({ ...source, revision: "", render: fail }), /cold render/);
  const small = new ImageCache({ maxBytes: png.length - 1 });
  await small.read(source);
  await assert.rejects(small.read({ ...source, render: fail }), /cold render/);
});

test("supplied assets and exports use the same path and format checks", async () => {
  const asset = { contentType: source.contentType, path, bytes: png };
  assert.deepEqual(await exportImage(asset, (_, bytes) => bytes), png);
  for (const bad of ["../card", "/%2e%2e/card", "//host/card", "/cards/%2f", "/card?query", "/card.jpg"]) {
    await assert.rejects(exportImage({ ...asset, path: bad }, fail), /path/);
  }
  await assert.rejects(exportImage({ ...asset, bytes: png.slice(1) }, fail), /Invalid/);
  await assert.rejects(exportImage({ ...asset, bytes: new Uint8Array(9 * 1024 * 1024) }, fail), /oversized/);
});
