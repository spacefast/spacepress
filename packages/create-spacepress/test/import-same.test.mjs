// Runs API handlers twice in Node: as written, with each import given its extension, and as the
// importer converted them. Status, body and redirect must match with a flag on and off and with a header
// present and missing, unless the import refuses the handler. Compiled PHP has its own tests.
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { stripTypeScriptTypes } from 'node:module';
import { dirname, join, posix } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { plan } from '../lib/import/index.mjs';

const exec = promisify(execFile);
const next = fileURLToPath(new URL('../lib/import/files/next-api.js', import.meta.url));
const view = 'export default function P() { return null; }\n';
const h = (body) => `export default async function h(req, res) { ${body} }`;
/** Handlers the importer may refuse. Every other one must convert. */
const MAY_REFUSE = new Set(['nsPassed', 'nsDestructured', 'counter', 'door']);

const cases={
 envFlag:['import { ON } from "../../lib/c"; '+h('if (!ON) return res.status(403).end(); res.json(1);'),{'lib/c.js':'export const ON = process.env.FLAG === "1";'}],
 shadow:['import { ON } from "../../lib/c"; '+h('const l = [1].map((ON) => ON); if (!ON) return res.status(403).end(); res.json(l);'),{'lib/c.js':'export const ON = process.env.FLAG === "1";'}],
 barrelStar:['import * as config from "../../lib"; import { ON } from "../../lib/c"; '+h('if (config.ON) return res.json("secret"); res.status(401).json(String(ON));'),{'lib/c.js':'export const ON = process.env.FLAG;','lib/index.js':'export * from "./c";'}],
 nsPassed:['import * as config from "../../lib/c"; const pick = (c) => c.ON; '+h('if (pick(config)) return res.json("secret"); res.status(401).end();'),{'lib/c.js':'export const ON = process.env.FLAG;'}],
 nsDestructured:['import * as config from "../../lib/c"; const { ON } = config; '+h('if (ON) return res.json("secret"); res.status(401).end();'),{'lib/c.js':'export const ON = process.env.FLAG;'}],
 nsExport:['import { c } from "../../lib"; '+h('if (c.ON) return res.json("secret"); res.status(401).end();'),{'lib/c.js':'export const ON = process.env.FLAG;','lib/index.js':'export * as c from "./c";'}],
 defaultObj:['import cfg from "../../lib/c"; '+h('if (cfg.ON) return res.json("secret"); res.status(401).end();'),{'lib/c.js':'const ON = process.env.FLAG; export default { ON };'}],
 unusedCheck:['import { x } from "../../lib/check"; '+h('res.json(1);'),{'lib/check.js':'if (!process.env.FLAG) throw new Error("no"); export const x = 1;'}],
 deepCheck:['import { d } from "../../lib/a"; '+h('res.json(d());'),{'lib/a.js':'export { d } from "./b";','lib/b.js':'import "./check"; export const d = () => 1;','lib/check.js':'if (!process.env.FLAG) throw new Error("no");'}],
 resultCheck:['import { ok } from "../../lib/l"; const _ = ok(); '+h('res.json(1);'),{'lib/l.js':'export function ok() { if (!process.env.FLAG) throw new Error("no"); return 1; }'}],
 mapCheck:['const need = (n) => { if (!process.env[n]) throw new Error(n); return 1; }; const all = ["FLAG"].map(need); '+h('res.json(1);'),{}],
 iifeCheck:['(() => { if (!process.env.FLAG) throw new Error("x"); })(); '+h('res.json(1);'),{}],
 door:['import { open } from "../../lib/door"; import { ready } from "../../lib/setup"; '+h('if (open()) return res.json("secret"); res.status(401).end();'),{'lib/door.js':'let shut = false; export const open = () => !shut; export function close() { shut = true; }','lib/setup.js':'import { close } from "./door"; export const ready = close();'}],
 wrapDefault:['const withAuth = (f) => (q, r) => q.headers.a ? f(q, r) : r.status(401).json("no"); function inner(q, r) { r.json("secret"); } const handler = withAuth(inner); export default handler;',{}],
 wrapDirect:['import { withAuth } from "../../lib/w"; export default withAuth((q, r) => r.json("secret"));',{'lib/w.js':'export const withAuth = (f) => (q, r) => q.headers.a ? f(q, r) : r.status(401).json("no");'}],
 wrapBarrel:['export { default } from "../../lib/h";',{'lib/h.js':'const guard = (f) => (q, r) => q.headers.a ? f(q, r) : r.status(401).end(); export default guard((q, r) => r.json("secret"));'}],
 defaults:['import { ON } from "../../lib/c"; '+h('const f = (v = ON) => v; const { w = ON } = {}; if (!f() || !w) return res.status(403).end(); res.json(1);'),{'lib/c.js':'export const ON = process.env.FLAG === "1";'}],
 template:['import { N } from "../../lib/c"; '+h('res.json(`${N}-${{ N }.N}-${[N]}`);'),{'lib/c.js':'export const N = process.env.FLAG;'}],
 patterns:['import { a, r, s } from "../../lib/c"; '+h('res.json([a, r, s]);'),{'lib/c.js':'const L = "z"; export const { a = L, ...r } = { b: 1, c: process.env.FLAG }; export let [, s] = [1, 2]; s += 1;'}],
 counter:['import { up, n } from "../../lib/c"; '+h('up(); up(); res.json([up(), n]);'),{'lib/c.js':'export let n = 0; export function up() { n += 1; return n; }'}],
 klass:['import { K, base } from "../../lib/c"; class M extends K { t() { return super.t() + 1; } } '+h('res.json([new M(2).t(), base]);'),{'lib/c.js':'export const base = Number(process.env.FLAG ?? 5); export class K { constructor(n) { this.n = n; } t() { return this.n * base; } }'}],
 staticEnv:['class C { static on = process.env.FLAG; } '+h('if (!C.on) return res.status(403).end(); res.json(1);'),{}],
 circular:['import { a } from "../../lib/a"; '+h('res.json(a());'),{'lib/a.js':'import { b } from "./b"; export const NAME = "a" + (process.env.FLAG ?? ""); export const a = () => b();','lib/b.js':'import { NAME } from "./a"; export const b = () => NAME + "b";'}],
 order:['import "../../lib/one"; import { log } from "../../lib/log"; import "../../lib/two"; '+h('res.json(log);'),{'lib/log.js':'export const log = [];','lib/one.js':'import { log } from "./log"; log.push("one");','lib/two.js':'import { log } from "./log"; log.push("two");'}],
 twice:[h('if (!req.headers.a) res.status(401).json("no"); res.status(200).json("secret");'),{}],
 lateStatus:[h('res.statusCode = 401; res.end("no"); res.statusCode = 200;'),{}],
 reason:[h('res.writeHead(302, "Found", { Location: "/x" }); res.end();'),{}],
 name:['const state = "mine"; const load1 = 2; const main = 3; const run = 4; '+h('res.json([state, load1, main, run, process.env.FLAG ?? null]);'),{}],
 later:['const g = () => later; const later = process.env.FLAG ?? "none"; '+h('res.json(g());'),{}],
 func:['import { f } from "../../lib/c"; '+h('res.json([f(3), f.name]);'),{'lib/c.js':'export function f(n) { return n ? n + f(n - 1) : 0; }'}],
 reassigned:['import { get } from "../../lib/c"; '+h('res.json(get()());'),{'lib/c.js':'export let fn = () => "old"; export const get = () => fn; fn = () => "new";'}],
 multi:['import x, { ON as flag, default as y } from "../../lib/c"; '+h('if (!flag) return res.status(403).json([x, y]); res.json([x, y]);'),{'lib/c.js':'export const ON = process.env.FLAG; export default "d";'}],
 commaDecl:['const a = 1, b = process.env.FLAG, c = b ? "on" : "off"; '+h('res.json([a, c]);'),{}],
 tryTop:['let ok = false; try { if (!process.env.FLAG) throw 1; ok = true; } catch (e) { ok = "caught"; } '+h('res.json(ok);'),{}],
 comma:['const bump = () => 1; export const OPEN = (bump(), process.env.FLAG === "1"); '+h('if (!OPEN) return res.status(403).end(); res.json(1);'),{}],
 passes:['import { list } from "../../lib/c"; import "../../lib/d"; '+h('res.json(list);'),{'lib/c.js':'export const list = [process.env.FLAG ?? null];','lib/d.js':'import { list } from "./c"; list.push("d");'}],
 label:['const on = process.env.FLAG; '+h('on: for (;;) { break on; } const o = { on: 1 }; res.json([o.on, on ?? null]);'),{}],
};
/** The original gets this enum as tsc writes it, because Node can't. */
const ENUM = ['enum Role { Guest = 1 << 0, Member, Admin = 1 << 3, Top = Admin }', 'const Role: any = { 1: "Guest", 2: "Member", 8: "Top", Guest: 1, Member: 2, Admin: 8, Top: 8 };'];
const tsCases={
 enumFlags:'ENUM export default function h(req: any, res: any) { const have: number = req.headers.a ? Role.Admin : Role.Member; if (have < Role.Top) return res.status(403).json(Role[have]); res.json(Role[have]); }',
 thisParam:'function who(this: { n: string }, b?: number): string { return this.n + (b ?? "") } export default function h(req: any, res: any) { res.json(who.call({ n: "x" }, 2 as number)); }',
 asi:'const a = "k"\ninterface A { x: 1 }\n;[1].map(String)\nexport default function h(req: any, res: any) { res.json(a) }',
 klass:'abstract class B<T> { protected x?: number = 1; abstract go(): T; run(): T { return this.go()!; } } class C extends B<number> implements Object { readonly k = 2; go() { return ((this.k)) as number + this.x!; } } export default function h(req: any, res: any) { res.json(new C().run() satisfies number); }',
 overload:'function f(a: string): string; function f(a: number): number; function f(a: any) { return a; } type F = typeof f; const g = <T,>(x: T): T => x; export default function h(req: any, res: any) { res.json([f(1), g<string>("a")]); }',
};
for(const [n,t] of Object.entries(tsCases)) cases['ts:'+n]=[t,{},'ts'];


