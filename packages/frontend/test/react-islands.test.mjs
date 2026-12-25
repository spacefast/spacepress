import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { buildReactIslands } from '../src/index.mjs';

test('a symlinked spacepress/app renders with the React installed by the island project', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('../test/.linked-app-', import.meta.url)));
  const store = await mkdtemp(path.join(tmpdir(), 'spacepress-store-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  t.after(() => rm(store, { recursive: true, force: true }));
  const pkg = path.join(store, 'node_modules/spacepress');
  await mkdir(pkg, { recursive: true });
  await mkdir(path.join(root, 'node_modules'));
  await symlink(pkg, path.join(root, 'node_modules/spacepress'), 'junction');
  await writeFile(path.join(pkg, 'package.json'), JSON.stringify({
    name: 'spacepress',
    exports: { './package.json': './package.json', './app': './app.mjs' },
  }));
  await writeFile(path.join(pkg, 'app.mjs'), `
    import { createElement, useId } from 'react';
    export function Link(props) {
      return createElement('a', { ...props, 'data-linked-id': useId() });
    }
  `);
  await mkdir(path.join(root, 'sp/components'), { recursive: true });
  await writeFile(path.join(root, 'sp/components/Menu.tsx'), `
    import { Link } from 'spacepress/app';
    export function Menu() { return <Link href="/notes">Notes</Link>; }
  `);
  const key = 'plain';
  async function checkLink() {
    const manifest = await buildReactIslands({
      root, dir: 'sp', logLevel: 'silent',
      islands: [{
        id: 'island-menu', namespace: 'demo/Menu', source: 'sp/components/Menu.tsx', exportName: 'Menu',
        ssrCases: [{ key, props: {}, hasChildren: false }],
      }],
    });
    assert.match(manifest['demo/Menu'].ssr?.[key] ?? '', /<a href="\/notes" data-linked-id="[^"]+">Notes<\/a>/);
  }
  await t.test('package has no local React', checkLink);
  await t.test('package has another copy of React', async () => {
    const reactDir = path.dirname(fileURLToPath(import.meta.resolve('react/package.json')));
    await cp(reactDir, path.join(store, 'node_modules/react'), { recursive: true });
    await checkLink();
  });
});

