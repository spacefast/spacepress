import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { buildFrontend, rebuildFrontend, serveFrontend } from '../src/index.mjs';
import { serveWordPress } from './helpers.mjs';

const command = fileURLToPath(new URL('../bin/spacepress-frontend.mjs', import.meta.url));

async function fixture(t) {
  const project = await mkdtemp(fileURLToPath(new URL('../test/.frontend-', import.meta.url)));
  t.after(() => rm(project, { recursive: true, force: true }));
  for (const directory of ['browser', 'src', 'sp/app']) {
    await mkdir(path.join(project, directory), { recursive: true });
  }
  return project;
}

test('a Vite app can opt into browser plugins and VITE_ settings without loading the old server or private settings', async (t) => {
  const root = await fixture(t);
  const old = process.env.SP_FRONTEND_REACT_APP;
  t.after(() => { if (old === undefined) delete process.env.SP_FRONTEND_REACT_APP; else process.env.SP_FRONTEND_REACT_APP = old; });
  process.env.SP_FRONTEND_REACT_APP = 'vite';
  await writeFile(path.join(root, 'vite.config.ts'), 'throw new Error("old server config");');
  await writeFile(path.join(root, 'spacepress.vite.ts'), 'export default { resolve: { alias: { label: "/src/label.ts" } } };');
  await writeFile(path.join(root, '.env'), 'VITE_EXAMPLE_TITLE=sample\nINTERNAL_TITLE=private\n');
  await writeFile(path.join(root, 'src/label.ts'), 'export const label = "title";');
  await writeFile(path.join(root, 'browser/index.ts'), 'import { label } from "label"; globalThis.settings = [label, import.meta.env.VITE_EXAMPLE_TITLE, import.meta.env.INTERNAL_TITLE];');
  const { main } = await buildFrontend({ root, entries: { main: 'browser/index.ts' } });
  const result = execFileSync(process.execPath, ['--input-type=module', '-e', 'await import(process.argv[1]); console.log(JSON.stringify(globalThis.settings));', path.join(root, 'public', main.scripts[0])]);
  assert.deepEqual(JSON.parse(result), ['title', 'sample', null]);
  await writeFile(path.join(root, 'spacepress.vite.ts'), 'export default { envPrefix: ["INTERNAL_"] };');
  await assert.rejects(buildFrontend({ root, entries: { main: 'browser/index.ts' } }), /only the VITE_/);
});

test('a linked React component shares the Vite app’s mapped navigation module', async (t) => {
  const root = await fixture(t);
  const shared = await fixture(t);
  const old = process.env.SP_FRONTEND_REACT_APP;
  t.after(() => { if (old === undefined) delete process.env.SP_FRONTEND_REACT_APP; else process.env.SP_FRONTEND_REACT_APP = old; });
  process.env.SP_FRONTEND_REACT_APP = 'vite';
  await writeFile(path.join(root, 'tsconfig.json'), JSON.stringify({ compilerOptions: { paths: { '@tanstack/react-router': ['./src/navigation'] } } }));
  await writeFile(path.join(root, 'src/navigation.jsx'), 'export const context = {};');
  await writeFile(path.join(shared, 'src/widget.ts'), 'export { context } from "@tanstack/react-router";');
  await writeFile(path.join(root, 'browser/index.ts'), `import { context } from "../src/navigation"; import { context as linked } from ${JSON.stringify(path.join(shared, 'src/widget.ts'))}; globalThis.shared = linked === context;`);
  const { main } = await buildFrontend({ root, entries: { main: 'browser/index.ts' } });
  const result = execFileSync(process.execPath, ['--input-type=module', '-e', 'await import(process.argv[1]); console.log(globalThis.shared);', path.join(root, 'public', main.scripts[0])]);
  assert.equal(result.toString().trim(), 'true');
});

test('old Solid entries cannot silently rebuild as React', async (t) => {
  const root = await fixture(t);
  const frameworks = { solid: ['browser/*.tsx'] };
  const source = 'browser/index.tsx';
  await writeFile(path.join(root, source), 'export default <button />;');
  const message = /remove frameworks\.solid and rerun buildFrontend/;
  await assert.rejects(buildFrontend({ root, entries: { main: source }, frameworks }), message);
  await mkdir(path.join(root, '.sp'));
  const record = { entries: { main: { source } }, frameworks };
  await writeFile(path.join(root, '.sp/frontend-dev.json'), JSON.stringify(record));
  await assert.rejects(rebuildFrontend({ root }), message);
  await assert.rejects(serveFrontend({
    root, ...record, host: '127.0.0.1', site: 'http://127.0.0.1:8881',
    reach: async ({ port }) => `http://127.0.0.1:${port}`,
  }), message);
});

