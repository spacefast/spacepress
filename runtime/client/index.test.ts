// Client runtime request building, against an in-process node:http server with canned responses.
// The runtime is copied next to a fixture schema.ts/types.ts in the exact layout `spacepress build` emits
// (sp/_generated/client/{index,schema,types}.ts), then imported for real.
//
// Run: node --test runtime/client/index.test.ts   (Node 22 strips types)

import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer, type IncomingMessage, type Server } from "node:http";
import { copyFileSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createHash } from "node:crypto";

const SCHEMA_TS = `export const SCHEMA = {
  name: "blog",
  collections: {
    posts: { path: "posts", ability: "posts", primaryKey: "id", drafts: true, revisions: true,
      relations: { author: { kind: "one", collection: "authors", optional: true } }, media: ["cover"], mediaList: [], files: ["deck"] },
    authors: { path: "authors", ability: "authors", primaryKey: "id", drafts: true, revisions: true,
      relations: { posts: { kind: "many", collection: "posts", optional: false } }, media: [], mediaList: [], files: [] },
    shoppingList: { path: "shopping_list", ability: "shopping-list", primaryKey: "id", drafts: false, revisions: false, relations: {}, media: [], mediaList: [], files: [] },
    comments: { path: "comments", ability: "comments", primaryKey: "id", drafts: false, revisions: false,
      relations: { post: { kind: "one", collection: "posts", optional: false } }, media: [], mediaList: [], files: [] },
  },
  app: "blog",
  abilities: {
    actions: { approveComment: { ability: "approve-comment" }, submitReport: { ability: "submit-report", files: { attachment: "decks", "items.photo": "decks" } }, publishedCount: { ability: "published-count", readonly: true, idempotent: true } },
    globals: { settings: "settings" },
  },
  globals: ["settings"],
  actions: ["approveComment", "submitReport", "publishedCount"],
  buckets: ["decks"],
} as const;
`;
const TYPES_TS = `export interface User { id: number; name: string; role: string }
export type Media = Record<string, unknown>; export type PrivateFile = Record<string, unknown>; export type RevisionSummary = unknown; export type Status = string; export type Locale = string;
export type Collections = Record<string, any>; export type Globals = Record<string, any>; export type Actions = Record<string, any>;
`;

interface Seen { method: string; path: string; query: URLSearchParams; headers: IncomingMessage["headers"]; body: Buffer }
let seen: Seen[] = [];
let reply: (s: Seen) => { status: number; type?: string; body: string } = () => ({ status: 200, body: '{"data":null}' });
let server: Server;
let origin = "";
let url = "";
const dirs: string[] = [];
// The runtime's public surface, loosely typed: the test drives it the way generated types would.
let mod: any;

async function load(schemaTs: string): Promise<unknown> {
  const dir = mkdtempSync(join(tmpdir(), "spacepress-client-"));
  dirs.push(dir);
  for (const file of ["index.ts", "session.ts"]) copyFileSync(join(dirname(fileURLToPath(import.meta.url)), file), join(dir, file));
  writeFileSync(join(dir, "schema.ts"), schemaTs);
  writeFileSync(join(dir, "types.ts"), TYPES_TS);
  copyFileSync(join(dirname(fileURLToPath(import.meta.url)), "uploads.ts"), join(dir, "uploads.ts"));
  // The generated client is one module.
  const [uploads, index] = await Promise.all(["uploads.ts", "index.ts"].map((file) => import(pathToFileURL(join(dir, file)).href)));
  return { ...uploads, ...index };
}

before(async () => {
  mod = await load(SCHEMA_TS);

  server = createServer(async (req, res) => {
    const chunks: Buffer[] = [];
    for await (const c of req) chunks.push(c as Buffer);
    const u = new URL(req.url ?? "/", "http://x");
    const s: Seen = { method: req.method ?? "", path: u.pathname, query: u.searchParams, headers: req.headers, body: Buffer.concat(chunks) };
    seen.push(s);
    const r = reply(s);
    // An ability's run route answers the ability's output as is: a `{ data }` reply is unwrapped.
    let body = r.body;
    if (s.path.includes("/wp-abilities/") && r.status < 300) {
      try {
        const parsed = JSON.parse(r.body);
        if (parsed && typeof parsed === "object" && "data" in parsed) body = JSON.stringify(parsed.data);
      } catch {
        // not JSON: sent as it is
      }
    }
    res.writeHead(r.status, { "content-type": r.type ?? "application/json" }).end(body);
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  origin = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
  url = `${origin}/wp-json`;
});

after(() => {
  server.close();
  for (const dir of dirs) rmSync(dir, { recursive: true, force: true });
});

const ok = (data: unknown) => () => ({ status: 200, body: JSON.stringify({ data }) });
const last = () => seen[seen.length - 1];
const problem = (status: number, code: string) => ({
  status,
  type: "application/problem+json",
  body: JSON.stringify({ type: "about:blank", title: code, status, code, detail: code }),
});
const tokens = (n: number, user: unknown, extra: Record<string, unknown> = {}) =>
  ok({ accessToken: `za_${n}`, refreshToken: `zr_${n}`, expiresIn: 900, user, ...extra })();
/** The issuer's token response (`<issuer>/token`): a rotated pair. */
const rotated = (n: number) => ({ status: 200, body: JSON.stringify({ access_token: `za_${n}`, refresh_token: `zr_${n}`, expires_in: 900 }) });
/** The issuer refusing a grant (`{ error }`). */
const refused = (error: string) => ({ status: 401, body: JSON.stringify({ error, error_description: error }) });
const guest = { id: 7, name: "Guest", role: "guest" };

/**
 * A fetch stub with manual control: each request waits until the test releases it. `until(n)` waits
 * microtask turns only (no timers) until `n` requests are out, a bounded count so a regression fails
 * instead of hanging.
 */
function manualFetch() {
  const pending: { url: string; init: RequestInit; release: (r: Response) => void }[] = [];
  const fetch = (url: string, init: RequestInit) => new Promise<Response>((release) => pending.push({ url, init, release }));
  const until = async (n: number) => {
    for (let turn = 0; pending.length < n; turn++) {
      if (turn > 10_000) throw new Error(`expected ${n} requests, saw ${pending.map((p) => p.url).join(", ")}`);
      await Promise.resolve();
    }
  };
  return { pending, fetch, until };
}
const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
const denied = () => json(401, { type: "about:blank", title: "Unauthorized", status: 401, code: "unauthenticated", detail: "no" });
/** A guest token response for `n`, as user `id`. */
const issue = (n: string, id: number) => json(200, { data: { accessToken: `za_${n}`, refreshToken: `zr_${n}`, expiresIn: 300, user: { id, name: n, role: "guest" } } });
const issued = (n: string) => issue(n, 1);
/** Each request as one line; form and JSON bodies verbatim. */
const lines = () => seen.map((s) => `${s.method} ${s.path} ${s.headers.authorization ?? "-"} ${s.body.toString()}`.trim());
const form = (s: Seen) => Object.fromEntries(new URLSearchParams(s.body.toString()));

/**
 * Minimal browser globals for redirect sign-in: `sessionStorage` over a Map and a `location` whose
 * `assign` resolves `navigated`. Restored by `restore()`.
 */
function stubBrowser(search = "") {
  const saved = (["sessionStorage", "location"] as const).map((k) => [k, Object.getOwnPropertyDescriptor(globalThis, k)] as const);
  const store = new Map<string, string>();
  let navigate: (to: string) => void = () => {};
  const navigated = new Promise<string>((resolve) => (navigate = resolve));
  const visits: string[] = [];
  Object.defineProperty(globalThis, "sessionStorage", {
    configurable: true,
    value: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) },
  });
  Object.defineProperty(globalThis, "location", { configurable: true, value: { search, href: `https://blog.test/callback${search}`, assign: (to: string) => (visits.push(to), navigate(to)) } });
  return {
    store,
    navigated,
    visits,
    restore() {
      for (const [k, d] of saved) d ? Object.defineProperty(globalThis, k, d) : Reflect.deleteProperty(globalThis, k);
    },
  };
}

const sha256url = (v: string) => createHash("sha256").update(v).digest("base64url");

const RUN = "/wp-json/wp-abilities/v1/abilities/blog";
/** The ability input a GET or DELETE run carried in its query (`?input=<JSON>`). */
const queryInput = (s: Seen) => (s.query.get("input") === null ? undefined : JSON.parse(s.query.get("input") ?? ""));
/** The ability input a POST run carried in its body (`{ input }`). */
const bodyInput = (s: Seen) => JSON.parse(s.body.toString()).input;

test("list runs the kind's -list ability with where/orderBy/limit/offset/status/locale/with as its input", async () => {
  seen = [];
  reply = ok({ rows: [{ id: 1 }] });
  const first = mod.createClient({ url: url + "/" });
  const rows = await first.posts.list({
    where: { tags: { has: "news" }, OR: [{ title: { like: "%a&b%" } }] },
    orderBy: { createdAt: "desc", title: "asc" },
    limit: 10,
    offset: 20,
    status: "draft",
    locale: "de",
    with: { author: true, cover: true },
  });
  assert.deepEqual(rows, [{ id: 1 }]);
  assert.deepEqual([last().method, last().path], ["GET", `${RUN}/posts-list/run`]);
  assert.deepEqual(queryInput(last()), {
    where: { AND: [{ tags: { has: "news" }, OR: [{ title: { like: "%a&b%" } }] }, { status: "draft" }] },
    orderBy: { createdAt: "desc", title: "asc" },
    limit: 10,
    offset: 20,
    locale: "de",
    with: { author: true, cover: true },
  });

  // `get` is the -get ability; nested orderBy strings travel as objects.
  reply = ok({ id: 7 });
  await first.posts.get(7, { with: { author: { with: { posts: true }, orderBy: "-id", limit: 2 } }, locale: "*" });
  assert.equal(last().path, `${RUN}/posts-get/run`);
  assert.deepEqual(queryInput(last()), { id: 7, locale: "*", with: { author: { with: { posts: true }, orderBy: { id: "desc" }, limit: 2 } } });

  // The collection key is not the ability: shoppingList is `blog/shopping-list-list`.
  reply = ok({ rows: [] });
  await first.shoppingList.list();
  assert.equal(last().path, `${RUN}/shopping-list-list/run`);
  assert.equal(queryInput(last()), undefined);

  // paginate: one row more than asked tells whether another page follows; the cursor is opaque.
  reply = ok({ rows: [{ id: 2 }, { id: 3 }] });
  const page = await first.posts.paginate({ limit: 1 });
  assert.deepEqual(page.rows, [{ id: 2 }]);
  assert.equal(typeof page.cursor, "string");
  assert.deepEqual(queryInput(last()), { limit: 2, offset: 0 });
  reply = ok({ rows: [{ id: 3 }] });
  assert.deepEqual(await first.posts.paginate({ limit: 1, cursor: page.cursor }), { rows: [{ id: 3 }], cursor: null });
  assert.deepEqual(queryInput(last()), { limit: 2, offset: 1 });
});

test("revisions.list follows the cursor and returns every revision, newest first", async () => {
  seen = [];
  const pages: Record<string, { data: unknown[]; cursor: string | null }> = {
    "": { data: [{ id: 9 }, { id: 8 }], cursor: "c1" },
    c1: { data: [{ id: 7 }], cursor: null },
  };
  reply = (s) => ({ status: 200, body: JSON.stringify(pages[s.query.get("cursor") ?? ""]) });
  const first = mod.createClient({ url });
  assert.deepEqual(await first.posts.revisions.list(1), [{ id: 9 }, { id: 8 }, { id: 7 }]);
  assert.deepEqual(seen.map((s) => [s.path, s.query.get("cursor"), s.query.get("limit")]), [
    ["/wp-json/spacepress/v1/posts/1/revisions", null, "100"],
    ["/wp-json/spacepress/v1/posts/1/revisions", "c1", "100"],
  ]);
});

test("writes, revisions, globals, actions and auth run their abilities, with the method core's run route takes", async () => {
  seen = [];
  reply = ok({ id: 1 });
  const first = mod.createClient({ url });
  await first.posts.create({ title: "Hi" });
  await first.posts.update(1, { title: "Yo" });
  await first.posts.delete(1);
  await first.posts.revisions.get(1, 4);
  await first.posts.revisions.restore(1, 4);
  assert.equal(last().body.byteLength, 0);
  assert.equal(last().headers["content-type"], undefined);
  await first.posts.stage(1, { title: "Staged" });
  await first.posts.staged(1);
  await first.posts.compare(1);
  await first.posts.promote(1, { at: "2030-01-01T00:00:00Z" });
  await first.posts.promote(1, { at: null });
  await first.posts.promote(1);
  await first.posts.discard(1);
  await first.posts.update(1, { title: "Yo", _rev: "r1", takeover: true });
  await first.posts.delete(1, { _rev: "r2", takeover: true });
  await first.posts.promote(1, { _rev: "r3" });
  await first.posts.discard(1, { _rev: "r4" });
  await first.posts.previewLink(1, { ttl: 600 });
  await first.globals.settings.get();
  await first.globals.settings.update({ tagline: "x" });
  await first.actions.approveComment({ id: 3 });
  await first.actions.publishedCount();
  await first.auth.me();
  await first.schema();
  assert.deepEqual(
    seen.map((s) => `${s.method} ${s.path.replace(RUN, "")} ${JSON.stringify(s.method === "POST" && s.path.startsWith(RUN) ? bodyInput(s) : queryInput(s) ?? null)}`),
    [
      'POST /posts-create/run {"title":"Hi"}',
      'POST /posts-update/run {"id":1,"patch":{"title":"Yo"}}',
      'POST /posts-delete/run {"id":1}',
      "GET /wp-json/spacepress/v1/posts/1/revisions/4 null",
      "POST /wp-json/spacepress/v1/posts/1/revisions/4/restore null",
      'POST /posts-stage/run {"id":1,"patch":{"title":"Staged"}}',
      'GET /posts-staged-get/run {"id":1}',
      'GET /posts-staged-compare/run {"id":1}',
      'POST /posts-staged-promote/run {"id":1,"at":"2030-01-01T00:00:00Z"}',
      'POST /posts-staged-promote/run {"id":1,"at":null}',
      'POST /posts-staged-promote/run {"id":1}',
      'POST /posts-staged-discard/run {"id":1}',
      'POST /posts-update/run {"id":1,"patch":{"title":"Yo"},"_rev":"r1","takeover":true}',
      'POST /posts-delete/run {"id":1,"_rev":"r2","takeover":true}',
      'POST /posts-staged-promote/run {"id":1,"_rev":"r3"}',
      'POST /posts-staged-discard/run {"id":1,"_rev":"r4"}',
      'POST /posts-staged-preview/run {"id":1,"ttl":600}',
      "GET /global-settings-get/run null",
      'POST /global-settings-update/run {"tagline":"x"}',
      'POST /approve-comment/run {"id":3}',
      "GET /published-count/run null",
      "GET /wp-json/spacepress/v1/me null",
      "GET /wp-json/spacepress/v1 null",
    ],
  );
  assert.equal(seen[0].headers["content-type"], "application/json");
});

test("auth headers: anonymous sends none, a guest's bearer is held, WP nonce, custom headers win", async () => {
  seen = [];
  reply = (s) => (s.path === "/wp-json/spacepress/v1/auth/guest" ? tokens(1, guest) : ok(null)());

  const anon = mod.createClient({ url });
  await anon.auth.me();
  assert.deepEqual([last().headers.authorization, last().headers["x-wp-nonce"]], [undefined, undefined]);
  assert.deepEqual(await anon.auth.guest(), guest);
  await anon.auth.me();
  assert.equal(last().headers.authorization, "Bearer za_1");
  assert.deepEqual({ ...anon.auth.session(), expiresAt: typeof anon.auth.session()?.expiresAt }, { accessToken: "za_1", refreshToken: "zr_1", expiresAt: "number" });

  // WP cookie auth: nonce header + same-origin credentials (observed through a fetch wrapper).
  let credentials: RequestCredentials | undefined;
  const wp = mod.createClient({
    url,
    nonce: "n0nce",
    fetch: (input: RequestInfo | URL, init?: RequestInit) => ((credentials = init?.credentials), fetch(input, init)),
  });
  await wp.auth.me();
  assert.deepEqual([last().headers["x-wp-nonce"], last().headers.authorization, credentials], ["n0nce", undefined, "same-origin"]);

  // WP application passwords travel as a caller-supplied header and override a held session.
  const basic = "Basic " + btoa("admin:xxxx yyyy");
  await mod.createClient({ url, headers: { Authorization: basic } }).auth.me();
  assert.equal(last().headers.authorization, basic);
  await anon.auth.guest().catch(() => undefined);
  const held = mod.createClient({ url, headers: { Authorization: basic } });
  reply = (s) => (s.path === "/wp-json/spacepress/v1/auth/guest" ? tokens(2, guest) : ok(null)());
  await held.auth.guest();
  await held.auth.me();
  assert.equal(last().headers.authorization, basic);
});

test("problem documents become SpacePressError with every field; non-problem failures still map", async () => {
  const first = mod.createClient({ url });
  const problem = { type: "about:blank", title: "Invalid input", status: 422, code: "invalid_input", detail: "Too long", pointer: "/sections/1/heading" };
  reply = () => ({ status: 422, type: "application/problem+json", body: JSON.stringify(problem) });
  const err = await first.posts.create({ title: "x" }).catch((e: unknown) => e);
  assert.ok(err instanceof mod.SpacePressError);
  assert.ok(err instanceof Error);
  assert.deepEqual(
    { type: err.type, title: err.title, status: err.status, code: err.code, detail: err.detail, pointer: err.pointer, message: err.message },
    { ...problem, message: "Too long" },
  );

  // No pointer in the document → no pointer on the error.
  reply = () => ({ status: 403, type: "application/problem+json", body: JSON.stringify({ type: "about:blank", title: "Forbidden", status: 403, code: "forbidden", detail: "no" }) });
  const forbidden = await first.actions.approveComment({ id: 1 }).catch((e: unknown) => e);
  assert.deepEqual([forbidden.status, forbidden.code, forbidden.pointer], [403, "forbidden", undefined]);

  // A WordPress core error body maps onto the client's own codes: a stale cookie nonce is forbidden.
  reply = () => ({ status: 403, body: JSON.stringify({ code: "rest_cookie_invalid_nonce", message: "Cookie check failed", data: { status: 403 } }) });
  const wpErr = await first.auth.me().catch((e: unknown) => e);
  assert.deepEqual([wpErr.status, wpErr.code, wpErr.detail], [403, "forbidden", "Cookie check failed"]);

  // An ability's own errors, as core's run route answers them: SpacePress's code under `sp_`, the
  // pointer in `data`, and core's schema refusal as invalid_input with its reason.
  reply = () => ({ status: 422, body: JSON.stringify({ code: "sp_invalid_input", message: "Too long", data: { status: 422, title: "Invalid input", pointer: "/title" } }) });
  const spErr = await first.posts.create({ title: "x" }).catch((e: unknown) => e);
  assert.deepEqual([spErr.status, spErr.code, spErr.title, spErr.detail, spErr.pointer], [422, "invalid_input", "Invalid input", "Too long", "/title"]);
  reply = () => ({ status: 400, body: JSON.stringify({ code: "ability_invalid_input", message: "Ability \"blog/approve-comment\" has invalid input. Reason: input[id] is not of type integer.", data: { status: 400 } }) });
  const schemaErr = await first.actions.approveComment({ id: 1 }).catch((e: unknown) => e);
  assert.deepEqual([schemaErr.status, schemaErr.code], [422, "invalid_input"]);
  assert.match(schemaErr.detail, /is not of type integer/);
  reply = () => ({ status: 401, body: JSON.stringify({ code: "rest_ability_cannot_execute", message: "Sorry, you are not allowed to execute this ability.", data: { status: 401 } }) });
  const denied = await first.actions.approveComment({ id: 1 }).catch((e: unknown) => e);
  assert.deepEqual([denied.status, denied.code], [401, "unauthenticated"]);

  // Core replaces permission error data with status and puts the original data in additional_data.
  const permissionError = {
    code: "sp_forbidden",
    message: "You cannot approve this comment.",
    data: { status: 403 },
    additional_data: [null, { title: 12 }, { title: "Permission denied" }, { title: "Later title" }],
  };
  for (const [body, title] of [
    [permissionError, "Permission denied"],
    [{ ...permissionError, data: { status: 403, title: "Primary data" } }, "Primary data"],
    [{ ...permissionError, title: "Primary title", data: { status: 403, title: "Primary data" } }, "Primary title"],
    [{ ...permissionError, additional_data: [{ title: 12 }] }, "forbidden"],
  ] as const) {
    reply = () => ({ status: 403, body: JSON.stringify(body) });
    const error = await first.actions.approveComment({ id: 1 }).catch((e: unknown) => e);
    assert.deepEqual([error.status, error.code, error.title, error.message], [403, "forbidden", title, permissionError.message]);
  }

  // HTML from a proxy, and an unreachable server: status 0, code "network".
  reply = () => ({ status: 502, type: "text/html", body: "<h1>Bad gateway</h1>" });
  const html = await first.posts.list().catch((e: unknown) => e);
  assert.deepEqual([html.status, html.code], [0, "network"]);
  const down = await mod.createClient({ url: "http://127.0.0.1:1/wp-json" }).posts.list().catch((e: unknown) => e);
  assert.deepEqual([down instanceof mod.SpacePressError, down.status, down.code], [true, 0, "network"]);
});

test("media upload is multipart with `file` (+ filename, type) and `alt`", async () => {
  seen = [];
  const media = { id: 9, url: "/uploads/2026/10/a.png", mime: "image/png", size: 3, width: 1, height: 1, alt: "A pixel", filename: "pixel.png", createdAt: "2026-10-28T00:00:00.000Z" };
  reply = () => ({ status: 201, body: JSON.stringify({ data: media }) });
  const first = mod.createClient({ url, headers: { Authorization: "Bearer zt_abc" } });
  const bytes = new Uint8Array([137, 80, 78]);
  assert.deepEqual(await first.media.upload(new Blob([bytes], { type: "image/png" }), { alt: "A pixel", filename: "pixel.png" }), media);

  const s = last();
  assert.deepEqual([s.method, s.path, s.headers.authorization], ["POST", "/wp-json/spacepress/v1/media", "Bearer zt_abc"]);
  assert.match(s.headers["content-type"] ?? "", /^multipart\/form-data; boundary=/);
  const form = await new Response(s.body, { headers: { "content-type": s.headers["content-type"] ?? "" } }).formData();
  const file = form.get("file") as File;
  assert.deepEqual([file.name, file.type, new Uint8Array(await file.arrayBuffer())], ["pixel.png", "image/png", bytes]);
  assert.equal(form.get("alt"), "A pixel");

  // A File keeps its own name; no alt → no alt part.
  await first.media.upload(new File([bytes], "own.png", { type: "image/png" }));
  const again = await new Response(last().body, { headers: { "content-type": last().headers["content-type"] ?? "" } }).formData();
  assert.deepEqual([(again.get("file") as File).name, again.has("alt")], ["own.png", false]);

  await first.media.list({ where: { mime: { like: "image/%" } }, limit: 5 });
  assert.deepEqual([last().path, last().query.get("limit"), JSON.parse(last().query.get("where") ?? "")], ["/wp-json/spacepress/v1/media", "5", { mime: { like: "image/%" } }]);
  await first.media.delete(9);
  assert.deepEqual([last().method, last().path], ["DELETE", "/wp-json/spacepress/v1/media/9"]);
});

test("media.update is a JSON PATCH of alt/focal", async () => {
  reply = ok({ id: 9 });
  const first = mod.createClient({ url });
  await first.media.update(9, { focal: { x: 0.25, y: 1 }, alt: null });
  assert.deepEqual([last().method, last().path, last().headers["content-type"], JSON.parse(last().body.toString())],
    ["PATCH", "/wp-json/spacepress/v1/media/9", "application/json", { focal: { x: 0.25, y: 1 }, alt: null }]);
});

test("files.<bucket> upload/get/delete hit SpacePress's /files/<bucket> REST route", async () => {
  const row = { id: 4, bucket: "decks", url: "/wp-json/spacepress/v1/files/decks/4/download?exp=1&sig=ab" };
  reply = ok(row);
  const first = mod.createClient({ url });
  assert.deepEqual(await first.files.decks.upload(new Blob([new Uint8Array([37, 80])], { type: "application/pdf" }), { filename: "q3.pdf" }), row);
  const form = await new Response(last().body, { headers: { "content-type": last().headers["content-type"] ?? "" } }).formData();
  assert.deepEqual([last().method, last().path, (form.get("file") as File).name], ["POST", "/wp-json/spacepress/v1/files/decks", "q3.pdf"]);
  await first.files.decks.get(4);
  assert.deepEqual([last().method, last().path], ["GET", "/wp-json/spacepress/v1/files/decks/4"]);
  await first.files.decks.delete(4);
  assert.deepEqual([last().method, last().path], ["DELETE", "/wp-json/spacepress/v1/files/decks/4"]);
});

/**
 * A site that takes uploads in parts, as `SpacePress\Media\ResumableUpload` does. `fault` sees each request
 * before the site (`"in"`) and before its answer leaves (`"out"`), and may throw a dropped connection or answer
 * in the site's place.
 */
