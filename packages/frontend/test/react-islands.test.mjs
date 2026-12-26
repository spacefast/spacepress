import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile, realpath } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { buildReactIslands } from '../src/index.mjs';
import { imageSize, projectAlias } from '../src/project-names.mjs';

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

/** What the build drew for an imported app's pages, by the digest of a page's islands. */
const drawingsOf = async (root) => JSON.parse(await readFile(path.join(root, 'sp/_generated/react-islands.json'), 'utf8')).drawings;

test('each island names its stylesheets in import order, and shares the compiler\'s', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('../test/.style-order-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  const file = async (name, content) => { await mkdir(path.dirname(path.join(root, name)), { recursive: true }); await writeFile(path.join(root, name), content); };
  await file('package.json', '{"name":"order","private":true,"type":"module"}');
  for (const [name, text] of [['base.css', '.base { color: red }'], ['more.css', '.more { color: blue }'], ['card.module.css', '.card { color: red }'], ['a.module.css', '.a { color: red }'], ['b.css', '.b { color: red }'], ['list.module.css', '.item { color: red } @keyframes in { to { top: 0 } }']]) await file(`sp/components/${name}`, text);
  await file('sp/components/Card.tsx', 'import s from "./card.module.css"; export const Card = () => <i className={s.card} />;');
  await file('sp/components/A.tsx', 'import "./base.css"; import "./more.css"; import { Card } from "./Card"; import s from "./a.module.css"; import list from "./list.module.css"; export function A() { return <p className={s.a + " " + list.item}><Card /></p>; }');
  await file('sp/components/B.tsx', 'import "./base.css"; import "./more.css"; import "./b.css"; import { Card } from "./Card"; export function B() { return <Card />; }');
  const island = (name) => ({ id: `island-${name.toLowerCase()}`, namespace: `order/${name}`, source: `sp/components/${name}.tsx`, exportName: name, ssrCases: [{ key: 'k', props: {}, hasChildren: false }] });
  await file('sp/app/page.tsx', 'import { A } from "../components/A"; export default () => <A />;');
  process.env.SP_FRONTEND_REACT_APP = 'next';
  t.after(() => { delete process.env.SP_FRONTEND_REACT_APP; });
  const options = { root, dir: 'sp', logLevel: 'silent', pages: [{ file: 'sp/app/page.tsx', layouts: [], pattern: '/' }], islands: [island('A'), island('B')], styles: { 'sp/components/list.module.css': { file: 'list-1.css', classes: { item: 'list_item base_row' }, composed: ['base-1.css'] } } };
  const made = await buildReactIslands(options);
  const { A, B } = { A: made['order/A'], B: made['order/B'] };
  assert.equal(A.source, 'sp/components/A.tsx');
  const rules = async (list) => Promise.all(list.map(async (href) => href.startsWith('/') ? [...(await readFile(path.join(root, 'public', href), 'utf8')).matchAll(/\._?([a-z]+)[^{]*\{/g)].map(([, name]) => name).join() : href));
  assert.deepEqual(await rules(A.styles), ['base,more', 'card', 'a', 'base-1.css', 'list-1.css']);
  assert.deepEqual(await rules(B.styles), ['base,more', 'b', 'card']);
  assert.match(Object.values(await drawingsOf(root))[0].html[0], /class="_a_\w+ list_item base_row"/);
  assert.ok(![...A.links, ...B.links].some(({ rel }) => rel === 'stylesheet'));
  // A project written by hand links Vite's own files, with every rule in them.
  delete process.env.SP_FRONTEND_REACT_APP;
  const hand = await buildReactIslands(options);
  assert.equal(hand['order/A'].styles, undefined);
  const sheets = hand['order/A'].links.filter(({ rel }) => rel === 'stylesheet').map(({ href }) => href);
  const text = (await Promise.all(sheets.map((href) => readFile(path.join(root, 'public', href), 'utf8')))).join('');
  for (const name of ['base', 'more', '_card_', '_a_', '_item_']) assert.ok(text.includes(`.${name}`), `${name} is in ${text}`);
  assert.match(hand['order/A'].ssr.k, /class="_a_\w+ _item_\w+"/);
});

test('the build runs an imported app\'s pages and draws each island as its page shows it', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('../test/.draw-', import.meta.url)));
  t.after(() => { delete process.env.SP_FRONTEND_REACT_APP; return rm(root, { recursive: true, force: true }); });
  const said = [];
  // The bundler warns about each "use client" here too.
  t.mock.method(console, 'warn', (...parts) => { if (!parts.join(' ').startsWith('[MODULE_LEVEL')) said.push(parts.join(' ')); });
  const file = async (name, content) => { await mkdir(path.dirname(path.join(root, name)), { recursive: true }); await writeFile(path.join(root, name), content); };
  const at = 'const at = () => { const a = globalThis[Symbol.for("spacepress.address")]; if (a) a.read = true; return a?.path ?? "/"; };';
  await file('package.json', '{"name":"draw","private":true,"type":"module"}');
  await file('sp/tsconfig.json', '{"compilerOptions":{"jsx":"react-jsx","jsxImportSource":"spacepress"}}');
  const island = (name, body) => file(`sp/components/${name}.tsx`, `/** @jsxImportSource react */\n"use client"; ${body}`);
  await island('Note', 'export function Note({ text }) { return <p>{text}</p>; }');
  await island('Path', `${at} export function Path({ children }) { return <nav title={at()}>{children}</nav>; }`);
  await island('Menu', `${at} export function Menu() { return <i>{at() === "/a/one" ? "one" : at().split("/").length}</i>; }`);
  await island('Clock', 'export function Clock() { return <b>{Date.now()}</b>; }');
  await island('Bad', 'export function Bad() { if (typeof window === "undefined") throw new Error("The shed is locked"); return <p />; }');
  await file('sp/app/layout.tsx', 'import { headers, cookies } from "spacepress/server"; import { Path } from "../components/Path"; export default async function L({ children }) { const theme = (await headers()).get("x-theme") ?? cookies().get("t")?.value; return <main className={theme}><Path>{children}</Path></main>; }');
  await file('sp/app/a/[slug]/page.tsx', 'import { notFound } from "spacepress/app"; import { Note } from "../../../components/Note"; import { Menu } from "../../../components/Menu"; const all = { one: "One", two: "Two" }; export default async function P({ params }) { const name = all[params.slug]; if (!name) notFound(); return <><Note text={name} /><Menu /></>; }');
  await file('sp/app/a/[slug]/addresses.ts', 'export default async () => [{ slug: "one" }, { slug: "two" }];');
  await file('sp/app/hi/[name]/page.tsx', 'import { Note } from "../../../components/Note"; export default function P({ params }) { return <Note text={"Hi " + params.name} />; }');
  await file('sp/app/page.tsx', 'import { Clock } from "../components/Clock"; export default function P() { return <Clock />; }');
  await file('sp/app/bad/page.tsx', 'import { Bad } from "../../components/Bad"; import { Note } from "../../components/Note"; export default function P() { return <><Bad /><Note text="after" /></>; }');
  await file('sp/app/live/page.tsx', 'import { Note } from "../../components/Note"; export default async function P() { const text = await fetch("https://visitor.example").then((r) => r.text(), (error) => { console.error(error.stack); throw error; }); return <Note text={text} />; }');
  const page = (name, pattern, more) => ({ file: `sp/app/${name}page.tsx`, layouts: ['sp/app/layout.tsx'], pattern, ...more });
  const islands = ['Note', 'Path', 'Menu', 'Clock', 'Bad'].map((name) => ({ id: `island-${name.toLowerCase()}`, namespace: `draw/${name}`, source: `sp/components/${name}.tsx`, exportName: name, ssrCases: [] }));
  const pages = [page('a/[slug]/', '/a/:slug', { addresses: 'sp/app/a/[slug]/addresses.ts' }), page('hi/[name]/', '/hi/:name'), page('', '/'), page('bad/', '/bad', { layouts: [] }), page('live/', '/live')];
  const options = { root, dir: 'sp', logLevel: 'warn', islands, pages };
  assert.equal((await buildReactIslands(options))['draw/Note'].ssr, undefined);
  assert.equal(await drawingsOf(root), undefined, 'only an imported app\'s pages are run');
  process.env.SP_FRONTEND_REACT_APP = 'next';
  await buildReactIslands(options);
  const drawings = await drawingsOf(root);
  const shown = (name, props, inside) => `draw/${name}\n${JSON.stringify(props)}\n${inside === undefined ? 0 : 1}(${inside ?? ''})`;
  const slot = '<sp-slot style="display:contents" data-sp-slot=""></sp-slot>';
  const on = (at, inside) => digest(`${shown('Path', {}, inside)}@${at}`);
  const clock = drawings[on('/', shown('Clock', {}))];
  assert.match(clock.html[1], /^<b>\d+<\/b>$/);
  // The one around it could have read the clock too, once its children were drawn.
  assert.equal(clock.redraw, 0);
  delete drawings[on('/', shown('Clock', {}))];
  // The names, props and places of all of a page's islands, and its address.
  assert.deepEqual(drawings, Object.fromEntries([['one', 'One', 'one'], ['two', 'Two', '3']].map(([slug, text, menu]) => [on(`/a/${slug}`, shown('Note', { text }) + shown('Menu', {})), { html: [`<nav title="/a/${slug}">${slot}</nav>`, `<p>${text}</p>`, `<i>${menu}</i>`] }])));
  assert.deepEqual(said, ['sp/components/Bad.tsx: Bad isn\'t in the page\'s first HTML on /bad, and neither are the ones around it and after it, because it can\'t be drawn during the build (The shed is locked). The browser draws it.',
    '/live: some browser components aren\'t in the first HTML, because it loads data over the network for each request. The browser draws them.',
    '/a/:slug, /: some browser components aren\'t in the first HTML, because it reads cookies or headers. A visitor for whom that changes what a component is given gets none of them, since one can change what the others show. The browser draws them.',
    '/hi/:name: some browser components aren\'t in the first HTML, because the build found no address of it in generateStaticParams, a link or the sitemap. The browser draws them.']);
  process.env.SP_REQUIRE_HTML = '1';
  t.after(() => { delete process.env.SP_REQUIRE_HTML; });
  await assert.rejects(buildReactIslands(options), /missing from the first HTML/);
});