test('@spacepress/ui React 19 adapter renders accessible SSR markup for all 5 primitives', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('../test/.ui-adapter-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, 'sp/components'), { recursive: true });
  await writeFile(
    path.join(root, 'package.json'),
    JSON.stringify({ name: 'ui-adapter-fixture', private: true, type: 'module' }),
  );
  await writeFile(
    path.join(root, 'sp/components/AllUi.tsx'),
    `"use client";
import { CopyButton, Disclosure, Modal, Tabs, ThemeToggle } from "@spacepress/ui";

export function AllUi() {
  return (
    <div>
      <Tabs
        id="demo-tabs"
        label="Code"
        defaultTab="b"
        items={[
          { id: "a", label: "Alpha", content: <p>Panel A</p> },
          { id: "b", label: "Beta", content: <p>Panel B</p> },
        ]}
      />
      <Disclosure id="disc" summary="More" defaultOpen={false}>
        <p>Secret</p>
      </Disclosure>
      <Modal id="dlg" trigger="Launch" title="Notice" defaultOpen={false}>
        <p>Body text</p>
      </Modal>
      <CopyButton id="cp" text="hello" label="Copy code" copiedLabel="Done" />
      <ThemeToggle id="th" defaultTheme="dark" lightLabel="Sun" darkLabel="Moon" />
      <ThemeToggle id="both-light" defaultTheme="light" label="Light / Dark" />
      <ThemeToggle id="both-dark" defaultTheme="dark" label="Light / Dark" />
      <ThemeToggle id="empty-light" defaultTheme="light" lightLabel="" darkLabel="" />
      <ThemeToggle id="empty-dark" defaultTheme="dark" lightLabel="" darkLabel="" />
      <ThemeToggle id="equal-light" defaultTheme="light" lightLabel="Theme" darkLabel=" Theme " />
      <ThemeToggle id="equal-dark" defaultTheme="dark" lightLabel="Theme" darkLabel=" Theme " />
      <ThemeToggle id="icon-dark" defaultTheme="dark" lightLabel={<i>L</i>} darkLabel={<i>D</i>} />
      <ThemeToggle id="unnamed" defaultTheme="dark" label={null} />
    </div>
  );
}
`,
  );
  const key = 'plain';
  const manifest = await buildReactIslands({
    root,
    dir: 'sp',
    logLevel: 'silent',
    islands: [
      {
        id: 'island-all-ui',
        namespace: 'demo/AllUi',
        source: 'sp/components/AllUi.tsx',
        exportName: 'AllUi',
        isDefault: false,
        isBlock: false,
        ssrCases: [{ key, props: {}, hasChildren: false }],
      },
    ],
  });
  const html = manifest['demo/AllUi']?.ssr?.[key];
  assert.ok(html, 'AllUi SSR HTML rendered');
  assert.match(html, /role="tablist"/);
  assert.match(html, /id="demo-tabs-tab-b"[^>]*aria-selected="true"/);
  assert.match(html, /id="demo-tabs-panel-a"[^>]*hidden=""/);
  assert.match(html, /<p>Panel B<\/p>/);
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, /id="disc-panel"[^>]*hidden=""/);
  assert.match(html, /<p>Secret<\/p>/);
  assert.match(html, /role="dialog"/);
  assert.match(html, /aria-modal="true"/);
  assert.match(html, /class="sp-modal-dialog" tabindex="-1"/);
  assert.match(html, /<h2 id="dlg-title" class="sp-modal-title">Notice<\/h2>/);
  assert.match(html, /<p>Body text<\/p>/);
  assert.match(html, /class="sp-copy-button"/);
  assert.match(html, />Copy code<\/span>/);
  // The name carries the theme, so it is not a pressed state as well.
  for (const id of ["th", "both-light", "both-dark"]) {
    assert.doesNotMatch(html.match(new RegExp(`<button id="${id}"[^>]*>`))[0], /aria-pressed/);
  }
  // An icon has no word for the name, and no label leaves the word on the button as its name.
  assert.match(html, /<button id="icon-dark"[^>]* aria-label="Toggle theme" aria-pressed="true"/);
  assert.doesNotMatch(html.match(/<button id="unnamed"[^>]*>/)[0], /aria-/);
  // Words that don't tell the themes apart: the name stays, and the pressed state says it.
  for (const words of ["empty", "equal"]) {
    assert.match(html, new RegExp(`<button id="${words}-light"[^>]* aria-label="Toggle theme" aria-pressed="false"`));
    assert.match(html, new RegExp(`<button id="${words}-dark"[^>]* aria-label="Toggle theme" aria-pressed="true"`));
  }
  assert.match(html, /data-theme="dark"/);
  assert.match(html, />Moon<\/span>/);
  assert.match(html, /aria-label="Moon: Toggle theme"/);
  // A label with both words still says which theme is on.
  assert.match(html, /aria-label="Light: Light \/ Dark"/);
  assert.match(html, /aria-label="Dark: Light \/ Dark"/);
});