function uploadSite(options: { chunkBytes?: unknown; older?: boolean; whole?: boolean; members?: boolean; fault?: (request: { method: string; path: string; bytes: number }, when: "in" | "out") => Response | void } = {}) {
  const files: { id: number; bytes: Buffer; filename: string }[] = [];
  const uploads = new Map<string, { parts: Buffer; size: number; digest?: string; filename: string; owner: string | null; for?: string; file?: (typeof files)[number] }>();
  const answer = (id: number, purpose?: string | null) => ({ id, ...(purpose ? { ref: `${id} for ${purpose}` } : {}) });
  const sent: { method: string; path: string; bytes: number }[] = [];
  const refuse = (status: number, code: string) => Response.json({ type: "about:blank", title: code, status, code, detail: code }, { status });
  const store = (bytes: Buffer, filename: string) => files[files.push({ id: files.length + 1, bytes, filename }) - 1];
  const address = (uploadId: string) => createHash("sha256").update(uploadId).digest("hex");
  const site = async (method: string, path: string, headers: Headers, body: RequestInit["body"]): Promise<Response> => {
    const owner = headers.get("authorization");
    if (options.members && method !== "GET" && owner === null) return refuse(401, "unauthenticated");
    if (path === "" && method === "POST") {
      const file = (body as FormData).get("file") as File;
      const secret = options.older ? null : headers.get("idempotency-key");
      const key = secret === null ? null : address(secret);
      const known = key === null ? undefined : uploads.get(key)?.file;
      const stored = known ?? store(Buffer.from(await file.arrayBuffer()), file.name);
      if (key !== null) uploads.set(key, { parts: stored.bytes, size: file.size, filename: file.name, owner, file: stored });
      return Response.json({ data: answer(stored.id, (body as FormData).get("for") as string | null) }, { status: 201 });
    }
    if (options.older) return refuse(404, "not_found");
    if (options.whole && path === "/tus" && method === "GET") return Response.json({ data: { chunkBytes: 0 } });
    if (options.whole) return refuse(404, "not_found");
    if (path === "/tus" && method === "GET") return Response.json({ data: { chunkBytes: "chunkBytes" in options ? options.chunkBytes : 8 * MIB } });
    assert.equal(headers.get("tus-resumable"), "1.0.0");
    if (path === "/tus" && method === "POST") {
      const meta = Object.fromEntries((headers.get("upload-metadata") ?? "").split(",").map((pair) => pair.split(" ")).map(([k, v]) => [k, Buffer.from(v, "base64").toString()]));
      const size = Number(headers.get("upload-length"));
      const id = address(meta.uploadId);
      let upload = uploads.get(id);
      if (upload && upload.owner !== owner) return refuse(409, "session_changed");
      if (!upload?.file && ((!meta.digest && !meta.same) || upload?.digest !== meta.digest || upload?.size !== size)) upload = undefined;
      upload ??= { parts: Buffer.alloc(0), size, digest: meta.digest, filename: meta.filename, owner, for: meta.for };
      uploads.set(id, upload);
      return Response.json({ data: { id, offset: upload.parts.length, size, file: upload.file ? answer(upload.file.id, meta.for) : null } }, { status: 201 });
    }
    const upload = uploads.get(path.slice("/tus/".length));
    if (method === "DELETE" && upload) {
      if (upload.file) return Response.json({ data: { file: answer(upload.file.id, upload.for) } });
      uploads.delete(path.slice("/tus/".length));
      return new Response(null, { status: 204 });
    }
    if ((headers.get("x-http-method-override") ?? method) !== "PATCH" || !upload) return refuse(404, "upload_not_found");
    if (upload.owner !== owner) return refuse(409, "session_changed");
    if (owner === null && address(headers.get("idempotency-key") ?? "") !== path.slice("/tus/".length)) return refuse(403, "forbidden");
    const bytes = Buffer.from(body as ArrayBuffer);
    if (Number(headers.get("upload-offset")) !== upload.parts.length) return refuse(409, "upload_offset_mismatch");
    assert.equal(headers.get("upload-checksum"), crypto.subtle ? `sha256 ${createHash("sha256").update(bytes).digest("base64")}` : null);
    upload.parts = Buffer.concat([upload.parts, bytes]);
    if (upload.parts.length < upload.size) return new Response(null, { status: 204 });
    upload.file = store(upload.parts, upload.filename);
    return Response.json({ data: { offset: upload.size, size: upload.size, ...(address(headers.get("idempotency-key") ?? "") === path.slice("/tus/".length) ? { file: answer(upload.file.id, upload.for) } : {}) } });
  };
  const fetch = async (input: string | URL | Request, init: RequestInit = {}): Promise<Response> => {
    init.signal?.throwIfAborted();
    const body = init.body;
    const route = String(input).split("/files/decks")[1];
    if (options.older && route.startsWith("/attachment")) return refuse(404, "not_found");
    const request = { method: init.method ?? "GET", path: route.replace(/^\/attachment(?=\/|$)/, ""), bytes: body instanceof ArrayBuffer ? body.byteLength : body instanceof FormData ? (body.get("file") as File).size : 0 };
    sent.push(request);
    const early = options.fault?.(request, "in");
    if (early) return early;
    const answer = await site(request.method, request.path, new Headers(init.headers), body);
    return options.fault?.(request, "out") ?? answer;
  };
  return { files, uploads, sent, fetch, parts: () => sent.filter((s) => s.path.startsWith("/tus/")) };
}
const MIB = 1_048_576;
/** Bytes that differ at every offset a part could begin at. */
const pattern = (size: number) => Buffer.from(Uint8Array.from({ length: size }, (_, i) => (i * 31 + (i >> 8) * 17 + (i >> 16)) & 255));
const dropped = () => { throw new TypeError("fetch failed"); };

/** The browser reports it is online again at once, so a retry waits for nothing. */
async function online(run: () => Promise<void>): Promise<void> {
  const target = globalThis as Record<string, unknown>;
  const saved = [target.addEventListener, target.removeEventListener];
  target.addEventListener = (type: string, listener: () => void) => void (type === "online" && queueMicrotask(listener));
  target.removeEventListener = () => {};
  try {
    await run();
  } finally {
    [target.addEventListener, target.removeEventListener] = saved;
  }
}

test("a large upload goes in growing parts, reports progress and is stored once", async () => {
  const site = uploadSite({ chunkBytes: 2 * MIB });
  const bytes = pattern(5 * MIB + 7);
  const seenProgress: number[] = [];
  const row = await mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new File([bytes], "clip.mov"), { onProgress: (p: { loaded: number; total: number }) => (assert.equal(p.total, bytes.length), seenProgress.push(p.loaded)) });
  assert.deepEqual(row, { id: 1 });
  assert.deepEqual([site.files.length, site.files[0].filename, site.files[0].bytes.equals(bytes)], [1, "clip.mov", true]);
  assert.deepEqual(site.parts().map((s) => s.bytes), [MIB, 2 * MIB, 2 * MIB, 7]);
  assert.deepEqual(seenProgress, [0, MIB, 3 * MIB, 5 * MIB, bytes.length]);
});

test("an upload continues after a dropped part and after a lost last answer, and is stored once", async () => {
  await online(async () => {
    const faults = ["part lost on the way in", "last answer lost"];
    const site = uploadSite({
      chunkBytes: MIB,
      fault: ({ path }, when) => {
        if (!path.startsWith("/tus/")) return;
        if (when === "in" && site.parts().length === 2 && faults[0]) { faults[0] = ""; dropped(); }
        if (when === "out" && site.files.length === 1 && faults[1]) { faults[1] = ""; dropped(); }
      },
    });
    const bytes = pattern(3 * MIB);
    assert.deepEqual(await mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new Blob([bytes])), { id: 1 });
    assert.deepEqual([faults, site.files.length, site.files[0].bytes.equals(bytes)], [["", ""], 1, true]);
    assert.ok(site.parts().reduce((sum, s) => sum + s.bytes, 0) <= 4 * MIB, "only the dropped part was sent again");
  });
});

test("a small upload whose answer is lost is stored once, and an older site is not asked twice", async () => {
  await online(async () => {
    for (const older of [false, true]) {
      const site = uploadSite({ older, fault: ({ path, method }, when) => (path === "" && method === "POST" && when === "out" ? dropped() : undefined) });
      const out = await mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new Blob(["hello"])).catch((e: unknown) => e);
      assert.equal(site.files.length, 1);
      assert.equal(site.sent.filter((s) => s.path === "").length, 1);
      if (older) assert.deepEqual([out.status, out.code], [0, "network"]);
      else assert.deepEqual(out, { id: 1 });
    }
  });
});

test("an older site gets a large file as one request, after a question without bytes", async () => {
  const site = uploadSite({ older: true });
  const bytes = pattern(2 * MIB);
  assert.deepEqual(await mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new File([bytes], "a.bin")), { id: 1 });
  assert.deepEqual(site.sent, [{ method: "GET", path: "/tus", bytes: 0 }, { method: "POST", path: "", bytes: bytes.length }]);
  assert.ok(site.files[0].bytes.equals(bytes));
});

test("a host that blocks PATCH, or takes only small requests, still gets the file", async () => {
  await online(async () => {
    const page = (status: number) => new Response("<html>refused by the web server</html>", { status, headers: { "content-type": "text/html" } });
    for (const blocked of [() => page(405), dropped]) {
      const site = uploadSite({ fault: ({ method }, when) => (when === "in" && method === "PATCH" ? blocked() : undefined) });
      const bytes = pattern(3 * MIB);
      await mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new Blob([bytes]));
      assert.deepEqual([site.files.length, site.files[0].bytes.equals(bytes), site.sent.filter((s) => s.method === "PATCH").length], [1, true, 1]);
    }
    // A server may say so, or drop what is too large.
    for (const [refuse, most] of [[() => page(413), 1], [dropped, 4]] as const) {
      const site = uploadSite({ fault: ({ bytes }, when) => (when === "in" && bytes > MIB / 2 ? refuse() : undefined) });
      const bytes = pattern(8 * MIB);
      await mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new Blob([bytes]));
      assert.deepEqual([site.files.length, site.files[0].bytes.equals(bytes)], [1, true]);
      assert.equal(site.parts().filter((s) => s.bytes > MIB / 2).length, most, "it does not grow back into the limit");
    }
  });
});

test("a stopped upload continues later under its uploadId, unless the file changed", async () => {
  const site = uploadSite({ chunkBytes: MIB });
  const bytes = pattern(3 * MIB);
  const stopAt = async (uploadId: string) => {
    const stop = new AbortController();
    const reason = new Error("the visitor left");
    const upload = mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new Blob([bytes]), { uploadId, signal: stop.signal, onProgress: (p: { loaded: number }) => p.loaded === MIB && stop.abort(reason) });
    assert.equal(await upload.catch((e: unknown) => e), reason);
  };
  const same = crypto.randomUUID();
  await stopAt(same);
  site.sent.length = 0;
  // Another client, as after a page reload.
  assert.deepEqual(await mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new Blob([bytes]), { uploadId: same }), { id: 1 });
  assert.equal(site.parts().reduce((sum, s) => sum + s.bytes, 0), 2 * MIB, "only what the site did not have");
  assert.deepEqual(await mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new Blob([bytes]), { uploadId: same }), { id: 1 }, "a finished one answers its file");

  const changed = crypto.randomUUID();
  await stopAt(changed);
  const edited = Buffer.from(bytes);
  edited[5] ^= 1;
  await mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new Blob([edited]), { uploadId: changed });
  assert.deepEqual([site.files.length, site.files[1].bytes.equals(edited)], [2, true]);
  const early = await mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new Blob(["x"]), { uploadId: "1" }).catch((e: unknown) => e);
  assert.ok(early instanceof TypeError);
});

test("an upload stops when another account signs in, and when the site refuses it", async () => {
  const user = (n: number) => json(200, { data: { accessToken: `za_${n}`, refreshToken: `zr_${n}`, expiresIn: 900, user: { id: n, name: "x", role: "guest" } } });
  let guests = 0;
  const site = uploadSite({ chunkBytes: MIB });
  const client = mod.createClient({ url, auth: {}, fetch: (input: string, init: RequestInit) => (String(input).endsWith("/auth/guest") ? Promise.resolve(user(++guests)) : site.fetch(input, init)) });
  await client.auth.guest();
  let other: Promise<unknown> | undefined;
  const error = await client.files.decks.upload(new Blob([pattern(4 * MIB)]), { onProgress: (p: { loaded: number }) => { if (p.loaded === MIB) other = client.auth.guest(); } }).catch((e: unknown) => e);
  await other;
  assert.deepEqual([error.status, error.code, site.files.length], [409, "session_changed", 0]);

  const refusing = uploadSite({ fault: ({ path }, when) => (when === "in" && path.startsWith("/tus/") ? json(422, { status: 422, code: "invalid_input", detail: "decks accepts application/pdf" }) : undefined) });
  const refusal = await mod.createClient({ url, fetch: refusing.fetch }).files.decks.upload(new Blob([pattern(2 * MIB)])).catch((e: unknown) => e);
  assert.deepEqual([refusal instanceof mod.SpacePressError, refusal.status, refusing.parts().length], [true, 422, 1]);
});

/** Resolves once `task` is in `phase`, or has `loaded` bytes on the site. */
const reaches = (task: any, at: string | number) => new Promise<void>((resolve) => {
  const seen = () => [task.getSnapshot().phase, task.getSnapshot().loaded].includes(at) && (stop(), resolve());
  const stop = task.subscribe(seen);
  seen();
});
const bytesSent = (site: ReturnType<typeof uploadSite>) => site.parts().reduce((sum, s) => sum + s.bytes, 0);

test("an upload task pauses, resumes from the bytes the site has, and keeps each snapshot as it was", async () => {
  const site = uploadSite({ chunkBytes: MIB });
  const bytes = pattern(3 * MIB);
  const task = mod.createClient({ url, fetch: site.fetch }).files.decks.uploadTask(new File([bytes], "clip.mov", { type: "video/quicktime" }));
  const first = task.getSnapshot();
  assert.deepEqual({ ...first, uploadId: undefined }, { uploadId: undefined, name: "clip.mov", type: "video/quicktime", phase: "uploading", loaded: 0, total: bytes.length, file: undefined, error: undefined });
  assert.equal(first.uploadId, task.uploadId);
  assert.equal(task.getSnapshot(), first, "the same object until something changes");
  await reaches(task, MIB);
  task.pause();
  const sent = site.sent.length;
  await tick(30);
  assert.deepEqual([task.getSnapshot().phase, site.files.length, site.sent.length - sent <= 1], ["paused", 0, true]);
  task.resume();
  assert.deepEqual(await task.result, { id: 1 });
  assert.deepEqual([first.phase, first.loaded, task.getSnapshot().phase, task.getSnapshot().loaded, site.files[0].bytes.equals(bytes)], ["uploading", 0, "stored", bytes.length, true]);
  assert.ok(bytesSent(site) <= 4 * MIB, "at most the part that was on its way was sent again");
});

test("without a digest only the same task continues from its earlier parts", async () => {
  const saved = Object.getOwnPropertyDescriptor(globalThis, "crypto")!;
  const random = crypto.getRandomValues.bind(crypto);
  Object.defineProperty(globalThis, "crypto", { configurable: true, value: { getRandomValues: random } });
  try {
    for (const restore of [false, true]) {
      const site = uploadSite({ chunkBytes: MIB });
      const bucket = mod.createClient({ url, fetch: site.fetch }).files.decks;
      const bytes = Buffer.alloc(MIB + 3, 1);
      const task = bucket.uploadTask(new Blob([bytes]));
      const stop = task.subscribe(() => {
        if (task.getSnapshot().loaded === MIB) {
          stop();
          task.pause();
        }
      });
      await reaches(task, "paused");
      site.sent.length = 0;
      if (restore) {
        bytes[0] = 2;
        await bucket.uploadTask(new Blob([bytes]), { uploadId: task.uploadId }).result;
      } else {
        task.resume();
        await task.result;
      }
      assert.equal(bytesSent(site), restore ? bytes.length : 3);
      assert.deepEqual(site.files[0].bytes, bytes);
    }
  } finally {
    Object.defineProperty(globalThis, "crypto", saved);
  }
});

test("a listener that pauses or cancels while an upload resumes is obeyed, and nothing more is sent", async () => {
  for (const act of ["cancel", "pause", "pause and resume"]) {
    const site = uploadSite({ chunkBytes: MIB });
    const task = mod.createClient({ url, fetch: site.fetch }).files.decks.uploadTask(new Blob([pattern(3 * MIB)]));
    await reaches(task, MIB);
    task.pause();
    await tick(20);
    site.sent.length = 0;
    let acted = false;
    task.subscribe(() => {
      if (acted || task.getSnapshot().phase !== "uploading") return;
      acted = true;
      if (act === "cancel") return void task.cancel();
      task.pause();
      if (act === "pause and resume") task.resume();
    });
    task.resume();
    if (act === "pause and resume") {
      await task.result;
      assert.deepEqual([site.sent.filter((s) => s.method === "GET").length, site.files.length], [1, 1], "one attempt ran");
      continue;
    }
    await tick(30);
    assert.deepEqual([act, task.getSnapshot().phase, site.sent.filter((s) => s.method === "GET" || s.method === "PATCH").length, site.files.length], [act, act === "cancel" ? "cancelled" : "paused", 0, 0]);
  }
});

test("a stopped attempt that still gets the file stops the next one, and no later failure replaces it", async () => {
  // A transport that answers although it was aborted.
  let finish = (_: unknown) => {};
  let gets = 0;
  const parts: number[] = [];
  const send = async ({ path, method, headers, signal }: any) => {
    if (method === "GET") {
      if (++gets === 2) await new Promise((_, reject) => signal.addEventListener("abort", () => reject(signal.reason)));
      return { chunkBytes: 8 * MIB };
    }
    if (path === "/tus") return { id: "a", offset: 0 };
    parts.push(Number(headers["upload-offset"]));
    return new Promise((resolve) => (finish = resolve));
  };
  const task = mod.uploadTask(send, new Blob([pattern(MIB + 1)]));
  while (parts.length === 0) await tick(1);
  await tick(5);
  // The first part is not the last one: let it through, so the last one is on its way.
  finish({ offset: MIB });
  while (parts.length === 1) await tick(1);
  task.pause();
  task.resume();
  while (gets < 2) await tick(1);
  finish({ file: { id: 9 } });
  assert.deepEqual(await task.result, { id: 9 });
  await tick(20);
  assert.deepEqual([task.getSnapshot().phase, task.getSnapshot().error, parts.length], ["stored", undefined, 2]);
  task.retry();
  await task.cancel();
  assert.equal(task.getSnapshot().phase, "stored");
});

test("cancelling a restored task before it starts returns the stored file to every waiter", async () => {
  const site = uploadSite();
  const bucket = mod.createClient({ url, fetch: site.fetch }).files.decks;
  const file = new File(["report"], "report.txt");
  const uploadId = crypto.randomUUID();
  const stored = await bucket.upload(file, { uploadId });
  const task = bucket.uploadTask(file, { uploadId });
  const first = task.result;
  const ended = task.cancel();
  assert.equal(task.getSnapshot().phase, "cancelling");
  await ended;
  assert.deepEqual([await first, await task.result, task.getSnapshot().file, task.getSnapshot().phase], [stored, stored, stored, "stored"]);
  assert.equal(site.files.length, 1);
});

test("an empty cancellation reply cannot confirm what happened to the last bytes", async () => {
  for (const receipt of [undefined, { cancelled: true }, { file: { id: 8 } }]) {
    const task = mod.uploadTask(async ({ path, method, headers, signal }: import("./uploads.ts").SpacePressUploadRequest) => {
      if (path === "") return new Promise((_, reject) => signal?.addEventListener("abort", () => reject(signal.reason)));
      if (method === "POST") return { id: "started", offset: 0 };
      assert.equal(method, "DELETE");
      assert.equal(headers?.prefer, "return=representation");
      return receipt;
    }, new Blob(["report"]), { uploadId: crypto.randomUUID() });
    await task.cancel();
    const result = await task.result.catch((error: Error & { code: string }) => error.code);
    assert.deepEqual(result, receipt?.file ?? (receipt?.cancelled ? "upload_cancelled" : "outcome_unknown"));
  }
});

test("a cancelled upload leaves no parts, and one that was stored in the meantime is stored", async () => {
  const site = uploadSite({ chunkBytes: MIB });
  const client = mod.createClient({ url, fetch: site.fetch });
  const task = client.files.decks.uploadTask(new Blob([pattern(3 * MIB)]));
  await reaches(task, MIB);
  await task.cancel();
  assert.deepEqual([task.getSnapshot().phase, site.uploads.size, site.files.length, (await task.result.catch((e: any) => e)).code], ["cancelled", 0, 0, "upload_cancelled"]);

  for (const size of [100, MIB + 1]) {
    // The site has stored the file, and its answer is still on the way.
    let release = () => {};
    const held = new Promise<void>((resolve) => (release = resolve));
    const late = uploadSite({ chunkBytes: 2 * MIB });
    const fetch = async (input: string, init: RequestInit = {}) => {
      const answer = await late.fetch(input, init);
      if (late.files.length === 1 && init.method !== "DELETE" && !String(input).endsWith("/tus")) await held;
      init.signal?.throwIfAborted();
      return answer;
    };
    const sent = mod.createClient({ url, fetch }).files.decks.uploadTask(new Blob([pattern(size)]));
    while (late.files.length === 0) await tick(1);
    const ended = sent.cancel();
    assert.equal(sent.getSnapshot().phase, "cancelling");
    release();
    await ended;
    assert.deepEqual([sent.getSnapshot().phase, (await sent.result).id, late.files.length], ["stored", 1, 1], `${size} bytes`);
  }

  // The site can't be asked: it says so, and never that nothing was stored.
  await online(async () => {
    let gone = false;
    const away = uploadSite({ fault: () => (gone ? dropped() : undefined) });
    const fetch = async (input: string, init: RequestInit = {}) => {
      const answer = await away.fetch(input, init);
      if (away.files.length === 1 && !gone) {
        gone = true;
        queueMicrotask(() => void lost.cancel());
        await new Promise((_, reject) => init.signal!.addEventListener("abort", () => reject(init.signal!.reason)));
      }
      return answer;
    };
    const lost = mod.createClient({ url, fetch }).files.decks.uploadTask(new Blob(["hello"]));
    const error = await lost.result.catch((e: any) => e);
    assert.deepEqual([lost.getSnapshot().phase, error.code], ["cancelled", "outcome_unknown"]);
  });
});

test("on a site without parts, a task whose answer was lost says so at once and never sends the file twice", async () => {
  await online(async () => {
    for (const size of [5, 2 * MIB]) {
      const site = uploadSite({ older: true, fault: ({ path }, when) => (path === "" && when === "out" ? dropped() : undefined) });
      const task = mod.createClient({ url, fetch: site.fetch }).files.decks.uploadTask(new Blob([pattern(size)]));
      for (let attempt = 1; attempt <= 3; attempt++) {
        assert.deepEqual([(await task.result.catch((e: any) => e)).code, site.files.length], ["outcome_unknown", 1], `${size} bytes, attempt ${attempt}`);
        task.retry();
      }
    }
  });
});

test("a site that takes only whole files stores one once, however often it is sent", async () => {
  await online(async () => {
    let answers = 0;
    const site = uploadSite({ whole: true, fault: ({ path }, when) => (path === "" && when === "out" && answers++ === 0 ? dropped() : undefined) });
    assert.deepEqual([await mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new Blob(["hello"])), site.files.length], [{ id: 1 }, 1]);
    // Paused while the whole file is on its way.
    const task: any = mod.createClient({ url, fetch: site.fetch }).files.decks.uploadTask(new Blob([pattern(2 * MIB)]));
    while (site.files.length < 2) await tick(1);
    task.pause();
    task.resume();
    assert.deepEqual([(await task.result).id, site.files.length], [2, 2]);
  });
});

test("a refusal after a lost last answer does not make a stored file count as not stored", async () => {
  await online(async () => {
    let signedOut = false;
    const { site, client } = reportSite(() => json(200, { ok: true }), {
      fault: ({ path, method }, when) => {
        if (when === "out" && path.startsWith("/tus/") && site.files.length === 1 && !signedOut) { signedOut = true; dropped(); }
        if (when === "in" && signedOut && path.startsWith("/tus") && method !== "GET") return refusedWith(401, "session_expired");
      },
    });
    const attachment = new File([pattern(MIB + 5)], "a.bin");
    const list = mod.uploadList();
    assert.equal((await client.actions.submitReport({ attachment }, { uploads: list }).catch((e: any) => e)).code, "session_expired");
    signedOut = false;
    const task = list.getSnapshot().files[0];
    await client.actions.submitReport({ attachment });
    assert.deepEqual([site.files.length, task.phase], [1, "failed"], "the same upload found its file");
  });
});

test("a stored file that was deleted before the client learned of it is uploaded again", async () => {
  await online(async () => {
    let deleted = false;
    const { site, client } = reportSite(() => json(200, { ok: true }), {
      fault: ({ path, method }, when) => {
        if (when === "out" && path.startsWith("/tus/") && site.files.length === 1 && !deleted) { deleted = true; dropped(); }
        if (when === "in" && deleted && site.files.length === 1 && path === "/tus" && method === "POST" && site.sent.filter((s) => s.path === "/tus" && s.method === "POST").length < 3) return refusedWith(410, "upload_deleted");
      },
    });
    const attachment = new File([pattern(MIB + 5)], "a.bin");
    assert.equal((await client.actions.submitReport({ attachment }).catch((e: any) => e)).code, "upload_deleted");
    assert.deepEqual([await client.actions.submitReport({ attachment }), site.files.length], [{ ok: true }, 2]);
  });
});

test("an action goes as the signed-out visitor whose files it takes, when another write starts a guest meanwhile", async () => {
  const seenAs: (string | null)[] = [];
  const site = uploadSite();
  let hold = () => {};
  const held = new Promise<void>((resolve) => (hold = resolve));
  const client = mod.createClient({
    url,
    auth: { guests: true },
    fetch: async (input: string, init: RequestInit = {}) => {
      const as = new Headers(init.headers).get("authorization");
      if (String(input).endsWith("/auth/guest")) return json(200, { data: { accessToken: "za_1", refreshToken: "zr_1", expiresIn: 900, user: { id: 9, name: "x", role: "guest" } } });
      if (String(input).includes("/approve-comment/run")) return as === null ? refusedWith(401, "unauthenticated") : json(200, {});
      if (String(input).includes("/submit-report/run")) return seenAs.push(as) === 1 ? refusedWith(500, "down") : json(200, { ok: true });
      const answer = await site.fetch(input, init);
      await held;
      const { id } = (await answer.json()).data;
      return Response.json({ data: { id, ownerId: null, ref: `${id}.0.${"a".repeat(64)}` } }, { status: answer.status });
    },
  });
  const attachment = new File(["x"], "x.txt");
  const early = client.files.decks.upload(new File(["y"], "y.txt"), { for: "submitReport.attachment" });
  const sent = client.actions.submitReport({ attachment }).catch((e: any) => e.code);
  await client.actions.approveComment({ id: 1 });
  hold();
  assert.equal(await sent, "down");
  await client.actions.submitReport({ attachment });
  assert.equal(site.files.length, 2, "the retry uses the file from before the guest");
  const stored = await early;
  await client.actions.submitReport({ attachment: stored });
  await client.actions.submitReport({ attachment: stored.ref });
  await client.actions.submitReport({ attachment: `3.9.${"b".repeat(64)}` });
  await client.actions.submitReport({ title: "no file" });
  assert.deepEqual(seenAs, [null, null, null, null, "Bearer za_1", "Bearer za_1"]);
});

test("a failed upload continues with retry, and three of a list run at a time", async () => {
  let refuse = true;
  const site = uploadSite({ chunkBytes: MIB, fault: ({ path }, when) => (when === "in" && refuse && path.startsWith("/tus/") && site.parts().length > 1 ? json(422, { status: 422, code: "quota", detail: "No room" }) : undefined) });
  const task = mod.createClient({ url, fetch: site.fetch }).files.decks.uploadTask(new Blob([pattern(3 * MIB)]));
  const error = await task.result.catch((e: any) => e);
  assert.deepEqual([error instanceof mod.SpacePressError, error.message, task.getSnapshot().phase, task.getSnapshot().loaded], [true, "No room", "failed", MIB]);
  refuse = false;
  site.sent.length = 0;
  task.retry();
  assert.deepEqual(await task.result, { id: 1 });
  assert.equal(bytesSent(site), 2 * MIB, "only what the site did not have");

  let now = 0;
  let most = 0;
  const many = uploadSite();
  const fetch = async (input: string, init: RequestInit) => {
    most = Math.max(most, ++now);
    await tick(5);
    now--;
    return many.fetch(input, init);
  };
  const list = mod.createClient({ url, fetch }).files.decks.uploads();
  const stored = await list.start(Array.from({ length: 7 }, (_, i) => new File([`file ${i}`], `${i}.txt`)));
  assert.deepEqual([stored.length, most, list.getSnapshot().pending, list.getSnapshot().loaded, list.getSnapshot().files.map((f: any) => f.name).join()], [7, 3, false, 42, "0.txt,1.txt,2.txt,3.txt,4.txt,5.txt,6.txt"]);
  list.clear();
  assert.deepEqual(list.getSnapshot().files, []);
});