const digest = (text) => createHash('sha256').update(text).digest('hex').slice(0, 16);
/** An island as the key of its page's drawing has it: its name, its props, and the islands in its children. */
const one = (name, props = {}, inside) => `live/${name}\n${JSON.stringify(props)}\n${inside === undefined ? 0 : 1}(${inside ?? ''})`;
/** All HTML of all pages, without React's comments and the places for children. */
const texts = (drawings) => Object.values(drawings).flatMap(({ html }) => html).filter((html) => html !== null).map((html) => html.replace(/<!-- -->|<sp-slot[^>]*><\/sp-slot>/g, ''));

/** An imported app of `files` in a folder of its own, and what the build says and draws. */
async function imported(t, files, islands, pages, more = {}) {
  const root = await mkdtemp(fileURLToPath(new URL('../test/.live-', import.meta.url)));
  t.after(() => { delete process.env.SP_FRONTEND_REACT_APP; return rm(root, { recursive: true, force: true }); });
  const said = [];
  t.mock.method(console, 'warn', (...parts) => { if (!parts.join(' ').startsWith('[MODULE_LEVEL') && !parts.join(' ').includes('has been externalized')) said.push(parts.join(' ')); });
  await writeAll(root, { 'package.json': '{"name":"live","private":true,"type":"module"}', 'sp/tsconfig.json': '{"compilerOptions":{"jsx":"react-jsx","jsxImportSource":"spacepress"}}', ...files });
  process.env.SP_FRONTEND_REACT_APP = 'next';
  await buildReactIslands({ root, dir: 'sp', logLevel: 'warn', pages, ...more, islands: islands.map((item) => typeof item === 'string' ? { name: item } : item).map(({ name, ...rest }) => ({ id: `island-${name.toLowerCase()}`, namespace: `live/${name}`, source: `sp/components/${name}.tsx`, exportName: name, ssrCases: [], ...rest })) });
  return { drawings: await drawingsOf(root), said, root };
}
async function writeAll(root, files) { for (const [name, content] of Object.entries(files)) { await mkdir(path.dirname(path.join(root, name)), { recursive: true }); await writeFile(path.join(root, name), content); } }
/** One page per entry, with an import for each island its code shows. */
const pageFiles = (pages) => Object.fromEntries(Object.entries(pages).map(([name, code]) => [`sp/app/${name}/page.tsx`, `${[...new Set(code.match(/<([A-Z]\w*)/g)?.map((tag) => tag.slice(1)))].map((tag) => `import { ${tag} } from "../../components/${tag}";`).join(' ')} ${code}`]));
const pageList = (pages, layouts = []) => Object.keys(pages).map((name) => ({ file: `sp/app/${name}/page.tsx`, layouts, pattern: `/${name}` }));
const waits = (names, reason) => `${names}: some browser components aren't in the first HTML, because ${reason}. The browser draws them.`;
const NETWORK = 'it loads data over the network for each request';
const readAddress = 'const at = () => { const a = globalThis[Symbol.for("spacepress.address")]; if (a) a.read = true; return a?.path ?? "/"; };';

test('the build finds pages by the links it draws and by the sitemap', async (t) => {
  const page = (name, pattern) => ({ file: `sp/app/${name}page.tsx`, layouts: [], pattern });
  const { drawings, said } = await imported(t, {
    'sp/components/Nav.tsx': '"use client"; export function Nav({ to }) { return <p><a href={to}>next</a><a href="https://else.example/post/away">away</a><a href="//else.example/post/off">off</a></p>; }',
    'sp/components/Post.tsx': '"use client"; export function Post({ text }) { return <b>{text}</b>; }',
    'sp/app/page.tsx': 'import { Nav } from "../components/Nav"; export default () => <><Nav to="/post/one?a=1&b=2#c" /><a href="/post/server%20side">x</a></>;',
    'sp/app/post/[slug]/page.tsx': 'import { notFound } from "spacepress/app"; import { Nav } from "../../../components/Nav"; import { Post } from "../../../components/Post"; const all = { one: "/post/two", two: "/post/lost", "server side": "/", mapped: "/" }; export default ({ params }) => { if (!all[params.slug]) notFound(); return <><Post text={"I am " + params.slug} /><Nav to={all[params.slug]} /></>; };',
    'sp/app/post/new/page.tsx': 'import { Post } from "../../../components/Post"; export default () => <Post text="the form" />;',
    'sp/app/sitemap.xml/route.ts': 'export async function GET() { return new Response("<urlset><url><loc>https://live.example/post/mapped</loc></url><url><loc>https://live.example/post/new</loc></url></urlset>"); }',
    'sp/app/far.xml/route.ts': 'export async function GET() { return new Response(await (await fetch("https://live.example/list")).text()); }',
  }, ['Nav', 'Post'], [page('', '/'), page('post/new/', '/post/new'), page('post/[slug]/', '/post/:slug')], { sitemaps: [{ file: 'sp/app/far.xml/route.ts', path: '/far.xml' }, { file: 'sp/app/sitemap.xml/route.ts', path: '/sitemap.xml' }] });
  assert.deepEqual(texts(drawings).filter((html) => html.startsWith('<b>')).sort(), ['<b>I am mapped</b>', '<b>I am one</b>', '<b>I am server side</b>', '<b>I am two</b>', '<b>the form</b>']);
  assert.deepEqual(said, []);
});

test('pages without browser components lead to more pages too', async (t) => {
  const page = (name, pattern) => ({ file: `sp/app/${name}page.tsx`, layouts: [], pattern });
  const { drawings } = await imported(t, {
    'sp/components/Post.tsx': '"use client"; export function Post({ text }) { return <b>{text}</b>; }',
    'sp/app/page.tsx': 'export default () => <a href="/list/all">x</a>;',
    'sp/app/list/[name]/page.tsx': 'export default ({ params }) => params.name === "all" ? <a href="/post/one">x</a> : null;',
    'sp/app/post/[slug]/page.tsx': 'import { Post } from "../../../components/Post"; export default ({ params }) => <Post text={"I am " + params.slug} />;',
  }, ['Post'], [page('', '/'), page('list/[name]/', '/list/:name'), page('post/[slug]/', '/post/:slug')]);
  assert.deepEqual(texts(drawings), ['<b>I am one</b>']);
});

test('a page that loads data is drawn as it is without it, and says that it waits', async (t) => {
  const { drawings, said } = await imported(t, {
    'sp/components/Card.tsx': '"use client"; export function Card({ json }) { return <b>{JSON.parse(json).text}</b>; }',
    'sp/app/page.tsx': 'import { Card } from "../components/Card"; export default async () => { let text = "offline"; try { text = await (await fetch("https://api.example")).text(); } catch {} return <Card json={JSON.stringify({ text })} />; };',
  }, ['Card'], [{ file: 'sp/app/page.tsx', layouts: [], pattern: '/' }]);
  // Under the key of exactly these props, so only for a visitor whose own page says the same.
  assert.deepEqual(drawings, { [digest(one('Card', { json: '{"text":"offline"}' }))]: { html: ['<b>offline</b>'] } });
  assert.deepEqual(said, [waits('/', NETWORK)]);
});