test('buildReactIslands bundles React 19 islands (useContext + useReducer + npm + @spacepress/ui) with build-time renderToString SSR and Gutenberg block bundle', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('../test/.react-islands-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, 'sp/components'), { recursive: true });
  await mkdir(path.join(root, 'node_modules/mini-clsx'), { recursive: true });
  await writeFile(
    path.join(root, 'package.json'),
    JSON.stringify({ name: 'react-islands-fixture', private: true, type: 'module' }),
  );
  await writeFile(
    path.join(root, 'node_modules/mini-clsx/package.json'),
    JSON.stringify({ name: 'mini-clsx', version: '1.0.0', type: 'module', main: 'index.js' }),
  );
  await writeFile(
    path.join(root, 'node_modules/mini-clsx/index.js'),
    'export function clsx(...parts) { return parts.filter(Boolean).join(" "); }\n',
  );
  await writeFile(
    path.join(root, 'sp/components/navigation.ts'),
    'export { Link as DocumentLink } from "spacepress/app";\n',
  );
  await writeFile(
    path.join(root, 'sp/components/Drawer.tsx'),
    `"use client";
import { createContext, useContext, useReducer, useId, type ReactNode } from "react";
import { clsx } from "mini-clsx";
import { Disclosure } from "spacepress/ui";
import { DocumentLink } from "./navigation";

const ThemeCtx = createContext("ocean");

function reducer(count: number, delta: number) {
  return count + delta;
}

export function Drawer({ title, start = 1, children }: { title: string; start?: number; children?: ReactNode }) {
  const [count, dispatch] = useReducer(reducer, start);
  const theme = useContext(ThemeCtx);
  const id = useId();
  return (
    <aside id={id} className={clsx("sp-drawer", \`theme-\${theme}\`)} data-count={count}>
      <button type="button" onClick={() => dispatch(1)}>{title} ({count})</button>
      <DocumentLink href="/notes">Notes</DocumentLink>
      <Disclosure summary="Details" defaultOpen={true}>
        {children}
      </Disclosure>
    </aside>
  );
}
`,
  );

  // buildReactIslands uses each case key only to index its rendered HTML.
  const keyWithChildren = 'with-children';
  const keyNoChildren = 'plain';

  const options = {
    root,
    dir: 'sp',
    logLevel: 'silent',
    islands: [
      {
        id: 'island-drawer',
        namespace: 'demo/Drawer',
        source: 'sp/components/Drawer.tsx',
        exportName: 'Drawer',
        isDefault: false,
        loading: 'visible',
        isBlock: true,
        blockName: 'demo/drawer',
        ssrCases: [
          { key: keyWithChildren, props: { title: 'Menu', start: 3 }, hasChildren: true },
          { key: keyNoChildren, props: { title: 'Plain', start: 2 }, hasChildren: false },
        ],
      },
    ],
  };
  const manifest = await buildReactIslands(options);

  const entry = manifest['demo/Drawer'];
  assert.ok(entry, 'Drawer manifest entry exists');
  assert.equal(entry.scripts.length, 1);
  assert.match(entry.scripts[0], /^\/spacepress-islands\/entrypoints\/island-drawer-/);
  assert.equal(entry.blockScripts.length, 1);
  assert.match(entry.blockScripts[0], /^\/spacepress-islands\/entrypoints\/block-island-drawer-/);

  // Verify hashed bundle files exist in public/spacepress-islands and include hydrateRoot + shared Drawer chunk + Gutenberg registry.
  const clientPreload = entry.links.find((l) => l.rel === 'modulepreload');
  assert.ok(clientPreload, 'client modulepreload link emitted');
  const clientBundle = await readFile(path.join(root, 'public', clientPreload.href), 'utf8');
  assert.match(clientBundle, /hydrateRoot/);
  assert.match(clientBundle, /sp-slot/);
  assert.match(clientBundle, /replaceChildren/);
  assert.match(clientBundle, /pointerenter/);
  assert.match(clientBundle, /IntersectionObserver/);

  const assetsDir = path.join(root, 'public/spacepress-islands/assets');
  const assetFiles = await readdir(assetsDir);
  const allJs = (
    await Promise.all(assetFiles.filter((f) => f.endsWith('.js')).map((f) => readFile(path.join(assetsDir, f), 'utf8')))
  ).join('\n');
  assert.match(allJs, /sp-drawer/);
  assert.match(allJs, /theme-/);

  const blockPreload = entry.blockLinks.find((l) => l.rel === 'modulepreload');
  assert.ok(blockPreload, 'block editor modulepreload link emitted');
  const blockBundle = await readFile(path.join(root, 'public', blockPreload.href), 'utf8');
  assert.match(blockBundle, /spReactBlocks/);
  assert.match(blockBundle, /demo\/drawer/);
  assert.match(blockBundle, /data-sp-children/);

  const immutable = JSON.parse(await readFile(path.join(root, 'public/spacepress-islands/.spacepress-immutable.json'), 'utf8'));
  assert.equal(immutable.version, 1);
  for (const url of [entry.scripts[0], entry.blockScripts[0], clientPreload.href, blockPreload.href]) {
    assert.ok(immutable.files.includes(url.replace(/^\/spacepress-islands\//, '')), `missing ${url} from .spacepress-immutable.json`);
  }

  // Verify build-time renderToString SSR HTML includes context/reducer output and <sp-slot> placeholder!
  assert.ok(entry.ssr, 'SSR map generated');
  const ssrWithSlot = entry.ssr[keyWithChildren];
  assert.match(ssrWithSlot, /class="sp-drawer theme-ocean"/);
  assert.match(ssrWithSlot, /data-count="3"/);
  assert.match(ssrWithSlot, /Menu.*3/);
  assert.match(ssrWithSlot, /<a [^>]*href="\/notes"[^>]*>Notes<\/a>/);
  assert.match(ssrWithSlot, /<sp-slot[^>]*data-sp-slot=""[^>]*><\/sp-slot>/);

  const ssrPlain = entry.ssr[keyNoChildren];
  assert.match(ssrPlain, /data-count="2"/);
  assert.match(ssrPlain, /Plain.*2/);

  // Verify sp/_generated/react-islands.json written cleanly.
  const written = JSON.parse(await readFile(path.join(root, 'sp/_generated/react-islands.json'), 'utf8'));
  assert.equal(written.generatedBy, 'spacepress-frontend');
  assert.deepEqual(written.islands['demo/Drawer'], entry);

  await t.test('a local re-export of a server-only app helper fails at bundle time', async () => {
    await writeFile(
      path.join(root, 'sp/components/navigation.ts'),
      'export { notFound as DocumentLink } from "spacepress/app";\n',
    );
    await assert.rejects(buildReactIslands(options), /"notFound" is not exported/);
  });
});

test('an island drawn during the build reads what the browser would, and no private variable', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('../test/.island-env-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  process.env.ISLAND_HOST = 'api.example.test';
  process.env.public_label = process.env.lang = 'private';
  t.after(() => { for (const name of ['ISLAND_HOST', 'public_label', 'lang']) delete process.env[name]; });
  await mkdir(path.join(root, 'sp/components'), { recursive: true });
  await writeFile(path.join(root, 'package.json'), '{"name":"island-env","private":true,"type":"module"}');
  await writeFile(path.join(root, '.env'), 'PUBLIC_API=https://${ISLAND_HOST}/v1\n');
  await writeFile(path.join(root, '.env.development'), 'PUBLIC_NAME=dev\n');
  await writeFile(path.join(root, '.env.production'), 'PUBLIC_NAME=live\n');
  await writeFile(path.join(root, 'sp/components/Name.tsx'), 'const host = globalThis; export function Name() { return <p title={import.meta.env.PUBLIC_API}>{import.meta.env.PUBLIC_NAME}{process.env.ISLAND_HOST}{host.process?.env.ISLAND_HOST}{host.process?.env.public_label}{host.process?.env.lang}</p>; }');
  const other = await mkdtemp(fileURLToPath(new URL('../test/.island-env-', import.meta.url)));
  t.after(() => rm(other, { recursive: true, force: true }));
  await cp(root, other, { recursive: true });
  // Two at once: neither may give the other its variables back too early.
  const [manifest, second] = await Promise.all([root, other].map((project) => buildReactIslands({
    root: project, dir: 'sp', logLevel: 'silent',
    islands: [{ id: 'island-name', namespace: 'demo/Name', source: 'sp/components/Name.tsx', exportName: 'Name', ssrCases: [{ key: 'plain', props: {}, hasChildren: false }] }],
  })));
  assert.deepEqual(second['demo/Name'].ssr, manifest['demo/Name'].ssr);
  assert.equal(manifest['demo/Name'].ssr.plain, '<p title="https://api.example.test/v1">live</p>');
  const assets = path.join(root, 'public/spacepress-islands');
  const scripts = await Promise.all((await readdir(assets, { recursive: true })).filter((name) => name.endsWith('.js')).map((name) => readFile(path.join(assets, name), 'utf8')));
  assert.ok(scripts.some((text) => text.includes('https://api.example.test/v1') && text.includes('live')));
  assert.equal(process.env.ISLAND_HOST, 'api.example.test');
});

test('the build-time HTML names the classes and files the bundle has', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('../test/.names-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, 'sp/components'), { recursive: true });
  const files = {
    'package.json': '{"name":"names","private":true,"type":"module"}',
    'sp/components/card.module.css': '.box { color: red; }\n.wide { composes: box; width: 9px; }\n',
    'sp/components/small.svg': '<svg xmlns="http://www.w3.org/2000/svg"/>',
    'sp/components/large.svg': `<svg xmlns="http://www.w3.org/2000/svg"><!--${'x'.repeat(9000)}--></svg>`,
    'sp/components/Card.tsx': '"use client"; import styles from "./card.module.css"; import small from "./small.svg"; import large from "./large.svg"; export function Card() { return <p className={styles.wide}><img src={small} /><img src={large} /></p>; }',
    // The same file as code and as an address, and code that only looks like an asset.
    'sp/components/items.js': 'export default ["one", "two"];',
    'sp/components/host.ts': 'export default `data:text/plain,${window.location.hostname}`;',
    'sp/components/List.tsx': '"use client"; import items from "./items.js"; import address from "./items.js?url&inline"; const host = () => import("./host"); export function List() { return <ul data-at={address} onClick={host}>{items.join()}</ul>; }',
    'sp/components/Broken.tsx': '"use client"; export function Broken() { return <p>{window.name}</p>; }',
  };
  await Promise.all(Object.entries(files).map(([file, text]) => writeFile(path.join(root, file), text)));
  const warned = [];
  const { warn } = console;
  console.warn = (text) => warned.push(text);
  let manifest;
  try {
    manifest = await buildReactIslands({ root, dir: 'sp', logLevel: 'error', islands: ['Card', 'List', 'Broken'].map((name) => ({ id: `island-${name.toLowerCase()}`, namespace: `demo/${name}`, source: `sp/components/${name}.tsx`, exportName: name, ssrCases: [{ key: 'k', props: {}, hasChildren: false }] })) });
  } finally { console.warn = warn; }
  const html = manifest['demo/Card'].ssr.k;
  const [, classes] = /class="([^"]+)"/.exec(html);
  const sheet = await readFile(path.join(root, 'public', manifest['demo/Card'].links.find((link) => link.rel === 'stylesheet').href), 'utf8');
  assert.equal(classes.split(' ').length, 2);
  for (const name of classes.split(' ')) assert.ok(sheet.includes(`.${name}`), `${name} is in ${sheet}`);
  const [first, second] = [...html.matchAll(/src="([^"]+)"/g)].map((found) => found[1]);
  assert.match(first, /^data:image\/svg\+xml/);
  assert.equal(await readFile(path.join(root, 'public', second), 'utf8'), files['sp/components/large.svg']);
  const [, address, items] = /^<ul data-at="([^"]+)">(.*)<\/ul>$/.exec(manifest['demo/List'].ssr.k);
  assert.equal(items, 'one,two');
  assert.equal(await (await fetch(address)).text(), files['sp/components/items.js']);
  assert.equal(manifest['demo/Broken'].ssr, undefined);
  assert.equal(warned.length, 1);
  assert.match(warned[0], /Broken\.tsx: Broken isn't in the page's first HTML/);
});