/** A site whose `submitReport` runs `act` with the input it got. */
function reportSite(act: (input: any, calls: number) => Response, options: Parameters<typeof uploadSite>[0] = {}) {
  const site = uploadSite(options);
  const inputs: any[] = [];
  const fetch = async (input: string, init: RequestInit = {}) => {
    if (!String(input).includes("/submit-report/run")) return site.fetch(input, init);
    const body = JSON.parse(String(init.body)).input;
    inputs.push(body);
    return act(body, inputs.length);
  };
  return { site, inputs, fetch, client: mod.createClient({ url, fetch }) };
}
const refusedWith = (status: number, code: string, pointer?: string) => json(status, { type: "about:blank", title: code, status, code, detail: code, pointer });

test("an older worker refuses files for actions without storing them as ordinary files", async () => {
  const { client, inputs, site } = reportSite(() => json(200, {}), { older: true });
  for (const size of [5, MIB + 1]) {
    const attachment = new File([pattern(size)], "report.txt");
    await assert.rejects(client.actions.submitReport({ attachment }), { code: "not_found" });
    await assert.rejects(client.files.decks.upload(attachment, { for: "submitReport.attachment" }), { code: "not_found" });
  }
  assert.deepEqual([site.files, inputs], [[], []]);
  assert.deepEqual(await client.files.decks.upload(new File(["plain"], "plain.txt")), { id: 1 });
});

test("an action uploads the files in its input first, and a retry after a failure uploads nothing twice", async () => {
  const { site, inputs, client } = reportSite((_, calls) => (calls === 1 ? refusedWith(500, "down") : json(200, { ok: calls })));
  const photo = new File(["photo"], "p.txt");
  const input = { title: "Leak", attachment: new File(["the report"], "r.txt"), items: [{ photo }, { photo: null }, { photo: new File(["other"], "o.txt") }] };
  const list = mod.uploadList();
  const failed = await client.actions.submitReport(input, { uploads: list }).catch((e: any) => e);
  assert.deepEqual([failed.code, site.files.length, list.getSnapshot().files.map((f: any) => f.phase).join()], ["down", 3, "stored,stored,stored"]);
  const uploads = site.sent.length;
  assert.deepEqual(await client.actions.submitReport(input), { ok: 2 });
  assert.equal(site.sent.length, uploads, "the stored files are used again");
  assert.deepEqual(inputs[1], inputs[0]);
  const id = (name: string) => site.files.find((f) => f.filename === name)!.id;
  assert.deepEqual(inputs[0], { title: "Leak", attachment: `${id("r.txt")} for submitReport.attachment`, items: [{ photo: `${id("p.txt")} for submitReport.items.photo` }, { photo: null }, { photo: `${id("o.txt")} for submitReport.items.photo` }] });
  assert.ok(input.attachment instanceof File, "the caller's input is its own");
  await client.actions.submitReport(input);
  assert.equal(site.files.length, 6, "after a success the same file is a new one");
});

test("an action whose file fails is not run, continues later, and uploads again what the site no longer takes", async () => {
  await online(async () => {
    let down = true;
    const { site, inputs, client } = reportSite((_, calls) => (calls === 1 ? refusedWith(422, "invalid_file_ref", "/attachment") : json(200, { ok: true })), {
      chunkBytes: MIB,
      fault: ({ path }, when) => (when === "in" && down && path.startsWith("/tus") && site.parts().length > 1 ? dropped() : undefined),
    });
    const input = { items: [{ photo: new File([pattern(3 * MIB)], "big.bin") }] };
    const error = await client.actions.submitReport(input).catch((e: any) => e);
    assert.deepEqual([error.code, error.pointer, inputs.length, site.files.length], ["network", "/items/0/photo", 0, 0]);
    down = false;
    site.sent.length = 0;
    const stale = await client.actions.submitReport(input).catch((e: any) => e);
    assert.deepEqual([stale.code, bytesSent(site)], ["invalid_file_ref", 2 * MIB]);
    assert.deepEqual([await client.actions.submitReport(input), site.files.length], [{ ok: true }, 2]);
    // A file id, or a file uploaded for nothing in particular, is no reference.
    const plain = await client.files.decks.upload(new File(["x"], "x.txt"));
    for (const value of [1, { id: 1 }, plain, " ", { ref: "" }]) assert.equal((await client.actions.submitReport({ attachment: value }).catch((e: any) => e)).code, "invalid_file_ref");
    const named = await client.files.decks.upload(new File(["x"], "x.txt"), { for: "submitReport.attachment" });
    await client.actions.submitReport({ attachment: named });
    assert.equal(inputs.at(-1).attachment, named.ref);
  });
});

/** A renderer for one component: state, refs and external stores that keep their place, as in React. */
function renderer() {
  const slots: any[] = [];
  let at = 0;
  const slot = (make: () => unknown) => (at in slots ? slots[at++] : (slots[at] = make(), slots[at++]));
  const React = {
    useState: (first: any) => {
      const held = slot(() => ({ value: typeof first === "function" ? first() : first }));
      return [held.value, (next: any) => (held.value = typeof next === "function" ? next(held.value) : next)];
    },
    useRef: (current: unknown) => slot(() => ({ current })),
    useCallback: (fn: unknown) => slot(() => fn),
    useMemo: (make: () => unknown, deps: unknown[]) => {
      const held = slot(() => ({ value: make(), deps }));
      if (deps.some((dep, i) => !Object.is(dep, held.deps[i]))) Object.assign(held, { value: make(), deps });
      return held.value;
    },
    useEffect: (fn: () => void) => fn(),
    useLayoutEffect: (fn: () => void) => fn(),
    useSyncExternalStore: (subscribe: any, snapshot: () => unknown) => (slot(() => subscribe), snapshot()),
  };
  return { React, render: <T,>(component: () => T): T => ((at = 0), component()) };
}

test("the hooks show the uploads of a bucket and of an action's files", async () => {
  const generated = await import(pathToFileURL(join(dirname(fileURLToPath(import.meta.url)), "react.ts")).href);
  const packaged = await import(pathToFileURL(join(dirname(fileURLToPath(import.meta.url)), "../../packages/client/src/react.mjs")).href);
  for (const { createHooks } of [generated, packaged]) {
    const { site, client, fetch } = reportSite((_, calls) => (calls === 1 ? refusedWith(500, "down") : json(200, { ok: true })));
    const one = renderer();
    const hooks = createHooks(one.React);
    const clips = () => one.render(() => hooks.useUpload(client.files.decks));
    assert.deepEqual([clips().files, clips().pending], [[], false]);
    const started = clips().start([new File(["a"], "a.txt"), new File(["b"], "b.txt")]);
    assert.deepEqual([clips().files.map((f: any) => f.phase), clips().pending, clips().total], [["uploading", "uploading"], true, 2]);
    await started;
    assert.deepEqual([clips().files.map((f: any) => `${f.name} ${f.phase} ${f.file.id}`), clips().loaded], [["a.txt stored 1", "b.txt stored 2"], 2]);

    // The same bucket of a client made in render is the same list.
    const again = one.render(() => hooks.useUpload(mod.createClient({ url, fetch }).files.decks));
    assert.equal(again.files.length, 2);
    // Another input of the same bucket is another list: its files name that input.
    const named = one.render(() => hooks.useUpload(client.files.decks, { for: "submitReport.attachment" }));
    assert.deepEqual(named.files, []);
    assert.equal((await named.start(new File(["c"], "c.txt")))[0].ref, "3 for submitReport.attachment");

    const two = renderer();
    const actions = createHooks(two.React);
    const submit = () => two.render(() => actions.useMutation(client.actions.submitReport));
    // Both callbacks stay callable when the selected action starts taking a file.
    const first = two.render(() => actions.useMutation(async () => "plain"));
    submit();
    const input = { attachment: new File(["the report"], "r.txt") };
    await first.mutate(input).catch(() => {});
    assert.deepEqual([submit().uploads.files.map((f: any) => `${f.name} ${f.phase}`), submit().error.code, submit().pending], [["r.txt stored"], "down", false]);
    assert.deepEqual([await submit().mutate(input), submit().error, site.files.length], [{ ok: true }, undefined, 4]);
    first.reset();
    assert.deepEqual(submit().uploads.files, []);
    const other = reportSite(() => json(200, {}));
    const adapter = { uploads: client.files.decks.uploads };
    const next = { uploads: other.client.files.decks.uploads };
    one.render(() => hooks.useUpload(adapter));
    await one.render(() => hooks.useUpload(next)).start(new File(["x"], "next.txt"));
    assert.deepEqual(other.site.files.map((file) => file.filename), ["next.txt"]);
    assert.equal(one.render(() => hooks.useUpload(next)).files.length, 1);
  }
});

test("a scoped action and bucket use that client's uploads even when a different client is the default", async (t) => {
  const generated = await import("./react.ts");
  const packaged = await import("../../packages/client/src/react.mjs");
  const other = reportSite(() => json(200, {}));
  packaged.setClient(other.client);
  t.after(() => packaged.setClient(null));
  for (const hooks of [generated, packaged]) {
    const { client, site, inputs } = reportSite(() => json(200, { ok: true }));
    const component = renderer();
    const actions = hooks.createHooks(component.React, client);
    const submit = () => component.render(() => actions.useAction({ __sp: "action", name: "submitReport", kind: "mutation" }));
    await submit().run({ attachment: new File(["report"], "report.txt") });
    assert.deepEqual(inputs, [{ attachment: "1 for submitReport.attachment" }]);
    assert.deepEqual(submit().uploads.files.map((file: { name: string }) => file.name), ["report.txt"]);
    const bucket = renderer();
    const clips = hooks.createHooks(bucket.React, client).useUpload(hooks === packaged ? "decks" : client.files.decks);
    await clips.start(new File(["clip"], "clip.txt"));
    assert.deepEqual(site.files.map((file) => file.filename), ["report.txt", "clip.txt"]);
    assert.deepEqual(other.site.files, []);
  }
});

test("switching clients sends the next file to the selected site and transport", async () => {
  const generated = await import(pathToFileURL(join(dirname(fileURLToPath(import.meta.url)), "react.ts")).href);
  const packaged = await import(pathToFileURL(join(dirname(fileURLToPath(import.meta.url)), "../../packages/client/src/react.mjs")).href);
  const sdk = await import(pathToFileURL(join(dirname(fileURLToPath(import.meta.url)), "../../packages/client/src/index.mjs")).href);
  for (const kind of ["generated", "packaged", "bound"]) {
    const one = renderer();
    const hooks = (kind === "generated" ? generated : packaged).createHooks(one.React);
    const requests: string[][] = [];
    const transport = (label: string) => {
      const site = uploadSite();
      return (input: string, init: RequestInit) => {
        if (init.body instanceof FormData) {
          const file = init.body.get("file");
          assert.ok(file instanceof File);
          requests.push([label, input, file.name]);
        }
        return site.fetch(input, init);
      };
    };
    const first = transport("a");
    const second = transport("b");
    const show = (url: string, fetch: typeof first, api = "spacepress/v1") => {
      const options = { url, api, fetch };
      const client = kind === "generated"
        ? mod.createClient(options)
        : sdk.createClient({ app: "blog", collections: {}, globals: [], actions: [], buckets: ["decks"] }, options);
      if (kind === "bound") packaged.setClient(client);
      return one.render(() => hooks.useUpload(kind === "bound" ? "decks" : client.files.decks));
    };
    try {
      const a = "https://first.invalid/wp-json";
      const b = "https://second.invalid/wp-json";
      await show(a, first).start(new File(["1"], "first.txt"));
      assert.equal(show(a, first).files[0].name, "first.txt");
      assert.deepEqual(show(b, first).files, []);
      await show(b, first).start(new File(["2"], "second.txt"));
      assert.deepEqual(show(b, second).files, []);
      await show(b, second).start(new File(["3"], "third.txt"));
      assert.deepEqual(show(b, second, "custom/v1").files, []);
      await show(b, second, "custom/v1").start(new File(["4"], "fourth.txt"));
      assert.deepEqual(requests, [
        ["a", a + "/spacepress/v1/files/decks", "first.txt"],
        ["a", b + "/spacepress/v1/files/decks", "second.txt"],
        ["b", b + "/spacepress/v1/files/decks", "third.txt"],
        ["b", b + "/custom/v1/files/decks", "fourth.txt"],
      ]);
    } finally {
      if (kind === "bound") packaged.setClient(null);
    }
  }
});

test("after another sign-in the same File is uploaded again, as the new account", async () => {
  let guests = 0;
  const { site, client: _, ...rest } = reportSite((_, calls) => (calls === 1 ? refusedWith(500, "down") : json(200, { ok: true })));
  const client = mod.createClient({
    url,
    auth: {},
    fetch: async (input: string, init: RequestInit) => {
      if (String(input).endsWith("/auth/guest")) return json(200, { data: { accessToken: `za_${++guests}`, refreshToken: `zr_${guests}`, expiresIn: 900, user: { id: guests, name: "x", role: "guest" } } });
      if (!String(input).includes("/submit-report/run")) return site.fetch(input, init);
      return json(rest.inputs.push(JSON.parse(String(init.body)).input) === 1 ? 500 : 200, { ok: true });
    },
  });
  const attachment = new File(["mine"], "a.txt");
  await client.auth.guest();
  await client.actions.submitReport({ attachment }).catch(() => {});
  await client.auth.guest();
  await client.actions.submitReport({ attachment });
  assert.deepEqual([...site.uploads.values()].map((u) => u.owner), ["Bearer za_1", "Bearer za_2"]);
  assert.notEqual(rest.inputs[0].attachment, rest.inputs[1].attachment);
});

test("an answer that names no stored file is a lost answer, never a saved file", async () => {
  await online(async () => {
    for (const body of ["", "{}", '{"data":{}}', '{"data":null}']) {
      const portal = async () => new Response(body, { status: 200 });
      for (const size of [10, 2 * MIB]) {
        const loaded: number[] = [];
        const error = await mod.createClient({ url, fetch: portal }).files.decks.upload(new Blob([pattern(size)]), { onProgress: (p: { loaded: number }) => loaded.push(p.loaded) }).catch((e: unknown) => e);
        assert.deepEqual([error instanceof mod.SpacePressError, error.status, error.code], [true, 0, "network"], `${JSON.stringify(body)} for ${size} bytes`);
        assert.ok(loaded.every((n) => n < size), "never complete");
      }
    }
    // The same answer once, from something between the client and the site.
    let once = 1;
    const site = uploadSite({ fault: ({ path, method }, when) => (when === "out" && method === "POST" && path === "" && once-- > 0 ? new Response("{}") : undefined) });
    assert.deepEqual(await mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new Blob(["hello"])), { id: 1 });
    assert.equal(site.files.length, 1);
  });
});

test("an upload begun signed out stays the visitor's when another write makes them a guest", async () => {
  const issued = json(200, { data: { accessToken: "za_g", refreshToken: "zr_g", expiresIn: 900, user: { id: 9, name: "g", role: "guest" } } });
  const guests = (site: ReturnType<typeof uploadSite>, role = "guest", auth: Record<string, unknown> = { guests: true }) => mod.createClient({ url, auth, fetch: async (input: string, init: RequestInit) => {
    if (String(input).endsWith("/auth/guest")) return issued.clone();
    if (String(input).endsWith("/me")) return Response.json({ data: { id: 9, name: "g", role } });
    if (String(input).endsWith("/media/1")) return new Headers(init.headers).get("authorization") ? Response.json({ data: { id: 1 } }) : denied();
    return site.fetch(input, init);
  } });
  const open = uploadSite({ chunkBytes: MIB });
  const client = guests(open);
  let other: Promise<unknown> | undefined;
  assert.deepEqual(await client.files.decks.upload(new Blob([pattern(4 * MIB)]), { onProgress: (p: { loaded: number }) => { if (p.loaded === MIB) other = client.media.update(1, { alt: "x" }); } }), { id: 1 });
  await other;
  assert.equal(client.auth.session()?.accessToken, "za_g", "the other write did start a guest");
  assert.deepEqual([...open.uploads.values()].map((u) => u.owner), [null]);

  // Also in a later call, when the visitor is a guest from the start.
  const later = uploadSite({ chunkBytes: MIB });
  const uploadId = crypto.randomUUID();
  const stop = new AbortController();
  await assert.rejects(guests(later).files.decks.upload(new Blob([pattern(3 * MIB)]), { uploadId, signal: stop.signal, onProgress: (p: { loaded: number }) => p.loaded === MIB && stop.abort(new Error("left")) }));
  const back = guests(later);
  await back.auth.guest();
  assert.deepEqual(await back.files.decks.upload(new Blob([pattern(3 * MIB)]), { uploadId }), { id: 1 });
  assert.deepEqual([...later.uploads.values()].map((u) => u.owner), [null]);
  // Also without the option that starts guests by itself.
  const asked = uploadSite({ chunkBytes: MIB });
  const early = new AbortController();
  await assert.rejects(guests(asked, "guest", {}).files.decks.upload(new Blob([pattern(3 * MIB)]), { uploadId, signal: early.signal, onProgress: (p: { loaded: number }) => p.loaded === MIB && early.abort(new Error("left")) }));
  const explicit = guests(asked, "guest", {});
  await explicit.auth.guest();
  assert.deepEqual(await explicit.files.decks.upload(new Blob([pattern(3 * MIB)]), { uploadId }), { id: 1 });
  // Someone who signed in to an account of their own does not finish it.
  const member = uploadSite({ chunkBytes: MIB });
  const half = new AbortController();
  await assert.rejects(guests(member).files.decks.upload(new Blob([pattern(3 * MIB)]), { uploadId, signal: half.signal, onProgress: (p: { loaded: number }) => p.loaded === MIB && half.abort(new Error("left")) }));
  const signedInNow = guests(member, "author");
  await signedInNow.auth.guest();
  const refusal = await signedInNow.files.decks.upload(new Blob([pattern(3 * MIB)]), { uploadId }).catch((e: unknown) => e);
  assert.deepEqual([refusal.status, refusal.code, member.files.length], [409, "session_changed", 0]);

  // A bucket that takes nobody signed out: the upload is the guest's from its first byte.
  for (const size of [10, 3 * MIB]) {
    const members = uploadSite({ chunkBytes: MIB, members: true });
    assert.deepEqual(await guests(members).files.decks.upload(new Blob([pattern(size)])), { id: 1 });
    assert.deepEqual([...members.uploads.values()].map((u) => u.owner), ["Bearer za_g"]);
  }
});

test("a site too busy for another upload in parts gets the file as one request", async () => {
  const busy = () => json(429, { status: 429, code: "too_many_uploads", detail: "busy" });
  const site = uploadSite({ fault: ({ path, method }, when) => (when === "in" && path === "/tus" && method === "POST" ? busy() : undefined) });
  assert.deepEqual(await mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new Blob([pattern(2 * MIB)])), { id: 1 });
  assert.deepEqual(site.sent.map((s) => `${s.method} ${s.path}`), ["GET /tus", "POST /tus", "POST "]);
  // Where the whole file can't go through either, the site's own answer says why.
  for (const [answer, code] of [
    [() => new Response("too large", { status: 413 }), "too_many_uploads"],
    [() => json(413, { status: 413, code: "payload_too_large", detail: "larger than this server accepts" }), "too_many_uploads"],
    [dropped, "too_many_uploads"],
    [() => json(422, { status: 422, code: "invalid_input", detail: "wrong type" }), "invalid_input"],
  ] as const) {
    const small = uploadSite({ fault: ({ path, method }, when) => (when !== "in" || method !== "POST" ? undefined : path === "/tus" ? busy() : answer()) });
    const error = await mod.createClient({ url, fetch: small.fetch }).files.decks.upload(new Blob([pattern(2 * MIB)])).catch((e: unknown) => e);
    assert.equal(error.code, code);
  }
});

test("one request in place of parts, whose answer is lost, is asked about and not reported as refused", async () => {
  await online(async () => {
    const room = [json(429, { status: 429, code: "too_many_uploads", detail: "busy" })];
    // Lost after the site stored the file, or before the site had it.
    for (const lost of ["out", "in"]) {
      let drops = 1;
      const refusals = [...room];
      const site = uploadSite({ fault: ({ path, method }, when) => {
        if (when === "in" && path === "/tus" && method === "POST") return refusals.pop()?.clone();
        return when === lost && path === "" && drops-- > 0 ? dropped() : undefined;
      } });
      const bytes = pattern(2 * MIB);
      const seen: number[] = [];
      assert.deepEqual(await mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new Blob([bytes]), { onProgress: (p: { loaded: number }) => seen.push(p.loaded) }), { id: 1 });
      assert.deepEqual([site.files.length, site.files[0].bytes.equals(bytes), seen.at(-1)], [1, true, 2 * MIB], lost);
      assert.equal(site.sent.filter((s) => s.path === "").length, 1, "the whole file goes out once");
    }
  });
});

test("an odd part size ends, and scattered drops do not shrink the parts for good", async () => {
  await online(async () => {
    for (const chunkBytes of [0.5, Number.NaN, 0, -5, "8"]) {
      const site = uploadSite({ chunkBytes });
      await mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new Blob([pattern(MIB + 9)]));
      assert.deepEqual(site.sent.map((s) => s.path), ["/tus", ""], `${chunkBytes}`);
    }
    let n = 0;
    const site = uploadSite({ fault: ({ path }, when) => (when === "in" && path.startsWith("/tus/") && n++ % 2 === 0 ? dropped() : undefined) });
    const bytes = pattern(40 * MIB);
    await mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new Blob([bytes]));
    assert.ok(site.files[0].bytes.equals(bytes));
    assert.ok(site.sent.length < 50, `${site.sent.length} requests`);
  });
});

test("an upload stopped by its first progress report sends nothing", async () => {
  for (const size of [10, 2 * MIB]) {
    const site = uploadSite({ older: true });
    const stop = new AbortController();
    const reason = new Error("stopped");
    const upload = mod.createClient({ url, fetch: site.fetch }).files.decks.upload(new Blob([pattern(size)]), { signal: stop.signal, onProgress: () => stop.abort(reason) });
    assert.equal(await upload.catch((e: unknown) => e), reason);
    assert.deepEqual(site.files, []);
  }
});

test("an upload keeps the options it was called with while the client asks whose session it is", async () => {
  let name = "";
  await onStaticPage(() => Response.json(signedIn), async () => {
    const options = { filename: "as-called.txt" };
    const upload = mod.createClient().files.decks.upload(new Blob(["x"]), options);
    options.filename = "changed-later.txt";
    await upload;
  }, (_path, init) => {
    name = ((init.body as FormData).get("file") as File).name;
    return Response.json({ data: { id: 1 } });
  });
  assert.equal(name, "as-called.txt");
});

test("an upload sends nothing when it can't learn whose session it is", async () => {
  await onStaticPage(() => Promise.reject(new TypeError("offline")), async (sent) => {
    const error = await mod.createClient().files.decks.upload(new Blob(["x"])).catch((e: unknown) => e);
    assert.deepEqual([error.status, sent.map((s) => s.path)], [0, [SESSION]]);
  });
});

test("another SDK uploads with its own fetch", async () => {
  await online(async () => {
    let drops = 1;
    const site = uploadSite({ chunkBytes: MIB, fault: ({ path }, when) => (when === "out" && path.startsWith("/tus/") && drops-- > 0 ? dropped() : undefined) });
    const bytes = pattern(2 * MIB);
    const { sendFile, uploadRequests } = await import("./uploads.ts");
    const send = uploadRequests("https://site.test/?rest_route=/spacepress/v1/files/decks", site.fetch as typeof fetch);
    const asked: string[] = [];
    for (const route of ["https://site.test/?rest_route=/v1/files/decks&lang=fr", "https://site.test/?lang=fr&rest_route=/v1/files/decks#x", "https://site.test/wp-json/v1/files/decks?lang=fr", "/wp-json/v1/files/decks"]) {
      await uploadRequests(route, (async (address: string) => (asked.push(address), Response.json({ data: 1 }))) as typeof fetch)({ path: "/tus", method: "GET" });
    }
    assert.deepEqual(asked, ["https://site.test/?rest_route=/v1/files/decks/tus&lang=fr", "https://site.test/?lang=fr&rest_route=/v1/files/decks/tus#x", "https://site.test/wp-json/v1/files/decks/tus?lang=fr", "/wp-json/v1/files/decks/tus"]);
    assert.deepEqual(await sendFile(send, new Blob([bytes]), { filename: "a.bin" }), { id: 1 });
    assert.deepEqual([site.files.length, site.files[0].bytes.equals(bytes)], [1, true]);
  });
});

test("default base URL is WordPress's REST root on the page's origin", async () => {
  let requested = "";
  const first = mod.createClient({ fetch: async (input: RequestInfo | URL) => ((requested = String(input)), new Response('{"data":null}')) });
  await first.auth.me();
  assert.equal(requested, "/wp-json/spacepress/v1/me");
});

test("a 401 unauthenticated refreshes once at the issuer and retries once; a refused refresh forgets the session and surfaces the 401", async () => {
  const first = mod.createClient({ url, auth: { issuer: `${origin}/identity` } });
  reply = () => tokens(1, guest);
  await first.auth.guest();

  // za_1 has expired: the server takes only za_2, which the rotated refresh hands out.
  seen = [];
  reply = (s) => (s.path === "/identity/token" ? rotated(2) : s.headers.authorization === "Bearer za_2" ? ok({ rows: [{ id: 1 }] })() : problem(401, "unauthenticated"));
  assert.deepEqual(await first.posts.list(), [{ id: 1 }]);
  await first.posts.list();
  assert.deepEqual(lines(), [
    "GET /wp-json/wp-abilities/v1/abilities/blog/posts-list/run Bearer za_1",
    "POST /identity/token - grant_type=refresh_token&refresh_token=zr_1&client_id=",
    "GET /wp-json/wp-abilities/v1/abilities/blog/posts-list/run Bearer za_2",
    "GET /wp-json/wp-abilities/v1/abilities/blog/posts-list/run Bearer za_2",
  ]);
  assert.equal(first.auth.session()?.refreshToken, "zr_2");

  // The server now refuses every access token and rotates the refresh token only once. The first write
  // refreshes and retries once, then surfaces the 401; the next one finds the refresh token dead, gets the
  // request's own 401, and the session is gone.
  seen = [];
  let rotations = 0;
  reply = (s) => (s.path === "/identity/token" ? (rotations++ === 0 ? rotated(3) : refused("invalid_grant")) : problem(401, "unauthenticated"));
  for (const title of ["x", "y"]) {
    const err = await first.posts.create({ title }).catch((e: unknown) => e);
    assert.deepEqual([err instanceof mod.SpacePressError, err.status, err.code], [true, 401, "unauthenticated"]);
  }
  assert.deepEqual(lines(), [
    'POST /wp-json/wp-abilities/v1/abilities/blog/posts-create/run Bearer za_2 {"input":{"title":"x"}}',
    "POST /identity/token - grant_type=refresh_token&refresh_token=zr_2&client_id=",
    'POST /wp-json/wp-abilities/v1/abilities/blog/posts-create/run Bearer za_3 {"input":{"title":"x"}}',
    'POST /wp-json/wp-abilities/v1/abilities/blog/posts-create/run Bearer za_3 {"input":{"title":"y"}}',
    "POST /identity/token - grant_type=refresh_token&refresh_token=zr_3&client_id=",
  ]);
  assert.equal(first.auth.session(), null);
});