test('an island sees what the ones before it on its page changed, and nothing of another page', async (t) => {
  const keeps = { Module: ['import { store } from "../lib/store";', 'store'], Global: ['const all = globalThis;', '(all.kept ??= {})'], Package: ['import { store } from "keeper";', 'store'], Common: ['import keeper from "common-keeper";', 'keeper'], Node: ['const { env } = globalThis.process ?? { env: {} };', 'env'], Proto: ['', 'Array.prototype'], Inside: ['import { useContext } from "react"; import { Box } from "../lib/box";', 'useContext(Box)'] };
  const files = {
    'node_modules/keeper/package.json': '{"name":"keeper","type":"module","main":"index.js"}',
    'node_modules/keeper/index.js': 'export const store = {};',
    'node_modules/common-keeper/package.json': '{"name":"common-keeper","main":"index.js"}',
    'node_modules/common-keeper/index.js': 'module.exports = {};',
    'sp/lib/store.ts': 'export const store = {};',
    'sp/lib/box.ts': 'import { createContext } from "react"; export const Box = createContext({});',
    // The object in the context is made by the island around the others.
    'sp/components/Access.tsx': '"use client"; import { useState } from "react"; import { Box } from "../lib/box"; export function Access({ children }) { const [box] = useState(() => ({})); return <Box.Provider value={box}>{children}</Box.Provider>; }',
  };
  const names = Object.keys(keeps);
  for (const [name, [head, at]] of Object.entries(keeps)) {
    files[`sp/components/Tell${name}.tsx`] = `"use client"; ${head} export function Tell${name}({ text }) { ${at}.title = text; return <h1>{text}</h1>; }`;
    files[`sp/components/Read${name}.tsx`] = `"use client"; ${head} export function Read${name}({ n }) { return <i>{${at}.title ?? "nothing"}{n}</i>; }`;
  }
  const use = (kind, n) => names.map((name) => `<${kind}${name} ${kind === 'Tell' ? 'text="SECRET"' : `n="${n}"`} />`).join('');
  const pages = {
    members: `import { store } from "../../lib/store"; import { cookies } from "spacepress/server"; export default () => { store.title = globalThis.kept = "SECRET"; return <Access>${use('Tell')}${use('Read', 1)}</Access>; };`,
    open: `export default () => <Access>${use('Read', 2)}</Access>;`,
    // The reader comes first, as in one React tree.
    late: `export default () => <Access>${use('Read', 3)}${use('Tell')}</Access>;`,
    // What this writes depends on the visitor. The build is one without a cookie.
    asks: `import { cookies } from "spacepress/server"; export default () => <Access>${use('Tell').replaceAll('text="SECRET"', 'text={cookies().get("in") ? "MEMBER" : "GUEST"}')}${use('Read', 4)}</Access>;`,
  };
  const { drawings, said } = await imported(t, { ...files, ...pageFiles(pages) }, ['Access', ...names.flatMap((name) => [`Tell${name}`, `Read${name}`])], pageList(pages));
  const reads = (n) => names.map((name) => one(`Read${name}`, { n: String(n) })).join('');
  const tells = (text) => names.map((name) => one(`Tell${name}`, { text })).join('');
  const shown = (inside) => texts({ page: drawings[digest(one('Access', {}, inside))] }).filter((html) => html.startsWith('<i>'));
  assert.deepEqual(shown(tells('SECRET') + reads(1)), names.map(() => '<i>SECRET1</i>'));
  assert.deepEqual(shown(reads(2)), names.map(() => '<i>nothing2</i>'));
  assert.deepEqual(shown(reads(3) + tells('SECRET')), names.map(() => '<i>nothing3</i>'));
  assert.deepEqual(shown(tells('GUEST') + reads(4)), names.map(() => '<i>GUEST4</i>'));
  assert.equal(Object.keys(drawings).length, 4, 'a visitor with a cookie has another page');
  assert.deepEqual(said, [waits('/asks', 'it reads cookies or headers. A visitor for whom that changes what a component is given gets none of them, since one can change what the others show')]);
});

test('a drawing has no network, and waits for nothing but a file', async (t) => {
  let asked = 0;
  const server = createServer((_request, response) => { asked += 1; response.setHeader('access-control-allow-origin', '*'); response.end('{"name":"BUILD-MACHINE"}'); });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  t.after(() => server.close());
  const { port } = server.address();
  const at = `127.0.0.1:${port}`;
  const wait = (work) => `let p; const get = () => p ??= ${work}; function In() { return <b>{String(use(get()))}</b>; }`;
  const views = {
    Fetch: wait(`fetch("http://${at}/").then((r) => r.json()).then((it) => it.name, () => "FAILED")`),
    Http: `import http from "node:http"; ${wait(`new Promise((done) => http.get("http://${at}/", () => done("ANSWERED")).on("error", () => done("FAILED")))`)}`,
    Https: `import { get as ask } from "node:https"; ${wait(`new Promise((done) => ask("https://${at}/", () => done("ANSWERED")).on("error", () => done("FAILED")))`)}`,
    Net: `import { connect } from "node:net"; ${wait(`new Promise((done) => connect(${port}, "127.0.0.1", () => done("CONNECTED")).on("error", () => done("FAILED")))`)}`,
    Socket: wait(`new Promise((done) => { const s = new WebSocket("ws://${at}"); s.onopen = s.onerror = () => done("ANSWERED"); })`),
    Never: wait('new Promise(() => {})'),
    Timer: wait('new Promise((done) => setTimeout(done, 5, "LATE"))'),
    Part: 'const Later = lazy(() => import("./lazy-part")); const In = () => <Later />;',
  };
  const names = Object.keys(views);
  const files = { 'sp/components/lazy-part.tsx': 'export default function Part() { return <b>part</b>; }' };
  for (const [name, code] of Object.entries(views)) files[`sp/components/${name}.tsx`] = `"use client"; import { lazy, Suspense, use } from "react"; ${code} export function ${name}() { return <Suspense fallback={<i>wait</i>}><In /></Suspense>; }`;
  const pages = { all: `export default () => <>${names.map((name) => `<${name} />`).join('')}</>;` };
  const started = Date.now();
  const { drawings } = await imported(t, { ...files, ...pageFiles(pages) }, names, pageList(pages));
  const fallback = '<!--$!--><template data-dgst="spacepress"></template><i>wait</i><!--/$-->';
  // A WebSocket uses chance.
  assert.deepEqual(Object.values(drawings), [{ html: [...names.slice(0, -1).map(() => fallback), '<!--$--><b>part</b><!--/$-->'], redraw: names.indexOf('Socket') }]);
  assert.equal(asked, 0);
  assert.ok(Date.now() - started < 60_000, 'far less than a time limit for each of them');
});

test('a fallback that changes what the next island shows leaves the page to the browser', async (t) => {
  // In one React tree, `Two` is drawn before the fallback of the one before it.
  const { drawings, said } = await imported(t, {
    'sp/lib/store.ts': 'export const store = { n: 0 };',
    'sp/components/One.tsx': '"use client"; import { Suspense, use } from "react"; import { store } from "../lib/store"; const never = new Promise(() => {}); const In = () => { use(never); return null; }; const Wait = () => { store.n = 1; return <i>wait</i>; }; export function One() { return <Suspense fallback={<Wait />}><In /></Suspense>; }',
    'sp/components/Two.tsx': '"use client"; import { store } from "../lib/store"; export function Two() { return <b>{store.n}</b>; }',
    ...pageFiles({ a: 'export default () => <><One /><Two /></>;' }),
  }, ['One', 'Two'], pageList({ a: 1 }));
  assert.deepEqual(drawings, {});
  assert.deepEqual(said, [waits('/a', 'one of them waits for something, and the build can\'t tell whether that changes what another one shows')]);
});

test('an address the build doesn\'t know, or can\'t draw, gets nothing made for another one', async (t) => {
  const { drawings, said } = await imported(t, {
    'sp/components/Lock.tsx': `"use client"; ${readAddress} export function Lock() { return <b>{["minutes"].includes(at().split("/").pop()) ? "Members only" : "Free"}</b>; }`,
    'sp/components/Fails.tsx': `"use client"; ${readAddress} export function Fails() { if (at() === "/docs/one") throw new Error("not here"); return <b>Shown</b>; }`,
    'sp/app/docs/[slug]/page.tsx': 'import { Lock } from "../../../components/Lock"; import { Fails } from "../../../components/Fails"; export default () => <><Lock /><Fails /></>;',
    'sp/app/docs/[slug]/addresses.ts': 'export default async () => [{ slug: "one" }, { slug: "two" }];',
    'sp/app/not-found.tsx': 'import { Lock } from "../components/Lock"; export default () => <Lock />;',
  }, ['Lock', 'Fails'], [{ file: 'sp/app/docs/[slug]/page.tsx', layouts: [], pattern: '/docs/:slug', addresses: 'sp/app/docs/[slug]/addresses.ts' }, { file: 'sp/app/not-found.tsx', layouts: [], pattern: '*', missing: true }]);
  const both = one('Lock') + one('Fails');
  assert.deepEqual(drawings, { [digest(`${both}@/docs/one`)]: { html: ['<b>Free</b>', null] }, [digest(`${both}@/docs/two`)]: { html: ['<b>Free</b>', '<b>Shown</b>'] } });
  assert.deepEqual(said, ['sp/components/Fails.tsx: Fails isn\'t in the page\'s first HTML on /docs/one, and neither are the ones around it and after it, because it can\'t be drawn during the build (not here). The browser draws it.',
    waits('The page for a missing address', 'they read the address, which can be any')]);
});

