// Which converted files stay for browser code that only takes types from them. No compiler needed.
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { plan } from '../lib/import/index.mjs';

async function app(t, files) {
  const root = await mkdtemp(join(tmpdir(), 'spacepress-import-types-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const all = {
    'package.json': JSON.stringify({ name: 'demo', dependencies: { next: '16.0.0', react: '19.0.0', 'react-dom': '19.0.0' } }), 'node_modules/@types/react/package.json': '{}',
    'tsconfig.json': '{"compilerOptions":{"baseUrl":".","paths":{"@lib/*":["lib/*"]}}}', 'next.config.js': 'module.exports = {};',
    'app/layout.tsx': 'export default function Layout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }',
    'app/page.tsx': 'import { seeds } from "../lib/shop"; import List from "../views/List"; export default function Page() { return <List seeds={seeds()} />; }',
    'lib/shop.ts': 'export interface Seed { name: string } export const tidy = (text: string) => text.replace(/\\n{2,}/g, " ").split(/n{2,}\\/x/); export function seeds(): Seed[] { return [{ name: tidy("Bean")[0] }]; }',
    ...files,
  };
  for (const [file, text] of Object.entries(all)) { await mkdir(dirname(join(root, file)), { recursive: true }); await writeFile(join(root, file), text); }
  return plan(root);
}
const list = (types) => `"use client"; import { useId } from "react"; ${types} export default function List({ seeds }: { seeds: Seed[] }) { return <ul id={useId()}>{seeds.map((seed) => <li key={seed.name}>{seed.name}</li>)}</ul>; }`;

for (const from of ['../lib/shop', '@lib/shop']) test(`a file that browser code takes types from by ${from} stays`, async (t) => {
  const state = await app(t, { 'views/List.tsx': list(`import { Seed } from "${from}";`) });
  assert.deepEqual(state.blocks, []);
  assert.equal(state.remove.includes('lib/shop.ts'), false);
  // The regular expression in it isn't a pattern for files that start with "n".
  assert.equal(state.remove.includes('next.config.js'), true);
});

test('a path pattern in a string still keeps the files it might read', async (t) => {
  const state = await app(t, { 'views/List.tsx': list('type Seed = { name: string };'), 'gather.ts': 'export const files = "l{ib,ocal}/shop.ts";' });
  assert.deepEqual(state.blocks, []);
  assert.equal(state.remove.includes('lib/shop.ts'), false);
});

test('a converted file nobody reads still goes', async (t) => {
  const state = await app(t, { 'views/List.tsx': list('type Seed = { name: string };') });
  assert.deepEqual(state.blocks, []);
  assert.deepEqual(['lib/shop.ts', 'next.config.js'].map((file) => state.remove.includes(file)), [true, true]);
});

test('NextRouter is a type browser code can still name', async (t) => {
  const state = await app(t, { 'views/List.tsx': list('import type { NextRouter } from "next/router"; type Seed = { name: string }; export const at = (router: NextRouter) => router.asPath;') });
  assert.deepEqual(state.blocks, []);
  assert.equal(state.pagesShim, true);
  assert.equal(state.files.has('src/spacepress/pages.tsx'), true);
});