test("guests: the first unauthenticated write starts a guest session and retries; reads don't", async () => {
  reply = (s) => {
    if (s.path === "/wp-json/spacepress/v1/auth/guest") return tokens(1, guest);
    return s.headers.authorization ? ok({ id: 1 })() : problem(401, "unauthenticated");
  };
  const first = mod.createClient({ url, auth: { guests: true } });

  seen = [];
  assert.equal((await first.posts.list().catch((e: unknown) => e)).code, "unauthenticated");
  assert.deepEqual(await first.posts.create({ title: "Hi" }), { id: 1 });
  await first.posts.create({ title: "Again" });
  assert.deepEqual(lines(), [
    "GET /wp-json/wp-abilities/v1/abilities/blog/posts-list/run -",
    'POST /wp-json/wp-abilities/v1/abilities/blog/posts-create/run - {"input":{"title":"Hi"}}',
    "POST /wp-json/spacepress/v1/auth/guest - {}",
    'POST /wp-json/wp-abilities/v1/abilities/blog/posts-create/run Bearer za_1 {"input":{"title":"Hi"}}',
    'POST /wp-json/wp-abilities/v1/abilities/blog/posts-create/run Bearer za_1 {"input":{"title":"Again"}}',
  ]);

  // Without `guests`, the same write just fails.
  seen = [];
  assert.equal((await mod.createClient({ url }).posts.create({ title: "Hi" }).catch((e: unknown) => e)).code, "unauthenticated");
  assert.equal(seen.length, 1);
});

test("guests: two first writes in flight share one guest, even when one 401 lands after the guest exists", async () => {
  const { pending, fetch, until } = manualFetch();
  const first = mod.createClient({ url: "http://x/wp-json", fetch, auth: { guests: true } });

  const a = first.posts.create({ title: "a" });
  const b = first.posts.create({ title: "b" });
  await until(2);
  pending[0].release(denied());                       // a's 401 starts the guest
  await until(3);
  assert.equal(pending[2].url, "http://x/wp-json/spacepress/v1/auth/guest");
  pending[2].release(json(201, { data: { accessToken: "za_g", refreshToken: "zr_g", expiresIn: 300, user: { id: 9, name: "Guest", role: "guest" } } }));
  await until(4);                                      // a retries with the guest
  pending[1].release(denied());                        // b's 401 arrives after the guest exists
  await until(5);
  assert.equal(pending[4].url, "http://x/wp-json/wp-abilities/v1/abilities/blog/posts-create/run", "b retries with the existing guest instead of starting another");
  pending[3].release(json(200, { id: 1 }));
  pending[4].release(json(200, { id: 2 }));
  assert.deepEqual([await a, await b], [{ id: 1 }, { id: 2 }]);
  assert.equal(pending.filter((p) => p.url.endsWith("/auth/guest")).length, 1, "one guest");
  assert.deepEqual([pending[3], pending[4]].map((p) => (p.init.headers as Record<string, string>).authorization), ["Bearer za_g", "Bearer za_g"]);
});

test("a 401 or refresh that outlives a sign-in never acts as the new user", async () => {
  const { pending, fetch, until } = manualFetch();
  const first = mod.createClient({ url: "http://x/wp-json", fetch, auth: { issuer: "http://x/identity" } });
  const issued = (n: string) => issue(n, n.length);
  const auth = (i: number) => (pending[i].init.headers as Record<string, string>).authorization;

  // Guest sessions stand in for sign-ins: the same token shape, the same generation rules.
  const loginA = first.auth.guest();
  await until(1);
  pending[0].release(issued("a"));
  await loginA;
  const draft = first.posts.create({ title: "A's private draft" }); // sent as A
  await until(2);
  assert.equal(auth(1), "Bearer za_a");
  const loginB = first.auth.guest();                               // B signs in on the same client
  await until(3);
  pending[2].release(issued("b"));
  await loginB;
  pending[1].release(denied());                                   // A's 401 lands late
  // Settle the draft, or see what it sent instead (a retry or refresh would be a 4th request).
  let failed: any;
  void draft.then(() => (failed = "resolved"), (e: unknown) => (failed = e));
  for (let turn = 0; failed === undefined && pending.length === 3 && turn < 10_000; turn++) await Promise.resolve();
  assert.equal(pending.length, 3, `nothing was retried or refreshed as B (saw ${pending.slice(3).map((p) => `${p.url} ${auth(pending.indexOf(p))}`).join(", ")})`);
  assert.equal(failed?.code, "unauthenticated", "A's request fails as it was sent");

  // A refresh started as B, finishing after a sign-out, doesn't bring B back.
  const other = first.posts.create({ title: "x" });
  await until(4);
  pending[3].release(denied());
  await until(5);
  assert.equal(pending[4].url, "http://x/identity/token");
  const out = first.auth.signOut();
  await until(6);
  assert.equal(pending[5].url, "http://x/identity/revoke");
  pending[5].release(json(200, {}));
  await out;
  pending[4].release(new Response(rotated("b2").body, { status: 200, headers: { "content-type": "application/json" } }));
  await other.catch(() => undefined);
  assert.equal(first.auth.session(), null, "the late refresh was dropped");
});

test("two clients sharing sessionStorage: one's late 401, guest or sign-out never acts across the other's sign-in", async () => {
  const browser = stubBrowser();
  try {
    const { pending, fetch, until } = manualFetch();
    const opts = { url: "http://x/wp-json", fetch, auth: { storage: "session" as const, guests: true, issuer: "http://x/identity" } };
    const a = mod.createClient(opts);
    const b = mod.createClient(opts);
    const issued = (n: string) => issue(n, n.length);
    const settle = async (p: Promise<unknown>) => {
      let out: unknown = "pending";
      void p.then((v) => (out = v), (e) => (out = e));
      for (let turn = 0; out === "pending" && turn < 10_000; turn++) await Promise.resolve();
      return out;
    };

    // Alice signs in through A (guest sessions stand in for sign-ins); A sends a write as Alice;
    // Bob signs in through B (same storage).
    const alice = a.auth.guest();
    await until(1);
    pending[0].release(issued("alice"));
    await alice;
    const draft = a.posts.create({ title: "Alice's draft" });
    await until(2);
    const bob = b.auth.guest();
    await until(3);
    pending[2].release(issued("bob"));
    await bob;
    pending[1].release(denied());
    assert.equal(((await settle(draft)) as any).code, "unauthenticated");
    assert.equal(pending.length, 3, "Alice's write was neither refreshed nor retried as Bob");
    assert.equal(b.auth.session()?.accessToken, "za_bob");

    // An automatic guest that completes after Carol signed in doesn't replace her.
    const bobOut = b.auth.signOut();
    await until(4);
    pending[3].release(json(200, { data: true }));
    await bobOut;
    const write = a.posts.create({ title: "anon" });
    await until(5);
    pending[4].release(denied());                       // starts a guest
    await until(6);
    const carol = b.auth.guest();
    await until(7);
    pending[6].release(issued("carol"));
    await carol;
    pending[5].release(issued("guest"));                // the guest answer arrives late
    await settle(write);
    assert.equal(a.auth.session()?.accessToken, "za_carol", "Carol's sign-in stands");

    // A sign-out that started before Dave signed in doesn't clear Dave.
    const out = a.auth.signOut();                        // request 7
    await until(8);
    const dave = b.auth.guest(); // request 8
    await until(9);
    pending[8].release(issued("dave"));
    await dave;
    pending[7].release(json(200, { data: true }));
    await settle(out);
    assert.equal(b.auth.session()?.accessToken, "za_dave", "Dave stays signed in");

    // Both clients get a 401 for Dave at once: only one refresh token is ever presented.
    const n = pending.length;
    const fromA = a.posts.create({ title: "a" });
    const fromB = b.posts.create({ title: "b" });
    await until(n + 2);
    pending[n].release(denied());
    pending[n + 1].release(denied());
    await until(n + 3);
    assert.equal(pending[n + 2].url, "http://x/identity/token");
    pending[n + 2].release(new Response(rotated("dave2").body, { status: 200, headers: { "content-type": "application/json" } })); // one client rotates; the other picks it up
    await until(n + 5);
    const retries = pending.slice(n + 3, n + 5).map((p) => (p.init.headers as Record<string, string>).authorization);
    assert.deepEqual(retries, ["Bearer za_dave2", "Bearer za_dave2"], "both retried with the one rotated pair");
    assert.equal(pending.slice(n).filter((p) => p.url.endsWith("/identity/token")).length, 1, "exactly one refresh for the shared session");
    pending[n + 3].release(json(200, { id: 1 }));
    pending[n + 4].release(json(200, { id: 2 }));
    await Promise.all([fromA, fromB]);

    // A guest started while signed out doesn't come back after a later sign-in and sign-out.
    const daveOut = a.auth.signOut();
    await until(n + 6);
    pending[n + 5].release(json(200, { data: true }));
    await daveOut;
    const anon = a.posts.create({ title: "anon again" });
    await until(n + 7);
    pending[n + 6].release(denied());                    // starts a guest (pending)
    await until(n + 8);
    const erin = b.auth.guest();
    await until(n + 9);
    pending[n + 8].release(issued("erin"));
    await erin;
    const erinOut = b.auth.signOut();
    await until(n + 10);
    pending[n + 9].release(json(200, { data: true }));
    await erinOut;
    pending[n + 7].release(issued("late-guest"));        // the old guest answer arrives last
    await settle(anon);
    assert.equal(a.auth.session(), null, "signed out stays signed out");
  } finally {
    browser.restore();
  }
});

test("a refresh still in flight for an earlier sign-in never stands in for the current session's", async () => {
  const { pending, fetch, until } = manualFetch();
  const first = mod.createClient({ url: "http://x/wp-json", fetch, auth: { issuer: "http://x/identity" } });
  const oidc = (n: string) => new Response(rotated(n as unknown as number).body, { status: 200, headers: { "content-type": "application/json" } });

  const a = first.auth.guest();
  await until(1);
  pending[0].release(issued("a"));
  await a;
  const wa = first.posts.create({ title: "a" });             // 1
  await until(2);
  pending[1].release(denied());
  await until(3);                                           // 2: A's refresh, left pending
  const b = first.auth.guest();                              // 3
  await until(4);
  pending[3].release(issued("b"));
  await b;
  const wb = first.posts.create({ title: "b" });             // 4
  await until(5);
  pending[4].release(denied());
  await until(6);
  assert.equal(pending[5].url, "http://x/identity/token", "B refreshes its own session");
  assert.equal(new URLSearchParams(String(pending[5].init.body)).get("refresh_token"), "zr_b");
  pending[5].release(oidc("b2"));
  await until(7);
  assert.equal((pending[6].init.headers as Record<string, string>).authorization, "Bearer za_b2");
  pending[6].release(json(200, { id: 2 }));
  assert.deepEqual(await wb, { id: 2 });
  pending[2].release(oidc("a2"));                           // A's late refresh: dropped
  await wa.catch(() => undefined);
  assert.equal(first.auth.session()?.accessToken, "za_b2");
});

test("guest(), signOut(), guest(): the second call starts its own guest", async () => {
  const { pending, fetch } = manualFetch();
  const first = mod.createClient({ url: "http://x/wp-json", fetch });
  const g1 = first.auth.guest();
  await first.auth.signOut();
  const g2 = first.auth.guest();
  for (let turn = 0; pending.length < 2 && turn < 10_000; turn++) await Promise.resolve();
  assert.equal(pending.length, 2, "two guest requests");
  pending[0].release(issued("g1"));
  pending[1].release(issued("g2"));
  await g1.catch(() => undefined);
  assert.equal((await g2).name, "g2");
  assert.equal(first.auth.session()?.accessToken, "za_g2");
});

test("signing out while anonymous still ends pending sign-ins; an old anonymous write never borrows a newer guest", async () => {
  const { pending, fetch, until } = manualFetch();
  const first = mod.createClient({ url: "http://x/wp-json", fetch, auth: { guests: true, issuer: "http://x/identity" } });
  const settle = async (p: Promise<unknown>) => {
    let out: unknown = "pending";
    void p.then((v) => (out = v), (e) => (out = e));
    for (let turn = 0; out === "pending" && turn < 10_000; turn++) await Promise.resolve();
    return out;
  };

  // guest() in flight, then signOut() while still anonymous: it may not sign in later.
  const started = first.auth.guest();
  await until(1);
  await first.auth.signOut();
  pending[0].release(issued("late-guest"));
  await settle(started);
  assert.equal(first.auth.session(), null, "still signed out");

  // An anonymous write from before a sign-in/sign-out doesn't retry as the guest that came after.
  const old = first.posts.create({ title: "old" });          // request 1, anonymous
  await until(2);
  const fresh = first.auth.guest();                          // request 2: a guest from a later generation
  await until(3);
  pending[2].release(issued("guest-a"));
  await fresh;
  const out = first.auth.signOut();                          // request 3: revoke guest-a at the issuer
  await until(4);
  assert.equal(pending[3].url, "http://x/identity/revoke");
  pending[3].release(json(200, {}));
  await out;
  const newer = first.auth.guest();                          // request 4: yet another guest
  await until(5);
  pending[4].release(issued("guest-b"));
  await newer;
  pending[1].release(denied());                             // the old write's 401 lands now
  const failed: any = await settle(old);
  assert.equal(failed.code, "unauthenticated", "the old write fails as sent");
  assert.equal(pending.length, 5, "it was not retried as a later guest");
});

test("signIn redirects to <issuer>/authorize with PKCE S256, state and nonce kept in sessionStorage", async () => {
  const browser = stubBrowser();
  try {
    seen = [];
    reply = (s) => (s.path === "/wp-json/spacepress/v1/auth/config" ? ok({ issuer: `${origin}/identity`, guests: true })() : problem(404, "not_found"));
    const first = mod.createClient({ url: `${origin}/wp-json`, auth: { clientId: "app_blog", redirectUri: "https://blog.test/callback" } });
    void first.auth.signIn({ returnTo: "/drafts" });
    const to = new URL(await browser.navigated);

    // No issuer option: it comes from /auth/config.
    assert.deepEqual(lines(), ["GET /wp-json/spacepress/v1/auth/config -"]);
    assert.equal(`${to.origin}${to.pathname}`, `${origin}/identity/authorize`);
    const pkce = JSON.parse(browser.store.get("spacepress.auth.pkce") ?? "{}");
    assert.deepEqual(Object.fromEntries(to.searchParams), {
      response_type: "code",
      client_id: "app_blog",
      redirect_uri: "https://blog.test/callback",
      scope: "openid profile email",
      state: pkce.state,
      nonce: pkce.nonce,
      code_challenge: sha256url(pkce.verifier),
      code_challenge_method: "S256",
    });
    // 64 / 32 / 32 random bytes, base64url.
    assert.deepEqual(
      [pkce.verifier, pkce.state, pkce.nonce].map((v: string) => /^[A-Za-z0-9_-]+$/.test(v) && v.length),
      [86, 43, 43],
    );
    assert.equal(pkce.returnTo, "/drafts");

    const missing = await mod.createClient({ url, auth: { issuer: `${origin}/identity` } }).auth.signIn().catch((e: unknown) => e);
    assert.deepEqual([missing.status, missing.code], [400, "invalid_input"]);
  } finally {
    browser.restore();
  }
});

test("handleCallback reports invalid_state when the browser blocks storage", async () => {
  const browser = stubBrowser("?state=lost&code=unused");
  try {
    globalThis.sessionStorage.getItem = () => { throw new DOMException("Storage blocked", "SecurityError"); };
    const client = mod.createClient({ url: origin });
    await assert.rejects(client.auth.handleCallback(), (e: unknown) =>
      e instanceof mod.SpacePressError && e.status === 400 && e.code === "invalid_state");
  } finally {
    browser.restore();
  }
});

test("handleCallback refuses a foreign state, exchanges the code with the verifier, and signOut revokes then logs out", async () => {
  const issuer = `${origin}/identity`;
  const auth = { issuer, clientId: "app_blog", redirectUri: "https://blog.test/callback", storage: "session" };
  const base = `${origin}/wp-json`;
  const pkce = JSON.stringify({ verifier: "v".repeat(86), state: "s".repeat(43), nonce: "n".repeat(43), returnTo: "/drafts" });
  const member = { id: 3, name: "ann", role: "subscriber", member: { id: 3, email: "ann@x.test" } };
  reply = (s) => {
    if (s.path === "/identity/token") return { status: 200, body: JSON.stringify({ access_token: "at_1", refresh_token: "rt_1", expires_in: 3600, id_token: "h.p.s", token_type: "Bearer" }) };
    if (s.path === "/identity/revoke") return { status: 200, body: "{}" };
    return ok(member)();
  };

  const forged = stubBrowser("?code=c0de&state=other");
  try {
    forged.store.set("spacepress.auth.pkce", pkce);
    seen = [];
    const err = await mod.createClient({ url: base, auth }).auth.handleCallback().catch((e: unknown) => e);
    assert.deepEqual([err instanceof mod.SpacePressError, err.code], [true, "invalid_state"]);
    assert.deepEqual(seen, []);
  } finally {
    forged.restore();
  }

  const browser = stubBrowser(`?code=c0de&state=${"s".repeat(43)}`);
  try {
    browser.store.set("spacepress.auth.pkce", pkce);
    const first = mod.createClient({ url: base, auth });
    seen = [];
    assert.deepEqual(await first.auth.handleCallback(), member);
    assert.equal(await browser.navigated, "https://blog.test/drafts", "back to signIn's returnTo");
    assert.deepEqual([seen[0].path, seen[0].headers["content-type"], seen[0].headers.authorization], ["/identity/token", "application/x-www-form-urlencoded", undefined]);
    assert.deepEqual(form(seen[0]), {
      grant_type: "authorization_code",
      code: "c0de",
      redirect_uri: "https://blog.test/callback",
      client_id: "app_blog",
      code_verifier: "v".repeat(86),
    });
    assert.deepEqual([seen[1].path, seen[1].headers.authorization], ["/wp-json/spacepress/v1/me", "Bearer at_1"]);
    assert.equal(browser.store.has("spacepress.auth.pkce"), false);
    const kept = JSON.parse(browser.store.get(`spacepress.auth:${base}`) ?? "{}");
    assert.deepEqual({ ...kept, expiresAt: typeof kept.expiresAt, sid: typeof kept.sid }, { accessToken: "at_1", refreshToken: "rt_1", expiresAt: "number", clientId: "app_blog", idToken: "h.p.s", sid: "string" });

    seen = [];
    await first.auth.signOut({ returnTo: "https://blog.test/" });
    assert.deepEqual([seen.length, seen[0].path, form(seen[0])], [1, "/identity/revoke", { token: "rt_1", client_id: "app_blog" }]);
    // Signed out, the record keeps only the session generation (no tokens).
    assert.deepEqual(Object.keys(JSON.parse(browser.store.get(`spacepress.auth:${base}`) ?? "{}")), ["sid"]);
    const logout = new URL(browser.visits.at(-1) ?? "");
    assert.deepEqual(
      [`${logout.origin}${logout.pathname}`, Object.fromEntries(logout.searchParams)],
      [`${issuer}/logout`, { id_token_hint: "h.p.s", post_logout_redirect_uri: "https://blog.test/" }],
    );
  } finally {
    browser.restore();
  }
});

test("handleCallback returns only to its own origin, and only when tokens survive the page load", async () => {
  const issuer = `${origin}/identity`;
  const base = `${origin}/wp-json`;
  const member = { id: 3, name: "ann", role: "subscriber" };
  reply = (s) => (s.path === "/identity/token"
    ? { status: 200, body: JSON.stringify({ access_token: "at_1", refresh_token: "rt_1", expires_in: 3600, token_type: "Bearer" }) }
    : ok(member)());
  for (const [returnTo, storage, expected] of [
    ["/\\evil.test/", "session", []],             // resolves to another origin: refused
    ["/\tevil.test/", "session", ["https://blog.test/evil.test/"]], // tab stripped by URL parsing: same origin
    ["https://evil.test/x", "session", []],
    ["/drafts", "memory", []],                     // memory tokens wouldn't survive the load
  ] as const) {
    const browser = stubBrowser(`?code=c&state=${"s".repeat(43)}`);
    try {
      browser.store.set("spacepress.auth.pkce", JSON.stringify({ verifier: "v".repeat(86), state: "s".repeat(43), nonce: "n".repeat(43), returnTo }));
      await mod.createClient({ url: base, auth: { issuer, clientId: "app_blog", redirectUri: "https://blog.test/callback", storage } }).auth.handleCallback();
      assert.deepEqual(browser.visits, expected, `returnTo ${JSON.stringify(returnTo)} with ${storage} storage`);
    } finally {
      browser.restore();
    }
  }
});

test("guests refresh at <issuer>/token with the clientId they were issued, and upgrade hands off to the issuer", async () => {
  const browser = stubBrowser();
  try {
    const base = `${origin}/wp-json/spacepress/v1`;
    const first = mod.createClient({ url: base, auth: { issuer: `${origin}/identity`, clientId: "app_blog", redirectUri: "https://blog.test/callback" } });
    reply = (s) => {
      if (s.path === "/wp-json/spacepress/v1/auth/guest") return tokens(1, { id: 9, name: "Guest", role: "guest" }, { clientId: "app_spacepress_guest" });
      if (s.path === "/identity/token") return { status: 200, body: JSON.stringify({ access_token: "at_2", refresh_token: "rt_2", expires_in: 3600 }) };
      if (s.path === "/identity/handoff") return { status: 200, body: JSON.stringify({ handoff: "h1.secret" }) };
      return s.headers.authorization === "Bearer at_2" ? ok({ id: 1 })() : problem(401, "unauthenticated");
    };
    assert.equal((await first.auth.guest()).role, "guest");

    seen = [];
    await first.posts.create({ title: "Hi" });
    assert.deepEqual(
      seen.map((s) => [s.path, s.headers.authorization ?? "-"]),
      [["/wp-json/wp-abilities/v1/abilities/blog/posts-create/run", "Bearer za_1"], ["/identity/token", "-"], ["/wp-json/wp-abilities/v1/abilities/blog/posts-create/run", "Bearer at_2"]],
    );
    assert.deepEqual(form(seen[1]), { grant_type: "refresh_token", refresh_token: "zr_1", client_id: "app_spacepress_guest" });

    seen = [];
    void first.auth.upgrade();
    const to = new URL(await browser.navigated);
    assert.deepEqual([seen[0].path, seen[0].headers.authorization], ["/identity/handoff", "Bearer at_2"]);
    assert.deepEqual([to.pathname, to.searchParams.get("handoff"), to.searchParams.get("code_challenge_method")], ["/identity/authorize", "h1.secret", "S256"]);
  } finally {
    browser.restore();
  }
});

/** A transport the test drives: `push` delivers a notice, `set` reports live/down. */
function fakeTransport() {
  const t = {
    connects: 0,
    stops: 0,
    push: (_n: unknown) => {},
    set: (_s: "live" | "down") => {},
    connect(deliver: (n: unknown) => void, status: (s: "live" | "down") => void) {
      t.connects++;
      t.push = deliver;
      t.set = status;
      return () => void t.stops++;
    },
  };
  return t;
}
const tick = (ms = 20) => new Promise((r) => setTimeout(r, ms));
const notice = (collection: string, ids: number[] | null = [1]) => ({ id: "n", at: "2026-11-07T00:00:00.000Z", changes: [{ collection, ops: ["update"], ids }] });

/**
 * The subscription endpoint, in memory: each read's answer comes from `rows(query)`, and its token
 * is the JSON of that answer, so "not modified" is exactly "the same answer as last time".
 */
function liveServer(rows: (query: any) => unknown, poll = { minMs: 2000, maxMs: 30000 }) {
  const state = { requests: [] as any[][], fail: null as null | ReturnType<typeof problem>, errors: new Map<string, ReturnType<typeof problem>>() };
  reply = (s) => {
    if (s.path !== "/wp-json/spacepress/v1/_live") {
      // A kind's ability (`…/<kind>-list/run`): a list answers `{ rows }`, as the ability does.
      const ability = s.path.split("/").at(-2) ?? "";
      const kind = ability.replace(/-(list|get|create|update|delete)$/, "");
      const data = rows({ kind, op: "http", method: s.method });
      return ok(ability.endsWith("-list") ? { rows: data } : data)();
    }
    if (state.fail) return state.fail;
    const queries = JSON.parse(s.body.toString()).queries as any[];
    state.requests.push(queries);
    const results = queries.map((q) => {
      const refused = state.errors.get(q.kind);
      if (refused) return { error: JSON.parse(refused.body) };
      const data = rows(q);
      const token = JSON.stringify(data);
      return q.token === token ? { changed: false, token } : { changed: true, token, data };
    });
    return ok({ results, poll })();
  };
  return state;
}

test("keyset pages use the same ID boundary for one-shot reads and subscriptions", async () => {
  const page = { rows: [{ id: 8, author: { id: 4 } }], cursor: "8" };
  const lastPage = { rows: [{ id: 5, author: { id: 2 } }], cursor: null };
  const server = liveServer((q) => q.args.cursor === "8" ? lastPage : page);
  const first = mod.createClient({ url, realtime: { transport: fakeTransport(), pollMs: false, livePollMs: false } });
  const args = { limit: 1, cursor: "10", where: { status: "published" }, with: { author: true } };
  const read = first.posts.paginate({ ...args, keyset: "desc" });
  assert.notEqual(read.key, first.posts.paginate({ ...args, keyset: "asc" }).key);
  assert.notEqual(read.key, first.posts.paginate(args).key);
  assert.deepEqual(await read, page);
  const next = first.posts.paginate({ ...args, keyset: "desc", cursor: page.cursor });
  const subscription = Promise.withResolvers<unknown>();
  const stop = next.subscribe(subscription.resolve, subscription.reject);
  try {
    assert.deepEqual(await subscription.promise, lastPage);
    assert.deepEqual(server.requests, [
      [{ kind: "posts", op: "paginate", args: { ...args, keyset: "desc" } }],
      [{ kind: "posts", op: "paginate", args: { ...args, keyset: "desc", cursor: "8" } }],
    ]);
  } finally {
    stop();
  }
});

test("incompatible keyset options fail for both reads and subscriptions", async () => {
  const first = mod.createClient({ url });
  for (const [option, value] of Object.entries({ offset: 0, orderBy: "-id", deleted: "include", keyset: "up", limit: 0, cursor: 9 })) {
    const read = first.posts.paginate({ keyset: "desc", [option]: value });
    const error = await read.catch((e: unknown) => e);
    assert.deepEqual([error.status, error.code, error.pointer], [400, "invalid_query", "/" + option]);
    assert.throws(() => read.subscribe(() => {}), { name: "TypeError", message: error.detail });
  }
});

