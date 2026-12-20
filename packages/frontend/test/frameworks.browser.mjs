import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { buildFrontend, buildReactIslands } from '../src/index.mjs';
import { compiler, playwright, serveWordPress, writeFiles } from './helpers.mjs';

const { chromium } = playwright();
// One browser for the file; each test opens its own page.
let browser;
after(() => browser?.close());

async function openPage(t) {
  browser ??= await chromium.launch();
  const page = await browser.newPage();
  t.after(() => page.close());
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  return { page, errors };
}

/** Opens `html` at origin, serving /spacepress-islands/ from root's public directory. */
async function openIslands(t, root, origin, html) {
  const { page, errors } = await openPage(t);
  await page.route(`${origin}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname === '/') return route.fulfill({ contentType: 'text/html', body: html });
    if (!pathname.startsWith('/spacepress-islands/')) return route.abort();
    return route.fulfill({ path: path.join(root, 'public', pathname), contentType: 'text/javascript' });
  });
  await page.goto(`${origin}/`);
  return { page, errors };
}

test('one WordPress route loads interactive React, Preact and Vue components', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('./.frontend-frameworks-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  const files = {
    'spacepress.config.ts': `
      import { defineConfig } from 'spacepress';
      export default defineConfig({ name: 'mixed-frameworks' });
    `,
    'sp/app/page.tsx': `
      import { frontend } from '../_generated/frontend';
      export const metadata = frontend.main;
      export default function Page() {
        return <main><div id="react" /><div id="preact" /><div id="vue" /></main>;
      }
    `,
    'browser/index.ts': `
      import './react.tsx';
      import './preact.tsx?fixture=preact';
      import preactSource from './preact.tsx?raw';
      import { createApp } from 'vue';
      import Counter from './Counter.vue';
      if (!preactSource.includes('<Counter />')) throw new Error('Vite did not preserve the raw source.');
      createApp(Counter).mount('#vue');
    `,
    'browser/react.tsx': `
      import { useState } from 'react';
      import { createRoot } from 'react-dom/client';
      function Counter() {
        const [count, setCount] = useState(0);
        return <button onClick={() => setCount(count + 1)}>React {count}</button>;
      }
      createRoot(document.querySelector('#react')!).render(<Counter />);
    `,
    'browser/preact.tsx': `
      import { render } from 'preact';
      import { useState } from 'preact/hooks';
      function Counter() {
        const [count, setCount] = useState(0);
        return <button onClick={() => setCount(count + 1)}>Preact {count}</button>;
      }
      render(<Counter />, document.querySelector('#preact')!);
    `,
    'browser/Counter.vue': `
      <script setup lang="ts">
        import { ref } from 'vue';
        const count = ref<number>(0);
      </script>
      <template><button @click="count++">Vue {{ count }}</button></template>
      <style scoped>button { color: rgb(31, 71, 131); }</style>
    `,
  };
  await writeFiles(root, files);
  const frameworks = { preact: ['browser/preact.tsx'], vue: true };
  await buildFrontend({ root, frameworks });
  execFileSync(compiler, ['build', root]);

  const url = await serveWordPress(t, root);
  const { page, errors } = await openPage(t);
  await page.goto(url);
  for (const framework of ['React', 'Preact', 'Vue']) {
    const button = page.getByRole('button', { name: `${framework} 0`, exact: true });
    await button.click();
    await page.getByRole('button', { name: `${framework} 1`, exact: true }).waitFor();
  }
  const color = await page.getByRole('button', { name: 'Vue 1', exact: true }).evaluate((button) => getComputedStyle(button).color);
  assert.equal(color, 'rgb(31, 71, 131)');
  assert.deepEqual(errors, []);
});

test('React islands reuse their root across router updates and release it on removal', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('./.frontend-navigation-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, 'sp/components'), { recursive: true });
  const source = 'sp/components/Panel.tsx';
  await writeFile(path.join(root, source), `
    import { useLayoutEffect, useState } from 'react';
    import { createPortal } from 'react-dom';
    export function Panel({ title, children }) {
      const [count, setCount] = useState(0);
      const [open, setOpen] = useState(false);
      useLayoutEffect(() => {
        const show = () => setOpen(true);
        document.addEventListener('open-panel', show);
        return () => document.removeEventListener('open-panel', show);
      }, []);
      return <section>
        <button onClick={() => setCount(count + 1)}>{title} {count}</button>
        {open && createPortal(<dialog open><p>{title}{children}</p></dialog>, document.body)}
      </section>;
    }
  `);
  const saved = 'sp/components/Saved.ts';
  await writeFile(path.join(root, saved), `export function Saved() { return 'Saved'; }`);
  const manifest = await buildReactIslands({
    root, dir: 'sp', logLevel: 'silent',
    islands: [
      { id: 'panel', namespace: 'test/Panel', source, exportName: 'Panel' },
      { id: 'saved', namespace: 'test/Saved', source: saved, exportName: 'Saved' },
    ],
  });
  // Shared chunks must ship alongside each island. The plugin skips hidden files.
  const output = path.join(root, 'public/spacepress-islands');
  const { files } = JSON.parse(await readFile(path.join(output, '.spacepress-immutable.json'), 'utf8'));
  for (const asset of await readdir(path.join(output, 'assets'))) {
    assert.ok(files.includes(`assets/${asset}`), `Unpublished asset: ${asset}`);
  }
  const { page, errors } = await openIslands(t, root, 'http://islands.test', `<!doctype html>
    <main><div data-sp-react-island="test/Panel" data-sp-props='{"title":"Map"}' data-sp-has-children="1"><sp-slot><strong>Notes</strong></sp-slot></div></main>
    <script type="module" src="${manifest['test/Panel'].scripts[0]}"></script>
    <script type="module" src="${manifest['test/Saved'].scripts[0]}"></script>`);
  const button = (name) => page.getByRole('button', { name, exact: true });
  await button('Map 0').click();
  await button('Map 1').waitFor();
  await page.evaluate(() => {
    // WordPress retains the host and its children, replacing the host attributes.
    const host = document.querySelector('[data-sp-react-island]');
    const show = (title) => {
      host.removeAttribute('data-sp-hydrated');
      host.removeAttribute('data-sp-scheduled');
      host.dataset.spProps = JSON.stringify({ title });
    };
    history.replaceState('Map', '', '/');
    window.addEventListener('popstate', (event) => show(event.state));
    history.pushState('Logbook', '', '/logbook/');
    show('Logbook');
    document.dispatchEvent(new CustomEvent('sp:navigated'));
  });
  const logbook = page.getByRole('button', { name: /^Logbook / });
  await logbook.waitFor();
  assert.equal(await logbook.textContent(), 'Logbook 1');
  await page.goBack();
  await button('Map 1').waitFor();
  await page.goForward();
  await button('Logbook 1').waitFor();
  await page.evaluate(() => {
    document.body.append(document.createElement('footer'));
    document.dispatchEvent(new Event('open-panel'));
  });
  const dialogs = page.getByRole('dialog');
  await dialogs.first().waitFor();
  // A closed drawer has no mounted slot while props change. Its original content
  // must still be there when it opens, until the server explicitly clears it.
  assert.deepEqual(await dialogs.allTextContents(), ['LogbookNotes']);
  // The host must also be valid phrasing content around an inline slot.
  assert.equal(await dialogs.locator('p div').count(), 0);
  assert.equal(await dialogs.locator('p sp-slot strong').textContent(), 'Notes');
  const host = page.locator('main [data-sp-react-island]');
  await host.evaluate((el) => el.removeAttribute('data-sp-has-children'));
  await dialogs.locator('sp-slot').waitFor({ state: 'detached' });
  await host.evaluate((el) => { el.dataset.spHasChildren = '1'; });
  await dialogs.locator('sp-slot').waitFor({ state: 'attached' });
  assert.deepEqual(await dialogs.allTextContents(), ['Logbook']);
  // A new route can insert server children next to an already mounted root.
  // The slot belongs in the portal only, even when the island props stay the same.
  const insertSlot = (text) => host.evaluate((el, text) => {
    const slot = document.createElement('sp-slot');
    slot.textContent = text;
    window.routeSlot = slot;
    el.prepend(slot);
  }, text);
  await insertSlot('First survey');
  await host.evaluate((el) => { el.dataset.spProps = JSON.stringify({ title: 'Crew' }); });
  await button('Crew 1').waitFor();
  assert.deepEqual(await dialogs.allTextContents(), ['CrewFirst survey']);
  assert.equal(await host.locator('sp-slot').count(), 0);
  await insertSlot('Next survey');
  await dialogs.getByText('Next survey', { exact: true }).waitFor({ timeout: 5000 });
  assert.equal(await host.locator('sp-slot').count(), 0);
  await page.evaluate(() => { window.routeSlot.textContent = 'Updated survey'; });
  assert.deepEqual(await dialogs.allTextContents(), ['CrewUpdated survey']);
  await host.evaluate((el) => { el.prepend(window.routeSlot); });
  await dialogs.getByText('Updated survey', { exact: true }).waitFor({ timeout: 5000 });
  assert.equal(await host.locator('sp-slot').count(), 0);
  await page.locator('main').evaluate((main) => main.remove());
  await dialogs.waitFor({ state: 'detached' });
  await page.evaluate(() => {
    const panel = document.createElement('div');
    panel.dataset.spReactIsland = 'test/Panel';
    panel.dataset.spProps = JSON.stringify({ title: 'Guide' });
    panel.dataset.spLoading = 'interaction';
    document.body.append(panel);
  });
  const panel = page.locator('[data-sp-react-island]');
  assert.equal(await panel.textContent(), '');
  await panel.dispatchEvent('pointerenter');
  await button('Guide 0').waitFor();
  await page.evaluate(() => document.dispatchEvent(new Event('open-panel')));
  await dialogs.first().waitFor();
  assert.deepEqual(await dialogs.allTextContents(), ['Guide']);
  await panel.evaluate((host) => {
    host.removeAttribute('data-sp-loading');
    host.dataset.spReactIsland = 'test/Saved';
  });
  await page.getByText('Saved', { exact: true }).waitFor();
  assert.equal(await dialogs.count(), 0);
  assert.deepEqual(errors, []);
});

test('React blocks map direct fields in the editor without changing saved or hydrated markup', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('./.frontend-fields-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, 'sp/components'), { recursive: true });
  const source = 'sp/components/Pricing.tsx';
  await writeFile(path.join(root, source), `
    import { useState } from 'react';
    import { Link as PageLink } from 'spacepress/app';
    const Label = ({ children }) => <em>{children}</em>;
    function Header({ heading }) { return <header><Label>{heading}</Label></header>; }
    export default function Pricing({ title: label, plans, banner }) {
      const [clicks, addClick] = useState(0);
      const { photo: image } = banner;
      return <section>
        <h2>{label}</h2><i>{label.toUpperCase()}</i>
        <Header heading={label} /><Header heading={label.toUpperCase()} />
        <button onClick={() => addClick(clicks + 1)}>Count {clicks}</button>
        <img src={image} alt="" />
        <img src={image} {...{ src: '/override.jpg' }} alt="" />
        {plans.map(({name, link, features}, index) =>
          <article key={index}>
            <Header heading={name} />
            <a href={link}>Choose {name}!</a>
            <PageLink href={link}>{name}</PageLink>
            {features.map((feature, index) => <p key={index}>{feature}</p>)}
          </article>)}
        {plans.filter(p => p.name).map(({name}) => <strong key={name}>{name}</strong>)}
      </section>;
    }
  `);
  const manifest = await buildReactIslands({
    root, dir: 'sp', logLevel: 'silent',
    islands: [{ id: 'price', namespace: 'test/Pricing', source, exportName: 'default', isDefault: true, isBlock: true, blockName: 'test/pricing' }],
  });
  const price = manifest['test/Pricing'];
  const { page, errors } = await openIslands(t, root, 'http://fields.test', `<!doctype html>
    <main data-sp-react-island="test/Pricing" data-sp-props='{"title":"Public","banner":{},"plans":[]}'></main>
    <div id="canvas"></div>
    <script type="module" src="${price.scripts[0]}"></script>
    <script type="module" src="${price.blockScripts[0]}"></script>`);
  await page.getByRole('heading', { name: 'Public' }).waitFor();
  assert.equal(await page.locator('main [data-sp-edit]').count(), 0);
  const saved = await page.evaluate(() => {
    const adapter = window.spReactBlocks['test/pricing'];
    const props = {
      title: 'Plans', banner: { photo: '/banner.jpg' },
      plans: [{ name: 'Premium', link: '/premium', features: ['Kit', 'Guide'] }, { name: 'Basic', link: '/basic', features: ['Guide'] }],
    };
    const instance = adapter.mount(document.querySelector('#canvas'), props, false, undefined, (path) => path.join('.'));
    window.changeTitle = () => instance.update({ ...props, title: 'Packages' });
    return adapter.renderHtml(props, false);
  });
  assert.doesNotMatch(saved, /data-sp-edit/);
  assert.match(saved, /Choose <!-- -->Premium<!-- -->!/);
  const canvas = page.locator('#canvas');
  await canvas.locator('h2[data-sp-edit="title"]').waitFor({ timeout: 5000 });
  assert.deepEqual(await canvas.locator('img').evaluateAll((nodes) => nodes.map((node) => node.dataset.spEditMedia ?? null)),
    ['banner.photo', null]);
  assert.equal(await canvas.locator('a').first().getAttribute('data-sp-edit-url'), 'plans.0.link');
  assert.equal(await canvas.locator('a[data-sp-edit="plans.1.name"]').getAttribute('data-sp-edit-url'), 'plans.1.link');
  assert.equal(await canvas.locator('a [data-sp-edit="plans.1.name"]').textContent(), 'Basic');
  assert.deepEqual(await canvas.locator('em').evaluateAll((nodes) => nodes.map((node) => node.dataset.spEdit ?? null)),
    ['title', null, 'plans.0.name', 'plans.1.name']);
  assert.equal(await canvas.locator('article').last().getAttribute('data-sp-edit-item'), 'plans.1');
  assert.equal(await canvas.locator('[data-sp-edit="plans.0.features.1"]').textContent(), 'Guide');
  assert.equal(await canvas.locator('i[data-sp-edit], strong[data-sp-edit], button [data-sp-edit]').count(), 0);
  await canvas.getByRole('button', { name: 'Count 0' }).click();
  await canvas.getByRole('button', { name: 'Count 1' }).waitFor();
  await page.evaluate(() => window.changeTitle());
  await canvas.getByRole('heading', { name: 'Packages' }).waitFor();
  assert.equal(await canvas.getByRole('button').textContent(), 'Count 1');
  assert.deepEqual(errors, []);
});