/** The app's own files, which Node can run once each import names a file and types are gone. */
async function original(dir, files) {
  const has = new Set(files);
  for (const file of files) {
    let text = await readFile(join(dir, file), 'utf8');
    text = text.replace(/"(\.\.?\/[^"]+)"/g, (all, path) => { const at = posix.join(posix.dirname(file), path); const found = [`${at}.js`, `${at}/index.js`].find((name) => has.has(name)); return found ? JSON.stringify(`${path}${found.slice(at.length)}`) : all; });
    if (file.endsWith('.ts')) text = stripTypeScriptTypes(text.replace(ENUM[0], ENUM[1]));
    await writeFile(join(dir, file.replace(/\.ts$/, '.js')), text);
  }
  await writeFile(join(dir, 'old.mjs'), 'export { default as run } from "./pages/api/x.js"; export const load = undefined;');
}

const RUN = (file) => `import { answer } from ${JSON.stringify(next)}; const headers = JSON.parse(process.argv[2]);
const request = { query: { entries: () => [], getAll: () => [] }, params: {}, headers, body: "", method: "GET", url: "/" };
const { log } = console; console.error = console.log = () => {};
let out; try { const m = await import(${JSON.stringify(file)}); const made = JSON.parse(await answer(m.run, request, [], m.load)); out = [made.status, made.body, made.headers.location]; } catch { out = [500, "Internal Server Error", undefined]; }
log(JSON.stringify(out)); process.exit(0);`;