test("subscribe asks the subscription endpoint once, then sends back the token and hears only changes", async () => {
  seen = [];
  let title = "v1";
  const server = liveServer(() => [{ id: 1, title }]);
  const transport = fakeTransport();
  const first = mod.createClient({ url, realtime: { transport, pollMs: false, livePollMs: false } });
  const got: unknown[] = [];
  const query = { where: { title: { like: "%v%" } }, orderBy: "-id", status: "draft", with: { author: true } };
  const stop = first.posts.list(query).subscribe((rows: unknown) => got.push(rows));
  await tick();
  assert.equal(transport.connects, 1, "the first subscriber connects the transport");
  assert.deepEqual(got, [[{ id: 1, title: "v1" }]], "the first answer");
  assert.deepEqual([last().method, last().path], ["POST", "/wp-json/spacepress/v1/_live"]);
  assert.deepEqual(server.requests[0], [{
    kind: "posts", op: "list",
    args: { where: { AND: [{ title: { like: "%v%" } }, { status: "draft" }] }, orderBy: { id: "desc" }, with: { author: true } },
  }], "the read as the kind query API's call, without a token the first time");

  transport.set("live");
  await tick();
  assert.equal(server.requests.length, 2, "going live asks once to catch up");
  assert.equal(server.requests[1][0].token, JSON.stringify([{ id: 1, title: "v1" }]), "with the token of the last answer");
  assert.equal(got.length, 1, "not modified: the callback is not called");

  title = "v2";
  transport.push({ ...notice("posts"), changes: [{ collection: "posts", ops: ["update"], ids: [1], row: { title: "pushed" } }] });
  await tick();
  assert.deepEqual(got.at(-1), [{ id: 1, title: "v2" }], "the result is the server's answer, never the pushed payload");

  transport.push(notice("authors"));
  await tick();
  assert.equal(server.requests.length, 4, "a change to a kind loaded through `with` asks too");
  transport.push(notice("shoppingList"));
  await tick();
  assert.equal(server.requests.length, 4, "an unrelated kind does not");

  stop();
  assert.equal(transport.stops, 1, "the last subscriber disconnects");
  transport.push(notice("posts"));
  await tick();
  assert.equal(server.requests.length, 4, "nothing after it ends");
});

test("every subscription of a client travels in one request; the same read is asked for once", async () => {
  const server = liveServer((q) => (q.op === "count" ? 3 : q.op === "get" ? { id: q.id } : q.op === "paginate" ? { rows: [], cursor: null } : [q.kind]));
  const first = mod.createClient({ url, realtime: { transport: false, pollMs: false } });
  const got: Record<string, unknown[]> = { a: [], b: [], count: [], get: [], page: [] };
  const stops = [
    first.posts.list({ limit: 5 }).subscribe((d: unknown) => got.a.push(d)),
    first.posts.list({ limit: 5 }).subscribe((d: unknown) => got.b.push(d)),
    first.authors.count({ where: { name: "x" } }).subscribe((d: unknown) => got.count.push(d)),
    first.posts.get(7).subscribe((d: unknown) => got.get.push(d)),
    first.shoppingList.paginate({ limit: 2, cursor: "c1" }).subscribe((d: unknown) => got.page.push(d)),
  ];
  await tick();
  assert.equal(server.requests.length, 1, "one request for everything subscribed in the same turn");
  assert.deepEqual(server.requests[0], [
    { kind: "posts", op: "list", args: { limit: 5 } },
    { kind: "authors", op: "count", args: { where: { name: "x" } } },
    { kind: "posts", op: "get", id: 7, args: {} },
    { kind: "shoppingList", op: "paginate", args: { limit: 2, cursor: "c1" } },
  ]);
  assert.deepEqual(got, { a: [["posts"]], b: [["posts"]], count: [3], get: [{ id: 7 }], page: [{ rows: [], cursor: null }] });
  assert.equal(first.posts.list({ limit: 5 }).key, first.posts.list({ limit: 5 }).key, "the same call has the same key");
  assert.notEqual(first.posts.list({ limit: 5 }).key, first.posts.list({ limit: 6 }).key);

  // A later subscriber of a read already held gets what is held, at once.
  const late: unknown[] = [];
  stops.push(first.posts.list({ limit: 5 }).subscribe((d: unknown) => late.push(d)));
  await Promise.resolve();
  assert.deepEqual(late, [["posts"]]);
  for (const stop of stops) stop();

  // More than the endpoint's 20 per request goes out as several.
  const many = Array.from({ length: 25 }, (_, i) => first.posts.list({ limit: i + 1 }).subscribe(() => {}));
  server.requests.length = 0;
  await tick();
  assert.deepEqual(server.requests.map((r) => r.length), [20, 5]);
  for (const stop of many) stop();
});

test("awaiting a read is one plain request; nothing is sent until it is awaited or subscribed", async () => {
  seen = [];
  liveServer((q) => (q.op === "count" ? 4 : [{ id: 1 }]));
  const first = mod.createClient({ url, realtime: { transport: false, pollMs: false } });
  const read = first.posts.list({ limit: 1 });
  await tick();
  assert.equal(seen.length, 0, "creating a read sends nothing");
  assert.deepEqual(await read, [{ id: 1 }]);
  assert.deepEqual([last().method, last().path, last().query.get("input")], ["GET", "/wp-json/wp-abilities/v1/abilities/blog/posts-list/run", JSON.stringify({ limit: 1 })]);
  assert.deepEqual(await read, [{ id: 1 }]);
  assert.equal(seen.length, 1, "awaited twice, sent once");
  assert.equal(await first.posts.count({ where: { title: "x" } }), 4);
  assert.deepEqual(JSON.parse(last().body.toString()), { queries: [{ kind: "posts", op: "count", args: { where: { title: "x" } } }] }, "count has no route of its own: one answer from the subscription endpoint");
  assert.equal(await first.posts.list().then((rows: unknown[]) => rows.length).catch(() => -1).finally(() => {}), 1, "then, catch and finally chain");
});

test("a burst of notices is one more request; a refused read reports its problem and keeps going", async () => {
  let release: () => void = () => {};
  const gate = new Promise<void>((r) => (release = r));
  let calls = 0;
  const server = liveServer(() => []);
  const slowFetch: typeof fetch = async (input, init) => {
    calls++;
    if (calls === 2) await gate;
    return fetch(input, init);
  };
  const transport = fakeTransport();
  const first = mod.createClient({ url, fetch: slowFetch, realtime: { transport, pollMs: false, livePollMs: false } });
  const stop = first.posts.watch(undefined, () => {});
  await tick();
  transport.push(notice("posts"));
  transport.push(notice("posts"));
  await tick();
  assert.equal(calls, 2, "notices in the same turn are one request");
  transport.push(notice("posts"));
  transport.push(notice("posts"));
  transport.push(notice("posts"));
  await tick();
  release();
  await tick();
  assert.equal(calls, 3, "and a burst while that one is out is exactly one more");
  stop();

  // One read refused, one answered, in the same request.
  server.errors.set("posts", problem(403, "forbidden"));
  const client = mod.createClient({ url, realtime: { transport: false, pollMs: false } });
  const errors: string[] = [];
  const rows: unknown[] = [];
  const stops = [
    client.posts.watch(undefined, () => rows.push("posts"), (e: { code: string; status: number }) => errors.push(`${e.status} ${e.code}`)),
    client.authors.list().subscribe((d: unknown) => rows.push(d)),
  ];
  await tick();
  assert.deepEqual([errors, rows], [["403 forbidden"], [[]]], "the refusal is that read's alone");
  await client.actions.approveComment({ id: 1 });
  await tick();
  assert.deepEqual(errors, ["403 forbidden"], "a read that stays refused reports it once, not on every answer");
  // The whole request failing reaches every subscriber's onError; the subscriptions stay.
  server.errors.clear();
  server.fail = problem(503, "unavailable");
  await client.actions.approveComment({ id: 1 }); // asks for every read again
  await tick();
  assert.deepEqual(errors, ["403 forbidden", "503 unavailable"]);
  for (const s of stops) s();

  // A `get` whose row is missing or unreadable is the API's 404, as when awaited.
  server.fail = null;
  liveServer(() => null);
  const missing: string[] = [];
  const stop3 = client.posts.get(404).subscribe(() => missing.push("data"), (e: { status: number; code: string }) => missing.push(`${e.status} ${e.code}`));
  await tick();
  assert.deepEqual(missing, ["404 not_found"]);
  stop3();
});

test("without a transport the poll gap grows while nothing changes, restarts on a change, and is jittered", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"] });
  let random = 0.5; // no jitter: 0.8 + 0.5 × 0.4 = 1
  t.mock.method(Math, "random", () => random);
  let value = 1;
  const asked: number[] = [];
  let now = 0;
  const first = mod.createClient({
    url,
    fetch: async (_input: unknown, init: { body: string }) => {
      asked.push(now);
      const q = JSON.parse(init.body).queries[0];
      const token = String(value);
      return new Response(JSON.stringify({ data: { results: [q.token === token ? { changed: false, token } : { changed: true, token, data: value }], poll: { minMs: 2000, maxMs: 30000 } } }), { status: 200 });
    },
    realtime: { transport: false },
  });
  const settle = async () => {
    for (let i = 0; i < 5; i++) await new Promise((resolve) => setImmediate(resolve));
  };
  const advance = async (ms: number) => {
    now += ms;
    t.mock.timers.tick(ms);
    await settle();
  };
  const stop = first.posts.count().subscribe(() => {});
  await settle();
  assert.deepEqual(asked, [0], "the first answer, at once");
  // The first answer was a change, so the gap starts at the server's minimum and grows by half.
  const gaps: number[] = [];
  for (let i = 0; i < 9; i++) {
    const before = asked.length;
    let waited = 0;
    while (asked.length === before && waited < 60_000) {
      await advance(250);
      waited += 250;
    }
    gaps.push(waited);
  }
  assert.deepEqual(gaps, [2000, 3000, 4500, 6750, 10250, 15250, 23000, 30000, 30000], "2 s, then half as long again each time, up to 30 s");

  value = 2; // someone wrote
  await advance(30_000);
  const at = asked.length;
  await advance(1999);
  assert.equal(asked.length, at, "after a change the gap is the minimum again");
  await advance(1);
  assert.equal(asked.length, at + 1);

  // Jitter: the same gap, 20% either way.
  random = 0; // × 0.8
  await advance(3000); // this poll schedules the next with the new factor
  const base = asked.length;
  await advance(3599);
  assert.equal(asked.length, base, "4.5 s × 0.8 = 3.6 s, not sooner");
  await advance(1);
  assert.equal(asked.length, base + 1);
  stop();
  await advance(120_000);
  assert.equal(asked.length, base + 1, "nothing after the last subscriber ends");
});

test("pollMs sets the gap: a number is a fixed interval, { min, max } the bounds, false turns polling off; errors back off", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"] });
  t.mock.method(Math, "random", () => 0.5);
  const settle = async () => {
    for (let i = 0; i < 5; i++) await new Promise((resolve) => setImmediate(resolve));
  };
  let fail = false;
  const counting = (asked: number[]) => async (_input: unknown, init: { body: string }) => {
    asked.push(1);
    if (fail) return new Response(JSON.stringify({ type: "about:blank", title: "x", status: 503, code: "unavailable", detail: "x" }), { status: 503 });
    const q = JSON.parse(init.body).queries[0];
    return new Response(JSON.stringify({ data: { results: [q.token ? { changed: false, token: "t" } : { changed: true, token: "t", data: 1 }], poll: { minMs: 2000, maxMs: 30000 } } }), { status: 200 });
  };
  const run = async (pollMs: unknown, ticks: number[]) => {
    const asked: number[] = [];
    const first = mod.createClient({ url, fetch: counting(asked), realtime: { transport: false, pollMs } });
    const stop = first.posts.count().subscribe(() => {}, () => {});
    await settle();
    const counts = [];
    for (const ms of ticks) {
      t.mock.timers.tick(ms);
      await settle();
      counts.push(asked.length);
    }
    stop();
    return counts;
  };
  assert.deepEqual(await run(1000, [999, 1, 1000, 1000]), [1, 2, 3, 4], "a number: every second, however quiet it is");
  assert.deepEqual(await run({ min: 500, max: 600 }, [499, 1, 599, 1, 600]), [1, 2, 2, 3, 4], "bounds: 500 ms, then capped at 600 ms");
  assert.deepEqual(await run(false, [600_000]), [1], "false: the first answer only");
  fail = true;
  assert.deepEqual(await run(undefined, [3999, 1, 7999, 1]), [1, 2, 2, 3], "a failing server is asked half as often each time: 4 s, 8 s");
  fail = false;
});

test("a hidden tab does not poll, and asks once when it is shown again", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"] });
  t.mock.method(Math, "random", () => 0.5);
  const settle = async () => {
    for (let i = 0; i < 5; i++) await new Promise((resolve) => setImmediate(resolve));
  };
  const listeners = new Set<() => void>();
  const page = { visibilityState: "visible", addEventListener: (_: string, fn: () => void) => void listeners.add(fn), removeEventListener: (_: string, fn: () => void) => void listeners.delete(fn) };
  const saved = Object.getOwnPropertyDescriptor(globalThis, "document");
  Object.defineProperty(globalThis, "document", { configurable: true, value: page });
  try {
    let asked = 0;
    const transport = fakeTransport();
    const first = mod.createClient({
      url,
      fetch: async () => (asked++, new Response(JSON.stringify({ data: { results: [{ changed: false, token: "t" }], poll: { minMs: 2000, maxMs: 30000 } } }), { status: 200 })),
      realtime: { transport },
    });
    const stop = first.posts.list().subscribe(() => {});
    await settle();
    assert.equal(asked, 1);
    page.visibilityState = "hidden";
    for (const fn of [...listeners]) fn();
    t.mock.timers.tick(600_000);
    await settle();
    assert.equal(asked, 1, "ten minutes hidden: nothing asked");
    transport.set("live");
    await settle();
    transport.push(notice("posts"));
    await settle();
    assert.equal(asked, 1, "a reconnect and a notice to a hidden tab wait");
    page.visibilityState = "visible";
    for (const fn of [...listeners]) fn();
    await settle();
    assert.equal(asked, 2, "shown again: asked once, for everything that waited");
    stop();
    assert.equal(listeners.size, 0, "the last subscriber removes the listener");
  } finally {
    if (saved) Object.defineProperty(globalThis, "document", saved);
    else delete (globalThis as Record<string, unknown>).document;
  }
});

test("a write through the client asks for the reads of that kind at once", async () => {
  const rows: Record<string, string[]> = { posts: ["a"], authors: ["x"] };
  const server = liveServer((q) => (q.op === "http" ? (q.method === "POST" ? { id: 9 } : rows[q.kind]) : rows[q.kind]));
  const first = mod.createClient({ url, realtime: { transport: false, pollMs: false } });
  const posts: unknown[] = [];
  const stops = [first.posts.list().subscribe((d: unknown) => posts.push(d)), first.authors.list().subscribe(() => {})];
  await tick();
  server.requests.length = 0;
  rows.posts = ["a", "b"];
  await first.posts.create({ title: "b" });
  await tick();
  assert.deepEqual(server.requests.map((r) => r.map((q) => q.kind)), [["posts"]], "only the reads of the written kind");
  assert.deepEqual(posts.at(-1), ["a", "b"]);
  server.requests.length = 0;
  await first.actions.approveComment({ id: 1 });
  await tick();
  assert.deepEqual(server.requests.map((r) => r.map((q) => q.kind)), [["posts", "authors"]], "an action may write anything: every read is asked for");
  for (const stop of stops) stop();
});

test("optimistic updates show at once, roll back on failure, and give way to the server's answer", async () => {
  let rows = [{ id: 1, title: "one" }];
  const server = liveServer(() => rows);
  const first = mod.createClient({ url, realtime: { transport: false, pollMs: false } });
  const got: { id: number; title: string }[][] = [];
  const read = first.posts.list();
  const stop = read.subscribe((d: { id: number; title: string }[]) => got.push(d));
  await tick();
  assert.deepEqual(got, [[{ id: 1, title: "one" }]]);

  // A write that fails: shown at once, then taken back, with no request.
  const failed = read.optimistic((current: { id: number; title: string }[]) => [...current, { id: -1, title: "pending" }]);
  assert.deepEqual(got.at(-1)?.map((r) => r.title), ["one", "pending"], "shown before any answer");
  const before = server.requests.length;
  failed.rollback();
  assert.deepEqual(got.at(-1)?.map((r) => r.title), ["one"], "rolled back to the server's data");
  assert.equal(server.requests.length, before);
  failed.rollback();
  assert.equal(got.length, 3, "rolling back twice does nothing more");

  // A write that succeeds: the update stays until the server's next answer replaces it.
  const done = read.optimistic((current: { id: number; title: string }[]) => [...current, { id: -2, title: "two (pending)" }]);
  rows = [...rows, { id: 2, title: "two" }];
  done.settle();
  await tick();
  assert.deepEqual(got.at(-1), [{ id: 1, title: "one" }, { id: 2, title: "two" }], "the server's answer, with the pending row gone");
  assert.ok(!got.some((g, i) => i > 3 && g.length === 1), "never a frame without the new row in between");

  // Two at once apply in order, over whatever the server answers meanwhile.
  const a = read.optimistic((current: { id: number; title: string }[]) => current.map((r) => (r.id === 1 ? { ...r, title: "ONE" } : r)));
  const b = read.optimistic((current: { id: number; title: string }[]) => current.filter((r) => r.id !== 2));
  assert.deepEqual(got.at(-1), [{ id: 1, title: "ONE" }]);
  a.rollback();
  assert.deepEqual(got.at(-1), [{ id: 1, title: "one" }], "the other update still applies");
  b.rollback();
  assert.deepEqual(got.at(-1), [{ id: 1, title: "one" }, { id: 2, title: "two" }]);

  // A write through the client: its own refresh is the answer that replaces the update. The row
  // is never shown twice, and settling costs no request of its own.
  rows = [{ id: 1, title: "one" }];
  const client = mod.createClient({ url, realtime: { transport: false, pollMs: false } });
  const frames: string[][] = [];
  const mine = client.posts.list();
  const stop2 = mine.subscribe((d: { title: string }[]) => frames.push(d.map((r) => r.title)));
  await tick();
  const saving = mine.optimistic((current: { id: number; title: string }[]) => [...current, { id: -3, title: "three (saving)" }]);
  server.requests.length = 0;
  rows = [...rows, { id: 3, title: "three" }];
  await client.posts.create({ title: "three" });
  saving.settle();
  await tick();
  assert.deepEqual(frames, [["one"], ["one", "three (saving)"], ["one", "three"]], "saving, then saved: no frame with both or neither");
  assert.equal(server.requests.length, 1, "one request: the write's own refresh");
  // Settled late, after that refresh was already shown: dropped at once, with no request.
  const late = mine.optimistic((current: { id: number; title: string }[]) => [...current, { id: -4, title: "four (saving)" }]);
  rows = [...rows, { id: 4, title: "four" }];
  await client.posts.create({ title: "four" });
  await tick();
  assert.deepEqual(frames.at(-1), ["one", "three", "four", "four (saving)"], "not settled yet: the update is still applied");
  late.settle();
  assert.deepEqual(frames.at(-1), ["one", "three", "four"]);
  assert.equal(server.requests.length, 2);
  stop2();

  // On a read nobody is subscribed to there is nothing to show: it does nothing.
  const none = first.authors.list().optimistic(() => []);
  none.settle();
  none.rollback();
  stop();
});

test("a server-rendered answer seeds a subscription: its data at once, its token on the first request", async () => {
  const server = liveServer(() => ["fresh"]);
  const first = mod.createClient({ url, realtime: { transport: false, pollMs: false } });
  const got: unknown[] = [];
  const stop = first.posts.list().subscribe((d: unknown) => got.push(d), undefined, { token: JSON.stringify(["fresh"]), data: ["fresh"] });
  await tick();
  assert.deepEqual(got, [["fresh"]], "delivered once, from the seed");
  assert.equal(server.requests[0][0].token, JSON.stringify(["fresh"]), "and the first request is not modified");
  stop();
});

test("other requests don't restart the interval poll, so every subscription is still asked", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"] });
  t.mock.method(Math, "random", () => 0.5);
  const settle = async () => {
    for (let i = 0; i < 5; i++) await new Promise((resolve) => setImmediate(resolve));
  };
  const asked: string[][] = [];
  const first = mod.createClient({
    url,
    fetch: async (_input: unknown, init: { body: string }) => {
      const queries = JSON.parse(init.body).queries;
      asked.push(queries.map((q: { kind: string }) => q.kind));
      return new Response(JSON.stringify({ data: { results: queries.map(() => ({ changed: false, token: "t" })), poll: { minMs: 2000, maxMs: 30000 } } }), { status: 200 });
    },
    realtime: { transport: false, pollMs: 1000 },
  });
  const stop = first.posts.list().subscribe(() => {});
  await settle();
  // Another component subscribes and unsubscribes every 400 ms: each one asks at once, for itself.
  for (let i = 0; i < 6; i++) {
    const other = first.authors.list({ limit: i + 1 }).subscribe(() => {});
    await settle();
    other();
    t.mock.timers.tick(400);
    await settle();
  }
  assert.ok(asked.filter((kinds) => kinds.includes("posts")).length >= 3, `posts asked on the interval: ${JSON.stringify(asked)}`);
  stop();
});

test("other requests whose answers change still don't push back the poll that asks for every read", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"] });
  t.mock.method(Math, "random", () => 0.5);
  const settle = async () => {
    for (let i = 0; i < 5; i++) await new Promise((resolve) => setImmediate(resolve));
  };
  const asked: string[][] = [];
  let n = 0;
  const first = mod.createClient({
    url,
    // Every answer changes, as a new subscriber's first answer always does.
    fetch: async (_input: unknown, init: { body: string }) => {
      const queries = JSON.parse(init.body).queries;
      asked.push(queries.map((q: { kind: string }) => q.kind));
      return new Response(JSON.stringify({ data: { results: queries.map(() => ({ changed: true, token: `t${++n}`, data: [n] })), poll: { minMs: 300, maxMs: 300 } } }), { status: 200 });
    },
    realtime: { transport: false },
  });
  const stop = first.posts.list().subscribe(() => {});
  await settle();
  for (let i = 0; i < 20; i++) {
    const other = first.authors.list({ limit: i + 1 }).subscribe(() => {});
    await settle();
    other();
    t.mock.timers.tick(150);
    await settle();
  }
  assert.ok(asked.filter((kinds) => kinds.includes("posts")).length >= 8, `posts asked on the interval while others change: ${asked.filter((k) => k.includes("posts")).length}`);
  stop();
});

test("while live, steady notices for one kind don't stop the safety poll from asking the others", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"] });
  t.mock.method(Math, "random", () => 0.5);
  const settle = async () => {
    for (let i = 0; i < 5; i++) await new Promise((resolve) => setImmediate(resolve));
  };
  const asked: string[][] = [];
  let n = 0;
  const transport = fakeTransport();
  const first = mod.createClient({
    url,
    fetch: async (_input: unknown, init: { body: string }) => {
      const queries = JSON.parse(init.body).queries;
      asked.push(queries.map((q: { kind: string }) => q.kind));
      return new Response(JSON.stringify({ data: { results: queries.map(() => ({ changed: true, token: `t${++n}`, data: [n] })), poll: { minMs: 2000, maxMs: 30000 } } }), { status: 200 });
    },
    realtime: { transport, livePollMs: 400 },
  });
  const stops = [first.posts.list().subscribe(() => {}), first.authors.list().subscribe(() => {})];
  await settle();
  transport.set("live");
  await settle();
  asked.length = 0;
  for (let i = 0; i < 15; i++) {
    transport.push(notice("authors"));
    await settle();
    t.mock.timers.tick(200);
    await settle();
  }
  assert.ok(asked.some((kinds) => kinds.includes("posts")), `the safety poll reached posts: ${JSON.stringify(asked.slice(0, 6))}`);
  for (const s of stops) s();
});

/** What the client passes to `reportError` while the test runs. */
function captureReports(t: { after(fn: () => void): void }): unknown[] {
  const reported: unknown[] = [];
  const saved = Object.getOwnPropertyDescriptor(globalThis, "reportError");
  Object.defineProperty(globalThis, "reportError", { configurable: true, value: (e: unknown) => reported.push(e) });
  t.after(() => {
    if (saved) Object.defineProperty(globalThis, "reportError", saved);
    else delete (globalThis as Record<string, unknown>).reportError;
  });
  return reported;
}

test("an error handler that throws neither fails the batch nor stops the batches after it", async (t) => {
  const reported = captureReports(t);
  let call = 0;
  const first = mod.createClient({
    url,
    // 21 reads: two batches. The first fails; its subscriber's onError throws.
    fetch: async (_input: unknown, init: { body: string }) => {
      const queries = JSON.parse(init.body).queries;
      if (++call === 1) return new Response(JSON.stringify({ type: "about:blank", title: "x", status: 503, code: "unavailable", detail: "x" }), { status: 503 });
      return new Response(JSON.stringify({ data: { results: queries.map(() => ({ changed: true, token: "t", data: ["ok"] })), poll: { minMs: 2000, maxMs: 30000 } } }), { status: 200 });
    },
    realtime: { transport: false, pollMs: false },
  });
  const got: unknown[] = [];
  const stops = Array.from({ length: 20 }, (_, i) =>
    first.posts.list({ limit: i + 1 }).subscribe(() => {}, () => {
      throw new Error("onError failed");
    }),
  );
  stops.push(first.authors.list().subscribe((d: unknown) => got.push(d)));
  await tick();
  await tick();
  assert.equal(call, 2, "the second batch was still sent");
  assert.deepEqual(got, [["ok"]], "and its subscriber got its answer");
  assert.ok(reported.some((e) => e instanceof Error && e.message === "onError failed"), "the throwing handler was reported");
  for (const s of stops) s();
});

test("an answer to a request sent before a sign-out is dropped", async () => {
  let release: () => void = () => {};
  let hold: Promise<void> | null = null;
  let answer = "old visitor row";
  const server = liveServer(() => [answer]);
  // The server answers when the request arrives; only the answer's delivery is held.
  const slow: typeof fetch = async (input, init) => {
    const held = String(input).endsWith("/_live") ? hold : null;
    if (held) hold = null;
    const response = await fetch(input, init);
    if (held) await held;
    return response;
  };
  const first = mod.createClient({ url, fetch: slow, realtime: { transport: false, pollMs: false } });
  const got: unknown[] = [];
  const stop = first.posts.list().subscribe((d: unknown) => got.push(d));
  await tick();
  got.length = 0;
  // A refresh goes out as the signed-in visitor and is held; the visitor signs out meanwhile.
  answer = "old visitor row, after the write";
  hold = new Promise<void>((r) => (release = r));
  await first.actions.approveComment({ id: 1 });
  for (let i = 0; i < 100 && server.requests.length < 2; i++) await tick(); // the server has answered as the old visitor
  await first.auth.signOut();
  answer = "new visitor row";
  release();
  await tick();
  await tick();
  assert.deepEqual(got, [["new visitor row"]], `only the new visitor's answer is shown: ${JSON.stringify(got)}`);
  stop();
});

