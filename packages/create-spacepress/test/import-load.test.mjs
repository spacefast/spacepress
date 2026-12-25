// Values a file works out when it loads: which ones the build makes, which ones PHP makes once per request, and
// which ones stay refused because they could decide whether the site answers.
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { plan } from '../lib/import/index.mjs';

const DATA = { 'lib/list.json': '{"b":{"key":"b","tags":["Y"]},"a":{"key":"a","tags":["X"]}}' };
/** Plans an app whose page shows `v` from lib/v.ts, which holds `code`. */
async function planned(t, code, files = {}) {
  const root = await mkdtemp(join(tmpdir(), 'spacepress-import-load-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const all = {
    'package.json': JSON.stringify({ name: 'demo', dependencies: { next: '16.0.0', react: '19.0.0', 'react-dom': '19.0.0' } }),
    'node_modules/@types/react/package.json': '{}',
    'app/layout.tsx': 'export default function Layout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }',
    'app/page.tsx': 'import { v } from "../lib/v"; export default function Page() { return <p>{String(v)}</p>; }',
    'lib/v.ts': code, ...DATA, ...files,
  };
  for (const [file, text] of Object.entries(all)) { await mkdir(dirname(join(root, file)), { recursive: true }); await writeFile(join(root, file), text); }
  return plan(root);
}
const reasons = (state) => state.blocks.map(({ at, reason }) => `${at} ${reason}`).join('\n');
/** The converted lib/v.ts of an app that imports. */
async function converted(t, code, files) {
  const state = await planned(t, code, files);
  assert.equal(reasons(state), '', code);
  return state.files.get('sp/components/lib/v.ts');
}

test('markup that a file makes when it loads is made once per request', async (t) => {
  const page = { 'app/page.tsx': 'import { v } from "../lib/v"; export default function Page() { return <p>{v[0].body}</p>; }' };
  const state = await planned(t, 'export {};', { ...page, 'lib/v.ts': 'export { v } from "./rows";', 'lib/rows.tsx': 'const mail = (to: string) => `mailto:${to}`; export const v = [{ id: "a", body: <><a href={mail("a@a.example")}>Write</a> to us</> }];' });
  assert.equal(reasons(state), '');
  assert.match(state.files.get('sp/components/lib/rows.tsx'), /const v = perRequest\(\(\) => \(\[\{ id: "a", body: <>/);
  // A variable in it could still decide whether the site answers.
  const check = await planned(t, 'export {};', { ...page, 'lib/v.ts': 'export { v } from "./rows";', 'lib/rows.tsx': 'export const v = [{ body: <b>{process.env.KEY!.split(",")[0]}</b> }];' });
  assert.match(reasons(check), /when the file loads/);
});

test('a value that is the same on every load is left for the build', async (t) => {
  for (const code of [
    'import list from "./list.json"; export const v = Object.values(list).reduce((all, item) => { item.tags.forEach((tag) => { const key = tag.toLowerCase(); if (all[key]) all[key].push(item.key); }); return all; }, { x: [], y: [] } as Record<string, string[]>);',
    'const PRICES = { pro: { monthly: 20 } } as const; const say = (price: { monthly: number }, unit: string) => `$${price.monthly} ${unit}`; export const v = { text: say(PRICES.pro, "a month") };',
    'import { twice } from "./twice"; export const v = [1, 2].map(twice).filter(Boolean);',
    // It throws on every load or on none, so the build finds out.
    'const first = (list: string[]) => { if (!list.length) throw new Error("empty"); return list[0]; }; export const v = first(["a"]);',
  ]) assert.doesNotMatch(await converted(t, code, { 'lib/twice.ts': 'export const twice = (n: number) => n * 2;' }), /perRequest/, code);
  const state = await planned(t, 'import list from "./list.json"; export const v = list.b.key;');
  assert.match(state.files.get('sp/components/lib/list.json.ts'), /const data = \{[\s\S]*"key": "b"/);
});

test('a value that depends on the site or the moment is made once per request', async (t) => {
  assert.match(await converted(t, 'export const v = process.env.ORIGIN || "http://localhost:5100";'), /import \{ perRequest \} from "spacepress\/app";\nexport const v = perRequest\(\(\) => \(process\.env\.ORIGIN \|\| "http:\/\/localhost:5100"\)\);/);
  for (const [code, expected] of [
    ['const url = process.env["ORIGIN"] ?? "https://a.example"; export const v = `${url}/x`;', /const url = perRequest\(\(\) => \(process\.env[\s\S]*const v = perRequest\(\(\) => \(`\$\{url\}\/x`\)\)/],
    ['export const v = (process.env.ORIGIN || "https://a.example/").replace(/\\/$/, "");', /perRequest/],
    ['export const v = new Date().getFullYear();', /perRequest\(\(\) => \(new Date\(\)\.getFullYear\(\)\)\)/],
    ['import list from "./list.json"; export const v = Object.values(list).sort((a, b) => a.key.localeCompare(b.key));', /perRequest/],
    ['const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)]; export const v = pick(["a", "b"]);', /perRequest\(\(\) => \(pick\(/],
  ]) assert.match(await converted(t, code), expected, code);
  // A function runs later, whatever it reads.
  assert.doesNotMatch(await converted(t, 'const key = () => process.env.KEY!.split(","); export const v = "x"; export const parts = () => key().length;'), /perRequest/);
});

test('a constant from a variable serves browser and server code, and a private one never reaches the browser', async (t) => {
  const state = await planned(t, 'export const v = process.env.BACKEND_URL || "https://backend.example"; export const shown = process.env.NEXT_PUBLIC_NAME || "Demo";', {
    'app/show.tsx': '"use client"; import { useState } from "react"; import { shown, v } from "../lib/v"; export function Show() { const [n, set] = useState(0); return <b onClick={() => set(n + 1)}>{v}{shown}{n}</b>; }',
    'app/page.tsx': 'import { v } from "../lib/v"; import { Show } from "./show"; export default function Page() { return <p>{v}<Show /></p>; }',
  });
  assert.equal(reasons(state), '');
  assert.match(state.files.get('sp/components/lib/v.ts'), /perRequest\(\(\) => \(process\.env\.BACKEND_URL \|\| "https:\/\/backend\.example"\)\)/);
  // Next.js gave the browser the default too, because the variable isn't NEXT_PUBLIC_.
  const browser = state.browser.get('lib/v.ts');
  assert.doesNotMatch(browser, /BACKEND_URL|perRequest/);
  assert.match(browser, /https:\/\/backend\.example/);
  assert.match(browser, /PUBLIC_NAME/);
});

test('a value whose code could be a check, or changes something else, stays refused', async (t) => {
  for (const code of [
    // These stop the site when a variable isn't set, or after a date.
    'const need = (name: string) => { const found = process.env[name]; if (!found) throw new Error(name); return found; }; export const v = need("KEY");',
    'export const v = process.env.KEY.length;',
    'export const v = process.env.KEY!.split(",");',
    'export const v = new URL(process.env.ORIGIN || "x");',
    'export const v = JSON.parse(process.env.FLAGS || "{}");',
    'const flags = { a: process.env.A }; const read = (o: any) => o.a.b; export const v = read(flags);',
    'const open = process.env.OPEN; const list = { yes: { ok: 1 } } as any; export const v = list[open as string].ok;',
    'const until = (list: any) => Date.now() > 1 ? list.none.at : list; export const v = until({});',
    'const f = () => { if (new Date().getFullYear() > 2020) throw new Error("over"); return 1; }; export const v = f();',
    'const f = () => { if (Math.random() > 2) throw new Error("no"); return 1; }; export const v = f();',
    // The request. The network and a package's code are left to the compiler, whose build has neither, and no variables.
    'import { headers } from "next/headers"; export const v = headers();',
    'import { cookies as jar } from "next/headers"; const read = async () => (await jar()).get("id"); export const v = read();',
    'import * as request from "next/headers"; const all = request.cookies(); export const v = () => all;',
    // These change a value that something else reads.
    'const rules: string[] = []; const hide = (id: string) => { rules.push(id); return id; }; export const v = hide("a") + rules.length;',
    'const o = { a: 1 }; const f = () => { o.a = 2; return 3; }; export const v = f();',
    // Other ways to reach the process.
    'const o = { get ok() { return process.env.OK; } }; export const v = String(o.ok);',
    'const key = "env"; export const v = Object.keys((process as any)[key]).length;',
  ]) assert.match(reasons(await planned(t, code)), /when the file loads|next\/headers/, code);
});