test('converted API handlers answer as the originals did', { concurrency: 6 }, async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'spacepress-import-same-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await Promise.all(Object.entries(cases).map(([name, [api, extra, ext = 'js']]) => t.test(name, async () => {
    const dir = join(root, name.replace(':', '-'));
    const put = async (file, text) => { await mkdir(dirname(join(dir, file)), { recursive: true }); await writeFile(join(dir, file), text); };
    for (const [file, text] of Object.entries({ 'package.json': '{"type":"module","dependencies":{"next":"16.0.0","react":"19.0.0"}}', 'pages/index.js': view, [`pages/api/x.${ext}`]: api.replace('ENUM', ENUM[0]), ...extra })) await put(file, text);
    const state = plan(dir);
    if (state.blocks.length) { assert.ok(MAY_REFUSE.has(name), state.blocks[0].reason); return; }
    for (const [file, text] of state.files) if (file.startsWith('sp/components/data/')) await put(file, text);
    // The route's own imports, as plain JavaScript.
    const lines = [...state.files.get('sp/app/api/x/route.ts').matchAll(/import \{ ([^}]*\b(?:as run|as load)\b[^}]*) \} from "([^"]+)"/g)].map(([, names, path]) => `export { ${names} } from ${JSON.stringify(join(dir, 'sp/app/api/x', path))};`);
    await put('new.mjs', lines.join('\n') + (/as load/.test(lines.join()) ? '' : '\nexport const load = undefined;'));
    await original(dir, [`pages/api/x.${ext}`, ...Object.keys(extra)]);
    for (const which of ['old', 'new']) await put(`${which}-run.mjs`, RUN(join(dir, `${which}.mjs`)));
    for (const env of [{}, { FLAG: '1' }]) for (const headers of [{}, { a: '1' }]) {
      const [was, now] = await Promise.all(['old', 'new'].map(async (which) => JSON.parse((await exec(process.execPath, [join(dir, `${which}-run.mjs`), JSON.stringify(headers)], { env: { PATH: process.env.PATH, ...env } })).stdout)));
      assert.deepEqual(now, was, `${name} with ${JSON.stringify({ env, headers })}`);
    }
  })));
});

