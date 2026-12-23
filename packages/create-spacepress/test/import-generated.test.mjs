// Random handlers around one value that outlives a request. Each runs in Node twice: with one process for all
// requests, and with a fresh one for each request as in PHP. The importer may refuse any of them, but must never
// accept one that answers differently. SEED and COUNT run others.
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { plan } from '../lib/import/index.mjs';

let seed = Number(process.env.SEED ?? 7);
const COUNT = Number(process.env.COUNT ?? 300);
const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 8) / 0x7fffff; };
const pick = (l) => l[Math.floor(rnd() * l.length)]; const some = (p) => rnd() < p;
const places = [['let S;', 'S'], ['let S = null;', 'S'], ['const O = {};', 'O.s'], ['class C { static s; }', 'C.s'], ['const O = { s: null };', 'O.s'], ['let S;', 'S']];
const pure = ['{ a: 1 }', '{ a: 1 }', 'make()', '[1]', '"t"', 'new Map([["a", 1]])', 'await later()', 'await (await fetch("w")).json()'];
const odd = ['db.create({ a: 1 })', 'q', '{ q }', 'pre', 'note(out)', 'LIST.find((x) => x.id === q)', '(q ? { a: 1 } : null)', 'loc'];
const conds = ['q', 'q === "a"', '!q', 'on', 'loc', 'out.length'];
function program() {
  const [load, p] = pick(places); const v = some(0.75) ? pick(pure) : pick(odd);
  const wild = some(0.65); let n = 0;
  const test = () => pick([p, `!${p}`, `!${p}`, `${p}?.a`, `${p} === undefined`, `${p} == null`, `${p} && q`, `!${p} || q`, `typeof ${p} === "object"`]);
  const fill = () => pick([`${p} ??= ${v};`, `if (!${p}) ${p} = ${v};`, `if (!${p}) { ${p} = ${v}; }`, `${p} = ${p} || ${v};`, `${p} || (${p} = ${v});`, `!${p} && (${p} = ${v});`, `${p} = ${v};`, `if (!${p}) { const m = ${v}; ${p} = m; }`, `if (!${p}) { console.log(1); ${p} = ${v}; }`, ...(wild ? [`if (!${p}) { ${p} = ${v}; out.push("f"); }`, `if (!${p}) { ${p} = ${v}; loc = 1; }`, `if (!${p}) { ${p} = ${v}; await db.create({ b: 1 }); }`, `if (${p} == null) { ${p} = ${v}; } else { out.push("h"); }`, `${p} = null;`] : [])]);
  const read = () => pick([`out.push(${p});`, `out.push(${p}?.a);`, `if (${p}) out.push("s");`, `out.push(${p} ? 1 : 0);`, `loc = ${p};`, `out.push(!!${p});`, `for (const k in { ...${p} }) out.push(k);`, `const c${n++} = ${p}; out.push(typeof c${n - 1});`]);
  const call = (h) => pick([`await ${h}(q, out);`, `await ${h}(q, out);`, `out.push(await ${h}(q, out));`, `const r${n++} = await ${h}(q, out); out.push(r${n - 1} ? 1 : 0);`, ...(wild ? [`${h}(q, out).catch(() => {});`, `await ${h}(q, out).catch(() => { out.push("c"); });`, `if (await ${h}(q, out)) out.push("y");`, `await Promise.all([${h}(q, out), ${h}(q, out)]);`, `on && (await ${h}(q, out));`, `if (!(await ${h}(q, out))) return out.push("n");`] : [])]);
  const stmt = (d, hs, inFn) => {
    const x = rnd();
    if (x < 0.27) return fill(); if (x < 0.42) return read(); if (x < 0.62 && hs.length) return call(pick(hs));
    if (x < 0.68) return pick(['out.push("m");', 'await later();', 'loc = q;']);
    if (d <= 0) return inFn ? pick([`return ${p};`, 'return 1;', 'return;', `return ${p};`]) : 'out.push("e");';
    const b = () => block(d - 1, hs, inFn);
    if (x < 0.74 && inFn) return pick([`if (${p}) return ${p};`, `if (${p}) return;`, `if (${p}) return 1;`, `if (!${p}) { ${p} = ${v}; return ${p}; }`, `if (${p}) return { x: ${p} };`]);
    if (x < 0.82) return `if (${wild && some(0.5) ? test() : pick(conds)}) { ${b()} }${some(0.35) ? ` else { ${b()} }` : ''}`;
    if (x < 0.9) return `try { ${b()}${some(0.4) ? ' boom(q);' : ''} } catch { ${wild ? b() : 'out.push("x");'} }${some(0.2) ? ` finally { ${b()} }` : ''}`;
    if (x < 0.94) return `for (const i of [1, 2]) { ${b()}${some(0.2) ? ' break;' : ''} }`;
    return inFn ? pick([`return ${p};`, 'return true;', `return { x: ${p} };`, 'return;']) : read();
  };
  const block = (d, hs, inFn) => Array.from({ length: 1 + Math.floor(rnd() * 2.4) }, () => stmt(d, hs, inFn)).join(' ');
  const hs = []; const helpers = [];
  for (let i = 0; i < Math.floor(rnd() * 3); i++) { const name = `h${i}`; helpers.push(some(0.35) ? `const ${name} = async (q, out) => { const on = q === "b"; let loc; const pre = { a: 1 }; ${pick([`if (${p}) return ${p}; ${p} = ${v}; return ${p};`, `if (!${p}) { ${p} = ${v}; } return ${p};`, `return (${p} ??= ${v});`, `if (${p}) return; ${p} = ${v};`, `if (${p}) { return ${p}; } const m = ${v}; ${p} = m; return m;`])} };` : `const ${name} = async (q, out) => { const on = q === "b"; let loc; const pre = { a: 1 }; ${block(1, [...hs], true)} ${some(0.5) ? `return ${p};` : ''} };`); hs.push(name); }
  const body = `const q = req.query.q; const on = req.query.on; const out = []; let loc; const pre = { a: 1 }; ${block(2, hs, false)} ${some(0.5) ? read() : ''} res.json(out);`;
  return { load, helpers: helpers.join('\n'), body };
}
const lib = 'const LIST = [{ id: "a" }, { id: "b" }]; const make = () => ({ a: 1 }); const later = async () => ({ a: 1 }); const note = (o) => { o.push("n"); return { a: 1 }; }; const boom = (q) => { if (q !== "a") throw new Error("b"); };';
const asks = [{ q: 'a' }, { q: 'b' }, { q: 'a', on: '1' }, {}, { q: 'z', on: '1' }];
const orders = Array.from({ length: 6 }, (_, i) => Array.from({ length: 4 }, (_, j) => asks[(i + j * (i % 3 + 1)) % 5]));

