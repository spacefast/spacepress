import assert from 'node:assert/strict';
import { stripTypeScriptTypes } from 'node:module';
import { pathToFileURL } from 'node:url';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { apply, undo } from '../lib/import/apply.mjs';
import { plan } from '../lib/import/index.mjs';

const home = (functions, click) => `import { createFileRoute } from '@tanstack/react-router';
import { createServerFn as server } from '@tanstack/react-start';
${functions}
export const Route = createFileRoute('/')({ component: Home });
function Home() { return <button onClick={async () => { ${click} }}>Check</button>; }`;

async function app(t, source) {
  const root = await mkdtemp(join(tmpdir(), 'start-functions-'));
  t.after(() => rm(root, { force: true, recursive: true }));
  await mkdir(join(root, 'src/routes'), { recursive: true });
  const dependencies = { '@tanstack/react-router': '1', '@tanstack/react-start': '1', react: '19', 'react-dom': '19' };
  await writeFile(join(root, 'package.json'), JSON.stringify({ name: 'demo', type: 'module', dependencies }));
  await writeFile(join(root, 'src/routes/__root.tsx'), `import { createRootRoute, Outlet } from '@tanstack/react-router';
export const Route = createRootRoute({ component: Root });
function Root() { return <html><body><Outlet /></body></html>; }`);
  await writeFile(join(root, 'src/routes/index.tsx'), source);
  return root;
}

test('a route calls typed SpacePress actions and can undo the conversion', async (t) => {
  const source = `import { createFileRoute } from '@tanstack/react-router';
import { createServerFn as server } from '@tanstack/react-start';
const read = server({ method: "GET" }).handler(async () => ({ color: "  Blue  " }));
const normalize = server({ method: "POST" }).inputValidator((s: string) => s)
  .handler(async ({ data }) => ({ label: data.trim() }));
const double = server().validator((n: number) => n).handler(({ data: value }) => value * 2);
export const Route = createFileRoute('/')({ component: Home });
function useResult() {
  return async () => [await normalize({ data: (await read()).color }), await double({ data: 6 })];
}
function Home() { return useResult(); }`;
  const root = await app(t, source);
  const state = plan(root);
  assert.deepEqual(state.blocks, []);
  await apply(state, root);
  // Execute both sides of the conversion with an in-process transport. The island must
  // call the generated client with the same input shape that its server action reads.
  const write = async (path, code) => writeFile(join(root, path), code);
  await mkdir(join(root, 'node_modules/spacepress'), { recursive: true });
  await mkdir(join(root, 'sp/_generated/client'), { recursive: true });
  await write('node_modules/spacepress/package.json', '{"type":"module","exports":"./index.js"}');
  await write('node_modules/spacepress/index.js', `
export const f = { text: () => 'string', number: () => 'number' };
const action = (kind) => (options, handler) => Object.assign((input) => handler({}, input), { kind, options });
export const query = action('query'), mutation = action('mutation');`);
  await write('sp/server.mjs', stripTypeScriptTypes(state.files.get('sp/server.ts')));
  await write('sp/_generated/client/index', 'import * as actions from "../../server.mjs"; export const createClient = () => ({ actions });');
  await write('src/routes/home.mjs', stripTypeScriptTypes(state.files.get('src/routes/index.tsx')));
  const { Home } = await import(pathToFileURL(join(root, 'src/routes/home.mjs')));
  const actions = await import(pathToFileURL(join(root, 'sp/server.mjs')));
  assert.deepEqual(await Home()(), [{ label: 'Blue' }, 12]);
  assert.equal(actions.read.kind, 'query');
  assert.equal(actions.normalize.kind, 'mutation');
  assert.deepEqual(actions.normalize.options, { access: 'anyone', agents: false, input: { data: 'string' } });
  assert.deepEqual(actions.double.options.input, { data: 'number' });
  await undo(root);
  assert.equal(await readFile(join(root, 'src/routes/index.tsx'), 'utf8'), source);
});

test('server functions needing context, custom validation or nonstandard calls stay blocked', async (t) => {
  for (const [fn, call] of [
    ['server().middleware([check]).handler(async () => 1)', 'read()'],
    ['server().validator((s: string) => s.trim()).handler(({data}) => data)', 'read({data: "ok"})'],
    ['server().handler(async () => process.env.PRIVATE)', 'read()'],
    ['server().handler(async () => fetch(url))', 'read()'],
    ['server().handler(async () => fetch("https://example.test/"))', 'read()'],
    ['server().handler(async () => ++counter)', 'read()'],
    ['server().handler(async ({context}) => context.user)', 'read()'],
    ['server().handler(async () => 1)', 'read({headers: {}})'],
    ['server().handler(async () => 1)', 'pass(read)'],
  ]) {
    const state = plan(await app(t, home(`const read = ${fn};`, call)));
    assert.match(state.blocks.map(({ reason }) => reason).join('\n'), /the browser calls read\(\), a server function/);
    assert.equal(state.files.has('sp/server.ts'), false);
  }
});

test('a route guard, loader or middleware prevents importing a new public action', async (t) => {
  const page = home('const clock = server().handler(async () => Date.now());', 'await clock()');
  for (const guard of ['beforeLoad: () => checkUser()', 'loader: () => checkUser()']) {
    const state = plan(await app(t, page.replace('component: Home', `component: Home, ${guard}`)));
    assert.match(state.blocks.map(({ reason }) => reason).join('\n'), /the browser calls clock\(\), a server function/);
    assert.equal(state.files.has('sp/server.ts'), false);
  }
  const root = await app(t, page);
  await writeFile(join(root, 'src/start.ts'), 'export const start = createStart(() => ({ functionMiddleware: [guard] }));');
  const state = plan(root);
  assert.match(state.blocks.map(({ reason }) => reason).join('\n'), /handles every request/);
});