// What Next.js 16.4.5's own next/server gives for each proxy, for the request below.
const asked = { method: 'GET', url: 'https://site.test/a%20b/c?q=x%20y&q=z', headers: { accept: 'text/html', cookie: 'k=v%20w; k2=a=b; bad=%zz; flag', 'x-one': '1', host: 'site.test' }, body: '' };
const proxies = {
  nothing: [() => undefined, null],
  next: [(_q, { NextResponse }) => NextResponse.next(), { requestCookies: {}, headers: [] }],
  cookies: [(_q, { NextResponse }) => { const r = NextResponse.next({ headers: { 'x-a': '1' } }); r.cookies.set('a', 'b c;é', { httpOnly: true, sameSite: 'lax', path: '/x', secure: true, domain: 'a.test' }); r.cookies.delete('gone'); r.headers.append('X-A', '2'); return r; },
    { requestCookies: { a: 'b c;é', gone: '' }, headers: [['x-a', '1, 2'], ['set-cookie', 'a=b%20c%3B%C3%A9; Path=/x; Domain=a.test; Secure; HttpOnly; SameSite=lax'], ['set-cookie', 'gone=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT']] }],
  passed: [(q, { NextResponse }) => { q.cookies.set('new', 'v v'); const h = new Headers(q.headers); h.set('x-theme', 'dark'); h.delete('accept'); return NextResponse.next({ request: { headers: h } }); },
    { requestCookies: {}, headers: [], requestHeaders: { cookie: 'k=v%20w; k2=a%3Db; flag=true; new=v%20v', host: 'site.test', 'x-one': '1', 'x-theme': 'dark' } }],
  // A proxy made of several checks asks a response what it is by its headers.
  chained: [(q, { NextResponse }) => { const out = NextResponse.next(); if (!out.headers.get('x-middleware-next')) return out; return NextResponse.redirect(new URL('/login', q.url)); }, { status: 307, headers: [['location', 'https://site.test/login']], body: '' }],
  chosen: [(q, { NextResponse }) => { const out = NextResponse.rewrite(new URL('/login', q.url)); return out.headers.get('x-middleware-rewrite') ? out : NextResponse.next(); }, { requestCookies: {}, headers: [], rewrite: 'https://site.test/login' }],
  byHand: [(_q, { NextResponse }) => new NextResponse(null, { headers: { 'x-middleware-next': '1', 'x-a': 'b' } }), { requestCookies: {}, headers: [['x-a', 'b']] }],
  located: [(_q, { NextResponse }) => { const out = NextResponse.next(); out.headers.set('location', '/login'); return out; }, { status: 200, headers: [['location', '/login']], body: '' }],
  redirect: [(q, { NextResponse }) => NextResponse.redirect(new URL(`/login?from=${encodeURIComponent(q.nextUrl.pathname)}`, q.url)), { status: 307, headers: [['location', 'https://site.test/login?from=%2Fa%2520b%2Fc']], body: '' }],
  clone: [(q, { NextResponse }) => { const u = q.nextUrl.clone(); u.pathname = '/other'; u.searchParams.set('a', 'b c'); return NextResponse.rewrite(u); }, { requestCookies: {}, headers: [], rewrite: 'https://site.test/other?q=x+y&q=z&a=b+c' }],
  json: [(_q, { NextResponse }) => NextResponse.json({ e: 1 }, { status: 401 }), { status: 401, headers: [['content-type', 'application/json']], body: '{"e":1}' }],
  plain: [() => new Response('no', { status: 451, headers: [['set-cookie', 'q=1; Path=/']] }), { status: 451, headers: [['content-type', 'text/plain;charset=UTF-8'], ['set-cookie', 'q=1; Path=/']], body: 'no' }],
  reads: [(q, { NextResponse }) => NextResponse.json([q.nextUrl.pathname, q.nextUrl.search, q.headers.get('X-One'), q.headers.get('no'), q.cookies.get('k')?.value, q.cookies.size, `${q.nextUrl}`]), { status: 200, headers: [['content-type', 'application/json']], body: '["/a%20b/c","?q=x%20y&q=z","1",null,"v w",3,"https://site.test/a%20b/c?q=x%20y&q=z"]' }],
};
test('a proxy gets from next/server\'s stand-in what Next.js gives it', async (t) => {
  const { answer, ...server } = await import('../lib/import/files/next-proxy.js');
  for (const [name, [run, expected]] of Object.entries(proxies)) await t.test(name, async () => assert.deepEqual(JSON.parse(await answer((request) => run(request, server), asked)), expected));
  // A check that asks for something missing must end the request, never let it go on.
  for (const run of [(q) => q.ip, (q) => q.geo, (_q, { NextResponse }) => NextResponse.redirect('/login'), () => 'text', () => { throw new Error('no'); }]) await assert.rejects(async () => answer((request) => run(request, server), asked));
});