/** Whether any order of requests gets other answers, or writes other rows, from one process than from fresh ones. */
async function differs(make) {
  const start = (rows) => make(async () => ({ json: async () => ({ a: 1 }) }), { create: async (row) => { rows.push(row); return { id: 1 }; } }, { log() {} });
  const ask = async (handler, query) => {
    let got = 'none';
    try { await handler({ query }, { json(body) { got = JSON.stringify(body); } }); } catch { got = 'error'; }
    await new Promise((done) => setImmediate(done));
    return got;
  };
  for (const order of orders) {
    const one = [];
    const all = [];
    const handler = start(one);
    const kept = [];
    const fresh = [];
    for (const query of order) kept.push(await ask(handler, query));
    for (const query of order) fresh.push(await ask(start(all), query));
    if (String(kept) !== String(fresh) || one.length !== all.length) return true;
  }
  return false;
}

test('no generated handler that answers differently in PHP is accepted', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'spacepress-import-generated-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, 'pages/api'), { recursive: true });
  await writeFile(join(root, 'package.json'), '{"dependencies":{"next":"16.0.0","react":"19.0.0"}}');
  await writeFile(join(root, 'pages/index.js'), 'export default function P() { return <p>x</p>; }');
  const seen = { accepted: 0, differing: 0 };
  for (let i = 0; i < COUNT; i++) {
    const { load, helpers, body } = program();
    let make;
    try { make = new Function('fetch', 'db', 'console', `${lib} ${load} ${helpers} return async function h(req, res) { ${body} }`); } catch { continue; }
    await writeFile(join(root, 'pages/api/x.js'), `import { db } from "some-db"; ${lib}\n${load}\n${helpers}\nexport default async function h(req, res) { ${body} }`);
    const accepted = !plan(root).blocks.length;
    const other = await differs(make);
    assert.ok(!(accepted && other), `accepted, but answers differently:\n${load}\n${helpers}\n${body}`);
    seen.accepted += accepted;
    seen.differing += other;
  }
  assert.ok(seen.accepted > COUNT / 20 && seen.differing > COUNT / 5, `too few of either kind to mean anything: ${JSON.stringify(seen)}`);
});