test('builds browser entries and native Tailwind utilities with route-level assets', async (t) => {
  const root = await fixture(t);
  const file = (name, content) => writeFile(path.join(root, name), content);
  await file('sp/app/page.tsx', '<main className="text-[19px]" />');
  await file('browser/site.css', '@import "tailwindcss" source(none);\n@source "../sp/app";');
  await file('src/label.ts', 'export const label = "from the alias";');
  await file('browser/index.ts', 'import "./site.css";\nimport { label } from "@/label";\ndocument.title = label;');
  await file('browser/other.ts', 'document.title = "other route";');
  await file('browser/style-only.css', '.standalone { color: red; }');

  const entries = { main: 'browser/index.ts', other: 'browser/other.ts', style: 'browser/style-only.css' };
  const first = await buildFrontend({ root, entries });
  assert.deepEqual(first.main.links.map(({ rel }) => rel), ['stylesheet', 'modulepreload']);
  assert.deepEqual(first.other.links.map(({ rel }) => rel), ['modulepreload']);
  assert.deepEqual(first.style.scripts, []);
  assert.equal(first.style.links.length, 1);

  const asset = (url) => path.join(root, 'public', url);
  assert.match(await readFile(asset(first.main.links[1].href), 'utf8'), /from the alias/);
  assert.match(await readFile(asset(first.main.links[0].href), 'utf8'), /font-size:19px/);
  const immutable = JSON.parse(await readFile(path.join(root, 'public/spacepress-assets/.spacepress-immutable.json'), 'utf8'));
  assert.equal(immutable.version, 1);
  for (const url of [first.main.scripts[0], first.main.links[0].href, first.main.links[1].href, first.style.links[0].href]) {
    assert.ok(immutable.files.includes(url.replace(/^\/spacepress-assets\//, '')), `missing ${url} from .spacepress-immutable.json`);
  }
  const metadata = 'sp/_generated/frontend.ts';
  const generated = await readFile(path.join(root, metadata), 'utf8');
  const crlf = generated.replaceAll('\n', '\r\n');
  for (const rewritten of [crlf, `\uFEFF${generated}`, `\uFEFF${crlf}`]) {
    await file(metadata, rewritten);
    assert.deepEqual(await buildFrontend({ root, entries }), first);
    assert.equal(await readFile(path.join(root, metadata), 'utf8'), generated);
  }

  await file('browser/index.ts', 'import "./site.css";\ndocument.title = "new version";');
  const second = await buildFrontend({ root, entries });
  assert.notEqual(second.main.scripts[0], first.main.scripts[0]);
  await assert.rejects(readFile(asset(first.main.scripts[0])), { code: 'ENOENT' });
  assert.equal(second.other.scripts[0], first.other.scripts[0]);
});

test('preloads shared static imports for each entry and leaves dynamic imports on demand', async (t) => {
  const root = await fixture(t);
  const file = (name, content) => writeFile(path.join(root, 'browser', name), content);
  await file('shared.ts', 'export const label = document.title;');
  await file('lazy.ts', 'document.title = "lazy";');
  await file('main.ts', 'import { label } from "./shared"; document.title = label + " main"; onclick = () => import("./lazy");');
  await file('other.ts', 'import { label } from "./shared"; document.title = label + " other";');
  const { main, other } = await buildFrontend({ root, entries: { main: 'browser/main.ts', other: 'browser/other.ts' } });
  const emitted = await readdir(path.join(root, 'public/spacepress-assets/assets'));
  const asset = (name) => {
    const files = emitted.filter((file) => file.startsWith(name + '-') && file.endsWith('.js'));
    assert.equal(files.length, 1, JSON.stringify(emitted));
    return '/spacepress-assets/assets/' + files[0];
  };
  const shared = asset('shared');
  const lazy = asset('lazy');
  for (const [name, entry] of Object.entries({ main, other })) {
    const urls = entry.links.filter(({ rel }) => rel === 'modulepreload').map(({ href }) => href);
    assert.equal(urls[0], asset(name));
    assert.deepEqual(urls.slice(1), [shared]);
    assert.ok(!urls.includes(lazy));
  }
});

test('a build stopped before it cleaned up does not block the next one', async (t) => {
  const root = await fixture(t);
  await writeFile(path.join(root, 'browser/index.ts'), 'document.title = "after";');
  const generated = path.join(root, 'sp/_generated');
  await mkdir(generated);
  // What Ctrl+C left: the lock directory 0.1.0 made, and its staging directories.
  const lock = path.join(generated, '.spacepress-assets-lock');
  await mkdir(lock);
  await mkdir(path.join(generated, '.frontend-abc123/assets'), { recursive: true });
  await mkdir(path.join(generated, '.spacepress-assets-build-def456/assets'), { recursive: true });
  // A staging directory that holds the previous build it could not put back is kept.
  await mkdir(path.join(generated, '.spacepress-assets-build-ghi789/previous'), { recursive: true });
  assert.equal((await buildFrontend({ root })).main.scripts.length, 1);
  assert.deepEqual((await readdir(generated)).sort(), ['.spacepress-assets-build-ghi789', 'frontend.ts']);

  // A lock naming a process that has exited, and the file such a process wrote before linking it.
  const exited = spawn(process.execPath, ['-e', '']);
  await once(exited, 'exit');
  await writeFile(lock, `${exited.pid}\n`);
  const scratch = `.spacepress-assets-lock-${exited.pid}-0000`;
  await writeFile(path.join(generated, scratch), `${exited.pid}\n`);
  await buildFrontend({ root });
  await assert.rejects(readFile(lock), { code: 'ENOENT' });
  assert.ok(!(await readdir(generated)).includes(scratch));

  // A lock a running process holds still refuses a second build, and is left in place.
  await writeFile(lock, `${process.pid}\n`);
  await assert.rejects(buildFrontend({ root }), /Frontend build already running \(process \d+\)/);
  assert.equal(await readFile(lock, 'utf8'), `${process.pid}\n`);
  await rm(lock);

  // Builds that start together over one stale lock: one runs at a time, and every build either
  // finishes or is refused while another runs. None removes a lock another one holds.
  await writeFile(lock, `${exited.pid}\n`);
  const results = await Promise.all(Array.from({ length: 4 }, async () => {
    const child = spawn(process.execPath, [command, root], { stdio: ['ignore', 'ignore', 'pipe'] });
    let stderr = '';
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    const [code] = await once(child, 'exit');
    return { code, stderr };
  }));
  assert.ok(results.some(({ code }) => code === 0), JSON.stringify(results));
  for (const { code, stderr } of results) {
    assert.ok(code === 0 || /Frontend build already running/.test(stderr), stderr);
  }
  await assert.rejects(readFile(lock), { code: 'ENOENT' });
  assert.deepEqual((await readdir(generated)).sort(), ['.spacepress-assets-build-ghi789', 'frontend.ts']);
});

test('page imports preserve Node entries and their framework options across edits', async (t) => {
  const root = await fixture(t);
  const file = (name, contents) => writeFile(path.join(root, 'browser', name), contents);
  await file('App.vue', '<template><strong>Original</strong></template>');
  await file('site.ts', 'import App from "./App.vue"; globalThis.app = App;');
  await file('shared.client.ts', 'globalThis.shared = true;');
  await file('other.client.ts', 'globalThis.other = true;');
  const entries = { site: 'browser/site.ts', shared: 'browser/shared.client.ts' };
  const initial = await buildFrontend({ root, entries, frameworks: { vue: true } });
  await file('App.vue', '<template><strong>Edited</strong></template>');
  const automatic = (entries) => buildFrontend({ root, entries, pageImports: true });
  const first = await automatic({ page: 'browser/shared.client.ts', other: 'browser/other.client.ts' });
  assert.notDeepEqual(first.site.scripts, initial.site.scripts);
  assert.deepEqual(first.page, first.shared);
  const next = await automatic({ page: 'browser/shared.client.ts' });
  assert.deepEqual(Object.keys(next).sort(), ['page', 'shared', 'site']);
  await assert.rejects(readFile(path.join(root, 'public', first.other.scripts[0])), { code: 'ENOENT' });
  const restored = await automatic({});
  assert.deepEqual(Object.keys(restored).sort(), ['shared', 'site']);
  assert.equal(await rebuildFrontend({ root }), true);
  const record = JSON.parse(await readFile(path.join(root, '.sp/frontend-dev.json'), 'utf8'));
  assert.deepEqual(Object.keys(record.entries).sort(), ['shared', 'site']);
  assert.equal(record.frameworks.vue, true);

  const configured = await buildFrontend({
    root, entries: { primary: 'browser/other.client.ts' }, pageImports: true, configured: true,
  });
  assert.deepEqual(Object.keys(configured), ['primary']);
  assert.deepEqual(await automatic({}), {});
});

test('a recorded entry whose source is gone is not built again', async (t) => {
  const root = await fixture(t);
  await writeFile(path.join(root, 'browser/index.ts'), 'document.title = "kept";');
  await writeFile(path.join(root, 'browser/old.ts'), 'document.title = "removed";');
  await buildFrontend({ root, entries: { main: 'browser/index.ts', old: 'browser/old.ts' } });
  await rm(path.join(root, 'browser/old.ts'));
  await symlink('missing.ts', path.join(root, 'browser/old.ts'));
  assert.equal(await rebuildFrontend({ root }), true);
  const record = path.join(root, '.sp/frontend-dev.json');
  assert.deepEqual(Object.keys(JSON.parse(await readFile(record, 'utf8')).entries), ['main']);

  await rm(path.join(root, 'browser/index.ts'));
  assert.equal(await rebuildFrontend({ root }), false);
  await assert.rejects(readFile(record), { code: 'ENOENT' });
});

test('preserves an authored directory using the generated output name', async (t) => {
  const root = await fixture(t);
  await writeFile(path.join(root, 'browser/index.ts'), '');
  const directory = path.join(root, 'public/spacepress-assets');
  await mkdir(directory, { recursive: true });
  const asset = path.join(directory, 'site.txt');
  await writeFile(asset, 'authored');
  await assert.rejects(buildFrontend({ root }), /reserved for generated frontend files/);
  assert.equal(await readFile(asset, 'utf8'), 'authored');
});

test('preserves authored metadata before producing browser files', async (t) => {
  const root = await fixture(t);
  await writeFile(path.join(root, 'browser/index.ts'), '');
  await mkdir(path.join(root, 'sp/_generated'));
  const metadata = path.join(root, 'sp/_generated/frontend.ts');
  await writeFile(metadata, 'export const frontend = {};');
  await assert.rejects(buildFrontend({ root }), /reserved for generated metadata/);
  assert.equal(await readFile(metadata, 'utf8'), 'export const frontend = {};');
});

test('CLI and API infer configured app directory when dir is omitted, and honor explicit overrides', async (t) => {
  const root = await fixture(t);
  await rm(path.join(root, 'sp'), { recursive: true, force: true });
  await writeFile(path.join(root, 'browser/index.ts'), 'document.title = "cms";');
  await writeFile(
    path.join(root, 'spacepress.config.ts'),
    '// dir: "commented"\nimport { defineConfig } from "spacepress";\nexport default defineConfig({ name: "cms", "dir": "cms" });\n',
  );
  execFileSync(process.execPath, [command, root]);
  assert.match(await readFile(path.join(root, 'cms/_generated/frontend.ts'), 'utf8'), /\/spacepress-assets\/entrypoints\/main-/);
  await assert.rejects(readFile(path.join(root, 'sp/_generated/frontend.ts')), { code: 'ENOENT' });

  // Explicit dir override takes precedence over spacepress.config.ts.
  await buildFrontend({ root, dir: 'custom/sp' });
  assert.match(await readFile(path.join(root, 'custom/sp/_generated/frontend.ts'), 'utf8'), /\/spacepress-assets\/entrypoints\/main-/);

  // Invalid dir (explicit or from config) is rejected.
  for (const invalid of ['', ' . ', '../outside', './foo', 'foo/.', '.sp', 'public', 'emails', 'node_modules', 'a\\b']) {
    await assert.rejects(buildFrontend({ root, dir: invalid }), /Invalid app directory/, `expected rejection for ${JSON.stringify(invalid)}`);
  }
});

test('dir "." anchors Vite fs.deny to root/dist without blocking node_modules/*/dist', async (t) => {
  const root = await fixture(t);
  await rm(path.join(root, 'sp'), { recursive: true, force: true });
  await writeFile(path.join(root, 'spacepress.config.ts'), 'export default { name: "root", dir: "." };\n');
  await writeFile(path.join(root, 'browser/index.ts'), 'document.title = "root";\n');
  await mkdir(path.join(root, 'dist'), { recursive: true });
  await writeFile(path.join(root, 'dist/secret.js'), 'export const secret = 1;\n');
  await mkdir(path.join(root, 'node_modules/some-pkg/dist'), { recursive: true });
  await writeFile(path.join(root, 'node_modules/some-pkg/dist/index.js'), 'export const ok = 42;\n');

  const built = await buildFrontend({ root, dir: '.' });
  assert.match(await readFile(path.join(root, '_generated/frontend.ts'), 'utf8'), /\/spacepress-assets\/entrypoints\/main-/);
  await assert.rejects(readFile(path.join(root, 'sp/_generated/frontend.ts')), { code: 'ENOENT' });

  const dev = await serveFrontend({
    root,
    dir: '.',
    host: '127.0.0.1',
    site: 'http://127.0.0.1:8881',
    reach: async ({ port }) => `http://127.0.0.1:${port}`,
    entries: {
      main: { source: 'browser/index.ts', links: built.main.links.map((l) => l.href) },
    },
  });
  t.after(() => dev.close());

  const launcher = dev.paths.main;
  assert.equal((await fetch(launcher)).status, 200);
  dev.update({});
  assert.deepEqual(dev.paths, {});
  assert.equal((await fetch(launcher)).status, 404);
  dev.update({ next: { source: 'browser/index.ts' } });
  assert.equal((await fetch(dev.paths.next)).status, 200);

  const fsUrl = (rel) => {
    const normalized = path.join(root, rel).split(path.sep).join('/');
    return `http://127.0.0.1:${dev.port}/__sp_vite/@fs${normalized.startsWith('/') ? '' : '/'}${normalized}`;
  };
  const denied = await fetch(fsUrl('dist/secret.js'));
  assert.equal(denied.status, 403, 'root dist/ must be denied under dir "."');

  const allowed = await fetch(fsUrl('node_modules/some-pkg/dist/index.js'));
  assert.equal(allowed.status, 200, 'node_modules/*/dist/ must remain accessible under dir "."');
  assert.match(await allowed.text(), /ok\s*=\s*42/);
});

test('serves frontend assets only on the route that uses them', { skip: !process.env.SP_BIN }, async (t) => {
  await t.test('page imports share layout modules and keep function metadata', async (t) => {
    const root = await fixture(t);
    const file = (name, content) => writeFile(path.join(root, name), content);
    await file('spacepress.config.ts', 'import { defineConfig } from "spacepress"; export default defineConfig({ name: "page-imports" });');
    await mkdir(path.join(root, 'sp/app/(site)'));
    await file('sp/app/(site)/layout.tsx', `
      import type { LayoutProps } from "spacepress/app";
      import "./shared.client.ts";
      export default function Layout({ children }: LayoutProps) { return <>{children}</>; }
    `);
    await file('sp/app/(site)/page.tsx', `
      import "./shared.client.ts";
      import "./home.client.ts";
      export function metadata() { return { description: "From the page" }; }
      export default function Page() { return <h1>Home</h1>; }
    `);
    await file('sp/app/(site)/shared.client.ts', 'document.documentElement.dataset.shared = "yes";');
    await file('sp/app/(site)/home.client.ts', 'import "./home.css"; document.title = "Home";');
    await file('sp/app/(site)/home.css', 'h1 { color: teal; }');
    await mkdir(path.join(root, 'sp/app/plain'));
    await file('sp/app/plain/page.tsx', 'export default function Plain() { return <h1>Plain</h1>; }');
    execFileSync(process.env.SP_BIN, ['build', root]);
    const url = await serveWordPress(t, root);
    const home = await fetch(url);
    assert.equal(home.status, 200);
    const html = await home.text();
    assert.match(html, /name="description" content="From the page"/);
    const launchers = [...html.matchAll(/src=["']([^"']+\/spacepress-assets\/entrypoints\/[^"']+)["']/g)].map((match) => match[1]);
    assert.deepEqual(launchers.map((url) => path.basename(url).split('-')[0]), ['shared', 'home']);
    const links = [...html.matchAll(/href=["']([^"']+\/spacepress-assets\/assets\/[^"']+)["']/g)].map((match) => match[1]);
    assert.equal(links.filter((href) => href.endsWith('.css')).length, 1);
    assert.equal(links.filter((href) => href.endsWith('.js')).length, 2);
    for (const asset of [...launchers, ...links]) {
      assert.match(asset, /\/wp-content\/plugins\/spacepress-app-page-imports\/public\//);
      assert.equal((await fetch(asset)).status, 200, asset);
    }
    const plain = await fetch(new URL('/plain/', url));
    assert.equal(plain.status, 200);
    assert.doesNotMatch(await plain.text(), /\/spacepress-assets\//);
  });

  const root = await fixture(t);
  const file = (name, content) => writeFile(path.join(root, name), content);
  await file('spacepress.config.ts', 'import { defineConfig } from "spacepress"; export default defineConfig({ name: "frontend-test" });');
  await mkdir(path.join(root, 'sp/app/(site)'));
  await file('sp/app/(site)/layout.tsx', `
    import type { LayoutProps } from "spacepress/app";
    import "./site.css";
    import { frontend } from "../../_generated/frontend";
    export const metadata = {
      scripts: frontend.main.scripts,
      links: [
        { ...frontend.main.links[0], type: "text/css" },
        { ...frontend.main.links[0], type: "text/x-test-css" },
        frontend.main.links[1],
      ],
    };
    export default function Layout({ children }: LayoutProps) { return <>{children}</>; }
  `);
  await file('sp/app/(site)/page.tsx', 'import "./site.css"; import { frontend } from "../../_generated/frontend"; export const metadata = frontend.main; export default function Page() { return <h1 className="text-[19px]">Native page</h1>; }');
  await mkdir(path.join(root, 'sp/app/plain'));
  await file('sp/app/plain/page.tsx', 'export default function Plain() { return <h1>Plain page</h1>; }');
  await file('browser/site.css', '.browser { color: red; }');
  const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><!-- ${'fixture '.repeat(600)} --><circle r="5"/></svg>`;
  await file('sp/app/(site)/icon.svg', icon);
  await file('sp/app/(site)/site.css', '@import "tailwindcss" source(none);\n@source "./";\nh1 { background: url("./icon.svg"); }');
  await file('package.json', '{"devDependencies":{"@spacepress/frontend":"0.1.0"}}');
  await mkdir(path.join(root, 'node_modules/@spacepress'), { recursive: true });
  await symlink(fileURLToPath(new URL('../', import.meta.url)), path.join(root, 'node_modules/@spacepress/frontend'), 'junction');
  await file('browser/index.ts', 'import "./site.css"; document.title = "Browser entry";');

  execFileSync(process.execPath, [command, root]);
  execFileSync(process.env.SP_BIN, ['build', root]);
  const pageFile = 'sp/app/(site)/page.tsx';
  await file(pageFile, (await readFile(path.join(root, pageFile), 'utf8')).replace('text-[19px]', 'text-[23px]'));
  const capture = path.join(root, 'capture');
  execFileSync(process.env.SP_BIN, ['sources', root, '--out', capture]);
  const hosted = path.join(root, 'hosted');
  execFileSync(process.env.SP_BIN, ['compile-sources', capture, hosted, capture], { env: { ...process.env, PATH: '' } });
  assert.throws(
    () => execFileSync(process.env.SP_BIN, ['compile-sources', capture, path.join(root, 'incomplete'), root + '/missing-assets'], { stdio: 'pipe' }),
    /frontend stylesheet .* is missing from public/,
  );
  const url = await serveWordPress(t, root);
  const page = await fetch(url);
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, />Native page<\/h1>/);
  const [script, style] = [
    html.match(/(?:src)=["']([^"']+\/spacepress-assets\/[^"']+\.js(?:\?[^"']*)?)["']/)?.[1],
    html.match(/(?:href)=["']([^"']+\/spacepress-styles\/[^"']+\.css(?:\?[^"']*)?)["']/)?.[1],
  ];
  assert.ok(script && style, 'The route head must link its generated module and stylesheet');
  assert.match(script, /\/wp-content\/plugins\/spacepress-app-frontend-test\/public\/spacepress-assets\//);
  assert.match(style, /\/wp-content\/plugins\/spacepress-app-frontend-test\/public\/spacepress-styles\//);
  assert.equal(html.split(style).length - 1, 1, 'The native stylesheet must be enqueued once');
  const browserStyles = [...html.matchAll(/<link rel="stylesheet" href="([^"]+\/spacepress-assets\/[^"]+\.css)"(?: type="([^"]+)")?>/g)];
  assert.deepEqual(browserStyles.map(([, , type]) => type), ['text/css', 'text/x-test-css']);
  assert.equal(browserStyles[0][1], browserStyles[1][1]);
  const [js, css] = await Promise.all([fetch(script), fetch(style)]);
  assert.equal(js.status, 200);
  assert.equal(css.status, 200);
  assert.match(js.headers.get('content-type'), /javascript/);
  assert.match(css.headers.get('content-type'), /text\/css/);
  const preload = html.match(/<link rel="modulepreload" href="([^"]+)"/)?.[1];
  assert.ok(preload, 'The browser can preload the canonical module while loading the launcher');
  const [launchCode, entry] = await Promise.all([js.text(), fetch(preload)]);
  const relativeImport = JSON.parse(launchCode.match(/^import (".+");/)[1]);
  assert.equal(new URL(relativeImport, script).href, preload);
  assert.equal(entry.status, 200);
  assert.match(await entry.text(), /Browser entry/);
  const cssText = await css.text();
  assert.match(cssText, /font-size:19px/);
  const iconName = cssText.match(/url\(["']?(\.\/)?(icon-[^)"']+\.svg)/)?.[2];
  assert.ok(iconName, 'The CSS keeps a relative URL to the emitted image');
  const emittedIcon = await fetch(new URL(iconName, style));
  assert.equal(emittedIcon.status, 200);
  assert.equal(await emittedIcon.text(), icon);
  const hostedAssets = path.join(hosted, 'plugins/spacepress-app-frontend-test/public/spacepress-styles/assets');
  const hostedStyles = (await readdir(hostedAssets)).filter((file) => file.endsWith('.css'));
  assert.equal(hostedStyles.length, 1);
  assert.match(await readFile(path.join(hostedAssets, hostedStyles[0]), 'utf8'), /font-size:23px/);

  const plain = await fetch(new URL('/plain/', url));
  assert.equal(plain.status, 200);
  assert.doesNotMatch(await plain.text(), /\/spacepress-(?:assets|styles)\//);

  await file('package.json', '{}');
  await file('sp/app/(site)/site.css', 'h1 { font-size: 31px; }');
  const nativeCapture = path.join(root, 'native-capture');
  const nativeOutput = path.join(root, 'native-output');
  execFileSync(process.env.SP_BIN, ['sources', root, '--out', nativeCapture]);
  execFileSync(process.env.SP_BIN, ['compile-sources', nativeCapture, nativeOutput, nativeCapture]);
  const nativeAssets = path.join(nativeOutput, 'plugins/spacepress-app-frontend-test/sp/app/assets');
  const nativeStyle = (await readdir(nativeAssets)).find((file) => file.endsWith('.css'));
  assert.match(await readFile(path.join(nativeAssets, nativeStyle), 'utf8'), /font-size: ?31px/);
});

test('what visitors download leaves out code that only runs without a window', async (t) => {
  const root = await fixture(t);
  const file = (name, content) => writeFile(path.join(root, name), content);
  await file('sp/app/page.tsx', '<main />');
  await file('browser/worker.ts', 'postMessage(typeof window === "undefined" ? "in-a-worker" : "in-a-page");');
  await file('browser/index.tsx', `const isServer = typeof window === "undefined";
    if (isServer) console.log("server-const");
    switch (typeof window) { case "undefined": console.log("server-switch"); }
    if (!process.browser) console.log("server-browser");
    document.title = typeof window === "undefined" ? "server-ternary" : "page-title";
    new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });`);
  await buildFrontend({ root, entries: { main: 'browser/index.tsx' } });
  const assets = path.join(root, 'public/spacepress-assets');
  const code = (await Promise.all((await readdir(assets, { recursive: true })).filter((name) => name.endsWith('.js')).map((name) => readFile(path.join(assets, name), 'utf8')))).join('\n');
  assert.deepEqual([...new Set(code.match(/server-\w+|page-title|in-a-worker/g))].sort(), ['in-a-worker', 'page-title']);
});

test('a broken file in a package stops only the pages that use it', async (t) => {
  const root = await fixture(t);
  const file = async (name, content) => { await mkdir(path.dirname(path.join(root, name)), { recursive: true }); await writeFile(path.join(root, name), content); };
  await file('package.json', '{"private":true,"type":"module"}');
  await file('sp/app/page.tsx', '<main />');
  // react-datocms 1.6 with a newer minor of its own dependency: one file imports a name that is gone.
  await file('node_modules/kit/package.json', '{"name":"kit","type":"module","main":"index.js","sideEffects":false}');
  await file('node_modules/kit/index.js', 'export * from "./image.js"; export * from "./text.js";');
  await file('node_modules/kit/image.js', 'export const image = "kit-image";');
  await file('node_modules/kit/text.js', 'import { gone } from "parts"; export const text = () => gone("kit-text");');
  await file('node_modules/parts/package.json', '{"name":"parts","type":"module","main":"index.js","sideEffects":false}');
  await file('node_modules/parts/index.js', 'export const other = 1;');
  await file('browser/index.ts', 'import { image } from "kit"; document.title = image;');
  const entries = { main: 'browser/index.ts' };
  await buildFrontend({ root, entries });
  const assets = path.join(root, 'public/spacepress-assets');
  const names = (await readdir(assets, { recursive: true })).filter((name) => name.endsWith('.js'));
  assert.match((await Promise.all(names.map((name) => readFile(path.join(assets, name), 'utf8')))).join('\n'), /kit-image/);

  const server = await serveFrontend({ root, entries: { main: { source: entries.main } }, host: '127.0.0.1', site: 'http://127.0.0.1:8881', reach: async ({ port }) => `http://127.0.0.1:${port}` });
  t.after(() => server.close());
  const find = async (url) => { const answer = await fetch(new URL(url, server.paths.main)); assert.equal(answer.status, 200, url); return answer.text(); };
  const page = await find(/["']([^"']*browser\/index\.ts[^"']*)["']/.exec(await find(server.paths.main))[1]);
  assert.match(await find(/["']([^"']*kit\.js[^"']*)["']/.exec(page)[1]), /kit-image/);

  await file('browser/index.ts', 'import { text } from "kit"; document.title = text();');
  await assert.rejects(buildFrontend({ root, entries, logLevel: 'silent' }), /"gone" is not exported/);
});

test("the dev server gives React files React's JSX beside the starter's tsconfig.json", async (t) => {
  const root = await fixture(t);
  await cp(fileURLToPath(new URL('../../create-spacepress/template/tsconfig.json', import.meta.url)), path.join(root, 'tsconfig.json'));
  await mkdir(path.join(root, 'sp/components'));
  // The starter's settings cover sp/ only.
  await writeFile(path.join(root, 'sp/components/main.tsx'), 'export function Main(rest: { id: string }) { return <><b>one</b><i {...rest} key="k">two</i></>; }\n');
  const said = [];
  for (const method of ['log', 'warn', 'error']) t.mock.method(console, method, (...words) => said.push(words.join(' ')));
  const dev = await serveFrontend({
    root, entries: { main: { source: 'sp/components/main.tsx' } }, host: '127.0.0.1', site: 'http://127.0.0.1:8881',
    reach: async ({ port }) => `http://127.0.0.1:${port}`,
  });
  t.after(() => dev.close());
  const { origin, pathname } = new URL(dev.paths.main);
  const response = await fetch(`${origin}${pathname.slice(0, pathname.indexOf('/@spacepress/'))}/sp/components/main.tsx`);
  const text = await response.text();
  assert.equal(response.status, 200, text);
  assert.match(text, /react(?:_|\/)jsx-(?:dev-)?runtime/);
  assert.doesNotMatch(text, /["']spacepress/);
  assert.deepEqual(said.filter((line) => /dependency scan/.test(line)), []);
});
