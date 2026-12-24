// Checks an app makes in places the importer can't carry over: wrappers around a page, code that runs when a
// file loads, host variables, and package components that ran on the server. Each must be refused. The second
// table looks similar and must still convert.
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { plan } from '../lib/import/index.mjs';

const P = 'function P() { return <p>x</p>; }\n'; const D = 'export default P;\n';
const auth = { 'lib/auth.js': 'export function withAuth(C) { C.getInitialProps = async (ctx) => { if (!ctx.req.headers.cookie) ctx.res.end(); return {}; }; return C; }\nexport const plain = (C) => C;\nexport const compose = (...f) => (x) => f.reduce((a, g) => g(a), x);\nexport const obj = ({ page }) => { page["getInitial" + "Props"] = async () => ({}); };' };
const I = 'import { withAuth, compose, obj, plain } from "../lib/auth";\n';
const pkg = (name, files) => Object.fromEntries(Object.entries({ 'package.json': JSON.stringify({ name, version: '1.0.0', main: 'index.js', peerDependencies: { react: '*' } }), ...files }).map(([k, v]) => [`node_modules/${name}/${k}`, v]));
const ui = (entry, more = {}) => ({ 'app/layout.jsx': 'export default function L({ children }) { return <html><body>{children}</body></html>; }', ...pkg('ui', { 'index.js': entry, 'button.js': '"use client";\nexport function Button() { return null; }', 'card.js': 'export function UserCard({ user }) { return user.name; }', ...more }) });
const card = 'import { UserCard } from "ui"; export default async function Page() { const user = await (await fetch("https://x.test/u")).json(); return <UserCard user={user} />; }';
const button = 'import { Button } from "ui"; export default async function Page() { const user = await (await fetch("https://x.test/u")).json(); return <Button user={user} />; }';
const props = (code) => `${P}${D}export async function getStaticProps() { ${code} }`;
const hidden = { ...pkg('guard', { 'index.js': 'export const withAuth = (C) => { C.getInitialProps = async () => ({}); return C; }; export const attach = (C) => { C.getInitialProps = async () => ({}); };' }), 'lib/c.js': 'export const compose = (...f) => (x) => f.reduce((a, g) => g(a), x); export const each = (l, f) => l.forEach(f);' };
const G = 'import { withAuth, attach } from "guard"; import { compose, each } from "../lib/c";\n';
const hide = (body) => ({ ...hidden, 'pages/index.js': `${G}${P}${body}` });
const KEY = 'const KEY = ["getInitial", "Props"].join(""); const loader = async () => ({}); ';
const hideClass = (body, after = '') => ({ ...hidden, 'pages/index.js': `${G}import React from "react"; ${KEY}class X extends React.Component { ${body} render() { return null; } } ${after} export default X;` });
const bad2 = {
 hDirect: hide('export default withAuth(P);'), hCompose: hide('export default compose(withAuth)(P);'), hComposeLater: hide('const w = compose((c) => c, withAuth); export default w(P);'), hComposeList: hide('const all = [withAuth]; export default compose(...all)(P);'),
 hAlias: hide('const Q = P; withAuth(Q); export default P;'), hAliasOut: hide('const Q = P; attach(P); export default Q;'), hList: hide('[P].forEach((x) => withAuth(x)); export default P;'), hListName: hide('const all = [P]; all.forEach(attach); export default P;'), hObject: hide('const o = { page: P }; attach(o.page); export default P;'),
 hNow: hide('(() => { attach(P); })(); export default P;'), hSetup: hide('function setup() { attach(P); } setup(); export default P;'), hEach: hide('each([P], attach); export default P;'), hCall: hide('attach.call(null, P); export default P;'), hApply: hide('attach.apply(null, [P]); export default P;'), hTernary: hide('attach(process.env.NODE_ENV ? P : null); export default P;'), hFor: hide('for (const x of [P]) attach(x); export default P;'), hGives: hide('const get = () => P; attach(get()); export default P;'),
 hOther: { ...hidden, 'components/P.js': `${P}${D}`, 'lib/setup.js': 'import P from "../components/P"; import { attach } from "guard"; attach(P); export const x = 1;', 'pages/index.js': 'import P from "../components/P"; import { x } from "../lib/setup"; export default P;' },
 hOtherNs: { ...hidden, 'components/P.js': `${P}${D}`, 'lib/setup.js': 'import * as all from "../components/P"; import { attach } from "guard"; attach(all.default); export const x = 1;', 'pages/index.js': 'import P from "../components/P"; import { x } from "../lib/setup"; export default P;' },
 hOwnWrap: { ...hidden, 'lib/w.js': 'import { withAuth } from "guard"; export const guarded = (C) => withAuth(C);', 'pages/index.js': `import { guarded } from "../lib/w"; ${P}export default guarded(P);` },
 hTagged: hide('attach`${P}`; export default P;'),
 hDefault: hide('function go(C = P) { attach(C); } go(); export default P;'), hKeyList: hide(KEY + '[P[KEY]] = [loader]; export default P;'), hKeyLoop: hide(KEY + 'for (P[KEY] of [loader]); export default P;'),
 hProto: hide('P.__proto__ = { x: attach }; export default P;'), hEvery: hide(KEY + 'Function.prototype[KEY] = attach; export default P;'), hWrapKept: hide('const hoc = {}; hoc.wrap = withAuth; export default hoc.wrap(P);'), hWrapLater: hide('let w = (C) => C; w = withAuth; export default w(P);'),
 hStatic: hideClass('static [KEY] = attach;'), hStaticMethod: hideClass('static async [KEY]() { return {}; }'), hBlock: hideClass('static { attach(this); }'), hStaticThis: hideClass('static x = attach(this);'), hMade: hideClass('', 'attach(X.prototype.constructor);'),
 hImport: { ...hidden, 'components/P.js': `${P}${D}`, 'lib/setup.js': 'import { attach } from "guard"; import("../components/P").then((m) => attach(m.default)); export const x = 1;', 'pages/index.js': 'import P from "../components/P"; import { x } from "../lib/setup"; export default P;' },
 hBarrel: { ...hidden, 'components/P.js': `${P}${D}`, 'components/index.js': 'export { default as P } from "./P";', 'lib/setup.js': 'import * as all from "../components"; import { attach } from "guard"; attach(all.P); export const x = 1;', 'pages/index.js': 'import P from "../components/P"; import { x } from "../lib/setup"; export default P;' },
 hInner: { ...pkg('pass', { 'package.json': '{"name":"pass","main":"index.js","imports":{"#x":"guard"}}', 'index.js': 'export { withAuth } from "#x";' }), ...hidden, 'pages/index.js': `import { withAuth } from "pass"; ${P}export default withAuth(P);` },
 hEscaped: { ...pkg('odd', { 'index.js': 'export const withAuth = (C) => { C.getInit\\u0069alProps = async () => ({}); return C; };' }), 'pages/index.js': `import { withAuth } from "odd"; ${P}export default withAuth(P);` },
};
const bad = { ...bad2,
 siblingKeys: { ...ui('var b = require("./button.js"); var c = require("./card.js"); Object.keys(c).forEach(function (k) { exports[k] = c[k]; }); Object.keys(b).forEach(function (k) { exports[k] = b[k]; });', { 'button.js': '"use client"; exports.Button = function Button() { return null; };', 'card.js': 'exports.UserCard = function (p) { return p.user.name; };' }), 'app/page.jsx': card },
 siblingEsbuild: { ...ui('var all = {}; __export(all, { Button: () => import_button.Button, UserCard: () => import_card.UserCard }); module.exports = __toCommonJS(all); var import_button = require("./button.js"); var import_card = require("./card.js");'), 'app/page.jsx': card },
 composeArg: { ...auth, 'pages/index.js': `${I}${P}export default compose(withAuth)(P);` },
 aliasCall: { ...auth, 'pages/index.js': `${I}${P}const Q = P; withAuth(Q); ${D}` },
 listCall: { ...auth, 'pages/index.js': `${I}${P}[P].forEach((x) => withAuth(x)); ${D}` },
 objectCall: { ...auth, 'pages/index.js': `${I}${P}obj({ page: P }); ${D}` },
 insideNow: { ...auth, 'pages/index.js': `${I}${P}(() => { withAuth(P); })(); ${D}` },
 insideLater: { ...auth, 'pages/index.js': `${I}${P}function setup() { withAuth(P); } setup(); ${D}` },
 otherFile: { ...auth, 'components/P.js': `${P}${D}`, 'lib/setup.js': 'import P from "../components/P"; import { withAuth } from "./auth"; withAuth(P); export const x = 1;', 'pages/index.js': 'import P from "../components/P"; import { x } from "../lib/setup"; export default P;' },
 inlineWrap: { ...auth, 'pages/index.js': `${I}${P}export default ((C) => withAuth(C))(P);` },
 spreadList: { ...auth, 'pages/index.js': `${I}${P}for (const x of [P]) withAuth(x); ${D}` },
 splitName: { ...pkg('sess', { 'index.js': 'const n = "getInitial" + "Props"; export default (C) => { C[n] = async () => ({}); return C; };' }), 'pages/index.js': `import w from "sess"; ${P}export default w(P);` },
 vercelEnv: { 'pages/index.js': props('if (process.env.VERCEL_ENV === "production") return { notFound: true }; return { props: {} };') },
 railway: { 'pages/index.js': props('return { props: { a: process.env.RAILWAY_ENVIRONMENT_NAME ?? "" } };') },
 vercelUrl: { 'pages/index.js': `${P}${D}export async function getServerSideProps() { return { props: { a: process.env.VERCEL_URL ?? "" } }; }` },
 publicVercel: { 'pages/index.js': props('return process.env.NEXT_PUBLIC_VERCEL_ENV === "production" ? { notFound: true } : { props: {} };') },
 flyApi: { 'pages/index.js': P + D, 'pages/api/x.js': 'export default function h(req, res) { if (process.env.FLY_APP_NAME) return res.status(403).end(); res.json(1); }' },
 exportConst: { 'next.config.mjs': 'const output = "export"; export default { output };', 'app/layout.jsx': ui('')['app/layout.jsx'], 'app/[id]/page.jsx': 'export async function generateStaticParams() { return (await (await fetch("https://x.test")).json()); } export default async function Page({ params }) { return <p>{(await params).id}</p>; }' },
 replaceCall: { ...ui(''), 'app/page.jsx': 'function need() { if (process.env.OPEN !== "1") throw new Error("x"); return ""; } const t = "A".replace("A", need); export default function Page() { return <p>{t}</p>; }' },
 toText: { ...ui(''), 'app/page.jsx': 'const gate = { toString() { if (process.env.OPEN !== "1") throw new Error("x"); return "a"; } }; const t = "A" + gate; export default function Page() { return <p>{t}</p>; }' },
 iterator: { ...ui(''), 'app/page.jsx': 'const gate = { *[Symbol.iterator]() { if (process.env.OPEN !== "1") throw new Error("x"); yield "a"; } }; const t = [...gate]; export default function Page() { return <p>{t}</p>; }' },
 siblingClient: { ...ui('export { Button } from "./button.js";\nexport { UserCard } from "./card.js";'), 'app/page.jsx': card },
 siblingStar: { ...ui('export * from "./button.js";\nexport * from "./card.js";'), 'app/page.jsx': card },
 siblingImport: { ...ui('import { Button } from "./button.js";\nimport { UserCard } from "./card.js";\nexport { Button, UserCard };'), 'app/page.jsx': card },
 siblingCjs: { ...ui('var _b = require("./button.js"); var _c = require("./card.js"); exports.Button = _b.Button; exports.UserCard = _c.UserCard;'), 'app/page.jsx': card },
 siblingBuilds: { ...ui('', { 'package.json': '{"name":"ui","version":"1.0.0","main":"button.js","module":"index.mjs","peerDependencies":{"react":"*"}}', 'button.js': '"use client"; exports.UserCard = function UserCard() { return null; };', 'index.mjs': 'export function UserCard({ user }) { return user.name; }' }), 'app/page.jsx': card },
 siblingProduction: { ...ui('', { 'package.json': '{"name":"ui","version":"1.0.0","exports":{"production":"./card.js","default":"./button.js"},"peerDependencies":{"react":"*"}}', 'button.js': '"use client"; exports.UserCard = function UserCard() { return null; };' }), 'app/page.jsx': card },
 partOf: { ...ui('export * as Kit from "./card.js";'), 'app/page.jsx': 'import { Kit } from "ui"; export default async function Page() { const user = await (await fetch("https://x.test/u")).json(); return <Kit.UserCard user={user} />; }' },
 publicHost: { 'pages/index.js': 'export default function P() { return process.env.NEXT_PUBLIC_VERCEL_ENV === "production" ? null : <p>x</p>; }' },
 oldHost: { 'pages/index.js': props('if (!process.env.NOW_REGION) return { notFound: true }; return { props: {} };') },
 loopGate: { ...ui(''), 'app/page.jsx': 'const gate = { *[Symbol.iterator]() { if (process.env.OPEN !== "1") throw new Error("x"); } }; for (const x of gate); export default function Page() { return <p>x</p>; }' },
 pickView: { ...ui(''), 'app/v.jsx': '"use client";\nimport { useState } from "react";\nexport function V() { const [n] = useState(0); return <p>{({ object() { return n; }, undefined: () => "sk_secret" })[typeof window]()}</p>; }', 'app/page.jsx': 'import { V } from "./v"; export default function Page() { return <V />; }' },
};
const good = {
 classMakes: { 'pages/index.js': 'import React from "react"; export default class X extends React.Component { static make() { return new this(); } render() { return <p>x</p>; } }' },
 lateNamed: { 'components/P.js': 'export function P() { return <p>x</p>; }', 'pages/index.js': 'import dynamic from "next/dynamic"; const Q = dynamic(() => import("../components/P").then((m) => m.P)); export default function Page() { return <Q />; }', 'pages/b.js': 'import { P } from "../components/P"; export default P;' },
 folderBuild: { ...ui('', { 'package.json': '\uFEFF{"name":"ui","version":"1.0.0","main":"./dist/","module":"./es","peerDependencies":{"react":"*"}}', 'dist/index.js': '"use client"; exports.Button = function Button() { return null; };', 'es/index.js': '"use client"; export function Button() { return null; }' }), 'app/page.jsx': button },
 ownConnection: { 'pages/index.js': `${P}${D}`, 'pages/api/x.js': 'import mongoose from "mongoose"; const connect = async () => { if (mongoose.connection.readyState >= 1) return; await mongoose.connect(process.env.URI); }; export default async function h(req, res) { await connect(); res.json(1); }' },
 minus: { ...ui(''), 'lib/id.js': 'export class Id { toString() { return "a"; } }', 'app/page.jsx': 'const NONE = -1; const X = "a"; const Y = X + "b"; const u = new URL("https://a.test"); export default function Page() { return <p>{NONE}{Y}{u.href}</p>; }' },
 classField: { 'pages/index.js': 'import React from "react"; export default class X extends React.Component { static title = "a"; state = { n: 0 }; render() { return <p>{this.state.n}</p>; } }' },
 clientStar: { ...ui('export * from "./button.js";\nexport * from "./card.js";'), 'app/page.jsx': button },
 clientKeys: { ...ui('var b = require("./button.js"); var c = require("./card.js"); Object.keys(c).forEach(function (k) { exports[k] = c[k]; }); Object.keys(b).forEach(function (k) { exports[k] = b[k]; });', { 'button.js': '"use client"; exports.Button = function Button() { return null; };', 'card.js': 'exports.UserCard = function (p) { return p.user.name; };' }), 'app/page.jsx': button },
 clientEsbuild: { ...ui('var all = {}; __export(all, { Button: () => import_button.Button, UserCard: () => import_card.UserCard }); module.exports = __toCommonJS(all); var import_button = require("./button.js"); var import_card = require("./card.js");'), 'app/page.jsx': button },
 plainWrap: { ...auth, 'lib/plain.js': 'export const plain = (C) => function W(p) { return <C {...p} />; };', 'pages/index.js': `import { plain } from "../lib/plain"; ${P}export default plain(P);` },
 drawnArg: { 'lib/layout.js': 'export const layout = (C, L) => function W(p) { return <L><C {...p} /></L>; };', 'pages/index.js': `import { layout } from "../lib/layout"; ${P}export default layout(P, ({ children }) => <main>{children}</main>);` },
 alias: { 'pages/index.js': `${P}const Q = P; export default Q;` },
 staticProp: { 'pages/index.js': `${P}P.title = "a"; P.getLayout = (page) => <main>{page}</main>; ${D}` },
 connect: { ...pkg('redux-ish', { 'index.js': 'export const connect = (f) => (C) => C;' }), 'pages/index.js': `import { connect } from "redux-ish"; ${P}export default connect((s) => ({ a: s.a }))(P);` },
 used: { 'components/P.js': `${P}${D}`, 'components/Q.js': 'import P from "./P"; export default function Q() { return <div><P /></div>; }', 'pages/index.js': 'import P from "../components/P"; import Q from "../components/Q"; export default function Page() { return <><P /><Q /></>; }' },
 nodeEnv: { 'pages/index.js': props('return { props: { dev: process.env.NODE_ENV === "development", mode: process.env.MODE ?? "" } };') },
 replaceText: { ...ui(''), 'app/page.jsx': 'const t = "A".replace("A", "b").replace(/b/, "c"); export default function Page() { return <p>{t}</p>; }' },
 clientPart: { ...ui('export { Button } from "./button.js";\nexport { UserCard } from "./card.js";'), 'app/page.jsx': button },
 clientCjs: { ...ui('"use strict"; Object.defineProperty(exports, "Button", { enumerable: true, get: function () { return _b.Button; } }); var _b = require("./button.js"); var _c = require("./card.js"); exports.UserCard = _c.UserCard;'), 'app/page.jsx': button },
 sameName: { 'lib/t.ts': 'export interface Item { a: string }', 'pages/index.tsx': 'import { type Item } from "../lib/t"; function Item({ a }: { a: string }) { return <p>{a}</p>; } export default function P() { return <Item a="x" />; }' },
 worker: { 'lib/w.js': 'self.onmessage = () => self.postMessage(1);', 'pages/index.js': 'import { useEffect } from "react"; export default function P() { useEffect(() => { const w = new Worker(new URL("../lib/w.js", import.meta.url)); return () => w.terminate(); }, []); return <p>x</p>; }' },
};

