// An island among another island's server children must share its React contexts, in every order the
// two can start. Needs Chromium's headless shell from tests/differential/client.
import assert from 'node:assert/strict';
import { cp, mkdtemp, readFile, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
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
    'sp/components/Slow.tsx': '"use client"; import { Suspense, use, useState } from "react"; import { Store } from "./store"; const wait = new Map<number, Promise<number>>(); function Panel({ n }: any) { if (!wait.has(n)) wait.set(n, new Promise((done) => setTimeout(() => done(n), 150))); return <i id="panel">{use(wait.get(n)!)}</i>; } export function Slow({ children }: any) { const [n, set] = useState(0); return <Store.Provider value={{ n: 7, add() {} }}><button id="open" onClick={() => set(n + 1)}>open</button><Suspense fallback={<u id="wait">wait</u>}>{n > 0 && <Panel n={n} />}{children}</Suspense></Store.Provider>; }',
    'sp/components/Twice.tsx': '"use client"; import { Store } from "./store"; export function Twice({ children }: any) { return <Store.Provider value={{ n: 3, add() {} }}><nav>{children}</nav><aside>{children}</aside></Store.Provider>; }',
    'sp/components/Moody.tsx': '"use client"; export function Moody({ ok }: any) { if (!ok && typeof document !== "undefined") throw new Error("moody"); return <i id="moody">fine</i>; }',
    'sp/components/Bad.tsx': '"use client"; import { useEffect } from "react"; export function Bad() { useEffect(() => { throw new Error("bad island"); }, []); return <i id="bad">bad</i>; }',
    'sp/components/Field.tsx': '"use client"; import { useState } from "react"; export function Field() { const [v, set] = useState(""); return <label><input id="field" value={v} onChange={(e) => set(e.target.value)} /><b id="echo">{v}</b></label>; }',
    'sp/components/Pick.tsx': '"use client"; import { useState } from "react"; export function Pick() { const [v, set] = useState(["c"]); const [one, setOne] = useState("x"); return <><select id="many" multiple value={v} onChange={(e) => set([...e.target.selectedOptions].map((o) => o.value))}><option>a</option><option>b</option><option>c</option></select><select id="one" value={one} onChange={(e) => setOne(e.target.value)}><option>x</option><option>y</option></select><b id="picked">{v.join()} {one}</b></>; }',
    'sp/components/Search.tsx': '"use client"; import { useEffect, useState } from "react"; export function Search() { const [n, set] = useState(0); const [open, show] = useState(false); const [late, add] = useState(0); useEffect(() => { document.body.dataset.ready = "1"; }, []); return <><input id="search" autoFocus onFocus={() => set((x) => x + 1)} /><b id="focused">{n}</b><button id="show" onClick={() => show(true)}>show</button>{open && <input id="late" autoFocus onFocus={() => add((x) => x + 1)} />}<i id="told">{late}</i></>; }',
    'sp/components/Theme.tsx': '"use client"; import { useEffect } from "react"; export function Theme({ children }: any) { useEffect(() => { document.body.className += " outer"; }, []); return <section>{children}</section>; }',
    'sp/components/Plain.tsx': '"use client"; import { useEffect } from "react"; export function Plain() { useEffect(() => { document.body.className += " inner"; }, []); return <i id="plain">plain</i>; }',
    'sp/components/Dialog.tsx': '"use client"; import { useLayoutEffect, useRef } from "react"; export function Dialog() { const at = useRef(null); useLayoutEffect(() => { at.current.focus(); }, []); return <button id="ok" ref={at}>ok</button>; }',
    'sp/components/Falls.tsx': '"use client"; export function Falls() { if (typeof document !== "undefined") throw new Error("falls"); return <i id="falls">up</i>; }',
    'sp/components/part.tsx': 'export default function Part() { return <i id="part">part</i>; }',
    'sp/components/Lazy.tsx': '"use client"; import { useEffect } from "react"; import dynamic from "../../src/spacepress/dynamic"; const Part = dynamic(() => import("./part")); const Own = dynamic(() => import("./part"), { ssr: false, loading: () => <u id="loading">wait</u> }); export function Lazy() { useEffect(() => { document.body.dataset.ready = "1"; }, []); return <main><Part /><p id="own"><Own /></p></main>; }',
    'sp/components/Inner.tsx': '"use client"; import { useContext, useState } from "react"; import { Store } from "./store"; export function Inner({ name }: any) { const { n, add } = useContext(Store); const [own, set] = useState(0); return <button id={name} onClick={() => { add(); set(own + 1); }}>{name} {n} {own}</button>; }',
  });
  await cp(fileURLToPath(new URL('../../create-spacepress/lib/import/files/dynamic.tsx', import.meta.url)), path.join(root, 'src/spacepress/dynamic.tsx'));
  const island = (name) => ({ id: `island-${name.toLowerCase()}`, namespace: `demo/${name}`, source: `sp/components/${name}.tsx`, exportName: name, ssrCases: [] });
  // As an import makes it, which also draws the parts behind `lazy`.
  process.env.SP_FRONTEND_REACT_APP = 'next';
  t.after(() => { delete process.env.SP_FRONTEND_REACT_APP; });
  const names = ['Outer', 'Inner', 'Bad', 'Field', 'Pick', 'Slow', 'Twice', 'Moody', 'Search', 'Dialog', 'Lazy', 'Theme', 'Plain', 'Falls'];
  // A page for each, which the build draws.
  const given = (name) => name === 'Inner' ? { name: 'a' } : name === 'Outer' ? { label: 'x' } : {};
  const holds = (name) => ['Outer', 'Theme'].includes(name);
  await writeFiles(root, Object.fromEntries(names.map((name) => [`sp/app/${name}/page.tsx`, `import { ${name} } from "../../components/${name}"; export default () => <${name} {...${JSON.stringify(given(name))}}>{${holds(name) ? '<p />' : 'undefined'}}</${name}>;`])));
  const manifest = await buildReactIslands({ root, dir: 'sp', logLevel: 'silent', pages: names.map((name) => ({ file: `sp/app/${name}/page.tsx`, layouts: [], pattern: `/${name}` })), islands: names.map((name) => island(name)) });
  const { drawings } = JSON.parse(await readFile(path.join(root, 'sp/_generated/react-islands.json'), 'utf8'));
  const digest = (text) => createHash('sha256').update(text).digest('hex').slice(0, 16);
  const html = Object.fromEntries(names.map((name) => [`demo/${name}`, drawings[digest(`demo/${name}\n${JSON.stringify(given(name))}\n${holds(name) ? 1 : 0}()`)].html[0]]));
  const inner = (name) => `<div data-sp-react-island="demo/Inner" data-sp-props='{"name":"${name}"}' ${name === 'a' ? `data-sp-ssr="1">${html['demo/Inner']}` : '>'}</div>`;
  const slot = `<p>server text</p>${inner('a')}${inner('c')}`;
  const outer = { rendered: `<div data-sp-react-island="demo/Outer" data-sp-props='{"label":"x"}' data-sp-has-children="1" data-sp-ssr="1">${html['demo/Outer'].replace(/<sp-slot[^>]*><\/sp-slot>/, `<sp-slot style="display:contents">${slot}</sp-slot>`)}</div>`,
    empty: `<div data-sp-react-island="demo/Outer" data-sp-props='{"label":"x"}' data-sp-has-children="1"><sp-slot style="display:contents">${slot}</sp-slot></div>` };
  const scripts = ['demo/Outer', 'demo/Inner'].map((name) => manifest[name].scripts[0]);
  const plain = (name) => `<div data-sp-react-island="demo/${name}" data-sp-props='{}' data-sp-ssr="1">${html[`demo/${name}`]}</div>`;
  const wrap = (inside, attributes = '') => `<div data-sp-react-island="demo/Outer" data-sp-props='{"label":"x"}' data-sp-has-children="1"${attributes}><sp-slot style="display:contents">${inside}</sp-slot></div>`;
  const script = (name) => `<script type="module" src="${manifest[`demo/${name}`].scripts[0]}"></script>`;
  const pages = {
    bad: wrap(plain('Bad') + inner('a')) + ['Outer', 'Inner', 'Bad'].map(script).join(''),
    picked: wrap(plain('Pick')) + '<script src="/wait.js"></script>' + ['Outer', 'Pick'].map(script).join(''),
    typed: wrap(plain('Field')) + '<script src="/wait.js"></script>' + ['Outer', 'Field'].map(script).join(''),
    later: `<div style="height:3000px"></div>${wrap(inner('a'), ' data-sp-loading="visible"')}${['Outer', 'Inner'].map(script).join('')}`,
    missing: wrap(inner('a')) + '<img src="/slow.png"><script type="module" src="/gone.js"></script>' + script('Inner'),
  };
  const other = (name, inside) => `<div data-sp-react-island="demo/${name}" data-sp-props='{}' data-sp-has-children="1"><sp-slot style="display:contents">${inside}</sp-slot></div>`;
  pages.suspense = other('Slow', inner('a')) + ['Slow', 'Inner'].map(script).join('');
  pages.twice = other('Twice', inner('a')) + ['Twice', 'Inner'].map(script).join('');
  pages.moody = wrap('<div data-sp-react-island="demo/Moody" data-sp-props="{}"></div>') + ['Outer', 'Moody'].map(script).join('');
  pages.falls = wrap(plain('Falls') + inner('a')) + ['Outer', 'Inner', 'Falls'].map(script).join('');
  pages.search = wrap(plain('Search')) + ['Outer', 'Search'].map(script).join('');
  pages.elsewhere = `<input id="page">${wrap(plain('Search'))}<script src="/wait.js"></script>${['Outer', 'Search'].map(script).join('')}`;
  pages.pressed = `${wrap(plain('Search'))}<script src="/wait.js"></script>${['Outer', 'Search'].map(script).join('')}`;
  pages.lazy = wrap(plain('Lazy')) + ['Outer', 'Lazy'].map(script).join('');
  pages.alone = plain('Lazy') + script('Lazy');
  const themed = `<div data-sp-react-island="demo/Theme" data-sp-props='{}' data-sp-has-children="1" data-sp-ssr="1">${html['demo/Theme'].replace(/<sp-slot[^>]*><\/sp-slot>/, `<sp-slot style="display:contents">${plain('Plain')}</sp-slot>`)}</div>`;
  pages.order = wrap(themed) + ['Outer', 'Theme', 'Plain'].map(script).join('');
  pages.menu = `<a id="menu" href="#m">menu</a><main></main>${['Outer', 'Search', 'Dialog'].map(script).join('')}`;
  pages.home = `<main></main>${inner('b')}${script('Inner')}`;
  const routed = (body) => `<div data-wp-router-region="sp/main">${body}</div><span hidden data-wp-init="callbacks.ready"></span>
    <script type="module" id="spacepress-router-js-module" src="/router.js"></script>`;
  pages.routed = routed(outer.rendered.replace('data-sp-ssr="1"', 'data-sp-ssr="1" data-sp-redraw="1"')) + script('Outer') + script('Inner');
  pages.blank = routed(wrap(inner('c'))) + script('Outer') + script('Inner');
  pages.routedLazy = routed(plain('Lazy').replace('data-sp-ssr="1"', 'data-sp-ssr="1" data-sp-redraw="1"')) + script('Lazy');
  const held = [];
  const server = createServer(async (request, response) => {
    const url = new URL(request.url, 'http://x');
    if (url.pathname === '/wait.js' || url.pathname === '/slow.png') { held.push(response); return; }
    if (url.pathname === '/router.js') { response.setHeader('content-type', 'text/javascript'); response.end(''); return; }
    if (url.pathname === '/gone.js') { response.statusCode = 404; response.end(); return; }
    if (pages[url.pathname.slice(1)]) { response.setHeader('content-type', 'text/html'); response.end(`<!doctype html><body>${pages[url.pathname.slice(1)]}`); return; }
    if (url.pathname.startsWith('/spacepress-islands/')) { response.setHeader('content-type', 'text/javascript'); response.end(await readFile(path.join(root, 'public', url.pathname))); return; }
    const order = url.searchParams.has('reverse') ? [...scripts].reverse() : scripts;
    response.setHeader('content-type', 'text/html');
    response.end(`<!doctype html><body>${outer[url.searchParams.get('outer')]}${inner('b')}${order.map((src) => `<script type="module" src="${src}"></script>`).join('')}`);
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  t.after(() => { for (const response of held) response.destroy(); server.close(); });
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
    // New props keep both components' state. HTML from the server starts again with them, and so does what is inside.
    const [n, own] = query.startsWith('outer=rendered') ? [0, 0] : [1, 1];
    await page.evaluate(() => { document.querySelector('[data-sp-react-island="demo/Outer"]').dataset.spProps = '{"label":"y"}'; });
    await text('label', 'y');
    await text('a', `a ${n} ${own}`);
    assert.equal(await page.locator('p').count(), 1);
    await page.evaluate(() => { document.querySelector('#c').closest('[data-sp-react-island]').remove(); });
    await page.click('#a');
    await text('a', `a ${n + 1} ${own + 1}`);
    assert.deepEqual(errors, []);
    await page.close();
  });
  const open = async (name) => { const page = await browser.newPage(); await page.goto(`http://127.0.0.1:${server.address().port}/${name}`, { waitUntil: 'commit' }); return page; };
  const shows = (page, id, want) => page.waitForFunction(([name, expected]) => document.querySelector(`#${name}`)?.textContent === expected, [id, want], { timeout: 5000 });
  await t.test('one that throws leaves the others alone', async () => {
    const page = await open('bad');
    await shows(page, 'a', 'a 0 0');
    await page.waitForFunction(() => !document.querySelector('#bad'), null, { timeout: 5000 });
    await page.click('#a');
    await shows(page, 'a', 'a 1 1');
    await page.close();
  });
  await t.test('one that throws while React draws it is reported once, with its own error', async () => {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(String(error)));
    await page.goto(`http://127.0.0.1:${server.address().port}/falls`, { waitUntil: 'commit' });
    await shows(page, 'a', 'a 0 0');
    await page.waitForFunction(() => !document.querySelector('#falls'), null, { timeout: 5000 });
    await page.waitForTimeout(100);
    assert.deepEqual(errors, ['Error: falls']);
    await page.close();
  });
  await t.test('text typed before the script ran is kept', async () => {
    const page = await open('typed');
    await page.waitForSelector('#field');
    await page.locator('#field').pressSequentially('hello');
    held.splice(0).forEach((response) => response.end(''));
    await shows(page, 'echo', 'hello');
    assert.deepEqual(await page.evaluate(() => [document.activeElement.id, document.querySelector('#field').value]), ['field', 'hello']);
    await page.close();
  });
  for (const changed of [false, true]) await t.test(changed ? 'a different button in the same position does not take focus' : 'a button focused before the script ran keeps the focus', async () => {
    const page = await open('pressed');
    const before = await page.waitForSelector('#show');
    if (changed) await before.evaluate((button) => button.setAttribute('aria-label', 'Another action'));
    await before.focus();
    held.splice(0).forEach((response) => response.end(''));
    await page.waitForFunction((button) => !button.isConnected && document.body.dataset.ready === '1', before, { timeout: 5000 });
    assert.equal(await page.evaluate(() => document.activeElement?.id === 'show'), !changed);
    await page.close();
  });
  await t.test('every option chosen before the script ran is kept', async () => {
    const page = await open('picked');
    await page.waitForSelector('#many');
    await page.selectOption('#many', ['a', 'b']);
    await page.selectOption('#one', 'y');
    held.splice(0).forEach((response) => response.end(''));
    await shows(page, 'picked', 'a,b y');
    assert.deepEqual(await page.evaluate(() => [...document.querySelector('#many').selectedOptions].map((option) => option.value)), ['a', 'b']);
    await page.close();
  });
  await t.test('an outer island that loads on view isn\'t started early', async () => {
    const page = await open('later');
    await shows(page, 'a', 'a -1 0');
    assert.equal(await page.evaluate(() => document.querySelector('[data-sp-react-island="demo/Outer"]').dataset.spHydrated), undefined);
    await page.close();
  });
  await t.test('an outer island with no script doesn\'t hold up the ones inside', async () => {
    const page = await open('missing');
    await shows(page, 'a', 'a -1 0');
    assert.notEqual(await page.evaluate(() => document.readyState), 'complete');
    await page.close();
  });
  await t.test('one inside a Suspense boundary survives its fallback', async () => {
    const page = await open('suspense');
    await shows(page, 'a', 'a 7 0');
    await page.click('#a');
    await shows(page, 'a', 'a 7 1');
    for (const n of ['1', '2']) {
      await page.click('#open');
      await shows(page, 'panel', n);
      await shows(page, 'a', 'a 7 1');
      assert.equal(await page.locator('#a').isVisible(), true);
    }
    await page.close();
  });
  await t.test('children placed twice mount each island once', async () => {
    const page = await open('twice');
    await shows(page, 'a', 'a 3 0');
    await page.click('#a');
    await shows(page, 'a', 'a 3 1');
    assert.equal(await page.locator('button').count(), 1);
    await page.close();
  });
  await t.test('one that threw is tried again with new props', async () => {
    const page = await open('moody');
    await page.waitForFunction(() => document.querySelector('[data-sp-react-island="demo/Moody"]').dataset.spHydrated === '1', null, { timeout: 5000 });
    await page.evaluate(() => { document.querySelector('[data-sp-react-island="demo/Moody"]').dataset.spProps = '{"ok":true}'; });
    await shows(page, 'moody', 'fine');
    await page.close();
  });
  await t.test('a field the server sent with the focus keeps it, and the component hears only of later ones', async () => {
    const page = await open('search');
    await page.waitForFunction(() => document.body.dataset.ready === '1' && document.activeElement?.id === 'search', null, { timeout: 5000 });
    await page.waitForTimeout(100);
    assert.equal(await page.textContent('#focused'), '0');
    await page.click('#show');
    await shows(page, 'told', '1');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'late');
    await page.click('#search');
    await shows(page, 'focused', '1');
    await page.close();
  });
  await t.test('the effects of one inside run before those of the one around it, as in one tree', async () => {
    const page = await open('order');
    await page.waitForFunction(() => /inner/.test(document.body.className) && /outer/.test(document.body.className), null, { timeout: 5000 });
    assert.equal(await page.evaluate(() => document.body.className.trim()), 'inner outer');
    assert.equal(await page.locator('#plain').count(), 1);
    await page.close();
  });
  await t.test('a visitor who is already in another field stays there', async () => {
    const page = await open('elsewhere');
    await page.waitForSelector('#show');
    await page.locator('#page').pressSequentially('hel');
    held.splice(0).forEach((response) => response.end(''));
    await page.waitForFunction(() => document.body.dataset.ready === '1', null, { timeout: 5000 });
    await page.keyboard.type('lo');
    assert.deepEqual(await page.evaluate(() => [document.activeElement.id, document.querySelector('#page').value, document.querySelector('#focused').textContent]), ['page', 'hello', '0']);
    await page.close();
  });
  await t.test('the first Tab on an empty page reaches the nested control when the router finishes reading', async () => {
    const page = await open('blank');
    await page.waitForLoadState('load');
    assert.equal(await page.locator('button').count(), 0);
    await page.keyboard.press('Tab');
    await page.evaluate(() => document.dispatchEvent(new CustomEvent('sp:router-ready')));
    assert.equal(await page.evaluate(() => document.activeElement.id), 'c');
    await page.keyboard.press('Enter');
    await shows(page, 'c', 'c 1 1');
    await page.close();
  });
  await t.test('a pointer action cancels a Tab made before the first control appeared', async () => {
    const page = await open('blank');
    await page.waitForLoadState('load');
    await page.keyboard.press('Tab');
    await page.mouse.click(10, 10);
    await page.evaluate(() => document.dispatchEvent(new CustomEvent('sp:router-ready')));
    await shows(page, 'c', 'c 0 0');
    assert.equal(await page.evaluate(() => document.activeElement === document.body), true);
    await page.close();
  });
  await t.test('a routed redraw hands the first click to the nested control as soon as the region is ready', async () => {
    const page = await open('routed');
    await page.waitForLoadState('load');
    assert.equal(await page.textContent('#a'), 'a -1 0');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'a');
    await page.evaluate(() => {
      document.dispatchEvent(new CustomEvent('sp:router-ready'));
      window.first = document.querySelector('#a');
      window.first.click();
    });
    await shows(page, 'a', 'a 1 1');
    assert.equal(await page.evaluate(() => window.first === document.querySelector('#a')), true);
    await page.close();
  });
  for (const name of ['lazy', 'alone', 'routedLazy']) await t.test(`${name}: the server's HTML of a part stays until its file is here`, async () => {
    assert.match(html['demo/Lazy'], /id="part">part<.*id="loading">wait</s);
    const page = await browser.newPage();
    const said = [];
    page.on('console', (message) => { if (message.type() === 'error') said.push(message.text()); });
    page.on('pageerror', (error) => said.push(String(error)));
    let release;
    const wait = new Promise((done) => { release = done; });
    const requested = page.waitForRequest(/\/part-[^/]*\.js/);
    await page.route(/\/part-[^/]*\.js/, async (route) => { await wait; await route.continue(); });
    await page.addInitScript(() => { const look = () => { const now = Boolean(document.querySelector('#part')); if (window.had && !now) window.gone = true; window.had ||= now; requestAnimationFrame(look); }; requestAnimationFrame(look); });
    await page.goto(`http://127.0.0.1:${server.address().port}/${name}`, { waitUntil: 'commit' });
    await page.waitForSelector('#part');
    if (name === 'routedLazy') {
      await page.waitForLoadState('load');
      await page.evaluate(() => document.dispatchEvent(new CustomEvent('sp:router-ready')));
    }
    await requested;
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))));
    release();
    await page.waitForFunction(() => document.body.dataset.ready === '1' && document.querySelector('#own #part'), null, { timeout: 5000 });
    assert.equal(await page.evaluate(() => Boolean(window.gone)), false, 'the part was never missing');
    assert.deepEqual(said, []);
    await page.close();
  });
  await t.test('after a navigation, an island inside another one takes the focus', async () => {
    const empty = plain('Search').replace(/ data-sp-ssr="1">.*<\/div>$/s, '></div>');
    for (const [field, inside] of [['search', plain('Search')], ['search', empty], ['ok', plain('Dialog')]]) {
      const page = await open('menu');
      await page.waitForLoadState('load');
      await page.focus('#menu');
      await page.evaluate((next) => { document.querySelector('main').innerHTML = next; }, wrap(inside));
      await page.waitForFunction((id) => document.activeElement?.id === id, field, { timeout: 5000 });
      await page.waitForTimeout(100);
      assert.equal(await page.evaluate(() => document.activeElement.id), field);
      if (field === 'search') assert.equal(await page.textContent('#focused'), '1');
      await page.close();
    }
  });
  await t.test('a new layout keeps its server content while a child script is still loading', async () => {
    const page = await open('menu');
    await page.waitForLoadState('load');
    await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
    await page.evaluate(next => { document.querySelector('main').innerHTML = next; }, wrap(plain('Plain')));
    await shows(page, 'label', 'x');
    await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
    assert.equal(await page.locator('#plain').count(), 1);
    await page.addScriptTag({ type: 'module', url: manifest['demo/Plain'].scripts[0] });
    await page.waitForFunction(() => document.body.classList.contains('inner'));
    assert.deepEqual(await page.locator('#plain').allTextContents(), ['plain']);
    await page.close();
  });
  await t.test('after a navigation, nobody sees what the build drew for one whose surroundings have changed since', async () => {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${server.address().port}/?outer=rendered`);
    await shows(page, 'a', 'a 0 0');
    await page.click('#a');
    await shows(page, 'a', 'a 1 1');
    await page.evaluate((next) => {
      window.seen = [];
      const look = () => { const text = document.querySelector('#next #a')?.textContent ?? '-'; if (window.seen.at(-1) !== text) window.seen.push(text); requestAnimationFrame(look); };
      look();
      const at = document.createElement('div');
      at.id = 'next';
      at.innerHTML = next;
      document.querySelector('[data-sp-react-island="demo/Outer"] p').after(at);
    }, inner('a'));
    await page.waitForFunction(() => document.querySelector('#next #a')?.textContent === 'a 1 0', null, { timeout: 5000 });
    assert.ok(html['demo/Inner'].includes('-1'), 'the build drew it with nothing around it');
    assert.deepEqual((await page.evaluate(() => window.seen)).filter((text) => text.includes('-1')), []);
    await page.close();
  });
  await t.test('after a navigation, one inside waits for the outer script', async () => {
    const page = await open('home');
    await shows(page, 'b', 'b -1 0');
    await page.waitForFunction(() => document.readyState === 'complete');
    await page.evaluate((html) => { document.querySelector('main').innerHTML = html; }, wrap(inner('a')));
    await page.waitForTimeout(200);
    await page.addScriptTag({ type: 'module', url: manifest['demo/Outer'].scripts[0] });
    await shows(page, 'a', 'a 0 0');
    // And doesn't wait for one that never comes.
    await page.evaluate((html) => { document.querySelector('main').innerHTML = html; }, other('Gone', inner('c')));
    await shows(page, 'c', 'c -1 0');
    await page.close();
  });
});

test('an imported app\'s island that read the clock gets its attributes from the visitor\'s', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('./.nested-clock-', import.meta.url)));
  t.after(() => { delete process.env.SP_FRONTEND_REACT_APP; return rm(root, { recursive: true, force: true }); });
  await writeFiles(root, {
    'package.json': '{"name":"clock","private":true,"type":"module"}',
    'sp/components/Menu.tsx': '"use client"; import { useEffect, useState } from "react"; export function Menu() { const [at] = useState(() => Date.now()); useEffect(() => { document.body.dataset.ready = String(at); }, []); return <a id="menu" href={"/at/" + at} className={"c" + at}>Menu</a>; }',
    'sp/app/page.tsx': 'import { Menu } from "../components/Menu"; export default () => <Menu />;',
  });
  process.env.SP_FRONTEND_REACT_APP = 'next';
  const { 'demo/Menu': made } = await buildReactIslands({ root, dir: 'sp', logLevel: 'silent', pages: [{ file: 'sp/app/page.tsx', layouts: [], pattern: '/' }], islands: [{ id: 'island-menu', namespace: 'demo/Menu', source: 'sp/components/Menu.tsx', exportName: 'Menu', ssrCases: [] }] });
  const [{ html: [html], redraw }] = Object.values(JSON.parse(await readFile(path.join(root, 'sp/_generated/react-islands.json'), 'utf8')).drawings);
  const server = createServer(async (request, response) => {
    if (request.url.startsWith('/spacepress-islands/')) { response.setHeader('content-type', 'text/javascript'); response.end(await readFile(path.join(root, 'public', request.url.split('?')[0]))); return; }
    response.setHeader('content-type', 'text/html');
    response.end(`<!doctype html><body><div data-sp-react-island="demo/Menu" data-sp-props="{}" data-sp-ssr="1"${redraw === 0 ? ' data-sp-redraw="1"' : ''}>${html}</div><script type="module" src="${made.scripts[0]}"></script>`);
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  t.after(() => server.close());
  const browser = await playwright().chromium.launch({ executablePath: chromiumPath() });
  t.after(() => browser.close());
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  await page.waitForFunction(() => document.body.dataset.ready, null, { timeout: 5000 });
  const { at, link } = await page.evaluate(() => ({ at: document.body.dataset.ready, link: document.querySelector('#menu').outerHTML }));
  assert.equal(link, `<a id="menu" href="/at/${at}" class="c${at}">Menu</a>`);
  assert.notEqual(link, html);
  assert.deepEqual(errors, []);
});
