// An island among another island's server children must share its React contexts, in every order the
// two can start. Needs Chromium's headless shell from tests/differential/client.
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromiumPath } from '../../../tests/differential/client/chromium.mjs';
import { buildReactIslands } from '../src/index.mjs';
import { playwright, writeFiles } from './helpers.mjs';

test('an island inside another one\'s children reads its context and keeps its state', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('./.nested-islands-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFiles(root, {
    'package.json': '{"name":"nested","private":true,"type":"module"}',
    'sp/components/store.tsx': 'import { createContext } from "react"; export const Store = createContext<{ n: number; add: () => void }>({ n: -1, add() {} });',
    'sp/components/Outer.tsx': '"use client"; import { useState } from "react"; import { Store } from "./store"; export function Outer({ children, label }: any) { const [n, set] = useState(0); return <Store.Provider value={{ n, add: () => set((x) => x + 1) }}><b id="label">{label}</b>{children}</Store.Provider>; }',
    'sp/components/Inner.tsx': '"use client"; import { useContext, useState } from "react"; import { Store } from "./store"; export function Inner({ name }: any) { const { n, add } = useContext(Store); const [own, set] = useState(0); return <button id={name} onClick={() => { add(); set(own + 1); }}>{name} {n} {own}</button>; }',
  });
  const island = (name, loading) => ({ id: `island-${name.toLowerCase()}`, namespace: `demo/${name}`, source: `sp/components/${name}.tsx`, exportName: name, loading, ssrCases: [{ key: 'k', props: name === 'Inner' ? { name: 'a' } : { label: 'x' }, hasChildren: name === 'Outer' }] });
  const manifest = await buildReactIslands({ root, dir: 'sp', logLevel: 'silent', islands: [island('Outer', 'idle'), island('Inner')] });
  const html = Object.fromEntries(Object.entries(manifest).map(([name, entry]) => [name, entry.ssr.k]));
  const inner = (name) => `<div data-sp-react-island="demo/Inner" data-sp-props='{"name":"${name}"}' ${name === 'a' ? `data-sp-ssr="1">${html['demo/Inner']}` : '>'}</div>`;
  const slot = `<p>server text</p>${inner('a')}${inner('c')}`;
  const outer = { rendered: `<div data-sp-react-island="demo/Outer" data-sp-props='{"label":"x"}' data-sp-has-children="1" data-sp-ssr="1">${html['demo/Outer'].replace(/<sp-slot[^>]*><\/sp-slot>/, `<sp-slot style="display:contents">${slot}</sp-slot>`)}</div>`,
    empty: `<div data-sp-react-island="demo/Outer" data-sp-props='{"label":"x"}' data-sp-has-children="1"><sp-slot style="display:contents">${slot}</sp-slot></div>` };
  const scripts = ['demo/Outer', 'demo/Inner'].map((name) => manifest[name].scripts[0]);
  const server = createServer(async (request, response) => {
    const url = new URL(request.url, 'http://x');
    if (url.pathname.startsWith('/spacepress-islands/')) { response.setHeader('content-type', 'text/javascript'); response.end(await readFile(path.join(root, 'public', url.pathname))); return; }
    const order = url.searchParams.has('reverse') ? [...scripts].reverse() : scripts;
    response.setHeader('content-type', 'text/html');
    response.end(`<!doctype html><body>${outer[url.searchParams.get('outer')]}${inner('b')}${order.map((src) => `<script type="module" src="${src}"></script>`).join('')}`);
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  t.after(() => server.close());
  const browser = await playwright().chromium.launch({ executablePath: chromiumPath() });
  t.after(() => browser.close());
  for (const query of ['outer=rendered', 'outer=empty', 'outer=rendered&reverse', 'outer=empty&reverse']) await t.test(query, async () => {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(String(error)));
    await page.goto(`http://127.0.0.1:${server.address().port}/?${query}`);
    const text = (id, expected) => page.waitForFunction(([name, want]) => document.querySelectorAll(`#${name}`).length === 1 && document.querySelector(`#${name}`).textContent === want, [id, expected], { timeout: 5000 });
    await text('a', 'a 0 0');
    await text('c', 'c 0 0');
    await page.click('#a');
    await text('a', 'a 1 1');
    await text('c', 'c 1 0');
    // One outside keeps its own root and the default context.
    await text('b', 'b -1 0');
    // New props keep both components' state.
    await page.evaluate(() => { document.querySelector('[data-sp-react-island="demo/Outer"]').dataset.spProps = '{"label":"y"}'; });
    await text('label', 'y');
    await text('a', 'a 1 1');
    assert.equal(await page.locator('p').count(), 1);
    await page.evaluate(() => { document.querySelector('#c').closest('[data-sp-react-island]').remove(); });
    await page.click('#a');
    await text('a', 'a 2 2');
    assert.deepEqual(errors, []);
    await page.close();
  });
});