test('an island whose props are written in the source is drawn for a page that is nothing else', async (t) => {
  // The run of the page takes the other branch, as a page does whose answer comes from `getStaticProps`.
  const { drawings, said } = await imported(t, {
    'sp/components/Post.tsx': '"use client"; export function Post({ json }) { return <h1>{JSON.parse(json).title}</h1>; }',
    'sp/components/Spot.tsx': `"use client"; ${readAddress} export function Spot() { return <b>{at()}</b>; }`,
    // Both fail alone. A page has the first one in its place, and nobody has the second.
    'sp/components/Needs.tsx': '"use client"; import { useContext } from "react"; import { Box } from "../lib/box"; export function Needs() { return <i>{useContext(Box).n}</i>; }',
    'sp/components/Lost.tsx': '"use client"; import { useContext } from "react"; import { Box } from "../lib/box"; export function Lost() { return <i>{useContext(Box).n}</i>; }',
    'sp/components/Box.tsx': '"use client"; import { Box as Context } from "../lib/box"; export function Box({ children }) { return <Context.Provider value={{ n: 1 }}>{children}</Context.Provider>; }',
    'sp/lib/box.ts': 'import { createContext } from "react"; export const Box = createContext(null);',
    'sp/app/b/page.tsx': 'import { Box } from "../../components/Box"; import { Needs } from "../../components/Needs"; export default () => <Box><Needs /></Box>;',
    'sp/app/a/page.tsx': 'import { Post } from "../../components/Post"; export default ({ kept }) => kept ? <Post json=\'{"title":"First"}\' /> : null;',
  }, [{ name: 'Post', ssrCases: [{ key: 'k', props: { json: '{"title":"First"}' }, hasChildren: false }, { key: 'c', props: {}, hasChildren: true }] }, ...['Spot', 'Needs', 'Lost'].map((name) => ({ name, ssrCases: [{ key: 'k', props: {}, hasChildren: false }] })), 'Box'], pageList({ a: 1, b: 1 }));
  assert.deepEqual(drawings, { [digest(one('Post', { json: '{"title":"First"}' }))]: { html: ['<h1>First</h1>'] }, [digest(one('Box', {}, one('Needs')))]: { html: ['<sp-slot style="display:contents" data-sp-slot=""></sp-slot>', '<i>1</i>'] } });
  assert.equal(said.length, 1, said.join('\n'));
  assert.match(said[0], /^sp\/components\/Lost\.tsx: Lost isn't in the page's first HTML, because it can't be drawn during the build/);
});

test('an error beside a drawing never ends the build, and one that stops it names the file', async (t) => {
  const { drawings, said } = await imported(t, {
    'sp/components/Loose.tsx': '"use client"; import { useState } from "react"; Promise.reject(new Error("at load")); export function Loose({ json }) { const { data } = JSON.parse(json); useState(() => { setTimeout(() => { throw new Error("later"); }); return (async () => data.rows)(); }); return <h1>Orders</h1>; }',
    'sp/components/Quits.tsx': '"use client"; export function Quits() { process.exit(3); return <b />; }',
    'sp/app/page.tsx': 'import { Loose } from "../components/Loose"; import { Quits } from "../components/Quits"; export default () => { Promise.reject(new Error("beside the page")); return <><Loose json="{}" /><Quits /></>; };',
  }, ['Loose', 'Quits'], [{ file: 'sp/app/page.tsx', layouts: [], pattern: '/' }]);
  assert.deepEqual(Object.values(drawings), [{ html: ['<h1>Orders</h1>', null] }]);
  assert.deepEqual(said, ['sp/components/Quits.tsx: Quits isn\'t in the page\'s first HTML on /, and neither are the ones around it and after it, because it can\'t be drawn during the build (it ends the process). The browser draws it.']);
  // A page that ends the process of them all loses only its own.
  const pages = { first: 'export default () => <Note text="first" />;', ends: 'export default () => { process.kill(process.pid, "SIGKILL"); return <Note text="ends" />; };', last: 'export default () => <Note text="last" />;' };
  const gone = await imported(t, { 'sp/components/Note.tsx': '"use client"; export function Note({ text }) { return <b>{text}</b>; }', ...pageFiles(pages) }, ['Note'], pageList(pages));
  assert.deepEqual(texts(gone.drawings).sort(), ['<b>first</b>', '<b>last</b>']);
  assert.deepEqual(gone.said, ['sp/app/ends/page.tsx can\'t run during the build (its process ended), so its browser components may be missing from the page\'s first HTML.']);
});

test('a file that two others import runs once in a drawing and once for the pages', async (t) => {
  const pages = { a: 'import { both } from "../../lib/both"; export default () => <Whole text={both()} />;' };
  const { drawings, said } = await imported(t, {
    'node_modules/counted/package.json': '{"name":"counted","type":"module","main":"index.js"}',
    'node_modules/counted/index.js': 'const all = globalThis; all.packed = (all.packed ?? 0) + 1; export const packed = () => all.packed;',
    'sp/lib/plan.ts': 'import { createContext } from "react"; const all: any = globalThis; all.ran = (all.ran ?? 0) + 1; export const ran = () => all.ran; export const Plan = createContext("none"); export const store = { value: "unset" };',
    'sp/lib/Give.tsx': 'import { packed } from "counted"; import { Plan, store } from "./plan"; store.value = "set"; export const p = packed; export const Give = ({ children }) => <Plan.Provider value="pro">{children}</Plan.Provider>;',
    'sp/lib/Take.tsx': 'import { useContext } from "react"; import { packed } from "counted"; import { Plan, ran, store } from "./plan"; export const Take = () => <b>{useContext(Plan)} {store.value} {ran()} {packed()}</b>;',
    // Files that import each other.
    'sp/lib/ping.ts': 'import { pong } from "./pong"; export const ping = (n) => n ? pong(n - 1) : "ping"; export const from = "ping";',
    'sp/lib/pong.ts': 'import { from, ping } from "./ping"; export const pong = (n) => n ? ping(n - 1) : "pong of " + from;',
    'sp/lib/both.ts': 'import { ran, store } from "./plan"; import "./Give"; import { ping } from "./ping"; import { pong } from "./pong"; export const both = () => [store.value, ran(), ping(1), pong(1)].join();',
    'sp/components/Whole.tsx': '"use client"; import { Give } from "../lib/Give"; import { Take } from "../lib/Take"; import { ping } from "../lib/ping"; import { pong } from "../lib/pong"; export function Whole({ text }) { return <Give><Take /> {ping(1)} {pong(1)} {text}</Give>; }',
    ...pageFiles(pages),
  }, ['Whole'], pageList(pages));
  assert.deepEqual(texts(drawings), ['<b>pro set 1 1</b> pong of ping ping set,1,pong of ping,ping']);
  assert.deepEqual(said, []);
});

const plans = {
  'sp/lib/plan.ts': 'import { createContext } from "react"; export const Plan = createContext("none");',
  'sp/components/Give.tsx': '"use client"; import { Plan } from "../lib/plan"; export function Give({ plan, children }) { return <Plan.Provider value={plan}>{children}</Plan.Provider>; }',
  'sp/components/Door.tsx': '"use client"; import { useContext } from "react"; import { Plan } from "../lib/plan"; export function Door() { return <b>{useContext(Plan) === "free" ? "UPGRADE" : "OPEN " + useContext(Plan)}</b>; }',
  'sp/components/Plain.tsx': '"use client"; export function Plain() { return <i>plain</i>; }',
};
const door = (plan) => plan === 'free' ? '<b>UPGRADE</b>' : `<b>OPEN ${plan}</b>`;
const SLOT = '<sp-slot style="display:contents" data-sp-slot=""></sp-slot>';

test('an island in another one\'s children is drawn in its place', async (t) => {
  const pages = {
    alone: 'export default () => <><Door /><Plain /></>;',
    fixed: 'export default () => <Give plan="free"><p><Door /></p><Plain /></Give>;',
    deep: 'export default () => <Give plan="free"><Give plan="pro"><Door /></Give><Door /></Give>;',
    hides: 'export default () => <><Shut><Door /></Shut><Plain /></>;',
    twice: 'export default () => <Twice><Door /></Twice>;',
    later: 'export default () => <Later><Door /></Later>;',
  };
  const { drawings, said } = await imported(t, {
    ...plans,
    'sp/components/Shut.tsx': '"use client"; import { useState } from "react"; export function Shut({ children }) { const [open] = useState(false); return open ? <div>{children}</div> : <p>wait</p>; }',
    'sp/components/Twice.tsx': '"use client"; export function Twice({ children }) { return <><nav>{children}</nav>{children}</>; }',
    'sp/components/Later.tsx': '"use client"; import { Plan } from "../lib/plan"; export function Later({ children }) { return <Plan.Provider value="free">{children}</Plan.Provider>; }',
    ...pageFiles(pages),
  }, ['Give', 'Door', 'Plain', 'Shut', 'Twice', { name: 'Later', loading: 'visible' }], pageList(pages));
  assert.deepEqual(drawings, {
    [digest(one('Door') + one('Plain'))]: { html: [door('none'), '<i>plain</i>'] },
    [digest(one('Give', { plan: 'free' }, one('Door') + one('Plain')))]: { html: [SLOT, door('free'), '<i>plain</i>'] },
    [digest(one('Give', { plan: 'free' }, one('Give', { plan: 'pro' }, one('Door')) + one('Door')))]: { html: [SLOT, SLOT, door('pro'), door('free')] },
    [digest(one('Shut', {}, one('Door')) + one('Plain'))]: { html: ['<p>wait</p>', null, '<i>plain</i>'] },
    // The browser has one place for it, and nobody can say which.
    [digest(one('Twice', {}, one('Door')))]: { html: [`<nav>${SLOT}</nav>${SLOT}`, null] },
  });
  assert.deepEqual(said, [waits('/later', 'one of them loads later and has others inside it')]);
});

test('the islands in the layouts belong to a page too', async (t) => {
  const pages = { home: 'export default () => <><Door /><Plain /></>;', free: 'export default () => <Give plan="free"><Door /></Give>;' };
  const layout = (inside) => `import { Give } from "../components/Give"; import { Plain } from "../components/Plain"; export default async ({ children }) => ${inside};`;
  const draw = async (inside, more = []) => imported(t, { ...plans, 'sp/app/layout.tsx': layout(inside), 'sp/app/inner.tsx': layout('<Give plan="inner">{children}</Give>'), ...pageFiles(pages) }, ['Give', 'Door', 'Plain'], pageList(pages, ['sp/app/layout.tsx', ...more]));
  const first = await draw('<main><Give plan="pro">{children}</Give><Plain /></main>', ['sp/app/inner.tsx']);
  const around = (inside) => digest(one('Give', { plan: 'pro' }, one('Give', { plan: 'inner' }, inside)) + one('Plain'));
  assert.deepEqual(first.drawings, {
    [around(one('Door') + one('Plain'))]: { html: [SLOT, SLOT, door('inner'), '<i>plain</i>', '<i>plain</i>'] },
    [around(one('Give', { plan: 'free' }, one('Door')))]: { html: [SLOT, SLOT, SLOT, door('free'), '<i>plain</i>'] },
  });
  assert.deepEqual(first.said, []);
  // A layout that needs what the build doesn't have could put anything beside its page.
  const second = await draw('(() => { throw new Error("no database"); })()');
  assert.deepEqual(second.drawings, {});
  assert.ok(second.said.includes(waits('/home, /free', 'a part of the page couldn\'t run during the build, and what it has could change what the others show')), second.said.join('\n'));
});

test('the browser draws again whatever read the clock or used chance, and what comes after it', async (t) => {
  const reads = {
    Now: 'Date.now()', Plain: 'new Date().getHours()', Text: 'Date()', Built: 'Reflect.construct(Date, []).getHours()', Child: 'new (class extends Date {})().getHours()', Same: 'new (new Date(0).constructor)().getHours()',
    Performance: 'performance.now()', Origin: 'performance.timeOrigin', Hooks: 'hooks.now()', Hrtime: 'process.hrtime()[0]', Bigint: 'process.hrtime.bigint()', Stamp: 'new Event("x").timeStamp',
    Random: 'Math.random()', Uuid: 'crypto.randomUUID()', Values: 'crypto.getRandomValues(new Uint8Array(1))[0]', NodeUuid: 'randomUUID()', NodeBytes: 'randomBytes(1)[0]',
    Format: 'new Intl.DateTimeFormat("en").format()', Parts: 'new Intl.DateTimeFormat("en").formatToParts().length', Realm: 'vm.runInNewContext("Date.now()")', Script: 'new vm.Script("Date.now()").runInNewContext()',
  };
  const fixed = { Fixed: 'new Date(0).getTime()', Given: 'new Intl.DateTimeFormat("en", { timeZone: "UTC" }).format(new Date(0))', Kind: 'new Date(0) instanceof Date', Utc: 'Date.UTC(2020, 1)' };
  const files = {};
  const pages = {};
  // Drawn as a word that never changes, as a greeting does for hours. Each has a page of its own, between two others.
  for (const [name, read] of Object.entries({ ...reads, ...fixed, Before: '1', After: '1' })) files[`sp/components/${name}.tsx`] = `"use client"; import { randomBytes, randomUUID } from "node:crypto"; import { performance as hooks } from "node:perf_hooks"; import vm from "node:vm"; export function ${name}() { return <b>{typeof window === "undefined" && String(${read}) ? "word" : ""}</b>; }`;
  const names = Object.keys({ ...reads, ...fixed });
  for (const name of names) pages[name.toLowerCase()] = `export default () => <><Before /><${name} /><After /></>;`;
  const { drawings } = await imported(t, { ...files, ...pageFiles(pages) }, [...names, 'Before', 'After'], pageList(pages));
  const html = ['<b>word</b>', '<b>word</b>', '<b>word</b>'];
  assert.deepEqual(drawings, Object.fromEntries(names.map((name) => [digest(one('Before') + one(name) + one('After')), { html, ...name in reads ? { redraw: 1 } : {} }])));
});

const noteView = { 'sp/components/Note.tsx': '"use client"; export function Note({ text }) { return <b>{text}</b>; }' };

test('a page that takes its time or fails again and again isn\'t run for its other addresses', async (t) => {
  const names = ['slow', 'fails', 'heals'];
  const files = { ...noteView, 'sp/lib/count.ts': 'const all: any = globalThis; export const count = (name) => { all.counts ??= {}; all.counts[name] = (all.counts[name] ?? 0) + 1; return all.counts[name]; };' };
  const list = names.map((name) => ({ file: `sp/app/${name}/page.tsx`, layouts: [], pattern: `/${name}/:n`, addresses: `sp/app/${name}/addresses.ts` }));
  for (const name of names) files[`sp/app/${name}/addresses.ts`] = 'export default async () => Array.from({ length: 12 }, (_, n) => ({ n: String(n) }));';
  const page = (name, body) => `import { count } from "../../lib/count"; import { Note } from "../../components/Note"; export default async ({ params }) => { const n = count("${name}"); ${body} return <Note text={"${name} " + n} />; };`;
  files['sp/app/slow/page.tsx'] = page('slow', 'await new Promise(() => {});');
  files['sp/app/fails/page.tsx'] = page('fails', 'if (n < 10) await fetch("https://api.invalid/" + params.n);');
  files['sp/app/heals/page.tsx'] = page('heals', 'if (n % 3) await fetch("https://api.invalid/" + params.n);');
  const started = Date.now();
  const { drawings, said } = await imported(t, files, ['Note'], list);
  assert.ok(Date.now() - started < 40_000, 'one time limit, and not twelve');
  // Two failures and an answer, four times over: it is never given up.
  assert.deepEqual(texts(drawings).sort(), ['<b>heals 12</b>', '<b>heals 3</b>', '<b>heals 6</b>', '<b>heals 9</b>']);
  assert.deepEqual(said, ['sp/app/slow/page.tsx can\'t run during the build on /slow/0 (it took longer than 10 seconds), so its browser components may be missing from the page\'s first HTML.',
    waits('/slow/:n', 'it took longer than 10 seconds, so it wasn\'t run for more addresses'),
    waits('/fails/:n', 'it loads data over the network and failed at 3 addresses in a row, so it wasn\'t run for more addresses'),
    waits('/heals/:n', NETWORK)]);
});

test('running and drawing all pages has one limit, and the build says how many are left', async (t) => {
  process.env.SP_DRAW_SECONDS = '2';
  t.after(() => { delete process.env.SP_DRAW_SECONDS; });
  const { drawings, said } = await imported(t, {
    ...noteView,
    'sp/app/a/page.tsx': 'import { Note } from "../../components/Note"; export default async ({ params }) => { await new Promise((done) => setTimeout(done, 100)); return <Note text={params.n} />; };',
    'sp/app/a/addresses.ts': 'export default async () => Array.from({ length: 60 }, (_, n) => ({ n: String(n) }));',
  }, ['Note'], [{ file: 'sp/app/a/page.tsx', layouts: [], pattern: '/a/:n', addresses: 'sp/app/a/addresses.ts' }]);
  const left = 60 - Object.keys(drawings).length;
  assert.ok(left > 10, String(left));
  assert.deepEqual(said, [waits(`${left} page addresses`, 'the pages before them took 2 seconds, the limit for a build (SP_DRAW_SECONDS)')]);
});

test('an island or a page in an endless loop is stopped, named and not tried for ever', async (t) => {
  // A drawing gets a tenth of the limit.
  process.env.SP_DRAW_SECONDS = '15';
  t.after(() => { delete process.env.SP_DRAW_SECONDS; });
  const pages = { spin: 'export default ({ params }) => <><Note text={params.n} /><Spin /></>;', loop: 'export default () => { for (;;); };', fine: 'export default () => <Note text="fine" />;' };
  const { drawings, said } = await imported(t, { ...noteView, 'sp/components/Spin.tsx': '"use client"; export function Spin() { for (;;); return <b />; }', ...pageFiles(pages), 'sp/app/spin/addresses.ts': 'export default async () => Array.from({ length: 40 }, (_, n) => ({ n: String(n) }));' },
    ['Note', 'Spin'], pageList(pages).map((page) => page.pattern === '/spin' ? { ...page, pattern: '/spin/:n', addresses: 'sp/app/spin/addresses.ts' } : page));
  assert.deepEqual(texts(drawings), ['<b>fine</b>']);
  const loop = 'sp/app/loop/page.tsx can\'t run during the build (it took longer than 1.5 seconds), so its browser components may be missing from the page\'s first HTML.';
  assert.ok(said.includes(loop), said.join('\n'));
  assert.ok(said.some((text) => /^sp\/components\/Spin\.tsx: Spin isn't in the page's first HTML on \/spin\/0, .* and \d+ more, .*\(it took longer than 1\.5 seconds\)/.test(text)), said.join('\n'));
  assert.ok(said.includes(waits('Pages with Spin from sp/components/Spin.tsx', 'drawing it took longer than 1.5 seconds 3 times')), said.join('\n'));
});

test('nothing for a developer reaches the HTML, whatever the project\'s .env asks for', async (t) => {
  const code = '"use client"; import { Suspense } from "react"; function Inside() { throw new Error("in " + import.meta.url); return <i />; } export function Chart() { return <Suspense fallback={<i>wait</i>}><Inside /></Suspense>; }';
  const mode = process.env.NODE_ENV;
  t.after(() => { if (mode === undefined) delete process.env.NODE_ENV; else process.env.NODE_ENV = mode; delete process.env.VITE_USER_NODE_ENV; });
  delete process.env.NODE_ENV;
  const pages = { a: 'export default () => <><Chart /><Mode /></>;' };
  const { drawings } = await imported(t, { '.env': 'NODE_ENV=development\n', 'sp/components/Chart.tsx': code, 'sp/components/Mode.tsx': '"use client"; export function Mode() { return <b>{process.env.NODE_ENV} {String(import.meta.env.DEV)}</b>; }', ...pageFiles(pages) }, ['Chart', 'Mode'], pageList(pages));
  assert.deepEqual(texts(drawings), ['<!--$!--><template data-dgst="spacepress"></template><i>wait</i><!--/$-->', '<b>production false</b>']);
  // A project written by hand keeps its own mode. React reads it once, so this build has a process of its own.
  const root = await mkdtemp(fileURLToPath(new URL('../test/.mode-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeAll(root, { 'package.json': '{"name":"mode","private":true,"type":"module"}', 'sp/components/Chart.tsx': code });
  const options = { root, dir: 'sp', logLevel: 'silent', islands: [{ id: 'island-chart', namespace: 'demo/Chart', source: 'sp/components/Chart.tsx', exportName: 'Chart', ssrCases: [{ key: 'k', props: {}, hasChildren: false }] }] };
  const build = spawn(process.execPath, ['--input-type=module', '-e', `const { buildReactIslands } = await import(${JSON.stringify(new URL('../src/index.mjs', import.meta.url).href)}); const made = await buildReactIslands(${JSON.stringify(options)}); console.log('made ' + made['demo/Chart'].ssr.k);`], { env: { ...process.env, SP_FRONTEND_REACT_APP: '', NODE_ENV: 'development' }, stdio: ['ignore', 'pipe', 'inherit'] });
  let text = '';
  build.stdout.on('data', (part) => { text += part; });
  await new Promise((done) => build.on('close', done));
  assert.equal(/^made (.*)$/m.exec(text)?.[1], '<!--$!--><template></template><i>wait</i><!--/$-->');
});

test('no HTML says where the build ran, and a file has the address the bundle gives it', async (t) => {
  const views = {
    File: '<a href={new URL("./note.txt", import.meta.url).href}>file</a>', Self: '<a href={import.meta.url}>x</a>', Folder: '<i>{typeof window === "undefined" ? process.cwd() : ""}</i>', Home: '<i>{typeof window === "undefined" ? encodeURIComponent(process.env.HOME ?? process.env.USERPROFILE) : ""}</i>', Fine: '<i>fine</i>',
  };
  const files = { 'sp/components/note.txt': 'a note '.repeat(2000) };
  for (const [name, view] of Object.entries(views)) files[`sp/components/${name}.tsx`] = `"use client"; export function ${name}() { return ${view}; }`;
  const pages = { a: `export default () => <>${Object.keys(views).map((name) => `<${name} />`).join('')}</>;` };
  const { drawings, said, root } = await imported(t, { ...files, ...pageFiles(pages) }, Object.keys(views), pageList(pages));
  const [{ html }] = Object.values(drawings);
  const [, address] = /^<a href="(\/spacepress-islands\/[^"]+)">file<\/a>$/.exec(html[0]);
  assert.equal(await readFile(path.join(root, 'public', address), 'utf8'), files['sp/components/note.txt']);
  assert.deepEqual(html.slice(1), [null, null, null, '<i>fine</i>']);
  assert.deepEqual(said, ['Self', 'Folder', 'Home'].map((name) => `sp/components/${name}.tsx: ${name} isn't in the page's first HTML on /a, because it can't be drawn during the build (its HTML has an address that only the build machine or the finished site knows). The browser draws it.`));
});

test('the address\'s query is the visitor\'s own', async (t) => {
  const stand = await readFile(new URL('../../create-spacepress/lib/import/files/browser.tsx', import.meta.url), 'utf8');
  const { drawings, said } = await imported(t, {
    'src/spacepress/browser.tsx': stand,
    'sp/components/Bare.tsx': '"use client"; import { useSearchParams } from "../../src/spacepress/browser"; export function Bare() { return <b>{useSearchParams().get("utm_source") ?? "direct"}</b>; }',
    'sp/components/Kept.tsx': '"use client"; import { Suspense } from "react"; import { Bare } from "./Bare"; export function Kept() { return <Suspense fallback={<i>wait</i>}><Bare /></Suspense>; }',
    ...pageFiles({ a: 'export default () => <Kept />;', b: 'export default () => <Bare />;' }),
  }, ['Bare', 'Kept'], pageList({ a: 1, b: 1 }));
  assert.deepEqual(texts(drawings), ['<!--$!--><template data-dgst="spacepress"></template><i>wait</i><!--/$-->']);
  assert.deepEqual(said, ['sp/components/Bare.tsx: Bare isn\'t in the page\'s first HTML on /b, because it can\'t be drawn during the build (it reads the address\'s query outside of a Suspense boundary). The browser draws it.']);
});

test('a project written by hand is drawn in the build\'s own process', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('../test/.hand-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeAll(root, { 'package.json': '{"name":"hand","private":true,"type":"module"}', 'sp/components/Tell.tsx': '"use client"; const host = globalThis; export function Tell({ n }) { return <b title={new Date().getFullYear() > 2000 ? "now" : ""}>{host.process.pid}</b>; }' });
  const { 'demo/Tell': made } = await buildReactIslands({ root, dir: 'sp', logLevel: 'silent', islands: [{ id: 'island-tell', namespace: 'demo/Tell', source: 'sp/components/Tell.tsx', exportName: 'Tell', ssrCases: [1, 2].map((n) => ({ key: `k${n}`, props: { n }, hasChildren: false })) }] });
  assert.deepEqual(made.ssr, { k1: `<b title="now">${process.pid}</b>`, k2: `<b title="now">${process.pid}</b>` });
  assert.equal(await drawingsOf(root), undefined);
});

test('an address that kills its drawing loses only its own, and the order of props counts', async (t) => {
  const { drawings, said } = await imported(t, {
    'sp/components/Spot.tsx': `"use client"; ${readAddress} export function Spot() { const here = at(); if (here === "/d/bad") process.kill(process.pid, "SIGKILL"); return <b>{here}</b>; }`,
    'sp/components/Rank.tsx': '"use client"; export function Rank({ by }) { return <i>{Object.keys(by).join()}</i>; }',
    'sp/app/d/page.tsx': 'import { Spot } from "../../components/Spot"; import { Rank } from "../../components/Rank"; export default ({ params }) => <><Rank by={params.s === "one" ? { zoe: 1, adam: 2 } : { adam: 2, zoe: 1 }} /><Spot /></>;',
    'sp/app/d/addresses.ts': 'export default async () => ["bad", "one", "two"].map((s) => ({ s }));',
  }, ['Spot', 'Rank'], [{ file: 'sp/app/d/page.tsx', layouts: [], pattern: '/d/:s', addresses: 'sp/app/d/addresses.ts' }]);
  const key = (at, by) => digest(`${one('Rank', { by })}${one('Spot')}@/d/${at}`);
  assert.deepEqual(drawings, { [key('one', { zoe: 1, adam: 2 })]: { html: ['<i>zoe,adam</i>', '<b>/d/one</b>'] }, [key('two', { adam: 2, zoe: 1 })]: { html: ['<i>adam,zoe</i>', '<b>/d/two</b>'] } });
  assert.deepEqual(said, ['sp/components/Spot.tsx: Spot isn\'t in the page\'s first HTML on /d/bad, and neither are the ones around it and after it, because it can\'t be drawn during the build (its process ended). The browser draws it.']);
});

test('when the build is killed, a drawing in an endless loop ends and leaves no files', { skip: process.platform === 'win32' }, async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('../test/.spin-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeAll(root, { 'package.json': '{"name":"spin","private":true,"type":"module"}', 'tmp/keep': '', 'sp/components/Spin.tsx': '"use client"; export function Spin() { console.log("spins " + process.pid); for (;;); return <b />; }', 'sp/app/page.tsx': 'import { Spin } from "../components/Spin"; export default () => <Spin />;' });
  const options = { root, dir: 'sp', logLevel: 'silent', pages: [{ file: 'sp/app/page.tsx', layouts: [], pattern: '/' }], islands: [{ id: 'island-spin', namespace: 'live/Spin', source: 'sp/components/Spin.tsx', exportName: 'Spin', ssrCases: [] }] };
  const build = spawn(process.execPath, ['--input-type=module', '-e', `const { buildReactIslands } = await import(${JSON.stringify(new URL('../src/index.mjs', import.meta.url).href)}); await buildReactIslands(${JSON.stringify(options)});`], { env: { ...process.env, TMPDIR: path.join(root, 'tmp'), SP_FRONTEND_REACT_APP: 'next' }, stdio: ['ignore', 'pipe', 'inherit'] });
  t.after(() => build.kill('SIGKILL'));
  const pid = await new Promise((done, fail) => { let text = ''; build.stdout.on('data', (part) => { text += part; const found = /spins (\d+)\n/.exec(text); if (found) done(Number(found[1])); }); build.on('exit', () => fail(new Error(`the build ended: ${text}`))); });
  const runs = () => { try { process.kill(pid, 0); return true; } catch { return false; } };
  const folders = async () => (await readdir(path.join(root, 'tmp'))).filter((name) => name.startsWith('spacepress-draw-'));
  assert.equal(runs(), true);
  assert.equal((await folders()).length, 1);
  build.kill('SIGKILL');
  for (const until = Date.now() + 10_000; (runs() || (await folders()).length) && Date.now() < until;) await new Promise((next) => { setTimeout(next, 20); });
  assert.equal(runs(), false);
  assert.deepEqual(await folders(), []);
});

test('an app from Next.js names Sass files from its own folder and its baseUrl', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('../test/.sass-', import.meta.url)));
  t.after(() => { delete process.env.SP_FRONTEND_REACT_APP; return rm(root, { recursive: true, force: true }); });
  const file = async (name, content) => { await mkdir(path.dirname(path.join(root, name)), { recursive: true }); await writeFile(path.join(root, name), content); };
  await file('package.json', '{"name":"sass","private":true,"type":"module"}');
  await file('tsconfig.json', '{"compilerOptions":{"baseUrl":"./web"}}');
  await file('shared/_ink.scss', '$ink: #123456;');
  await file('web/kit/_space.scss', '$gap: 7px;');
  await file('web/Card.module.scss', '@use "shared/ink"; @use "kit/space";\n.card { color: ink.$ink; padding: space.$gap }');
  await file('sp/app/page.tsx', 'import { Card } from "../components/Card"; export default () => <Card />;');
  await file('sp/components/Card.tsx', 'import styles from "../../web/Card.module.scss";\nexport function Card() { return <p className={styles.card}>x</p>; }');
  const make = async (reactApp) => {
    process.env.SP_FRONTEND_REACT_APP = reactApp;
    const made = (await buildReactIslands({ root, dir: 'sp', logLevel: 'silent', pages: [{ file: 'sp/app/page.tsx', layouts: [], pattern: '/' }], islands: [{ id: 'island-card', namespace: 'demo/Card', source: 'sp/components/Card.tsx', exportName: 'Card', ssrCases: [{ key: 'plain', props: {}, hasChildren: false }] }] }))['demo/Card'];
    return { name: /class="([^"]+)"/.exec(texts(await drawingsOf(root))[0])[1], css: (await Promise.all(made.styles.map((href) => readFile(path.join(root, 'public', href), 'utf8')))).join('') };
  };
  const first = await make('next');
  assert.match(first.css, /#123456/);
  assert.match(first.css, /7px/);
  // The class name follows what those files say too.
  await file('shared/_ink.scss', '$ink: #654321;');
  assert.notEqual((await make('next')).name, first.name);
  // Vite looks beside the stylesheet only.
  await assert.rejects(make('vite'), /Can't find stylesheet to import/);
});