// Answers from next/server 16.4.5 for the same calls.
test('copies of a request and new ones from it are requests of their own, as in Next.js', async () => {
  const { NextRequest, NextResponse } = await import('../lib/import/files/next-proxy.js');
  const cases = {
    copies: [async (q) => { const c = q.clone(); c.headers.set('x-one', 'changed'); c.headers.delete('cookie'); return [q.headers.get('x-one'), q.cookies.get('k').value, c.headers.get('x-one'), c.cookies === undefined, c.nextUrl === undefined, (await c.json()).a, c.bodyUsed, q.bodyUsed, await q.text(), q.bodyUsed]; }, ['1', 'v', 'changed', true, true, 1, true, false, '{"a":1}', true]],
    twice: [async (q) => { await q.text(); const out = []; for (const f of [() => q.text(), () => q.clone(), () => new NextRequest(q)]) try { await f(); out.push('fine'); } catch (e) { out.push(e.name); } return out; }, ['TypeError', 'TypeError', 'TypeError']],
    again: [async (q) => { const n = new NextRequest(q, { headers: { 'x-two': '2' } }); n.headers.set('x-one', 'n'); return [n.method, n.url, n.headers.get('x-two'), n.cookies.size, q.headers.get('x-one'), await n.text()]; }, ['POST', 'https://site.test/a?q=1', '2', 0, '1', '{"a":1}']],
    other: [async (q) => { const n = new NextRequest(new URL('/b', q.url), q); n.headers.set('x-one', 'n'); return [n.method, n.nextUrl.pathname, n.cookies.get('k').value, q.headers.get('x-one'), await n.text()]; }, ['POST', '/b', 'v', '1', '{"a":1}']],
    answered: [() => { const r = NextResponse.next({ headers: { 'x-a': '1' } }); const c = r.clone(); c.headers.set('x-a', '2'); return [r.headers.get('x-a'), c.headers.get('x-middleware-next'), c.cookies === undefined]; }, ['1', '1', true]],
  };
  for (const [name, [run, expected]] of Object.entries(cases)) assert.deepEqual(await run(new NextRequest('https://site.test/a?q=1', { method: 'POST', body: '{"a":1}', headers: { cookie: 'k=v', 'x-one': '1', host: 'site.test' } })), expected, name);
});