const refusal = (name) => /^h[A-Z]|Arg$|Call$|^inside|File$|^inlineWrap|^spreadList|^splitName/.test(name) && name !== 'replaceCall' ? /getInitialProps|A wrapper can check who sees the page|every function or object/ : /^sibling/.test(name) ? /ran on the server/ : /^(vercel|railway|public|fly|oldHost)/.test(name) ? /only your current host/ : /^(replaceCall|toText|iterator|loopGate)$/.test(name) ? /when the file loads/ : name === 'partOf' ? /is a part of Kit/ : name === 'exportConst' ? /only the addresses it lists/ : /whether it runs in a browser/;

test('a check in a place the importer can\'t carry over is refused, and no other', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'spacepress-import-checks-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const [table, refused] of [[bad, true], [good, false]]) for (const [name, own] of Object.entries(table)) await t.test(name, async () => {
    const dir = join(root, name);
    const files = { 'package.json': '{"dependencies":{"next":"16.0.0","react":"19.0.0","ui":"1.0.0","sess":"1.0.0","guard":"1.0.0"}}', ...own };
    for (const [file, text] of Object.entries(files)) { await mkdir(dirname(join(dir, file)), { recursive: true }); await writeFile(join(dir, file), text); }
    // A server component beside a browser one is drawn in PHP: visitors never get what it was given. As an island they would.
    if (name.startsWith('sibling')) {
      const drawn = plan(dir);
      assert.deepEqual(drawn.blocks, []);
      assert.ok(![...drawn.islands.values()].some((item) => item.name === 'UserCard'));
    }
    const state = name.startsWith('sibling') ? plan(dir, undefined, undefined, undefined, new Set(['ui'])) : plan(dir);
    const reasons = state.blocks.map(({ reason }) => reason);
    if (refused) assert.ok(reasons.some((reason) => refusal(name).test(reason)), reasons.join('\n') || 'nothing was refused');
    else assert.deepEqual(reasons, []);
    // A page moves to src/pages, and the address of its worker with it.
    if (name === 'worker') assert.match(state.browser.get('pages/index.js'), /new URL\("\.\.\/\.\.\/lib\/w\.js", import\.meta\.url\)/);
  });
});