test('the first HTML is drawn with the exports a CommonJS package has in the bundle', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('../test/.commonjs-', import.meta.url)));
  process.env.SP_FRONTEND_REACT_APP = 'next';
  t.after(() => { delete process.env.SP_FRONTEND_REACT_APP; });
  t.after(() => rm(root, { recursive: true, force: true }));
  const file = async (name, content) => { await mkdir(path.dirname(path.join(root, name)), { recursive: true }); await writeFile(path.join(root, name), content); };
  // Node can't read these names from the code, and the default export is one of them.
  await file('node_modules/bell/package.json', '{"name":"bell","main":"index.js"}');
  await file('node_modules/bell/index.js', 'const React = require("react"); const all = { default: () => React.createElement("b", null, "bell"), tone: "low" }; Object.defineProperty(exports, "__esModule", { value: true }); Object.keys(all).forEach((name) => { exports[name] = all[name]; });');
  await file('node_modules/plain/package.json', '{"name":"plain","main":"index.js"}');
  await file('node_modules/plain/index.js', 'module.exports = Object.assign(() => "called", { extra: "more" });');
  await file('node_modules/shy/package.json', '{"name":"shy","main":"index.js"}');
  await file('node_modules/shy/index.js', 'window.addEventListener("x", () => {}); exports.shy = 1;');
  const island = (name, source) => ({ id: `island-${name.toLowerCase()}`, namespace: `demo/${name}`, source, exportName: name, ssrCases: [{ key: 'k', props: {}, hasChildren: false }] });
  const make = async (type) => {
    await file('package.json', JSON.stringify({ name: 'demo', private: true, ...(type ? { type } : {}) }));
    await file('sp/components/Ring.tsx', 'import Bell, { tone } from "bell"; import plain, { extra } from "plain"; export function Ring() { const Tag = typeof Bell === "function" ? Bell : "u"; return <p><Tag />{tone} {plain()} {extra}</p>; }');
    await file('sp/components/Shy.tsx', 'import { shy } from "shy"; export function Shy() { return <p>{shy}</p>; }');
    await file('sp/app/ring/page.tsx', 'import { Ring } from "../../components/Ring"; export default () => <Ring />;');
    await file('sp/app/shy/page.tsx', 'import { Shy } from "../../components/Shy"; export default () => <Shy />;');
    await buildReactIslands({ root, dir: 'sp', logLevel: 'silent', pages: pageList({ ring: 1, shy: 1 }), islands: [island('Ring', 'sp/components/Ring.tsx'), island('Shy', 'sp/components/Shy.tsx')] });
    return texts(await drawingsOf(root));
  };
  assert.deepEqual(await make(), ['<p><b>bell</b>low called more</p>']);
  // In an ES module package both take the whole object as the default, as Node does.
  assert.deepEqual(await make('module'), ['<p><u></u>low called more</p>']);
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