test('nextUrl writes an address as Next.js does', async () => {
  const { NextRequest, NextURL } = await import('../lib/import/files/next-proxy.js');
  const from = (start, change = () => {}) => { const url = new NextURL(start); change(url); return url.toString(); };
  // From next/server 16.4.5.
  const cases = [
    [from('http://127.0.0.1:3000/a?#'), 'http://localhost:3000/a'], [from('http://[::1]/a'), 'http://localhost/a'], [from('http://127.0.0.1.example/'), 'http://127.0.0.1.example/'],
    [from('https://u:p@site.test/a'), 'https://site.test/a'], [new NextURL('https://u:p@site.test/a').username, 'u'],
    [from('https://site.test/a', (url) => { url.pathname = '/b/'; }), 'https://site.test/b'], [from('https://site.test/a/', (url) => { url.pathname = '/b'; }), 'https://site.test/b/'], [from('https://site.test/', (url) => { url.pathname = '/b/'; }), 'https://site.test/b'],
    [new NextRequest('http://127.0.0.1:3000/a').url, 'http://localhost:3000/a'], [new NextRequest(new NextRequest('https://u:p@site.test/a?')).url, 'https://site.test/a'],
  ];
  for (const [i, [got, expected]] of cases.entries()) assert.equal(got, expected, String(i));
});

test('a visitor can\'t give a proxy the names by which its answer tells Next.js what to do', async () => {
  const { answer, NextResponse } = await import('../lib/import/files/next-proxy.js');
  const names = { 'x-middleware-next': '1', 'x-middleware-rewrite': '/members', 'x-middleware-override-headers': 'cookie', 'x-middleware-set-cookie': 'pass=1', 'x-middleware-redirect': '/', 'x-middleware-skip': '1', 'x-matched-path': '/open', 'x-now-route-matches': '1', 'x-nextjs-data': '1', 'x-next-resume-state-length': '1', 'next-resume': '1' };
  // Checks that hand the visitor's headers back.
  for (const deny of [(q) => new NextResponse('no', { status: 403, headers: q.headers }), (q) => new Response('no', { status: 403, headers: new Headers(q.headers) }), (q) => NextResponse.json({}, { status: 403, headers: q.clone().headers })]) {
    for (const [name, value] of Object.entries(names)) { const said = JSON.parse(await answer(deny, { ...asked, headers: { ...asked.headers, [name]: value } })); assert.deepEqual([said.status, said.rewrite, said.headers.some(([key]) => key === name)], [403, undefined, false], name); }
  }
  const seen = JSON.parse(await answer((q) => NextResponse.json([...q.headers.keys()]), { ...asked, headers: { ...asked.headers, ...names } }));
  assert.deepEqual(JSON.parse(seen.body), ['accept', 'cookie', 'host', 'x-one']);
});

test('a response\'s cookies and its set-cookie headers are one thing, as in Next.js, after every call', async () => {
  const { NextResponse } = await import('../lib/import/files/next-proxy.js');
  const { orders, run } = await import('./import/cookie-orders.mjs');
  // The first six digits of a SHA-256 for each order, from next/server 16.4.5.
  const next = await readFile(new URL('./import/cookie-orders.next.txt', import.meta.url), 'utf8');
  const all = orders(next.length / 6);
  for (const [i, order] of all.entries()) assert.equal(createHash('sha256').update(JSON.stringify(run(NextResponse, order))).digest('hex').slice(0, 6), next.slice(i * 6, i * 6 + 6), order.join(' '));
});