test('a placeholder only a server draws stays in the HTML', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'spacepress-import-skeleton-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const files = { 'package.json': '{"dependencies":{"next":"16.0.0","react":"19.0.0"}}', 'components/S.js': 'export default function S() { return <i>wait</i>; }', 'pages/index.js': 'import S from "../components/S"; const server = typeof window === "undefined"; export default function P() { if (server) return <S />; return <p>x</p>; }' };
  for (const [file, text] of Object.entries(files)) { await mkdir(dirname(join(dir, file)), { recursive: true }); await writeFile(join(dir, file), text); }
  const state = plan(dir);
  assert.deepEqual(state.blocks, []);
  assert.match(state.browser.get('pages/index.js'), /\? \(server\) : false\)\) return <S \/>/);
});

test('finding what a package marks for the browser takes no longer for odd comments', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'spacepress-import-slashes-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const files = { 'package.json': '{"dependencies":{"next":"16.0.0","react":"19.0.0","ui":"1.0.0"}}', ...ui(`${'/'.repeat(200)}\n${'/* a */ '.repeat(200)}\n"use strict";\n"use client";\nexport function Button() { return null; }`), 'app/page.jsx': button };
  for (const [file, text] of Object.entries(files)) { await mkdir(dirname(join(dir, file)), { recursive: true }); await writeFile(join(dir, file), text); }
  assert.deepEqual(plan(dir).blocks, []);
});

