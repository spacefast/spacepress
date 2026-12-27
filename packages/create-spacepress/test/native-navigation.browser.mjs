import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { apply } from '../lib/import/apply.mjs';
import { plan } from '../lib/import/index.mjs';
import { launch } from '../../../tests/differential/client/chromium.mjs';

// Build the files the importer copies, using the frontend package's React and Vite.
const frontend = new URL('../../frontend/', import.meta.url);
const local = createRequire(new URL('package.json', frontend));
const { build } = await import(pathToFileURL(local.resolve('vite')));

async function bundle() {
  const entry = fileURLToPath(new URL('fixture.jsx', frontend));
  const bindings = fileURLToPath(new URL('../lib/import/files/navigation.jsx', import.meta.url));
  const result = await build({
    root: fileURLToPath(frontend), configFile: false, publicDir: false, logLevel: 'silent',
    resolve: { dedupe: ['react', 'react-dom'] },
    plugins: [{ name: 'fixture', resolveId: (id) => id === entry ? id : null, load: (id) => id === entry ? fixture(bindings) : null }],
    build: { write: false, rolldownOptions: { input: entry } },
  });
  return result.output.find((file) => file.isEntry).code;
}

const fixture = (bindings) => `
  import React, { StrictMode, useEffect, useState } from 'react';
  import { createRoot } from 'react-dom/client';
  import {
    Asset, Link, Outlet, RouterProvider, createFileRoute, createLazyRoute, createRootRouteWithContext,
    createRoute, createRouter, getRouteApi, notFound, useBlocker, useCanGoBack, useLoaderData, useLocation,
    useMatch, useRouterState, useTags,
  } from ${JSON.stringify(bindings)};

  const root = createRootRouteWithContext()({
    component: Layout,
    head: () => ({ meta: [{ title: 'Garden' }, { name: 'robots', content: 'noindex' }] }),
  });
  function Layout() {
    const [draft, setDraft] = useState('');
    const plant = useMatch({ from: '/plants/$id', shouldThrow: false, select: m => m.params.id });
    const tags = useTags();
    return <>
      {tags.map(tag => <Asset key={JSON.stringify(tag)} {...tag}>
        {tag.tag === 'title' && draft ? draft : tag.children}
      </Asset>)}
      <input value={draft} onChange={e => setDraft(e.target.value)} />
      <Link id="home" to="/">Home</Link>
      <Link id="detail" to="/plants/$id" params={{ id: 'red rose' }} search={{ page: 2 }}
        activeProps={{ className: 'selected' }}>{({ isActive }) => isActive ? plant : 'Visit'}</Link>
      <Link id="missing" to="/unknown">Unknown</Link>
      <Link id="bad" to="/plants/bad">Bad</Link>
      <Link id="gone" to="/plants/gone">Gone</Link>
      <Link id="empty" to="/plants/empty">Empty</Link>
      <Link id="slow" to="/slow">{({ isTransitioning }) => isTransitioning ? 'Waiting' : 'Slow'}</Link>
      <Link id="pick" to="/pick">Choose</Link>
      <Outlet />
    </>;
  }
  const home = createFileRoute('/')({
    component: function Home() {
      const guard = useBlocker({
        shouldBlockFn: ({ current, next }) => current.pathname !== next.pathname,
        withResolver: true,
      });
      return guard.status === 'blocked'
        ? <><button onClick={guard.reset}>Stay</button><button onClick={guard.proceed}>Leave</button></>
        : <h1>Home</h1>;
    },
  }).update({ id: '/', path: '/', getParentRoute: () => root });

  const api = getRouteApi('/plants/$id');
  const plant = createRoute({
    path: 'plants/$id', getParentRoute: () => root,
    beforeLoad: ({ context }) => ({ label: context.site.toUpperCase() }),
    loaderDeps: ({ search }) => ({ page: search.page }),
    loader: ({ params, deps }) => {
      if (params.id === 'bad') throw new Error('Try again');
      if (params.id === 'gone') throw notFound({ data: 'Gone' });
      return params.id + ' ' + deps.page;
    },
    head: ({ loaderData }) => ({ meta: [{ title: loaderData }, { name: 'robots', content: 'index' }] }),
    errorComponent: ({ error }) => <h1>{error.message}</h1>,
    notFoundComponent: ({ data }) => <h1>{data}</h1>,
  }).lazy(async () => createLazyRoute('/plants/$id')({
    component: function Plant() {
      const data = useLoaderData({ from: '/plants/$id' });
      const { label } = api.useRouteContext();
      const navigate = api.useNavigate();
      const canGoBack = useCanGoBack();
      if (api.useParams().id === 'empty') throw notFound({ data: 'Empty screen' });
      return <>
        <h1>{label} {data}</h1>
        {canGoBack && <button onClick={() => navigate({ search: prev => ({ page: prev.page + 1 }) })}>Next</button>}
      </>;
    },
  }));
  const slow = createRoute({
    path: 'slow', getParentRoute: () => root, pendingMs: 100,
    loader: () => new Promise(resolve => { window.complete = resolve; }),
    pendingComponent: () => <h1>Loading {root.useRouteContext().site}</h1>,
    component: () => <h1>Slow page</h1>,
  });
  const nested = createRoute({
    path: 'parent', getParentRoute: () => root, pendingMinMs: 500,
    loader: () => new Promise(resolve => { window.completeParent = resolve; }),
    pendingComponent: () => <h1>Loading parent</h1>,
  });
  nested.addChildren([createRoute({
    path: 'child', getParentRoute: () => nested, pendingMinMs: 20,
    loader: () => new Promise(resolve => { window.completeChild = resolve; }),
    pendingComponent: () => <h1>Loading child</h1>,
    component: () => <h1>Child</h1>,
  })]);
  // An effect may finish an in-page operation by replacing the search.
  // The pending URL must not restart that effect with the old route data.
  const pick = createFileRoute('/pick')({
    component: function Choose() {
      const choice = useMatch({ from: '/pick', select: match => match.search.choice });
      const open = useRouterState({ select: state => state.location.pathname === '/pick' });
      const navigate = pick.useNavigate();
      return open && <Selection choice={choice} onSelect={value => navigate({ search: { choice: value }, replace: true })} />;
    },
  }).update({ id: '/pick', path: '/pick', getParentRoute: () => root });
  function Selection({ choice, onSelect }) {
    const location = useLocation();
    useEffect(() => { if (!choice) onSelect('rose'); }, [choice, onSelect]);
    return <h1>{choice} {location.searchStr}</h1>;
  }
  const router = createRouter({
    routeTree: root._addFileChildren({ home, plant, slow, pick, nested })._addFileTypes(),
    defaultPendingMinMs: 300,
    defaultNotFoundComponent: () => <h1>Unknown URL</h1>,
    context: { site: 'garden' },
  });
  createRoot(document.querySelector('main')).render(<StrictMode><RouterProvider router={router} /></StrictMode>);
`;