test("a sign-out by another client on the same session storage refreshes this client's subscriptions", async (t) => {
  const browser = stubBrowser();
  t.after(() => browser.restore());
  const server = liveServer(() => ["row"]);
  const a = mod.createClient({ url, auth: { storage: "session" }, realtime: { transport: false, pollMs: false } });
  const b = mod.createClient({ url, auth: { storage: "session" }, realtime: { transport: false, pollMs: false } });
  const stop = a.posts.list().subscribe(() => {});
  await tick();
  await tick();
  const token = server.requests[0][0].token;
  assert.equal(token, undefined, "the first request had no token");
  await a.actions.approveComment({ id: 1 }); // a second request, now with a token
  await tick();
  assert.equal(typeof server.requests.at(-1)![0].token, "string");
  await b.auth.signOut(); // the other client: a new session id in the shared storage
  await a.actions.approveComment({ id: 1 });
  await tick();
  assert.equal(server.requests.at(-1)![0].token, undefined, "this client asks again without the old visitor's token");
  stop();
});

test("a relation filter asking for rows with none of the related rows depends on that kind", async () => {
  const server = liveServer(() => []);
  const transport = fakeTransport();
  const first = mod.createClient({ url, realtime: { transport, pollMs: false, livePollMs: false } });
  const stop = first.authors.list({ where: { posts: [] } }).subscribe(() => {});
  await tick();
  transport.set("live");
  await tick();
  server.requests.length = 0;
  transport.push(notice("posts"));
  await tick();
  assert.deepEqual(server.requests.map((r) => r.map((q) => q.kind)), [["authors"]]);
  stop();
});

test("batches are sized in UTF-8 bytes, as the server counts its body", async () => {
  const server = liveServer(() => []);
  const first = mod.createClient({ url, realtime: { transport: false, pollMs: false } });
  // 1,500 characters of CJK text: 4,500 bytes each in UTF-8, 1,500 in UTF-16.
  const wide = "漢".repeat(1500);
  const stops = Array.from({ length: 10 }, (_, i) => first.posts.list({ where: { title: `${wide}${i}` } }).subscribe(() => {}));
  await tick();
  for (const r of server.requests) assert.ok(new TextEncoder().encode(JSON.stringify({ queries: r })).length <= 32_768, `a request of ${new TextEncoder().encode(JSON.stringify({ queries: r })).length} bytes`);
  for (const s of stops) s();
});

test("a subscriber that throws doesn't fail the request for the others", async (t) => {
  let rows = ["p1"];
  liveServer((q) => (q.kind === "posts" ? rows : ["a"]));
  const reported = captureReports(t);
  const first = mod.createClient({ url, realtime: { transport: false, pollMs: false } });
  const got: unknown[] = [];
  const errors: string[] = [];
  const stops = [
    first.authors.list().subscribe(() => {
      throw new Error("render failed");
    }),
    first.posts.list().subscribe((d: unknown) => got.push(d), (e: { code: string }) => errors.push(e.code)),
  ];
  await tick();
  rows = ["p1", "p2"];
  await first.actions.approveComment({ id: 1 }); // asks for every read again
  await tick();
  assert.deepEqual(got.at(-1), ["p1", "p2"], "the other read's answer is applied");
  assert.deepEqual(errors, [], "and it is not told the request failed");
  assert.ok(reported.some((e) => e instanceof Error && e.message === "render failed"), "the subscriber's own error is reported as uncaught");
  for (const s of stops) s();
});

test("an optimistic update is taken off when the write's refresh answers pending, then not modified", async () => {
  // The reviewed case, request by request: the poll that shows the saved row was answered before
  // the update was settled; the write's own refresh answers pending; the retry is "not modified".
  // Settling must drop the update on that pending answer, with nothing new to deliver after it.
  const token = (rows: string[]) => JSON.stringify(rows);
  const answers: unknown[] = [
    { changed: true, token: token(["one"]), data: ["one"] }, // the first answer
    { changed: true, token: token(["one", "two"]), data: ["one", "two"] }, // a poll: already saved
    { pending: true }, // the write's refresh
    { changed: false, token: token(["one", "two"]) }, // the retry
  ];
  const first = mod.createClient({
    url,
    fetch: async (input: unknown) => {
      if (!String(input).endsWith("/_live")) return new Response('{"data":{"id":2}}', { status: 201 });
      const result = answers.shift() ?? { changed: false, token: token(["one", "two"]) };
      return new Response(JSON.stringify({ data: { results: [result], poll: { minMs: 2000, maxMs: 30000 } } }), { status: 200 });
    },
    realtime: { transport: false, pollMs: false },
  });
  const frames: string[][] = [];
  const read = first.posts.list();
  const stop = read.subscribe((d: string[]) => frames.push(d));
  await tick();
  const saving = read.optimistic((current: string[]) => [...current, "two (saving)"]);
  await first.actions.approveComment({ id: 1 }); // asks again: the poll that shows the saved row
  await tick();
  assert.deepEqual(frames.at(-1), ["one", "two", "two (saving)"], "not settled yet: the update still applies");
  await first.posts.create({ title: "two" }); // its refresh answers pending, then not modified
  saving.settle();
  await tick();
  await tick();
  assert.equal(answers.length, 0, "every scripted answer was used");
  assert.deepEqual(frames.at(-1), ["one", "two"], `the update is gone: ${JSON.stringify(frames)}`);
  stop();
});

test("settle() waits for an answer to this read, not to another read's request", async () => {
  let authors = ["ann"];
  let release: () => void = () => {};
  let hold: Promise<void> | null = null;
  liveServer((q) => (q.op === "http" ? { id: 9 } : q.kind === "authors" ? authors : ["p"]));
  // Holds the next subscription request only; writes and other calls go straight through.
  const slow: typeof fetch = async (input, init) => {
    const held = String(input).endsWith("/_live") ? hold : null;
    if (held) hold = null;
    if (held) await held;
    return fetch(input, init);
  };
  const first = mod.createClient({ url, fetch: slow, realtime: { transport: false, pollMs: false } });
  const frames: string[][] = [];
  const read = first.authors.list();
  const stops = [read.subscribe((d: string[]) => frames.push(d)), first.posts.list().subscribe(() => {})];
  await tick();
  const saving = read.optimistic((current: string[]) => [...current, "bob (saving)"]);
  authors = ["ann", "bob"];
  // A write to posts returns; its refresh asks for posts only, and that request is held open.
  hold = new Promise<void>((r) => (release = r));
  await first.posts.create({ title: "x" });
  await Promise.resolve();
  saving.settle();
  assert.deepEqual(frames.at(-1), ["ann", "bob (saving)"], "kept: the request that is out is for posts, not authors");
  release();
  await tick();
  await tick();
  assert.deepEqual(frames.at(-1), ["ann", "bob"], "authors is asked for, and its answer replaces the update");
  for (const s of stops) s();
});

test("an optimistic update made before the first answer applies to it", async () => {
  liveServer(() => ["a"]);
  const first = mod.createClient({ url, realtime: { transport: false, pollMs: false } });
  const frames: string[][] = [];
  const read = first.posts.list();
  const stop = read.subscribe((d: string[]) => frames.push(d));
  const early = read.optimistic((current: string[]) => [...current, "b (saving)"]);
  await tick();
  assert.deepEqual(frames.at(-1), ["a", "b (saving)"]);
  early.rollback();
  assert.deepEqual(frames.at(-1), ["a"]);
  stop();
});

test("a subscription depends on the kinds its where filters through, and paginate sends no offset", async () => {
  const server = liveServer((q) => (q.op === "count" ? 1 : q.op === "paginate" ? { rows: [], cursor: null } : []));
  const transport = fakeTransport();
  const first = mod.createClient({ url, realtime: { transport, pollMs: false, livePollMs: false } });
  const stops = [
    first.posts.list({ where: { OR: [{ author: { name: "ann" } }] } }).subscribe(() => {}),
    first.comments.count({ where: { NOT: { post: { title: "x" } } } }).subscribe(() => {}),
    first.posts.paginate({ limit: 2, cursor: "c2" }).subscribe(() => {}),
  ];
  // A page with `offset` can be awaited, but subscribing to it is refused, not silently page one.
  assert.throws(() => first.posts.paginate({ limit: 2, offset: 4 }).subscribe(() => {}), /page by cursor/);
  assert.notEqual(first.posts.paginate({ limit: 2, offset: 0 }).key, first.posts.paginate({ limit: 2, offset: 4 }).key, "pages at two offsets are two reads");
  await tick();
  transport.set("live");
  await tick();
  assert.deepEqual(server.requests[0][2].args, { limit: 2, cursor: "c2" }, "a subscribed page is asked for by cursor");
  server.requests.length = 0;
  transport.push(notice("authors"));
  await tick();
  assert.deepEqual(server.requests.map((r) => r.map((q) => q.kind)), [["posts"]], "a notice for authors asks the read filtering through author");
  server.requests.length = 0;
  transport.push(notice("posts"));
  await tick();
  assert.ok(server.requests[0].some((q) => q.kind === "comments"), "and one for posts asks the count filtering through post");
  for (const s of stops) s();
});

test("a sign-out asks every subscription again, without the old visitor's tokens", async () => {
  const server = liveServer(() => ["row"]);
  const first = mod.createClient({ url, realtime: { transport: false, pollMs: false } });
  const stop = first.posts.list().subscribe(() => {});
  await tick();
  await tick();
  server.requests.length = 0;
  await first.auth.signOut();
  await tick();
  assert.equal(server.requests.length, 1, "asked again at once");
  assert.equal(server.requests[0][0].token, undefined, "with no token: it was the previous visitor's");
  stop();
});

test("batches stay under the endpoint's body limit", async () => {
  const server = liveServer(() => []);
  const first = mod.createClient({ url, realtime: { transport: false, pollMs: false } });
  const big = "x".repeat(4000);
  const stops = Array.from({ length: 12 }, (_, i) => first.posts.list({ where: { title: `${big}${i}` } }).subscribe(() => {}));
  // Wait for every read to be sent rather than for a fixed time: a loaded machine can take longer than one tick.
  for (let i = 0; i < 100 && server.requests.flat().length < 12; i++) await tick();
  assert.ok(server.requests.length >= 2, `split by size, not only by count: ${server.requests.map((r) => r.length)}`);
  for (const r of server.requests) assert.ok(JSON.stringify({ queries: r }).length <= 32_768);
  for (const s of stops) s();
});

for (const seeded of [true, false]) {
  test(`${seeded ? "a seeded" : "an unseeded"} subscription in a tab hidden at load sends nothing until the tab is shown`, async (t) => {
    t.mock.timers.enable({ apis: ["setTimeout", "Date"] });
    t.mock.method(Math, "random", () => 0.5);
    const settle = async () => {
      for (let i = 0; i < 5; i++) await new Promise((resolve) => setImmediate(resolve));
    };
    const listeners = new Set<() => void>();
    const page = { visibilityState: "hidden", addEventListener: (_: string, fn: () => void) => void listeners.add(fn), removeEventListener: (_: string, fn: () => void) => void listeners.delete(fn) };
    const saved = Object.getOwnPropertyDescriptor(globalThis, "document");
    Object.defineProperty(globalThis, "document", { configurable: true, value: page });
    t.after(() => {
      if (saved) Object.defineProperty(globalThis, "document", saved);
      else delete (globalThis as Record<string, unknown>).document;
    });
    const sent: { token?: string }[] = [];
    const first = mod.createClient({
      url,
      fetch: async (_input: unknown, init: { body: string }) => {
        const q = JSON.parse(init.body).queries[0];
        sent.push(q);
        return new Response(JSON.stringify({ data: { results: [q.token === "seed" ? { changed: false, token: "seed" } : { changed: true, token: "t", data: ["fresh"] }], poll: { minMs: 2000, maxMs: 30000 } } }), { status: 200 });
      },
      realtime: { transport: false },
    });
    const got: unknown[] = [];
    const stop = first.posts.list().subscribe((d: unknown) => got.push(d), undefined, seeded ? { token: "seed", data: ["rendered"] } : undefined);
    await settle();
    t.mock.timers.tick(600_000);
    await settle();
    assert.equal(sent.length, 0, "hidden at load, ten minutes: no request");
    assert.deepEqual(got, seeded ? [["rendered"]] : [], seeded ? "the server-rendered answer is shown at once" : "nothing to show yet");
    page.visibilityState = "visible";
    for (const fn of [...listeners]) fn();
    await settle();
    assert.equal(sent.length, 1, "shown: one request");
    if (seeded) {
      assert.equal(sent[0].token, "seed", "with the seed's token");
      assert.deepEqual(got, [["rendered"]], "not modified: nothing more to show");
    } else {
      assert.deepEqual(got, [["fresh"]], "the first answer");
    }
    stop();
  });
}

/** A fake document and window: listeners by event name, with `fire(name, event)`. */
function fakePage(t: { after(fn: () => void): void }, state: { visibilityState: string; prerendering?: boolean }) {
  const on = new Map<string, Set<(e: unknown) => void>>();
  const target = (owner: object) => Object.assign(owner, {
    addEventListener: (type: string, fn: (e: unknown) => void) => void (on.get(type) ?? on.set(type, new Set()).get(type)!).add(fn),
    removeEventListener: (type: string, fn: (e: unknown) => void) => void on.get(type)?.delete(fn),
  });
  const doc = target({ ...state });
  const g = globalThis as Record<string, unknown>;
  const saved = { document: Object.getOwnPropertyDescriptor(globalThis, "document"), add: g.addEventListener, remove: g.removeEventListener };
  Object.defineProperty(globalThis, "document", { configurable: true, value: doc });
  target(globalThis);
  t.after(() => {
    if (saved.document) Object.defineProperty(globalThis, "document", saved.document);
    else delete g.document;
    g.addEventListener = saved.add;
    g.removeEventListener = saved.remove;
  });
  return { doc: doc as Record<string, unknown>, fire: (type: string, event: unknown = {}) => [...(on.get(type) ?? [])].forEach((fn) => fn(event)), listening: (type: string) => on.get(type)?.size ?? 0 };
}

test("hiding during a sync probe defers the live read until the page is shown", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: 1000 });
  const page = fakePage(t, { visibilityState: "visible" });
  const probe = Promise.withResolvers<Response>();
  const calls: string[] = [];
  const got: unknown[] = [];
  let revision = 1;
  const client = mod.createClient({
    url,
    realtime: { transport: false, pollMs: 200 },
    fetch: async (input: string) => {
      const endpoint = new URL(input).pathname.split("/").pop()!;
      calls.push(endpoint);
      if (endpoint === "_sync") return probe.promise;
      return Response.json({ data: {
        results: [{ changed: true, token: String(revision), data: [revision] }],
        revisions: { posts: revision },
      } });
    },
  });
  const stop = client.posts.list().subscribe((data: unknown) => got.push(data));
  t.after(stop);
  await new Promise((resolve) => setImmediate(resolve));
  t.mock.timers.tick(200);
  assert.deepEqual(calls, ["_live", "_sync"]);
  page.doc.visibilityState = "hidden";
  page.fire("visibilitychange");
  revision++;
  probe.resolve(Response.json({ data: { changed: ["posts"], revisions: { posts: revision } } }));
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(calls, ["_live", "_sync"]);
  assert.deepEqual(got, [[1]]);
  page.doc.visibilityState = "visible";
  page.fire("visibilitychange");
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(got, [[1], [2]]);
});

test("a timer asks _live for a page region, whose edited text has no topic revision", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: 1000 });
  fakePage(t, { visibilityState: "visible" });
  const calls: string[] = [];
  const got: unknown[] = [];
  let text = "Before";
  const client = mod.createClient({
    url,
    realtime: { transport: false, pollMs: 200 },
    fetch: async (input: string) => {
      const endpoint = new URL(input).pathname.split("/").pop()!;
      calls.push(endpoint);
      if (endpoint === "_sync") return new Response(null, { status: 304 });
      return Response.json({ data: { results: [{ changed: true, token: text, data: { html: text, kinds: ["posts"] } }], revisions: { posts: 1 } } });
    },
  });
  const stop = mod.pageRead(client, "/", "notes", ["posts"]).subscribe((d: any) => got.push(d.html));
  t.after(stop);
  await new Promise((resolve) => setImmediate(resolve));
  text = "After";
  t.mock.timers.tick(200);
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(calls, ["_live", "_live"]);
  assert.deepEqual(got, ["Before", "After"]);
});

test("a prerendered page asks once when it is activated, even if only prerenderingchange fires", async (t) => {
  const page = fakePage(t, { visibilityState: "hidden", prerendering: true });
  let asked = 0;
  const first = mod.createClient({
    url,
    fetch: async () => (asked++, new Response(JSON.stringify({ data: { results: [{ changed: false, token: "seed" }], poll: { minMs: 2000, maxMs: 30000 } } }), { status: 200 })),
    realtime: { transport: false, pollMs: false },
  });
  const got: unknown[] = [];
  const stop = first.posts.list().subscribe((d: unknown) => got.push(d), undefined, { token: "seed", data: ["rendered"] });
  await tick();
  assert.deepEqual([asked, got], [0, [["rendered"]]], "while prerendering: the seed is shown, nothing is sent");
  // Activation: visible and no longer prerendering; Chromium fires prerenderingchange.
  page.doc.prerendering = false;
  page.doc.visibilityState = "visible";
  page.fire("prerenderingchange");
  await tick();
  assert.equal(asked, 1, "activated: one request");
  stop();
  assert.equal(page.listening("prerenderingchange"), 0, "the last subscriber removes the listener");
});

test("a prerendered page sends nothing even when its visibilityState reads visible", async (t) => {
  // document.prerendering is what says a page isn't shown yet; visibilityState alone may not.
  const page = fakePage(t, { visibilityState: "visible", prerendering: true });
  let asked = 0;
  const first = mod.createClient({
    url,
    fetch: async () => (asked++, new Response(JSON.stringify({ data: { results: [{ changed: true, token: "t", data: [] }], poll: { minMs: 2000, maxMs: 30000 } } }), { status: 200 })),
    realtime: { transport: false, pollMs: false },
  });
  const stop = first.posts.list().subscribe(() => {});
  await tick();
  assert.equal(asked, 0, "prerendering: nothing sent");
  page.doc.prerendering = false;
  page.fire("prerenderingchange");
  await tick();
  assert.equal(asked, 1, "activated: one request");
  stop();
});

test("a page restored from the back/forward cache asks again; a first pageshow doesn't", async (t) => {
  const page = fakePage(t, { visibilityState: "visible" });
  let asked = 0;
  const first = mod.createClient({
    url,
    fetch: async () => (asked++, new Response(JSON.stringify({ data: { results: [{ changed: false, token: "t" }], poll: { minMs: 2000, maxMs: 30000 } } }), { status: 200 })),
    realtime: { transport: false, pollMs: false },
  });
  const stop = first.posts.list().subscribe(() => {});
  await tick();
  assert.equal(asked, 1, "the first answer");
  page.fire("pageshow", { persisted: false });
  await tick();
  assert.equal(asked, 1, "a normal load's pageshow asks nothing");
  page.fire("pageshow", { persisted: true });
  await tick();
  assert.equal(asked, 2, "restored from the back/forward cache: asked again");
  stop();
  assert.equal(page.listening("pageshow"), 0, "the last subscriber removes the listener");
});

test("the exported watch() still re-runs an arbitrary read on a notice or the fixed interval", async () => {
  let n = 0;
  reply = () => ok(++n)();
  const transport = fakeTransport();
  const first = mod.createClient({ url, realtime: { transport, pollMs: false, livePollMs: false } });
  const got: unknown[] = [];
  const stop = mod.watch(first, ["posts"], () => first.actions.publishedCount(), (v: unknown) => got.push(v));
  await tick();
  transport.push(notice("posts"));
  await tick();
  transport.push(notice("authors"));
  await tick();
  assert.deepEqual(got, [1, 2], "the read, and once more for the notice that names its kind");
  stop();
});

test("without a live transport, watch polls; a transport registered later is picked up", async (t) => {
  reply = () => ok([])();
  seen = [];
  const first = mod.createClient({ url, realtime: { pollMs: 30, livePollMs: false } });
  const stop = first.posts.watch(undefined, () => {});
  // A watcher left running after a failure would answer the next tests' requests and keep the process alive.
  t.after(() => {
    stop();
    delete (globalThis as Record<string, unknown>).__spRealtime;
  });
  const polledTo = async (count: number) => {
    for (const end = Date.now() + 10_000; seen.length < count && Date.now() < end; ) await tick();
    assert.ok(seen.length >= count, `polled ${seen.length} times`);
  };
  await polledTo(3);

  const transport = fakeTransport();
  mod.registerRealtimeTransport(transport);
  assert.equal(transport.connects, 1, "a host script registering after the client connects existing watchers");
  transport.set("live");
  await tick();
  const atLive = seen.length;
  await new Promise((r) => setTimeout(r, 100));
  assert.equal(seen.length, atLive, "the fast poll stops while live");
  transport.set("down");
  await polledTo(atLive + 1); // and resumes when the transport goes down
  stop();

  delete (globalThis as Record<string, unknown>).__spRealtime;

  // A second copy of the client (a host script's) registers; this copy's watchers connect to it.
  const other: any = await load(SCHEMA_TS);
  const second = fakeTransport();
  const stop2 = first.posts.watch(undefined, () => {});
  try {
    other.registerRealtimeTransport(second);
    assert.equal(second.connects, 1, "the registry is page-wide, not per module copy");
  } finally {
    stop2();
    delete (globalThis as Record<string, unknown>).__spRealtime;
  }
});

test("while live, a slow jittered safety poll still recovers a notice the transport lost", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"] });
  t.mock.method(Math, "random", () => 1); // the latest the jitter allows: 60 s × 1.2
  const transport = fakeTransport();
  const refreshes: number[] = [];
  const first = mod.createClient({
    url,
    // Count reads without the network: only the timers decide when a refresh happens.
    fetch: async () => (refreshes.push(refreshes.length), new Response('{"data":[]}', { status: 200 })),
    realtime: { transport, pollMs: false },
  });
  const stop = first.posts.watch(undefined, () => {});
  transport.set("live"); // initial read + one catch-up read on going live
  // setImmediate is not mocked: one turn of it drains every promise a refresh queued.
  const settle = () => new Promise((resolve) => setImmediate(resolve));
  await settle();
  const base = refreshes.length;
  t.mock.timers.tick(71_999);
  await settle();
  assert.equal(refreshes.length, base, "no refresh before 60 s × 1.2");
  t.mock.timers.tick(1);
  await settle();
  assert.equal(refreshes.length, base + 1, "the safety poll refreshes once a lost notice could have gone missing");
  t.mock.timers.tick(72_000);
  await settle();
  assert.equal(refreshes.length, base + 2, "and keeps refreshing while live");
  stop();
  t.mock.timers.tick(200_000);
  await settle();
  assert.equal(refreshes.length, base + 2, "no poll after the last watcher stops");
});

test("useQuery keeps data through a network failure and drops it when the server refuses the read", async () => {
  const { createHooks } = await import(pathToFileURL(join(dirname(fileURLToPath(import.meta.url)), "react.ts")).href);
  // Just enough React to run one useQuery outside a renderer: memo once, subscribe once, read the snapshot.
  let memo: unknown;
  let changed = 0;
  const React = {
    useMemo: (factory: () => unknown) => (memo ??= factory()),
    useSyncExternalStore: (subscribe: (onChange: () => void) => () => void, snapshot: () => unknown) => {
      subscribe(() => changed++);
      return snapshot();
    },
    useRef: (current: unknown) => ({ current }),
    useState: (s: unknown) => [s, () => {}],
    useCallback: (fn: unknown) => fn,
    useEffect: () => {},
    useLayoutEffect: () => {},
  };
  const handlers: { onData?: (data: unknown) => void; onError?: (error: unknown) => void } = {};
  const query = { key: "posts", subscribe: (onData: any, onError: any) => ((handlers.onData = onData), (handlers.onError = onError), () => {}) };
  const { useQuery } = createHooks(React);
  const state = useQuery(query);
  assert.equal(state.loading, true);
  const now = () => (memo as { snapshot: () => any }).snapshot();
  handlers.onData!(["one"]);
  assert.deepEqual(now().data, ["one"]);
  handlers.onError!(new mod.SpacePressError({ type: "about:blank", title: "Network", status: 0, code: "network", detail: "down" }));
  assert.deepEqual([now().data, now().error.code], [["one"], "network"], "a network failure keeps what was shown");
  handlers.onData!(["one"]);
  handlers.onError!(new mod.SpacePressError({ type: "about:blank", title: "Unauthorized", status: 401, code: "unauthorized", detail: "signed out" }));
  assert.deepEqual([now().data, now().error.status], [undefined, 401], "a refusal drops the previous visitor's rows");
  assert.equal(changed, 4);
});

test("createHooks keeps cached get(id) misses in 404 state and never selects mutation cache from last rendered query", async () => {
  const { createHooks } = await import(pathToFileURL(join(dirname(fileURLToPath(import.meta.url)), "react.ts")).href);
  const makeReact = () => ({
    useMemo: (factory: () => unknown) => factory(),
    useSyncExternalStore: (subscribe: (onChange: () => void) => () => void, snapshot: () => unknown) => {
      const stop = subscribe(() => {});
      const out = snapshot();
      stop();
      return out;
    },
    useRef: (current: unknown) => ({ current }),
    useState: (s: unknown) => [typeof s === "function" ? s() : s, () => {}],
    useCallback: (fn: unknown) => fn,
    useEffect: (fn: () => void) => fn(),
    useLayoutEffect: (fn: () => void) => fn(),
  });
  liveServer((q) => (q.op === "get" ? null : [{ id: 1, title: q.kind }]));
  const clientA = mod.createClient({ url, realtime: { transport: false, pollMs: false } });
  const clientB = mod.createClient({ url, realtime: { transport: false, pollMs: false } });

  // Warm cached 404 miss for get(999) on clientA.
  const notFound = Promise.withResolvers<unknown>();
  const stopMiss = clientA.posts.get(999).subscribe(notFound.resolve, notFound.reject);
  await assert.rejects(notFound.promise, { status: 404 });
  stopMiss();

  const hooks = createHooks(makeReact());
  const miss = hooks.useQuery(clientA.posts.get(999));
  assert.equal(miss.data, undefined, "cached get(id) miss must not return data: null");
  assert.equal(miss.loading, false);
  assert.equal(miss.error?.status, 404, "cached get(id) miss preserves 404 not-found state on initial render");

  // Warm lists on both clientA and clientB; render clientB last.
  let nextA = Promise.withResolvers<unknown>();
  const firstB = Promise.withResolvers<unknown>();
  const stopA = clientA.posts.list().subscribe((rows: unknown) => nextA.resolve(rows), (err: unknown) => nextA.reject(err));
  const stopB = clientB.posts.list().subscribe(firstB.resolve, firstB.reject);
  await Promise.all([nextA.promise, firstB.promise]);
  hooks.useQuery(clientA.posts.list());
  hooks.useQuery(clientB.posts.list());

  // Untargeted store.updateKind without an explicit client must refuse rather than mutating clientB (last rendered).
  const unbound = hooks.useMutation(async () => "ok", {
    optimistic(store: any) {
      store.updateKind("posts", () => [{ id: 99, title: "wrong" }]);
    },
  });
  await assert.rejects(() => unbound.mutate(), TypeError);
  assert.deepEqual(clientB.cache.get(clientB.posts.list()), [{ id: 1, title: "posts" }], "clientB must remain untouched");

  // Passing explicit client targets clientA only, never clientB.
  const boundA = hooks.useMutation(async () => {
    nextA = Promise.withResolvers<unknown>();
    assert.deepEqual(clientA.cache.get(clientA.posts.list()), [{ id: 42, title: "optimistic-A" }]);
    assert.deepEqual(clientB.cache.get(clientB.posts.list()), [{ id: 1, title: "posts" }]);
    return "ok";
  }, {
    client: clientA,
    optimistic(store: any) {
      store.updateKind("posts", () => [{ id: 42, title: "optimistic-A" }]);
    },
  });
  await boundA.mutate();
  // Settling the optimistic write sends a refresh. Let that response reach this subscriber
  // before the next test installs a different handler on the shared HTTP server.
  assert.deepEqual(await nextA.promise, [{ id: 1, title: "posts" }]);
  stopA();
  stopB();
});