test('code nested too deeply to read says so', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'spacepress-import-deep-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  await mkdir(join(dir, 'pages'));
  await writeFile(join(dir, 'package.json'), '{"dependencies":{"next":"16.0.0","react":"19.0.0"}}');
  await writeFile(join(dir, 'pages/index.js'), `const t = ${Array.from({ length: 20000 }, () => '"a"').join(' + ')}; export default function P() { return <p>{t}</p>; }`);
  assert.throws(() => plan(dir), /nests code too deeply/);
});

test('an app with many pages, and constants built from each other, is read quickly', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'spacepress-import-many-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const files = { 'package.json': '{"dependencies":{"next":"16.0.0","react":"19.0.0"}}', 'components/b.js': 'export const B = ({ n }) => <b>{n}</b>;', 'lib/id.js': 'export class Id { toString() { return "a"; } }' };
  for (let i = 0; i < 300; i++) files[`pages/p${i}.js`] = `import { B } from "../components/b"; export default function P() { return <B n={${i}} />; }`;
  files['pages/index.js'] = `const s0 = "a"; ${Array.from({ length: 18 }, (_, i) => `const s${i + 1} = [${Array(8).fill(`s${i}`).join()}];`).join(' ')} export default function P() { return <p>{s0}</p>; }`;
  for (const [file, text] of Object.entries(files)) { await mkdir(dirname(join(dir, file)), { recursive: true }); await writeFile(join(dir, file), text); }
  const from = performance.now();
  assert.deepEqual(plan(dir).blocks, []);
  // About 0.2 s here. Going through every file again for each page took over 8 s.
  assert.ok(performance.now() - from < 4000);
});
