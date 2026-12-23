// Values Node kept between requests. PHP forgets them, so a limit or a used-code list built on one must be
// refused. The second table looks similar and must still convert.
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { plan } from '../lib/import/index.mjs';

const h = (b) => `export default async function h(req, res) { ${b} }`;
const bad = {
 klass: ['class L { constructor() { this.hits = {}; } check(k) { this.hits[k] = (this.hits[k] || 0) + 1; return this.hits[k] < 3; } } const l = new L(); ' + h('if (!l.check(req.headers.a)) return res.status(429).end(); res.json(1);')],
 factory: ['import { limiter } from "../../lib/l"; const l = limiter(); ' + h('if (!l.check("a")) return res.status(429).end(); res.json(1);'), 'export function limiter() { const hits = new Map(); return { check(k) { const n = (hits.get(k) || 0) + 1; hits.set(k, n); return n < 3; } }; }'],
 alias: ['const hits = {}; ' + h('const r = hits.a ??= { n: 0 }; r.n++; if (r.n > 2) return res.status(429).end(); res.json(1);')],
 orPush: ['const hits = {}; ' + h('const l = hits.a || (hits.a = []); l.push(1); if (l.length > 2) return res.status(429).end(); res.json(1);')],
 closure: ['const up = (() => { let n = 0; return () => ++n; })(); ' + h('if (up() > 2) return res.status(429).end(); res.json(1);')],
 helper: ['const hits = {}; const bump = (o, k) => { o[k] = (o[k] || 0) + 1; return o[k]; }; ' + h('if (bump(hits, "a") > 2) return res.status(429).end(); res.json(1);')],
 usedCode: ['const codes = [{ code: "x", used: false }]; ' + h('const c = codes.find((i) => i.code === "x"); if (!c || c.used) return res.status(401).end(); c.used = true; res.json("s");')],
 flag: ['let used = false; ' + h('if (used) return res.status(410).end(); if (!used) used = true; res.json("s");')],
 destructure: ['const s = { hits: [] }; ' + h('const { hits } = s; hits.push(1); res.json(hits.length);')],
 assign: ['const s = { n: 0 }; ' + h('Object.assign(s, { n: s.n + 1 }); res.json(s.n);')],
 each: ['const l = [{ n: 0 }]; ' + h('l.forEach((i) => { i.n += 1; }); res.json(l[0].n);')],
 forOf: ['const l = [{ n: 0 }]; ' + h('for (const i of l) i.n += 1; res.json(l[0].n);')],
 index: ['const l = [0]; ' + h('l[0]++; res.json(l[0]);')],
 fnProp: ['function f() {} f.n = 0; ' + h('f.n++; res.json(f.n);')],
 ns: ['import * as s from "../../lib/l"; ' + h('s.hits.push(1); res.json(s.hits.length);'), 'export const hits = [];'],
 mapGet: ['const m = new Map([["a", { n: 0 }]]); ' + h('const r = m.get("a"); r.n += 1; res.json(r.n);')],
 ownGet: ['const s = { n: 0, get() { this.n += 1; return this.n; } }; ' + h('res.json(s.get());')],
 staticN: ['class C { static n = 0; } ' + h('C.n++; res.json(C.n);')],
 privateN: ['class C { #n = 0; up() { return ++this.#n; } } const c = new C(); ' + h('res.json(c.up());')],
 inherit: ['class B { n = 0; up() { this.n++; return this.n; } } class C extends B {} const c = new C(); ' + h('res.json(c.up());')],
 getter: ['import { all } from "../../lib/l"; ' + h('all().push(1); res.json(all().length);'), 'const hits = []; export const all = () => hits;'],
 globalN: [h('globalThis.n = (globalThis.n || 0) + 1; res.json(globalThis.n);')],
 lru: ['import { LRUCache } from "lru-cache"; const c = new LRUCache({ max: 5 }); ' + h('const n = (c.get("a") || 0) + 1; c.set("a", n); res.json(n);')],
 wrapper: ['import { limit } from "../../lib/l"; export default limit((q, r) => r.json(1));', 'export const limit = (f) => { let n = 0; return (q, r) => { n += 1; return n > 2 ? r.status(429).end() : f(q, r); }; };'],
 throughRef: ['const box = { list: [] }; const pick = (b) => b.list; ' + h('const l = pick(box); l.unshift(1); res.json(l.length);')],
 spreadIn: ['const list = [{ n: 0 }]; ' + h('const c = [...list]; c[0].n++; res.json(c[0].n);')],
 destrAssign: ['let a = 0, b = 1; ' + h('[a, b] = [b, a + b]; res.json(a);')],
 entries: ['const conf = { a: { n: 1 } }; ' + h('for (const [k, v] of Object.entries(conf)) v.n++; res.json(conf.a.n);')],
 shallow: ['const conf = { a: { b: 1 } }; ' + h('const c = { ...conf }; c.a.b++; res.json(c.a.b);')],
 nested: ['const wrap = (x) => ({ x: { y: x } }); const s = { n: 0 }; ' + h('const w = wrap(s); w.x.y.n++; res.json(s.n);')],
 seen: ['const seen = {}; ' + h('if (seen.x) return res.status(409).end(); seen.x = true; res.json(1);')],
 reset: ['let left = { n: 3 }; ' + h('if (!left) return res.status(429).end(); left = null; res.json(1);')],
 earlyFlag: ['let used; ' + h('if (used) return res.status(410).end(); used = req.query.code; res.json(1);')],
 param: ['const seen = new Set(); const once = (s, id) => s.has(id) ? false : (s.add(id), true); ' + h('if (!once(seen, "a")) return res.status(409).end(); res.json(1);')],
 later: ['let hits; ' + h('if (!hits) hits = new Map(); hits.set("a", 1); res.json(hits.size);')],
};
const good = {
 constant: ['const KEY = "abc"; ' + h('res.json(KEY.charAt(1) + KEY.normalize());')],
 lazy: ['let db; const get = () => { if (!db) db = { a: 1 }; return db; }; let c; const d = () => (c ??= [1]); ' + h('res.json([get(), d()]);')],
 sortCopy: ['const posts = [{ d: 2 }, { d: 1 }]; ' + h('res.json([...posts].sort((a, b) => a.d - b.d));')],
 sortSame: ['const posts = [{ d: 2 }, { d: 1 }]; ' + h('res.json(posts.sort((a, b) => a.d - b.d));')],
 filterPush: ['const posts = [1, 2]; ' + h('const l = posts.filter((p) => p > 1); l.push(3); res.json(l);')],
 reduce: ['const posts = [{ id: 1 }]; ' + h('res.json(posts.reduce((all, p) => { all[p.id] = p; return all; }, {}));')],
 local: ['const make = () => { const o = {}; o.a = 1; return o; }; ' + h('const o = make(); o.b = 2; const l = []; l.push(o); res.json(l);')],
 loadFill: ['const table = {}; for (const k of ["a", "b"]) table[k] = k; ' + h('res.json(table);')],
 factoryFill: ['const make = () => { const o = {}; o.a = 1; return o; }; const t = make(); ' + h('res.json(t);')],
 mapCopy: ['const posts = [{ a: 1 }]; ' + h('const out = posts.map((p) => ({ ...p })); out[0].b = 1; out.push(1); res.json(out);')],
 classRead: ['class G { constructor(n) { this.n = n; } hi() { return "hi " + this.n; } } const g = new G("a"); ' + h('res.json(g.hi());')],
 perRequest: ['class Q { constructor() { this.p = []; } add(x) { this.p.push(x); return this; } } ' + h('const q = new Q(); q.add(1); res.json(q.p);')],
 deepCopy: ['const conf = { a: { b: 1 } }; ' + h('const c = { ...conf.a }; c.b = 2; const e = Object.entries(conf); e[0][0] = "z"; res.json([c, e.length]);')],
 response: ['const HEAD = { a: "1" }; ' + h('for (const k of Object.keys(HEAD)) res.setHeader(k, HEAD[k]); res.json(1);')],
 mongoose: ['let cached = global.db; if (!cached) { cached = global.db = { conn: null, promise: null }; } import m from "mongoose"; async function get() { if (cached.conn) return cached.conn; if (!cached.promise) { cached.promise = m.connect("x").then((v) => v); } try { cached.conn = await cached.promise; } catch (e) { cached.promise = null; throw e; } return cached.conn; } ' + h('await get(); res.json(1);')],
 couch: ['import c from "couchbase"; let conn; async function get() { if (conn) { return conn; } conn = await c.connect("x"); return conn; } ' + h('await get(); res.json(1);')],
 opts: ['const opts = { path: "/" }; const cookie = (o) => { const v = { ...o }; v.maxAge = 1; return JSON.stringify(v); }; ' + h('res.json(cookie(opts));')],
 body: ['const allowed = ["a"]; ' + h('const b = {}; for (const k of allowed) b[k] = req.query[k]; b.x = 1; res.json(b);')],
};

test('a handler that counts on a value from an earlier request is refused, and no other', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'spacepress-import-kept-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const [table, refused] of [[bad, true], [good, false]]) for (const [name, [api, lib]] of Object.entries(table)) await t.test(name, async () => {
    const dir = join(root, name);
    const files = { 'package.json': '{"dependencies":{"next":"16.0.0","react":"19.0.0"}}', 'pages/index.js': 'export default function P() { return <p>x</p>; }', 'pages/api/x.js': api, ...(lib ? { 'lib/l.js': lib } : {}) };
    for (const [file, text] of Object.entries(files)) { await mkdir(dirname(join(dir, file)), { recursive: true }); await writeFile(join(dir, file), text); }
    const reasons = plan(dir).blocks.map(({ reason }) => reason);
    if (refused) assert.ok(reasons.some((reason) => reason.startsWith('this keeps a value between requests')), reasons.join('\n') || 'nothing was refused');
    else assert.deepEqual(reasons, []);
  });
});