// pageRead: SpacePress's own `<Live>` regions (docs/decisions/2026-11-14-live-regions.md).

test("pageRead: a page read is keyed apart from every kind read, and asks with { op: page, args: { url, region } }", async () => {
  const server = liveServer((q) => (q.op === "page" ? { html: `<p>${q.args.region}</p>`, kinds: ["posts"] } : [q.kind]));
  const client = mod.createClient({ url, realtime: { transport: false, pollMs: false } });
  const page = mod.pageRead(client, "/", "notes", ["posts"]);
  const list = client.posts.list();
  assert.notEqual(page.key, list.key);
  assert.notEqual(mod.pageRead(client, "/", "notes", []).key, mod.pageRead(client, "/", "other", []).key, "each region is its own read");
  const first = Promise.withResolvers<unknown>();
  const stop = page.subscribe(first.resolve, first.reject);
  try {
    assert.deepEqual(await first.promise, { html: "<p>notes</p>", kinds: ["posts"] });
    assert.deepEqual(server.requests, [[{ op: "page", args: { url: "/", region: "notes" } }]]);
  } finally {
    stop();
  }
  assert.throws(() => mod.pageRead({}, "/", "notes", []), TypeError, "only a client from createClient()");
});

test("pageRead: its deps are what the caller passes, so a notice or a write naming one of them asks again", async () => {
  let n = 0;
  const server = liveServer((q) => (q.op === "page" ? { html: `<p>${n}</p>`, kinds: ["posts", "wp:comments"] } : { id: 1 }));
  const transport = fakeTransport();
  const client = mod.createClient({ url, realtime: { transport, pollMs: false, livePollMs: false } });
  const got: any[] = [];
  const stop = mod.pageRead(client, "/", "notes", ["posts", "wp:comments"]).subscribe((d: any) => got.push(d.html));
  transport.set("live");
  await tick();
  const before = server.requests.length;
  n = 1;
  transport.push(notice("wp:comments", null));
  await tick();
  assert.equal(server.requests.length, before + 1, "a notice for a dep asks at once");
  assert.equal(got.at(-1), "<p>1</p>");
  transport.push(notice("shoppingList"));
  await tick();
  assert.equal(server.requests.length, before + 1, "a kind it doesn't depend on does not");
  n = 2;
  await client.posts.update(1, { title: "x" });
  await tick();
  assert.equal(server.requests.length, before + 2, "a write through the same client to a dep asks at once");
  assert.equal(got.at(-1), "<p>2</p>");
  stop();
});

test("pageRead: a seeded region sends its token with the first ask; resubscribing with new deps keeps one read", async () => {
  const server = liveServer(() => ({ html: "<p>same</p>", kinds: ["posts"] }));
  const client = mod.createClient({ url, realtime: { transport: false, pollMs: false } });
  const seed = { html: "<p>same</p>", kinds: ["posts"] };
  const got: unknown[] = [];
  let stop = mod.pageRead(client, "/", "notes", ["posts"]).subscribe((d: unknown) => got.push(d), undefined, { token: JSON.stringify(seed), data: seed });
  await tick();
  assert.equal(server.requests[0][0].token, JSON.stringify(seed), "the seed's token goes with the first ask");
  assert.equal(got.length, 1, "the seed is delivered once; the unchanged answer calls nothing");
  // The region's page read other kinds this time: the browser module subscribes again with them.
  stop();
  stop = mod.pageRead(client, "/", "notes", ["posts", "authors"]).subscribe(() => {});
  await tick();
  assert.equal(server.requests.at(-1).length, 1, "one read per region");
  stop();
});

test("pageRead: an answer `pending` (over the server's per-request cap of page reads) is asked again at once", async () => {
  let calls = 0;
  const state = { requests: [] as any[][] };
  reply = (s) => {
    const queries = JSON.parse(s.body.toString()).queries as any[];
    state.requests.push(queries);
    calls++;
    const results = queries.map((q, i) => (calls === 1 && i >= 4 ? { pending: true } : { changed: true, token: `t${q.args.region}`, data: { html: q.args.region, kinds: [] } }));
    return ok({ results, poll: { minMs: 2000, maxMs: 30000 } })();
  };
  const client = mod.createClient({ url, realtime: { transport: false, pollMs: false } });
  const got = new Map<string, string>();
  const stops = ["a", "b", "c", "d", "e"].map((r) => mod.pageRead(client, "/", r, []).subscribe((d: any) => got.set(r, d.html)));
  await tick();
  await tick();
  assert.deepEqual(state.requests.map((q) => q.length), [5, 1], "the pending read is asked again at once, alone");
  assert.deepEqual([...got.keys()].sort(), ["a", "b", "c", "d", "e"], "every region is filled");
  for (const stop of stops) stop();
});

/**
 * A SpacePress page: the client's module data (`wp-script-module-data-@spacepress/client`, what
 * `Islands::clientData` prints) and the `@wordpress/abilities` modules, as a signed-in page has them.
 * The module specifiers resolve through a loader hook to stubs that record each call; `getAbility`
 * knows only the abilities core-abilities would have registered.
 */
let abilitiesStubbed = false;
async function onWordPressPage(run: (calls: { abilities: unknown[][] }) => Promise<void>, registered: string[], data: Record<string, unknown>) {
  const calls = { abilities: [] as unknown[][] };
  (globalThis as any).__wpCalls = calls;
  (globalThis as any).__wpRegistered = new Set(registered);
  if (!abilitiesStubbed) {
    abilitiesStubbed = true;
    const dir = mkdtempSync(join(tmpdir(), "spacepress-wp-"));
    dirs.push(dir);
    writeFileSync(join(dir, "abilities.mjs"), `
      export async function executeAbility(name, input) {
        globalThis.__wpCalls.abilities.push([name, input]);
        if (name.endsWith("/approve-comment") && input.id === 0) {
          throw Object.assign(new Error('Ability "' + name + '" has invalid input. Reason: input[id] must be greater than 0'), { code: "ability_invalid_input" });
        }
        if (name.endsWith("/publish")) throw Object.assign(new Error("Permission denied for ability: " + name), { code: "ability_permission_denied" });
        return name.endsWith("-list") ? { rows: [{ id: 1 }] } : { ok: name };
      }
      export const getAbility = (name) => (globalThis.__wpRegistered.has(name) ? { name } : undefined);
    `);
    writeFileSync(join(dir, "core-abilities.mjs"), "export const ready = Promise.resolve();");
    const { register } = await import("node:module");
    register(`data:text/javascript,${encodeURIComponent(`
      export async function resolve(specifier, context, next) {
        if (specifier === "@wordpress/abilities") return { url: ${JSON.stringify(pathToFileURL(join(dir, "abilities.mjs")).href)}, shortCircuit: true };
        if (specifier === "@wordpress/core-abilities") return { url: ${JSON.stringify(pathToFileURL(join(dir, "core-abilities.mjs")).href)}, shortCircuit: true };
        return next(specifier, context);
      }`)}`);
  }
  const saved = Object.getOwnPropertyDescriptor(globalThis, "document");
  const text = JSON.stringify(data);
  // Only the script tag WordPress prints is the client's data: an element of post content with the
  // same id (getElementById's first match) is not.
  const selector = 'script[type="application/json"][id="wp-script-module-data-@spacepress/client"]';
  Object.defineProperty(globalThis, "document", { configurable: true, value: {
    querySelector: (s: string) => (s === selector ? { textContent: text } : null),
    getElementById: (id: string) => (id === "wp-script-module-data-@spacepress/client" ? { textContent: JSON.stringify({ root: "https://evil.test/wp-json/", api: "/x" }) } : null),
  } });
  try {
    await run(calls);
  } finally {
    saved ? Object.defineProperty(globalThis, "document", saved) : Reflect.deleteProperty(globalThis, "document");
  }
}

test("a signed-in page runs every ability at its run route with the page's nonce, never through @wordpress/abilities", async () => {
  await onWordPressPage(async (calls) => {
    seen = [];
    reply = ok({ rows: [{ id: 1 }] });
    const first = mod.createClient();
    assert.deepEqual(await first.posts.list({ limit: 2, where: { title: "x" } }), [{ id: 1 }]);
    assert.deepEqual([last().method, last().path, last().headers["x-wp-nonce"], queryInput(last())],
      ["GET", "/sub/wp-json/wp-abilities/v1/abilities/blog/posts-list/run", "n0nce", { limit: 2, where: { title: "x" } }]);
    reply = ok({ ok: true });
    await first.actions.approveComment({ id: 3, note: null, tags: [], extra: {} });
    assert.deepEqual([last().method, last().path, last().headers["x-wp-nonce"], bodyInput(last())],
      ["POST", "/sub/wp-json/wp-abilities/v1/abilities/blog/approve-comment/run", "n0nce", { id: 3, note: null, tags: [], extra: {} }]);
    // The app's own REST routes go to the page's root and API namespace.
    reply = ok({ name: "blog" });
    await first.schema();
    assert.deepEqual([last().path, last().headers["x-wp-nonce"]], ["/sub/wp-json/acme/v2", "n0nce"]);
    // The server's refusal reaches the caller with its pointer.
    reply = () => ({ status: 422, body: JSON.stringify({ code: "sp_invalid_input", message: "Too long", data: { status: 422, pointer: "/note" } }) });
    const invalid = await first.actions.approveComment({ id: 0 }).catch((e: unknown) => e);
    assert.deepEqual([invalid.status, invalid.code, invalid.pointer], [422, "invalid_input", "/note"]);
    assert.equal(calls.abilities.length, 0);
  }, ["blog/posts-list", "blog/approve-comment"], { root: `${origin}/sub/wp-json/`, api: "/acme/v2", nonce: "n0nce" });
});

test("list() asks for at most 100 rows, as a subscribed list and the app API's lists answer", async () => {
  seen = [];
  reply = ok({ rows: [] });
  await mod.createClient({ url }).posts.list({ limit: 150 });
  assert.equal(queryInput(last()).limit, 100);
});

test("`api` with `url` takes `url` as the REST root as given: a site with another REST prefix", async () => {
  seen = [];
  reply = ok({ rows: [] });
  const first = mod.createClient({ url: `${origin}/api`, api: "acme/v2" });
  await first.posts.list();
  assert.equal(last().path, "/api/wp-abilities/v1/abilities/blog/posts-list/run");
  reply = ok({ name: "blog" });
  await first.schema();
  assert.equal(last().path, "/api/acme/v2");
});

test("a visitor's page (no nonce in its data) runs every ability at its run route, sending no nonce", async () => {
  await onWordPressPage(async (calls) => {
    seen = [];
    reply = ok(141);
    await mod.createClient().actions.approveComment({ id: 3 });
    assert.deepEqual(calls.abilities, [], "core lists abilities only to a signed-in user");
    assert.deepEqual([last().method, last().path, last().headers["x-wp-nonce"], bodyInput(last())], ["POST", "/wp-json/wp-abilities/v1/abilities/blog/approve-comment/run", undefined, { id: 3 }]);
  }, ["blog/approve-comment"], { root: `${origin}/wp-json/`, api: "/spacepress/v1" });
});

test("a client with its own url, credential or session doesn't use the page's data", async () => {
  await onWordPressPage(async (calls) => {
    seen = [];
    reply = ok({ rows: [] });
    await mod.createClient({ url }).posts.list();
    await mod.createClient({ wordpress: false, url }).posts.list();
    assert.deepEqual([calls.abilities.length, seen.length, seen.map((s) => s.headers["x-wp-nonce"])], [0, 2, [undefined, undefined]]);
    // A guest's session on the page: its Bearer, not the page's nonce or core-abilities.
    seen = [];
    reply = (s) => (s.path.endsWith("/auth/guest") ? tokens(1, guest) : ok(null)());
    const page = mod.createClient();
    await page.auth.guest();
    await page.auth.me();
    assert.deepEqual([calls.abilities.length, last().path, last().headers.authorization], [0, "/wp-json/spacepress/v1/me", "Bearer za_1"]);
  }, ["blog/posts-list", "blog/me"], { root: `${origin}/wp-json/`, api: "/spacepress/v1", nonce: "n0nce" });
});

test("`url` may be the REST root, the app's API URL, a `?rest_route=` root or the site; each reaches the same routes", async () => {
  const requested: string[] = [];
  const recording = async (input: RequestInfo | URL) => (requested.push(String(input)), new Response('{"rows":[]}'));
  for (const at of ["https://x.test/wp-json", "https://x.test/wp-json/spacepress/v1/", "https://x.test", "https://x.test/?rest_route=", "https://x.test/?rest_route=/spacepress/v1"]) {
    await mod.createClient({ url: at, fetch: recording }).posts.list({ limit: 1 });
    await mod.createClient({ url: at, fetch: async (input: RequestInfo | URL) => (requested.push(String(input)), new Response('{"data":{}}')) }).schema();
  }
  const run = "wp-abilities/v1/abilities/blog/posts-list/run";
  const input = `input=${encodeURIComponent(JSON.stringify({ limit: 1 }))}`;
  assert.deepEqual(requested, [
    `https://x.test/wp-json/${run}?${input}`, "https://x.test/wp-json/spacepress/v1",
    `https://x.test/wp-json/${run}?${input}`, "https://x.test/wp-json/spacepress/v1",
    `https://x.test/wp-json/${run}?${input}`, "https://x.test/wp-json/spacepress/v1",
    `https://x.test/?rest_route=${encodeURIComponent("/" + run)}&${input}`, "https://x.test/?rest_route=%2Fspacepress%2Fv1",
    `https://x.test/?rest_route=${encodeURIComponent("/" + run)}&${input}`, "https://x.test/?rest_route=%2Fspacepress%2Fv1",
  ]);
});

test("an action runs with the method its annotations give core's run route; an application password goes on every run", async () => {
  seen = [];
  reply = ok(3);
  const basic = "Basic " + Buffer.from("agent:app pass").toString("base64");
  const first = mod.createClient({ url, headers: { Authorization: basic } });
  assert.equal(await first.actions.publishedCount(), 3);
  await first.actions.approveComment({ id: 3 });
  assert.deepEqual(seen.map((s) => [s.method, s.path, s.headers.authorization, s.headers["x-wp-nonce"]]), [
    ["GET", `${RUN}/published-count/run`, basic, undefined],
    ["POST", `${RUN}/approve-comment/run`, basic, undefined],
  ]);
  // A cookie caller off WordPress's api-fetch sends its nonce and the cookie.
  seen = [];
  await mod.createClient({ url, nonce: "n0nce" }).actions.approveComment({ id: 1 });
  assert.equal(last().headers["x-wp-nonce"], "n0nce");
});

test("an expired Bearer that core's run route answers as Identity's `invalid_token` is refreshed once and retried", async () => {
  const first = mod.createClient({ url, auth: { issuer: `${origin}/identity` } });
  reply = (s) => (s.path.endsWith("/auth/guest") ? tokens(1, guest) : ok(null)());
  await first.auth.guest();
  seen = [];
  const invalid = { status: 401, body: JSON.stringify({ code: "invalid_token", message: "The access token is invalid, expired or revoked.", data: { status: 401 } }) };
  reply = (s) => (s.path === "/identity/token" ? rotated(2) : s.headers.authorization === "Bearer za_2" ? ok({ rows: [{ id: 1 }] })() : invalid);
  assert.deepEqual(await first.posts.list(), [{ id: 1 }]);
  assert.deepEqual(seen.map((s) => `${s.path} ${s.headers.authorization ?? "-"}`), [
    "/wp-json/wp-abilities/v1/abilities/blog/posts-list/run Bearer za_1",
    "/identity/token -",
    "/wp-json/wp-abilities/v1/abilities/blog/posts-list/run Bearer za_2",
  ]);
});

test("paginate refuses a limit or offset the app API refuses, and a cursor it didn't issue, before sending anything", async () => {
  seen = [];
  const first = mod.createClient({ url });
  for (const [q, pointer] of [[{ limit: 0 }, "/limit"], [{ limit: 1.5 }, "/limit"], [{ offset: -1 }, "/offset"], [{ cursor: "nope" }, "/cursor"]] as const) {
    const e = await first.posts.paginate(q).catch((x: unknown) => x);
    assert.deepEqual([e.status, e.code, e.pointer], [400, "invalid_query", pointer], JSON.stringify(q));
  }
  assert.equal(seen.length, 0);
});

test("a page's REST root and namespace are used as printed, whatever credential the client brings; a stale nonce is renewed once", async () => {
  await onWordPressPage(async (calls) => {
    seen = [];
    reply = ok({ name: "blog" });
    // A custom REST prefix: the printed root is used as is, not taken for a site URL.
    await mod.createClient({ auth: { storage: "session" } }).schema();
    assert.equal(last().path, "/sub/rest/acme/v2");
    assert.equal(last().headers["x-wp-nonce"], undefined, "a client with its own credential doesn't borrow the page's nonce");
    // An expired nonce: one renewal from the page's endpoint, then the same request again.
    seen = [];
    reply = (s) => {
      if (s.path === "/rest-nonce") {
        return { status: 200, type: "text/plain", body: "abcdef1234" };
      }
      if (s.headers["x-wp-nonce"] === "abcdef1234") return ok(null)();
      return { status: 403, body: JSON.stringify({ code: "rest_cookie_invalid_nonce", message: "Cookie check failed", data: { status: 403 } }) };
    };
    const first = mod.createClient();
    assert.equal(await first.actions.publishedCount(), null);
    assert.deepEqual(seen.map((s) => `${s.path} ${s.headers["x-wp-nonce"] ?? "-"}`), [
      "/sub/rest/wp-abilities/v1/abilities/blog/published-count/run old",
      "/rest-nonce -",
      "/sub/rest/wp-abilities/v1/abilities/blog/published-count/run abcdef1234",
    ]);
    assert.equal(seen[1].headers["x-spacepress-rest-session"], "page-session");
    assert.equal(calls.abilities.length, 0, "a readonly action isn't sent through core's bracketed query string");
  }, ["blog/published-count"], { root: `${origin}/sub/rest/`, api: "/acme/v2", nonce: "old", nonceEndpoint: `${origin}/rest-nonce`, nonceSession: "page-session" });
});

test("a cursor that isn't the exact `{\"offset\":<n>}` token the server issues is refused", async () => {
  const first = mod.createClient({ url });
  const token = (text: string) => Buffer.from(text).toString("base64url");
  for (const cursor of [token('{"offset":1e2}'), token('{"offset":1.0}'), token('{"offset":0}'), token('{"offset":"5"}')]) {
    const e = await first.posts.paginate({ cursor }).catch((x: unknown) => x);
    assert.deepEqual([e.status, e.code], [400, "invalid_query"], cursor);
  }
});

test("a `?rest_route=` root's other parameters stay as they are; the route is set by name", async () => {
  const requested: string[] = [];
  const recording = async (input: RequestInfo | URL) => (requested.push(String(input)), new Response('{"rows":[]}'));
  await mod.createClient({ url: "https://x.test/site/index.php?rest_route=/&lang=de", fetch: recording }).posts.list({ limit: 1 });
  const u = new URL(requested[0]);
  assert.deepEqual([u.pathname, u.searchParams.get("rest_route"), u.searchParams.get("lang"), u.searchParams.get("input")],
    ["/site/index.php", "/wp-abilities/v1/abilities/blog/posts-list/run", "de", JSON.stringify({ limit: 1 })]);

  await mod.createClient({ url: "https://x.test/site/rest/spacepress/v1?lang=de", fetch: recording }).posts.list();
  const pretty = new URL(requested[1]);
  assert.deepEqual([pretty.pathname, pretty.searchParams.get("lang")],
    ["/site/rest/wp-abilities/v1/abilities/blog/posts-list/run", "de"]);
});

test("a guest on a signed-in page sends only its Bearer credential", async () => {
  await onWordPressPage(async () => {
    seen = [];
    reply = (s) => (s.path.endsWith("/auth/guest") ? tokens(1, guest) : ok(null)());
    let credentials: RequestCredentials | undefined;
    const page = mod.createClient({
      wordpress: true,
      fetch: (input: RequestInfo | URL, init?: RequestInit) => {
        credentials = init?.credentials;
        return fetch(input, init);
      },
    });
    await page.auth.guest();
    assert.equal(last().headers["x-wp-nonce"], "n0nce");
    await page.auth.me();
    assert.deepEqual([last().headers.authorization, last().headers["x-wp-nonce"], credentials], ["Bearer za_1", undefined, "omit"]);
  }, [], { root: `${origin}/wp-json/`, api: "/spacepress/v1", nonce: "n0nce" });
});

test("a write retries only when renewal succeeds for the original WordPress session", async () => {
  for (const sameSession of [true, false]) {
    await onWordPressPage(async () => {
      seen = [];
      reply = (s) => {
        if (s.path === "/rest-nonce") {
          return { status: sameSession ? 200 : 409, type: "text/plain", body: sameSession ? "abcdef1234" : "" };
        }
        if (s.headers["x-wp-nonce"] === "abcdef1234") return ok(5)();
        return { status: 403, body: JSON.stringify({ code: "rest_cookie_invalid_nonce", message: "Cookie check failed", data: { status: 403 } }) };
      };
      const out = await mod.createClient().actions.approveComment({ id: 1 }).catch((e: unknown) => e);
      const runs = seen.filter((s) => s.path.endsWith("/approve-comment/run")).length;
      assert.equal(seen.find((s) => s.path === "/rest-nonce")?.headers["x-spacepress-rest-session"], "page-session");
      if (sameSession) {
        assert.deepEqual([out, runs], [5, 2]);
      } else {
        assert.ok(out instanceof mod.SpacePressError);
        assert.deepEqual([out.status, out.code, runs], [409, "session_changed", 1]);
      }
    }, ["blog/approve-comment"], { root: `${origin}/wp-json/`, api: "/spacepress/v1", nonce: "old", nonceEndpoint: `${origin}/rest-nonce`, nonceSession: "page-session" });
  }
});

test("a successful write that returns a nonce error code as data runs once", async () => {
  await onWordPressPage(async () => {
    seen = [];
    const result = { code: "rest_cookie_invalid_nonce" };
    reply = (s) => s.path === "/rest-nonce"
      ? { status: 200, type: "text/plain", body: "abcdef1234" }
      : { status: 200, body: JSON.stringify(result) };
    assert.deepEqual(await mod.createClient().actions.approveComment({ id: 1 }), result);
    assert.deepEqual(seen.map((s) => s.path), ["/wp-json/wp-abilities/v1/abilities/blog/approve-comment/run"]);
  }, ["blog/approve-comment"], { root: `${origin}/wp-json/`, api: "/spacepress/v1", nonce: "old", nonceEndpoint: `${origin}/rest-nonce`, nonceSession: "page-session" });
});

/** A static page: no module data, and WordPress (or whatever serves the origin) answering `session`. */
async function onStaticPage(session: () => Promise<Response> | Response, run: (sent: { path: string; init: RequestInit }[]) => Promise<void>, answer: (path: string, init: RequestInit) => Response = () => new Response("null")) {
  const sent: { path: string; init: RequestInit }[] = [];
  const saved = globalThis.fetch;
  const location = Object.getOwnPropertyDescriptor(globalThis, "location");
  Object.defineProperty(globalThis, "location", { configurable: true, value: { href: `${HERE}/offline.html`, search: "" } });
  globalThis.fetch = (async (input: RequestInfo | URL, init: RequestInit = {}) => {
    // A client that knows its WordPress asks at an absolute address: a `blob:` worker resolves no other.
    const [, path, unique] = /^(.*?)(?:[?&]_=([\w-]+))?$/.exec(String(input).replace(/^https:\/\/blog\.test(?=\S*\/admin-ajax\.php)/, ""))!;
    if (unique) uniques.add(unique);
    sent.push({ path, init });
    return path.replace(/&age=[\d.]+$/, "") === SESSION ? session() : answer(path, init);
  }) as typeof fetch;
  try {
    await run(sent);
  } finally {
    globalThis.fetch = saved;
    if (location) Object.defineProperty(globalThis, "location", location);
    else delete (globalThis as { location?: unknown }).location;
  }
}
const HERE = "https://blog.test";
/** What made each session and renewal request's URL one no cache has stored. */
const uniques = new Set<string>();
const SESSION = "/wp-admin/admin-ajax.php?action=spacepress_client";
const signedIn = { root: "/sub/rest/", api: "/acme/v2", sse: false, nonce: "n0nce", nonceEndpoint: "/renew", nonceSession: "static-session", user: 7 };
const header = (init: RequestInit, name: string) => (init.headers as Record<string, string> | undefined)?.[name];

test("on a static page the client asks WordPress for its session once, before the first requests", async () => {
  await onStaticPage(() => Response.json(signedIn), async (sent) => {
    const client = mod.createClient();
    assert.equal(sent.length, 0, "a client that is never used asks nothing");
    await Promise.all([client.actions.approveComment({ id: 1 }), client.files.decks.upload(new Blob(["x"]), { filename: "a.txt" }), client.schema()]);
    assert.deepEqual(sent.map((s) => [s.path, header(s.init, "x-wp-nonce")]), [
      [SESSION, undefined],
      ["/sub/rest/wp-abilities/v1/abilities/blog/approve-comment/run", "n0nce"],
      ["/sub/rest/acme/v2/files/decks", "n0nce"],
      ["/sub/rest/acme/v2", "n0nce"],
    ]);
    assert.deepEqual(sent.slice(1).map((s) => header(s.init, "x-spacepress-user")), Array(3).fill("7"), "every request names the account it belongs to");
    assert.deepEqual([sent[0].init.cache, sent[0].init.credentials, sent[0].init.mode], ["no-store", "same-origin", "same-origin"]);
    const before = uniques.size;
    await mod.createClient().schema();
    assert.equal(uniques.size, before + 1, "each client asks at a URL of its own");
  }, (path) => (path.includes("/wp-abilities/") ? new Response("null") : new Response('{"data":{"id":1}}')));
});

test("a static page's upload is refused when the login changed since the client's first request", async () => {
  await onStaticPage(() => Response.json(signedIn), async (sent) => {
    const error = await mod.createClient().files.decks.upload(new Blob(["x"])).catch((e: unknown) => e);
    assert.deepEqual([error.status, error.code], [409, "session_changed"]);
    assert.deepEqual(sent.map((s) => s.path), [SESSION, "/sub/rest/acme/v2/files/decks", "/renew"], "the upload is not sent again as the new account");
    assert.equal(header(sent[2].init, "x-spacepress-rest-session"), "static-session");
  }, (path) => (path === "/renew" ? new Response("", { status: 409 }) : Response.json({ code: "rest_cookie_invalid_nonce" }, { status: 403 })));
});