async function cssModuleName(t, { name, title, css = 'text-lg', theme = '', plugin }) {
  const root = await mkdtemp(fileURLToPath(new URL('../test/.css-modules-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, 'sp/components'), { recursive: true });
  await writeFile(path.join(root, 'package.json'), JSON.stringify({ name, private: true, type: 'module' }));
  if (title) await writeFile(path.join(root, 'spacepress.config.ts'), `import { defineConfig } from "spacepress";\nexport default defineConfig({ name: "${title}" });\n`);
  await writeFile(path.join(root, 'sp/theme.css'), `@import "tailwindcss";${plugin ? ' @plugin "./plugin.cjs";' : ''}${theme}`);
  if (plugin) await writeFile(path.join(root, 'sp/plugin.cjs'), 'const size = require("./size.cjs"); module.exports = ({ addUtilities }) => addUtilities({ ".own-size": { fontSize: size } });');
  if (plugin) await writeFile(path.join(root, 'sp/size.cjs'), `module.exports = "${plugin}";`);
  await writeFile(path.join(root, 'sp/components/note.module.css'), `@reference "../theme.css";\n.note {\n  @apply ${css} leading-relaxed;\n}\n`);
  await writeFile(path.join(root, 'sp/components/Note.tsx'), 'import styles from "./note.module.css";\nexport function Note() { return <p className={styles.note}>Hi</p>; }');
  const manifest = await buildReactIslands({ root, dir: 'sp', logLevel: 'silent', islands: [{ id: 'island-note', namespace: 'demo/Note', source: 'sp/components/Note.tsx', exportName: 'Note', ssrCases: [{ key: 'plain', props: {}, hasChildren: false }] }] });
  const [, drawn] = /<p class="([^"]+)">Hi<\/p>/.exec(manifest['demo/Note'].ssr.plain);
  const built = path.join(root, 'public/spacepress-islands');
  const sheets = (await readdir(built, { recursive: true })).filter((file) => file.endsWith('.css'));
  const text = (await Promise.all(sheets.map((file) => readFile(path.join(built, file), 'utf8')))).join('\n');
  assert.ok(text.includes(`.${drawn}{`), `${drawn} isn't in ${text.slice(0, 200)}`);
  return drawn;
}

test('the HTML drawn at build time uses the class names of the built stylesheet', async (t) => {
  const garden = { name: 'site', title: 'garden' };
  const name = await cssModuleName(t, garden);
  assert.equal(await cssModuleName(t, garden), name, 'another checkout of the project gets the same names');
  // Two apps on one site: other names, or other styles under the same names.
  assert.notEqual(await cssModuleName(t, { name: 'site', title: 'bakery' }), name);
  assert.notEqual(await cssModuleName(t, { ...garden, css: 'text-sm' }), name);
  // Neither app has a name of its own, and only the theme behind `@apply` differs.
  assert.notEqual(await cssModuleName(t, { name: 'site' }), await cssModuleName(t, { name: 'site', theme: ' @theme { --text-lg: 3rem; }' }));
  assert.notEqual(await cssModuleName(t, { name: 'site', css: 'own-size', plugin: '1rem' }), await cssModuleName(t, { name: 'site', css: 'own-size', plugin: '2rem' }));
});

test('two CSS modules outside the app keep apart when only a file they import differs', async (t) => {
  const top = await mkdtemp(fileURLToPath(new URL('../test/.css-outside-', import.meta.url)));
  t.after(() => rm(top, { recursive: true, force: true }));
  const file = async (name, content) => { await mkdir(path.dirname(path.join(top, name)), { recursive: true }); await writeFile(path.join(top, name), content); };
  await file('web/package.json', '{"name":"web","private":true,"type":"module"}');
  await file('web/sp/components/Two.tsx', 'import a from "../../../ui-a/card.module.css"; import b from "../../../ui-b/card.module.css";\nexport function Two() { return <p className={a.tone}><i className={b.tone}>x</i></p>; }');
  for (const [kit, color] of [['a', 'red'], ['b', 'blue']]) { await file(`ui-${kit}/card.module.css`, '@import url("./tokens.css");\n.card { padding: 1px }'); await file(`ui-${kit}/tokens.css`, `.tone { color: ${color} }`); }
  const manifest = await buildReactIslands({ root: path.join(top, 'web'), dir: 'sp', logLevel: 'silent', islands: [{ id: 'island-two', namespace: 'demo/Two', source: 'sp/components/Two.tsx', exportName: 'Two', ssrCases: [{ key: 'plain', props: {}, hasChildren: false }] }] });
  const [, one, two] = /<p class="([^"]+)"><i class="([^"]+)">/.exec(manifest['demo/Two'].ssr.plain);
  assert.notEqual(one, two);
});

test('an island that a broken package file keeps out of the HTML is named', async (t) => {
  const said = [];
  t.mock.method(console, 'warn', (...parts) => said.push(parts.join(' ')));
  for (const broken of ['import { gone } from "parts"; export const text = gone;', 'import "not-installed"; export const text = 1;', 'export const text = ;']) {
    const root = await mkdtemp(fileURLToPath(new URL('../test/.broken-', import.meta.url)));
    t.after(() => rm(root, { recursive: true, force: true }));
    const file = async (name, content) => { await mkdir(path.dirname(path.join(root, name)), { recursive: true }); await writeFile(path.join(root, name), content); };
    await file('package.json', '{"name":"broken","private":true,"type":"module"}');
    for (const [name, code] of [['kit', 'export { image } from "./image.js"; export { text } from "./text.js";'], ['parts', 'export const other = 1;']]) { await file(`node_modules/${name}/package.json`, `{"name":"${name}","type":"module","main":"index.js","sideEffects":false}`); await file(`node_modules/${name}/index.js`, code); }
    await file('node_modules/kit/image.js', 'export const image = "kit-image";');
    await file('node_modules/kit/text.js', broken);
    await file('sp/components/Kit.tsx', 'import { image } from "kit";\nexport function Kit() { return <p>{image}</p>; }');
    // One that needs a browser is no mistake.
    await file('sp/components/Wide.tsx', 'const width = window.innerWidth;\nexport function Wide() { return <p>{width}</p>; }');
    const island = (name) => ({ id: `island-${name.toLowerCase()}`, namespace: `demo/${name}`, source: `sp/components/${name}.tsx`, exportName: name, ssrCases: [{ key: 'plain', props: {}, hasChildren: false }] });
    said.length = 0;
    const manifest = await buildReactIslands({ root, dir: 'sp', logLevel: 'silent', islands: [island('Kit'), island('Wide')] });
    assert.equal(manifest['demo/Kit'].ssr, undefined);
    assert.equal(said.length, 1, `${broken}: ${said.join('\n')}`);
    assert.match(said[0], /sp\/components\/Kit\.tsx isn't in the HTML until its JavaScript runs/);
  }
});

test("a React island needs no JSX comment beside the starter's tsconfig.json", async (t) => {
  const starter = await readFile(new URL('../../create-spacepress/template/tsconfig.json', import.meta.url), 'utf8');
  assert.equal(JSON.parse(starter).compilerOptions.jsxImportSource, 'spacepress');
  for (const installed of [false, true]) {
    const root = await mkdtemp(fileURLToPath(new URL('../test/.jsx-source-', import.meta.url)));
    t.after(() => rm(root, { recursive: true, force: true }));
    await mkdir(path.join(root, 'sp/components'), { recursive: true });
    await writeFile(path.join(root, 'tsconfig.json'), starter);
    if (installed) await cp(fileURLToPath(new URL('../../../types/spacepress', import.meta.url)), path.join(root, 'node_modules/spacepress'), { recursive: true });
    await writeFile(path.join(root, 'sp/components/Name.tsx'), 'export function Name({ children }: { children: string }) { return <><b>{children}</b></>; }\n');
    await writeFile(path.join(root, 'sp/components/Hello.tsx'), `
      "use client";
      import { useState } from "react";
      import { Name } from "./Name";
      export const islandRuntime = "react";
      export function Hello() { const [name] = useState("Ada"); const rest = { id: "x" }; return <p {...rest} key="p"><Name>{name}</Name></p>; }
    `);
    const manifest = await buildReactIslands({
      root, dir: 'sp', logLevel: 'silent',
      islands: [{
        id: 'island-hello', namespace: 'demo/Hello', source: 'sp/components/Hello.tsx', exportName: 'Hello',
        ssrCases: [{ key: 'k', props: {}, hasChildren: false }],
      }],
    });
    assert.equal(manifest['demo/Hello'].ssr?.k, '<p id="x"><b>Ada</b></p>', `spacepress installed: ${installed}`);
  }
});

test("workers, files without imports and code samples keep their meaning beside the starter's tsconfig.json", async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('../test/.jsx-source-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, 'sp/components'), { recursive: true });
  await cp(fileURLToPath(new URL('../../create-spacepress/template/tsconfig.json', import.meta.url)), path.join(root, 'tsconfig.json'));
  await writeFile(path.join(root, 'sp/components/worker.tsx'), 'export {}; const rest = {}; const _createElement = 1; self.postMessage(_createElement + [<b>one</b>, <i {...rest} key="k">two</i>].length);\n');
  await writeFile(path.join(root, 'sp/components/bare-file.tsx'), 'const rest = {}; (globalThis as any).bare = [<b>one</b>, <i {...rest} key="k">two</i>].length;\n');
  await writeFile(path.join(root, 'sp/components/Sample.tsx'), `
    "use client";
    import source from "./raw-file.tsx?raw";
    export function Sample() {
      const start = () => new Worker(new URL("./worker.tsx", import.meta.url), { type: "module" });
      return <pre onClick={start}>{\`é😀
import { jsx as _jsx } from "spacepress/jsx-runtime";
var _x = require("spacepress/jsx-runtime")\`}{source}</pre>;
    }
  `);
  await writeFile(path.join(root, 'sp/components/raw-file.tsx'), 'import { jsx as _raw } from "spacepress/jsx-runtime";\n');
  await writeFile(path.join(root, 'sp/components/Named.tsx'), '"use client"; const _jsx = 1; export function Named() { return <b>named{_jsx}</b>; }\n');
  await writeFile(path.join(root, 'sp/components/Bare.tsx'), '"use client"; import "./bare-file"; export function Bare() { return <b>bare</b>; }\n');
  await writeFile(path.join(root, 'sp/components/names.ts'), 'export function require(name: string) { return name; }\n');
  await writeFile(path.join(root, 'sp/components/Own.tsx'), '"use client"; function require(name: string) { return name; } const label = require("spacepress/jsx-runtime"); export function Own() { return <b>{label}</b>; }\n');
  await writeFile(path.join(root, 'sp/components/Imported.tsx'), '"use client"; import { require } from "./names"; const label = require("spacepress/jsx-runtime"); export function Imported() { return <b>{label}</b>; }\n');
  await writeFile(path.join(root, 'sp/components/Taken.tsx'), '"use client"; const { require } = { require: (name: string) => name }; const label = require("spacepress/jsx-runtime"); export function Taken() { return <b>{label}</b>; }\n');
  const island = (name) => ({ id: `island-${name.toLowerCase()}`, namespace: `demo/${name}`, source: `sp/components/${name}.tsx`, exportName: name, ssrCases: [{ key: 'k', props: {}, hasChildren: false }] });
  const manifest = await buildReactIslands({
    root, dir: 'sp', logLevel: 'silent', islands: ['Sample', 'Bare', 'Named', 'Own', 'Imported', 'Taken'].map(island),
  });
  for (const name of ['Own', 'Imported', 'Taken']) {
    assert.equal(manifest[`demo/${name}`].ssr?.k, '<b>spacepress/jsx-runtime</b>', `${name}: a \`require\` of the file's own loads nothing`);
  }
  assert.equal(manifest['demo/Named'].ssr?.k, '<b>named<!-- -->1</b>', 'a name of the app that the JSX compiler also uses');
  assert.match(manifest['demo/Sample'].ssr?.k ?? '', /spacepress\/jsx-runtime/);
  const built = (await readdir(path.join(root, 'public/spacepress-islands'), { recursive: true })).filter((file) => file.endsWith('.js'));
  const text = (await Promise.all(built.map((file) => readFile(path.join(root, 'public/spacepress-islands', file), 'utf8')))).join('\n');
  const html = (manifest['demo/Sample'].ssr?.k ?? '').replaceAll('&quot;', '"');
  for (const text of ['import { jsx as _jsx } from "spacepress/jsx-runtime";', 'var _x = require("spacepress/jsx-runtime")', 'import { jsx as _raw } from "spacepress/jsx-runtime";']) {
    assert.ok(html.includes(text), `a visitor reads \`${text}\` as written: ${html}`);
  }
});