test('native navigation keeps the layout and resolves links, blockers, lazy pages and head tags', async (t) => {
  const script = await bundle();
  const browser = await launch();
  t.after(() => browser.close());
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.route('**/*', (route) => {
    switch (route.request().url()) {
      case 'https://garden.example/parent/child':
      case 'https://garden.example/slow':
      case 'https://garden.example/slow/unknown':
      case 'https://garden.example/': return route.fulfill({ contentType: 'text/html', body:
        '<!doctype html><title>Initial</title><meta name="robots" content="initial"><main></main><script type="module" src="/app.js"></script>' });
      case 'https://garden.example/app.js': return route.fulfill({ contentType: 'text/javascript', body: script });
      default: return route.abort();
    }
  });
  await page.goto('https://garden.example/');
  const heading = (name) => page.getByRole('heading', { name, exact: true }).waitFor();
  const button = (name) => page.getByRole('button', { name }).click();
  const robots = () => page.locator('head meta[name=robots]').getAttribute('content');
  await heading('Home');
  assert.equal(await page.title(), 'Garden');
  assert.equal(await robots(), 'noindex');
  assert.equal(await page.getAttribute('#detail', 'href'), '/plants/red%20rose?page=2');
  await page.fill('input', 'Draft');
  await page.click('#detail');
  await button('Stay');
  await heading('Home');
  assert.equal(page.url(), 'https://garden.example/');
  await page.click('#detail');
  await button('Leave');
  await heading('GARDEN red rose 2');
  assert.equal(await page.title(), 'Draft');
  assert.equal(await page.inputValue('input'), 'Draft');
  assert.equal(await robots(), 'index');
  assert.equal(await page.locator('#detail.selected[aria-current=page]').innerText(), 'red rose');
  await page.fill('input', '');
  assert.equal(await page.title(), 'red rose 2');
  await button('Next');
  await heading('GARDEN red rose 3');
  assert.equal(await page.title(), 'red rose 3');
  await page.goBack();
  await heading('GARDEN red rose 2');
  await page.click('#bad');
  await heading('Try again');
  await page.click('#gone');
  await heading('Gone');
  await page.click('#empty');
  await heading('Empty screen');
  await page.click('#detail');
  await heading('GARDEN red rose 2');
  await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
  await page.clock.pauseAt(new Date('2026-01-01T00:01:00Z'));
  await page.click('#slow');
  await page.clock.runFor(100);
  await heading('Loading garden');
  assert.equal(await page.innerText('#slow'), 'Waiting');
  await page.evaluate(() => window.complete());
  await page.clock.runFor(299);
  assert.equal(await page.innerText('h1'), 'Loading garden');
  await page.clock.runFor(1);
  await heading('Slow page');
  assert.equal(await page.innerText('#slow'), 'Slow');
  await page.click('#detail');
  await heading('GARDEN red rose 2');
  await page.click('#slow');
  await page.clock.runFor(100);
  await heading('Loading garden');
  await page.evaluate(() => window.complete());
  await page.click('#missing');
  await heading('Unknown URL');
  await page.clock.runFor(300);
  assert.equal(await page.innerText('h1'), 'Unknown URL');
  assert.equal(await page.title(), 'Garden');
  assert.equal(await robots(), 'noindex');
  await page.click('#pick');
  await heading('rose ?choice=rose');
  await page.goto('https://garden.example/parent/child');
  await heading('Loading parent');
  await page.evaluate(() => window.completeParent());
  await page.clock.runFor(499);
  assert.equal(await page.innerText('h1'), 'Loading parent');
  assert.equal(await page.evaluate(() => typeof window.completeChild), 'function');
  await page.clock.runFor(1);
  await heading('Loading child');
  await page.evaluate(() => window.completeChild());
  await page.clock.runFor(19);
  assert.equal(await page.innerText('h1'), 'Loading child');
  await page.clock.runFor(1);
  await heading('Child');
  await page.clock.resume();
  await page.goto('https://garden.example/slow');
  await heading('Loading garden');
  await page.evaluate(() => window.complete());
  await heading('Slow page');
  await page.goto('https://garden.example/slow/unknown');
  await heading('Unknown URL');
  assert.deepEqual(errors, []);
});