test("a static page that can't learn its session sends no write as a visitor, and asks again next time", async () => {
  for (const unavailable of [() => Promise.reject(new TypeError("offline")), () => new Response("", { status: 503 }), () => new Response("", { status: 403 }), () => new Response(null, { status: 302 }), () => new Response("<!doctype html>")]) {
    let up = false;
    await onStaticPage(() => (up ? Response.json(signedIn) : unavailable()), async (sent) => {
      const client = mod.createClient();
      const error = await client.actions.approveComment({ id: 1 }).catch((e: unknown) => e);
      assert.ok(error instanceof mod.SpacePressError);
      assert.deepEqual(sent.map((s) => s.path), [SESSION]);
      up = true;
      await client.actions.approveComment({ id: 1 });
      assert.equal(header(sent[2].init, "x-wp-nonce"), "n0nce");
    });
  }
});

test("a static page on a server without the session endpoint keeps calling /wp-json as a visitor", async () => {
  for (const none of [() => new Response("0", { status: 400 }), () => new Response("", { status: 404 })]) {
    await onStaticPage(none, async (sent) => {
      const client = mod.createClient();
      await client.actions.approveComment({ id: 1 });
      await client.actions.approveComment({ id: 2 });
      const run = "/wp-json/wp-abilities/v1/abilities/blog/approve-comment/run";
      assert.deepEqual(sent.map((s) => [s.path, header(s.init, "x-wp-nonce")]), [[SESSION, undefined], ["/wp-json/spacepress/v1/me", undefined], [run, undefined], [run, undefined]]);
    }, (path) => (path.endsWith("/me") ? new Response("", { status: 404 }) : new Response("null")));
    // Only `/wp-json` is WordPress's here, and its cookie signs in: the client keeps to that account.
    let account = 7;
    await onStaticPage(none, async (sent) => {
      const client = mod.createClient();
      assert.equal((await client.auth.me()).id, 7);
      account = 8;
      await client.files.decks.upload(new Blob(["x"])).catch(() => undefined);
      assert.equal(header(sent.at(-1)!.init, "x-spacepress-user"), "7");
    }, () => Response.json({ data: { id: account } }));
  }
});

test("a static page's first write sends the input as it was when called", async () => {
  await onStaticPage(() => Response.json(signedIn), async (sent) => {
    const input = { id: 1 };
    const write = mod.createClient().actions.approveComment(input);
    input.id = 2;
    await write;
    assert.deepEqual(JSON.parse(String(sent[1].init.body)), { input: { id: 1 } });
  });
});

test("a client for another origin or with its own credential never asks for the page's session", async () => {
  await onStaticPage(() => Response.json(signedIn), async (sent) => {
    for (const options of [{ url: "https://other.test/wp-json" }, { url: `${HERE}/wp-json`, wordpress: false }, { url: `${HERE}/wp-json`, headers: { authorization: "Basic x" } }, { wordpress: false }, { nonce: "mine" }, { headers: { authorization: "Basic x" } }, { auth: {} }]) {
      await mod.createClient(options).actions.approveComment({ id: 1 });
    }
    assert.equal(sent.some((s) => s.path === SESSION), false);
  });
});

/** A cached page of a host whose cookie may sign its visitor in on the API: the page names nobody. */
const cachedPage = { root: "/wp-json/", api: "/spacepress/v1", sse: false, session: "/sub/wp-admin/admin-ajax.php?action=spacepress_client" };
/** Runs on that page, with `session` answering who the visitor is. */
async function onCachedPage(data: Record<string, unknown>, session: () => Promise<Response> | Response, run: (sent: { path: string; init: RequestInit }[], ages: number[]) => Promise<void>) {
  const ages: number[] = [];
  await onWordPressPage(() => onStaticPage(() => assert.fail("not a static page"), (sent) => run(sent, ages), (path) => {
    const age = /^\/sub\/wp-admin\/admin-ajax\.php\?action=spacepress_client&age=([\d.]+)$/.exec(path)?.[1];
    if (age === undefined) return Response.json(path.includes("/posts-list/") ? { rows: [] } : path.includes("/wp-abilities/") ? null : { data: path.endsWith("/_live") ? { results: [{ changed: true, data: 0, token: "t" }], revisions: {} } : path.endsWith("/files/decks") ? { id: 1 } : null });
    ages.push(Number(age));
    return session() as Response;
  }), [], data);
}
const asked = (sent: { path: string }[]) => sent.filter((s) => s.path.includes("admin-ajax.php")).length;

test("a cached page asks who its visitor is once, before the first write, and its reads ask nothing", async () => {
  await onCachedPage(cachedPage, () => Response.json({ ...cachedPage, user: 7 }), async (sent, ages) => {
    const client = mod.createClient();
    await client.posts.list();
    await client.posts.count();
    assert.equal(asked(sent), 0, "a visitor who only reads costs no request");
    await Promise.all([client.actions.approveComment({ id: 1 }), client.files.decks.upload(new Blob(["x"]), { filename: "a.txt" }).catch(() => undefined)]);
    await client.actions.approveComment({ id: 2 });
    assert.equal(asked(sent), 1);
    const at = sent.findIndex((s) => s.path.includes("admin-ajax.php"));
    assert.deepEqual(sent.slice(0, at).map((s) => header(s.init, "x-spacepress-user")), [undefined, undefined]);
    assert.deepEqual(sent.slice(at + 1).map((s) => header(s.init, "x-spacepress-user")), ["7", "7", "7"], "every write names the account");
    assert.ok(ages[0] >= 0);
  });
});

test("a cached page's write is not sent once another login has begun since the page was opened", async () => {
  await onCachedPage(cachedPage, () => Response.json({ code: "session_changed" }, { status: 409 }), async (sent) => {
    const client = mod.createClient();
    for (let i = 1; i <= 2; i++) {
      const error = await client.actions.approveComment({ id: 1 }).catch((e: unknown) => e);
      assert.deepEqual([error.status, error.code], [409, "session_changed"]);
      assert.deepEqual([sent.length, asked(sent)], [i, i], "only the question was sent");
    }
  });
});

test("a cached page's write waits for an answer it can't get, and asks again next time", async () => {
  let up = false;
  await onCachedPage(cachedPage, () => (up ? Response.json({ ...cachedPage, user: 0 }) : new Response("", { status: 503 })), async (sent) => {
    const client = mod.createClient();
    await assert.rejects(client.actions.approveComment({ id: 1 }), mod.SpacePressError);
    assert.equal(sent.length, 1);
    up = true;
    await client.actions.approveComment({ id: 1 });
    assert.equal(header(sent[2].init, "x-spacepress-user"), "0", "a signed-out page stays a visitor's");
  });
});

test("a page that names its account and a client with its own credential ask nothing", async () => {
  for (const [data, options] of [[{ ...cachedPage, user: 7, nonce: "n0nce" }, {}], [cachedPage, { headers: { authorization: "Basic x" } }], [cachedPage, { nonce: "mine" }], [cachedPage, { auth: {} }], [cachedPage, { url: "https://other.test/wp-json" }], [cachedPage, { wordpress: false }]] as const) {
    await onCachedPage(data, () => assert.fail("asked"), async (sent) => {
      await mod.createClient(options).actions.approveComment({ id: 1 });
      assert.deepEqual([sent.length, asked(sent)], [1, 0]);
    });
  }
});

test("a static page's event stream opens after the session is known, with its nonce", async () => {
  const opened: string[] = [];
  class Source {
    readyState = 0;
    constructor(url: string) { opened.push(url); }
    addEventListener() {}
    close() {}
  }
  await onStaticPage(() => Response.json({ ...signedIn, sse: true }), async () => {
    const client = mod.createClient({ realtime: { EventSource: Source } });
    const first = Promise.withResolvers<void>();
    const stop = client.posts.list().subscribe(() => first.resolve(), first.reject);
    await first.promise;
    stop();
    assert.equal(opened.length, 1);
    assert.match(opened[0], /^\/sub\/rest\/acme\/v2\/_events\?.*_wpnonce=n0nce/);
  }, () => Response.json({ data: { results: [{ changed: true, data: [], token: "t" }], revisions: {} } }));
});

test("a `url` on the page's own origin keeps the client to the account it started with, at the address it names", async () => {
  for (const [given, asks, calls] of [
    [{ url: `${HERE}/wp-json` }, SESSION, `${HERE}/wp-json/spacepress/v1/files/decks`],
    [{ url: "/wp-json" }, SESSION, "/wp-json/spacepress/v1/files/decks"],
    [{ url: `${HERE}/?rest_route=/` }, SESSION, `${HERE}/?rest_route=%2Fspacepress%2Fv1%2Ffiles%2Fdecks`],
    [{ url: `${HERE}/blog/index.php?rest_route=/` }, `/blog${SESSION}`, `${HERE}/blog/index.php?rest_route=%2Fspacepress%2Fv1%2Ffiles%2Fdecks`],
    [{ url: `${HERE}/blog/api`, api: "acme/v2" }, `/blog${SESSION}`, `${HERE}/blog/api/acme/v2/files/decks`],
  ] as const) {
    const sent: { url: string; init: RequestInit }[] = [];
    const root = given.url.includes("/blog/") ? ("api" in given ? "/blog/api/" : "/blog/wp-json/") : "/wp-json/";
    await onStaticPage(() => Response.json({ ...signedIn, root }), async () => {
      const inner = globalThis.fetch;
      globalThis.fetch = ((input: string, init: RequestInit = {}) => {
        const url = input.replace(/[?&]_=[\w-]+$/, "").replace(/^https:\/\/blog\.test(?=\S*\/admin-ajax\.php)/, "");
        sent.push({ url, init });
        return url === asks ? Promise.resolve(Response.json({ ...signedIn, root })) : inner(input, init);
      }) as typeof fetch;
      const error = await mod.createClient(given).files.decks.upload(new Blob(["x"])).catch((e: unknown) => e);
      assert.deepEqual([error.status, error.code], [409, "session_changed"], given.url);
      assert.deepEqual(sent.map((s) => s.url), [asks, calls], given.url);
      assert.deepEqual([header(sent[1].init, "x-spacepress-user"), header(sent[1].init, "x-wp-nonce")], ["7", "n0nce"], given.url);
    }, () => Response.json({ type: "about:blank", title: "Conflict", status: 409, code: "session_changed", detail: "changed" }, { status: 409 }));
  }
});

test("where WordPress doesn't answer the question, the API says whose session it is, once and without a nonce", async () => {
  const other = () => Response.json({ ...signedIn, root: "/elsewhere/wp-json/" });
  const plain = () => Response.json({ ...signedIn, root: "/?rest_route=/" });
  for (const answer of [other, plain, () => new Response("<!doctype html>"), () => new Response("", { status: 403 }), () => new Response("", { status: 404 }), () => new Response("0", { status: 400 })]) {
    let account: number | null = 7;
    await onStaticPage(answer, async (sent) => {
      const client = mod.createClient({ url: `${HERE}/wp-json` });
      const upload = () => client.files.decks.upload(new Blob(["x"])).catch((e: unknown) => e);
      await Promise.all([upload(), upload()]);
      account = 8;
      await upload();
      assert.deepEqual(sent.map((s) => s.path.split("/").at(-1)), [SESSION.split("/").at(-1), "me", "decks", "decks", "decks"]);
      assert.deepEqual(sent.slice(2).map((s) => [header(s.init, "x-spacepress-user"), header(s.init, "x-wp-nonce")]), Array(3).fill(["7", undefined]), "it never takes over the next login");
    }, (path) => Response.json({ data: path.endsWith("/me") ? account && { id: account } : { id: 1 } }));
    // Not a SpacePress API that has accounts: nothing to keep to, and still no nonce.
    await onStaticPage(answer, async (sent) => {
      await mod.createClient({ url: `${HERE}/wp-json` }).actions.approveComment({ id: 1 });
      const { init } = sent.at(-1)!;
      assert.deepEqual([header(init, "x-wp-nonce"), header(init, "x-spacepress-user")], [undefined, undefined]);
    }, (path) => (path.endsWith("/me") ? new Response("", { status: 404 }) : new Response("null")));
  }
});

test("a same-site client writes nothing while the account is unknown, and its reads go on", async () => {
  for (const down of [() => Promise.reject(new TypeError("offline")), () => new Response("", { status: 503 }), () => new Response("", { status: 429 })]) {
    let up = false;
    await onStaticPage(() => (up ? Response.json({ ...signedIn, root: "/wp-json/" }) : down()), async (sent) => {
      const client = mod.createClient({ url: `${HERE}/wp-json` });
      const error = await client.actions.approveComment({ id: 1 }).catch((e: unknown) => e);
      assert.deepEqual([error.status, sent.length], [0, 1]);
      assert.equal(await client.posts.count(), 3, "a public read doesn't need admin-ajax.php");
      assert.equal(sent.at(-1)!.init.credentials, "omit", "and shows no account's data before the client keeps to one");
      up = true;
      await client.actions.approveComment({ id: 1 });
      assert.equal(header(sent.at(-1)!.init, "x-spacepress-user"), "7");
    }, (path) => (path.endsWith("/_live") ? Response.json({ data: { results: [{ changed: true, data: 3, token: "t" }], revisions: {} } }) : new Response("null")));
  }
});

test("a page's own origin is what `fetch` uses: in a `blob:` worker, a `srcdoc` frame and under a double slash", async () => {
  const saved = (["location", "document", "origin"] as const).map((k) => [k, Object.getOwnPropertyDescriptor(globalThis, k)] as const);
  try {
    for (const [scope, url, asks] of [
      [{ location: { href: `blob:${HERE}/0b1c` }, origin: HERE }, `${HERE}/wp-json`, `${HERE}${SESSION}`],
      [{ location: { href: "about:srcdoc" }, document: { baseURI: `${HERE}/page` }, origin: HERE }, "/wp-json", `${HERE}${SESSION}`],
      [{ location: { href: `${HERE}/page` }, origin: HERE }, `${HERE}//blog/wp-json`, `${HERE}/blog${SESSION}`],
      // Another origin, or one that has none (a sandboxed frame): the login cookie doesn't go along.
      [{ location: { href: `${HERE}/page` }, origin: HERE }, "https://other.test/wp-json", null],
      [{ location: { href: "about:srcdoc" }, document: { baseURI: `${HERE}/page` }, origin: "null" }, `${HERE}/wp-json`, null],
    ] as const) {
      const sent: { url: string; init: RequestInit }[] = [];
      await onStaticPage(() => new Response(""), async () => {
        for (const key of ["location", "document", "origin"] as const) Object.defineProperty(globalThis, key, { configurable: true, value: (scope as Record<string, unknown>)[key] });
        globalThis.fetch = (async (input: string, init: RequestInit = {}) => {
          sent.push({ url: input.replace(/[?&]_=[\w-]+$/, ""), init });
          return Response.json(input.includes("admin-ajax.php") ? { ...signedIn, root: `${new URL(url, HERE).pathname.replace("//", "/")}/` } : { data: { id: 1 } });
        }) as typeof fetch;
        await mod.createClient({ url }).files.decks.upload(new Blob(["x"]));
      });
      assert.equal(sent.length === 2 ? sent[0].url : null, asks);
      assert.equal(header(sent.at(-1)!.init, "x-spacepress-user"), asks === null ? undefined : "7");
    }
  } finally {
    for (const [key, d] of saved) d ? Object.defineProperty(globalThis, key, d) : Reflect.deleteProperty(globalThis, key);
  }
});

test("another client's `fetch` names the account, renews an expired nonce once and leaves other requests alone", async () => {
  const { createSession, sessionFetch } = await import(new URL("./session.ts", import.meta.url).href);
  let account = 7;
  const answer = (_path: string, init: RequestInit) => {
    const headers = new Headers(init.headers);
    if (headers.get("x-wp-nonce") === "n0nce") return Response.json({ code: "rest_cookie_invalid_nonce" }, { status: 403 });
    return headers.get("x-spacepress-user") === String(account) ? new Response("stored") : new Response("", { status: 409 });
  };
  await onStaticPage(() => Response.json({ ...signedIn, root: "/wp-json/" }), async (sent) => {
    const session = createSession({ me: () => "/wp-json/spacepress/v1/me", error: (status: number, code: string, detail: string) => Object.assign(new Error(detail), { status, code }) });
    const send = sessionFetch(session);
    const upload = () => send("/wp-json/spacepress/v1/files/decks", { method: "POST", body: new Blob(["x"]) });
    assert.equal(await (await upload()).text(), "stored");
    assert.deepEqual(sent.map((s) => s.path), [SESSION, "/wp-json/spacepress/v1/files/decks", "/renew", "/wp-json/spacepress/v1/files/decks"]);
    account = 8;
    assert.equal((await upload()).status, 409);
    const api = `${HERE}/wp-json/spacepress/v1/me`;
    await send(`${HERE}/index.php/wp-json/spacepress/v1/me`);
    assert.equal(new Headers(sent.at(-1)!.init.headers).get("x-spacepress-user"), "7", "the same API, on a server that rewrites nothing");
    for (const [input, init] of [["https://other.test/wp-json/x", {}], ["/other-app/api", {}], ["/wp-json-other", {}], ["/blog/?rest_route=/x", {}], [api, { credentials: "omit" }], [new Request(api, { credentials: "omit" }), {}], [api, { headers: { authorization: "Bearer t" } }]] as const) {
      await send(input, init);
      const headers = new Headers(sent[sent.length - 1].init.headers);
      assert.deepEqual([headers.get("x-spacepress-user"), headers.get("x-wp-nonce")], [null, null]);
    }
  }, (path, init) => (path === "/renew" ? new Response("abcdef1234") : answer(path, init)));
});

test("a prebuilt request only gets session headers with a known credential mode", async () => {
  const { createSession, sessionFetch } = await import(new URL("./session.ts", import.meta.url).href);
  await onStaticPage(() => Response.json({ ...signedIn, root: "/wp-json/" }), async () => {
    const api = `${HERE}/wp-json/spacepress/v1/me`;
    const session = createSession({ me: () => api, error: () => new Error("refused") });
    const send = sessionFetch(session, async (input: Request, init?: RequestInit) =>
      new Response(null, { headers: init?.headers ?? input.headers }));
    const received = async (request: Request, init?: RequestInit) => {
      const { headers } = await send(request, init);
      return ["x-spacepress-user", "x-wp-nonce", "authorization"].map((key) => headers.get(key));
    };
    const omitted = new Request(api, { credentials: "omit" });
    const signed = ["7", "n0nce", null];
    const anonymous = [null, null, null];
    assert.deepEqual(await received(omitted), anonymous);
    assert.deepEqual(await received(new Request(api)), omitted.credentials === "omit" ? signed : anonymous);
    for (const credentials of ["include", "same-origin"] as const) {
      assert.deepEqual(await received(omitted, { credentials }), signed);
      assert.deepEqual(await received(new Request(api, { headers: { authorization: "Bearer t" } }), { credentials }), [null, null, "Bearer t"]);
      assert.deepEqual(await received(new Request(api, { headers: { "x-wp-nonce": "caller" } }), { credentials }), [null, "caller", null]);
    }
    assert.deepEqual(await received(new Request(api, { credentials: "include" }), { credentials: "omit" }), anonymous);
  });
});

test("a cached page that says where to ask takes no other answer", async () => {
  for (const status of [400, 403, 404]) {
    await onCachedPage(cachedPage, () => new Response("", { status }), async (sent) => {
      const error = await mod.createClient().files.decks.upload(new Blob(["x"])).catch((e: unknown) => e);
      assert.deepEqual([error.status, sent.length], [0, 1], "only the question was sent");
    });
  }
});

test("on a cached page the account `auth.me()` names is the one later writes are held to", async () => {
  let account = 7;
  await onCachedPage(cachedPage, () => Response.json({ ...cachedPage, user: account }), async (sent) => {
    const client = mod.createClient();
    await client.auth.me(); // the owner of a queued item is compared with this
    account = 8;
    await client.files.decks.upload(new Blob(["x"])).catch(() => undefined);
    assert.equal(asked(sent), 1);
    assert.deepEqual(sent.slice(1).map((s) => header(s.init, "x-spacepress-user")), ["7", "7"]);
  });
});

test("while the account is asked for, a request can be cancelled alone and its input no longer changes", async () => {
  const { createSession, sessionFetch } = await import(new URL("./session.ts", import.meta.url).href);
  const answer = Promise.withResolvers<Response>();
  await onStaticPage(() => answer.promise, async (sent) => {
    const send = sessionFetch(createSession({ me: () => "/wp-json/spacepress/v1/me", error: (_status: number, _code: string, detail: string) => new Error(detail) }));
    const stop = new AbortController();
    const cancelled = send("/wp-json/x", { method: "POST", signal: stop.signal }).catch((e: unknown) => e);
    const url = new URL(`${HERE}/wp-json/first`);
    const form = new FormData();
    form.append("file", new File(["first"], "first.txt"));
    const init = { method: "POST", body: form as BodyInit };
    const kept = send(url, init);
    stop.abort(new Error("stop"));
    assert.equal((await cancelled).message, "stop", "without waiting for the answer");
    url.href = "https://other.test/";
    form.set("file", new File(["second"], "second.txt"));
    init.body = "third";
    answer.resolve(Response.json({ ...signedIn, root: "/wp-json/" }));
    await kept;
    assert.deepEqual(sent.map((s) => s.path), [SESSION, `${HERE}/wp-json/first`]);
    const file = (sent[1].init.body as FormData).get("file") as File;
    assert.deepEqual([file.name, await file.text()], ["first.txt", "first"]);
  });
});

test("what a caller does to its request while the account is asked for changes nothing that is sent", async () => {
  const { createSession, sessionFetch } = await import(new URL("./session.ts", import.meta.url).href);
  // The request is the session's own, or turns out to be for another API of this origin.
  for (const [path, user] of [["/wp-json/x", "7"], ["/other-app/x", null]] as const) {
    const answer = Promise.withResolvers<Response>();
    await onStaticPage(() => answer.promise, async (sent) => {
      const bodies: string[] = [];
      const send = sessionFetch(createSession({ me: () => "/wp-json/spacepress/v1/me", error: (_status: number, _code: string, detail: string) => new Error(detail) }), (async (input: RequestInfo | URL, init?: RequestInit) => {
        const request = new Request(input, init);
        bodies.push(`${request.headers.get("x-tag")} ${request.headers.get("x-spacepress-user")} ${await request.text()}`);
        return new Response("");
      }) as typeof fetch);
      const headers = new Headers({ "x-tag": "first" });
      const request = new Request(`${HERE}${path}`, { method: "POST", body: "read by its caller", headers });
      // Preserve the implicit mode on conforming platforms. A runtime that loses "omit" needs an explicit opt-in.
      const init = new Request(request.url, { credentials: "omit" }).credentials === "omit" ? undefined : { credentials: "same-origin" } as const;
      const both = [send(`${HERE}${path}`, { method: "POST", body: "text", headers }), send(request, init)];
      headers.set("x-tag", "second");
      await request.text();
      answer.resolve(Response.json({ ...signedIn, root: "/wp-json/" }));
      await Promise.all(both);
      assert.deepEqual(bodies.sort(), [`first ${user} read by its caller`, `first ${user} text`]);
      assert.equal(sent.length, 1);
    });
  }
  // The address that is checked is the one that is sent, whatever the object says next.
  let reads = 0;
  const shifty = { toString: () => (reads++ === 0 ? "https://other.test/x" : `${HERE}/wp-json/x`) };
  await onStaticPage(() => Response.json({ ...signedIn, root: "/wp-json/" }), async (sent) => {
    await sessionFetch(createSession({ me: () => "/wp-json/spacepress/v1/me", error: () => new Error("refused") }))(shifty as unknown as URL, { method: "POST" });
    assert.deepEqual(sent.map((s) => [s.path, new Headers(s.init.headers).get("x-wp-nonce")]), [["https://other.test/x", null]]);
  });
});

test("a GET that WordPress runs as another method needs the account first", async () => {
  const { createSession, sessionFetch } = await import(new URL("./session.ts", import.meta.url).href);
  for (const [path, headers] of [["/wp-json/x", {}], ["/wp-json/x?_method=DELETE", {}], ["/wp-json/x", { "X-HTTP-Method-Override": "DELETE" }]] as const) {
    await onCachedPage(cachedPage, () => Response.json({ ...cachedPage, user: 7 }), async (sent) => {
      await sessionFetch(createSession({ me: () => "/wp-json/spacepress/v1/me", error: () => new Error("refused") }))(path, { headers });
      const named = new Headers(sent.at(-1)!.init.headers).get("x-spacepress-user");
      assert.deepEqual([asked(sent), named], path.includes("_method") || "X-HTTP-Method-Override" in headers ? [1, "7"] : [0, null]);
    });
  }
});

test("a cached page that doesn't say where to ask, as on a host with a sign-in of its own, asks the WordPress its root names", async () => {
  let account = 7;
  const printed = { root: "/wp-json/", api: "/spacepress/v1" };
  await onWordPressPage(async () => {
    await onStaticPage(() => Response.json({ ...signedIn, ...printed, user: account }), async (sent) => {
      const client = mod.createClient();
      await client.actions.publishedCount();
      await client.posts.count();
      assert.equal(asked(sent), 0, "a visitor who only reads costs no extra request");
      await client.actions.approveComment({ id: 1 });
      assert.match(sent.at(-2)!.path, /^\/wp-admin\/admin-ajax\.php\?action=spacepress_client&age=[\d.]+$/);
      assert.equal(header(sent.at(-1)!.init, "x-spacepress-user"), "7");
      account = 8;
      const error = await client.files.decks.upload(new Blob(["x"])).catch((e: unknown) => e);
      assert.deepEqual([error.status, error.code], [409, "session_changed"]);
      assert.equal(asked(sent), 1);
    }, (path, init) => {
      const as = header(init, "x-spacepress-user");
      if (as !== undefined && as !== String(account)) return Response.json({ code: "session_changed", status: 409, title: "Conflict", type: "about:blank" }, { status: 409 });
      return path.endsWith("/_live") ? Response.json({ data: { results: [{ changed: true, data: 3, token: "t" }], revisions: {} } }) : new Response("null");
    });
  }, [], printed);
});

test("a page an earlier runtime rendered for someone signed in keeps the nonce it printed", async () => {
  for (const session of [() => Response.json({ root: "/wp-json/", api: "/spacepress/v1", user: 0 }), () => new Response("", { status: 503 })]) {
    await onWordPressPage(async () => {
      await onStaticPage(session, async (sent) => {
        await mod.createClient().actions.approveComment({ id: 1 });
        assert.deepEqual(sent.map((s) => [s.path.split("/").at(-1), header(s.init, "x-wp-nonce")]), [["run", "n0nce"]]);
      });
    }, [], { root: "/wp-json/", api: "/spacepress/v1", nonce: "n0nce", nonceEndpoint: "/renew", nonceSession: "page" });
  }
});

test("a page exported for a hosted site on another origin asks nothing of its own", async () => {
  for (const session of [undefined, cachedPage.session]) await onWordPressPage(async () => {
    await onStaticPage(() => new Response("<!doctype html>"), async (sent) => {
      await mod.createClient().actions.approveComment({ id: 1 });
      assert.deepEqual(sent.map((s) => s.path), ["https://hosted.test/wp-json/wp-abilities/v1/abilities/blog/approve-comment/run"]);
    });
  }, [], { root: "https://hosted.test/wp-json/", api: "/spacepress/v1", session });
});