test('code outside the app folder uses the project\'s own names, and images can be objects', async (t) => {
  t.after(() => { delete process.env.SP_FRONTEND_REACT_APP; });
  const root = await mkdtemp(fileURLToPath(new URL('../test/.own-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const dir of ['sp/components', 'sp/app', 'parts', 'lib', 'public']) await mkdir(path.join(root, dir), { recursive: true });
  const files = {
    'package.json': '{"name":"own","private":true,"type":"module"}',
    'tsconfig.json': '{ "compilerOptions": { "baseUrl": ".", "paths": { "@parts/*": ["./parts/*"], "next/link": ["./lib/link.tsx"], "react": ["./lib/react.d.ts"] } } }',
    'lib/react.d.ts': 'export {};',
    'lib/link.tsx': 'export default function Link({ children }: any) { return <a data-own="">{children}</a>; }',
    'parts/word.ts': 'export interface Word { text: string }\nexport const word: Word = { text: "hi" };',
    'public/logo.svg': '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="18"/>',
    'parts/Hero.tsx': 'import { useState } from "react"; import Link from "next/link"; import { Word, word } from "@parts/word"; import logo from "public/logo.svg"; export function Hero() { const [w] = useState<Word>(word); return <Link>{w.text} {typeof logo} {(logo as any).width}x{(logo as any).height}</Link>; }',
    'sp/app/page.tsx': 'import { View } from "../components/View"; export default () => <View />;',
    'sp/components/View.tsx': '"use client"; import { Hero } from "../../parts/Hero"; import own from "../../public/logo.svg"; export function View() { return <p title={typeof own}><Hero /></p>; }',
  };
  await Promise.all(Object.entries(files).map(([file, text]) => writeFile(path.join(root, file), text)));
  const draw = async (reactApp) => {
    process.env.SP_FRONTEND_REACT_APP = reactApp ?? '';
    await buildReactIslands({ root, dir: 'sp', logLevel: 'error', pages: [{ file: 'sp/app/page.tsx', layouts: [], pattern: '/' }], islands: [{ id: 'island-view', namespace: 'demo/View', source: 'sp/components/View.tsx', exportName: 'View', ssrCases: [] }] });
    return texts(await drawingsOf(root))[0];
  };
  assert.equal(await draw('next'), '<p title="string"><a data-own="">hi object 15x18</a></p>');
  assert.equal(await draw('vite'), '<p title="string"><a data-own="">hi string x</a></p>');
  // Converted browser code asks for metadata explicitly so tsc agrees with
  // the runtime. An explicit URL, and a bare asset in sp/, remain strings.
  await writeFile(path.join(root, 'parts/Hero.tsx'), `
    import logo from "public/logo.svg?meta";
    import same from "../public/logo.svg?meta";
    import url from "../public/logo.svg?url";
    export function Hero() { return <span>{logo.format} {logo.width}x{same.height} {typeof url} {String(logo.src === same.src && same.src === url)}</span>; }
  `);
  assert.equal(await draw('next'), '<p title="string"><span>svg 15x18 string true</span></p>');
  await writeFile(path.join(root, 'parts/Hero.tsx'), files['parts/Hero.tsx']);
  // A package under one of these names can still be installed. The HTML comes from the project's file too.
  await mkdir(path.join(root, 'node_modules/next'), { recursive: true });
  await writeFile(path.join(root, 'node_modules/next/package.json'), '{"name":"next","version":"1.0.0"}');
  await writeFile(path.join(root, 'node_modules/next/link.js'), 'module.exports = () => "the package";');
  assert.equal(await draw('vite'), '<p title="string"><a data-own="">hi string x</a></p>');
  // A package can be a link to a folder beside the project. Visitors still get its browser file.
  const api = await mkdtemp(fileURLToPath(new URL('../test/.api-', import.meta.url)));
  t.after(() => rm(api, { recursive: true, force: true }));
  await writeFile(path.join(api, 'package.json'), '{"name":"@repo/api","type":"module","main":"./server.js","browser":"./client.js"}');
  await writeFile(path.join(api, 'server.js'), 'export const label = "TOPSECRET";');
  await writeFile(path.join(api, 'client.js'), 'export const label = "from the browser file";');
  await mkdir(path.join(root, 'node_modules/@repo'));
  await symlink(api, path.join(root, 'node_modules/@repo/api'), 'junction');
  await writeFile(path.join(root, 'lib/linked.tsx'), 'import { label } from "@repo/api"; export const Linked = () => <button onClick={() => alert(label)}>x</button>;');
  await writeFile(path.join(root, 'sp/components/View.tsx'), '"use client"; import { Linked } from "../../lib/linked"; export function View() { return <p><Linked /></p>; }');
  await draw('vite');
  const shipped = async () => { const out = path.join(root, 'public/spacepress-islands'); return (await Promise.all((await readdir(out, { recursive: true })).filter((file) => /\.js$/.test(file)).map((file) => readFile(path.join(out, file), 'utf8')))).join('\n'); };
  assert.match(await shipped(), /from the browser file/);
  assert.doesNotMatch(await shipped(), /TOPSECRET/);
  // JSX, `export from` and a name after other characters are read the same way.
  await writeFile(path.join(root, 'lib/again.jsx'), '/* 🦊 é */ export { default as Again } from "next/link"; export const mark = <i />;');
  await writeFile(path.join(root, 'sp/components/View.tsx'), '"use client"; import { Again, mark } from "../../lib/again.jsx"; export function View() { return <p><Again>{mark}</Again></p>; }');
  assert.equal(await draw('vite'), '<p><a data-own=""><i></i></a></p>');
  // In the app folder the name is the package.
  await writeFile(path.join(root, 'sp/components/View.tsx'), '"use client"; import Link from "next/link"; export function View() { return <p><Link /></p>; }');
  assert.equal(await draw('vite'), '<p>the package</p>');
  await writeFile(path.join(root, 'sp/components/View.tsx'), files['sp/components/View.tsx']);
  // The import asks which files the bundle read, workers too. A type is never one of them, whatever the settings say.
  await writeFile(path.join(root, 'tsconfig.json'), files['tsconfig.json'].replace('"baseUrl"', '"verbatimModuleSyntax": true, "baseUrl"'));
  await writeFile(path.join(root, 'parts/db.ts'), 'globalThis.leak = "TOPSECRET"; export class Db {}');
  await writeFile(path.join(root, 'parts/data.json'), '"TOPSECRET"');
  await mkdir(path.join(root, 'parts/data'));
  await writeFile(path.join(root, 'parts/data/index.ts'), 'export default "checked";');
  await writeFile(path.join(root, 'parts/worker.ts'), 'import { Db } from "./db"; import data from "@parts/data"; self.onmessage = (event: MessageEvent<Db>) => postMessage([data, new URL("./tiny.cts", import.meta.url).href]);');
  await writeFile(path.join(root, 'parts/word.ts'), 'import { Db } from "./db"; import data from "@parts/data"; export interface Word { text: string; db?: Db }\nexport const word: Word = { text: data }; export const start = () => new Worker(new URL("./worker.ts", import.meta.url), { type: "module" }); export const raw = [new URL("./raw.cts", import.meta.url).href, new URL("./small", import.meta.url).href];\nif (typeof document !== "undefined") start();');
  await writeFile(path.join(root, 'parts/small.ts'), '// small');
  await writeFile(path.join(root, 'parts/tiny.cts'), '// tiny');
  await writeFile(path.join(root, 'parts/raw.cts'), `// ${'x'.repeat(9000)}`);
  process.env.SP_FRONTEND_LOADED = path.join(root, 'loaded.txt');
  try { assert.match(await draw('next'), /checked object 15x18/); } finally { delete process.env.SP_FRONTEND_LOADED; }
  const real = await realpath(root);
  const loaded = new Set((await readFile(path.join(root, 'loaded.txt'), 'utf8')).split('\n').map((file) => path.relative(real, file).split(path.sep).join('/')));
  for (const file of ['sp/components/View.tsx', 'parts/Hero.tsx', 'parts/word.ts', 'parts/worker.ts', 'parts/raw.cts', 'parts/small.ts', 'parts/tiny.cts', 'parts/data/index.ts', 'lib/link.tsx', 'public/logo.svg']) assert.ok(loaded.has(file), `${file} in ${[...loaded].filter((name) => !name.includes('node_modules'))}`);
  assert.ok(!loaded.has('parts/db.ts') && !loaded.has('parts/data.json'));
  const out = path.join(root, 'public/spacepress-islands');
  for (const file of await readdir(out, { recursive: true })) if (/\.js$/.test(file)) assert.doesNotMatch(await readFile(path.join(out, file), 'utf8'), /TOPSECRET/);
  // Without `reactApp`, these settings aren't read, and the build has only the names it always had.
  await assert.rejects(draw());
});

test('`@/` is the project\'s root only when its own settings say exactly that', async (t) => {
  const root = await mkdtemp(fileURLToPath(new URL('../test/.alias-', import.meta.url)));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFile(path.join(root, 'package.json'), '{}');
  await writeFile(path.join(root, 'base.json'), '{"compilerOptions":{"paths":{"@/*":["./*"]}}}');
  const alias = async (settings) => { await writeFile(path.join(root, 'tsconfig.json'), JSON.stringify(settings)); return path.relative(root, projectAlias(root)); };
  process.env.SP_FRONTEND_REACT_APP = 'next';
  t.after(() => { delete process.env.SP_FRONTEND_REACT_APP; });
  assert.equal(await alias({}), 'src');
  assert.equal(await alias({ compilerOptions: { paths: { '@/*': ['./*'] } } }), '');
  assert.equal(await alias({ extends: './base.json' }), '');
  assert.equal(await alias({ extends: './base.json', include: ['*.tsx'] }), '');
  assert.equal(await alias({ compilerOptions: { paths: { '@/*': ['./src/*', './*'] } } }), 'src');
  // Which files the settings are for changes nothing.
  const paths = { compilerOptions: { paths: { '@/*': ['./*'] } } };
  await writeFile(path.join(root, 'tsconfig.app.json'), '{"compilerOptions":{"composite":true}}');
  for (const more of [{ include: ['**/*.js', '**/*.jsx'] }, { include: ['next-env.d.ts', '**/*.tsx'] }, { include: ['src/app/**/*.ts'] }, { files: [], references: [{ path: './tsconfig.app.json' }] }]) {
    assert.equal(await alias({ ...paths, ...more }), '', JSON.stringify(more));
    assert.equal(await alias({ compilerOptions: { paths: { '@/*': ['./src/*', './*'] } }, ...more }), 'src', JSON.stringify(more));
  }
  process.env.SP_FRONTEND_REACT_APP = '';
  assert.equal(await alias({ extends: './base.json' }), 'src');
});

test('image sizes are the ones Next.js reads', () => {
  const svg = (text) => imageSize(Buffer.from(text));
  assert.deepEqual(svg('<?xml version="1.0"?><svg width="1em" height="1em" viewBox="0 0 24 24"/>'), { width: 16, height: 16 });
  assert.deepEqual(svg('<svg width="96" viewBox="0 0 364 154"/>'), { width: 96, height: 40 });
  assert.deepEqual(svg('<svg width="100%" viewBox="0 0 24 12"/>'), { width: 24, height: 12 });
  assert.deepEqual(svg('<!-- <svg width="1" height="1"/> --><svg width="7" height="8"/>'), { width: 7, height: 8 });
  assert.equal(svg('<svg/>'), undefined);
  const before = performance.now();
  assert.equal(svg('<svg '.repeat(50_000)), undefined);
  assert.equal(svg(`<svg width="${'9'.repeat(50_000)}"/>`), undefined);
  assert.ok(performance.now() - before < 2000);
  assert.equal(imageSize(Buffer.from('not an image')), undefined);
  assert.deepEqual(imageSize(Buffer.from('R0lGODlhAwAFAIAAAAAAAP///ywAAAAAAwAFAAACBISPqVgAOw==', 'base64')), { width: 3, height: 5 });
  // A photo whose Exif data turns it on its side.
  const exif = Buffer.from([0xff, 0xe1, 0, 34, ...Buffer.from('Exif\0\0II'), 42, 0, 8, 0, 0, 0, 1, 0, 0x12, 1, 3, 0, 1, 0, 0, 0, 6, 0, 0, 0, 0, 0, 0, 0]);
  const frame = Buffer.from([0xff, 0xc0, 0, 11, 8, 0, 10, 0, 20, 1, 1, 0x11, 0, 0xff, 0xd9]);
  assert.deepEqual(imageSize(Buffer.concat([Buffer.from([0xff, 0xd8]), frame])), { width: 20, height: 10 });
  assert.deepEqual(imageSize(Buffer.concat([Buffer.from([0xff, 0xd8]), exif, frame])), { width: 10, height: 20 });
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