test('an imported SPA loads a split view on navigation without a Start or Router install', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('test/.navigation-', frontend)));
  t.after(() => rm(root, { recursive: true, force: true }));
  const files = {
    'package.json': JSON.stringify({ dependencies: { '@tanstack/react-start': '1', '@tanstack/react-router': '1', react: '19', 'react-dom': '19' } }),
    'vite.config.ts': `import { tanstackStart } from "@tanstack/react-start/plugin/vite";
      export default { plugins: [tanstackStart({ spa: { enabled: true },
        router: { codeSplittingOptions: { defaultBehavior: [["component"]] } } })] };`,
    'src/router.tsx': `import { createRouter } from "@tanstack/react-router";
      import { routeTree } from "./routeTree.gen";
      export function getRouter() { return createRouter({ routeTree }); }`,
    'src/routes/root.tsx': `import { createRootRoute, Outlet, Link } from "@tanstack/react-router";
      export const Route = createRootRoute({ component: () => <><Link to="/garden">Visit</Link><Outlet /></> });`,
    'src/routes/garden.tsx': `import { createFileRoute } from "@tanstack/react-router";
      import { Garden as View } from "../view";
      export const Route = createFileRoute("/garden")({ component: View });`,
    'src/view.tsx': `document.title = 'Garden loaded'; export function Garden() { return <h1>Roses</h1>; }`,
    'src/routeTree.gen.ts': `import { Route as root } from "./routes/root";
      import { Route as garden } from "./routes/garden";
      export interface FileRoutesByTo { "/": typeof root; "/garden": typeof garden }
      export const routeTree = root.addChildren([garden.update({ id: "/garden", path: "/garden" })]);`,
  };
  for (const [file, text] of Object.entries(files)) {
    await mkdir(dirname(join(root, file)), { recursive: true });
    await writeFile(join(root, file), text);
  }
  const state = plan(root, { clientRouting: 'native' });
  assert.deepEqual(state.blocks, []);
  await apply(state, root);
  const { output } = await build({
    root, configFile: false, publicDir: false, logLevel: 'silent',
    build: { write: false, rolldownOptions: { input: join(root, state.clientEntry) } },
  });
  const entry = output.find((file) => file.isEntry);
  const browser = await launch();
  t.after(() => browser.close());
  const page = await browser.newPage();
  await page.route('**/*', (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/') return route.fulfill({ contentType: 'text/html',
      body: `<!doctype html><title>Home</title><div id="spacepress-app"></div><script type="module" src="/${entry.fileName}"></script>` });
    const asset = output.find((file) => '/' + file.fileName === path);
    return asset ? route.fulfill({ contentType: 'text/javascript', body: asset.code }) : route.abort();
  });
  await page.goto('https://garden.example/');
  const visit = page.getByRole('link', { name: 'Visit' });
  await visit.waitFor();
  assert.equal(await page.title(), 'Home');
  await visit.click();
  await page.getByRole('heading', { name: 'Roses' }).waitFor();
  assert.equal(await page.title(), 'Garden loaded');
  assert.equal(page.url(), 'https://garden.example/garden');
});
