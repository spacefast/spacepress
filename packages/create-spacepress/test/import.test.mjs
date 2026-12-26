// The importer's plan for small apps: what it writes, and what it refuses. No compiler needed.
// test/import/import.browser.mjs runs whole imported apps on WordPress.
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { cp, link, lstat, mkdir, mkdtemp, readFile, readdir, realpath, rm, symlink, writeFile } from 'node:fs/promises';
import { EventEmitter } from 'node:events';
import { stripTypeScriptTypes } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { BACKUP, KEPT, apply, installed, undo } from '../lib/import/apply.mjs';
import { plan, strangers } from '../lib/import/index.mjs';

const exec = promisify(execFile);
const command = fileURLToPath(new URL('../bin/create-spacepress.mjs', import.meta.url));
const layout = 'export default function Layout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }';

async function app(t, files, dependencies = { next: '16.0.0', react: '19.0.0', 'react-dom': '19.0.0' }) {
  const root = await mkdtemp(join(tmpdir(), 'spacepress-import-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const all = { 'package.json': JSON.stringify({ name: 'demo', dependencies }), 'node_modules/@types/react/package.json': '{}', ...(dependencies.next ? { 'app/layout.tsx': layout } : {}), ...files };
  for (const [file, text] of Object.entries(all)) { await mkdir(dirname(join(root, file)), { recursive: true }); await writeFile(join(root, file), text); }
  return root;
}
const start = { '@tanstack/react-start': '1.0.0', '@tanstack/react-router': '1.0.0', react: '19.0.0', 'react-dom': '19.0.0' };
const root = 'import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router"; export const Route = createRootRoute({ component: Root }); function Root() { return <html><head><HeadContent /></head><body><Outlet /><Scripts /></body></html>; }';
const reasons = (state) => state.blocks.map(({ at, reason }) => `${at} ${reason}`).join('\n');

const spa = {
  'vite.config.ts': 'import { tanstackStart } from "@tanstack/react-start/plugin/vite"; export default { plugins: [tanstackStart({ spa: { enabled: true } })] };',
  'src/router.tsx': 'import { createRouter } from "@tanstack/react-router"; import { routeTree } from "./routeTree.gen"; export function getRouter() { return createRouter({ routeTree }); }',
  'src/routes/__root.tsx': 'import { createRootRoute, Outlet } from "@tanstack/react-router"; export const Route = createRootRoute({ component: Outlet });',
  'src/routes/_group.posts.$id.tsx': 'import { createFileRoute } from "@tanstack/react-router"; export const Route = createFileRoute("/_group/posts/$id")({ beforeLoad: ({context}) => context, loader: ({params}) => params.id });',
  'src/routeTree.gen.ts': `import { Route as root } from "./routes/__root";
    import { Route as post } from "./routes/_group.posts.$id";
    export interface FileRoutesByTo { "/": typeof root; "/posts/$id": typeof post }
    export const routeTree = root.addChildren([post]);`,
};

test('a Start SPA keeps browser guards and maps generated destinations to native pages, including after undo', async (t) => {
  const dir = await app(t, { ...spa, 'public/_redirects': '/old /posts/1 301\n' }, start);
  const state = plan(dir, { clientRouting: true });
  assert.deepEqual(state.blocks, []);
  assert.deepEqual(state.routes.map(({ file }) => file), ['sp/app/page.tsx', 'sp/app/posts/[id]/page.tsx']);
  assert.deepEqual(state.requests.redirects, [{ source: '/old', destination: '/posts/1', statusCode: 301 }]);
  assert.equal(state.browser.has('src/routes/_group.posts.$id.tsx'), true);
  assert.equal(state.browser.has(state.clientEntry), true);
  assert.equal(state.shim, undefined);
  await apply(state, dir);
  const manifest = JSON.parse(await readFile(join(dir, 'package.json'), 'utf8'));
  assert.equal(manifest.dependencies['@tanstack/react-start'], undefined);
  assert.equal(manifest.dependencies['@tanstack/react-router'], start['@tanstack/react-router']);
  await lstat(join(dir, 'src/spacepress-routes.ts'));
  if (process.env.SP_BIN) {
    const { stdout } = await exec(process.env.SP_BIN, ['check', dir, '--json']);
    const { routePlan } = JSON.parse(stdout);
    assert.deepEqual(routePlan.filter((route) => route.type === 'page' && !route.special).map((route) => route.pattern).sort(), ['/', '/posts/:id']);
    assert.equal(routePlan.find((route) => route.file === 'sp/app/not-found.tsx')?.special, 'not-found');
  }
  await undo(dir);
  assert.deepEqual(JSON.parse(await readFile(join(dir, 'package.json'), 'utf8')).dependencies, start);
  assert.equal(await readFile(join(dir, 'public/_redirects'), 'utf8'), '/old /posts/1 301\n');
});

test('native navigation replaces router packages, resolves shared imports and can be undone', async (t) => {
  const dependencies = { ...start, '@tanstack/router-core': '1', '@tanstack/history': '1', '@tanstack/react-query': '5' };
  const dir = await app(t, spa, dependencies);
  const state = plan(dir, { clientRouting: 'native' });
  assert.deepEqual(state.blocks, []);
  assert.deepEqual(state.routes.map(({ path }) => path), ['/', '/posts/[id]']);
  await apply(state, dir);
  const read = async (file) => JSON.parse(await readFile(join(dir, file), 'utf8'));
  const manifest = await read('package.json');
  assert.deepEqual(manifest.dependencies, { react: start.react, 'react-dom': start['react-dom'], '@tanstack/react-query': '5' });
  const paths = (await read('jsconfig.json')).compilerOptions.paths;
  assert.deepEqual(paths['@tanstack/react-router'], ['./src/spacepress/navigation']);
  for (const ext of ['jsx', 'd.ts']) await lstat(join(dir, paths['@tanstack/react-router'][0] + '.' + ext));
  const graph = (id) => strangers(state, dir, join(dir, 'node_modules', id));
  assert.equal(graph('.pnpm/p@1_@tanstack+react-router@1/node_modules/@tanstack/react-query/index.js'), undefined);
  assert.equal(graph('@tanstack/react-query/node_modules/@tanstack/router-core/index.js').at, '@tanstack/router-core');
  assert.equal(strangers(state, dir, '  ').at, 'browser build');
  await undo(dir);
  assert.deepEqual((await read('package.json')).dependencies, dependencies);
  await assert.rejects(lstat(join(dir, 'src/spacepress/navigation.jsx')), { code: 'ENOENT' });
});

test('native navigation refuses ambiguous flags, aliased routers and server code', async (t) => {
  const dir = await app(t, { ...spa, 'src/start.ts': 'export const start = () => true;' }, { ...start, custom: 'npm:@tanstack/react-router@1' });
  await assert.rejects(exec(process.execPath, [command, '--import', '--client-router', '--native-router', dir]), /Choose either/);
  const refused = reasons(plan(dir, { clientRouting: 'native' }));
  assert.match(refused, /handles every request/);
  assert.match(refused, /alias custom/);
});

test('a Start SPA checks plugin-loaded modules, custom startup and server options before writing', async (t) => {
  const dir = await app(t, {
    ...spa,
    'src/client.tsx': 'import { StartClient } from "@tanstack/react-start/client"; import { hydrateRoot } from "react-dom/client"; import "./startup"; const tree = <StartClient />; hydrateRoot(document, tree);',
    'src/startup.ts': 'document.title = "Starting";',
    'src/plugin.ts': 'import { readFile } from "node:fs/promises"; export const data = readFile("file");',
  }, start);
  const state = plan(dir, { clientRouting: true });
  assert.deepEqual(state.blocks, []);
  assert.equal(state.browser.has('src/startup.ts'), true);
  const { follow } = strangers(state, dir, join(dir, 'src/plugin.ts'));
  assert.deepEqual(follow, ['src/plugin.ts']);
  assert.match(reasons(plan(dir, { clientRouting: true, named: new Set(follow) })), /node:fs/);
  await writeFile(join(dir, 'src/routes/__root.tsx'), 'import { createRootRoute } from "@tanstack/react-router"; const options = { server: {} }; export const Route = createRootRoute({ ...options });');
  await writeFile(join(dir, 'src/start.ts'), 'export const start = () => true;');
  await writeFile(join(dir, 'vite.config.ts'), spa['vite.config.ts'].replace('true', 'useSpa()'));
  const refused = reasons(plan(dir, { clientRouting: true }));
  assert.match(refused, /server handlers/);
  assert.match(refused, /handles every request/);
  assert.match(refused, /spa.enabled/);
  assert.throws(() => plan(dir, { clientRouting: true, canvas: ['/:src'] }), /--canvas/);
});

for (const [clientRouting, flag] of [[true, '--client-router'], ['native', '--native-router']]) {
  test(`${flag} carries public Vite settings and a same-app Bun launcher through import and undo`, async (t) => {
    const launcher = 'bun run --cwd apps/panel vite --host 127.0.0.1 --port 4217 --strictPort';
    const scripts = { predev: 'bun run --cwd ../.. prepare:panel', dev: 'bun run --cwd ../.. run:panel' };
    const vite = spa['vite.config.ts'].replace('plugins:', `
      resolve: { alias: [{ find: /^tools$/, replacement: "tools/client" }], dedupe: ["react"] },
      define: { "import.meta.env.VITE_PANEL": JSON.stringify("Panel") }, envDir: false, plugins:`);
    const files = { ...spa, 'vite.config.ts': vite, 'package.json': JSON.stringify({ name: 'panel', scripts, dependencies: { ...start, vite: '8' } }) };
    const root = await app(t, {
      'pnpm-workspace.yaml': 'packages: ["apps/*"]',
      ...Object.fromEntries(Object.entries(files).map(([name, text]) => ['apps/panel/' + name, text])),
    }, {});
    const dir = join(root, 'apps/panel');
    const setup = (command = launcher, more = {}) => writeFile(join(root, 'package.json'), JSON.stringify({
      private: true, scripts: { 'run:panel': command, 'prepare:panel': 'echo preparing', ...more },
    }));
    await setup();
    const before = await snapshot(root);
    const state = plan(dir, { clientRouting });
    assert.deepEqual(state.blocks, []);
    await apply(state, dir);
    const after = JSON.parse(await readFile(join(dir, 'package.json'), 'utf8'));
    assert.equal(after.scripts.dev, 'spacepress dev --port 4217');
    assert.equal(after.scripts.predev, scripts.predev);
    assert.equal(await readFile(join(root, 'package.json'), 'utf8'), before['package.json']);
    const generated = await readFile(join(dir, 'spacepress.vite.ts'), 'utf8');
    const { default: config } = await import('data:text/javascript,' + encodeURIComponent(generated));
    assert.equal(config.define['import.meta.env.VITE_PANEL'], '"Panel"');
    assert.equal(config.envDir, false);
    assert.deepEqual(config.resolve.dedupe, ['react']);
    assert.equal('tools'.replace(config.resolve.alias[0].find, config.resolve.alias[0].replacement), 'tools/client');
    await undo(dir);
    assert.deepEqual(await snapshot(root), before);

    const blocked = () => reasons(plan(dir, { clientRouting }));
    await setup(launcher, { 'prepare:panel': 'node access.mjs' });
    assert.match(blocked(), /prepare:panel/);
    await setup('turbo run build --filter=editor && ' + launcher);
    assert.match(blocked(), /workspace preparation/);
    await setup(launcher.replace('apps/panel', 'apps/other'));
    assert.match(blocked(), /starts this app/);
    await setup(launcher, { 'prerun:panel': 'node gate.js' });
    assert.match(blocked(), /starts this app/);
  });

  test(`${flag} refuses dynamic or ambiguous server options before writing`, async (t) => {
    const post = 'src/routes/_group.posts.$id.tsx';
    const router = 'src/router.tsx';
    const route = (option) => spa[post].replace('beforeLoad:', option + ', beforeLoad:');
    const factory = (value) => spa[router].replace('createRouter({ routeTree })', `createRouter({ routeTree, defaultSsr: ${value} })`);
    const dir = await app(t, { ...spa, [post]: route('ssr: false as const'), [router]: factory('false') }, start);
    assert.deepEqual(plan(dir, { clientRouting }).blocks, []);

    await writeFile(join(dir, router), spa[router]);
    for (const option of ['ssr: chooseMode()', 'ssr({ location }) { return location.pathname === "/posts/1" }']) {
      await writeFile(join(dir, post), route(option));
      assert.match(reasons(plan(dir, { clientRouting })), /ssr/);
    }
    await writeFile(join(dir, post), spa[post]);
    await writeFile(join(dir, router), factory('chooseMode()'));
    assert.match(reasons(plan(dir, { clientRouting })), /defaultSsr/);

    await writeFile(join(dir, router), spa[router]);
    await writeFile(join(dir, post), 'const options = { ssr: "data-only" } as const; ' + route('...options'));
    const before = await snapshot(dir);
    await assert.rejects(exec(process.execPath, [command, '--import', flag, '--json', '--allow-dirty', '--no-install', dir],
      { env: { ...process.env, SP_BIN: join(dir, 'unexpected-compiler') } }), (error) => {
      assert.equal(error.code, 2);
      const report = JSON.parse(error.stdout);
      assert.equal(report.status, 'refused');
      assert.deepEqual(report.pages, ['/', '/posts/[id]']);
      assert.match(report.problems.find(({ at }) => at === post)?.reason, /ssr/);
      return true;
    });
    assert.deepEqual(await snapshot(dir), before);
    assert.deepEqual((await readdir(dir)).filter((name) => ['sp', BACKUP].includes(name)), []);
  });

  test(`${flag} keeps server data private and refuses guards before writing`, async (t) => {
    const post = 'src/routes/_group.posts.$id.tsx';
    const tree = 'src/routeTree.gen.ts';
    const router = 'src/router.tsx';
    const endpoint = 'src/routes/api.$id.ts';
    const setup = {
      ...spa,
      [post]: 'import {createFileRoute} from "@tanstack/react-router"; export const Route = createFileRoute("/posts/$id")({ loader: ({params}) => ({ id: params.id }), component: Post }); function Post() { return <h1>{Route.useLoaderData().id}</h1> }',
      [endpoint]: 'import {createFileRoute} from "@tanstack/react-router"; import {lookup} from "../lookup.server"; export const Route = createFileRoute("/api/$id")({ server: { handlers: { GET: ({params}) => Response.json(lookup(params.id)) } } });',
      [tree]: 'import {Route as api} from "./routes/api.$id"; ' + spa[tree].replace('"/": typeof root;', '"/api/$id": typeof api;').replace('[post]', '[post, api]'),
      [router]: spa[router].replace('createRouter({ routeTree })', 'createRouter({ routeTree, defaultSsr: true })'),
      'src/lookup.server.ts': 'export function lookup(id: string) { return { id }; }',
    };
    const dir = await app(t, setup, start);
    const original = await snapshot(dir);
    const state = plan(dir, { clientRouting });
    assert.deepEqual(state.blocks, []);
    assert.deepEqual(state.routes.map(({ path }) => path), ['/posts/[id]']);
    assert.equal(state.browser.has('src/lookup.server.ts'), false);
    await apply(state, dir);
    await lstat(join(dir, 'sp/app/api/[id]/route.ts'));
    await assert.rejects(lstat(join(dir, 'sp/app/api/[id]/page.tsx')), { code: 'ENOENT' });
    await lstat(join(dir, 'sp/app/posts/[id]/page.tsx'));
    await lstat(join(dir, 'src/spacepress/start-loader.ts'));
    await undo(dir);
    assert.deepEqual(await snapshot(dir), original);

    const config = 'src/start.ts';
    const setting = 'import { createStart } from "@tanstack/react-start"; export const startInstance = createStart(() => ({ defaultSsr: false }));';
    await writeFile(join(dir, config), setting);
    const client = plan(dir, { clientRouting });
    assert.deepEqual(client.blocks, []);
    assert.equal(client.files.has('src/spacepress/start-loader.ts'), false);
    await writeFile(join(dir, config), setting.replace('false', '"data-only"'));
    const data = plan(dir, { clientRouting });
    assert.deepEqual(data.blocks, []);
    assert.equal(data.files.has('src/spacepress/start-loader.ts'), true);
    await writeFile(join(dir, config), setting.replace('false', 'true, requestMiddleware: [guard]'));
    assert.match(reasons(plan(dir, { clientRouting })), /handles every request/);
    await writeFile(join(dir, config), setting.replace('false', 'true'));

    const root = 'src/routes/__root.tsx';
    await writeFile(join(dir, root), setup[root].replace('component: Outlet', 'beforeLoad: check, component: Outlet'));
    assert.match(reasons(plan(dir, { clientRouting })), /access rules/);
    await writeFile(join(dir, root), setup[root]);
    const exposed = 'import { lookup } from "../lookup.server"; ' + setup[post].replace('Route.useLoaderData().id', 'lookup(Route.useLoaderData().id).id');
    await writeFile(join(dir, post), exposed);
    assert.match(reasons(plan(dir, { clientRouting })), /server module cannot run in the browser/);
    await writeFile(join(dir, post), setup[post].replace('loader:', 'ssr: "data-only", beforeLoad: check, loader:'));
    assert.match(reasons(plan(dir, { clientRouting })), /access rules/);
    await writeFile(join(dir, post), setup[post]);
    await writeFile(join(dir, endpoint), setup[endpoint].replace('handlers:', 'middleware: [check], handlers:'));
    const guarded = await snapshot(dir);
    const error = await exec(process.execPath, [command, '--import', flag, '--json', '--allow-dirty', '--no-install', dir],
      { env: { ...process.env, SP_BIN: join(dir, 'unexpected-compiler') } }).catch((failure) => failure);
    assert.equal(error.code, 2);
    const report = JSON.parse(error.stdout);
    assert.equal(report.status, 'refused');
    assert.match(report.problems.find(({ at }) => at === endpoint)?.reason, /middleware/);
    assert.deepEqual(await snapshot(dir), guarded);
    assert.deepEqual((await readdir(dir)).filter((name) => ['sp', BACKUP].includes(name)), []);
  });
}

test('Start keeps unsupported plugins, private settings and document redirects out of automatic Vite transfer', async (t) => {
  const dir = await app(t, spa, start);
  const config = spa['vite.config.ts'].replace('plugins:', 'define: { "import.meta.env.VITE_LABEL": "1" }, plugins:');
  const check = async (text, reason) => {
    await writeFile(join(dir, 'vite.config.ts'), text);
    assert.match(reasons(plan(dir, { clientRouting: true })), reason);
  };
  await check(config.replace('VITE_LABEL', 'PRIVATE_LABEL'), /carry define/);
  await check(config.replace('plugins:', 'envPrefix: "PRIVATE_", plugins:'), /envPrefix/);
  await check(config.replace('plugins:', 'server: { proxy: {} }, plugins:'), /proxy/);
  await check(config.replace('[tanstackStart', '[serverPlugin(), tanstackStart'), /carry define/);
  await check(config.replace('export default {', 'export default (tanstackStart) => ({').replace('] };', '] });'), /carry define/);
  await check(config.replace('export default', 'const other = [tanstackStart()]; export default').replace(/plugins: .*/, 'plugins: [[]] };'), /carry define/);
  await writeFile(join(dir, 'spacepress.vite.ts'), 'export default {};');
  await check(spa['vite.config.ts'].replace('plugins:', 'canonicalDevOrigin: "http://panel.localhost", plugins:'), /canonical dev origin/);
});

test('a Start SPA refuses unchecked workspace code, later route changes and a different or async router factory', async (t) => {
  const parent = await app(t, { 'pnpm-workspace.yaml': 'packages: [site]\n', 'shared.ts': 'export const label = "demo";' });
  const alias = join(await app(t, {}), 'workspace');
  await symlink(parent, alias, 'dir');
  const dir = join(alias, 'site');
  await mkdir(join(dir, "node_modules"), { recursive: true });
  for (const [file, text] of Object.entries({ ...spa, 'package.json': JSON.stringify({ dependencies: start }) })) {
    await mkdir(dirname(join(dir, file)), { recursive: true });
    await writeFile(join(dir, file), text);
  }
  await assert.rejects(exec(process.execPath, [command, '--import', '--client-router', '--allow-dirty', dir]), /shared lockfile/);
  const state = plan(dir, { clientRouting: true });
  assert.deepEqual(state.blocks, []);
  const stage = join(parent, 'stage');
  const shared = join(alias, 'shared.ts');
  assert.equal(strangers(state, stage, shared), undefined);
  assert.equal(strangers(state, stage, await realpath(shared)), undefined);
  assert.match(strangers(state, stage, join(alias, 'private.server.ts')).reason, /server module/);
  await writeFile(join(parent, 'shared.ts'), '"use server"; export const label = "demo";');
  assert.match(strangers(state, stage, shared).reason, /server code/);
  await writeFile(join(dir, 'src/routes/__root.tsx'), spa['src/routes/__root.tsx'] + ' Route.update({server:{handlers:{ GET() {} }}});');
  assert.match(reasons(plan(dir, { clientRouting: true })), /route constructor/);
  for (const replacement of ['export async function getRouter', 'export function getRouter() { return other(); } function unused']) {
    await writeFile(join(dir, 'src/router.tsx'), spa['src/router.tsx'].replace('export function getRouter', replacement));
    assert.match(reasons(plan(dir, { clientRouting: true })), /synchronous getRouter/);
  }
});

test('a Start splat owns its base address only when the router has no separate page there', async (t) => {
  const dir = await app(t, { ...spa, 'src/routeTree.gen.ts': spa['src/routeTree.gen.ts'].replace('"/posts/$id"', '"/$": typeof root; "/docs/$"') }, start);
  const state = plan(dir, { clientRouting: true });
  assert.deepEqual(state.blocks, []);
  assert.deepEqual(state.routes.map(({ path }) => path), ['/', '/[..._splat]', '/docs/[[..._splat]]']);
});

const withCanvas = (root, ...selections) => plan(root, { canvas: selections });

test('Space Canvas owns only the requested page and its scoped browser copy, and undo restores the app', async (t) => {
  const view = `"use client";
    import { useId } from 'react';
    import Footer from '../Footer';
    export default function Intro() {
      return <section id={useId()}><h1>Books &amp; maps</h1><p>Browse
        the &quot;library&quot;.</p><Footer /></section>;
    }`;
  const page = `import Intro from '../views/Intro'; export default function Page() { return <Intro />; }`;
  const root = await app(t, {
    'app/page.tsx': page,
    'app/other/page.tsx': page.replace('../views', '../../views'),
    'views/Intro.tsx': view,
    'Footer.tsx': 'export default function Footer() { return <p>Shared footer</p>; }',
  });
  const state = withCanvas(root, '/:views');
  assert.deepEqual(state.blocks, []);
  assert.deepEqual(state.canvas, [{ route: '/', file: 'sp/app/(canvas)/page.md', fields: ['introHeading', 'introParagraph'] }]);
  assert.equal(state.files.has('sp/app/other/page.tsx'), true);
  assert.equal(state.files.has('sp/app/page.tsx'), false);
  assert.equal(strangers(state, root, [...state.canvasFiles].map((path) => join(root, path)).join('\n')), undefined);
  await apply(state, root);
  assert.equal(await readFile(join(root, state.canvas[0].file), 'utf8'), '---\ntitle: "Home"\n---\n\n<HomeContent introHeading="Books &amp; maps" introParagraph="Browse the &quot;library&quot;." />\n');
  await undo(root);
  assert.equal(await readFile(join(root, 'views/Intro.tsx'), 'utf8'), view);
  assert.equal(await readFile(join(root, 'app/page.tsx'), 'utf8'), page);
});

test('a static Next.js Canvas page keeps its own title beside the layout that defines the template', async (t) => {
  const root = await app(t, {
    'app/layout.tsx': 'export const metadata = { title: { default: "Atlas", template: "%s | Atlas" } };\n' + layout,
    'app/page.tsx': 'import Hero from "../Hero"; export const metadata = { title: "Trail guide", description: "Local walks" }; export default function Home() { return <Hero />; }',
    'Hero.tsx': '"use client"; export default function Hero() { return <h1>Walk the ridge</h1>; }',
  });
  const state = withCanvas(root, '/:Hero.tsx');
  assert.deepEqual(state.blocks, []);
  assert.equal(state.canvas[0].file, 'sp/app/page.md');
  assert.equal(state.files.get('sp/app/page.md'), '---\ntitle: "Trail guide"\ndescription: "Local walks"\n---\n\n<HomeContent heroHeading="Walk the ridge" />\n');
  assert.equal(state.files.has('sp/components/CanvasData.tsx'), false);
  assert.match(state.files.get('sp/app/layout.tsx'), /template: "%s \| Atlas"/);
  // Keep the layout when the page supplies data or metadata that front matter can't express.
  for (const [extra, props] of [['', ' place="hill"'], [', description: ""', ''], [', openGraph: { title: "Hills" }', '']]) {
    await writeFile(join(root, 'app/page.tsx'), `import Hero from "../Hero"; export const metadata = { title: "Guide"${extra} }; export default function Home() { return <Hero${props} />; }`);
    const wrapped = withCanvas(root, '/:Hero.tsx');
    assert.deepEqual(wrapped.blocks, []);
    assert.match(wrapped.files.get('sp/app/(canvas)/page.md'), /title: "Guide"/);
    assert.match(wrapped.files.get('sp/app/(canvas)/layout.tsx'), props ? /hill/ : extra.includes('description') ? /description: ""/ : /openGraph/);
  }
});

test('Space Canvas refuses missing copy, unknown routes, branches and collisions', async (t) => {
  const source = '"use client"; import { useId } from "react"; export default function Hero() { return <h1 id={useId()}>Words</h1>; }';
  const page = 'import Hero from "../Hero"; export default function Page() { return <Hero />; }';
  const root = await app(t, { 'app/page.tsx': page, 'Hero.tsx': source });
  assert.match(reasons(withCanvas(root, '/:Hero.tsx', '/:Other.tsx')), /choose one folder/);
  assert.match(reasons(withCanvas(root, '/missing:Hero.tsx')), /fixed page route/);
  assert.match(reasons(withCanvas(root, '/:../Hero.tsx')), /relative\/path/);
  assert.match(reasons(withCanvas(root, '/:Other.tsx')), /no editable JSX/);
  await writeFile(join(root, 'app/page.tsx'), page.replace('return <Hero />;', 'if (Math.random()) return null; return <Hero />;'));
  assert.match(reasons(withCanvas(root, '/:Hero.tsx')), /branches or guards/);
  await writeFile(join(root, 'app/page.tsx'), page);
  await mkdir(join(root, 'src/spacepress'), { recursive: true });
  await writeFile(join(root, 'src/spacepress/canvas-copy.tsx'), 'export const original = true;');
  assert.match(reasons(withCanvas(root, '/:Hero.tsx')), /already exists/);
});

test('request guards and server settings are refused, never dropped', async (t) => {
  const page = 'export default function Page() { return <p>Hi</p>; }';
  for (const [files, expected] of [
    [{ 'middleware.ts': 'export function guard() {}' }, /middleware\.ts Next\.js runs the function this file exports as `middleware`/],
    [{ 'proxy.ts': 'export function middleware() {}' }, /proxy\.ts Next\.js runs the function this file exports as `proxy`/],
    [{ 'next.config.mjs': 'export default { async headers() { return (await fetch("https://rules.test")).json(); } };' }, /`headers` can't be read/],
    [{ 'next.config.mjs': 'export default { i18n: { locales: ["en"] } };' }, /`i18n` changes how requests are answered/],
    [{ 'next.config.mjs': 'import wrap from "x"; export default wrap({});' }, /built by a function or a plugin/],
    [{ 'app/@modal/page.tsx': page }, /parallel and intercepted routes/],
    [{ 'app/page.tsx': 'import { draftMode } from "next/headers"; export default async function Page() { const draft = await draftMode(); return <p>{String(draft.isEnabled)}</p>; }' }, /app\/page\.tsx:1 draftMode from next\/headers/],
    [{ 'app/actions.ts': '"use server"; export async function save() {}', 'app/form.tsx': '"use client"; import { save } from "./actions"; export function Form() { return <form action={save} />; }', 'app/page.tsx': 'import { Form } from "./form"; export default function Page() { return <Form />; }' }, /app\/actions\.ts:1 browser code calls this "use server" module.*client\.actions\.<name>\(input\)/],
  ]) {
    const state = plan(await app(t, { 'app/page.tsx': page, ...files }));
    assert.match(reasons(state), expected);
  }
  const guarded = plan(await app(t, { 'src/routes/__root.tsx': root, 'src/routes/admin.tsx': 'import { createFileRoute, Outlet, redirect } from "@tanstack/react-router"; export const Route = createFileRoute("/admin")({ beforeLoad: () => { throw redirect({ to: "/" }); }, component: () => <Outlet /> });', 'src/routes/admin.users.tsx': 'import { createFileRoute } from "@tanstack/react-router"; export const Route = createFileRoute("/admin/users")({ component: () => <p>Users</p> });' }, start));
  assert.match(reasons(guarded), /admin\.tsx beforeLoad guards every page below this layout/);
});

test('server code never moves into a browser file', async (t) => {
  const state = plan(await app(t, {
    'app/page.tsx': 'import { Menu } from "./menu"; export default function Page() { return <Menu />; }',
    'app/menu.tsx': '"use client"; import { secret } from "./secret"; export function Menu() { return <p>{secret()}</p>; }',
    'app/secret.ts': 'import fs from "node:fs"; export const secret = () => fs.readFileSync("key", "utf8");',
  }));
  assert.match(reasons(state), /app\/secret\.ts:1 browser code reaches this file, which uses node:fs/);
  const lazy = plan(await app(t, {
    'app/page.tsx': 'import { Menu } from "./menu"; export default function Page() { return <Menu />; }',
    'app/menu.tsx': '"use client"; export function Menu() { return <p onClick={() => import("./secret")}>x</p>; }',
    'app/secret.ts': 'import fs from "node:fs"; export const secret = () => fs.readFileSync("key", "utf8");',
  }));
  assert.match(reasons(lazy), /app\/secret\.ts:1 browser code reaches this file, which uses node:fs/);
  const counter = plan(await app(t, {
    'src/routes/__root.tsx': root,
    'src/routes/index.tsx': 'import { createFileRoute, useRouter } from "@tanstack/react-router"; import { createServerFn } from "@tanstack/react-start"; const add = createServerFn({ method: "POST" }).handler(async () => 1); export const Route = createFileRoute("/")({ component: Home }); function Home() { const router = useRouter(); return <button onClick={() => add().then(() => router.invalidate())}>Add</button>; }',
  }, start));
  assert.match(reasons(counter), /the browser calls add\(\), a server function.*client\.actions\.<name>\(input\)/);
});

test('Next.js route folders keep their URLs, and flat TanStack names nest the same way', async (t) => {
  const next = plan(await app(t, { 'app/page.tsx': 'export default () => <p>Hi</p>;', 'app/(shop)/items/[id]/page.tsx': 'export default async function Item({ params }: { params: Promise<{ id: string }> }) { return <p>{(await params).id}</p>; }', 'app/docs/[...path]/page.tsx': 'export default function Docs() { return <p>Docs</p>; }', 'app/_parts/page.tsx': 'export default function No() { return null; }' }));
  assert.deepEqual(next.blocks, []);
  assert.deepEqual(next.routes.map((route) => route.path).sort(), ['/', '/docs/[...path]', '/items/[id]']);
  assert.match(next.files.get('sp/app/(shop)/items/[id]/page.tsx'), /\{ params \}: \{ params: \{ id: string \} \}\) \{ return <p>\{\(params\)\.id\}/);
  const route = (id, component = '() => <p>x</p>') => `import { createFileRoute, Outlet } from "@tanstack/react-router"; export const Route = createFileRoute("${id}")({ component: ${component} });`;
  const flat = plan(await app(t, { 'src/routes/__root.tsx': root, 'src/routes/posts.tsx': route('/posts', '() => <div><Outlet /></div>'), 'src/routes/posts.index.tsx': route('/posts/'), 'src/routes/posts.$id.tsx': route('/posts/$id'), 'src/routes/posts_.$id.edit.tsx': route('/posts_/$id/edit'), 'src/routes/files.$.tsx': route('/files/$'), 'src/routes/_auth.tsx': route('/_auth', '() => <Outlet />'), 'src/routes/_auth.login.tsx': route('/_auth/login') }, start));
  assert.deepEqual(flat.blocks, []);
  const written = [...flat.files.keys()].filter((file) => file.endsWith('.tsx') && file.startsWith('sp/app/')).sort();
  assert.deepEqual(written, ['sp/app/(auth)/layout.tsx', 'sp/app/(auth)/login/page.tsx', 'sp/app/(posts-alone)/posts/[id]/edit/page.tsx', 'sp/app/files/[..._splat]/page.tsx', 'sp/app/layout.tsx', 'sp/app/posts/[id]/page.tsx', 'sp/app/posts/layout.tsx', 'sp/app/posts/page.tsx']);
});

test('islands get fixed props as one literal, which the build can render, and request data stays live', async (t) => {
  const state = plan(await app(t, {
    'app/like.tsx': '"use client"; import { useState } from "react"; export default function Like({ n }: { n: number }) { const [c] = useState(n); return <b>{c}</b>; }',
    'app/page.tsx': 'import Like from "./like"; const LIMIT = 4; export default async function Page() { const n = await Promise.resolve(2); return <><Like n={LIMIT} /><Like n={n} /></>; }',
  }));
  assert.deepEqual(state.blocks, []);
  const page = state.files.get('sp/app/page.tsx');
  assert.match(page, /<LikeIsland json=\{"\{\\"n\\":4\}"\} \/>/);
  assert.match(page, /<Like n=\{n\} \/>/);
});

test('metadata keeps every field, in the form the app wrote it', async (t) => {
  const state = plan(await app(t, { 'app/layout.tsx': `import type { Metadata, Viewport } from "next"; export const metadata: Metadata = { metadataBase: new URL("https://a.example"), title: { default: "A", template: "%s - A" }, robots: { index: false }, twitter: { card: "summary", images: ["/t.png"] }, keywords: ["x"], icons: { other: [{ rel: "me", url: "/me" }] } };\nexport const viewport: Viewport = { themeColor: "#000" };\n${layout}`, 'app/page.tsx': 'const NAME = "Zed"; export const metadata = { title: `Hello ${NAME}` }; export default function Page() { return <p>x</p>; }' }));
  assert.deepEqual(state.blocks, []);
  assert.match(state.files.get('sp/app/layout.tsx'), /metadata = \{ metadataBase: "https:\/\/a\.example", title: \{ default: "A", template: "%s - A" \}, robots: \{ index: false \}, twitter: \{ card: "summary", images: \["\/t\.png"\] \}, keywords: \["x"\], icons: \{ other: \[\{ rel: "me", url: "\/me" \}\] \}, viewport: \{ themeColor: "#000" \}, lang: "en", merge: "next" \} satisfies Metadata;/);
  assert.match(state.files.get('sp/app/page.tsx'), /metadata = \{ title: "Hello Zed" \} satisfies Metadata;/);
  assert.ok(!state.notes.some(({ reason }) => /metadata/.test(reason)));
  // A page that reads its own metadata reads what it wrote. SpacePress's has more, and is a function when it needs one.
  const read = plan(await app(t, { 'app/page.tsx': 'export const metadata = { title: "A" }; type M = typeof metadata; const show = (it: M) => it.title; export default function Page() { return <p>{show(metadata)}{JSON.stringify({ metadata })}</p>; }', 'lib/share.ts': 'export const share = (path: string) => ({ url: `https://a.example${path}` });', 'app/c/page.tsx': 'import { share } from "../../lib/share"; export const metadata = { description: "C", openGraph: share("/c") }; const about = { text: metadata.description }; export default function Page() { return <p>{about.text}</p>; }', 'app/b/page.tsx': 'import type { Metadata } from "next"; export const metadata: Metadata = { description: String(new Date().getFullYear()) }; export default function Page() { return <p>{metadata.description}</p>; }' }));
  assert.deepEqual(read.blocks, []);
  assert.match(read.files.get('sp/app/page.tsx'), /const ownMetadata = \{ title: "A" \}; type M = typeof ownMetadata;[^]*show\(ownMetadata\)\}\{JSON\.stringify\(\{ metadata: ownMetadata \}\)[^]*export const metadata = \{ title: "A" \} satisfies Metadata;/);
  assert.match(read.files.get('sp/app/b/page.tsx'), /const ownMetadata: Metadata = perRequest\(\(\) => \(\{ description: String\(new Date\(\)\.getFullYear\(\)\) \}\)\);[^]*\{ownMetadata\.description\}[^]*metadata\(\) \{\n {2}return \{ \.\.\.\(ownMetadata\) \};/);
  assert.match(read.files.get('sp/app/c/page.tsx'), /const ownMetadata = \{ description: "C", openGraph: share\("\/c"\) \}; const about = \{ text: ownMetadata\.description \};/);
  // Code that builds it stays code, with the query it reads and a viewport of its own.
  const code = 'import type { Metadata, Viewport } from "next"; import { share } from "./share"; type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ q?: string }> }; export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> { const { id } = await params; const { q } = await searchParams; const meta: Metadata = { title: q ? q : id }; if (id === "x") return {}; if (q) meta.robots = { index: false }; return { ...meta, openGraph: share(id), ...(q ? {} : { keywords: "k" }) }; } export const generateViewport = (): Viewport => ({ width: 1 }); export default function Page() { return <p>x</p>; }';
  const built = plan(await app(t, { 'app/a/[id]/page.tsx': code, 'app/a/[id]/share.ts': 'import { Metadata } from "next"; export const share = (id: string, more: Metadata["openGraph"] = {}): Metadata["openGraph"] => ({ url: id, ...more });' }));
  assert.deepEqual(built.blocks, []);
  const text = built.files.get('sp/app/a/[id]/page.tsx');
  assert.match(text, /async function generateMetadata\(\{ params, searchParams \}: \{ params: \{ id: string \}; searchParams: \{ "q"\?: string \} \}\): Promise<Metadata>/);
  assert.match(text, /search = \{ "q": f\.text\(\)\.optional\(\) \}/);
  assert.match(text, /export async function metadata\(\{ params, search \}: \{ params: \{ id: string \}; search: \{ "q": string \| null \} \}\) \{\n {2}return \{ \.\.\.\(await generateMetadata\(\{ params, searchParams: \{ "q": search\["q"\] \?\? undefined \} \}\)\), viewport: generateViewport\(\) \};/);
  assert.match([...built.files].find(([file]) => /share\.ts$/.test(file))[1], /import type \{ Metadata \} from "spacepress\/app"/);
  await refuses(t, { 'app/page.tsx': `export async function generateMetadata(_: {}, parent: any) { return { title: (await parent).title }; } ${page}` }, /can't read what the layouts above it set/);
});

test('server code takes only the types of a file with hooks', async (t) => {
  const files = (type, use) => ({ 'app/page.tsx': `import { rows } from "./rows"; ${page}`.replace('Hi', '{rows().length}'), 'app/rows.ts': `import { Row${use ? ', useRow' : ''} } from "./use-row"; export const rows = (): Row[] => ${use ? 'useRow()' : '[]'};`, 'app/use-row.ts': `import { useState } from "react"; const LIMIT = 3; ${type} export function useRow() { return useState<Row[]>([])[0]; }` });
  const state = plan(await app(t, files('export interface Row { id: number }')));
  assert.deepEqual(state.blocks, []);
  assert.equal(state.files.get('sp/components/app/use-row.ts').trim(), 'export interface Row { id: number }');
  assert.match(state.files.get('sp/components/app/rows.ts'), /import type \{ Row \} from "\.\/use-row"/);
  await refuses(t, files('export interface Row { id: number }', true), /useState from React has no server equivalent/);
  // A constant the type names comes along, and still none of the hooks.
  const named = plan(await app(t, files('export type Row = { id: typeof LIMIT };')));
  assert.deepEqual(named.blocks, []);
  assert.match(named.files.get('sp/components/app/use-row.ts'), /const LIMIT = 3;/);
  assert.doesNotMatch(named.files.get('sp/components/app/use-row.ts'), /useState|useRow/);
});

test('server code reads a dynamic() component as a plain import', async (t) => {
  const parts = { 'app/card.tsx': 'export default function Card() { return <b>card</b>; }', 'app/tab.tsx': '"use client"; import { useId } from "react"; export function Tab() { return <i id={useId()} />; }' };
  const page = (line, use) => ({ ...parts, 'app/page.tsx': `import dynamic from "next/dynamic"; import { getImageProps } from "next/image"; ${line} export default function Page() { const { props } = getImageProps({ src: "/a.png", alt: "", width: 1, height: 2 }); return <main>${use}<img {...props} /></main>; }` });
  const state = plan(await app(t, page('const Card = dynamic(() => import("./card")); const Tab = dynamic(() => import("./tab").then((mod) => mod.Tab), { loading: () => <p>Wait</p> });', '<Card /><Tab />')));
  assert.deepEqual(state.blocks, []);
  const text = state.files.get('sp/app/page.tsx');
  assert.match(text, /import Card from "\.\.\/components\/app\/card";/);
  assert.match(text, /<main><Card \/><TabIsland json=\{"\{\}"\} \/>/);
  assert.match(text, /import \{ getImageProps \} from "\.\.\/components\/image-props"/);
  assert.ok(!/dynamic|Wait/.test(text));
  await refuses(t, page('const Tab = dynamic(() => import("./tab").then((mod) => mod.Tab), { ssr: false });', '<Tab />'), /only runs in the browser has to be loaded from a "use client" file/);
  await refuses(t, page('const name = "./card"; const Card = dynamic(() => import(name));', '<Card />'), /so the import knows which file it is/);
});

test('the root layout keeps the classes and head tags it writes itself', async (t) => {
  const root = (html, before = '', inside = '') => ({ 'app/layout.tsx': `export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{}> }) { ${before} return <html ${html}><body className="b">${inside}{children}</body></html>; }`, 'app/page.tsx': page });
  const fixed = plan(await app(t, root('lang="de" className="a"', '', '<link rel="alternate" type="application/rss+xml" href="/rss.xml" />')));
  assert.deepEqual(fixed.blocks, []);
  assert.match(fixed.files.get('sp/app/layout.tsx'), /metadata = \{ lang: "de", htmlClass: "a", bodyClass: "b", links: \[\{ rel: "alternate", type: "application\/rss\+xml", href: "\/rss\.xml" \}\], merge: "next" \}/);
  assert.ok(!fixed.files.get('sp/app/layout.tsx').includes('<link'));
  const worked = plan(await app(t, { ...root('lang="en" className={dark ? "dark" : undefined}', 'const mode = pick(); const other = 1; const dark = mode === "dark";'), 'app/layout.tsx': `import { pick } from "./pick"; ${root('lang="en" className={dark ? "dark" : undefined}', 'const mode = pick(); const other = 1; const dark = mode === "dark";')['app/layout.tsx']}`, 'app/pick.ts': 'export const pick = () => "dark" as string;' }));
  assert.deepEqual(worked.blocks, []);
  assert.match(worked.files.get('sp/app/layout.tsx'), /function documentClasses\(\) \{\n {2}const mode = pick\(\);\n {2}const dark = mode === "dark";\n {2}return \{ lang: "en", htmlClass: dark \? "dark" : undefined, bodyClass: "b" \};\n\}/);
  await refuses(t, root('className={dark}', 'let dark = "a"; dark += "b";'), /Work the class out in one const/);
  await refuses(t, root('data-x={1 + 1}'), /can only keep a fixed className and lang/);
  // A tag that isn't always there, or that hides the page.
  await refuses(t, root('lang="en"', 'const on = true;', '{on && <link rel="alternate" href="/a" />}'), /has to be there on every request/);
  await refuses(t, root('lang="en"', '', '<meta name="robots" content="noindex" />'), /write this <meta> in the page's metadata/);
});

test('a layout or page can be a component from another file, in the browser too', async (t) => {
  const shell = '"use client"; import { usePathname } from "next/navigation"; export default function Shell({ children }: { children?: React.ReactNode }) { return <main title={usePathname()}>{children}</main>; }';
  const pages = { 'app/page.tsx': page, 'app/a/page.tsx': page };
  for (const text of ['import Shell from "../../parts/Shell"; export default Shell;', 'export { default } from "../../parts/Shell";']) {
    const state = plan(await app(t, { ...pages, 'parts/Shell.tsx': shell, 'app/a/layout.tsx': text }));
    assert.deepEqual(state.blocks, []);
    assert.match(state.files.get('sp/app/a/layout.tsx'), /return <ShellIsland json="\{\}">\{children\}<\/ShellIsland>;/);
  }
  const own = plan(await app(t, { ...pages, 'app/a/layout.tsx': shell }));
  assert.deepEqual(own.blocks, []);
  assert.match(own.files.get('sp/app/a/layout.tsx'), /<LayoutIsland json="\{\}">\{children\}<\/LayoutIsland>/);
  const server = plan(await app(t, { ...pages, 'parts/Shell.tsx': 'export default function Shell({ children }: { children: React.ReactNode }) { return <main>{children}</main>; }', 'app/a/layout.tsx': 'export { default } from "../../parts/Shell"; export const metadata = { title: "A" };' }));
  assert.deepEqual(server.blocks, []);
  assert.match(server.files.get('sp/app/a/layout.tsx'), /import Component from "\.\.\/\.\.\/components\/parts\/Shell";[^]*return <Component>\{children\}<\/Component>;/);
  // One that can hold the page back, or that needs more than the page.
  await refuses(t, { ...pages, 'parts/Shell.tsx': 'export default function Shell({ children }: { children: React.ReactNode }) { if (Math.random() > 2) return null; return <main>{children}</main>; }', 'app/a/layout.tsx': 'export { default } from "../../parts/Shell";' }, /always shows its children/);
  for (const code of ['if (Math.random() > 2) children = <p>no</p>; return <main>{children}</main>;', 'for (children of [null]) break; return <main>{children}</main>;', '[children] = [null]; return <main>{children}</main>;'])
    await refuses(t, { ...pages, 'app/a/layout.tsx': `export default function Shell({ children }: { children: React.ReactNode }) { ${code} }` }, /always shows its children/);
  await refuses(t, { ...pages, 'app/a/layout.tsx': 'export default function Shell(props: any) { if (Math.random() > 2) props.children = null; return <main>{props.children}</main>; }' }, /always shows its children/);
  await refuses(t, { ...pages, 'app/a/layout.tsx': 'export default function Shell(props: any) { Object.assign(props, { children: null }); return <main>{props.children}</main>; }' }, /always shows its children/);
  // The same through a cast, another name, a spread argument, a call or a pattern: only reading `props.name` is plain.
  for (const code of ['(props as any).children = no;', 'props!.children = no;', '(props as any)["children"] = no;', 'const p: any = props; p.children = no;', 'let p; p = props; p.children = no;', 'const all = [props] as any; all[0].children = no;', 'change(...[props]);', 'change({ props });', '[props].forEach((p: any) => { p.children = no; });', '({ a: (props as any).children } = { a: no });', '[(props as any).children] = [no];', 'for ((props as any).children of [no]) break;', 'delete (props as any).children;', 'Reflect.set(props, "children", no);', 'const { ...p } = props; change(p);', 'const inner = () => { (props as any).children = no; }; inner();', 'props.children.type = no;', 'change(props.children);', 'props.children.props.x = no;', 'arguments[0].children = no;', 'props.change();', 'const kids = props.children; change(kids);', 'const kids = props.children as any; kids.type = no;', 'var props: any = { children: no };', 'eval("props = {}");', 'const get = () => props.children; change(get());', 'const kids = props.ok && props.children; change(kids);', 'const box = <Box of={props.children} />;', 'const { children: { props: inner } } = props; inner.x = no;', '{ const { children: kids } = props; kids.type = no; }', 'let { children: kids } = props; kids.type = no;', 'const { ["children"]: kids } = props; kids.type = no;', 'const { children: kids } = props; kids.type = no;'])
    await refuses(t, { ...pages, 'app/a/layout.tsx': `const no: any = null; const change = (value: any) => { value.children = no; }; export default function Shell(props: any) { ${code} return <main>{props.children}</main>; }` }, /always shows its children/);
  for (const code of ['(children as any).type = null;', 'change(children);', 'const list = [children]; change(list);', 'const { type } = children as any; change(type);', 'var children: any = null;', '{ var children: any = null; }', 'if (list) { var [children] = [null] as any; }', 'for (var children of [null] as any) break;'])
    await refuses(t, { ...pages, 'app/a/layout.tsx': `const change = (value: any) => { value.props = null; }; export default function Shell({ children }: any) { ${code} return <main>{children}</main>; }` }, /always shows its children/);
  await refuses(t, { ...pages, 'app/a/layout.tsx': 'export default function Shell({ children, children: { props: inner } }: any) { inner.x = null; return <main>{children}</main>; }' }, /always shows its children/);
  for (const code of ['return <main title={props.title}>{props.children}</main>;', 'const { children, title } = props; return <main title={title}>{children}</main>;', 'const { children } = props as any; const content = <div>{children}</div>; return <main>{content}</main>;', 'const kids = props!.children; return <main>{kids}</main>;', 'const name = props.children ? "full" : "empty"; return <main className={name}>{(props as any).children ?? <p>none</p>}</main>;', 'const rows = (props.rows ?? []).map((props: any) => props); return <main>{rows.length}{props.children}</main>;'])
    assert.deepEqual(plan(await app(t, { ...pages, 'app/a/layout.tsx': `export default function Shell(props: any) { ${code} }` })).blocks.filter(({ reason }) => /always shows/.test(reason)), [], code);
  await refuses(t, { ...pages, 'parts/Shell.tsx': 'import { redirect } from "next/navigation"; export default function Shell({ children }: { children: React.ReactNode }) { redirect("/login"); return <main>{children}</main>; }', 'app/a/layout.tsx': 'export { default } from "../../parts/Shell";' }, /it may protect the pages below it/);
  await refuses(t, { ...pages, 'parts/Shell.tsx': '"use client"; export default function Shell({ children, user }: any) { return <main>{children}{user}</main>; }', 'app/a/layout.tsx': 'export { default } from "../../parts/Shell";' }, /this component reads user/);
});

test('the command changes nothing when it refuses, and says what to do', async (t) => {
  const directory = await app(t, { 'app/page.tsx': 'export default function Page() { return <p>Hi</p>; }', 'instrumentation.ts': 'export function register() { start(); }' });
  const before = (await readdir(directory, { recursive: true })).sort();
  const env = { ...process.env, SP_BIN: process.execPath };
  await assert.rejects(exec(process.execPath, [command, '--import', directory], { env }), (error) => error.code === 1 && /--allow-dirty/.test(error.stderr));
  await assert.rejects(exec(process.execPath, [command, '--import', directory, '--allow-dirty'], { env }), (error) => error.code === 2 && /Nothing was changed/.test(error.stdout) && /instrumentation\.ts/.test(error.stdout));
  await assert.rejects(exec(process.execPath, [command, '--import', directory, '--allow-dirty', '--json'], { env }), (error) => JSON.parse(error.stdout).status === 'refused');
  assert.deepEqual((await readdir(directory, { recursive: true })).sort(), before);
  assert.match(await readFile(join(directory, 'package.json'), 'utf8'), /"next"/);
  const other = await app(t, {}, { react: '19.0.0' });
  await assert.rejects(exec(process.execPath, [command, '--import', other, '--allow-dirty'], { env }), (error) => /isn't an Astro, Next\.js or TanStack Start app/.test(error.stderr));
});

const page = 'export default function Page() { return <p>Hi</p>; }';
const refuses = async (t, files, expected, dependencies) => assert.match(reasons(plan(await app(t, files, dependencies))), expected, Object.keys(files).join(', '));

const astro = { astro: '7.5.3' };

test('Astro pages become editable blocks and undo restores the app after each import', async (t) => {
  const root = await app(t, {
    'package.json': JSON.stringify({ name: 'trails', scripts: { build: 'astro build', preview: 'astro preview', lint: 'tsc --noEmit' }, dependencies: { ...astro, vite: '8' } }),
    'src/pages/index.astro': '---\nimport Wrapper from "../layouts/Wrapper.astro";\n---\n<Wrapper title="Valley"><a href="/ridge">View ridge</a></Wrapper>',
    'src/layouts/Wrapper.astro': '<main><h1>{Astro.props.title}</h1><slot /></main>',
    'src/pages/ridge.astro': '<h1>Ridge</h1>',
    'public/path.svg': '<svg />',
  }, astro);
  const originals = new Map(await Promise.all(['package.json', 'src/pages/index.astro', 'src/layouts/Wrapper.astro', 'src/pages/ridge.astro', 'public/path.svg'].map(async (file) => [file, await readFile(join(root, file))])));
  for (let cycle = 0; cycle < 2; cycle++) {
    const state = plan(root);
    assert.deepEqual(state.blocks, []);
    assert.deepEqual(state.canvas, [
      { route: '/', file: 'sp/app/page.md', fields: ['heading', 'href', 'label'] },
      { route: '/ridge', file: 'sp/app/ridge/page.md', fields: ['heading'] },
    ]);
    await apply(state, root);
    const manifest = JSON.parse(await readFile(join(root, 'package.json')));
    assert.deepEqual(manifest.scripts, { build: 'spacepress build', dev: 'spacepress dev', check: 'spacepress check', lint: 'tsc --noEmit' });
    assert.equal(manifest.dependencies.vite, '8');
    assert.equal(manifest.dependencies.astro, undefined);
    assert.deepEqual(await readFile(join(root, 'public/path.svg')), originals.get('public/path.svg'));
    const output = join(root, 'sp/dist');
    await mkdir(output, { recursive: true });
    await writeFile(join(output, 'index.html'), String(cycle));
    const { savedIn } = await undo(root);
    assert.equal(await readFile(join(root, savedIn, 'sp/dist/index.html'), 'utf8'), String(cycle));
    for (const [file, bytes] of originals) assert.deepEqual(await readFile(join(root, file)), bytes);
  }
  assert.equal(await readFile(join(root, KEPT, 'sp/dist/index.html'), 'utf8'), '0');
});

test('a static Astro conversion refuses unported behavior without running project code', async (t) => {
  const page = { 'src/pages/index.astro': '<h1>Home</h1>' };
  for (const [file, content, reason] of [
    ['server.js', 'throw Error("must not run")', /custom npm start server/],
    ['package.json', JSON.stringify({ dependencies: astro, scripts: { predev: 'node gate.js' } }), /port the "predev" script/],
    ['src/middleware/index.ts', 'throw Error("must not run")', /request handlers/],
    ['src/pages/api.ts', 'export function GET() {}', /fixed .astro page/],
    ['src/pages/[slug].astro', '<h1>Post</h1>', /fixed, non-reserved/],
    ['src/pages/index.astro', '---\nconst response = await fetch("https:\/\/example.invalid");\n---\n<h1>Home</h1>', /fixed string or number/],
    ['src/pages/index.astro', '<h1>{Astro.request.url}</h1>', /fixed string or number/],
    ['src/pages/index.astro', '<p>{1 + true}</p>', /fixed string or number/],
    ['src/pages/index.astro', '<p>{`hello${null},${undefined}`}</p>', /fixed string or number/],
    ['src/pages/index.astro', '<p style="white-space:pre-wrap">One  two</p>', /whitespace-sensitive/],
    ['src/pages/index.astro', '<h1>Home</h1><script>alert(1)</script>', /<script>/],
    ['src/pages/index.astro', '<Counter client:load />', /client:load/],
    ['src/pages/index.astro', '---\nimport Page from "./index.astro";\n---\n<Page />', /cyclic/],
    ['astro.config.mjs', 'export default { integrations: [secure()] }', /integrations/],
    ['astro.config.mjs', 'export default { base: "/site" }', /base/],
    ['package.json', JSON.stringify({ dependencies: astro, scripts: { build: 'node gate.js && astro build' } }), /port the "build" script/],
  ]) await refuses(t, { ...page, [file]: content }, reason, astro);
  await refuses(t, page, /EmDash/, { ...astro, emdash: '1' });
});

test('access checks that would stop running are refused', async (t) => {
  const gate = { 'node_modules/@clerk/nextjs/package.json': '{"peerDependencies":{"react":"*"}}', 'node_modules/gatekit/package.json': '{"peerDependencies":{"react":"*"},"exports":{".":{"react-server":"./s.js","default":"./c.js"}}}', 'node_modules/wrap/package.json': '{"peerDependencies":{"react":"*"},"main":"i.js"}', 'node_modules/wrap/i.js': 'module.exports = {}' };
  await refuses(t, { ...gate, 'app/page.tsx': 'import { Protect } from "@clerk/nextjs"; export default function Page() { return <Protect role="admin"><p>salary</p></Protect>; }' }, /<Protect> from @clerk\/nextjs decides who may see a page/);
  await refuses(t, { ...gate, 'app/page.tsx': 'import { Gate } from "gatekit"; export default function Page() { return <Gate />; }' }, /has its own server version/);
  await refuses(t, { ...gate, 'app/page.tsx': 'import { Wrap } from "wrap"; export default function Page() { return <Wrap><p>x</p></Wrap>; }' }, /may decide on the server whether its children are shown/);
  await refuses(t, { 'app/api/a/route.ts': 'const BLOCKED = new Set<string>(); for (const id of ["a"]) BLOCKED.add(id); export async function GET(request: Request) { return Response.json(BLOCKED.has("a")); }' }, /route\.ts:1 this code runs when the file loads/);
  await refuses(t, { 'app/page.tsx': `if (process.env.NODE_ENV === "production") throw new Error("off");\n${page}` }, /page\.tsx:1 this code runs when the file loads/);
  await refuses(t, { 'app/page.tsx': `import { only } from "./only"; const _ = only();\n${page}`, 'app/only.ts': 'import { gate } from "gatekit"; export function only() { return gate(); }' }, /page\.tsx:1 this code runs when the file loads/);
  await refuses(t, { 'app/page.tsx': 'export default function Page() { async function save() { "use server"; } return <form action={save} />; }' }, /server action/);
  for (const files of [
    { 'src/middleware.page.ts': 'export function middleware() {}' },
    { 'next.config.js': 'const c = {}; c.headers = async () => []; module.exports = c;' }, { 'next.config.js': 'module.exports = { pageExtensions: ["page.tsx"] };' },
    { 'vercel.json': '{"headers":[]}' }, { 'public/_headers': '/*' }, { 'vercel.ts': 'export const config = {};' },
  ]) await refuses(t, { 'app/page.tsx': page, ...files }, /before every request|changes itself|pageExtensions|won't apply/);

  const route = (options, more = '') => ({ 'src/routes/__root.tsx': root, 'src/routes/index.tsx': `import { createFileRoute } from "@tanstack/react-router"; const guard = () => { throw new Error("no"); }; const guarded = { middleware: [guard] }; export const Route = createFileRoute("/")({ ${options} })${more};` });
  await refuses(t, route('server: { ...guarded, handlers: { GET: () => new Response("x") } }'), /runs middleware or other server options/, start);
  await refuses(t, route('beforeLoad: guard', '.update({ component: () => <p>x</p> })'), /can't read this route's options/, start);
  await refuses(t, route('component: () => <p>x</p>', '; Route.update({ beforeLoad: guard })'), /this code runs when the file loads/, start);
  for (const files of [
    { 'src/ssr.tsx': 'import { createStartHandler } from "@tanstack/react-start/server"; export default createStartHandler(async (event) => { if (!event) return new Response("no", { status: 401 }); return new Response("ok"); });' },
    { 'app/start.ts': 'export const startInstance = createStart(() => ({ requestMiddleware: [] }));' }, { 'app/global-middleware.ts': 'registerGlobalMiddleware({ middleware: [] });' },
    { 'vite.config.ts': 'export default { nitro: { routeRules: { "/admin/**": { basicAuth: {} } } } };' }, { 'nitro.config.ts': 'export default { routeRules: {} };' }, { 'server/middleware/auth.ts': 'export default () => {};' },
    { 'src/router.tsx': 'import { createRouter } from "@tanstack/react-router"; export const getRouter = () => createRouter({ routeTree, context: { auth: 1 } });' },
  ]) await refuses(t, { ...route('component: () => <p>x</p>'), ...files }, /every request|routeRules|Nitro serves|the router's context/, start);
});

test('only code the browser may see can move there', async (t) => {
  const { importApp } = await import('../lib/import/index.mjs');
  const pass = join(await mkdtemp(join(tmpdir(), 'spacepress-import-pass-')), 'pass.sh');
  await writeFile(pass, '#!/bin/sh\n[ -z "$SP_FRONTEND_LOADED" ] || : > "$SP_FRONTEND_LOADED"\necho "{}"\n', { mode: 0o755 });
  t.after(() => rm(dirname(pass), { recursive: true, force: true }));
  const before = process.env.SP_BIN;
  process.env.SP_BIN = pass;
  t.after(() => { if (before === undefined) delete process.env.SP_BIN; else process.env.SP_BIN = before; });
  const card = { 'app/card.tsx': '"use client"; export function Card({ icon, name }: { icon: any; name: string }) { return <b>{icon}{name}</b>; }' };
  const run = async (imports, use, files = {}) => {
    const directory = await app(t, { ...card, 'app/page.tsx': `import { Card } from "./card"; ${imports}\nexport default function Page() { return <Card icon={<i />} name={${use}} />; }`, ...files });
    const code = await importApp([directory, '--allow-dirty', '--no-install', '--json'], '1.0.1');
    return { code, text: await readFile(join(directory, 'app/page.tsx'), 'utf8').catch(() => '') };
  };
  const { log } = console; const write = process.stdout.write; process.stdout.write = () => true;
  try {
    for (const [imports, use, files] of [
      ['import users from "./users.json";', 'users[0].name', { 'app/users.json': '[{"name":"a","hash":"x"}]' }],
      ['import { KEY } from "./key";', 'KEY', { 'app/key.ts': 'export const KEY = "sk_live_123";' }],
      ['const API_KEY = "abc";', 'API_KEY'], ['const { STRIPE } = process.env;', 'STRIPE!'], ['const pass = process.env["DB"];', 'pass!'],
      ['import Database from "better-sqlite3";', 'String(Database)'],
    ]) assert.equal((await run(imports, use, files)).code, 2, imports);
    // Even a harmless Next.js page stays on the server: its file was never public before.
    assert.equal((await run('', '"Ada"')).code, 2);
  } finally { process.stdout.write = write; console.log = log; }
});

test('a build plugin that writes code the app needs is refused, and one that changes nothing is not', async (t) => {
  const files = { 'app/page.tsx': page };
  for (const [more, expected] of [
    [{ '.babelrc': '{"presets":["next/babel"],"plugins":["relay"]}' }, /\.babelrc .*doesn't run Babel, so relay would stop/],
    [{ 'babel.config.js': 'module.exports = { presets: ["next/babel", ["@linaria", {}]] };' }, /@linaria would stop/],
    [{ 'babel.config.js': 'module.exports = (api) => ({ presets: ["next/babel"] });' }, /its settings|settings would stop/],
    [{ '.babelrc': '{"presets":["next/babel"],"env":{"production":{"plugins":["x"]}}}' }, /env\.production would stop/],
    [{ 'next.config.js': 'module.exports = { turbopack: { rules: { "*.svg": { loaders: ["@svgr/webpack"], condition: { path: /a/ } } } } };', 'app/a.svg': '<svg/>' }, /turbopack\.rules for \*\.svg/],
    [{ 'next.config.js': 'module.exports = { turbopack: { rules: { "src/**": {} } } };' }, /turbopack\.rules for src/],
    [{ 'next.config.js': 'module.exports = { turbopack: { resolveAlias: { gate: "./open.js" } } };', 'node_modules/next/package.json': '{"version":"16.0.0"}' }, /resolveAlias for gate/],
    [{ 'next.config.js': 'module.exports = { turbopack: { resolveAlias: { gate: "open" } } };', 'node_modules/gate/package.json': '{}', 'node_modules/open/package.json': '{}', 'node_modules/next/package.json': '{"version":"16.0.0"}' }, /resolveAlias for gate/],
    [{ 'next.config.js': 'module.exports = { turbopack: { resolveExtensions: [".web.tsx", ".tsx"] } };', 'app/a.web.tsx': 'export {};' }, /resolveExtensions/],
    [{ 'next.config.js': 'module.exports = { turbopack: { ...other } };' }, /turbopack\.settings/],
    [{ 'next.config.js': 'module.exports = { turbopack: {}, webpack: (c) => c };', 'node_modules/next/package.json': '{"version":"15.5.0"}' }, /`webpack` changes/],
    [{ 'next.config.js': 'module.exports = { webpack: (c) => c };', 'node_modules/next/package.json': '{"version":"16.0.0"}' }, /`webpack` changes/],
    ...['module.exports = { presets: ["next/babel"] }; module.exports.plugins = ["relay"];', 'module.exports = { presets: ["next/babel"] }; module.exports = { plugins: ["relay"] };', 'const plugins = []; plugins.push("relay"); module.exports = { plugins };'].map((code) => [{ 'babel.config.js': code }, /settings would stop/]),
    [{ '.babelrc': '{"presets":["next/babel"],"plugins":["styled-components"]}', 'app/box.tsx': '"use client"; export function Box() { return <div css="color: red" />; }' }, /box\.tsx:1 the styled-components step in \.babelrc turns this css prop/],
    [{ 'next.config.js': 'module.exports = { compiler: { styledComponents: true } };', 'app/box.tsx': '"use client"; export function Box() { return <div css="color: red" />; }' }, /turns this css prop/],
    ...['server-only', 'crypto', 'node:fs'].map((name) => [{ 'next.config.js': `module.exports = { turbopack: { resolveAlias: { "${name}": "open" } } };`, 'node_modules/open/package.json': '{}', 'node_modules/next/package.json': '{"version":"16.0.0"}' }, /resolveAlias for/]),
    // webpack, or a Next.js that may use it, builds the package the code names.
    ...[{}, { 'node_modules/next/package.json': '{"version":"15.4.0"}' }, { 'node_modules/next/package.json': '{"version":"16.0.0"}', 'vercel.json': '{"buildCommand":"next build --webpack"}' }].map((more) => [{ 'next.config.js': 'module.exports = { turbopack: { resolveAlias: { "one": "open" } } };', 'node_modules/open/package.json': '{}', ...more }, /turbopack\.resolveAlias/]),
    [{ 'next.config.js': 'module.exports = { turbopack: { resolveExtensions: [".json", ".ts"] } };', 'app/data.json': '{}', 'app/data.ts': 'export {};' }, /resolveExtensions/],
    ...['<div css = "color: red" />', '<div {...{ id: "a" }} css={red} />'].map((view) => [{ '.babelrc': '{"presets":["next/babel"],"plugins":["styled-components"]}', 'app/box.tsx': `"use client"; export function Box() { return ${view}; }` }, /turns this css prop/]),
    [{ 'next.config.js': 'module.exports = { turbopack: { resolveExtensions: [".js", ".tsx"] } };', 'app/x.js': 'export {};', 'app/x.tsx': 'export {};' }, /resolveExtensions/],
    [{ 'next.config.js': 'module.exports = { experimental: { turbo: { rules: { "*.svg": {} } } } };', 'app/a.svg': '<svg/>' }, /turbopack\.rules for \*\.svg/],
    [{ 'next.config.js': 'module.exports = { experimental: { swcPlugins: [["@swc/plugin-relay", {}]] } };' }, /experimental\.swcPlugins/],
    ...[{ 'next.config.js': 'const withRspack = require("next-rspack"); module.exports = withRspack({ turbopack: {}, webpack: (c) => c });' }, { 'vercel.json': '{"buildCommand":"next build --webpack"}' }, { justfile: 'build:\n  next build --webpack' }, { 'bin/build': 'next build --webpack' }, { 'docker/app.dockerfile': 'RUN next build --webpack' }, { Dockerfile: 'RUN npx next build --webpack' }].map((more) => [{ 'next.config.js': 'module.exports = { turbopack: {}, webpack: (c) => c };', 'node_modules/next/package.json': '{"version":"16.0.0"}', ...more }, /`webpack` changes/]),
  ]) await refuses(t, { ...files, ...more }, expected);
  const state = plan(await app(t, {
    'app/page.tsx': 'import { Box } from "./box"; export default function Page() { return <Box />; }', 'app/box.tsx': '"use client"; import { View } from "react-native"; export function Box() { return <View />; }',
    '.babelrc': '{"presets":["next/babel"],"plugins":["transform-flow-strip-types",["styled-components",{"ssr":true}]],"env":{"test":{"plugins":["istanbul"]}}}',
    'node_modules/next/package.json': '{"version":"16.5.3"}', 'node_modules/react-native-web/package.json': '{}',
    'next.config.js': 'module.exports = { turbopack: { root: __dirname, resolveAlias: { "react-native": "react-native-web" }, resolveExtensions: [".web.js", ".js"], rules: { "*.svg": { loaders: ["x"], condition: { path: /a/ } } } }, webpack: (config) => config };',
  }));
  assert.equal(reasons(state), '');
  assert.match(state.browser.get('app/box.tsx'), /import \{ View \} from "react-native-web"/);
});

test('a package alias leaves an app\'s own function called require alone', async (t) => {
  const state = await pagesApp(t, {
    'node_modules/next/package.json': '{"version":"16.0.0"}', 'node_modules/open/package.json': '{}', 'next.config.js': 'module.exports = { turbopack: { resolveAlias: { gate: "open" } } };',
    'pages/index.js': 'import gate from "gate"; export default function P({ name }) { return <p>{name}</p>; } export async function getStaticProps() { const require = (value) => value; return { props: { name: require("gate") + gate } }; }',
  });
  assert.equal(reasons(state), '');
  const loader = state.files.get('data/pages/index.mjs');
  assert.match(loader, /import gate from "open"/);
  assert.match(loader, /require\("gate"\)/);
});

test('CSS a document writes for itself moves to the site, or is named in the report', async (t) => {
  const helper = await pagesApp(t, { 'pages/index.js': 'export default function P() { return <p>x</p>; }', 'pages/_document.js': 'import Document from "next/document"; const sheet = (css) => <style dangerouslySetInnerHTML={{ __html: css }} />; export default class D extends Document { static async getInitialProps({ renderPage }) { const page = await renderPage(); return { ...page, styles: [sheet("p { color: red }")] }; } }' });
  assert.match(helper.notes.map(({ reason }) => reason).join('\n'), /the CSS in this <style> was left out/);
  const state = await pagesApp(t, { 'pages/index.js': 'export default function P() { return <p>x</p>; }', 'pages/_document.js': 'import Document from "next/document"; const css = "#__next { display: flex }"; export default class D extends Document { static async getInitialProps({ renderPage }) { const page = await renderPage(); return { ...page, styles: [<style dangerouslySetInnerHTML={{ __html: css }} />] }; } }' });
  assert.equal(reasons(state), '');
  assert.doesNotMatch(state.notes.map(({ reason }) => reason).join('\n'), /was left out/);
  assert.match(state.files.get('sp/app/document.css'), /^#__next \{ display: flex \}$/m);
  // It applies where it did, and only when the document really prints it.
  const css = async (code, more = '') => { const made = await pagesApp(t, { 'pages/index.js': 'export default function P() { return <p>x</p>; }', 'pages/_document.js': `import Document from "next/document"; ${more} export default class D extends Document { static async getInitialProps(ctx) { const page = await Document.getInitialProps(ctx); ${code} } }` }); return [made.files.get('sp/app/document.css'), made.notes.some(({ reason }) => /the CSS in this <style> was left out/.test(reason))]; };
  const style = (attributes = '') => `<style ${attributes} dangerouslySetInnerHTML={{ __html: "nav { display: none }" }} />`;
  const print = await css(`return { ...page, styles: <>{page.styles}${style('media="print"')}</> };`);
  assert.match(print[0], /@media print \{\nnav \{ display: none \}\n\}/);
  assert.equal(print[1], false);
  assert.match((await css(`try { return { ...page, styles: [page.styles, ${style('nonce="a"')}] }; } finally { done(); }`, 'const done = () => {};'))[0], /^nav \{ display: none \}$/m);
  // The last rule wins, so they keep the order the document returns them in.
  const [ordered] = await css(`const show = <style dangerouslySetInnerHTML={{ __html: "nav { display: block }" }} />; const hide = ${style()}; return { ...page, styles: [hide, show] };`);
  assert.ok(ordered.indexOf('nav { display: none }') >= 0 && ordered.indexOf('nav { display: none }') < ordered.indexOf('nav { display: block }'), ordered);
  // The build would look for a file of the site on disk.
  for (const [address, kept] of [['/theme.css', false], ['https://fonts.example/a.css', true]]) {
    const [text, noted] = await css(`return { ...page, styles: <style dangerouslySetInnerHTML={{ __html: "@import url('${address}');" }} /> };`);
    assert.deepEqual([text.includes(address), noted], [kept, !kept], address);
  }
  for (const [code, more] of [
    ['return page;', `function Unused() { return ${style()}; }`], [`if (ctx.query.print) return { ...page, styles: ${style()} }; return page;`],
    [`return { styles: ${style()}, ...page };`], [`return { ...page, styles: ctx.query.print && ${style()} };`], [`return { ...page, styles: ${style('media={ctx.query.media}')} };`], [`return { ...page, styles: ${style('{...ctx.query}')} };`],
  ]) {
    const [text, noted] = await css(code, more);
    assert.doesNotMatch(text, /nav \{/, code);
    assert.equal(noted, true, code);
  }
});

test('a loader reads names a CommonJS package only sets when it runs', async (t) => {
  const { importApp } = await import('../lib/import/index.mjs');
  const pass = join(await mkdtemp(join(tmpdir(), 'spacepress-import-pass-')), 'pass.sh');
  await writeFile(pass, '#!/bin/sh\n[ -z "$SP_FRONTEND_LOADED" ] || : > "$SP_FRONTEND_LOADED"\necho "{}"\n', { mode: 0o755 });
  t.after(() => rm(dirname(pass), { recursive: true, force: true }));
  const before = process.env.SP_BIN;
  process.env.SP_BIN = pass;
  t.after(() => { if (before === undefined) delete process.env.SP_BIN; else process.env.SP_BIN = before; });
  const run = async (names, more = '') => {
    const directory = await app(t, {
      'node_modules/legacy/package.json': '{"main":"index.js"}', 'node_modules/legacy/index.js': 'exports.seen = 1; Object.assign(exports, { read: () => "read", other: 2 });',
      'pages/index.js': `import { ${names} } from "legacy"; ${more} const commonjs = "mine"; export default function P({ v }) { return <p>{v}</p>; }\nexport async function getStaticProps() { return { props: { v: [${names.replace(/\w+ as /g, '')}, commonjs].map((one) => typeof one === "function" ? one() : one).join() } }; }`,
    }, { next: '16.0.0', react: '19.0.0', 'react-dom': '19.0.0', legacy: '1.0.0' });
    await rm(join(directory, 'app'), { recursive: true, force: true });
    const code = await importApp([directory, '--allow-dirty', '--no-install', '--json'], '1.0.1');
    if (code) return code;
    const { getStaticProps } = await import(join(directory, 'data/pages/index.mjs'));
    return (await getStaticProps()).props.v;
  };
  const write = process.stdout.write; process.stdout.write = () => true;
  try {
    assert.equal(await run('seen, read as get, other'), '1,read,2,mine');
    assert.equal(await run('seen, missing'), 2);
    // Each import gets a name of its own, also when the app already uses the next one.
    assert.equal(await run('read as get', 'import { other as more } from "legacy"; const commonjs_ = more; export const held = commonjs_;'), 'read,mine');
  } finally { process.stdout.write = write; }
});

test('a prop is fixed only when nothing can change it', async (t) => {
  const badge = { 'app/badge.tsx': '"use client"; export function Badge(props: any) { return <b>{String(props.v)}</b>; }' };
  for (const [code, expected] of [
    ['let v = true; export default function Page({ params }: any) { v = false; return <Badge v={v} />; }', /<Badge v=\{v\} \/>/],
    ['const v = "Guest"; async function get() { return "Ada"; } export default async function Page() { const v = await get(); return <Badge v={v} />; }', /<Badge v=\{v\} \/>/],
    ['const v = "active"; export default function Page() { return <>{["banned"].map((v) => <Badge v={v} />)}</>; }', /<Badge v=\{v\} \/>/],
    ['const o = { v: 1 }; o.v = 2; export default function Page() { return <Badge v={o.v} />; }', /<Badge v=\{o\.v\} \/>|runs when the file loads/],
    ['const v = 3; export default function Page() { return <Badge v={v} />; }', /json=\{"\{\\"v\\":3\}"\}/],
  ]) {
    const state = plan(await app(t, { ...badge, 'app/page.tsx': `import { Badge } from "./badge"; ${code}` }));
    assert.match(state.files.get('sp/app/page.tsx') + reasons(state), expected, code);
  }
  for (const code of ['const save = () => 1; return <Badge v={{ save }} />;', 'const icon = <i />; return <Badge v={icon} />;', 'return <Badge v={[() => 1]} />;'])
    assert.match(reasons(plan(await app(t, { ...badge, 'app/page.tsx': `import { Badge } from "./badge"; export default function Page() { ${code} }` }))), /gets (a function|an element)/);
});

test('search engine rules are carried over exactly or refused', async (t) => {
  const meta = async (code, files = {}) => { const state = plan(await app(t, { 'app/page.tsx': `${code}\n${page}`, ...files })); return state.files.get('sp/app/page.tsx') + reasons(state); };
  assert.match(await meta('export async function generateMetadata() { const post = { draft: true }; return { robots: { index: !post.draft } }; }'), /robots: \{ index: !post\.draft \}/);
  assert.match(await meta('export const metadata = { robots: "noindex, nofollow" };'), /robots: "noindex, nofollow"/);
  assert.match(await meta('export const metadata = { robots: { googleBot: { index: false } } };'), /robots: \{ googleBot: \{ index: false \} \}/);
  assert.match(await meta('export const metadata = { robots: { nosnippet: true } };'), /robots: \{ nosnippet: true \}/);
  assert.match(await meta('export const metadata = { other: { robots: "noindex" } };'), /other: \{ robots: "noindex" \}/);
  assert.match(await meta('export async function generateMetadata() { const meta: any = { title: "a" }; if (true) meta.robots = { index: false }; return meta; }'), /if \(true\) meta\.robots = \{ index: false \}; return meta;/);
  assert.match(await meta('export { metadata } from "./seo";', { 'app/seo.ts': 'export const metadata = { robots: { index: false } };' }), /write this export in the file itself/);
  await refuses(t, { 'next.config.mjs': 'export default { pageExtensions: ["tsx", "ts", "js", "md", "mdx"] };', 'app/page.mdx': 'export const metadata = { title: "A", robots: { index: false } };\n\n# Hi\n' }, /robots can't be written in Markdown/);
});

test('files the import did not convert survive it', async (t) => {
  const twins = plan(await app(t, { 'app/page.tsx': 'import { can } from "../src/lib/auth"; import { can as other } from "../lib/auth"; export default function Page() { return <p>{String(can("x"))}{String(other("x"))}</p>; }', 'src/lib/auth.ts': 'export const can = (role: string) => role === "admin";', 'lib/auth.ts': 'export const can = (role: string) => true;' }));
  assert.deepEqual(twins.blocks, []);
  const text = twins.files.get('sp/app/page.tsx');
  const [first, second] = [...text.matchAll(/from "\.\.\/(components\/lib\/auth[^"]*)"/g)].map((match) => twins.files.get(`sp/${match[1]}.ts`));
  assert.match(first, /=== "admin"/);
  assert.match(second, /=> true/);
  await refuses(t, { 'app/page.tsx': page, 'app/layout.tsx': `import "./g.css"; ${layout}`, 'app/g.css': '@import "tailwindcss";', 'browser/index.ts': 'mine()' }, /browser\/index\.ts the import needs to write this file/);
  const shared = plan(await app(t, { 'app/page.tsx': 'import styles from "./x.module.css"; import { users } from "../lib/schema"; import { B } from "./b"; export default function Page() { return <p className={styles.a}>{users}<B /></p>; }', 'app/b.tsx': '"use client"; import styles from "./x.module.css"; export function B() { return <b className={styles.a} />; }', 'app/x.module.css': '.a{}', 'lib/schema.ts': 'export const users = "u";', 'drizzle.config.ts': 'export default { schema: "./lib/schema.ts" };' }));
  assert.deepEqual(shared.blocks, []);
  assert.ok(!shared.remove.includes('lib/schema.ts'), shared.remove.join());
  assert.ok(shared.remove.includes('app/page.tsx'));
  // A stylesheet both sides use becomes one file, so its classes have the same names on both.
  assert.match(shared.files.get('sp/app/page.tsx'), /from "\.\.\/components\/app\/x\.module\.css"/);
  assert.match(shared.browser.get('app/b.tsx'), /from "\.\.\/sp\/components\/app\/x\.module\.css"/);
  assert.ok(shared.remove.includes('app/x.module.css'));
  const directory = await app(t, { 'app/page.tsx': page });
  await writeFile(join(directory, 'package.json'), JSON.stringify({ name: 'demo', scripts: { dev: 'next dev -p 4000', build: 'prisma generate && next build', start: 'next start', check: 'biome check', ship: 'npm publish --tag next' }, dependencies: { next: '16.0.0', react: '19.0.0' } }));
  const state = plan(directory);
  assert.deepEqual(JSON.parse(state.files.get('package.json')).scripts, { dev: 'spacepress dev', build: 'prisma generate && spacepress build', check: 'biome check', ship: 'npm publish --tag next' });
  assert.ok(state.notes.some(({ reason }) => /"next start" removed/.test(reason)));
});

test('routes, handlers and query values are never lost', async (t) => {
  const nested = plan(await app(t, { 'app/page.tsx': page, 'app/build/page.tsx': page, 'app/docs/out/page.tsx': page, 'build/junk.tsx': 'not code (' }));
  assert.deepEqual(nested.routes.map((route) => route.path).sort(), ['/', '/build', '/docs/out']);
  await refuses(t, { 'app/api/auth/route.ts': 'const handlers = {} as any; export const { GET, POST } = handlers;' }, /export each handler as a function/);
  await refuses(t, { 'app/api/auth/route.ts': 'export * from "./real";', 'app/api/auth/real.ts': 'export function GET() {}' }, /export each handler as a function/);
  await refuses(t, { 'app/api/auth/route.ts': 'export function HEAD() { return new Response(""); }' }, /don't export HEAD/);
  const query = async (body) => { const state = plan(await app(t, { 'app/page.tsx': `const run = (q: any) => q.status; export default async function Page({ searchParams }: any) { ${body} }` })); return state.files.get('sp/app/page.tsx').match(/export const search = .*/)?.[0] + reasons(state); };
  assert.match(await query('const q = await searchParams; return <p>{q.page}{q["sort"]}</p>;'), /"page": .*"sort": /);
  assert.match(await query('const q = await searchParams; return <p>{q.page}{run(q)}</p>;'), /can't tell which query values/);
  assert.match(await query('const q = await searchParams; const key = "a"; return <p>{q[key]}</p>;'), /can't tell which query values/);
  assert.match(await query('const { page, ...rest } = await searchParams; return <p>{page}</p>;'), /can't tell which query values/);
});

test('a layout that can hold its pages back is refused', async (t) => {
  // Reading a header isn't a check. Acting on it is.
  const reads = (body) => ({ 'app/page.tsx': page, 'app/a/page.tsx': page, 'app/a/layout.tsx': `import { headers } from "next/headers"; import { redirect } from "next/navigation"; export default async function L({ children }: { children: React.ReactNode }) { const user = (await headers()).get("x-user"); ${body} }` });
  const said = async (body) => reasons(plan(await app(t, reads(body))));
  assert.doesNotMatch(await said('return <main title={user ?? ""}>{children}</main>;'), /may protect the pages below/);
  for (const body of ['if (!user) redirect("/login"); return <main>{children}</main>;', 'if (!user) throw new Error("no"); return <main>{children}</main>;', 'return <main>{user && children}</main>;', 'return user ? <main>{children}</main> : <p>No</p>;']) assert.match(await said(body), /may protect the pages below/, body);
  const shell = (body, imports = '') => ({ 'app/page.tsx': page, 'app/admin/page.tsx': page, 'app/admin/layout.tsx': `${imports} export default async function Admin({ children }: any) { ${body} }`, 'lib/auth.ts': 'import { redirect } from "next/navigation"; export async function requireUser() { redirect("/login"); } export const isAdmin = async () => false; export const list = () => [1];', 'lib/index.ts': 'export * from "./auth";', 'app/box.tsx': 'export default function Box({ children, open }: any) { return <div>{open ? children : null}</div>; }', 'app/plain.tsx': 'export default function Plain({ children }: any) { return <div>{children || <p>Empty</p>}</div>; }' });
  for (const files of [
    shell('if (!x) redirect("/login"); return <div>{children}</div>;', 'import { redirect } from "next/navigation"; const x = 0;'),
    shell('await requireUser(); return <div>{children}</div>;', 'import { requireUser } from "../../lib/auth";'),
    shell('await requireUser(); return <div>{children}</div>;', 'import { requireUser } from "../../lib";'),
    shell('if (!(await isAdmin())) return <p>Sign in</p>; return <div>{children}</div>;', 'import { isAdmin } from "../../lib/auth";'),
    shell('return <div>{(await isAdmin()) && children}</div>;', 'import { isAdmin } from "../../lib/auth";'),
    shell('if (!(await isAdmin())) throw new Error("no"); return <div>{children}</div>;', 'import { isAdmin } from "../../lib/auth";'),
    shell('return <Box open={await isAdmin()}>{children}</Box>;', 'import Box from "../box"; import { isAdmin } from "../../lib/auth";'),
  ]) await refuses(t, files, /app\/admin\/layout\.tsx .*may protect the pages below it/);
  const fine = plan(await app(t, shell('const items = list(); return <Plain><nav>{items.length > 0 && <b>Menu</b>}</nav>{children}</Plain>;', 'import Plain from "../plain"; import { list } from "../../lib/auth";')));
  assert.deepEqual(fine.blocks, []);
  const files = (code) => ({ 'src/routes/__root.tsx': root, 'src/routes/admin.tsx': `import { createFileRoute, Outlet, redirect } from "@tanstack/react-router"; ${code}`, 'src/routes/admin.users.tsx': 'import { createFileRoute } from "@tanstack/react-router"; export const Route = createFileRoute("/admin/users")({ component: () => <p>Users</p> });' });
  await refuses(t, files('export const Route = createFileRoute("/admin")({ loader: async () => { throw redirect({ to: "/" }); }, component: () => <Outlet /> });'), /may protect the pages below it/, start);
  await refuses(t, files('export const Route = createFileRoute("/admin")({ loader: async () => ({ ok: false }), component: Admin }); function Admin() { const data = Route.useLoaderData(); return data.ok ? <Outlet /> : <p>No</p>; }'), /may protect the pages below it/, start);
});

test('a layout shows its children to everyone, whatever its names, elements and loops are', async (t) => {
  const reader = 'import { cookies } from "next/headers"; import { Suspense as Wait, Activity } from "react";';
  const box = 'function Box({ children }: any) { return <div>{children}</div>; }';
  const one = (body, more = '') => app(t, { 'app/page.tsx': page, 'app/a/page.tsx': page, 'app/a/layout.tsx': `${reader} ${more} export default async function L({ children, ...rest }: any) { const store = await cookies(); const ok = store.has("p"); ${body} }` });
  for (const [body, more, why = /always shows its children/] of [
    // Another component of the same name.
    ['const Box = ({ children }: any) => ok ? <div>{children}</div> : <p>no</p>; return <Box>{children}</Box>;', box],
    ['const Wait = ({ children }: any) => ok ? children : null; return <Wait>{children}</Wait>;'],
    ['return <Suspense>{children}</Suspense>;', 'function Suspense() { return <p>none</p>; }'],
    ['return <div><Outlet /></div>;', 'function Outlet() { return <p>none</p>; }'],
    ['return <Box>{children}</Box>;', `let Box = ({ children }: any) => <div>{children}</div>; Box = () => <p>no</p>;`],
    ['return <Activity mode="hidden">{children}</Activity>;'],
    // Something on the way to them hides them or takes their place.
    ['return <div hidden={!ok}>{children}</div>;'], ['return <div style={{ display: ok ? "block" : "none" }}>{children}</div>;'], ['const style = { display: ok ? "" : "none" }; return <div style={style}>{children}</div>;'],
    ['const more = ok ? {} : { dangerouslySetInnerHTML: { __html: "no" } }; return <div {...more}>{children}</div>;'], ['const more: any = ok ? {} : { children: <p>no</p> }; return <Box {...more}>{children}</Box>;', box], ['rest.hidden = !ok; return <div {...rest}>{children}</div>;'],
    ['return <Box hidden={!ok}>{children}</Box>;', 'function Box({ children, ...rest }: any) { return <div {...rest}>{children}</div>; }', /always shows|hidden/], ['return <template>{children}</template>;'], ['return <div popover="auto">{children}</div>;'],
    // It never gets that far.
    ['while (!ok) {} return <div>{children}</div>;', '', /a loop that may not end/],
    ...['let n = 3; for (let i = 0; i < n; i++) if (!ok) n++;', 'const all = { list: [1] }; for (const item of all.list) if (!ok) all.list.push(item);', 'const list = [1]; const more = (to: number[]) => { if (!ok) to.push(1); }; for (const item of list) more(list);', 'const box = { n: 3 }; for (let i = 0; i < box.n; i++) if (!ok) box.n += 1;'].map((code) => [`${code} return <div>{children}</div>;`, '', /a loop that may not end/]),
    ['for (;;) if (ok) break; return <div>{children}</div>;', '', /a loop that may not end/], ['for (let i = 0; i < 9; ok ? i++ : i) {} return <div>{children}</div>;', '', /a loop that may not end/], ['const list = [1]; for (const item of list) if (!ok) list.push(item); return <div>{children}</div>;', '', /a loop that may not end/],
    ['const user = store.get("p")!.value; return <div title={user}>{children}</div>;', '', /visitor may not send/], ['const user = store.get("p"); return <div title={(user as any).value}>{children}</div>;', '', /visitor may not send/], ['const user = await read(); return <div title={user!.value}>{children}</div>;', 'const read = async () => (await cookies()).get("p");', /visitor may not send/], ['return <div title={name((await cookies()).get("p"))}>{children}</div>;', 'const name = (user: any) => user.value;', /visitor may not send/],
    ['const user = JSON.parse(store.get("p")?.value ?? "null"); return <div title={user?.name}>{children}</div>;', '', /gives a value of the request to JSON\.parse\(\)/],
  ]) { const said = reasons(plan(await one(body, more))); assert.match(said, why, body); assert.match(said, /may protect the pages below/, body); }
  for (const [body, more] of [
    ['return <Wait fallback={<p>…</p>}><Box>{children}</Box></Wait>;', box], ['return <div style={box}>{children}</div>;', 'const box = { padding: 4 };'], ['return <div {...rest}>{children}</div>;'], ['return <div hidden={false} style={{ color: "red" }}>{children}</div>;'],
    ['const user = store.get("p"); return <div title={user ? user.value : ""}>{children}</div>;'], ['return <div title={store.get("p")?.value ?? ""}><aside hidden={!ok}>menu</aside>{children}</div>;'],
    ['const list = [1, 2]; const out: number[] = []; for (let i = 0; i < list.length; i++) { out[i] = Math.max(list[i]!, 1); } return <div title={String(out)}>{children}</div>;'],
    ['let theme = "light"; try { theme = JSON.parse(store.get("t")?.value ?? "{}").name; } catch {} return <div className={theme}>{children}</div>;'], ['const out: number[] = []; for (const item of [1, 2]) out.push(item); for (let i = 0; i < 3; i++) out.push(i); return <div title={out.join()}>{children}</div>;'],
  ]) assert.doesNotMatch(reasons(plan(await one(body, more))), /may protect the pages below/, body);
});

test('variants of the same mistakes are refused too', async (t) => {
  const child = { 'app/page.tsx': page, 'app/admin/page.tsx': page };
  const auth = { 'lib/auth.ts': 'import { redirect } from "next/navigation"; export async function requireUser() { redirect("/login"); }', 'lib/index.ts': 'export * from "./auth"; export const other = 1;', 'app/gate.tsx': 'export default function Gate({ content, open }: any) { return <div>{open ? content : null}</div>; }' };
  for (const code of [
    'import * as auth from "../../lib/auth"; export default async function A({ children }: any) { await auth.requireUser(); return <div>{children}</div>; }',
    'import { requireUser } from "../../lib"; export default async function A({ children }: any) { await requireUser(); return <div>{children}</div>; }',
    'const ok = () => false; export default function A(props: any) { const { children } = props; return <div>{ok() ? children : null}</div>; }',
    'export default function A({ params, ...rest }: any) { return <div>{rest.children}</div>; }',
    'import Gate from "../gate"; export default function A({ children }: any) { return <Gate content={children} open={false} />; }',
    'const session = { ok: false }; export default function A({ children }: any) { if (!session.ok) throw new Error("no"); return <div>{children}</div>; }',
    'import { redirect } from "next/navigation"; export async function generateMetadata() { redirect("/login"); return {}; } export default function A({ children }: any) { return <div>{children}</div>; }',
    'import invariant from "tiny-invariant"; export default function A({ children }: any) { invariant(false); return <div>{children}</div>; }',
  ]) await refuses(t, { ...child, ...auth, 'app/admin/layout.tsx': code }, /app\/admin\/layout\.tsx .*may protect the pages below it/);
  const wrap = 'import { Button } from "../button"; export default function A({ children }: any) { const content = <main>{children}</main>; return <div><Button href="/">Home</Button>{content}</div>; }';
  assert.deepEqual(plan(await app(t, { ...child, 'app/button.tsx': 'export function Button({ href, children }: any) { if (href) return <a href={href}>{children}</a>; return null; }', 'app/admin/layout.tsx': wrap })).blocks, []);

  const check = 'function check() { if (process.env.X) throw new Error("no"); return { ok: true }; }';
  for (const code of ['const { ok } = check();', 'const ok = !check();', 'check() && 1;', '[check()];', 'const ok = check(); const copy = ok;', 'class A { static ok = check(); }', 'new (class { constructor() { check(); } })();'])
    await refuses(t, { 'app/page.tsx': `${check} ${code} ${page}` }, /this code runs when the file loads/);
  assert.deepEqual(plan(await app(t, { 'app/page.tsx': `import clsx from "clsx"; const list = [3, 1].map((n) => n + 1).sort(); const seen = new Set(["a"]); const day = new Date(0); const cls = clsx("a"); ${page}` })).blocks, []);

  const start1 = { 'src/routes/__root.tsx': root, 'src/routes/index.tsx': 'import { createFileRoute } from "@tanstack/react-router"; export const Route = createFileRoute("/")({ component: () => <p>x</p> });' };
  await refuses(t, { ...start1, 'vite.config.ts': 'import { tanstackStart } from "@tanstack/react-start/plugin/vite"; export default { plugins: [tanstackStart({ server: { entry: "./entry.ts" } })] };' }, /entry|server/, start);
  for (const files of [{ 'functions/_middleware.js': 'export const onRequest = 1;' }, { 'netlify/edge-functions/auth.ts': 'export default 1;' }, { 'staticwebapp.config.json': '{}' }, { 'firebase.json': '{}' }, { 'server.js': 'const next = require("next");' }])
    await refuses(t, { 'app/page.tsx': page, ...files }, /won't apply|starts the app's own server/);

  const head = (meta) => ({ ...start1, 'src/routes/index.tsx': `import { createFileRoute } from "@tanstack/react-router"; export const Route = createFileRoute("/")({ loader: async () => ({ draft: true }), head: ({ loaderData }) => ({ meta: ${meta} }), component: () => <p>x</p> });` });
  await refuses(t, head('[{ title: "A" }, loaderData?.draft ? { name: "robots", content: "noindex" } : {}]'), /head tags depend on the request|can't read/, start);
  await refuses(t, head('[{ title: "A" }, ...(loaderData.draft ? [{ name: "robots", content: "noindex" }] : [])]'), /head tags depend on the request|can't read/, start);
  for (const server of ['server: options', 'server: { handlers: { GET: { middleware: [], handler: () => new Response("") } } }'])
    await refuses(t, { ...start1, 'src/routes/index.tsx': `import { createFileRoute } from "@tanstack/react-router"; const options = { handlers: {} }; export const Route = createFileRoute("/")({ ${server} });` }, /middleware|plain object/, start);

  const badge = '"use client"; export function Badge({ v }: any) { return <b>{v}</b>; }';
  for (const change of ['state.v = "Ada";', 'load(state);']) {
    const state = plan(await app(t, { 'app/c.ts': 'export const state = { v: "guest" }; export function load(s: any) { s.v = "x"; }', 'app/badge.tsx': badge, 'app/page.tsx': `import { Badge } from "./badge"; import { state, load } from "./c"; export default function Page() { ${change} return <Badge v={state.v} />; }` }));
    assert.match(state.files.get('sp/app/page.tsx'), /<Badge v=\{state\.v\} \/>/);
  }
  const sorted = plan(await app(t, { 'app/badge.tsx': badge, 'app/page.tsx': 'import { Badge } from "./badge"; const byDate = (a: number, b: number) => a - b; function Other() { const posts = <i />; return posts; } export default function Page() { const posts = [2, 1]; return <><Badge v={posts.sort(byDate)} /><Other /></>; }' }));
  assert.deepEqual(sorted.blocks, []);

  await refuses(t, { 'app/page.tsx': 'interface Common { tab?: string } interface Search extends Common { page?: string } export default async function Page({ searchParams }: { searchParams: Promise<Search> }) { const run = (q: any) => q.tab; return <p>{run(await searchParams)}</p>; }' }, /can't tell which query values/);
  await refuses(t, { 'app/page.tsx': 'export default async function Page({ searchParams }: any) { return <p>{await searchParams.then((q: any) => q.tab)}</p>; }' }, /can't tell which query values/);
  await refuses(t, { 'app/list.tsx': 'export function List(p: any) { return <p>x</p>; }', 'app/page.tsx': 'import { List } from "./list"; export default function Page(props: any) { return <List {...props} />; }' }, /passes every prop on/);

  for (const [file, text] of [['drizzle.config.json', '{"schema":"./lib/schema.ts"}'], ['drizzle.config.ts', 'export default { schema: "./lib/*.ts" };'], ['scripts/seed.sh', 'tsx lib/schema.ts']]) {
    const state = plan(await app(t, { [file]: text, 'lib/schema.ts': 'export const users = "u";', 'app/page.tsx': 'import { users } from "../lib/schema"; export default function Page() { return <p>{users}</p>; }' }));
    assert.deepEqual(state.blocks, []);
    assert.ok(!state.remove.includes('lib/schema.ts'), file);
  }
  const directory = await app(t, { 'app/page.tsx': page });
  await writeFile(join(directory, 'package.json'), JSON.stringify({ scripts: { dev: 'next dev -p 4000', 'dev:all': 'next build & tsc --watch', build: 'next build | tee log' }, dependencies: { next: '16.0.0', react: '19.0.0' } }));
  assert.deepEqual(JSON.parse(plan(directory).files.get('package.json')).scripts, { dev: 'spacepress dev', 'dev:all': 'spacepress build & tsc --watch', build: 'spacepress build | tee log', check: 'spacepress check' });
});

test('names and settings SpacePress reads differently are refused or noted', async (t) => {
  const index = 'import { createFileRoute } from "@tanstack/react-router"; export const Route = createFileRoute("/")({ component: () => <p>x</p> });';
  const base = { 'src/routes/__root.tsx': root, 'src/routes/index.tsx': index };
  await refuses(t, { ...base, 'tsr.config.json': '{"routeFileIgnorePattern":"draft"}' }, /routeFileIgnorePattern changes which files are routes/, start);
  assert.deepEqual(plan(await app(t, { ...base, 'tsr.config.json': '{"routesDirectory":"./src/routes"}' }, start)).blocks, []);
  for (const name of ['post-{$id}', '{-$locale}.about', '[_]hidden']) await refuses(t, { ...base, [`src/routes/${name}.tsx`]: index }, /folders can't express/, start);
  await refuses(t, { 'app/page.tsx': page, 'app/%5Fadmin/page.tsx': page }, /can't escape characters/);
  await refuses(t, { 'next.config.mjs': 'export default { pageExtensions: ["tsx", "mdx"] };', 'app/page.mdx': '# Hi\n\nThere are {1 + 1} seats.\n' }, /MDX page/);
  await refuses(t, { ...base, 'src/routes/index.tsx': 'import { createFileRoute, Link } from "@tanstack/react-router"; export const Route = createFileRoute("/")({ component: () => <Link to="/" hash="top">x</Link> });' }, /hash into its URL/, start);
  const csp = plan(await app(t, { ...base, 'vite.config.ts': 'import csp from "vite-plugin-csp-guard"; export default { plugins: [csp()] };' }, start));
  assert.ok(csp.notes.some(({ reason }) => /vite-plugin-csp-guard/.test(reason)));
  const pathless = plan(await app(t, { ...base, 'src/routes/posts.tsx': index.replace('() => <p>x</p>', '() => <div><Outlet /></div>').replace('createFileRoute }', 'createFileRoute, Outlet }'), 'src/routes/posts/_list.tsx': index.replace('() => <p>x</p>', '() => <Outlet />').replace('createFileRoute }', 'createFileRoute, Outlet }'), 'src/routes/posts/_list/index.tsx': index }, start));
  assert.deepEqual(pathless.blocks, []);
  assert.ok(!pathless.files.has('sp/app/posts/page.tsx') && pathless.files.has('sp/app/posts/(list)/page.tsx'));
  const image = plan(await app(t, { 'app/page.tsx': 'import Image from "next/image"; export default function Page() { return <Image src="/a.png" alt="" fill style={{ objectFit: "cover" }} />; }' }));
  assert.match(image.files.get('sp/app/page.tsx'), /style=\{\{ position: "absolute".* objectFit: "cover" \}\}/);
});

const only = { next: '16.0.0', react: '18.3.1', 'react-dom': '18.3.1' };
const pagesApp = async (t, files) => { const root = await app(t, files, only); await rm(join(root, 'app'), { recursive: true, force: true }); return plan(root); };

test('Pages Router loaders stay out of the browser, and pages with checks are refused', async (t) => {
  const state = await pagesApp(t, {
    'lib/db.js': 'const TOKEN = process.env.CMS_TOKEN;\nexport const load = async (id) => ({ id, token: TOKEN.length });',
    'pages/index.js': 'import { load } from "../lib/db"; export default function Home({ post }) { return <p>{post.id}</p>; }\nexport async function getStaticProps() { return { props: { post: await load(1) } }; }',
    'pages/live/[id].tsx': 'import { load } from "../../lib/db"; export default function Live({ post }) { return <p>{post.id}</p>; }\nexport const getServerSideProps = async ({ params, query }) => ({ props: { post: await load(params.id + query.q) } });',
    'pages/api/hi.ts': 'import type { NextApiRequest, NextApiResponse } from "next"; export default function hi(req: NextApiRequest, res: NextApiResponse) { res.status(201).json({ m: req.method }); }',
  });
  assert.deepEqual(state.blocks, []);
  for (const file of ['src/pages/index.jsx', 'src/pages/live/[id].tsx']) assert.doesNotMatch(state.files.get(file), /getStaticProps|getServerSideProps|lib\/db|TOKEN/, file);
  assert.ok(![...state.files.keys()].some((file) => file.startsWith('src/') && /db/.test(file)));
  // PHP reads the variable per request. Node reads it once, before the build.
  assert.match(state.files.get('sp/components/data/lib/db.js'), /token: state\.TOKEN\.length[\s\S]*state\.TOKEN = process\.env\.CMS_TOKEN;/);
  assert.match(state.files.get('data/lib/db.mjs'), /const TOKEN = process\.env\.CMS_TOKEN/);
  assert.match(state.files.get('sp/app/live/[id]/page.tsx'), /search = \{ "q": f\.text\(\)\.optional\(\) \}/);
  assert.match(state.files.get('sp/app/api/hi/route.ts'), /answer\(run, request, \[\]\)/);
  assert.match(JSON.parse(state.files.get('package.json')).scripts.build, /data\/build\.mjs && spacepress build/);
  const view = 'export default function P() { return <p>x</p>; }\n';
  for (const [text, expected] of [
    ['import { guard } from "x"; export const getServerSideProps = guard();', /write getServerSideProps as a function/],
    ['export async function getServerSideProps({ req }) { if (!req.headers.cookie) return { notFound: true }; return { props: {} }; }', /reads req/],
    ['export async function getServerSideProps(context) { return check(context); } function check() { return { props: {} }; }', /passes its whole context on/],
    ['P.getInitialProps = () => ({});', /getInitialProps/],
    ['import Head from "next/head"; export function X({ hide }) { return <Head>{hide && <meta name="robots" content="noindex" />}<meta name="robots" content={hide} /></Head>; }', /robots rules would only be added by JavaScript/],
  ]) assert.match(reasons(await pagesApp(t, { 'pages/index.js': view + text })), expected, text);
});

test('robots rules and canonical links that another component adds are refused', async (t) => {
  const layout = 'import Head from "next/head"; export default function Layout({ children }) { return <div><Head><title>Photos</title><meta name="robots" content="noindex" /></Head>{children}</div>; }';
  const wrapped = 'import Layout from "../components/layout"; export default function P() { return <Layout><p>x</p></Layout>; }';
  const lazy = 'import dynamic from "next/dynamic"; const Page = dynamic(() => import("./index")); export default function P() { return <Page />; }';
  const app = (body) => `import Head from "next/head"; export default function App({ Component, pageProps }) { return <div>${body}</div>; }`;
  const rule = '<Head><meta name="robots" content="noindex" /></Head>';
  const own = `import Head from "next/head"; export default function P() { return <div>${rule}x</div>; }`;
  for (const [files, expected] of [
    [{ 'components/layout.js': layout, 'pages/index.js': wrapped }, /only be added by JavaScript/],
    [{ 'components/layout.js': layout, 'pages/index.js': wrapped, 'pages/_app.js': 'import Layout from "../components/layout"; export default function App({ Component, pageProps }) { return <Layout><Component {...pageProps} /></Layout>; }' }, /only be added by JavaScript/],
    // A page that shows another page's component, now or once it has loaded.
    ...[lazy, lazy.replace('"./index"', '`./index`'), lazy.replace('"./index"', '`./${name}`').replace('const Page', 'const name = "index"; const Page')].map((other) => [{ 'pages/index.js': own, 'pages/other.js': other }, /only be added by JavaScript/]),
    [{ 'pages/index.js': own, 'pages/other.js': 'import Page from "./index"; export default function P() { return <Page />; }' }, /only be added by JavaScript/],
    [{ 'pages/index.js': own.replace(rule, `<Box head={${rule}} />`).replace('export default', 'function Box() { return null; } export default') }, /only apply sometimes/],
    // A tag whose name and rule are only known at run time.
    [{ 'pages/index.js': own.replace(rule, '<Box head={<Head><meta name={tag} content={content}/></Head>} />').replace('export default', 'const tag = "robots", content = "noindex"; function Box() { return null; } export default') }, /only apply sometimes|depend on the page's data|only be added by JavaScript/],
    // The last tag wins in Next.js.
    [{ 'pages/index.js': page, 'pages/_app.js': app(`<Component {...pageProps} />${rule}`) }, /may come after the page/],
    ...[
      ['{ Component: Page, pageProps }', `<div><Page {...pageProps} />${rule}</div>`], ['props', `<div><props.Component {...props.pageProps} />${rule}</div>`],
      ['{ Component, pageProps }', `<div><Page {...pageProps} />${rule}</div>`, 'const Page = Component;'], ['{ Component, pageProps }', `<div><Component {...pageProps} />{head}</div>`, `const head = ${rule};`],
      ['{ Component, pageProps }', `<div>{React.createElement(Component, pageProps)}${rule}</div>`], ['{ Component, pageProps }', `<div><Show view={Component} />${rule}</div>`],
    ].map(([given, body, before = '']) => [{ 'pages/index.js': page, 'pages/_app.js': `import Head from "next/head"; import React from "react"; function Show({ view: View }) { return <View />; } export default function App(${given}) { ${before} return ${body}; }` }, /may come after the page|can't find where _app shows|_app/]),
    // Rules under another name, or for one crawler.
    ...['<Head><meta name="googlebot" content="none" /></Head>', '<Head><meta {...hide} /></Head>', '<H><meta name="robots" content="noindex" /></H>', '<Head><meta name={name} content="x" /></Head>'].map((head) => [{ 'lib/hide.js': 'export const hide = { name: "robots", content: "noindex" };', 'components/seo.js': `import Head from "next/head"; import * as N from "next/head"; import { hide } from "../lib/hide"; const H = N.default; export default function Seo({ name }) { return ${head}; }`, 'pages/index.js': 'import Seo from "../components/seo"; export default function P() { return <Seo />; }' }, /only be added by JavaScript/]),
    [{ 'lib/hide.js': 'export const hide = (x) => x;', 'pages/index.js': 'import Head from "next/head"; import { hide } from "../lib/hide"; export default function P({ a }) { return <Head><meta {...hide(a)} /></Head>; }' }, /depend on the page's data/],
    [{ 'pages/index.js': 'import Head from "next/head"; export default function P({ url }) { return <div><Head><link rel="canonical" href={url} key="c" /></Head></div>; } export async function getServerSideProps() { return { props: { url: "/a" } }; }', 'pages/_app.js': app('<Head><link rel="canonical" href="https://a.b/" key="c" /></Head><Component {...pageProps} />') }, /first see _app's/],
    ...['import Seo from "../components/seo"; export default function P({ url }) { return <Seo url={url} />; }', 'import Head from "next/head"; export default function P({ url }) { return <div>{url && <Head><link rel="canonical" href={url} key="c" /></Head>}</div>; }', 'import Head from "next/head"; export default function P({ url }) { if (!url) return <p />; return <Head><link rel="canonical" href={url} key="c" /></Head>; }']
      .map((text) => [{ 'components/seo.js': 'import Head from "next/head"; export default function Seo({ url }) { return <Head><link rel="canonical" href={url} key="c" /></Head>; }', 'pages/index.js': `${text} export async function getServerSideProps() { return { props: { url: "/a" } }; }`, 'pages/_app.js': app('<Head><link rel="canonical" href="https://a.b/" key="c" /></Head><Component {...pageProps} />') }, /first see _app's/]),
  ]) assert.match(reasons(await pagesApp(t, files)), expected, JSON.stringify(files));
  const state = await pagesApp(t, { 'pages/index.js': own, 'pages/_app.js': app('<Head><title>Photos</title></Head><Component {...pageProps} />') });
  assert.equal(reasons(state), '');
  assert.match(state.files.get('sp/app/page.tsx'), /"robots":\{"index":false,"follow":true\}/);
  // Ordinary uses of Component, and tags no crawler is told by.
  assert.equal(reasons(await pagesApp(t, { 'components/seo.js': 'import Head from "next/head"; export default function Seo({ text }) { return <Head><meta name="description" content={text} /><meta property="og:title" content={text} /><link rel="icon" href={text} /></Head>; }', 'pages/index.js': 'import Seo from "../components/seo"; export default function P() { return <Seo text="a" />; }', 'pages/_app.js': 'import Head from "next/head"; export default function App({ Component, pageProps }) { const getLayout = Component.getLayout ?? ((page) => page); return <div><Head><title>A</title></Head>{getLayout(<Component {...pageProps} />)}</div>; }' })), '');
});

test('two robots tags are refused unless Next.js prints only the last', async (t) => {
  const N = '<meta name="robots" content="noindex" />', F = '<meta name="robots" content="nofollow" />';
  const keyed = (tag, key) => tag.replace('<meta', `<meta key="${key}"`);
  const head = (tags, before = '') => `import Head from "next/head"; ${before} export default function P() { return <div><Head>${tags}</Head>x</div>; }`;
  const app = (tags) => `import Head from "next/head"; export default function App({ Component, pageProps }) { return <div><Head>${tags}</Head><Component {...pageProps} /></div>; }`;
  const doc = `import { Html, Head, Main, NextScript } from "next/document"; export default function D() { return <Html><Head>${N}</Head><body><Main /><NextScript /></body></Html>; }`;
  const loose = 'export default function Label({ id }) { return <title key={id}>T</title>; }';
  for (const files of [
    { 'pages/index.js': head(`<meta key="privacy" name="robots" {...privacy} />${keyed(F, 'links')}`, 'const privacy = { content: "noindex" };') },
    { 'pages/index.js': head(keyed(N, 'a') + keyed(F, 'b')) }, { 'pages/index.js': head(keyed(N, 'a') + F) },
    { 'pages/_app.js': app(keyed(N, 'a')), 'pages/index.js': head(F) }, { 'pages/_document.js': doc, 'pages/index.js': head(F) },
    // Another tag with its key takes the rule's place.
    { 'pages/index.js': head(`${keyed(N, 'a')}<title key="a">T</title>`) }, { 'pages/_app.js': app(keyed(N, 'a')), 'pages/index.js': head('<title key="a">T</title>') },
    { 'pages/index.js': head(`${keyed(N, 'a')}<title key={id}>T</title>`, 'let id = "a";') },
    { 'pages/_app.js': app(keyed(N, 'a')), 'components/label.js': `import Head from "next/head"; ${loose}`, 'pages/index.js': 'import Label from "../components/label"; export default function P() { return <Label id="a" />; }' },
  ]) assert.match(reasons(await pagesApp(t, files)), /can print more than one of these robots tags|can take the place of a robots tag/, JSON.stringify(files));
  for (const [files, rule] of [
    [{ 'pages/index.js': head(N + F) }, '"robots":{"index":true,"follow":false}'], [{ 'pages/index.js': head(keyed(N, 'a') + keyed(F, 'a')) }, '"robots":{"index":true,"follow":false}'],
    [{ 'pages/_app.js': app(keyed(N, 'a')), 'pages/index.js': head(keyed(F, 'a')) }, '"robots":{"index":true,"follow":false}'],
    [{ 'pages/index.js': head(keyed(N, 'a') + keyed(N, 'b')) }, '"robots":{"index":false,"follow":true}'],
  ]) {
    const state = await pagesApp(t, files);
    assert.equal(reasons(state), '', JSON.stringify(files));
    assert.ok(state.files.get('sp/app/page.tsx').includes(rule), JSON.stringify(files));
  }
  // app/ prints the tags in <head> beside those from metadata.
  await refuses(t, { 'app/layout.tsx': layout.replace('<body>', `<head>${N}</head><body>`), 'app/page.tsx': page }, /robots rules into the metadata/);
  await refuses(t, { 'src/routes/__root.tsx': root.replace('<HeadContent />', '<HeadContent /><link rel="canonical" href="/a" />'), 'src/routes/index.tsx': 'import { createFileRoute } from "@tanstack/react-router"; export const Route = createFileRoute("/")({ component: () => <p>x</p> });' }, /into head\(\)/, start);
});

test('an expression in the <head> of a layout is refused, since it can hold robots rules', async (t) => {
  const N = '<meta name="robots" content="noindex" />';
  const inHead = (part) => ({ 'app/layout.tsx': layout.replace('<body>', `<head>${part}</head><body>`), 'app/page.tsx': page });
  for (const part of [`{true && ${N}}`, `{[${N}]}`, `<>${N}</>`, '{tags()}']) await refuses(t, inHead(part), /can't read this part of <head>/);
  assert.equal(reasons(plan(await app(t, inHead('{/* icons */}{" "}<link rel="icon" href="/a.png" />')))), '');
});

test('robots rules count only where the page surely shows them', async (t) => {
  const page = (body, before = '') => `import Head from "next/head"; ${before} export default function P({ draft, attrs }) { ${body} }`;
  const rules = 'const rules = { name: "robots", content: "noindex" };', tag = '<Head><meta {...rules} /></Head>';
  for (const text of [
    page(`const head = ${tag}; return <>{draft && head}<h1>Post</h1></>;`, rules), page(`const head = ${tag}; return <>{head}</>;`, rules), page(`const head = () => ${tag}; return <>{head()}</>;`, rules),
    page(`return <Show when={draft}>${tag}<h1>Post</h1></Show>;`, `${rules} function Show({ when, children }) { return when ? children : null; }`),
    // A spread can replace what stands before it.
    page('const own = { name: "robots", content: "noindex" }; return <div><Head><meta name="description" {...own} /></Head>x</div>;'),
    page('return <div><Head><meta name="description" {...attrs} /></Head>x</div>;'),
  ]) assert.notEqual(reasons(await pagesApp(t, { 'pages/index.js': text })), '', text);
  for (const text of [
    page('return <div><Head><meta {...attrs} name="description" content="a" /></Head>x</div>;'),
    page('const head = <Head><title>T</title></Head>; return <>{draft && head}<h1>Post</h1></>;'),
  ]) {
    const state = await pagesApp(t, { 'pages/index.js': text });
    assert.equal(reasons(state), '', text);
    assert.doesNotMatch(state.files.get('sp/app/page.tsx'), /metadata/);
  }
  // A page whose loader borrows from another never shows that one's tags.
  const own = 'import Head from "next/head"; export const posts = [1]; export default function P() { return <div><Head><meta name="robots" content="noindex" /></Head>x</div>; }';
  const loader = (more = '') => `import Page, { posts } from "./index"; export default function Q({ n }) { return <p>{n}</p>; } export async function getStaticProps() { ${more} return { props: { n: posts.length } }; }`;
  assert.equal(reasons(await pagesApp(t, { 'pages/index.js': own, 'pages/other.js': loader() })), '');
  assert.match(reasons(await pagesApp(t, { 'pages/index.js': own, 'pages/other.js': loader().replace('<p>{n}</p>', '<Page />') })), /only be added by JavaScript/);
});

test('middleware.ts and proxy.ts keep their code and run before every address their matcher fits', async (t) => {
  const code = 'import { NextResponse as Reply, type NextRequest } from "next/server"; import { closed } from "./lib/closed"; export function NAME(request: NextRequest) { if (closed(request.nextUrl.pathname) && !request.cookies.has("session")) return Reply.redirect(new URL("/login", request.url)); return Reply.next(); }';
  const lib = { 'app/page.tsx': page, 'lib/closed.ts': 'const paths = ["/admin"]; export const closed = (path: string): boolean => paths.some((one) => path.startsWith(one));' };
  for (const [file, name] of [['middleware.ts', 'middleware'], ['proxy.ts', 'proxy']]) {
    const state = plan(await app(t, { ...lib, [file]: `${code.replace('NAME', name)} export const config = { runtime: "nodejs", matcher: ["/((?!api).*)", { source: "/admin/:path*", missing: [{ type: "header", key: "next-router-prefetch" }] }] };` }));
    assert.deepEqual(state.blocks, [], file);
    const out = state.files.get('sp/app/proxy.ts');
    assert.match(out, new RegExp(`import \\{ ${name} as run, loadFile\\d as load \\} from "\\.\\./components/data/${name}\\.js"`));
    assert.match(out, /export const matcher = \[\n {2}"\/\(\(\?!api\)\.\*\)",\n {2}\{\n {4}"source": "\/admin\/:path\*",\n {4}"missing"/);
    assert.match(state.files.get(`sp/components/data/${name}.js`), /import \{ NextResponse as Reply \} from "\.\/next-proxy\.js";[\s\S]*request\.cookies\.has\("session"\)/);
  }
  assert.doesNotMatch(plan(await app(t, { ...lib, 'proxy.ts': code.replace('NAME', 'proxy') })).files.get('sp/app/proxy.ts'), /matcher/);
  // `export { proxy }` and a default export beside it: Next.js runs the one named after the file.
  assert.match(plan(await app(t, { ...lib, 'proxy.ts': `${code.replace('function NAME', 'default function other')} function proxy() {} export { proxy };`.replace('export export', 'export') })).files.get('sp/app/proxy.ts'), /import \{ proxy as run/);
});

test('a header that a server in front sets is named with its line, and the app is imported', async (t) => {
  const state = plan(await app(t, {
    'proxy.ts': 'import { NextResponse } from "next/server";\nexport function proxy(request: any) {\n  if (request.headers.get("x-real-ip") === "1.1.1.1") return new NextResponse("no", { status: 403, headers: { "x-vercel-cache": "no" } });\n  return NextResponse.next();\n}\n',
    'app/api/where/route.ts': 'export async function GET(request: Request) {\n  return Response.json({ from: request.headers.get("x-vercel-ip-country"), by: "via" });\n}\n',
  }));
  assert.equal(reasons(state), '');
  const notes = state.notes.filter(({ reason }) => /request header/.test(reason)).map(({ at, reason }) => `${at} ${reason}`);
  assert.equal(notes.length, 2);
  assert.match(notes.find((note) => note.startsWith('proxy.ts:3 ')), /x-real-ip, which any visitor can send/);
  assert.match(notes.find((note) => note.startsWith('app/api/where/route.ts:2 ')), /x-vercel-ip-country\. Your old host set it, and any visitor can send it here/);
});

test('a proxy that can\'t run before everything it guards is refused', async (t) => {
  const run = (body, more = '') => `import { NextResponse } from "next/server"; export function proxy(request: any, event: any) { ${body} } ${more}`;
  const check = 'if (!request.cookies.has("a")) return new NextResponse("no", { status: 401 });';
  for (const [files, expected] of [
    [{ 'proxy.ts': run('if (request.ip !== "1.1.1.1") return new NextResponse("no", { status: 403 });') }, /proxy\.ts:1 sp\/app\/proxy\.ts has no `ip` on its request/],
    [{ 'proxy.ts': run('if (request.headers.get("X-Vercel-Forwarded-For") !== "1.1.1.1") return new NextResponse("no", { status: 403 });') }, /proxy\.ts:1 this reads the request header x-vercel-forwarded-for, which only your old host set/],
    [{ 'proxy.ts': run('if (allowed(request)) return new NextResponse("no", { status: 403 });').replace('export', 'import { allowed } from "./lib/net"; export'), 'lib/net.ts': 'const names = ["cf-connecting-ip"];\nexport const allowed = (request: any) => names.some((name) => request.headers.get(name) === "1.1.1.1");' }, /lib\/net\.ts:1 this reads the request header cf-connecting-ip/],
    [{ 'proxy.ts': run('', 'export const config = { matcher: [{ source: "/a", has: [{ type: "header", key: "x-nf-country", value: "de" }] }] };') }, /reads the request header x-nf-country/],
    [{ 'proxy.ts': run('const { geo } = request; if (geo) return new NextResponse("no", { status: 403 });') }, /has no `geo` on its request/],
    [{ 'proxy.ts': run('', 'export const config = { matcher: process.env.ONLY };') }, /can't read `settings` in this config|can't read `matcher`/],
    [{ 'proxy.ts': run('', 'export const config = { matcher: ["/a"], other: true };') }, /can't read `other` in this config/],
    [{ 'proxy.ts': run('', 'const config = { matcher: "/a" }; export { config };') }, /can't read `settings` in this config/],
    [{ 'proxy.ts': run(''), 'middleware.ts': run('').replace('proxy', 'middleware') }, /Next\.js runs only one file/],
    [{ 'src/proxy.ts': run(check) }, /beside app\//],
    [{ 'proxy.ts': 'import { userAgent } from "next/server"; export function proxy(request: any) { if (userAgent(request).isBot) return new Response("no"); }' }, /userAgent from next\/server has no equivalent/],
    [{ 'proxy.ts': 'import auth from "next-auth"; export default auth;' }, /finds neither|next-auth|can't tell what/],
    // Next.js reads the matcher from a constant only, and guards every address without one.
    [{ 'proxy.ts': run(check, 'export let config = { matcher: ["/x"] };') }, /write `export const config`/],
    [{ 'middleware.ts': run(check, 'export const config = { matcher: null };').replace('proxy', 'middleware') }, /this matcher names no address/],
    [{ 'proxy.ts': run(check, 'export const config = { matcher: [] };') }, /this matcher names no address/],
    [{ 'proxy.ts': run('const out = NextResponse.redirect(new URL("/", request.url)); if (out instanceof Response) return out; return NextResponse.next();') }, /ask for `instanceof NextResponse`/i],
  ]) await refuses(t, { 'app/page.tsx': page, ...files }, expected);
});

test('files in public/ that pages don\'t load wait for the proxy, whatever its code and matcher say', async (t) => {
  const files = { 'app/page.tsx': page, 'public/prices.pdf': 'x', 'public/robots.txt': 'x', 'public/logo.svg': '<svg/>', 'public/a/font.woff2': 'x' };
  // The compiler keeps the others for PHP (tests/app_router.rs), so nothing here has to tell what a proxy does.
  for (const matcher of ['', 'export const config = { matcher: ["/members/:path*"] };']) {
    const state = plan(await app(t, { ...files, 'proxy.ts': `import { NextResponse } from "next/server"; export function proxy(q: any) { const answer = q.cookies.has("a") ? NextResponse.next() : new Response("no", { status: 401 }); return answer; } ${matcher}` }));
    assert.deepEqual(state.blocks, []);
    assert.ok(state.notes.some(({ at, reason }) => at === 'proxy.ts' && reason.startsWith('2 pictures, scripts or other files for pages in public/ also have an address under /wp-content/')), JSON.stringify(state.notes));
  }
});

test('headers() and cookies() from next/headers read the request in pages and shared files', async (t) => {
  const state = plan(await app(t, {
    'lib/visitor.ts': 'import { headers as sent } from "next/headers"; export async function visitor() { return (await sent()).get("x-visitor"); }',
    'app/page.tsx': 'import { cookies } from "next/headers"; import { visitor } from "../lib/visitor"; export default async function Page() { const jar = await cookies(); return <p>{jar.get("a")?.value}{await visitor()}</p>; }',
  }));
  assert.deepEqual(state.blocks, []);
  assert.match(state.files.get('sp/app/page.tsx'), /import \{ cookies \} from "spacepress\/server";[\s\S]*const jar = cookies\(\);/);
  assert.match(state.files.get('sp/components/lib/visitor.ts'), /import \{ headers as sent \} from "spacepress\/server";[\s\S]*return \(sent\(\)\)\.get\("x-visitor"\)/);
});

const written = (state) => state.files.get('spacepress.config.ts');
test('next.config headers, redirects and rewrites become the same rules in the SpacePress config', async (t) => {
  const state = plan(await app(t, { 'app/page.tsx': page, 'app/Secret/page.tsx': page, 'lib/paths.js': 'export const paths = ["/a", "/b/:slug"];', 'next.config.mjs': `import { paths } from "./lib/paths.js";
const deny = { key: "X-Frame-Options", value: "DENY" };
export default {
  async headers() { return [{ source: "/(.*)", headers: [deny] }]; },
  redirects: async () => [{ source: "/secret", destination: "/", permanent: false }, { source: "/old/:slug(\\\\d+)", destination: "https://a.test/:slug", statusCode: 301, has: [{ type: "cookie", key: "x" }] }],
  async rewrites() { return { beforeFiles: [...paths.map((source) => ({ source: \`\${source}\\\\.md\`, destination: \`/md\${source}\` }))], afterFiles: [], fallback: undefined }; },
};` }));
  assert.deepEqual(state.blocks, []);
  assert.equal(written(state), `import { defineConfig } from "spacepress";

export default defineConfig({
  name: "demo",
  trailingSlash: false,
  wordpressUrls: false,
  headers: [
    { source: "/(.*)", headers: [{ key: "X-Frame-Options", value: "DENY" }] },
  ],
  redirects: [
    { source: "/secret", destination: "/", permanent: false },
    { source: "/old/:slug(\\\\d+)", destination: "https://a.test/:slug", statusCode: 301, has: [{ type: "cookie", key: "x" }] },
  ],
  rewrites: {
    beforeFiles: [
      { source: "/a\\\\.md", destination: "/md/a" },
      { source: "/b/:slug\\\\.md", destination: "/md/b/:slug" },
    ],
  },
});
`);
  // The page a redirect hides is still built, and the rule keeps every copy of it out of reach.
  assert.ok(state.files.has('sp/app/Secret/page.tsx'));
  assert.match(written(plan(await app(t, { 'app/page.tsx': page, 'next.config.js': 'module.exports = { trailingSlash: true };' }))), /trailingSlash: true,/);
  // A TanStack Start app never had these rules.
  assert.doesNotMatch(written(plan(await app(t, { 'src/routes/__root.tsx': root, 'src/routes/index.tsx': 'import { createFileRoute } from "@tanstack/react-router"; export const Route = createFileRoute("/")({ component: () => <p>x</p> });' }, start))), /trailingSlash/);
});

test('a rule that can\'t be read whole is refused, since it may guard a page', async (t) => {
  const config = (body) => ({ 'app/page.tsx': page, 'next.config.js': `module.exports = { async redirects() { ${body} } };` });
  for (const body of [
    'return process.env.CLOSED ? [{ source: "/admin", destination: "/", permanent: false }] : [];',
    'const list = []; if (process.env.CLOSED) list.push({ source: "/admin", destination: "/", permanent: false }); return list;',
    'return [{ source: "/admin", destination: process.env.LOGIN, permanent: false }];',
    'return require("./rules.json");',
    'return [...rules];',
    'return [{ source: "/admin", destination: "/", permanent: false }].filter((rule) => process.env.CLOSED);',
  ]) await refuses(t, config(body), /`redirects` can't be read/);
  await refuses(t, config('return [{ source: "/a", destination: "/b", permanent: true, basePath: false }];'), /outside basePath/);
  await refuses(t, { 'app/page.tsx': page, 'next.config.js': 'module.exports = { async rewrites() { return [{ source: "/api/:path*", destination: "https://api.test/:path*" }]; } };' }, /shows another site at \/api\/:path\*/);
  await refuses(t, { 'app/page.tsx': page, 'next.config.js': 'module.exports = { async rewrites() { return { before: [] }; } };' }, /groups other than/);
});

test('next.config `env` becomes what it is away from the old host', async (t) => {
  const shown = '"use client"; export function Shown() { return <p>{process.env.NEXT_PUBLIC_VERCEL ? "there" : "here"}{process.env.NEXT_PUBLIC_NAME}</p>; }';
  const files = { 'app/shown.tsx': shown, 'app/page.tsx': 'import { Shown } from "./shown"; export default function Page() { return <Shown />; }', 'next.config.js': 'module.exports = { env: { NEXT_PUBLIC_VERCEL: process.env.VERCEL, NEXT_PUBLIC_NAME: "Garden" } };' };
  const state = plan(await app(t, files));
  assert.deepEqual(state.blocks, []);
  assert.match(state.files.get('app/shown.tsx') ?? '', /undefined.*\? "there" : "here"\}\{"Garden"\}/);
  assert.match(state.notes.map(({ reason }) => reason).join('\n'), /only your current host sets what `env` reads for NEXT_PUBLIC_VERCEL \(VERCEL\)/);
  // On the server the same variable may be a check.
  await refuses(t, { ...files, 'app/page.tsx': 'import { notFound } from "next/navigation"; export default function Page() { if (process.env.NEXT_PUBLIC_VERCEL) notFound(); return <p>x</p>; }' }, /app\/page\.tsx:1 only your current host or Next\.js sets VERCEL/);
  // Next.js would write this one into the code visitors get.
  await refuses(t, { ...files, 'next.config.js': 'module.exports = { env: { KEY: process.env.PRIVATE_KEY } };' }, /gives KEY a value the importer can't follow/);
  await refuses(t, { ...files, 'next.config.js': 'module.exports = { env: { ...process.env } };' }, /`env` can't be read/);
});

test('Sass options and OpenNext\'s worker are left out when they change nothing', async (t) => {
  const config = (options) => ({ 'app/page.tsx': page, 'next.config.js': `module.exports = { sassOptions: ${options} };` });
  assert.deepEqual(plan(await app(t, config('{ silenceDeprecations: ["import"], quietDeps: true }'))).blocks, []);
  await refuses(t, config('{ additionalData: "$a: red;" }'), /sassOptions\.additionalData/);
  const worker = { 'app/page.tsx': page, 'wrangler.jsonc': '{ "main": ".open-next/worker.js" }' };
  const state = plan(await app(t, worker, { next: '16.0.0', react: '19.0.0', 'react-dom': '19.0.0', '@opennextjs/cloudflare': '1.0.0' }));
  assert.deepEqual(state.blocks, []);
  assert.match(state.notes.map(({ reason }) => reason).join('\n'), /the worker OpenNext makes/);
  await refuses(t, worker, /it starts \.open-next\/worker\.js/);
  await refuses(t, { ...worker, 'wrangler.jsonc': '{ "main": "worker/index.ts" }' }, /it starts worker\/index\.ts/, { next: '16.0.0', '@opennextjs/cloudflare': '1.0.0' });
});

test('a TanStack Start page says its address answers in one spelling', async (t) => {
  const about = plan(await app(t, { 'src/routes/__root.tsx': root, 'src/routes/About.tsx': 'import { createFileRoute } from "@tanstack/react-router"; export const Route = createFileRoute("/About")({ component: () => <p>x</p> });' }, start));
  assert.match(about.notes.map(({ reason }) => reason).join('\n'), /\/About only answers in these capital letters/);
});

test('a check a loader file runs when it loads still runs before its functions', async (t) => {
  const state = await pagesApp(t, {
    'lib/gate.js': 'if (process.env.CLOSED) throw new Error("closed");\nexport async function read() { return 1; }',
    'pages/index.js': 'import { read } from "../lib/gate"; export default function P() { return <p>x</p>; }\nexport async function getServerSideProps() { return { props: { n: await read() } }; }',
  });
  assert.deepEqual(state.blocks, []);
  const gate = state.files.get('sp/components/data/lib/gate.js');
  const [, name] = /export function (loadFile\d+)\(\) \{[\s\S]*process\.env\.CLOSED[\s\S]*throw new Error/.exec(gate);
  // The page runs its loader file, which first runs the files it imports.
  assert.match(state.files.get('sp/components/data/pages/index.js'), new RegExp(`state = \\{\\};\\s*${name}\\(\\);`));
  assert.match(state.files.get('sp/app/page.tsx'), /getServerSideProps as run, loadFile\d+ as load[\s\S]*pageData\(run,.*, load\);/);
});

test('app/ and pages/ together keep app/\'s layout away from the other pages', async (t) => {
  const state = plan(await app(t, { 'app/page.tsx': page, 'pages/old.tsx': page, 'next.config.js': 'module.exports = { async redirects() { return [{ source: "/was", destination: "/old", permanent: true }]; }, async rewrites() { return [{ source: "/alias", destination: "/old" }]; } };' }));
  assert.deepEqual(state.blocks, []);
  assert.ok(state.files.has('sp/app/(app)/layout.tsx') && state.files.has('sp/app/old/page.tsx') && state.files.has('sp/app/layout.tsx'));
});

test('a component with only simple hooks compiles to PHP when it shows request data', async (t) => {
  const like = '"use client"; import { useState } from "react"; export function Like({ n }: { n: number }) { const [c, set] = useState(n); return <button onClick={() => set(c + 1)}>{c}</button>; }';
  const view = 'import { Like } from "./like"; export default async function Page() { const n = await Promise.resolve(2); return <Like n={n} />; }';
  const state = plan(await app(t, { 'app/like.tsx': like, 'app/page.tsx': view }));
  assert.match(state.files.get('sp/app/page.tsx'), /import \{ Like \} from "\.\.\/components\/like";[\s\S]*<Like n=\{n\} \/>/);
  assert.equal(state.islands.size, 0);
  const memo = plan(await app(t, { 'app/like.tsx': like.replace('useState }', 'useState, useMemo }').replace('const [c', 'useMemo(() => n, [n]); const [c'), 'app/page.tsx': view }));
  assert.match(memo.files.get('sp/app/page.tsx'), /<LikeIsland json=/);
});

test('a CSS module that composes from another one moves with it', async (t) => {
  const state = plan(await app(t, {
    'styles/base.module.css': '.base { padding: 1px; }', 'components/card.module.css': '.card { composes: base from "../styles/base.module.css"; color: red; }\n.bold { composes: card; composes: wide from global; }',
    'app/page.tsx': 'import s from "../components/card.module.css"; export default function P() { return <p className={s.card}>x</p>; }',
  }));
  assert.deepEqual(state.blocks, []);
  assert.equal(state.files.get('sp/components/styles/base.module.css'), '.base { padding: 1px; }');
  assert.match(state.files.get('sp/components/components/card.module.css'), /composes: base from "\.\.\/styles\/base\.module\.css"; color: red; }\n\.bold { composes: card; composes: wide from global; }/);
});

test('a stylesheet only a moved page uses stays in the project', async (t) => {
  const state = await pagesApp(t, { 'styles/site.css': 'p { color: red; }', 'pages/_app.js': 'import "../styles/site.css"; export default function App({ Component, pageProps }) { return <Component {...pageProps} />; }', 'pages/index.js': 'export default function P() { return <p>x</p>; }', 'app-old/page.js': 'import "../styles/site.css";' });
  assert.deepEqual(state.blocks, []);
  assert.ok(!state.remove.includes('styles/site.css'));
});

test('a Markdown page keeps its front matter and _app\'s stylesheet, or is refused', async (t) => {
  const files = { 'next.config.mjs': 'export default { pageExtensions: ["tsx", "ts", "js", "md", "mdx"] };', 'styles/site.css': 'p { color: red; }', 'pages/_app.js': 'import "../styles/site.css"; export default function App({ Component, pageProps }) { return <Component {...pageProps} />; }', 'pages/index.md': '---\ntitle: "Hi there"\n---\n\n# Hi\n' };
  const state = await pagesApp(t, files);
  assert.deepEqual(state.blocks, []);
  // Next.js never showed this title. SpacePress would print it above the page's own heading.
  assert.equal(state.files.get('sp/app/page.md'), '---\n---\n\n# Hi\n');
  assert.match(state.notes.map(({ reason }) => reason).join('\n'), /title is now its heading, "Hi"/);
  assert.match(state.files.get('sp/app/layout.tsx'), /import "\.\.\/components\/styles\/site\.css";/);
  assert.match(reasons(await pagesApp(t, { ...files, 'pages/_app.js': 'export default function App({ Component, pageProps }) { return <main><nav>Menu</nav><Component {...pageProps} /></main>; }' })), /shown inside _app/);
});

test('Flow types are cut out before anything reads the file', async (t) => {
  const state = await pagesApp(t, { 'pages/index.js': '// @flow\nimport React, { type Node } from "react";\nimport type { X } from "./x";\ntype Props = { a?: string };\nexport default function P({ a = "z" }: Props): Node { const n = (a: any); return <p>{n}</p>; }' });
  assert.deepEqual(state.blocks, []);
  const text = state.files.get('src/pages/index.jsx');
  assert.match(text, /import React from "react";/);
  assert.match(text, /function P\(\{ a = "z" \}\) \{ const n = \(a\); return/);
  assert.doesNotMatch(text, /Node|Props|\.\/x/);
});

const snapshot = async (root) => Object.fromEntries(await Promise.all((await readdir(root, { recursive: true, withFileTypes: true })).filter((item) => item.isFile()).map(async (item) => { const path = join(item.parentPath, item.name); return [path.slice(root.length + 1), await readFile(path, 'utf8')]; })));

test('files the import replaces are kept, and a failed write puts everything back', async (t) => {
  const files = { 'app/page.tsx': page, 'app/loading.tsx': 'export default function Loading() { return null; }', '.gitignore': 'loading.tsx\n' };
  const good = await app(t, files);
  const state = plan(good);
  assert.ok(state.remove.includes('app/loading.tsx'));
  await apply(state, good);
  assert.equal(await readFile(join(good, BACKUP, 'app/loading.tsx'), 'utf8'), files['app/loading.tsx']);
  assert.match(await readFile(join(good, BACKUP, 'package.json'), 'utf8'), /"next"/);
  assert.match(await readFile(join(good, '.gitignore'), 'utf8'), /^loading\.tsx\n[\s\S]*\.spacepress-import-backup\//);
  const bad = await app(t, files);
  const before = await snapshot(bad);
  const broken = plan(bad);
  // package.json is a file, so nothing can be written inside it. The other files are written by then.
  broken.files.set('package.json/inside', 'x');
  await assert.rejects(apply(broken, bad), /put back as they were/);
  assert.deepEqual(await snapshot(bad), before);
  assert.deepEqual((await readdir(bad)).filter((name) => ['sp', BACKUP].includes(name)), []);
});

test('nothing outside the project is read or written', async (t) => {
  const outside = await app(t, { 'guard.ts': 'export function middleware() {}', 'shared/a.css': 'p {}' });
  const root = await app(t, { 'app/page.tsx': page });
  await symlink(join(outside, 'guard.ts'), join(root, 'middleware.ts'));
  await symlink(join(outside, 'shared'), join(root, 'sp'));
  const state = plan(root);
  assert.match(reasons(state), /middleware\.ts this is a symbolic link/);
  assert.match(reasons(state), /sp\/app\/layout\.tsx this path is outside the project/);
  await assert.rejects(apply(state, root), /Nothing was changed/);
  assert.deepEqual(await readdir(join(outside, 'shared')), ['a.css']);
  await refuses(t, { 'app/page.tsx': page, 'app/layout.tsx': `import local from "next/font/local"; const f = local({ src: "../../x.woff2" });\n${layout.replace('<body>', '<body className={f.className}>')}` }, /outside the project/);
});

test('what only a type or a member name mentions stays out of the browser', async (t) => {
  const state = await pagesApp(t, {
    'lib/db.ts': 'const make = (key: string) => ({ key }); export const client = make("sk_live_SECRET");',
    'pages/index.tsx': 'import type { InferGetServerSidePropsType } from "next"; import { client } from "../lib/db"; const account = client.key; export async function getServerSideProps() { return { props: { n: client.key.length + account.length } }; }\nexport default function Page({ n, user }: InferGetServerSidePropsType<typeof getServerSideProps> & { user?: any }) { return <p>{n}{user?.account}</p>; }',
  });
  assert.deepEqual(state.blocks, []);
  assert.doesNotMatch([...state.files].filter(([file]) => file.startsWith('src/')).map(([, text]) => text).join('\n'), /SECRET|lib\/db|const account/);
});

test('checks in shared loader code are carried over or refused', async (t) => {
  const view = 'export default function P() { return <p>x</p>; }\n';
  const api = (body, extra = {}) => pagesApp(t, { 'pages/index.js': view, 'pages/api/x.js': body, ...extra });
  const hoc = { 'node_modules/pkg-hoc/package.json': '{"name":"pkg-hoc"}', 'node_modules/pkg-hoc/index.js': 'module.exports = (P) => { const W = () => P; W.getInitialProps = () => {}; return W; };' };
  assert.match(reasons(await api('export default async () => new Response("x");')), /returns a Response/);
  for (const [files, expected] of [
    [{ 'pages/admin.js': 'import { withAuth } from "../lib/w"; export default withAuth(() => <p>x</p>);', 'lib/w.js': 'export function withAuth(V) { function W(p) { return <V {...p} />; } W.getInitialProps = async ({ req, res }) => { if (!req.headers.cookie) res.end(); return {}; }; return W; }' }, /lib\/w\.js:1 getInitialProps runs before the page/],
    [{ 'pages/_app.js': 'export { default } from "../components/App";', 'components/App.js': 'export default function App({ Component, pageProps }) { return <Component {...pageProps} />; }\nApp.getInitialProps = async () => ({});' }, /components\/App\.js:2 getInitialProps/],
    [{ 'pages/_document.js': 'import D, { Html, Head, Main, NextScript } from "next/document"; export default class X extends D { static async getInitialProps(ctx) { if (ctx.req.headers.authorization !== "x") ctx.res.end(); return D.getInitialProps(ctx); } render() { return <Html><Head /><body><Main /><NextScript /></body></Html>; } }' }, /does more than collect styles/],
    [{ ...hoc, 'lib/w.js': 'import a from "pkg-hoc"; export const secure = (P) => a(P);', 'pages/admin.js': 'import { secure } from "../lib/w"; const P = () => <p>x</p>; export default secure(P);' }, /pkg-hoc adds getInitialProps/],
    [{ ...hoc, 'lib/a.js': 'import a from "pkg-hoc"; export const App = a(({ Component }) => <Component />);', 'pages/_app.js': 'export { App as default } from "../lib/a";' }, /pkg-hoc adds getInitialProps/],
    [{ 'pages/admin.js': 'const K = "getInitial" + "Props"; function P() { return <p>x</p>; } P[K] = async () => ({}); export default P;' }, /a property whose name isn't written out/],
    [{ 'pages/admin.js': 'function P() { return <p>x</p>; } Object.assign(P, { [String(1)]: 1 }); export default P;' }, /changed with Object\.assign/],
    [{ 'pages/admin.js': 'const guarded = () => ({ getServerSideProps() {} }); export const { getServerSideProps } = guarded();\n' + view }, /write getServerSideProps as a function/],
    [{ 'lib/p.js': 'export const getServerSideProps = async () => ({ props: {} });', 'pages/admin.js': 'export * from "../lib/p";\n' + view }, /write getServerSideProps in this file/],
    [{ 'pages/admin.js': `${view}exports.getServerSideProps = async () => ({ props: {} });` }, /CommonJS exports/],
    [{ 'lib/doc.js': 'import D from "next/document"; export default class X extends D { static async getInitialProps(c) { c.res.end(); return {}; } }', 'pages/_document.js': 'export { default } from "../lib/doc";' }, /does more than collect styles/],
    [{ 'pages/_document.js': 'import D from "next/document"; const s = (x) => x; export default s(D);' }, /can't see what this document does/],
    [{ 'lib/gate.js': 'if (!process.env.OPEN) throw new Error("closed"); export const g = 1;', 'pages/_app.js': 'import "../lib/gate"; export default function A({ Component, pageProps }) { return <Component {...pageProps} />; }', 'pages/admin.js': `${view}export async function getServerSideProps() { return { props: {} }; }` }, /lib\/gate\.js:1 this runs when the file loads and can stop the request/],
  ]) assert.match(reasons(await pagesApp(t, { 'pages/index.js': view, ...files })), expected);
});

test('a page that loads data keeps its own address behind a rule', async (t) => {
  const state = await pagesApp(t, { 'pages/index.js': page, 'pages/drafts.js': 'export default function D({ d }) { return <p>{d}</p>; }\nexport async function getStaticProps() { return { props: { d: "unreleased" } }; }', 'pages/blog.js': 'export default function B({ d }) { return <p>{d}</p>; }\nexport async function getStaticProps() { return { props: { d: 1 } }; }', 'next.config.js': 'module.exports = { async redirects() { return [{ source: "/drafts", destination: "/", permanent: false }]; }, async rewrites() { return [{ source: "/news", destination: "/blog" }]; } };' });
  assert.deepEqual(state.blocks, []);
  assert.match(state.files.get('data/pages.mjs'), /out: "sp\/app\/blog\/page\.tsx"/);
  assert.match(written(state), /source: "\/drafts", destination: "\/"[\s\S]*afterFiles|rewrites: \[\n    \{ source: "\/news", destination: "\/blog" \}/);
});

test('an API handler\'s first answer is the one sent', async () => {
  const { answer } = await import('../lib/import/files/next-api.js');
  const request = { query: { entries: () => [], getAll: () => [] }, params: {}, headers: {}, body: '', method: 'GET', url: '/' };
  const first = async (handler) => { const { status, body } = JSON.parse(await answer(handler, request, [])); return [status, body]; };
  assert.deepEqual(await first((_, res) => { res.status(401).json({ e: 1 }); res.status(200).json({ secret: 1 }); }), [401, '{"e":1}']);
  assert.deepEqual(await first((_, res) => { res.redirect('/in'); res.json({ secret: 1 }); }), [307, '']);
  assert.deepEqual(await first((_, res) => { res.write('a'); res.end('b'); }), [200, 'ab']);
});

test('types and styles keep their meaning once rewritten', async (t) => {
  const { scopeCss } = await import('../lib/import/styled.mjs');
  assert.equal(scopeCss('@keyframes go { to { top: 0 } } b { animation: go 1s }', 'j'), '@keyframes go-j { to { top: 0 } } b.j { animation: go-j 1s }');
  assert.equal(scopeCss('p::before { content: "\\""; } a[data-a="b c"]:not(.x, .y) { top: 0 }', 'j'), 'p.j::before { content: "\\""; } a[data-a="b c"].j:not(.x, .y) { top: 0 }');
  const state = await pagesApp(t, { 'pages/index.tsx': 'export default function P({ n }: any) { return <p>{n}</p>; }\nenum Role { Guest = 1 << 0, Member, Admin = 1 << 3, Top = Admin }\nabstract class Base { abstract go(): void; }\nclass Own extends Base { go() {} }\nexport async function getServerSideProps(ctx: any) { const { query } = ctx; return { props: { n: ((Role.Member)) as number, k: Object.keys(new Own()), q: query.q } }; }' });
  assert.deepEqual(state.blocks, []);
  const text = state.files.get('sp/components/data/pages/index.js');
  assert.match(text, /"Guest": 1, "Member": 2, "Admin": 8, "Top": 8 \}/);
  assert.match(text, /class Base \{\s*\}[\s\S]*n: \(\(Role\.Member\)\)/);
  assert.match(state.files.get('sp/app/page.tsx'), /"q": search\["q"\]/);
});

test('a file that a .cjs or shell script loads is kept', async (t) => {
  const state = await pagesApp(t, { 'pages/index.js': page, 'lib/fmt.js': 'export const fmt = (x) => x;', 'lib/run.cjs': 'const { fmt } = require("./fmt.js"); fmt(1);', 'pages/api/f.js': 'import { fmt } from "../../lib/fmt"; export default function h(req, res) { res.json(fmt(1)); }' });
  assert.deepEqual(state.blocks, []);
  assert.ok(!state.remove.includes('lib/fmt.js'));
});

test('a page with thousands of addresses stays a size the compiler can read', async (t) => {
  const root = await app(t, { 'data/pages.mjs': 'const load = (n) => ({ getStaticPaths: () => ({ paths: Array.from({ length: n }, (_, i) => `/p/${i}`) }), getStaticProps: ({ params }) => ({ props: { id: params.id } }) });\nexport default [["many", 2000], ["few", 2]].map(([name, n]) => ({ load: load(n), out: `sp/app/${name}/page.tsx`, route: "/p/[id]", component: "View", from: "./view", metadata: "" }));' });
  await writeFile(join(root, 'data/build.mjs'), await readFile(new URL('../lib/import/files/build.mjs', import.meta.url)));
  await exec(process.execPath, ['data/build.mjs'], { cwd: root });
  const many = await readFile(join(root, 'sp/app/many/page.tsx'), 'utf8');
  assert.equal(many.match(/if \(/g).length, 1);
  assert.match(many, /"1999": "\{\\"pageProps\\":\{\\"id\\":\\"1999\\"\}[\s\S]*const json = Object\.hasOwn\(pages, params\["id"\]\) \? pages\[params\["id"\]\] : undefined;/);
  assert.match(await readFile(join(root, 'sp/app/few/page.tsx'), 'utf8'), /if \(params\["id"\] === "1"\) return <View json=/);
});

test('getStaticProps with revalidate or fallback also runs on the site, and any other only before the build', async (t) => {
  const view = 'export default function P({ v }) { return <p>{v}</p>; }\n';
  const list = (rest) => `export const getStaticPaths = () => ({ paths: [{ params: { id: "a" } }, { params: { id: "b" } }], ${rest} });\n`;
  const directory = await app(t, {
    'lib/cms.js': 'const KEY = process.env.CMS_KEY; export const get = async (id) => ({ v: `${id}${KEY.length}` });',
    'pages/index.js': `import { get } from "../lib/cms"; ${view}export async function getStaticProps() { return { props: await get("home"), revalidate: 60 }; }`,
    'pages/fixed.js': `${view}export const getStaticProps = () => ({ props: { v: 1 } });`,
    'pages/off.js': `${view}export const getStaticProps = () => ({ props: { v: 1 }, revalidate: false });`,
    'pages/open/[id].js': `import { get } from "../../lib/cms"; ${view}${list('fallback: "blocking"')}export const getStaticProps = async ({ params }) => params.id === "b" ? { notFound: true, revalidate: 9 } : { props: await get(params.id) };`,
    'pages/shut/[id].js': `${view}${list('fallback: false')}export const getStaticProps = ({ params }) => ({ props: { v: params.id }, revalidate: 0.5 });`,
    'pages/json/[id].js': `import paths from "../../lib/paths.json"; ${view}export const getStaticPaths = () => paths;\nexport const getStaticProps = ({ params }) => ({ props: { v: params.id } });`,
    'lib/paths.json': '{"paths":[{"params":{"id":"__proto__"}}],"fallback":"blocking"}',
    'pages/plain/[id].js': `${view}${list('fallback: false')}export const getStaticProps = ({ params }) => ({ props: { v: params.id } });`,
  }, only);
  await rm(join(directory, 'app'), { recursive: true, force: true });
  const state = plan(directory);
  assert.deepEqual(state.blocks, []);
  assert.deepEqual([...state.live].sort(), ['pages/index.js', 'pages/json/[id].js', 'pages/open/[id].js', 'pages/shut/[id].js']);
  // The compiler checks the pages before their data is loaded.
  for (const [file, text] of state.files) if (file.startsWith('sp/app/')) assert.doesNotMatch(text, /\b(BUILT|UNTIL)\b/, file);
  // The loader and its variable stay in server code.
  for (const [file, text] of state.files) if (file.startsWith('src/')) assert.doesNotMatch(text, /CMS_KEY|getStaticProps|lib\/cms/, file);
  for (const [file, text] of state.files) { await mkdir(dirname(join(directory, file)), { recursive: true }); await writeFile(join(directory, file), text); }
  const before = Date.now();
  await exec(process.execPath, ['data/build.mjs'], { cwd: directory, env: { ...process.env, CMS_KEY: 'a-secret' } });
  const read = (route) => readFile(join(directory, 'sp/app', route, 'page.tsx'), 'utf8');
  const [home, open, shut] = await Promise.all(['', 'open/[id]', 'shut/[id]'].map(read));
  // The loader is an export of the module, which gets the params and nothing else.
  const until = Number(/^export const kept = \{\n {2}built: \d+,\n {2}until: \(\) => (\d+),\n {2}load: async \(\) => /m.exec(home)[1]) - 60;
  assert.ok(until >= Math.floor(before / 1000) && until <= Date.now() / 1000);
  assert.match(home, /^export default function Page\(\{ kept \}: \{ kept: string \| null \}\) \{$/m);
  // The build's answer is there in fixed props, which the build can render.
  assert.match(home, /return <HomePage json="?\{?"\{\\"pageProps\\":\{\\"v\\":\\"home8\\"\}/);
  assert.ok(Number(/"a": -1,\n {2}"b": (\d+),/.exec(open)[1]) >= Math.floor(before / 1000) + 9);
  // 0 is an address to load, and -1 one that is not found.
  assert.match(open, /until: \(\{ params \}: \{ params: \{ "id": string \} \}\) => Object\.hasOwn\(fresh, params\["id"\]\) \? fresh\[params\["id"\]\] \?\? 0 : 0,/);
  assert.match(shut, /\?\? 0 : -1,/);
  // The compiler refuses a plain `__proto__` key.
  assert.match(await read('json/[id]'), /\n {2}\["__proto__"\]: -1,/);
  for (const text of [home, open, shut]) assert.doesNotMatch(text, /a-secret|CMS_KEY/);
  for (const route of ['fixed', 'off', 'plain/[id]']) assert.doesNotMatch(await read(route), /kept|async/, route);
  // Another build with the same data still tells the site to drop its answers. A page that keeps none stays the same.
  const texts = () => Promise.all(['json/[id]', 'plain/[id]'].map(read));
  const [json, plain] = await texts();
  await exec(process.execPath, ['data/build.mjs'], { cwd: directory, env: { ...process.env, CMS_KEY: 'a-secret' } });
  const [again, same] = await texts();
  assert.notEqual(again, json);
  assert.equal(again.replace(/built: \d+/, ''), json.replace(/built: \d+/, ''));
  assert.equal(same, plain);
  assert.ok(state.notes.some(({ at, reason }) => at === 'pages/index.js' && /also runs in PHP on the site/.test(reason)));
});

test('the build and the site give a page the same params', async (t) => {
  const { pageData } = await import('../lib/import/files/next-data.js');
  const view = 'export default function P({ v }) { return <p>{v}</p>; }\n';
  const loader = 'export const getStaticProps = ({ params }) => ({ props: { v: Object.keys(params).join() }, revalidate: 5 });';
  const directory = await app(t, {
    'pages/two/[a]/[b].js': `${view}export const getStaticPaths = () => ({ paths: [{ params: { b: "y", a: "x" } }], fallback: false });\n${loader}`,
    'pages/docs/[[...path]].js': `${view}export const getStaticPaths = () => ({ paths: [{ params: { path: false } }], fallback: false });\n${loader}`,
  }, only);
  await rm(join(directory, 'app'), { recursive: true, force: true });
  for (const [file, text] of plan(directory).files) { await mkdir(dirname(join(directory, file)), { recursive: true }); await writeFile(join(directory, file), text); }
  await exec(process.execPath, ['data/build.mjs'], { cwd: directory });
  for (const [route, at, params] of [['/two/[a]/[b]', 'two/[a]/[b]', { a: 'x', b: 'y' }], ['/docs/[[...path]]', 'docs/[[...path]]', { path: [] }]]) {
    const built = JSON.parse(/return <\w+ json=\{("(?:\\.|[^"\\])*")\} \/>/.exec(await readFile(join(directory, 'sp/app', at, 'page.tsx'), 'utf8'))[1]);
    const { json } = await pageData(({ params: given }) => ({ props: { v: Object.keys(given).join() } }), { params }, route);
    // The same text, so the HTML the build rendered still fits after a refresh.
    assert.equal(json, built, route);
  }
});

test('a loader PHP can\'t run stays as at the build, and the report says why', async (t) => {
  const { importApp } = await import('../lib/import/index.mjs');
  const directory = await app(t, {
    'pages/index.js': 'import { readFileSync } from "node:fs"; export default function P({ v }) { return <p>{v}</p>; }\nexport const getStaticProps = () => ({ props: { v: readFileSync("package.json", "utf8").length }, revalidate: 5 });',
    'node_modules/cms-kit/package.json': '{"main":"index.js"}', 'node_modules/cms-kit/index.js': 'exports.get = () => 1;',
    'pages/kit.js': 'import { get } from "cms-kit"; export default function P({ v }) { return <p>{v}</p>; }\nexport const getStaticProps = () => ({ props: { v: get() }, revalidate: 5 });',
    'pages/kept.js': 'let count = 0; export default function P({ v }) { return <p>{v}</p>; }\nexport const getStaticProps = () => { count += 1; return { props: { v: count }, revalidate: 5 }; };',
  }, only);
  await rm(join(directory, 'app'), { recursive: true, force: true });
  // Stands in for the compiler: it refuses Node's file system and the package's own code, as the real one does.
  const bin = join(directory, 'compiler.mjs');
  await writeFile(bin, `#!${process.execPath}\nimport { existsSync, readFileSync, writeFileSync } from "node:fs"; if (process.env.SP_FRONTEND_LOADED) writeFileSync(process.env.SP_FRONTEND_LOADED, ""); const at = "sp/components/data/pages/index.js"; const file = process.argv[3] + "/" + at;\nconst kit = "sp/components/data/pages/kit.js"; const bad = [];\nif (existsSync(file) && /node:fs/.test(readFileSync(file, "utf8"))) bad.push({ severity: "error", message: "can't import node:fs", location: { file: at, line: 1 } });\nif (existsSync(process.argv[3] + "/" + kit)) bad.push({ severity: "error", message: "can't read this package", location: { file: "/else/where/node_modules/cms-kit/index.js", line: 1 } });\nconsole.log(JSON.stringify({ diagnostics: bad })); process.exit(bad.length ? 1 : 0);\n`, { mode: 0o755 });
  const before = process.env.SP_BIN;
  process.env.SP_BIN = bin;
  t.after(() => { if (before === undefined) delete process.env.SP_BIN; else process.env.SP_BIN = before; });
  let said = '';
  const write = process.stdout.write; process.stdout.write = (text) => { said += text; return true; };
  let code;
  try { code = await importApp([directory, '--allow-dirty', '--no-install', '--json'], '1.0.1'); } finally { process.stdout.write = write; }
  assert.equal(code, 0, said);
  const { notes } = JSON.parse(said);
  assert.match(notes.find(({ at }) => at === 'pages/index.js').reason, /stays as it was at the last build.*PHP can't run its getStaticProps: can't import node:fs/);
  assert.match(notes.find(({ at }) => at === 'pages/kit.js').reason, /PHP can't run its getStaticProps: can't read this package/);
  assert.match(notes.find(({ at }) => at === 'pages/kept.js').reason, /stays as it was at the last build/);
  assert.doesNotMatch(await readFile(join(directory, 'data/pages.mjs'), 'utf8'), /live:/);
});

test('force-dynamic takes precedence over a revalidation window in either order and on a parent layout', async (t) => {
  const page = 'export default function Page() { return <p>x</p>; }';
  const dynamic = 'export const dynamic = "force-dynamic";';
  const timed = 'export const revalidate = 300;';
  const state = plan(await app(t, {
    'app/page.tsx': `${dynamic} ${timed} ${page}`,
    'app/a/page.tsx': `${timed} ${dynamic} ${page}`,
    'app/b/layout.tsx': `${dynamic} export default function Section({ children }: { children: React.ReactNode }) { return <section>{children}</section>; }`,
    'app/b/page.tsx': `${timed} ${page}`,
  }));
  assert.deepEqual(state.blocks, []);
  for (const file of ['page.tsx', 'a/page.tsx', 'b/page.tsx']) assert.match(state.files.get(`sp/app/${file}`), /^export const revalidate = 0;$/m);
});

test('Next.js settles only the page and route parameters and rewrites only imported NextResponse names', async (t) => {
  const state = plan(await app(t, {
    'app/[id]/page.tsx': 'export default async function Page({ params: note, searchParams: query }) { const { id } = await note; const { view } = await query; return <p>{id} {view}</p>; }',
    'app/api/[id]/route.js': `import { NextResponse as Reply } from "next/server";
      export async function GET(req, { params: note }) {
        const { id } = await note;
        const other = { params: "untouched" };
        const value = await other.params;
        const render = (Reply) => Reply.json(value);
        const local = (req) => req.headers.get("x");
        return Reply.json({ id, value, render: render({ json: String }), local: local({ headers: { get: () => "inside" } }), header: req.headers.get("x") });
      }`,
  }));
  assert.deepEqual(state.blocks, []);
  const page = state.files.get('sp/app/[id]/page.tsx');
  assert.match(page, /const \{ id \} = note; const \{ view \} = query;/);
  assert.match(page, /"view": f.text\(\).optional\(\)/);
  const route = stripTypeScriptTypes(state.files.get('sp/app/api/[id]/route.ts'));
  const api = await import('data:text/javascript,' + encodeURIComponent(route));
  const result = await api.GET({ params: { id: 'five' }, headers: { x: 'outside' } });
  assert.deepEqual(await result.json(), { id: 'five', value: 'untouched', render: 'untouched', local: 'inside', header: 'outside' });
  await refuses(t, { 'app/api/auth/route.ts': 'export function GET(req) { return Response.json(req.cookies.getAll("session")); }' }, /getAll.*takes no filter/);
  await refuses(t, { 'app/api/auth/route.ts': 'export function GET(req) { return Response.json(req.cookies.get({ name: "session" })); }' }, /cookies.get.*fixed name/);
  await refuses(t, { 'app/api/auth/route.ts': 'export function GET(req) { const { searchParams: { q } } = req.nextUrl; return Response.json(q); }' }, /read query values/);
  await refuses(t, { 'app/api/auth/route.ts': 'export function GET(req: Request, ctx: unknown) { return Response.json(ctx); }' }, /read the route parameters from context.params/);
  await refuses(t, { 'app/api/auth/route.ts': 'export function GET(req: Request, { params, ...rest }) { return Response.json(rest); }' }, /destructure \{ params \}/);
  await refuses(t, { 'app/api/auth/route.ts': 'import { NextResponse as Reply } from "next/server"; export function GET() { return Reply.next(); }' }, /only works in a proxy/);
});

test('an App Router page\'s revalidate becomes its shared cache window', async (t) => {
  const page = 'export default function Page() { return <p>x</p>; }';
  const state = plan(await app(t, { 'app/page.tsx': page, 'app/a/layout.tsx': 'export const revalidate = 60; export default function L({ children }: { children: React.ReactNode }) { return <div>{children}</div>; }', 'app/a/page.tsx': page, 'app/a/b/page.tsx': `export const revalidate = 10; ${page}`, 'app/a/c/page.tsx': `export const revalidate = 600; ${page}`, 'app/d/page.tsx': `export const revalidate = false; ${page}` }));
  assert.deepEqual(state.blocks, []);
  const window = (file) => /^export const revalidate = (\d+);$/m.exec(state.files.get(`sp/app/${file}`))?.[1];
  const own = plan(await app(t, {
    'app/page.tsx': `export const revalidate = 9999999999; ${page}`,
    'app/u/page.tsx': 'export const revalidate = 30; export default async function P() { const res = await fetch("https://api.test/", { next: { revalidate } }); return <p>{await res.text()}</p>; }',
    'app/n/layout.tsx': 'export const revalidate = 60; export default function L({ children }: { children: React.ReactNode }) { return <div>{children}</div>; }',
    'app/n/both/page.tsx': 'export const revalidate = 90; export default function P() { return <p>{revalidate} {JSON.stringify({ revalidate })}</p>; }',
    'app/n/from/page.tsx': 'import { revalidate } from "../../../lib/times"; export default function P() { return <p>{revalidate}</p>; }',
    'lib/times.ts': 'export const revalidate = 7;',
    'app/n/word/page.tsx': 'export default function P() { return <p>revalidate</p>; }',
    'app/n/page.tsx': 'const revalidate = "a word"; export default function P() { return <p>{revalidate}</p>; }',
  }));
  assert.equal(/^export const revalidate = (\d+);$/m.exec(own.files.get('sp/app/page.tsx'))[1], '31536000');
  assert.match(own.files.get('sp/app/n/word/page.tsx'), /^export const revalidate = 60;$/m);
  for (const file of ['u', 'n']) assert.equal(own.files.get(`sp/app/${file}/page.tsx`).match(/const revalidate\b/g).length, 1, file);
  // The page still reads its own value, and the layout's shorter one is the window.
  const both = own.files.get('sp/app/n/both/page.tsx');
  assert.match(both, /^const ownRevalidate = 90;/m);
  assert.match(both, /\{ownRevalidate\} \{JSON\.stringify\(\{ revalidate: ownRevalidate \}\)\}/);
  assert.match(both, /^export const revalidate = 60;$/m);
  assert.match(own.files.get('sp/app/n/from/page.tsx'), /import \{ revalidate as ownRevalidate\s*\} from[\s\S]*\{ownRevalidate\}[\s\S]*^export const revalidate = 60;$/m);
  assert.deepEqual(['page.tsx', 'a/page.tsx', 'a/b/page.tsx', 'a/c/page.tsx', 'd/page.tsx', 'a/layout.tsx'].map(window), [undefined, '60', '10', '60', undefined, undefined]);
});

test('an import keeps only the names the page still uses', async (t) => {
  const state = await pagesApp(t, { 'lib/c.js': 'export const a = "x"; export const hidden = "y";', 'pages/index.js': 'import { a, hidden } from "../lib/c"; export async function getServerSideProps() { return { props: { n: hidden } }; }\nexport default function P() { return <p>{a}</p>; }' });
  assert.match(state.files.get('src/pages/index.jsx'), /import \{ a\s*\} from/);
  // The server's copy of the same file still has its own.
  assert.match(state.files.get('sp/components/data/pages/index.js'), /n: loadFile\d+\(\)\.hidden/);
  assert.match(reasons(await pagesApp(t, { 'lib/c.js': 'module.exports = { a: 1 };', 'pages/index.js': 'import { a } from "../lib/c"; export async function getServerSideProps() { return { props: { a } }; }\nexport default function P() { return <p>x</p>; }' })), /uses this CommonJS file/);
});

test('a page that names next/image\'s props type gets one of its own', async (t) => {
  const state = plan(await app(t, { 'app/page.tsx': 'import Image, { type ImageProps } from "next/image"; function Pic(props: Omit<ImageProps, "src">) { return <Image {...props} src="/a.png" />; } export default function Page() { return <Pic alt="a" />; }' }));
  assert.deepEqual(state.blocks, []);
  assert.match(state.files.get('sp/app/page.tsx'), /type ImageProps = \{ src: string/);
});

test('server values stay out of the page whatever shares their name or statement', async (t) => {
  for (const [head, use] of [
    ['const LABEL = "Hi", token = connect("sk_live");', 'LABEL'],
    ['const token = connect("sk_live"); class K { #token = 1; get() { return this.#token; } }', 'new K().get()'],
    ['const token = connect("sk_live"); enum Kind { token = "t" }', 'Kind.token'],
    ['const token = connect("sk_live"); const f = () => { token: for (;;) break token; return 1; };', 'f()'],
    ['const LABEL = "x"; const secrets: any = connect("sk_live"); const { token = LABEL } = secrets;', 'LABEL'],
  ]) {
    const state = await pagesApp(t, { 'lib/c.js': 'export const connect = (k) => ({ k });', 'pages/index.tsx': `import { connect } from "../lib/c";\n${head}\nexport async function getServerSideProps() { return { props: { n: String(token) } }; }\nexport default function P() { return <p>{${use}}</p>; }` });
    assert.deepEqual(state.blocks, [], head);
    const page = state.files.get('src/pages/index.tsx');
    assert.doesNotMatch(page, /sk_live|lib\/c/, head);
    assert.match(state.files.get('sp/components/data/pages/index.js'), /sk_live/, head);
    if (/LABEL/.test(use)) assert.match(page, /const LABEL = "/, head);
  }
});

test('an import can be undone, unless a file was edited since', async (t) => {
  const root = await app(t, { 'app/page.tsx': page, 'app/loading.tsx': 'export default function Loading() { return null; }', '.gitignore': 'loading.tsx\n' });
  const before = await snapshot(root);
  await apply(plan(root), root);
  assert.equal(await readFile(join(root, BACKUP, '.gitignore'), 'utf8'), '*\n');
  await writeFile(join(root, 'sp/app/page.tsx'), '// mine');
  await assert.rejects(undo(root), /These files changed after the import, or something new is in their place: sp\/app\/page\.tsx/);
  await rm(join(root, 'sp/app/page.tsx'));
  await undo(root);
  assert.deepEqual(await snapshot(root), before);
  // Ctrl+C during the import puts everything back too.
  const signals = new EventEmitter();
  const stopped = apply(plan(root), root, { signals });
  signals.emit('SIGINT', 'SIGINT');
  await assert.rejects(stopped, /stopped before it finished\. Your files were put back/);
  assert.deepEqual(await snapshot(root), before);
});

test('a component a wrapper holds isn\'t taken for load-time code, and a check beside it is', async (t) => {
  const app = (body) => ({ 'node_modules/obs/package.json': '{"name":"obs"}', 'node_modules/obs/index.js': 'module.exports = { observer: (x) => x };', 'lib/v.js': body, 'pages/index.js': 'import { V } from "../lib/v"; export default function P() { return <V />; }\nexport async function getServerSideProps() { return { props: {} }; }' });
  const held = 'import { observer } from "obs"; const need = () => { if (!process.env.L) throw new Error("no"); };';
  assert.deepEqual((await pagesApp(t, app(`${held} export const V = observer(function V() { need(); return <p>x</p>; });`))).blocks, []);
  assert.match(reasons(await pagesApp(t, app(`${held} export const V = observer((need(), function V() { return <p>x</p>; }));`))), /can stop the request/);
  assert.match(reasons(await pagesApp(t, app(`${held} const _ = [1].map(() => { need(); return 1; }); export const V = () => <p>{_}</p>;`))), /can stop the request/);
  // A loader may share a file with a component, without the packages only that component uses.
  const shared = await pagesApp(t, { 'lib/g.js': 'import Link from "next/link"; export const data = [1, 2]; export default function G() { return <Link href="/">x</Link>; }', 'pages/index.js': 'import { data } from "../lib/g"; export default function P() { return <p>x</p>; }\nexport async function getStaticProps() { return { props: { n: data.length } }; }' });
  assert.deepEqual(shared.blocks, []);
});

const startApp = async (t, files) => plan(await app(t, { 'src/routes/__root.tsx': root, ...files }, start));

test('a page keeps its loader to itself whichever file imports it, and server branches go', async (t) => {
  const team = 'import { connect } from "../lib/c"; const db = connect("sk_live"); export async function getServerSideProps() { return { props: { n: db.k } }; }\nexport const Card = () => <b>c</b>; export default function Team() { return <p>t</p>; }';
  const lib = { 'lib/c.js': 'export const connect = (k) => ({ k });' };
  const browser = (state) => [...state.files].filter(([file]) => file.startsWith('src/') || state.browser.has(file)).map(([, text]) => text).join('\n');
  for (const files of [
    { 'pages/about.js': 'export { default } from "./team";', 'pages/team.js': team },
    { 'pages/about.js': 'import { Card } from "./team"; export default function A() { return <Card />; }', 'pages/team.js': team },
    { 'pages/index.tsx': 'import { connect } from "../lib/c"; interface Db { a: 1 } const Db = connect("sk_live"); type Row = { db?: Db }; export async function getServerSideProps() { return { props: { n: Db.k } }; }\nexport default function P(_: Row) { return <p>x</p>; }' },
    { 'lib/sign.js': 'export const sign = (x) => x + "sk_live";', 'pages/index.js': 'import { sign } from "../lib/sign"; let t = "x"; if (typeof window === "undefined") t = sign("x"); const u = !process.browser ? sign("y") : "z"; const isServer = typeof window === "undefined"; if (isServer) { t = sign("q"); } export default function P() { return <p>{t}{u}</p>; }' },
  ]) {
    const state = await pagesApp(t, { ...lib, ...files });
    assert.deepEqual(state.blocks, [], Object.keys(files).join());
    assert.doesNotMatch(browser(state), /sk_live|lib\/sign/, Object.keys(files).join());
  }
  // The browser's own branch stays.
  const kept = await pagesApp(t, { 'pages/index.js': 'const w = typeof window !== "undefined" ? window.name : "none"; export default function P() { if (typeof window === "undefined") return null; return <p>{w}</p>; }' });
  assert.match(browser(kept), /window\.name[\s\S]*<p>\{w\}<\/p>/);
});

test('load-time code that could be a check is found in every kind of file', async (t) => {
  const lib = { 'lib/c.js': 'function assertOpen() { if (process.env.OPEN !== "1") throw new Error("closed"); return "t"; } export const title = assertOpen(); export const plain = "x";' };
  const loader = 'export default function P() { return <p>x</p>; }\nexport async function getServerSideProps() { return { props: {} }; }';
  const stops = /when the file loads|when _document loads/;
  await refuses(t, { ...lib, 'app/page.tsx': `import { plain } from "../lib/c"; export default function Page() { return <p>{plain}</p>; }` }, stops);
  await refuses(t, { ...lib, 'app/page.tsx': page, 'app/api/a/route.ts': 'import { plain } from "../../../lib/c"; export async function GET() { return Response.json(plain); }' }, stops);
  await refuses(t, { ...lib, 'app/page.tsx': page, 'app/layout.tsx': `import { plain } from "../lib/c";\n${layout.replace('{children}', '{plain}{children}')}` }, stops);
  assert.match(reasons(await pagesApp(t, { ...lib, 'pages/index.js': `import { title } from "../lib/c";\n${loader}` })), stops);
  assert.match(reasons(await startApp(t, { 'src/lib/c.ts': lib['lib/c.js'], 'src/routes/index.tsx': 'import { createFileRoute } from "@tanstack/react-router"; import { plain } from "../lib/c"; export const Route = createFileRoute("/")({ component: () => <p>{plain}</p> });' })), stops);
  // _app closes the door that the loader then finds closed. A page fills the list its loader reads.
  assert.match(reasons(await pagesApp(t, { 'lib/conf.js': 'let c = {}; export const configure = (x) => { c = x; }; export const closed = () => c.closed;', 'pages/_app.js': 'import { configure } from "../lib/conf"; configure({ closed: true }); export default function A({ Component, pageProps }) { return <Component {...pageProps} />; }', 'pages/index.js': 'import { closed } from "../lib/conf"; export default function P() { return <p>x</p>; }\nexport async function getServerSideProps() { return closed() ? { notFound: true } : { props: {} }; }' })), /_app\.js:1 this runs when the file loads/);
  const filled = await pagesApp(t, { 'lib/r.js': 'export const rules = []; export const hide = (id) => { rules.push(id); return id; };', 'pages/index.js': 'import { rules, hide } from "../lib/r"; const hidden = hide("private"); export default function P() { return <p>{hidden}</p>; }\nexport async function getServerSideProps() { return rules.length ? { notFound: true } : { props: {} }; }' });
  assert.deepEqual(filled.blocks, []);
  assert.match(filled.files.get('sp/components/data/pages/index.js'), /loadFile\d\(\);\n  state\.hidden = hide\("private"\);/);
  assert.match(reasons(await pagesApp(t, { 'pages/index.js': loader, 'pages/_document.js': 'import { Html, Head, Main, NextScript } from "next/document"; if (process.env.OPEN !== "1") throw new Error("x"); export default function D() { return <Html><Head /><body><Main /><NextScript /></body></Html>; }' })), stops);
});

test('a static method is not load-time code, and a static value is', async (t) => {
  const doc = (more) => pagesApp(t, { 'pages/index.js': 'export default function P() { return <p>x</p>; }', 'pages/_document.js': `import D, { Html, Head, Main, NextScript } from "next/document"; import { css } from "fela"; export default class X extends D { static async getInitialProps(ctx) { css(ctx); return D.getInitialProps(ctx); } ${more} render() { return <Html><Head /><body><Main /><NextScript /></body></Html>; } }` });
  assert.deepEqual((await doc('')).blocks, []);
  assert.match(reasons(await doc('static on = (() => { if (!process.env.OPEN) throw new Error("x"); })();')), /when _document loads|does more than collect styles/);
});

test('state kept between requests and parts of the request that are gone are refused', async (t) => {
  const view = { 'pages/index.js': 'export default function P() { return <p>x</p>; }' };
  const api = async (body) => reasons(await pagesApp(t, { ...view, 'pages/api/x.js': body }));
  assert.match(await api('const tries = new Map(); export default function h(req, res) { const n = (tries.get("a") ?? 0) + 1; tries.set("a", n); if (n > 2) return res.status(429).end(); res.json(n); }'), /keeps a value between requests/);
  assert.match(await api('let n = 0; export default function h(req, res) { n++; res.json(n); }'), /keeps a value between requests/);
  assert.equal(await api('const KEY = "abc"; export default function h(req, res) { res.json(KEY.charAt(1) + KEY.normalize()); }'), '');
  await refuses(t, { 'app/page.tsx': page, 'app/api/a/route.ts': 'const seen = new Set<string>(); export async function GET(request: Request) { seen.add("a"); return Response.json(seen.size); }' }, /keeps a value between requests/);
  assert.match(await api('const BLOCKED = ["1.2.3.4"]; export default function h(req, res) { if (BLOCKED.includes(req.socket?.remoteAddress)) return res.status(403).end(); res.json(1); }'), /no socket on its request/);
  assert.match(await api('export default function h({ user, method }, res) { if (!user) return res.status(401).end(); res.json(method); }'), /reads req\.user/);
  assert.match(reasons(await pagesApp(t, { 'pages/index.js': 'export default function P() { return <p>x</p>; }\nexport async function getServerSideProps({ resolvedUrl }) { return { props: { resolvedUrl } }; }' })), /doesn't get the address with its query/);
});

test('a TanStack route that leaves one parent stays inside the ones above it', async (t) => {
  const route = (id, component) => `import { createFileRoute, Outlet } from "@tanstack/react-router"; export const Route = createFileRoute("${id}")({ component: ${component} });`;
  const state = await startApp(t, { 'src/routes/_auth.tsx': route('/_auth', '() => <main><Outlet /></main>'), 'src/routes/_auth.admin.tsx': route('/_auth/admin', '() => <div><Outlet /></div>'), 'src/routes/_auth.admin.x.tsx': route('/_auth/admin/x', '() => <p>x</p>'), 'src/routes/_auth.admin_.users.tsx': route('/_auth/admin_/users', '() => <p>u</p>') });
  assert.deepEqual(state.blocks, []);
  assert.ok(state.files.has('sp/app/(auth)/(admin-alone)/admin/users/page.tsx'), [...state.files.keys()].filter((file) => file.startsWith('sp/app')).join());
});

test('undo keeps work done since the import, and clears what a build wrote', async (t) => {
  const files = { 'package-lock.json': '{"v":1}', '.gitignore': 'x\n', 'pages/old/a.js': 'export default function P() { return <p>x</p>; }\nexport async function getStaticProps() { return { props: {} }; }' };
  const fresh = async () => { const dir = await app(t, files, only); await rm(join(dir, 'app'), { recursive: true }); const before = await snapshot(dir); await apply(plan(dir), dir); await writeFile(join(dir, 'package-lock.json'), '{"v":2}'); await installed(dir); return { dir, before }; };
  for (const change of [
    async (dir) => { await mkdir(join(dir, 'pages/old'), { recursive: true }); await writeFile(join(dir, 'pages/old/a.js'), '// new work'); },
    async (dir) => writeFile(join(dir, '.gitignore'), `${await readFile(join(dir, '.gitignore'), 'utf8')}mine\n`),
    async (dir) => mkdir(join(dir, 'pages/old/a.js'), { recursive: true }),
  ]) {
    const { dir } = await fresh();
    await change(dir);
    const now = await snapshot(dir);
    await assert.rejects(undo(dir), /something new is in their place/);
    assert.deepEqual(await snapshot(dir), now, 'nothing changed');
  }
  const other = await app(t, { '.gitignore': '*\n' });
  const linked = await fresh();
  await symlink(other, join(linked.dir, KEPT), 'dir');
  const untouched = await snapshot(linked.dir);
  await assert.rejects(undo(linked.dir), /already exists/);
  assert.deepEqual(await snapshot(linked.dir), untouched);
  const { dir, before } = await fresh();
  // What `npm run dev` does: the data step rewrites its page, and the build fills its folders.
  await writeFile(join(dir, 'sp/app/old/a/page.tsx'), '// Written by data/build.mjs. Change this page\'s getStaticProps instead.\n');
  for (const folder of ['sp/dist/wp-content', 'public/spacepress-islands', 'sp/_generated']) { await mkdir(join(dir, folder), { recursive: true }); await writeFile(join(dir, folder, 'x'), 'x'); }
  await mkdir(join(dir, 'public/spacepress-assets'), { recursive: true });
  await writeFile(join(dir, 'public/spacepress-assets/mine.png'), 'mine');
  const now = await snapshot(dir);
  const { left, moved } = await undo(dir);
  assert.deepEqual(left, []);
  // Nobody can tell a build's files from someone's own, so none are deleted.
  assert.deepEqual(moved.sort(), ['public/spacepress-assets', 'public/spacepress-islands', 'sp/_generated', 'sp/app/old/a/page.tsx', 'sp/dist']);
  const after = await snapshot(dir);
  for (const file of ['public/spacepress-assets/mine.png', 'sp/app/old/a/page.tsx', 'sp/dist/wp-content/x']) assert.equal(after[`${KEPT}/${file}`], now[file]);
  // The next build may write the same files. Its undo keeps both generations.
  await apply(plan(dir), dir);
  await mkdir(join(dir, 'sp/dist/wp-content'), { recursive: true });
  await writeFile(join(dir, 'sp/dist/wp-content/x'), 'second');
  const { stdout } = await exec(process.execPath, [command, '--undo-import', dir]);
  const saved = /is in (\.spacepress-import-kept\/[^:]+): sp\/dist/.exec(stdout)?.[1];
  assert.ok(saved, stdout);
  assert.equal(await readFile(join(dir, saved, 'sp/dist/wp-content/x'), 'utf8'), 'second');
  assert.equal(await readFile(join(dir, KEPT, 'sp/dist/wp-content/x'), 'utf8'), 'x');
  await apply(plan(dir), dir);
  assert.deepEqual((await undo(dir)).moved, []);
  await rm(join(dir, KEPT), { recursive: true });
  assert.deepEqual(await snapshot(dir), before);
});

const loading = { 'app/page.tsx': page, 'app/loading.tsx': 'export default function Loading() { return null; }', 'package-lock.json': '{"v":1}', '.gitignore': 'x\n' };

test('of two imports at once one runs, and the other leaves its backup alone', async (t) => {
  const root = await app(t, loading);
  const before = await snapshot(root);
  const done = await Promise.allSettled([apply(plan(root), root), apply(plan(root), root)]);
  assert.deepEqual(done.map((item) => item.status).sort(), ['fulfilled', 'rejected']);
  // Which refusal it gets depends on whether the other one had made its backup folder yet.
  assert.match(String(done.find((item) => item.reason).reason), /(Another import is running here|already exists, from an earlier import).*Nothing was changed/);
  await undo(root);
  assert.deepEqual(await snapshot(root), before);
});

test('a project that shares its files with another through hard links leaves the other one alone', async (t) => {
  const first = await app(t, loading);
  const before = await snapshot(first);
  const root = await app(t, {});
  await rm(root, { recursive: true });
  for (const file of Object.keys(before)) { await mkdir(dirname(join(root, file)), { recursive: true }); await link(join(first, file), join(root, file)); }
  await apply(plan(root), root);
  assert.deepEqual(await snapshot(first), before);
  assert.equal((await lstat(join(root, 'package-lock.json'))).nlink, 1, 'the install writes into this file');
  await undo(root);
  assert.deepEqual(await snapshot(root), before);
  assert.deepEqual(await snapshot(first), before);
});

test('an import killed halfway can be undone, and work done since is kept', async (t) => {
  const root = await app(t, loading);
  const before = await snapshot(root);
  const lib = (name) => JSON.stringify(new URL(`../lib/import/${name}.mjs`, import.meta.url).href);
  // Killed right after the first of the old files is removed.
  const child = `import { apply } from ${lib('apply')}; import { plan } from ${lib('index')};
    const state = plan(process.argv[1]); const files = state.remove; let reads = 0;
    state.remove = { flatMap: files.flatMap.bind(files), *[Symbol.iterator]() { reads += 1; for (const file of files) { yield file; if (reads === 2) process.kill(process.pid, 'SIGKILL'); } } };
    await apply(state, process.argv[1]);`;
  await assert.rejects(exec(process.execPath, ['--input-type=module', '-e', child, root]), (error) => error.signal === 'SIGKILL');
  const made = await readFile(join(root, 'sp/app/page.tsx'), 'utf8');
  await writeFile(join(root, 'sp/app/page.tsx'), '// mine');
  await assert.rejects(undo(root), /changed after the import.*sp\/app\/page\.tsx/);
  assert.equal(await readFile(join(root, 'sp/app/page.tsx'), 'utf8'), '// mine');
  await writeFile(join(root, 'sp/app/page.tsx'), made);
  await undo(root);
  assert.deepEqual(await snapshot(root), before);
});

test('undo keeps an edited lockfile, and removes one the install added', async (t) => {
  const root = await app(t, loading);
  const before = await snapshot(root);
  await apply(plan(root), root);
  await writeFile(join(root, 'package-lock.json'), '{"mine":true}');
  assert.deepEqual((await undo(root)).moved, ['package-lock.json']);
  assert.equal(await readFile(join(root, KEPT, 'package-lock.json'), 'utf8'), '{"mine":true}');
  await assert.rejects(undo(root), /no import to undo/);
  await rm(join(root, KEPT), { recursive: true });
  assert.deepEqual(await snapshot(root), before);
  const { 'package-lock.json': _, ...files } = loading;
  const bare = await app(t, files);
  const was = await snapshot(bare);
  await apply(plan(bare), bare);
  await writeFile(join(bare, 'package-lock.json'), '{"v":2}');
  await installed(bare);
  assert.deepEqual((await undo(bare)).moved, []);
  assert.deepEqual(await snapshot(bare), was);
  // Killed between the install and the note of it, or edited after both.
  for (const after of [async () => {}, async () => { await installed(bare); await writeFile(join(bare, 'package-lock.json'), '{"v":3}'); }]) {
    await apply(plan(bare), bare);
    await writeFile(join(bare, 'package-lock.json'), '{"v":2}');
    await after();
    const text = await readFile(join(bare, 'package-lock.json'), 'utf8');
    const { stdout } = await exec(process.execPath, [command, '--undo-import', bare]);
    assert.match(stdout, /is in \.spacepress-import-kept: package-lock\.json/);
    assert.equal(await readFile(join(bare, KEPT, 'package-lock.json'), 'utf8'), text);
    await rm(join(bare, KEPT), { recursive: true });
    assert.deepEqual(await snapshot(bare), was);
  }
});

test('undo keeps files someone put into the backup folder', async (t) => {
  const root = await app(t, loading);
  const before = await snapshot(root);
  await apply(plan(root), root);
  for (const dir of ['app/notes', '.new']) await mkdir(join(root, BACKUP, dir), { recursive: true });
  for (const file of ['todo.txt', 'app/notes/a.md', '.next', '.new/a.md']) await writeFile(join(root, BACKUP, file), file);
  // An import that was killed leaves the file it names in import.json. Another one like it is theirs.
  const { scratch } = JSON.parse(await readFile(join(root, BACKUP, 'import.json'), 'utf8'));
  await writeFile(join(root, BACKUP, scratch), 'half');
  const like = `.new-${randomUUID()}`;
  await writeFile(join(root, BACKUP, like), 'mine');
  assert.deepEqual((await undo(root)).moved.sort(), [like, '.new/a.md', '.next', 'app/notes/a.md', 'todo.txt'].map((file) => `${BACKUP}/${file}`).sort());
  for (const file of ['todo.txt', 'app/notes/a.md', '.next', '.new/a.md']) assert.equal(await readFile(join(root, KEPT, BACKUP, file), 'utf8'), file);
  await rm(join(root, KEPT), { recursive: true });
  assert.deepEqual(await snapshot(root), before);
});

test('undo works with a folder called .next in the backup folder', async (t) => {
  const root = await app(t, loading);
  const before = await snapshot(root);
  await apply(plan(root), root);
  await mkdir(join(root, BACKUP, '.next/cache'), { recursive: true });
  await writeFile(join(root, BACKUP, '.next/cache/a'), 'a');
  assert.deepEqual((await undo(root)).moved, [`${BACKUP}/.next/cache/a`]);
  await rm(join(root, KEPT), { recursive: true });
  assert.deepEqual(await snapshot(root), before);
});

test('--undo-import takes no other option, so a dry run never undoes anything', async (t) => {
  const root = await app(t, loading);
  await apply(plan(root), root);
  const now = await snapshot(root);
  await assert.rejects(exec(process.execPath, [command, '--undo-import', '--dry-run', root]), (error) => /takes no other options.*Nothing was changed/.test(error.stderr));
  assert.deepEqual(await snapshot(root), now);
});

test('files Next.js passes over because of their extension don\'t become pages', async (t) => {
  const only = (list) => ({ 'next.config.mjs': `export default { pageExtensions: ${JSON.stringify(list)} };` });
  const paths = (state) => state.routes.map((route) => route.path).sort();
  for (const [files, file] of [
    [{ 'app/drafts/page.md': '# Draft\n' }, 'app/drafts/page.md'],
    [{ ...only(['tsx', 'ts']), 'app/drafts/page.jsx': page }, 'app/drafts/page.jsx'], [{ 'app/drafts/page.mjs': page }, 'app/drafts/page.mjs'],
    [{ ...only(['tsx', 'ts']), 'src/pages/drafts.jsx': page }, 'src/pages/drafts.jsx'],
  ]) {
    const state = plan(await app(t, { 'app/page.tsx': page, ...files }));
    assert.deepEqual(state.blocks, []);
    assert.deepEqual(paths(state), ['/']);
    assert.ok(![...state.files.keys()].some((name) => name.includes('drafts')) && !state.remove.includes(file));
    assert.ok(state.notes.some((note) => note.at === file && /pageExtensions leaves out/.test(note.reason)), file);
  }
  // Not route files at all, whatever their extension.
  for (const list of [undefined, ['tsx', 'md', 'mdx', 'mdoc']]) {
    const files = Object.fromEntries(['readme.mdoc', 'readme.md', 'drafts/icon1.txt', 'drafts/favicon.ico', 'drafts/robots.txt', 'drafts/pages.md', ...(list ? [] : ['drafts/icon1.md', 'drafts/layout.md', 'drafts/sitemap.md'])].map((name) => [`app/${name}`, '# Draft\n']));
    const state = plan(await app(t, { ...(list ? only(list) : {}), 'app/page.tsx': page, ...files }));
    assert.deepEqual(state.blocks, []);
    assert.deepEqual(paths(state), ['/']);
    for (const file of Object.keys(files)) assert.ok(!state.remove.includes(file), file);
  }
  await refuses(t, { ...only(['tsx', 'md']), 'app/page.tsx': page, 'app/a/icon1.md': '# A\n' }, /icon1\.md has no automatic/);
  await refuses(t, { 'app/page.tsx': page, 'pages/drafts.md': '# Draft\n' }, /pages\/drafts\.md Next\.js doesn't serve this file.*Move it out of pages\//);
  await refuses(t, { ...only(['tsx', 'mdoc']), 'app/page.tsx': page, 'app/a/page.mdoc': '# A\n' }, /page\.mdoc has no automatic/);
  assert.deepEqual(paths(plan(await app(t, { ...only(['tsx', 'md']), 'app/page.tsx': page, 'app/notes/page.md': '# Notes\n' }))), ['/', '/notes']);
});

test('files Next.js reads from app/ count without a page beside them, whatever their name', async (t) => {
  const pages = { 'pages/index.js': 'export default function P() { return <p>x</p>; }' };
  const rule = 'export default function robots() { return { rules: { userAgent: "*", disallow: "/private/" } }; }';
  const beside = async (files) => { const root = await app(t, files, only); await rm(join(root, 'app/layout.tsx')); return plan(root); };
  assert.match((await beside({ ...pages, 'app/robots.ts': rule })).files.get('sp/app/robots.txt/route.ts'), /disallow: "\/private\/"/);
  assert.match(reasons(await pagesApp(t, { ...pages, 'src/app/robots.ts': rule })), /in different places/);
  const state = await beside({ ...pages, 'app/sitemap.ts': 'export default function sitemap() { return []; }', 'app/manifest.json': '{}', 'app/favicon.ico': 'x', 'app/icon.png': 'x', 'app/constructor.ts': 'export {};', 'app/_private/robots.ts': rule });
  assert.deepEqual(state.blocks, []);
  assert.match(state.notes.map(({ at, reason }) => `${at} ${reason}`).join('\n'), /app\/icon\.png this image isn't picked up/);
  assert.ok(state.files.has('sp/app/sitemap.xml/route.ts'));
  assert.equal(state.copies.get('public/manifest.json'), 'app/manifest.json');
  assert.equal(state.copies.get('sp/app/favicon.ico'), 'app/favicon.ico');
  // Names every JavaScript object has are ordinary file and import names.
  assert.deepEqual(plan(await app(t, { 'app/page.tsx': page, 'app/constructor.ts': 'export {};', 'app/toString.ts': 'export {};' })).blocks, []);
});

test('robots.txt, sitemap.xml and the manifest answer at their own addresses, with every rule they had', async (t) => {
  const state = plan(await app(t, {
    'app/page.tsx': page, 'app/site.ts': 'export const site = { url: "https://a.test" };', 'public/llms.txt': '# A\n',
    'app/robots.ts': 'import type { MetadataRoute } from "next"; import { site } from "./site"; const robots = (): MetadataRoute.Robots => { if (process.env.CLOSED) return { rules: { userAgent: "*", disallow: "/" } }; return { rules: [{ userAgent: "GPTBot", disallow: ["/a", "/b"] }], host: site.url }; }; export default robots;',
    'app/sitemap.ts': 'import type { MetadataRoute as M } from "next"; export default async function sitemap(): Promise<M.Sitemap> { return [{ url: "https://a.test" }]; }',
    'app/news/sitemap.xml': '<urlset/>', 'app/manifest.ts': 'export default function () { return { name: "A" }; }',
  }));
  assert.deepEqual(state.blocks, []);
  const robots = state.files.get('sp/app/robots.txt/route.ts');
  assert.match(robots, /if \(process\.env\.CLOSED\) return \{ rules: \{ userAgent: "\*", disallow: "\/" \} \}; return \{ rules: \[\{ userAgent: "GPTBot", disallow: \["\/a", "\/b"\] \}\], host: site\.url \};/);
  assert.match(robots, /export const access = "anyone";[\s\S]*new Response\(robotsText\(await robots\(\)\), \{ headers: \{ "content-type": "text\/plain"/);
  assert.match(state.files.get('sp/app/sitemap.xml/route.ts'), /Promise<SitemapFile>[\s\S]*sitemapText\(await sitemap\(\)\)[\s\S]*"application\/xml"/);
  assert.match(state.files.get('sp/app/manifest.webmanifest/route.ts'), /JSON\.stringify\(await content\(\)\)[\s\S]*"application\/manifest\+json"/);
  assert.match(state.files.get('sp/app/layout.tsx'), /manifest: "\/manifest\.webmanifest"/);
  assert.equal(state.copies.get('public/news/sitemap.xml'), 'app/news/sitemap.xml');
  assert.match(written(state), /wordpressUrls: false/);
  for (const file of ['app/robots.txt', 'public/robots.txt']) {
    const plain = plan(await app(t, { 'app/page.tsx': page, [file]: 'User-agent: *\nDisallow: /\n' }));
    assert.deepEqual(plain.blocks, [], file);
    // One in public/ stays where it is.
    assert.equal(plain.copies.get('public/robots.txt'), file.startsWith('app/') ? file : undefined);
    assert.ok(!plain.remove.includes('public/robots.txt'));
  }
});

test('a robots.txt that can\'t be carried over stops the import, since it may keep crawlers out', async (t) => {
  for (const [file, text, expected] of [
    ['app/robots.ts', 'export default function robots() { return { rules: process.env.VERCEL_ENV === "production" ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" } }; }', /only your current host or Next\.js sets VERCEL_ENV/],
    ['app/robots.ts', 'import { rules } from "./rules"; export default rules;', /write this function in robots\.ts itself|as a plain function/],
    ['app/robots.ts', 'const robots = { rules: { userAgent: "*", disallow: "/" } }; export default robots;', /as a plain function/],
    ['app/robots.ts', 'import { draftMode } from "next/headers"; export default async function robots() { return (await draftMode()).isEnabled ? { rules: { disallow: "/" } } : { rules: {} }; }', /draftMode from next\/headers/],
    ['app/shop/sitemap.ts', 'export async function generateSitemaps() { return [{ id: 0 }]; } export default async function sitemap({ id }: any) { return []; }', /makes several sitemaps/],
    ['app/[team]/sitemap.xml', '<urlset/>', /at every address its folder stands for/],
  ]) await refuses(t, { 'app/page.tsx': page, 'app/rules.ts': 'export const rules = () => ({ rules: { disallow: "/" } });', [file]: text }, expected);
});

test('startup and entry files are only left out when they do nothing else', async (t) => {
  const register = (body, more = '') => ({ 'app/page.tsx': page, 'instrumentation.ts': `import { registerOTel } from "@vercel/otel"; ${more}export function register() { ${body} }` });
  for (const files of [
    { 'app/page.tsx': page, 'instrumentation.ts': 'export function register() { if (process.env.MAINTENANCE === "1") throw new Error("Offline"); }' },
    register('registerOTel("a"); if (process.env.MAINTENANCE === "1") throw new Error("Offline");'), register('registerOTel("a"); process.exit(1);'), register('registerOTel({ name: check() });'), register('const stop = process.exit; stop(1);'), register('registerOTel.constructor("process.exit(1)")();'), register('registerOTel("a"); globalThis.x = 1;'), register('registerOTel("a", () => check());'),
    register('new Function("process.exit(1)")();'), register('const { exit } = process; exit(1);'),
    register('registerOTel("a");', 'export const onRequestError = () => {}; '), register('registerOTel("a");', 'check(); '),
  ]) await refuses(t, files, /instrumentation\.ts this startup code has no SpacePress equivalent/);
  for (const body of ['const name = process.env.NAME ?? "a"; registerOTel({ name });', 'const sdk = new NodeSDK({ url: `${process.env.URL}/v1`, parts: [new Part()] }); sdk.start();']) {
    const plain = plan(await app(t, register(body, 'import { NodeSDK, Part } from "@opentelemetry/sdk-node"; ')));
    assert.deepEqual(plain.blocks, []);
    assert.ok(plain.remove.includes('instrumentation.ts'));
  }
  await refuses(t, { 'app/page.tsx': page, 'src/instrumentation-client.ts': 'location.replace("/new");' }, /runs in the browser before every page/);
  const app2 = (files) => ({ 'src/routeTree.gen.ts': 'export const routeTree = {};', 'src/routes/__root.tsx': root, 'src/routes/index.tsx': 'import { createFileRoute } from "@tanstack/react-router"; export const Route = createFileRoute("/")({ component: () => <p>x</p> });', ...files });
  const router = (before, inside) => ({ 'src/router.tsx': `import { createRouter } from "@tanstack/react-router"; import { routeTree } from "./routeTree.gen"; ${before} export function getRouter() { ${inside} const router = createRouter({ routeTree }); return router; }` });
  await refuses(t, app2(router('if (process.env.MAINTENANCE === "1") throw new Error("Offline");', '')), /does more than create the router/, start);
  await refuses(t, app2(router('', 'if (Date.now() > 5) throw new Error("over");')), /does more than create the router/, start);
  const spaced = 'import { createRouter } from "@tanstack/react-router"; import { routeTree } from "./routeTree.gen"; ';
  for (const text of [
    'export function getRouter() { if (process.env.MAINTENANCE === "1") throw new Error("Offline"); return createRouter ({ routeTree }); }', 'export const getRouter = () => { const router = createRouter({ routeTree }); router.subscribe("onLoad", () => track()); return router; };',
    'import "./check"; export const getRouter = () => createRouter({ routeTree });', 'import { x } from "./check"; export const getRouter = () => createRouter({ routeTree, defaultErrorComponent: x });', 'export const getRouter = () => createRouter({ routeTree: check(routeTree) });',
  ]) await refuses(t, app2({ 'src/check.ts': 'if (process.env.MAINTENANCE) throw new Error("Offline"); export const x = 1;', 'src/router.tsx': spaced + text }), /does more than create the router/, start);
  const usual = 'import { Oops } from "./oops"; export function getRouter() { const router = createRouter({ routeTree, defaultPreload: "intent", defaultErrorComponent: Oops, defaultNotFoundComponent: () => <p>no</p> }); return router; } declare module "@tanstack/react-router" { interface Register { router: ReturnType<typeof getRouter> } }';
  assert.deepEqual(plan(await app(t, app2({ 'src/oops.tsx': 'export function Oops() { return <p>x</p>; }', 'src/router.tsx': spaced + usual }), start)).blocks, []);
  const client = (more) => ({ 'src/client.tsx': `import { StartClient } from "@tanstack/react-start/client"; import { hydrateRoot } from "react-dom/client"; ${more} hydrateRoot(document, <StartClient />);` });
  await refuses(t, app2(client('if (location.hostname === "old.test") location.href = "https://new.test";')), /client\.tsx this file runs extra code/, start);
  for (const more of ['location.replace("/new");', 'window.x = 1;', 'const go = location.replace; go("/new");', 'document.open();']) await refuses(t, app2(client(more)), /client\.tsx this file runs extra code/, start);
  for (const more of ['', 'const root = document.getElementById("root");']) assert.deepEqual(plan(await app(t, app2({ ...router('', ''), ...client(more) }), start)).blocks, []);
  const wrapped = 'import { StrictMode, startTransition } from "react"; import { StartClient } from "@tanstack/react-start/client"; import { hydrateRoot } from "react-dom/client"; startTransition(() => { hydrateRoot(document, <StrictMode><StartClient /></StrictMode>); });';
  const ssr = 'import { createStartHandler, defaultStreamHandler } from "@tanstack/react-start/server"; import { getRouter } from "./router"; export default createStartHandler({ createRouter: getRouter })(defaultStreamHandler);';
  assert.deepEqual(plan(await app(t, app2({ ...router('', ''), 'src/client.tsx': wrapped, 'src/ssr.tsx': ssr }), start)).blocks, []);
});

test('an entry file is left out only when it does what the template\'s does', async (t) => {
  const app2 = (files) => ({ 'src/routes/__root.tsx': root, 'src/routes/index.tsx': 'import { createFileRoute } from "@tanstack/react-router"; export const Route = createFileRoute("/")({ component: () => <p>x</p> });', ...files });
  const tree = { 'src/routeTree.gen.ts': 'export const routeTree = {} as any;', 'src/router.tsx': 'import { createRouter } from "@tanstack/react-router"; import { routeTree } from "./routeTree.gen"; export const getRouter = () => createRouter({ routeTree });' };
  const guard = 'import handler from "@tanstack/react-start/server-entry"; import { withAuth } from "./server/router"; import { createServerEntry } from "@tanstack/react-start/server-entry"; export default createServerEntry({ fetch: withAuth(handler.fetch) });';
  for (const [text, more] of [
    [guard, { 'src/server/router.ts': 'export const withAuth = (next) => next;' }],
    [guard.replace('./server/router', './router'), { 'src/router.tsx': `${tree['src/router.tsx']} export const withAuth = (next) => next;` }],
    ['import { routeTree } from "./server/routeTree.gen"; import handler from "@tanstack/react-start/server-entry"; export default handler;', { 'src/server/routeTree.gen.ts': 'export const routeTree = 1;' }],
    ['import handler from "@tanstack/react-start/server-entry"; enum Mode { X = process.exit(1) } export default handler;'],
    ['import handler from "@tanstack/react-start/server-entry"; namespace Mode { process.exit(1); } export default handler;'],
    ['import handler from "@tanstack/react-start/server-entry"; import x = require("./x"); export default handler;'],
  ]) await refuses(t, app2({ ...tree, ...more, 'src/server.ts': text }), /server\.ts this file handles every request/, start);
  for (const text of ['import handler, { createServerEntry } from "@tanstack/react-start/server-entry"; type Mode = 1; declare namespace X { const y: 1; } export default createServerEntry({ fetch: handler.fetch });', 'import { createStartHandler, defaultStreamHandler } from "@tanstack/react-start/server"; import { getRouter } from "./router"; export default createStartHandler({ createRouter: getRouter })(defaultStreamHandler);']) assert.deepEqual(plan(await app(t, app2({ ...tree, 'src/server.ts': text }), start)).blocks, []);
  // Only the tree made from the routes folder has the pages this import reads.
  await refuses(t, app2({ 'src/other/routeTree.gen.ts': 'export const routeTree = 1;', 'src/router.tsx': 'import { createRouter } from "@tanstack/react-router"; import { routeTree } from "./other/routeTree.gen"; export const getRouter = () => createRouter({ routeTree });' }), /does more than create the router/, start);
  const open = 'import { StrictMode, startTransition } from "react"; import { hydrateRoot, createRoot } from "react-dom/client"; import { StartClient } from "@tanstack/react-start/client"; import { getRouter } from "./router"; ';
  for (const more of [
    'import { createBrowserHistory } from "@tanstack/react-router"; document.location.pathname === "/old" && createBrowserHistory().replace("/new"); hydrateRoot(document, <StartClient />);',
    'hydrateRoot(document, <StartClient />, { onRecoverableError: () => { location.href = "/x"; } });', 'hydrateRoot(document.body, <StartClient />);', 'hydrateRoot(document, <StartClient onLoad={document.open} />);',
    'const root = hydrateRoot(document, <StartClient />); root.unmount();', 'hydrateRoot(document, <main><StartClient /></main>);', 'enum Go { X = location.replace("/x") } hydrateRoot(document, <StartClient />);',
  ]) await refuses(t, app2({ ...tree, 'src/client.tsx': open + more }), /client\.tsx this file runs extra code/, start);
  for (const more of ['const router = getRouter(); hydrateRoot(document, <StartClient router={router} />);', 'const root = createRoot(document.getElementById("root")!); startTransition(() => root.render(<StrictMode><StartClient /></StrictMode>));']) assert.deepEqual(plan(await app(t, app2({ ...tree, 'src/client.tsx': open + more }), start)).blocks, []);
});

test('an app whose route tree was never written is told how to write it', async (t) => {
  const files = { 'src/routes/__root.tsx': root, 'src/router.tsx': 'import { createRouter } from "@tanstack/react-router"; import { routeTree } from "./routeTree.gen"; export const getRouter = () => createRouter({ routeTree });' };
  for (const [scripts, command] of [[{ 'generate-routes': 'tsr generate' }, 'generate-routes'], [{ dev: 'vite dev' }, 'dev']]) {
    const dir = await app(t, { ...files, 'package.json': JSON.stringify({ name: 'demo', dependencies: start, scripts }) }, start);
    const said = () => { const text = reasons(plan(dir)); if (text) throw new Error(text); };
    assert.throws(said, new RegExp(`Run \`npm run ${command}\` once, then import again`));
  }
});

test('TanStack\'s own blank template imports', async (t) => {
  const state = plan(await app(t, {
    'tsr.config.json': '{ "target": "react" }',
    'vite.config.ts': 'import { defineConfig } from "vite"; import { tanstackStart } from "@tanstack/react-start/plugin/vite"; import viteReact from "@vitejs/plugin-react"; const config = defineConfig({ resolve: { tsconfigPaths: true }, plugins: [tanstackStart(), viteReact()] }); export default config;',
    'src/router.tsx': 'import { createRouter as createTanStackRouter } from "@tanstack/react-router"; import { routeTree } from "./routeTree.gen"; export function getRouter() { const router = createTanStackRouter({ routeTree, scrollRestoration: true, defaultPreload: "intent", defaultPreloadStaleTime: 0 }); return router; } declare module "@tanstack/react-router" { interface Register { router: ReturnType<typeof getRouter> } }',
    'src/routeTree.gen.ts': 'export const routeTree = {} as any;', 'src/styles.css': 'body { margin: 0 }',
    'src/routes/index.tsx': 'import { createFileRoute } from "@tanstack/react-router"; export const Route = createFileRoute("/")({ component: Home }); function Home() { return <main><h1>Welcome to TanStack Start</h1></main>; }',
    'src/routes/__root.tsx': 'import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router"; import appCss from "../styles.css?url"; export const Route = createRootRoute({ head: () => ({ meta: [{ charSet: "utf-8" }, { title: "TanStack Start Starter" }], links: [{ rel: "stylesheet", href: appCss }] }), shellComponent: RootDocument }); function RootDocument({ children }: { children: React.ReactNode }) { return <html lang="en"><head><HeadContent /></head><body>{children}<Scripts /></body></html>; }',
  }, start));
  assert.deepEqual(state.blocks, []);
  assert.match(state.files.get('sp/app/layout.tsx'), /import (type )?\{[^}]*\bReactNode\b[^}]*\} from "spacepress\/app"[\s\S]*\{ children: ReactNode \}/);
});

test('query names WordPress has its own use for are the app\'s', async (t) => {
  const reads = (name) => `export default async function Page({ searchParams }: { searchParams: Promise<{ ${name}?: string }> }) { return <p>{(await searchParams).${name}}</p>; }`;
  const state = plan(await app(t, { 'app/page.tsx': reads('tag'), 'app/list/page.tsx': reads('feed') }));
  assert.deepEqual(state.blocks, []);
  assert.match(written(state), /wordpressUrls: false/);
});

test('pages, layouts and metadata get params as Next.js gives them, and handlers the text itself', async (t) => {
  const state = plan(await app(t, {
    'app/page.tsx': page, 'app/old/page.tsx': 'import { permanentRedirect, redirect } from "next/navigation"; export default function Old({ gone }: { gone?: boolean }) { if (gone) permanentRedirect("/"); redirect("/new"); }',
    'app/plots/[plot]/page.tsx': 'type Props = { params: Promise<{ plot: string }> }; export async function generateMetadata({ params }: Props) { return { title: (await params).plot }; }\nexport default async function Page({ params }: Props) { return <p>{decodeURIComponent((await params).plot)}</p>; }',
    'app/docs/[[...rest]]/page.tsx': 'export default async function Docs({ params }: { params: Promise<{ rest?: string[] }> }) { return <p>{(await params).rest?.join("/")}</p>; }',
    'app/plots/[plot]/layout.tsx': 'const RouteLayout = 1; export default async function Plot({ children, params }: { children: React.ReactNode; params: Promise<{ plot: string }> }) { return <div title={(await params).plot}>{children}{RouteLayout}</div>; }',
    'app/plain/[id]/page.tsx': 'export default function Plain() { return <p>x</p>; }',
    'app/api/[id]/route.ts': 'export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) { return Response.json({ id: (await params).id }); }',
  }));
  assert.deepEqual(state.blocks, []);
  const plot = state.files.get('sp/app/plots/[plot]/page.tsx');
  assert.match(plot, /async function Page\(\{ params \}: \{ params: \{ plot: string \} \}\)/);
  assert.match(plot, /export default function RoutePage\(\{ params \}: \{ params: \{ plot: string \} \}\) \{\n {2}return <Page params=\{\{ plot: encodeURIComponent\(params\.plot\) \}\} \/>;/);
  // A page that never returns still works as a tag.
  const gone = plan(await app(t, { 'app/[id]/page.tsx': 'import { redirect } from "next/navigation"; export default async function Page({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; const to = () => { return `/to/${id}`; }; redirect(to()); }' }));
  assert.match(gone.files.get('sp/app/[id]/page.tsx'), /redirect\(to\(\), 307\); return null;\n\}/);
  assert.match(plot, /generateMetadata\(\{ params \}\)/);
  assert.match(state.files.get('sp/app/docs/[[...rest]]/page.tsx'), /rest: params\.rest\.length \? params\.rest\.map\(\(part\) => encodeURIComponent\(part\)\) : undefined/);
  assert.match(state.files.get('sp/app/plots/[plot]/layout.tsx'), /export default function RouteLayout_\([\s\S]*<Plot params=\{\{ plot: encodeURIComponent\(params\.plot\) \}\}>\{children\}<\/Plot>/);
  assert.doesNotMatch(state.files.get('sp/app/plain/[id]/page.tsx'), /encodeURIComponent/);
  assert.match(state.files.get('sp/app/api/[id]/route.ts'), /id: \(request\.params\)\.id/);
  assert.match(state.files.get('sp/app/old/page.tsx'), /redirect\("\/", 308\); redirect\("\/new", 307\);/);
});

test('a branch only a server takes stays out of the browser, however it asks', async (t) => {
  const W = 'typeof window === "undefined"';
  const lib = { 'lib/env.js': `export const isServer = ${W}; export const onServer = () => ${W}; export const env = { server: ${W} }; export default isServer;`, 'lib/key.js': 'export const KEY = "sk_live"; console.log(KEY);' };
  const kept = async (test, top = '') => { const state = await pagesApp(t, { ...lib, 'pages/index.js': `import { KEY } from "../lib/key"; ${top}\nexport default function P() { if (${test}) { console.log(KEY); } return <p>x</p>; }` }); assert.deepEqual(state.blocks, []); return [...state.files].some(([file, text]) => file.startsWith('src/') && /sk_live|lib\/key/.test(text)); };
  assert.equal(await kept('1'), true);
  for (const [test, top] of [
    [W], ['!process.browser'], ['typeof window > "u"'], ['typeof globalThis.window === "undefined"'], ['!("window" in globalThis)'],
    ['isServer', 'import { isServer } from "../lib/env";'], ['onServer()', 'import { onServer } from "../lib/env";'], ['env.server', 'import { env } from "../lib/env";'], ['srv', 'import srv from "../lib/env";'], ['all.onServer()', 'import * as all from "../lib/env";'],
    ['s', `let s = ${W};`], ['s()', `function s() { return ${W}; }`], ['c === false', 'const c = typeof window !== "undefined";'], ['Boolean(s)', `const s = ${W} ? true : false;`], ['s && KEY', `const s = ${W}; const make = ({ s }) => s; make({});`],
  ]) assert.equal(await kept(test, top), false, test);
  // Something can change the answer, or it depends on more than where it runs.
  for (const [test, top] of [['s', `let s = ${W}; export function set() { s = true; }`], ['o.server', `const o = { server: ${W} }; export function set() { o.server = true; }`], [`${W} || Math.random() > 0.5`]]) assert.equal(await kept(test, top), true, test);
  // PHP would take the server's side, so a component that asks stays React.
  const app_ = plan(await app(t, { 'app/page.tsx': 'import { Hi } from "./hi"; export default async function Page({ params }: any) { const { n } = await params; return <Hi n={n} />; }', 'app/hi.tsx': `"use client"; import { useState } from "react"; export function Hi({ n }: { n: string }) { const [a] = useState(n); return <p>{${W} ? "sk_live" : a}</p>; }` }));
  assert.equal(app_.native.size, 0);
});

test('checks for production, and for a host\'s own variables, keep running or are refused', async (t) => {
  const state = await pagesApp(t, {
    'pages/index.js': 'export default function P() { return <p>x</p>; }\nexport async function getServerSideProps() { return process.env["NODE_ENV"] === "production" ? { notFound: true } : { props: {} }; }',
    'pages/api/a.js': 'const off = process.env.NODE_ENV === "production"; export default function h(req, res) { if (off) return res.status(404).end(); res.json(1); }',
    'app/page2/page.tsx': page.replace('return', 'if (process.env.NODE_ENV === "production") return <p>off</p>; return'), 'app/layout.tsx': layout,
    'app/api/b/route.ts': 'const mode = process.env.NODE_ENV; export async function GET() { return Response.json(mode); }',
  });
  assert.deepEqual(state.blocks, []);
  for (const [file, text] of state.files) if (file.startsWith('sp/')) assert.doesNotMatch(text, /NODE_ENV/, file);
  assert.match(state.files.get('sp/components/data/pages/api/a.js'), /"production" === "production"/);
  for (const name of ['VERCEL_ENV', 'NEXT_RUNTIME']) assert.match(reasons(await pagesApp(t, { 'pages/index.js': 'export default function P() { return <p>x</p>; }', 'pages/api/a.js': `export default function h(req, res) { if (process.env.${name} === "production") return res.status(404).end(); res.json(1); }` })), new RegExp(`sets ${name}`));
});

test('an address and the rest of a path reach a handler as the framework gave them', async (t) => {
  const { answer } = await import('../lib/import/files/next-api.js');
  const ask = async (url, params, rest, query = []) => JSON.parse(JSON.parse(await answer((req, res) => res.json([req.url, req.query]), { query: { entries: () => query, getAll: (name) => query.filter(([key]) => key === name).map(([, value]) => value) }, params, headers: {}, body: '', method: 'GET', url }, rest)).body);
  assert.deepEqual(await ask('https://a.test/api/f/admin/x?b=1', { p: 'admin/x' }, ['p'], [['b', '1']]), ['/api/f/admin/x?b=1', { b: '1', p: ['admin', 'x'] }]);
  assert.deepEqual(await ask('https://a.test/api/f?p=z', { p: '' }, ['p'], [['p', 'z']]), ['/api/f?p=z', { p: 'z' }]);
  assert.deepEqual(await ask('https://a.test/api/f/a', { p: 'a' }, []), ['/api/f/a', { p: 'a' }]);
  const pages = await pagesApp(t, { 'pages/index.js': 'export default function P() { return <p>x</p>; }', 'pages/api/[a]/[...p].js': 'export default function h(req, res) { res.json(req.query.p); }' });
  assert.match(pages.files.get('sp/app/api/[a]/[...p]/route.ts'), /answer\(run, request, \["p"\]\)/);
  const next = plan(await app(t, { 'app/page.tsx': page, 'app/api/[a]/[...p]/route.ts': 'export async function GET(request: Request, { params }: { params: Promise<{ a: string; p: string[] }> }) { const { p } = await params; return Response.json(p[0]); }' }));
  assert.match(next.files.get('sp/app/api/[a]/[...p]/route.ts'), /"p": request\.params\["p"\]\.split\("\/"\)/);
  const start_ = await startApp(t, { 'src/routes/f.$.tsx': 'import { createFileRoute, notFound } from "@tanstack/react-router"; export const Route = createFileRoute("/f/$")({ loader: ({ params }) => { if (params._splat === "a/b") throw notFound(); }, component: () => <p>x</p> });' });
  assert.deepEqual(start_.blocks, []);
  assert.match(start_.files.get('sp/app/f/[..._splat]/page.tsx'), /const params = \{ _splat: route\._splat\.join\("\/"\) \}/);
});

test('only the addresses a page listed are answered, or it is refused', async (t) => {
  const listed = (line) => ({ 'app/page.tsx': page, 'app/p/[slug]/page.tsx': `${line} export function generateStaticParams() { return [{ slug: "a" }]; } export default async function P({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; return <p>{slug}</p>; }` });
  for (const line of ['export const dynamicParams = false;', 'export const dynamicParams = false as const;', 'const no = false; export const dynamicParams = no;']) await refuses(t, listed(line), /answers only the addresses it lists/);
  await refuses(t, { ...listed(''), 'next.config.mjs': 'export default { output: "export" };' }, /answers only the addresses it lists/);
  assert.deepEqual(plan(await app(t, listed('export const dynamicParams = true;'))).blocks, []);
});

test('a package\'s server component doesn\'t send visitors what it was given', async (t) => {
  const card = (own = '') => ({ 'node_modules/card/package.json': '{"name":"card","version":"1.0.0","main":"i.js","peerDependencies":{"react":"*"}}', 'node_modules/card/i.js': `${own}exports.Card = (p) => p.user.name;` });
  const show = (props) => ({ 'app/page.tsx': `import { Card } from "card"; const user = { name: "Ada", hash: "h" }; export default function P() { return <Card ${props} />; }` });
  // PHP draws it. Only when PHP can't, it would have to become an island.
  const page = async (files, react = new Set()) => plan(await app(t, files), { react });
  const drawn = await page({ ...card(), ...show('user={user}') });
  assert.deepEqual(drawn.blocks, []);
  assert.equal(drawn.islands.size, 0);
  assert.match(drawn.files.get('sp/app/page.tsx'), /import \{ Card \} from "card";[^]*<Card user=\{user\} \/>/);
  assert.match(reasons(await page({ ...card(), ...show('user={user}') }, new Set(['card']))), /ran on the server, and an island would send all of its user/);
  assert.match(reasons(await page({ ...card(), ...show('{...user}') }, new Set(['card']))), /ran on the server/);
  assert.deepEqual((await page({ ...card(), ...show('user={{ name: "Ada" }} on') }, new Set(['card']))).blocks, []);
  // One that gets elements may decide who sees them, however it gets them.
  for (const use of ['<Card><p>salary</p></Card>', '<Card children={<p>salary</p>} />', '<Card show={<p>salary</p>} />', '<Card {...{ show: <p>salary</p> }} />', '<Tag><p>salary</p></Tag>']) {
    const state = await page({ ...card(), 'app/page.tsx': `import { Card } from "card"; const Tag = Card; export default function P() { return ${use}; }` });
    assert.notDeepEqual(state.blocks, [], use);
  }
  // One marked for the browser beside one that isn't.
  const both = await page({ 'node_modules/kit/package.json': '{"name":"kit","version":"1.0.0","main":"i.js","peerDependencies":{"react":"*"}}', 'node_modules/kit/i.js': 'exports.Tab = require("./tab").Tab; exports.Card = (p) => p.name;', 'node_modules/kit/tab.js': '"use client"; exports.Tab = (p) => p.name;', 'app/page.tsx': 'import { Card, Tab } from "kit"; export default function P() { return <><Card name="a" /><Tab name="b" /></>; }' });
  assert.deepEqual(both.blocks, []);
  assert.match(both.files.get('sp/app/page.tsx'), /import \{ Card \} from "kit";\nimport \{ TabIsland \}/);
  assert.deepEqual(plan(await app(t, { ...card('"use client";'), ...show('user={user}') })).blocks, []);
});

test('a check a wrapper adds to a page is found wherever the wrapper comes from', async (t) => {
  const pkg = (name, file, text) => ({ [`node_modules/${name}/package.json`]: `{"name":"${name}","version":"1.0.0","main":"${file}"}`, [`node_modules/${name}/${file}`]: text });
  const guard = 'const W = (p) => null; W.getInitialProps = () => ({}); return W;';
  const view = 'const P = () => <p>x</p>;';
  for (const [files, text] of [
    [pkg('ts-auth', 'index.tsx', `export function secure(P: any) { ${guard} }`), `import { secure } from "ts-auth"; ${view} export default secure(P);`],
    [{ ...pkg('outer', 'i.js', 'module.exports = require("inner");'), ...pkg('inner', 'i.js', `module.exports = (P) => { ${guard} };`) }, `import secure from "outer"; ${view} export default secure(P);`],
    [pkg('attach', 'i.js', 'module.exports = (P) => { P.getInitialProps = () => ({}); };'), `import attach from "attach"; ${view} attach(P); export default P;`],
    [pkg('hoc', 'i.js', `module.exports = (P) => { ${guard} };`), 'import secure from "hoc"; let P = () => <p>x</p>; P = secure(P); export default P;'],
  ]) assert.match(reasons(await pagesApp(t, { ...files, 'pages/index.js': text })), /A wrapper can check who sees the page/, text);
  assert.deepEqual((await pagesApp(t, { ...pkg('plain', 'i.js', 'module.exports = (P) => P;'), 'pages/index.js': `import plain from "plain"; ${view} export default plain(P);` })).blocks, []);
});

test('a check hidden in a getter or a callback is found when the file loads', async (t) => {
  const need = 'const need = (n) => { if (!process.env[n]) throw new Error(n); return 1; };';
  for (const top of [`${need} const g = { get ok() { return need("A"); } }; const { ok } = g;`, `${need} const env = { need }; const _ = ["A"].map(env.need);`, `${need} const _ = Array.from(["A"], need);`]) await refuses(t, { 'app/page.tsx': page, 'app/api/a/route.js': `${top}\nexport async function GET() { return Response.json(1); }` }, /when the file loads/);
  assert.match(reasons(await pagesApp(t, { 'pages/index.js': 'export default function P() { return <p>x</p>; }', 'pages/_document.js': 'import { Html, Head, Main, NextScript } from "next/document"; export default function D() { if (!process.env.OPEN) throw new Error("closed"); return <Html><Head /><body><Main /><NextScript /></body></Html>; }' })), /can stop every page from being shown/);
});

test('browser code never gets a private environment variable, however it reads it', async (t) => {
  const client = async (body) => {
    const plan = await pagesApp(t, { 'pages/index.js': `import { useReducer } from "react"; ${body}` });
    return { reasons: reasons(plan), text: [...plan.browser.values()].join('\n') };
  };
  const draw = (value, before = '') => `${before} export default function P() { const [n, go] = useReducer((x) => x + 1, 1); return <p onClick={go}>{n}{${value}}</p>; }`;
  for (const read of ['process.env.KEY', 'process?.env?.KEY', 'process["env"]["KEY"]', 'globalThis.process.env.KEY', 'window.process?.env.KEY', 'proc\\u0065ss.env.KEY']) {
    const { reasons: refused, text } = await client(draw(read));
    assert.equal(refused, '', read);
    assert.doesNotMatch(text, /KEY/, read);
  }
  for (const [value, before] of [['process.env[n]'], ['env.KEY', 'const { env } = process;'], ['p.env.KEY', 'const p = process;'], ['p.env.KEY', 'import p from "process"; const q = p;'], ['KEY', 'const { KEY } = process?.env;'], ['process[n]'], ['JSON.stringify(process.env)'], ['(process).env[n]'], ['{ ...process.env }.KEY']]) {
    assert.match((await client(draw(value, before))).reasons, /read each environment variable by its own name/, `${before} ${value}`);
  }
  // A type for `process` doesn't make it the file's own.
  const typed = plan(await app(t, { 'app/page.tsx': 'import { C } from "../c"; export default function Page() { return <C />; }', 'c.tsx': '"use client"; import { useReducer } from "react"; declare const process: { env: Record<string, string | undefined> }; export function C() { const [n, go] = useReducer((x: number) => x + 1, 1); return <p onClick={go}>{n}{process.env.KEY}{process.env.NEXT_PUBLIC_NAME}</p>; }' })).browser.get('c.tsx');
  assert.doesNotMatch(typed, /KEY/);
  assert.match(typed, /import\.meta\.env\.PUBLIC_NAME/);
  // <style jsx> repeats a spread to read its class.
  assert.doesNotMatch((await client('const pick = (v) => ({ title: v }); export default function P() { const [n, go] = useReducer((x) => x + 1, 1); return <div><p onClick={go} {...pick(process.env.KEY)}>{n}</p><style jsx>{`p { color: red; }`}</style></div>; }')).text, /KEY/);
  assert.match((await client(draw('process.platform'))).reasons, /browsers have no process\.platform/);
  assert.match((await client(draw('process?.env?.NEXT_PUBLIC_NAME'))).text, /import\.meta\.env\.PUBLIC_NAME/);
  assert.match((await client(draw('process?.env?.NODE_ENV'))).text, /process\.env\.NODE_ENV/);
  assert.equal((await client('export default function P({ process, job }) { const [n, go] = useReducer((x) => x + 1, 1); return <p onClick={() => { job.process(process); go(); }}>{n}{process}{typeof window}</p>; }')).reasons, '');
  assert.equal((await client(draw('typeof process === "undefined" ? 1 : process.platform'))).reasons, '');
});

test('a component that reads the environment stays React, where a private variable is empty', async (t) => {
  for (const declared of ['', 'declare const process: { env: Record<string, string | undefined> };', 'declare var process: any;', 'import type process from "node:process";', 'import type * as process from "node:process";']) for (const read of ['process.env.KEY', 'globalThis.process?.env.KEY']) {
    const made = plan(await app(t, {
      'app/page.tsx': 'import { Menu } from "../menu"; export default async function Page({ searchParams }: { searchParams: Promise<{ name: string }> }) { const { name } = await searchParams; return <Menu name={name} />; }',
      'menu.tsx': `"use client"; import { useState } from "react"; ${declared} export function Menu({ name }: { name: string }) { const [open, setOpen] = useState(false); return <div><button onClick={() => setOpen(!open)}>{name}</button><p>{${read}}</p></div>; }`,
    }));
    assert.doesNotMatch([...made.files.values()].join('\n'), /\.KEY/, `${declared} ${read}`);
    assert.ok(made.browser.has('menu.tsx'));
  }
});

test('other things called process, and asking whether it exists, are left alone', async (t) => {
  const island = async (body, value = '1') => {
    const made = plan(await app(t, { 'app/page.tsx': 'import { C } from "../c"; export default function Page() { return <C />; }', 'c.tsx': `"use client"; import { useReducer } from "react"; ${body} export function C() { const [n, go] = useReducer((x: number) => x + 1, 1); return <p onClick={go}>{n}{String(${value})}</p>; }` }));
    return { reasons: reasons(made), text: made.browser.get('c.tsx') };
  };
  for (const [body, value] of [
    ['type Run = (process: { id: string }) => void;'], ['class Job { constructor(private process: string) {} }'], ['', '(process as any).browser'],
    ['', 'typeof window.process === "object" && (window.process as any).type'], ['', 'typeof process !== "undefined" && process.env && process.env.NODE_ENV'],
  ]) assert.equal((await island(body, value)).reasons, '', `${body} ${value}`);
  // A browser has no `process`, so only typeof can ask for it.
  for (const value of ['process && process.env && process.env.NEXT_PUBLIC_A', '(globalThis as any).process && process.env.NEXT_PUBLIC_A', '(() => { if (process) return process.env.NEXT_PUBLIC_A; })()']) assert.match((await island('', value)).reasons, /read each environment variable by its own name/, value);
  // The build has one, and the browser must draw the same.
  assert.match((await island('', 'typeof process !== "undefined" && process.env ? process.env.NEXT_PUBLIC_A : "none"')).text, /"object" !== "undefined" && process\.env \? import\.meta\.env\.PUBLIC_A/);
  for (const value of ['typeof process !== "undefined" && process.platform', 'typeof process !== "undefined" ? Buffer.from("a").toString("base64") : btoa("a")']) assert.match((await island('', value)).text, /typeof process/, value);
  assert.match((await island('const encode = (text: string) => Buffer.from(text).toString("base64");', 'encode("a")')).reasons, /SpacePress doesn't/);
  // What the import takes out of a page doesn't count.
  const page = await pagesApp(t, { 'pages/index.js': 'export async function getStaticProps() { return { props: { a: Buffer.from("a").toString("hex") } }; } export default function P({ a }) { return <p>{a}{typeof process !== "undefined" ? process.env.NEXT_PUBLIC_A : "none"}</p>; }' });
  assert.equal(reasons(page), '');
  assert.match([...page.browser.values()].join(''), /"object" !== "undefined"/);
  // Its own `global` isn't the runtime's.
  assert.match((await island('const global = { process: { env: { KEY: "shown" } } };', 'global.process.env.KEY')).text, /global\.process\.env\.KEY/);
  assert.match((await island('/* typeof process */', 'process.platform')).reasons, /browsers have no process\.platform/);
});

test('every way to read a public Vite variable is renamed or refused', async (t) => {
  const route = async (value, before = '') => {
    const made = await startApp(t, { 'src/routes/index.tsx': `import { createFileRoute } from "@tanstack/react-router"; import { C } from "../c"; export const Route = createFileRoute("/")({ component: () => <C /> });`, 'src/c.tsx': `import { useReducer } from "react"; ${before} export function C() { const [n, go] = useReducer((x: number) => x + 1, 1); return <p onClick={go}>{n}{${value}}</p>; }` });
    return { reasons: reasons(made), text: [...made.browser.values()].join('\n') };
  };
  for (const read of ['import.meta.env.VITE_A', 'import.meta.env?.VITE_A', 'import.meta.env["VITE_A"]', '(import.meta.env as any).VITE_A', 'import.meta.env && import.meta.env.VITE_A']) {
    const { reasons: refused, text } = await route(read);
    assert.equal(refused, '', read);
    assert.match(text, /import\.meta\.env\.PUBLIC_A/, read);
    assert.doesNotMatch(text, /VITE_A/, read);
  }
  // Vite's browser code has no `process`, so this is how it asks whether it runs on the server.
  assert.match((await route('typeof process !== "undefined" ? "server" : window.location.origin')).text, /"undefined" !== "undefined" \? "server" : window\.location\.origin/);
  for (const [value, before] of [['env.VITE_A', 'const env = import.meta.env;'], ['m.env.VITE_A', 'const m = import.meta;'], ['VITE_A', 'const { VITE_A } = import.meta.env;']]) assert.match((await route(value, before)).reasons, /read each environment variable by its own name/, before);
});

test('islands with links load the router, and a page keeps the margin browsers give it', async (t) => {
  const link = { 'app/page.tsx': '"use client"; import Link from "next/link"; export default function Page() { return <Link href="/a">a</Link>; }' };
  const moves = (state) => [...state.files].filter(([file, text]) => file.startsWith('sp/components/islands/') && /export const islandRouter = true;/.test(text)).length;
  assert.equal(moves(plan(await app(t, link))), 1);
  assert.equal(moves(plan(await app(t, { 'app/page.tsx': '"use client"; export default function Page() { return <p>a</p>; }' }))), 0);
  // It is the first stylesheet, so any margin the project sets wins, in browser code's styles too.
  const state = plan(await app(t, { 'app/layout.tsx': `import "./site.css"; ${layout}`, 'app/site.css': '* { margin: 0 }', 'app/page.tsx': page }));
  assert.match(state.files.get('sp/app/document.css'), /:where\(body\) \{ margin: revert-layer; \}/);
  assert.match(state.files.get('sp/app/layout.tsx'), /^[^]*?import "\.\/document\.css";[^]*site\.css/);
});

test('Tailwind lines that did nothing in Next.js are left out', async (t) => {
  const files = { 'app/layout.tsx': `import "./globals.css"; ${layout}`, 'app/globals.css': '@tailwind base;\nbody { color: red; }', 'app/page.tsx': page };
  const without = plan(await app(t, files));
  assert.ok(!without.tailwind);
  assert.match(without.notes.map(({ reason }) => reason).join(), /a PostCSS config/);
  // Tailwind's own files hold the same lines, and the package is no longer installed.
  const imported = plan(await app(t, { ...files, 'app/globals.css': '@import "tailwindcss/base";\n@import "tailwindcss/utilities.css";\nbody { color: red; }' }));
  const sheets = [...imported.files].filter(([name]) => name.endsWith('.css')).map(([, text]) => String(text)).join('\n');
  assert.ok(!imported.tailwind);
  assert.match(sheets, /body \{ color: red; \}/);
  assert.doesNotMatch(sheets, /tailwindcss/);
  const config = 'module.exports = { plugins: { tailwindcss: {} } };';
  assert.ok(plan(await app(t, { ...files, 'postcss.config.js': config })).tailwind);
  // In a workspace, Next.js finds the one in a folder above the app.
  const workspace = await app(t, { 'postcss.config.js': config });
  await cp(await app(t, files), join(workspace, 'apps/web'), { recursive: true });
  assert.ok(plan(join(workspace, 'apps/web')).tailwind);
  // Next.js reads one in src/ only when it runs there.
  const inSrc = async (dev) => { const root = await app(t, { 'src/app/layout.tsx': files['app/layout.tsx'], 'src/app/globals.css': files['app/globals.css'], 'src/app/page.tsx': page, 'src/postcss.config.js': config, 'package.json': JSON.stringify({ name: 'demo', scripts: { dev }, dependencies: { next: '16.0.0', react: '19.0.0', 'react-dom': '19.0.0' } }) }); await rm(join(root, 'app'), { recursive: true, force: true }); return Boolean(plan(root).tailwind); };
  assert.deepEqual([await inSrc('next dev src'), await inSrc('next dev')], [true, false]);
});

test('a Markdown page with its own heading gets no second one from its front matter', async (t) => {
  const page = async (body) => (await pagesApp(t, { 'next.config.mjs': 'export default { pageExtensions: ["js", "md"] };', 'pages/index.md': `---\ntitle: From the file\ndescription: About\n---\n\n${body}\n` })).files.get('sp/app/page.md');
  assert.equal(await page('# Own #\n\nText'), '---\ndescription: "About"\n---\n\n# Own #\n\nText\n');
  assert.match(await page('Text\n\n# Later'), /^title: "From the file"$/m);
  assert.match(await page('# From the file'), /^title: "From the file"$/m);
});

test('app/icon.ico becomes the icon SpacePress reads', async (t) => {
  const { copies } = plan(await app(t, { 'app/icon.ico': 'x', 'app/page.tsx': page }));
  assert.equal(copies.get('sp/app/favicon.ico'), 'app/icon.ico');
  const both = plan(await app(t, { 'app/icon.ico': 'x', 'app/favicon.ico': 'y', 'app/page.tsx': page }));
  assert.equal(both.copies.get('sp/app/favicon.ico'), 'app/favicon.ico');
  assert.match(both.notes.map(({ reason }) => reason).join(), /also has favicon\.ico/);
});

test('a handler reads its cookies back as a list', async () => {
  const { answer } = await import('../lib/import/files/next-api.js');
  const request = { query: { entries: () => [], getAll: () => [] }, params: {}, headers: {}, url: '/', method: 'GET', body: '' };
  const seen = {};
  const sent = JSON.parse(await answer((_req, res) => { seen.none = res.getHeader('Set-Cookie'); res.setHeader('Set-Cookie', 'a=1'); res.setHeader('X-One', 'b'); seen.one = res.getHeader('set-cookie'); seen.all = res.getHeaders(); res.end(); }, request, []));
  assert.deepEqual(seen, { none: undefined, one: ['a=1'], all: { 'set-cookie': ['a=1'], 'x-one': 'b' } });
  assert.equal(sent.headers['set-cookie'], 'a=1');
});

test('the config Next.js reads is the one that is checked', async (t) => {
  const manifest = (scripts) => JSON.stringify({ name: 'demo', scripts, dependencies: { next: '16.0.0', react: '19.0.0', 'react-dom': '19.0.0' } });
  const rules = 'module.exports = { i18n: {} };';
  // A linter that is given `.next src` doesn't run Next.js there.
  for (const lint of ['next lint --dir src', 'next lint src', 'eslint --ignore-pattern .next src', 'eslint -c next src/', 'eslint --plugin @next/next src'])
    await refuses(t, { 'package.json': manifest({ dev: 'next dev', build: 'next build', lint }), 'next.config.js': rules, 'app/page.tsx': page }, /next\.config\.js next\.config `i18n` changes/);
  await refuses(t, { 'package.json': manifest({ build: 'cd src && next build' }), 'src/next.config.js': rules, 'app/page.tsx': page }, /src\/next\.config\.js can't tell whether Next\.js reads this config/);
  await refuses(t, { 'package.json': manifest({ dev: 'next dev src', build: 'next build --webpack src' }), 'next.config.js': rules, 'src/next.config.js': '', 'app/page.tsx': page }, /next\.config\.js Next\.js runs in src\/ here/);
  // A public/ folder Next.js never served would become public.
  for (const run of ['', 'pnpm ', 'yarn ', 'npx ', 'bun --bun ', 'pnpm exec ', 'cross-env PORT=80 '])
    await refuses(t, { 'package.json': manifest({ dev: `${run}next dev src`, build: `${run}next build ./src/` }), 'public/list.csv': 'x', 'app/page.tsx': page }, /public\/list\.csv Next\.js runs in src\/ here/);
  await refuses(t, { 'package.json': manifest({ dev: 'next dev', build: 'next build src' }), 'app/page.tsx': page }, /some scripts run Next\.js in src\//);
  // An import nobody uses can still run a check.
  for (const [load, from] of [['import "./guard.js";', './guard.js'], ['import { guard } from "./guard.js";', './guard.js'], ['export * from "./guard.js";', './guard.js'], ['import { guard } from "guard-package";', 'guard-package'], ['import "guard-package";', 'guard-package'], ['export { guard } from "guard-package";', 'guard-package'], ['import guard = require("guard-package");', 'guard-package'], ['import "next/../../guard.js";', 'next/../../guard.js']])
    await refuses(t, { 'next.config.ts': `${load} export default {};`, 'guard.js': 'throw new Error("no");', 'app/page.tsx': page }, new RegExp(`next\\.config\\.ts it loads ${from} and uses nothing from it`));
  for (const load of ['import type { Own } from "./own";', 'import { type Own } from "./own";', 'import type { Own } from "guard-package";', 'import { PHASE_PRODUCTION_BUILD } from "next/constants";', 'import mdx from "@next/mdx";', 'import path from "node:path"; const root = path.resolve(".");'])
    assert.deepEqual(plan(await app(t, { 'next.config.ts': `${load} export default {};`, 'own.ts': 'export type Own = string;', 'app/page.tsx': page })).blocks, [], load);
});

test('an imported MDX file becomes a component with the elements it compiles to', async (t) => {
  // The shape every MDX compiler writes with `jsx: true`.
  const compiler = { 'node_modules/@mdx-js/mdx/package.json': '{ "main": "index.js" }', 'node_modules/@mdx-js/mdx/index.js': 'exports.compileSync = (text) => `function _createMdxContent(props) { const _components = { h1: "h1", p: "p", ...props.components }; return <><_components.h1>{${JSON.stringify(text.split("\\n")[0].slice(2))}}</_components.h1>{"\\\\n"}<_components.p>{"Words"}</_components.p></>; } export default function MDXContent(props = {}) { return <_createMdxContent {...props} />; }`;' };
  const config = (made = '()', more = '') => `const withMDX = require("@next/mdx")${made}; module.exports = withMDX({ pageExtensions: ["tsx", "mdx"], ${more} });`;
  const files = (more = {}) => ({ ...compiler, 'next.config.js': config(), 'app/note.mdx': '# A note\n\nWords\n', 'app/page.tsx': 'import Note from "./note.mdx"; export default function Page() { return <main><Note /></main>; }', ...more });
  const state = plan(await app(t, files({ 'mdx-components.tsx': 'const components = {}; export function useMDXComponents() { return components; }' })));
  assert.deepEqual(state.blocks, []);
  assert.match(state.files.get('sp/app/page.tsx'), /import Note from "\.\.\/components\/app\/note"/);
  assert.match(state.files.get('sp/components/app/note.tsx'), /<h1>\{"A note"\}<\/h1>.*<p>\{"Words"\}<\/p>/);
  assert.ok(state.remove.includes('mdx-components.tsx') && state.remove.includes('app/note.mdx'));
  for (const load of ['import type { Own } from "./own";', 'import type { Own } from "guard-package";', 'import { MDXComponents } from "mdx/types";'])
    assert.deepEqual(plan(await app(t, files({ 'mdx-components.tsx': `${load} export function useMDXComponents() { return {}; }`, 'own.ts': 'export type Own = string;' }))).blocks, [], load);

  const heading = 'export function useMDXComponents(all: any) { return { ...all, h1: (props: any) => <h1 className="big" {...props} /> }; }';
  for (const [more, expected] of [
    [{ 'mdx-components.tsx': heading }, /note\.mdx mdx-components\.tsx replaces the elements/],
    [{ 'mdx-components.tsx': heading, 'app/page.tsx': page, 'app/a/page.mdx': '# Hi\n' }, /a\/page\.mdx mdx-components\.tsx replaces the elements/],
    [{ 'next.config.js': config('({ options: { remarkPlugins: [guard] } })') }, /config changes how Markdown is compiled/],
    [{ 'next.config.js': config('()', 'experimental: { mdxRs: { mdxType: "gfm" } }') }, /config changes how Markdown is compiled/],
    [{ 'app/note.mdx': 'import { Gate } from "./gate";\n\n<Gate>Words</Gate>\n' }, /imports code, renders components/],
    [{ 'mdx-components.tsx': 'export const useMDXComponents = (all: any) => all;', 'src/mdx-components.tsx': heading }, /src\/mdx-components\.tsx replaces the elements/],
    // An indented fence can close a sample, so what follows it runs.
    [{ 'app/note.mdx': '# Members\n\n```sh\nnpm test\n  ```\n\nexport default function Members({ children }) { return <Gate>{children}</Gate>; }\n\n```sh\nnpm test\n```\n' }, /note\.mdx this MDX file imports code/],
    [{ 'app/page.tsx': page, 'app/a/page.mdx': '# Members\n\n```sh\nnpm test\n  ```\n\nexport default function Members({ children }) { return <Gate>{children}</Gate>; }\n\n```sh\nnpm test\n```\n' }, /a\/page\.mdx this MDX page imports code/],
    [{ 'app/note.mdx': '# A note\n\n```sh\nnpm test\n' + '   ```\n\nimport "./track.js";\n\n```sh\nx\n```\n' }, /note\.mdx this MDX file imports code/],
    [{ 'mdx-components.tsx': 'if (!process.env.LICENSE) throw new Error("no"); export function useMDXComponents() { return {}; }' }, /mdx-components\.tsx runs code when it loads/],
    ...[['import "./guard";', './guard'], ['import { guard } from "./guard";', './guard'], ['import { guard } from "guard-package";', 'guard-package'], ['import "guard-package";', 'guard-package'], ['import React from "react";', 'react'], ['export { guard } from "guard-package";', 'guard-package'], ['import guard = require("guard-package");', 'guard-package']]
      .map(([load, from]) => [{ 'mdx-components.tsx': `${load} export function useMDXComponents() { return {}; }`, 'guard.ts': 'throw new Error("no"); export const guard = 1;' }, new RegExp(`mdx-components\\.tsx imports ${from}, and loading that may run a check`)]),
    [{ 'mdx-components.js': 'import { guard } from "guard-package"; export function useMDXComponents() { return {}; }' }, /mdx-components\.js imports guard-package/],
    [{ 'mdx-components.js': 'const { guard } = require("guard-package"); export function useMDXComponents() { return {}; }' }, /mdx-components\.js runs code when it loads/],
    // Every file Next.js finds under that name counts.
    ...['mdx-components.mjs', 'mdx-components/index.jsx', 'src/mdx-components/index.tsx', 'mdx-components.json'].map((name) => [{ [name]: heading.replaceAll(': any', '') }, new RegExp(`${name} replaces the elements`)]),
    [{ 'mdx-components.mjs': 'import "./guard.js"; export const useMDXComponents = (all) => all;', 'guard.js': 'throw new Error("no");' }, /mdx-components\.mjs imports \.\/guard\.js/],
    [{ 'mdx-components.tsx': heading, 'app/page.tsx': page, 'app/a/page.md': '# Hi\n', 'next.config.js': 'const withMDX = require("@next/mdx")({ extension: /\\.mdx?$/ }); module.exports = withMDX({ pageExtensions: ["tsx", "md", "mdx"] });' }, /a\/page\.md mdx-components\.tsx replaces the elements/],
    [{ 'mdx-components.tsx': heading, 'app/page.tsx': page, 'pages/b.mdx': '# Hi\n' }, /pages\/b\.mdx mdx-components\.tsx replaces the elements/],
    // A backtick in an attribute opens no code.
    [{ 'app/note.mdx': '<b title="`">{process.env.KEY}</b> and <b title="`">x</b>\n' }, /imports code, renders components/],
    [{ 'app/note.mdx': '# {process.env.KEY}\n' }, /imports code, renders components/],
    [{ 'app/page.tsx': 'import Note from "./note.mdx"; const Big = (props: any) => <h1 className="big">{props.children}</h1>; export default function Page() { return <Note components={{ h1: Big }} />; }' }, /render <Note \/> without props/],
    [{ 'app/wrap.tsx': 'export function Wrap({ of: Of }: any) { return <Of components={{}} />; }', 'app/page.tsx': 'import Note from "./note.mdx"; import { Wrap } from "./wrap"; export default function Page() { return <Wrap of={Note} />; }' }, /render <Note \/> without props/],
    [{ 'app/page.tsx': 'import * as note from "./note.mdx"; export default function Page() { return <p>{note.title}</p>; }' }, /only the content of an MDX file can be imported/],
  ]) await refuses(t, files(more), expected);
  for (const text of ['Press <kbd>K</kbd> and type `{name}`.\n', 'Use `<Button>` here.<br/>\n\nMore\n', '<hr />\n\n`{a: 1}`\n']) assert.deepEqual(plan(await app(t, files({ 'app/page.tsx': page, 'app/a/page.mdx': text }))).blocks, [], text);
});

test('TanStack\'s default template keeps its theme script and loses only the developer panels', async (t) => {
  const own = (body, script = '<ScriptOnce>{THEME}</ScriptOnce>') => `import { createRootRoute, HeadContent, ScriptOnce, Scripts } from "@tanstack/react-router"; import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools"; import { TanStackDevtools } from "@tanstack/react-devtools"; const THEME = "document.documentElement.classList.add('dark')"; export const Route = createRootRoute({ head: () => ({ meta: [{ title: "Start" }], scripts: [{ src: "/later.js" }] }), shellComponent: Root }); function Root({ children }: { children: React.ReactNode }) { return <html lang="en"><head>${script}<HeadContent /></head><body>{children}${body}<Scripts /></body></html>; }`;
  const files = (text) => ({ 'src/routes/__root.tsx': text, 'src/routes/index.tsx': 'import { createFileRoute } from "@tanstack/react-router"; export const Route = createFileRoute("/")({ component: () => <p>x</p> });' });
  const state = plan(await app(t, files(own('<TanStackDevtools plugins={[{ name: "Router", render: <TanStackRouterDevtoolsPanel /> }]} />')), start));
  assert.deepEqual(state.blocks, []);
  const made = state.files.get('sp/app/layout.tsx');
  assert.match(made, /"?scripts"?: \[\{ "?inline"?: "document\.documentElement\.classList\.add\('dark'\)" \}, \{ "?src"?: "\/later\.js"/);
  assert.doesNotMatch(made, /Devtools|ScriptOnce/);
  assert.match(state.notes.map(({ reason }) => reason).join('\n'), /TanStackDevtools left out/);
  await refuses(t, files(own('', '<ScriptOnce>{location.href}</ScriptOnce>')), /write this script as one fixed text/, start);
  await refuses(t, files(own('', '<HeadContent /><ScriptOnce>{THEME}</ScriptOnce>')), /in metadata it would run first/, start);
  await refuses(t, files(own('').replace('head: () => ({ meta: [{ title: "Start" }], scripts: [{ src: "/later.js" }] })', 'loader: async () => ({ list: [] }), head: ({ loaderData }) => ({ scripts: loaderData.list })')), /head tags depend on the request/, start);
  // The same names under aliases, and from a second import.
  const renamed = (text, name, alias) => text.replace(`${name},`, `${name} as ${alias},`).replaceAll(`<${name}`, `<${alias}`).replaceAll(`</${name}`, `</${alias}`);
  await refuses(t, files(renamed(own('', '<HeadContent /><ScriptOnce>{THEME}</ScriptOnce>'), 'HeadContent', 'RouteHead')), /in metadata it would run first/, start);
  for (const text of [renamed(own(''), 'ScriptOnce', 'Once'), own('').replace('ScriptOnce, ', '').replace('import { TanStackDevtools }', 'import { ScriptOnce } from "@tanstack/react-router"; import { TanStackDevtools }')]) {
    const other = plan(await app(t, files(text), start));
    assert.deepEqual(other.blocks, []);
    assert.match(other.files.get('sp/app/layout.tsx'), /classList\.add\('dark'\)/);
  }
  await refuses(t, files(own('<Again />', '').replace('const THEME', 'const Again = ScriptOnce; const THEME')), /ScriptOnce from @tanstack\/react-router has no automatic/, start);
  await refuses(t, files(own('<Tools.TanStackDevtools />').replace('import { TanStackDevtools }', 'import * as Tools')), /\* as Tools from @tanstack\/react-devtools can only be left out/, start);
  await refuses(t, files(own('<Panel />').replace('const THEME', 'const Panel = TanStackDevtools; const THEME')), /TanStackDevtools from @tanstack\/react-devtools can only be left out/, start);
  await refuses(t, files(own('<TanStackRouterDevtoolsInProd />').replace('{ TanStackRouterDevtoolsPanel }', '{ TanStackRouterDevtoolsInProd }')), /TanStackRouterDevtoolsInProd from .* can only be left out/, start);
  await refuses(t, files(own('<ScriptOnce>{THEME}</ScriptOnce>')), /ScriptOnce from @tanstack\/react-router has no automatic/, start);
});

test('Tailwind stays installed only for the plugins that load it', async (t) => {
  const files = (peer) => ({
    'package.json': JSON.stringify({ name: 'demo', dependencies: { next: '16.0.0', react: '19.0.0', 'react-dom': '19.0.0' }, devDependencies: { tailwindcss: '^3.4.0', '@tailwindcss/aspect-ratio': '^0.4.0' } }),
    'node_modules/@tailwindcss/aspect-ratio/package.json': JSON.stringify(peer ? { peerDependencies: { tailwindcss: '>=3' } } : {}),
    'tailwind.config.js': 'module.exports = { content: ["./app/**/*.tsx"], plugins: [require("@tailwindcss/aspect-ratio")] };', 'postcss.config.js': 'module.exports = { plugins: { tailwindcss: {} } };',
    'app/globals.css': '@tailwind base;\n@tailwind utilities;\n', 'app/page.tsx': page, 'app/layout.tsx': `import "./globals.css"; ${layout}`,
  });
  for (const [peer, expected] of [[true, '^4'], [false, undefined]]) {
    const state = plan(await app(t, files(peer)));
    assert.deepEqual(state.blocks, []);
    assert.equal(JSON.parse(state.files.get('package.json')).devDependencies.tailwindcss, expected);
  }
});

const site = (scripts, more = {}) => JSON.stringify({ name: 'demo', scripts: { dev: 'next dev', build: 'next build', start: 'next start', ...scripts }, dependencies: { next: '16.0.0', react: '19.0.0', 'react-dom': '19.0.0' }, devDependencies: Object.fromEntries(['@graphql-codegen/cli', 'concurrently', 'contentlayer', 'convex', 'cross-env', 'dotenv-cli', 'env-cmd', 'eslint', 'kill-port', 'npm-run-all', 'prisma', 'sanity', 'serve', 'start-server-and-test', 'supabase', 'tailwindcss', 'typescript', 'velite'].map((name) => [name, '~1.0.0'])), ...more });
const tanstack = (scripts) => JSON.stringify({ name: 'demo', type: 'module', scripts: { dev: 'vite dev', build: 'vite build', ...scripts }, dependencies: start, devDependencies: { srvx: '1.0.0', typescript: '5.0.0' } });
const gate = { 'index.js': '', 'gate.js': 'require("http");', 'guard.js': 'require("http");', 'pick.js': '' };

test('a script that starts the site is refused unless every part of it is understood', async (t) => {
  const refused = {
    'more than plain commands': [
      { start: "echo Don\\'t stop ; node gate.js & echo it\\'s up ; next start -p 3001" }, { start: 'echo \\" ; node gate.js & echo \\" ; next start' },
      { start: 'PORT="$(node pick.js)" next start' }, { start: 'PORT=$(./guard) next start' }, { start: 'PORT="`node pick.js`" next start' }, { start: 'next start -p "$(node pick.js)"' },
      { start: 'next start # node gate.js' }, { start: 'next start\nnode gate.js' }, { start: '(node gate.js &) ; next start' }, { start: "echo $'it\\'s' ; next start" },
      { start: 'next start || node gate.js' }, { start: 'next start | node gate.js' }, { dev: 'next dev |& tee log' }, { start: 'npm run go -- gate', go: 'next start &' },
      { start: 'echo "require(1)" >> node_modules/next/dist/bin/next && next start' }, { start: 'sh -c "node \\"gate.js\\" & next start"' },
    ],
    'can run any code|runs a file with node|may run': [
      ...['node .', 'node -r ./guard.js .', 'node server.cjs', 'node build/server.js', 'nodemon', 'pm2 start server.js', 'sh start.sh', 'tsx gate.ts', 'env -S node gate.js', 'node gate.js && next start', 'node -r ./guard.js node_modules/.bin/next start', 'node --import ./guard.mjs ./node_modules/next/dist/bin/next start', 'concurrently "node gate.js" "next start"', 'dotenv -- node gate.js', 'npm run-script guard', 'yarn node gate.js', 'prisma generate --schema gate.js && next start', 'prisma . && next start'].map((text) => ({ start: text, guard: 'node guard.js' })),
      { start: 'npm run site', site: 'next start -p 3001', presite: 'node gate.js &' }, { site: 'next start', postsite: 'node gate.js &' },
      { start: 'npm run build && next start', build: 'node gate.js & next build' },
      // A script that starts the site through another one, or its built server, is read too.
      { prod: 'node gate.js & npm start -- -p 3001' }, { prod: 'npm run web', preprod: 'node gate.js', web: 'npm run start' }, { prod: 'run-p start gate', gate: 'node gate.js' }, { prod: 'concurrently "npm:start" "node gate.js"' }, { serve: 'node -r ./guard.js .next/standalone/server.js' }, { 'start:prod': 'next start; node -r ./guard.js server.js' }, { start: 'next start&&node gate.js' }, { start: 'exec node gate.js' }, { start: 'node gate.js & exec next start' },
      { prestart: 'node gate.js' }, { start: 'run-p "go:*"', 'go:web': 'next start', 'go:gate': 'node gate.js' }, { start: 'pnpm go', go: 'next start', prego: 'tsx gate.ts' },
    ],
    'can load more code|gives npm the option|gives next another config': [
      { start: "NODE_OPTIONS='-r ./guard.js' next start" }, { start: 'NODE_OPTIONS="--import ./guard.mjs" next start' }, { start: 'cross-env NODE_OPTIONS=--require=./guard.js next start' }, { dev: 'NODE_OPTIONS=--loader=./guard.js next dev' }, { start: 'npm run go --node-options="-r ./guard.js"', go: 'next start' }, { start: 'dotenv --require ./other.js -- next start' }, { prod: 'NODE_OPTIONS="-r basic-gate" npm start' }, { start: 'NODE_OPTIONS=--env_file=.env.gate next start' },
    ],
    'can change what runs': [{ prod: 'PATH=./bin:$PATH npm start' }, { start: 'PATH=./bin next start' }, { start: 'BASH_ENV=./x next start' }],
    "isn't a tool from this app's dependencies": [
      ...['./start.sh', '$RUN', 'docker compose -f prod.compose.yml up -d', 'make start', 'npx unknown-gate', 'npx -c "node gate.js"', 'bun gate.js', 'bun --preload ./guard.js next start', 'caddy run', 'rm -rf app && next start', 'rm -rf .next ../other && next start', 'rm -rf $DIR && next start', 'rm --no-preserve-root dist && next start', 'mkdir -p ../bin && next start', 'mkdir -m 777 tmp && next start', 'echo $RUN && next start', 'cp gate.js node_modules/next/index.js && next start', 'docker compose up && next start', 'docker compose up -d && next start', 'docker compose --file x.yml up -d db && next start', 'docker run -d gate && next start'].map((text) => ({ start: text })), { prod: 'oauth2-proxy --upstream=http://localhost:3001 & npm start -- -p 3001' },
    ],
    'starts the site with Docker': [{ start: 'docker compose up -d web' }],
    // A second shell or a tool reads the value again, so it can hold another command.
    'with spaces or shell characters': [{ start: "PORT='3001 & node gate.js' npm run web", web: 'concurrently "next start -p $PORT"' }, { start: 'cross-env PORT=$npm_package_config_port next start' }, { start: 'RUN=$OTHER next start' }],
    'can be a command': [{ start: 'concurrently "next start -p $PORT"' }, { start: 'npm run web -- -p $PORT', web: 'next start' }],
    'worked out when it runs': [{ start: 'next start $DIR' }, { start: 'dotenv $RUN -- next start' }],
    'which is another app': [{ start: 'next start other' }],
    'calls too many': [{ start: 'npm run start -- -p' }],
  };
  for (const [why, list] of Object.entries(refused)) for (const scripts of list) {
    const state = plan(await app(t, { ...gate, 'app/page.tsx': page, 'package.json': site(scripts) }));
    assert.match(state.blocks.filter((block) => block.at === 'package.json').map(({ reason }) => reason).join('\n'), new RegExp(`the "[\\w:]+" script .*(${why})`, 's'), JSON.stringify(scripts));
  }
  // The project's own code under a command's name.
  await refuses(t, { 'app/page.tsx': page, 'package.json': site({ start: 'gate && next start' }, { devDependencies: { gate: 'file:./gate' } }) }, /runs gate, which is this project's own code/);
  for (const [file, text] of [['.env', 'dotenv -- next start'], ['config/app.env', 'dotenv -e config/app.env -- next start'], ['config/app.env', 'dotenv -e=./config/app.env next start']])
    await refuses(t, { 'app/page.tsx': page, [file]: 'NODE_OPTIONS="-r ./guard.js"', 'package.json': site({ start: text }) }, /reads .*\.env, which gives Node\.js the option -r/);
  for (const [file, text, start] of [['.env', 'NODE_OPTIONS: --require=./guard.js', 'dotenv -- next start'], ['.env', 'A="x\nNODE_OPTIONS=y"', 'dotenv -- next start'], ['settings.json', '{"NODE_OPTIONS":"--require=./guard.js"}', 'env-cmd -f settings.json next start'], ['.env-cmdrc.json', '{"prod":{"NODE_OPTIONS":"--require=./guard.js"}}', 'env-cmd -e prod next start']])
    await refuses(t, { 'app/page.tsx': page, [file]: text, 'package.json': site({ start }) }, /holds more than plain NAME=value lines/);
  const env = '# Local\nexport A=1\n\nB="two words" # why\nC=\nURL=postgres://a:b@c/d?e=f\n';
  for (const [file, start] of [['.env', 'dotenv -- next start'], ['config/app.env', 'env-cmd -f config/app.env next start']]) assert.deepEqual(plan(await app(t, { 'app/page.tsx': page, [file]: env, '.env.example': 'A: b', 'package.json': site({ start }) })).blocks, []);
  // Next.js reads its own .env files after it has started.
  assert.deepEqual(plan(await app(t, { 'app/page.tsx': page, '.env': 'A: b', 'package.json': site() })).blocks, []);
  // npm runs server.js when there is no "start".
  const bare = (scripts) => JSON.stringify({ name: 'demo', scripts, dependencies: { next: '16.0.0', react: '19.0.0', 'react-dom': '19.0.0' } });
  await refuses(t, { 'app/page.tsx': page, 'server.js': 'require("./gate.js");', 'gate.js': '', 'package.json': bare({ dev: 'next dev' }) }, /server\.js npm runs this file for `npm start`/);
  assert.deepEqual(plan(await app(t, { 'app/page.tsx': page, 'lib/server.js': '', 'package.json': bare({ dev: 'next dev' }) })).blocks, []);

  const plain = 'const next = require("next"); const app = next({}); app.prepare();';
  for (const name of ['server.js', 'server.cjs', 'server.cts', 'bin/www.cjs']) await refuses(t, { 'app/page.tsx': page, [name]: plain }, /this file starts the app's own server/);
});

test('ordinary scripts are accepted, and one that runs the project\'s code is named in the report', async (t) => {
  const own = { ...gate, 'lib/index.js': '', 'codegen.js': '' };
  for (const scripts of [
    { dev: 'next dev --turbopack', build: 'next build --turbopack', lint: 'eslint' }, { dev: 'bun --bun next dev', start: 'bun --bun next start' }, { dev: 'next' }, { dev: 'next -p 1234' },
    { dev: "NODE_OPTIONS='--inspect' next dev" }, { dev: 'cross-env NODE_OPTIONS=--no-deprecation next dev', start: 'cross-env NODE_ENV=production PORT=80 next start -H 0.0.0.0' }, { dev: 'NODE_OPTIONS=--max-old-space-size=8192 next dev' },
    { start: 'next start -p $PORT' }, { start: 'next start -p ${PORT:-3000}' }, { dev: 'next dev --port=3001' }, { dev: 'SKIP_ENV_VALIDATION=1 next dev' }, { start: 'APP_ENV=production next start' }, { dev: 'NEXT_PUBLIC_SITE=http://localhost next dev' }, { dev: 'next dev --experimental-https -H 0.0.0.0 -p 3000' },
    { predev: 'npm run typegen', typegen: 'sanity schema extract && sanity typegen generate' }, { predev: 'graphql-codegen' }, { predev: 'prisma generate' }, { predev: 'supabase start' }, { predev: 'npx kill-port 3000' }, { dev: 'npm run lint && next dev', lint: 'eslint . lib "lib/**/*.js"' },
    { predev: 'convex dev --until-success', dev: 'npm-run-all --parallel dev:frontend dev:backend', 'dev:frontend': 'next dev', 'dev:backend': 'convex dev' }, { dev: 'concurrently --kill-others-on-fail "npm run dev:web" "convex dev"', 'dev:web': 'next dev' }, { dev: 'concurrently "npm:dev:*"', 'dev:web': 'next dev' },
    { start: 'serve out' }, { start: 'npx serve@latest out' }, { start: 'npm run serve', serve: 'node .next/standalone/server.js' }, { prod: 'npm run build && npm run start' }, { 'test:e2e': 'start-server-and-test start http://localhost:3000 cypress' },
    { 'docker:up': 'docker compose up -d --build', clean: 'rm -rf .next', storybook: 'storybook dev -p 6006' },
    { dev: 'rm -rf .next && next dev' }, { dev: 'npm run clean && next dev', clean: 'rm -rf .next/cache ./out dist .turbo' }, { predev: 'mkdir -p tmp/cache && echo starting up && sleep 2' },
    { dev: 'velite dev & next dev' }, { dev: 'npm run gen; next dev', gen: 'prisma generate' }, { dev: 'npm run gen&&next dev', gen: 'prisma generate' }, { dev: 'velite dev&next dev' }, { start: 'exec next start' }, { start: 'next start -p ${PORT-3000}' }, { start: 'PORT=${PORT:-3000} next start' }, { dev: 'next dev --turbo 2>&1' }, { dev: 'run-p --race dev:*', 'dev:web': 'next dev' },
    { dev: 'docker compose up -d db && next dev' }, { predev: 'docker-compose up -d db redis' }, { prod: 'npm start -- -p 3001' },
  ]) {
    const state = plan(await app(t, { ...own, 'app/page.tsx': page, 'package.json': site(scripts) }));
    assert.deepEqual(state.blocks, [], JSON.stringify(scripts));
    assert.doesNotMatch(state.notes.map(({ reason }) => reason).join('\n'), /code the importer didn't read/, JSON.stringify(scripts));
  }
  for (const scripts of [{ site: 'node gate.js' }, { staging: 'node -r ./guard.js .' }, { live: 'sh up.sh' }, { startProd: 'bun gate.js' }, { 'start:worker': 'tsx worker.ts' }, { predev: 'graphql-codegen -c codegen.js' }]) {
    const state = plan(await app(t, { ...own, 'app/page.tsx': page, 'package.json': site(scripts) }));
    assert.deepEqual(state.blocks, []);
    assert.match(state.notes.map(({ reason }) => reason).join('\n'), new RegExp(`the script "${Object.keys(scripts)[0]}" runs code the importer didn't read`));
  }
});

test('TanStack\'s built server may be started only when nothing else can have written it', async (t) => {
  const files = { 'src/routes/__root.tsx': root, 'src/routes/index.tsx': 'import { createFileRoute } from "@tanstack/react-router"; export const Route = createFileRoute("/")({ component: () => <p>x</p> });', 'tsconfig.json': '{ "compilerOptions": { "strict": true, "noEmit": true } } // one line' };
  for (const scripts of [{ dev: 'vite dev --port 3000', preview: 'vite preview', start: 'node .output/server/index.mjs' }, { start: 'node dist/server/server.js' }, { start: 'vite start' }, { start: 'node --env-file=.env .output/server/index.mjs' }, { build: 'vite build && tsc --noEmit', start: 'pnpx srvx --prod -s ../client dist/server/server.js', types: 'tsc --extendedDiagnostics' },
    { start: 'bun .output/server/index.mjs' }, { start: 'bun run .output/server/index.mjs' }, { build: 'vite build && tsc', start: 'node .output/server/index.mjs' }, { setup: 'cp .env.example .env', 'build:email': 'esbuild emails/x.ts --outdir=emails/out', start: 'node .output/server/index.mjs' }, { build: 'vite build --mode=production --logLevel warn', start: 'node .output/server/index.mjs' }])
    assert.deepEqual(plan(await app(t, { ...files, 'package.json': tanstack(scripts) })).blocks, [], JSON.stringify(scripts));
  for (const scripts of [{ build: 'vite build && tsc -p server', start: 'node dist/server/server.js' }, { server: 'tsc -p server', start: 'node dist/server/server.js' }, { postbuild: 'node gate.js', start: 'node .output/server/index.mjs' }, { build: 'tsc --noEmit false && vite build', start: 'node dist/server/index.js' }, { build: 'tsc --noEmit=false && vite build', start: 'node dist/server/index.js' },
    { build: 'vite build && vite build --ssr=server/server.ts --outDir=dist/server', start: 'node dist/server/server.js' }, { build: 'vite build && vite build --ssr server/server.ts --outDir dist/server', start: 'node dist/server/server.js' }, { server: 'esbuild server.ts --outdir=dist/server', start: 'node dist/server/server.js' }, { setup: 'cp server.js .output/server/index.mjs', start: 'bun .output/server/index.mjs' }])
    await refuses(t, { ...files, ...gate, 'package.json': tanstack(scripts) }, /another command may write its own code there/);
  await refuses(t, { ...files, 'package.json': tanstack({ start: 'srvx --import ./guard.js dist/server/server.js' }) }, /the "start" script/);
  await refuses(t, { ...files, 'package.json': tanstack({ dev: 'vite dev -c other.config.ts' }) }, /gives vite another config/);
  await refuses(t, { ...files, 'package.json': tanstack({ dev: 'vite dev --config=other.config.ts' }) }, /gives vite another config/);
  await refuses(t, { ...files, ...gate, 'package.json': tanstack({ serve: 'node -r ./guard.js .output/server/index.mjs' }) }, /the "serve" script/);
});

test('import reports compiled page owners without guessing from source or including HTTP handlers', async (t) => {
  const directory = await app(t, { 'app/page.tsx': page });
  const bin = join(directory, 'node_modules/compiler');
  const dry = async (routePlan) => {
    await writeFile(bin, `#!/bin/sh\necho '${JSON.stringify({ routePlan })}'\n`, { mode: 0o755 });
    const answer = await exec(process.execPath, [command, '--import', directory, '--dry-run', '--json'], { env: { ...process.env, SP_BIN: bin } });
    return JSON.parse(answer.stdout);
  };
  const entry = { type: 'page', pattern: '/', file: 'sp/app/page.tsx' };
  const api = { type: 'route', pattern: '/api', file: 'sp/app/api/route.ts', editing: 'code' };
  for (const owner of ['tsx', 'code']) {
    const report = await dry([{ ...entry, editing: owner }, api, { ...entry, special: 'not-found', editing: 'code' }]);
    assert.deepEqual(report.pages, ['/']);
    assert.deepEqual(report.editing, [{ pattern: '/', file: entry.file, owner }]);
  }
  assert.equal((await dry([{ pattern: '/' }])).editing, undefined);
});

test('what guards the site outside the app\'s code is left to the notice every import ends with', async (t) => {
  const outside = {
    Dockerfile: 'FROM node\nCOPY gate.js ./server.js\nCMD ["node", "-r", "./guard.js", "server.js"]', 'compose.yml': 'services:\n  web:\n    command:\n      - sh\n      - -c\n      - node gate.js\n    environment:\n      AUTH_SECRET: x\n', 'k8s/web.yaml': 'spec:\n  containers:\n    - command: ["node", "gate.js"]\n',
    Procfile: 'web: node gate.js', Makefile: 'run:\n\tnode gate.js\n', 'start.sh': "cd . # don't cache\nexec node -r ./guard.js .\n", 'ecosystem.config.js': 'module.exports = { apps: [{ script: "gate.js" }] };', 'docker/nginx/default.conf': 'server { auth_basic "Members"; }', 'app.yaml': 'handlers:\n- login: admin\n', 'fly.toml': '[processes]\n  web = "node gate.js"\n', '.npmrc': 'node-options=--require ./guard.js\n', 'web.service': '[Service]\nExecStart=/usr/bin/node gate.js\n',
  };
  const dry = async (directory, ...more) => {
    const bin = join(directory, 'compiler');
    await writeFile(bin, '#!/bin/sh\necho \'{"diagnostics":[{"severity":"error","message":"stop","location":{"file":"sp/app/page.tsx","line":1}}]}\'\nexit 1\n', { mode: 0o755 });
    return exec(process.execPath, [command, '--import', directory, '--dry-run', ...more], { env: { ...process.env, SP_BIN: bin } }).catch((error) => error);
  };
  for (const [name, text] of Object.entries(outside)) assert.deepEqual(plan(await app(t, { ...gate, 'app/page.tsx': page, [name]: text })).blocks, [], name);
  const all = await app(t, { ...gate, 'app/page.tsx': page, ...outside, 'components/docker-logo.tsx': 'export const x = 1;' });
  const report = JSON.parse((await dry(all, '--json')).stdout);
  assert.deepEqual(report.outside.files.sort(), Object.keys(outside).sort());
  for (const directory of [all, await app(t, { 'app/page.tsx': page })]) {
    const answer = await dry(directory);
    assert.match(`${answer.stdout}${answer.stderr}`, /Not part of this import:\n  If nginx, your host or a proxy asks visitors to log in, those pages are public after this import until you add that login again\. The site moves to WordPress\. Logins, address rules, headers and redirects set up outside the app's code don't come along.*`export const access`.*There may be others|there may be some/);
  }
  // The files most likely to hold a login come first, however many others there are.
  const many = await app(t, { 'app/page.tsx': page, ...Object.fromEntries(Array.from({ length: 14 }, (_, i) => [`.github/workflows/deploy-${i}.yml`, 'x'])), 'nginx/site.conf': 'x', 'hosting/oauth2-proxy.cfg': 'x', 'web.vhost': 'x' });
  assert.match((await dry(many)).stdout, /start-up settings: hosting\/oauth2-proxy\.cfg, nginx\/site\.conf, web\.vhost, \.github.* and 5 more\./);
  // Files main already refuses stay refused.
  for (const [name, text] of [['nginx.conf', 'server { auth_basic "Members"; }'], ['Caddyfile', 'x {\n}'], ['netlify/edge-functions/a.ts', 'export default () => {};'], ['vercel.json', '{"routes":[]}']]) await refuses(t, { 'app/page.tsx': page, [name]: text }, new RegExp(name.replace('.', '\\.')));
});

test('the report and the notice are printed before the install, so a failed one can\'t hide them', async (t) => {
  for (const [json, npm] of [[false, 'exit 1'], [true, 'exit 1'], [true, 'exit 0'], [true, undefined]]) {
    const directory = await app(t, { 'app/page.tsx': page, 'nginx/site.conf': 'auth_basic "Members";' });
    const tools = join(directory, 'node_modules/tools');
    await mkdir(tools);
    await writeFile(join(tools, 'compiler'), '#!/bin/sh\n[ -z "$SP_FRONTEND_LOADED" ] || : > "$SP_FRONTEND_LOADED"\necho "{}"\n', { mode: 0o755 });
    if (npm) await writeFile(join(tools, 'npm'), `#!/bin/sh\necho the install ran >&2\n${npm}\n`, { mode: 0o755 });
    // No npm at all in the last one.
    const answer = await exec(process.execPath, [command, '--import', directory, '--allow-dirty', ...(json ? ['--json'] : [])], { env: { ...process.env, SP_BIN: join(tools, 'compiler'), PATH: npm ? `${tools}:${process.env.PATH}` : tools } }).catch((error) => error);
    if (npm !== 'exit 0') { assert.equal(answer.code, 1); assert.match(answer.stderr, /The app was converted, but npm install failed/); }
    if (json) { const report = JSON.parse(answer.stdout); assert.equal(report.status, 'imported'); assert.deepEqual(report.outside.files, ['nginx/site.conf']); assert.match(report.outside.text, /those pages are public/); }
    else assert.match(answer.stdout, /is now a SpacePress app[\s\S]*Not part of this import:[\s\S]*nginx\/site\.conf[\s\S]*Installing the packages/);
  }
});

test('a rejected MDX conversion keeps the compiler\'s own reason', async (t) => {
  const files = { 'node_modules/@mdx-js/mdx/package.json': '{ "main": "index.js" }', 'node_modules/@mdx-js/mdx/index.js': 'exports.compileSync = () => \'function _createMdxContent(props) { return <><iframe src="https://example.com" /></>; } export default function MDXContent(props = {}) { return <_createMdxContent {...props} />; }\';',
    'next.config.js': 'const withMDX = require("@next/mdx")(); module.exports = withMDX({ pageExtensions: ["tsx", "mdx"] });', 'app/note.mdx': '# A note\n\n<iframe src="https://example.com"></iframe>\n', 'app/page.tsx': 'import Note from "./note.mdx"; export default function Page() { return <Note />; }' };
  const directory = await app(t, files);
  const bin = join(directory, 'compiler');
  await writeFile(bin, '#!/bin/sh\necho \'{"diagnostics":[{"severity":"error","message":"SpacePress components don\\u0027t draw iframes","location":{"file":"sp/components/app/note.tsx","line":2}}]}\'\nexit 1\n', { mode: 0o755 });
  const answer = await exec(process.execPath, [command, '--import', directory, '--dry-run', '--json'], { env: { ...process.env, SP_BIN: bin } }).catch((error) => error);
  const report = JSON.parse(answer.stdout);
  assert.deepEqual(report.problems.map(({ at }) => at), ['app/note.mdx']);
  assert.match(report.problems[0].reason, /don't draw iframes/);
});

test('a page the compiler refuses keeps that reason when its package component can\'t become an island', async (t) => {
  const files = { 'node_modules/card/package.json': '{"name":"card","version":"1.0.0","main":"i.js","peerDependencies":{"react":"*"}}', 'node_modules/card/i.js': 'exports.Card = (p) => p.user.name;', 'app/page.tsx': 'import { Card } from "card"; const user = { name: "Ada", hash: "h" }; export default function P() { return <Card user={user} />; }' };
  const dry = async (file) => {
    const directory = await app(t, files);
    const bin = join(directory, 'compiler');
    await writeFile(bin, `#!/bin/sh\necho '{"diagnostics":[{"severity":"error","message":"no such value","location":{"file":"${file}","line":1}}]}'\nexit 1\n`, { mode: 0o755 });
    const answer = await exec(process.execPath, [command, '--import', directory, '--dry-run', '--json'], { env: { ...process.env, SP_BIN: bin } }).catch((error) => error);
    return JSON.parse(answer.stdout).problems.map(({ at, reason }) => `${at} ${reason}`);
  };
  assert.deepEqual(await dry('sp/app/page.tsx'), ['app/page.tsx no such value [sp/app/page.tsx:1]']);
  // When it is the package that can't be compiled, the way out is named too.
  const [first, second] = await dry('node_modules/card/i.js');
  assert.match(first, /^node_modules\/card\/i\.js no such value/);
  assert.match(second, /ran on the server, and an island would send all of its user/);
});

test('only server files the compiler refuses, and those that use them, run as JavaScript', async (t) => {
  const files = {
    'lib/seeds.ts': 'export const seeds = (text: string): any => JSON.parse(text);',
    'lib/tidy.ts': 'export const tidy = (text: string): string => text.trim();',
    'lib/names.ts': 'import { seeds } from "./seeds"; export const names = (text: string) => seeds(text).map((one: any) => one.name);',
    'app/note.tsx': '"use client"; export function Note({ text }: { text: string }) { return <b onClick={() => alert(JSON.parse(text))}>{text}</b>; }',
    'app/page.tsx': 'import { names } from "../lib/names"; import { tidy } from "../lib/tidy"; import { Note } from "./note"; export default function Page() { return <p>{names("[]").join(tidy(" , "))}<Note text="1" /></p>; }',
    'app/about/page.tsx': 'import { tidy } from "../../lib/tidy"; export default function Page() { return <p>{tidy(" x ")}</p>; }',
  };
  const run = async (always) => {
    const directory = await app(t, files);
    const bin = join(directory, 'compiler.mjs');
    // Stands in for the compiler: it refuses JSON.parse in typed code, and whatever `always` matches in any code.
    await writeFile(bin, `#!${process.execPath}
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
if (process.env.SP_FRONTEND_LOADED) writeFileSync(process.env.SP_FRONTEND_LOADED, "");
const root = process.argv[3]; const at = (name) => root + "/" + name;
const refused = process.argv[2] !== "check" ? [] : readdirSync(at("sp"), { recursive: true }).map((name) => "sp/" + name).filter((name) => /\\.tsx?$/.test(name)).filter((name) => { const text = readFileSync(at(name), "utf8"); return ${always}.test(text) || (!text.includes('"use client"') && text.includes("JSON.parse") && !text.startsWith('"use javascript";')); });
console.log(JSON.stringify({ diagnostics: refused.map((file) => ({ severity: "error", message: "not typed enough", location: { file, line: 1 } })) }));
process.exit(refused.length ? 1 : 0);
`, { mode: 0o755 });
    const answer = await exec(process.execPath, [command, '--import', directory, '--allow-dirty', '--no-install', '--json'], { env: { ...process.env, SP_BIN: bin } }).catch((error) => error);
    return { directory, report: JSON.parse(answer.stdout) };
  };
  const { directory, report } = await run('/nothing refused/');
  assert.equal(report.status, 'imported', JSON.stringify(report.problems));
  const made = await readdir(join(directory, 'sp'), { recursive: true });
  const loose = [];
  for (const name of made.filter((one) => /\.tsx?$/.test(one))) if (/^"use javascript";/.test(await readFile(join(directory, 'sp', name), 'utf8'))) loose.push(name);
  assert.deepEqual(loose.map((name) => name.replace(/^(components|lib)\//, '')).sort(), ['app/page.tsx', 'lib/names.ts', 'lib/seeds.ts']);
  assert.match(report.notes.map(({ reason }) => reason).join('\n'), /3 server files .* start with "use javascript"/);
  // What JavaScript can't express for PHP either is still refused, and nothing is written.
  const refused = await run('/seeds\\(text\\)\\.map/');
  assert.equal(refused.report.status, 'refused');
  assert.deepEqual(refused.report.problems.map(({ at, reason }) => [at, /^not typed enough/.test(reason)]), [['lib/names.ts', true]]);
  assert.equal(await readFile(join(refused.directory, 'lib/names.ts'), 'utf8'), files['lib/names.ts']);
});

test('only the image import changes when tsconfig.json names the browser stand-ins', async (t) => {
  const settings = '{\n  // ours\n  "compilerOptions": {\n    "strict": false,\n    "paths": {\n      "@parts/*": ["./parts/*"]\n    }\n  }\n}\n';
  const files = {
    'tsconfig.json': settings,
    'public/logo.svg': '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="18"/>',
    'parts/types.ts': 'export interface Props { label: string }',
    'parts/Hero.tsx': '"use client";\nimport React, { ButtonHTMLAttributes, useState } from "react";\nimport Link from "next/link";\nimport Image from "next/image";\nimport { Props } from "@parts/types";\nimport logo from "../public/logo.svg";\nexport function Hero({ label }: Props & ButtonHTMLAttributes<HTMLButtonElement>) { const [n] = useState(0); return <Link href="/start">{label}{n}<Image src={logo} alt="" /></Link>; }\n',
    'app/page.tsx': 'import { Hero } from "@parts/Hero"; import logo from "../public/logo.svg"; export default function Page() { return <main style={{ width: logo.width }}><Hero label="Hi" /></main>; }',
  };
  const state = plan(await app(t, files));
  assert.deepEqual(state.blocks, []);
  assert.equal(state.files.get('parts/Hero.tsx'), files['parts/Hero.tsx'].replace('logo.svg', 'logo.svg?meta'));
  assert.equal(state.files.get('tsconfig.json'), settings.replace('"paths": {\n', '"paths": {\n      "next/link": ["./src/spacepress/link.tsx"],\n      "next/image": ["./src/spacepress/image.tsx"],\n'));
  assert.ok(state.files.has('src/spacepress/link.tsx') && state.files.has('src/spacepress/image.tsx') && !state.files.has('src/spacepress/dynamic.tsx'));
  assert.match(state.files.get('spacepress.config.ts'), /reactApp: ?"next"/);
  assert.match(state.files.get('sp/app/page.tsx'), /logo\.svg\?meta"/);
});

test('an imported image keeps its size in server components', async (t) => {
  const state = plan(await app(t, {
    'public/logo.svg': '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="18"/>',
    'parts/pic.tsx': 'import Image, { type StaticImageData } from "next/image"; import logo from "../public/logo.svg"; export function Pic({ image, ...rest }: { image: StaticImageData; id: string }) { return <p><Image src={image} alt="" /><Image src={logo} alt="" {...rest} /><Image src={logo} width={5} alt="" {...rest} /></p>; }',
    'app/page.tsx': 'import { Pic } from "../parts/pic"; import logo from "../public/logo.svg"; export default function Page() { return <Pic image={logo} id="i" />; }',
  }));
  assert.deepEqual(state.blocks, []);
  const text = state.files.get('sp/components/parts/pic.tsx');
  assert.match(text, /type StaticImageData = \{ src: string; width: number; height: number \};/);
  assert.match(text, /<img src=\{logo\.src\} width=\{logo\.width\} height=\{logo\.height\} alt="" \{\.\.\.rest\} \/><img src=\{logo\.src\} width=\{5\} alt="" \{\.\.\.rest\} \/>/);
});

test('settings a tsconfig.json extends count', async (t) => {
  // A name from the settings above finds the file too, and with it a server action.
  const action = await app(t, { 'tsconfig.json': '{"extends":"./config/base.json"}', 'config/base.json': '{"compilerOptions":{"paths":{"~/*":["../*"]}}}', 'lib/act.ts': '"use server"; export async function save() { return "SECRETACTION"; }', 'parts/menu.tsx': '"use client"; import { save } from "~/lib/act"; export function Menu() { return <button onClick={() => save()}>x</button>; }', 'app/page.tsx': 'import { Menu } from "../parts/menu"; export default function Page() { return <Menu />; }' });
  assert.match(reasons(plan(action)), /lib\/act\.ts:1 browser code calls this "use server" module/);
  const shared = await app(t, { 'tsconfig.json': '{"extends":["shared","./more"]}', 'node_modules/shared/package.json': '{"main":"index.js"}', 'node_modules/shared/index.js': 'module.exports = 1;', 'node_modules/shared/tsconfig.json': '{"compilerOptions":{"jsxImportSource":"other"}}', 'more.json': '{"compilerOptions":{"paths":{"~/*":["${configDir}/parts/*"]}}}', 'parts/menu.tsx': '"use client"; export function Menu() { return <p>x</p>; }', 'app/page.tsx': 'import { Menu } from "~/menu"; export default function Page() { return <Menu />; }' });
  const both = plan(shared);
  assert.deepEqual(both.blocks, []);
  assert.match(both.files.get('parts/menu.tsx'), /@jsxImportSource other/);
  // Settings above the app can give the app's own folder, by its path from there, or one beside it.
  const above = await mkdtemp(join(tmpdir(), 'spacepress-import-above-'));
  t.after(() => rm(above, { recursive: true, force: true }));
  const beside = async (base, name, lib = 'lib', use = 'db') => {
    const web = await app(t, { 'tsconfig.json': '{"extends":"../tsconfig.base.json"}', 'lib/db.ts': 'import fs from "node:fs"; export class Db {} export const db = () => fs.readFileSync("k", "utf8");', 'parts/menu.tsx': `"use client"; import { Db, db } from "${name}"; export function Menu({ d }: { d?: Db }) { return <p>{String(${use})}</p>; }`, 'app/page.tsx': 'import { Menu } from "../parts/menu"; export default function Page() { return <Menu />; }' });
    await rm(join(above, 'web'), { recursive: true, force: true });
    await cp(web, join(above, 'web'), { recursive: true });
    await mkdir(join(above, 'packages/db'), { recursive: true });
    await writeFile(join(above, 'packages/db/index.ts'), 'export class Db {} export const db = 1;');
    await writeFile(join(above, 'tsconfig.base.json'), JSON.stringify({ compilerOptions: base }));
    return reasons(plan(join(above, 'web')));
  };
  assert.match(await beside({ paths: { '@lib/*': ['./web/lib/*'] } }, '@lib/db'), /lib\/db\.ts:1 browser code reaches this file, which uses node:fs/);
  assert.match(await beside({ baseUrl: '.' }, 'web/lib/db'), /lib\/db\.ts:1 browser code reaches this file, which uses node:fs/);
  assert.match(await beside({ paths: { '@db': ['./packages/db/index.ts'] } }, '@db'), /parts\/menu\.tsx:1 @db is \.\.\/packages\/db\/index\.ts, outside this app's folder/);
  assert.equal(await beside({ paths: { '@db': ['./packages/db'] } }, '@db', undefined, 'd'), '');
  // Stand-ins are named from the folder that `paths` start at.
  const inherited = plan(await app(t, { 'tsconfig.json': '{"extends":"./config/base.json","compilerOptions":{"paths":{"#/*":["./*"]}}}', 'config/base.json': '{"compilerOptions":{"baseUrl":"../src"}}', 'src/a.ts': 'export const a = 1;', 'app/page.tsx': 'import { Menu } from "./menu"; export default function Page() { return <Menu />; }', 'app/menu.tsx': '"use client"; import Link from "next/link"; import { a } from "#/a"; export function Menu() { return <Link href="/">{a}</Link>; }' }));
  assert.deepEqual(inherited.blocks, []);
  assert.match(inherited.files.get('tsconfig.json'), /"next\/link": \["\.\/spacepress\/link\.tsx"\]/);
});

test('`@/` stays only where the build reads it the same way', async (t) => {
  const menu = async (paths, folder) => { const text = '"use client"; import { w } from "@/lib/w"; export function Menu() { return <p>{w}</p>; }'; const state = plan(await app(t, { 'tsconfig.json': JSON.stringify({ compilerOptions: { paths } }), [`${folder}lib/w.ts`]: 'export const w = 1;', 'parts/menu.tsx': text, 'app/page.tsx': 'import { Menu } from "../parts/menu"; export default function Page() { return <Menu />; }' })); assert.deepEqual(state.blocks, []); return /from "([^"]+)"/.exec(state.files.get('parts/menu.tsx') ?? text)[1]; };
  assert.equal(await menu({ '@/*': ['./*'] }, ''), '@/lib/w');
  assert.equal(await menu({ '@/*': ['./src/*'] }, 'src/'), '@/lib/w');
  assert.equal(await menu({ '@/*': ['./code/*'] }, 'code/'), '../code/lib/w');
  assert.equal(await menu({ '@/*': ['./src/*', './*'] }, ''), '../lib/w');
  assert.equal(await menu({ '@/lib/*': ['./lib/*'] }, ''), '../lib/w');
});

test('code the build bundled and the import never checked stops the import', async (t) => {
  const page = 'import { Menu } from "../parts/menu"; export default function Page() { return <Menu />; }';
  const state = plan(await app(t, { 'lib/db.ts': 'export class Db {}', 'lib/list.json': '[1]', 'lib/keys.json': '{}', 'parts/menu.tsx': '"use client"; import Link from "next/link"; import { Db } from "../lib/db"; import list from "../lib/list.json"; export function Menu({ db }: { db?: Db }) { return <Link href="/">{list.length}{String(db)}</Link>; }', 'app/page.tsx': page }));
  const at = (state, ...files) => strangers(state, '/stage', files.map((file) => `/stage/${file}`).join('\n'))?.at;
  assert.equal(at(state, 'parts/menu.tsx', 'lib/list.json', 'sp/components/islands/menu-island.tsx', 'src/spacepress/link.tsx', 'node_modules/react/index.js', 'public/spacepress-islands.x/entries/menu.mjs', 'app/logo.svg'), undefined);
  for (const file of ['lib/db.ts', 'lib/keys.json', 'sp/server.ts', 'sp/app/page.tsx']) assert.equal(at(state, 'parts/menu.tsx', file), file);
  assert.match(strangers(state, '/stage', undefined).reason, /doesn't say which files it bundled/);
  // A data file moves with its page, and a pattern names many files, which are checked too.
  const moved = plan(await app(t, { 'app/layout.tsx': layout, 'app/page.tsx': 'export default function Page() { return <p>x</p>; }', 'pages/old.tsx': 'import data from "./data.json"; export default function Old() { return <p>{data.length}</p>; }', 'pages/data.json': '[1]' }));
  assert.deepEqual(moved.blocks, []);
  assert.equal(at(moved, 'src/pages/old.tsx', 'src/pages/data.json'), undefined);
  const many = (extra) => app(t, { 'parts/lang/en.json': '{}', 'parts/keys.json': '{}', 'parts/views/a.tsx': 'import Link from "next/link"; export default function A() { return <Link href="/">a</Link>; }', 'parts/views/server.ts': 'import fs from "node:fs"; export const key = () => fs.readFileSync("k", "utf8");', 'parts/menu.tsx': '"use client"; export function Menu({ l }: { l?: string }) { void import(`./lang/${l}.json`); void import(`./views/${l}.tsx`); return <p>x</p>; }', 'app/page.tsx': page, ...extra });
  const root = await many({});
  const varied = plan(root);
  assert.deepEqual(varied.blocks, []);
  assert.equal(at(varied, 'parts/lang/en.json'), undefined);
  assert.equal(at(varied, 'parts/keys.json'), 'parts/keys.json');
  // Which of the files a pattern may name the build loads, only the build says. Those are browser code from then on.
  assert.deepEqual(strangers(varied, '/stage', '/stage/parts/lang/en.json\n/stage/parts/views/a.tsx').follow, ['parts/views/a.tsx']);
  const again = (root, ...names) => plan(root, { named: new Set(names) });
  const followed = again(root, 'parts/views/a.tsx');
  assert.deepEqual(followed.blocks, []);
  assert.equal(at(followed, 'parts/views/a.tsx', 'src/spacepress/link.tsx'), undefined);
  const wide = await many({ 'parts/menu.tsx': '"use client"; export function Menu({ l }: { l?: string }) { void import(`./views/${l}.ts`); void import.meta.glob(["./lang/*.json", "!./lang/x.json"]); return <p>x</p>; }' });
  assert.deepEqual(plan(wide).blocks, []);
  assert.equal(at(plan(wide), 'parts/lang/en.json'), undefined);
  assert.match(reasons(again(wide, 'parts/views/server.ts')), /parts\/views\/server\.ts:1 browser code reaches this file, which uses node:fs/);
  // A page that moves would look for the file in another folder. Its loader stays on the server, so that one doesn't count.
  const paged = (body) => app(t, { 'pages/lang/en.json': '{}', 'pages/old.tsx': body });
  assert.match(reasons(plan(await paged('export default function Old({ l }: any) { void import(`./lang/${l}.json`); return <p>x</p>; }'))), /pages\/old\.tsx:1 this works out which file to load/);
  assert.doesNotMatch(reasons(plan(await paged('export default function Old() { return <p>x</p>; } export async function getStaticProps({ locale }: any) { return { props: { a: (await import(`./lang/${locale}.json`)).default } }; }'))), /this works out which file to load|browser code/);
  // CommonJS files are code too.
  const common = (text) => app(t, { 'lib/db.cjs': text, 'parts/menu.tsx': '"use client"; import db from "../lib/db.cjs"; export function Menu() { return <p>{String(db)}</p>; }', 'app/page.tsx': page });
  const plain = plan(await common('module.exports = 1;'));
  assert.deepEqual(plain.blocks, []);
  assert.equal(at(plain, 'lib/db.cjs'), undefined);
  assert.match(reasons(plan(await common('module.exports = require("node:fs");'))), /lib\/db\.cjs:1 browser code loads this with require\(\)/);
  const secret = plan(await common('module.exports = process.env.SECRET_KEY;'));
  assert.doesNotMatch(secret.files.get('lib/db.cjs'), /SECRET_KEY/);
  assert.deepEqual(plan(await common('if (!globalThis.x) return; module.exports = 010;')).blocks, []);
  // A file given to visitors by its address is checked too, however that address is written.
  for (const address of ['"../lib/db.cjs"', '`../lib/db.cjs`', '"../lib/db.cjs?v=1"']) assert.match(reasons(plan(await app(t, { 'lib/db.cjs': 'module.exports = require("node:fs");', 'parts/menu.tsx': `"use client"; export function Menu() { return <p>{String(new URL(${address}, import.meta.url))}</p>; }`, 'app/page.tsx': page }))), /lib\/db\.cjs:1 browser code loads this with require/, address);
  assert.match(reasons(plan(await app(t, { 'lib/k.ts': 'import fs = require("node:fs"); export const k = () => fs.readFileSync("k", "utf8");', 'parts/menu.tsx': '"use client"; import { k } from "../lib/k"; export function Menu() { return <p>{k()}</p>; }', 'app/page.tsx': page }))), /lib\/k\.ts:1 browser code loads this with require/);
  const linked = async (address, more = {}) => plan(await app(t, { 'tsconfig.json': '{"compilerOptions":{"paths":{"@/*":["./*"]}}}', 'lib/w.ts': 'export const w = 1;', 'lib/d.json': '{}', 'parts/menu.tsx': `"use client"; export function Menu() { return <p>{String(new URL(${address}))}</p>; }`, 'app/page.tsx': page, ...more }));
  for (const address of ['"../lib/w", import.meta.url', '"/lib/w.ts", import.meta.url', '"@/lib/w.ts", import.meta.url', '"../lib/w?inline", import.meta.url as string']) assert.match(reasons(await linked(address)), /parts\/menu\.tsx:1 the browser gets lib\/w\.ts by this address/, address);
  for (const address of ['"../lib/w.ts", import.meta.url as string', '"https://a.test/lib/w.ts", import.meta.url', '"/nothing/here", import.meta.url', '"#x", import.meta.url', '"?a=1", import.meta.url', '"../lib/d.json", import.meta.url']) assert.deepEqual((await linked(address)).blocks, [], address);
  assert.equal(at(await linked('"../lib/w.ts", import.meta.url as string'), 'lib/w.ts'), undefined);
  assert.equal(at(await linked('"../lib/d.json", import.meta.url'), 'lib/d.json'), undefined);
  // A type taken with require() is gone from the build.
  assert.deepEqual((await linked('"#x", import.meta.url', { 'parts/menu.tsx': '"use client"; import db = require("../lib/db"); export function Menu({ d }: { d?: db.Db }) { return <p>{String(d)}</p>; }', 'lib/db.ts': 'export class Db {}' })).blocks, []);
  // Two pages share a file, one of them only on the server. It goes with the page that moves.
  const shared = plan(await app(t, { 'pages/lang/en.json': '{}', 'pages/a.tsx': 'import en from "./lang/en.json"; export default function A() { return <p>{String(en)}</p>; }', 'pages/b.tsx': 'export default function B() { return <p>x</p>; } export async function getStaticProps({ locale }: any) { return { props: { a: (await import(`./lang/${locale}.json`)).default } }; }' }));
  assert.deepEqual(shared.blocks, []);
  assert.ok(shared.remove.includes('pages/lang/en.json') && shared.copies.get('src/pages/lang/en.json') === 'pages/lang/en.json', shared.remove.join());
  // What a followed file imports is unknown until that file is checked, so the followed ones come first.
  const chain = await many({ 'parts/views/a.tsx': 'import { f } from "../../lib/f"; export default function A() { return <p>{f}</p>; }', 'lib/f.ts': 'export const f = 1;', 'lib/g.ts': 'export const g = 1;' });
  assert.deepEqual(strangers(plan(chain), '/stage', '/stage/lib/f.ts\n/stage/lib/g.ts\n/stage/parts/views/a.tsx').follow, ['parts/views/a.tsx']);
  assert.equal(at(again(chain, 'parts/views/a.tsx'), 'lib/f.ts', 'parts/views/a.tsx'), undefined);
  assert.equal(at(again(chain, 'parts/views/a.tsx'), 'lib/f.ts', 'parts/views/a.tsx', 'lib/g.ts'), 'lib/g.ts');
  // A file that becomes JSX in its own folder keeps its patterns.
  assert.deepEqual(plan(await app(t, { 'parts/lang/en.json': '{}', 'parts/menu.js': '"use client"; export function Menu({ l }) { void import(`./lang/${l}.json`); return <p>x</p>; }', 'app/page.tsx': page })).blocks, []);
  // The import writes this browser code itself.
  const active = plan(await app(t, { 'src/routes/__root.tsx': 'import { createRootRoute, HeadContent, Link, Outlet, Scripts } from "@tanstack/react-router"; export const Route = createRootRoute({ component: Root }); function Root() { return <html><head><HeadContent /></head><body><Link to="/" activeProps={{ className: "font-bold" }}>Home</Link><Outlet /><Scripts /></body></html>; }', 'src/routes/index.tsx': 'import { createFileRoute } from "@tanstack/react-router"; export const Route = createFileRoute("/")({ component: () => <p>x</p> });' }, start));
  assert.deepEqual(active.blocks, []);
  assert.ok(active.files.has('sp/app/active-links.client.ts'));
  assert.equal(at(active, 'sp/app/active-links.client.ts'), undefined);
  assert.equal(at(active, 'sp/components/lib/db.client.ts'), 'sp/components/lib/db.client.ts');
});

test('only an explicitly suppressed current year keeps its server text when React redraws it', async (t) => {
  const state = plan(await app(t, {
    'app/page.tsx': `"use client";
      const ServerYear = 2020;
      function Local({Date}) { return <span suppressHydrationWarning>{new Date().getFullYear()}</span>; }
      export default function Page() { return <>
        <span suppressHydrationWarning={true}>{new Date().getFullYear()}</span>
        <span suppressHydrationWarning={false}>{new Date().getFullYear()}</span>
        <span suppressHydrationWarning>{new Date(ServerYear).getFullYear()}</span>
        <span suppressHydrationWarning>Since {new Date().getFullYear()}</span>
        <title suppressHydrationWarning>{new Date().getFullYear()}</title>
        <textarea suppressHydrationWarning>{new Date().getFullYear()}</textarea>
        <style suppressHydrationWarning>{new Date().getFullYear()}</style>
        <script suppressHydrationWarning>{new Date().getFullYear()}</script>
        <option suppressHydrationWarning>{new Date().getFullYear()}</option>
        <Local Date={Date} />
      </>; }`,
  }));
  assert.deepEqual(state.blocks, []);
  const page = state.browser.get('app/page.tsx');
  assert.equal(page.match(/data-sp-year="/g)?.length, 1);
  assert.match(page, /suppressHydrationWarning=\{true\} data-sp-year="([0-9-]+)">\{<ServerYear_ marker="\1" \/>/);
});

test('a Next.js server link formats a fixed URL object without losing its query, fragment or download', async (t) => {
  const page = (href) => `import Link from "next/link"; export default function Home() { return <Link href={${href}}>Open</Link>; }`;
  const state = plan(await app(t, {
    'app/page.tsx': page('{ pathname: "/about", query: { tag: ["a & b", "c"], page: 2, open: false }, hash: "map" }'),
    'app/about/page.tsx': page('{ pathname: "/map.svg", hash: "#ridge" }'),
    'app/find/page.tsx': page('{ pathname: "/about", search: "?q=hill#2#3", query: { q: "river" }, hash: "#view" }'),
    'app/files/page.tsx': `import Link from "next/link"; export default function Files() { return <Link href='/map.svg'>Map</Link>; }`,
    'public/map.svg': '<svg />',
  }));
  assert.deepEqual(state.blocks, []);
  assert.match(state.files.get('sp/app/page.tsx'), /<Link href=\{"\/about\?tag=a\+%26\+b&tag=c&page=2&open=false#map"\}>/);
  assert.match(state.files.get('sp/app/about/page.tsx'), /<a href=\{"\/map.svg#ridge"\}>/);
  assert.match(state.files.get('sp/app/find/page.tsx'), /<Link href=\{"\/about\?q=hill%232#3#view"\}>/);
  assert.match(state.files.get('sp/app/files/page.tsx'), /<a href='\/map.svg'>/);
  for (const href of ['{ pathname: "/about", query: { tag: process.env.TAG } }', '{ hostname: "other.example", pathname: "/about" }']) {
    await refuses(t, { 'app/page.tsx': page(href) }, /write this link's href/);
  }
});

test('a link on a server page keeps what SpacePress\'s own Link takes, and is a plain one otherwise', async (t) => {
  const page = (props) => app(t, { 'app/page.tsx': `import Link from "next/link"; export default function Page() { return <Link href="/" ${props}>x</Link>; }` });
  for (const [props, expected] of [['aria-label="Home"', /<Link href="\/" aria-label="Home">x<\/Link>/], ['aria-label={"Home " + 1}', /<Link href="\/" aria-label=\{"Home " \+ 1\}>x<\/Link>/], ['aria-hidden="true"', /<a href="\/" aria-hidden="true">x<\/a>/]]) {
    const state = plan(await page(props));
    assert.deepEqual(state.blocks, []);
    assert.match(state.files.get('sp/app/page.tsx'), expected);
  }
});
