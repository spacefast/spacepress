import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile, realpath } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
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
  const sheet = await readFile(path.join(root, 'public', manifest['demo/Card'].styles[0]), 'utf8');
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
  const made = await buildReactIslands({ root, dir: 'sp', logLevel: 'silent', islands: [island('A'), island('B')], styles: { 'sp/components/list.module.css': { file: 'list-1.css', classes: { item: 'list_item' } } } });
  const { A, B } = { A: made['order/A'], B: made['order/B'] };
  assert.equal(A.source, 'sp/components/A.tsx');
  const rules = async (list) => Promise.all(list.map(async (href) => href.startsWith('/') ? [...(await readFile(path.join(root, 'public', href), 'utf8')).matchAll(/\._?([a-z]+)[^{]*\{/g)].map(([, name]) => name).join() : href));
  assert.deepEqual(await rules(A.styles), ['base,more', 'card', 'a', 'list-1.css']);
  assert.deepEqual(await rules(B.styles), ['base,more', 'b', 'card']);
  assert.match(A.ssr.k, /class="_a_\w+ list_item"/);
  assert.ok(![...A.links, ...B.links].some(({ rel }) => rel === 'stylesheet'));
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
  await file('sp/app/page.tsx', 'import { Bad } from "../components/Bad"; import { Clock } from "../components/Clock"; export default function P() { return <><Bad /><Clock /></>; }');
  await file('sp/app/live/page.tsx', 'import { Note } from "../../components/Note"; export default async function P() { const text = await fetch("https://visitor.example").then((r) => r.text(), (error) => { globalThis.caught = String(error.stack); throw error; }); return <Note text={text} />; }');
  const page = (name, pattern, more) => ({ file: `sp/app/${name}page.tsx`, layouts: ['sp/app/layout.tsx'], pattern, ...more });
  const islands = ['Note', 'Path', 'Menu', 'Clock', 'Bad'].map((name) => ({ id: `island-${name.toLowerCase()}`, namespace: `draw/${name}`, source: `sp/components/${name}.tsx`, exportName: name, ssrCases: [] }));
  const pages = [page('a/[slug]/', '/a/:slug', { addresses: 'sp/app/a/[slug]/addresses.ts' }), page('hi/[name]/', '/hi/:name'), page('', '/'), page('live/', '/live')];
  const options = { root, dir: 'sp', logLevel: 'warn', islands, pages };
  assert.equal((await buildReactIslands(options))['draw/Note'].ssr, undefined, 'only an imported app\'s pages are run');
  process.env.SP_FRONTEND_REACT_APP = 'next';
  const made = await buildReactIslands(options);
  const html = (name) => Object.values(made[`draw/${name}`].ssr ?? {});
  assert.deepEqual(html('Note').sort(), ['<p>One</p>', '<p>Two</p>'], 'nothing made of a visitor\'s own address or a request');
  const paths = Object.entries(made['draw/Path'].ssr).map(([key, text]) => [key.split('@')[1], text.replace(/<sp-slot[^]*sp-slot>/, '')]);
  assert.deepEqual(paths.sort(), [['/', '<nav title="/"></nav>'], ['/a/:slug', '<nav title="/a/%%sp-param:slug%%"></nav>'], ['/a/one', '<nav title="/a/one"></nav>'], ['/a/two', '<nav title="/a/two"></nav>'], ['/hi/:name', '<nav title="/hi/%%sp-param:name%%"></nav>'], ['/live', '<nav title="/live"></nav>']]);
  assert.deepEqual(html('Menu').sort(), ['<i>3</i>', '<i>one</i>']);
  assert.equal(html('Clock').length, 1);
  assert.equal(globalThis.caught, 'Error: the build draws pages without the network', 'an app prints what it catches');
  delete globalThis.caught;
  assert.deepEqual(made['draw/Clock'].redraw, Object.keys(made['draw/Clock'].ssr));
  assert.equal(made['draw/Bad'].ssr, undefined);
  assert.deepEqual(said, ['sp/components/Bad.tsx: Bad isn\'t in the page\'s first HTML on /, because it can\'t be drawn during the build (The shed is locked). The browser draws it.',
    '/hi/:name: some browser components aren\'t in the first HTML, because the build found no address of it in generateStaticParams, a link or the sitemap. The browser draws them.',
    '/live: some browser components aren\'t in the first HTML, because it loads data over the network for each request. The browser draws them.']);
  process.env.SP_REQUIRE_HTML = '1';
  t.after(() => { delete process.env.SP_REQUIRE_HTML; });
  await assert.rejects(buildReactIslands(options), /missing from the first HTML/);
});

/** An imported app of `files` in a folder of its own, and what the build says and draws. */
async function imported(t, files, islands, pages, more = {}) {
  const root = await mkdtemp(fileURLToPath(new URL('../test/.live-', import.meta.url)));
  t.after(() => { delete process.env.SP_FRONTEND_REACT_APP; return rm(root, { recursive: true, force: true }); });
  const said = [];
  t.mock.method(console, 'warn', (...parts) => { if (!parts.join(' ').startsWith('[MODULE_LEVEL')) said.push(parts.join(' ')); });
  for (const [name, content] of Object.entries({ 'package.json': '{"name":"live","private":true,"type":"module"}', 'sp/tsconfig.json': '{"compilerOptions":{"jsx":"react-jsx","jsxImportSource":"spacepress"}}', ...files })) { await mkdir(path.dirname(path.join(root, name)), { recursive: true }); await writeFile(path.join(root, name), content); }
  process.env.SP_FRONTEND_REACT_APP = 'next';
  const made = await buildReactIslands({ root, dir: 'sp', logLevel: 'warn', pages, ...more, islands: islands.map((name) => ({ id: `island-${name.toLowerCase()}`, namespace: `live/${name}`, source: `sp/components/${name}.tsx`, exportName: name, ssrCases: [] })) });
  return { made, said };
}

test('the build finds pages by the links it draws and by the sitemap', async (t) => {
  const page = (name, pattern) => ({ file: `sp/app/${name}page.tsx`, layouts: [], pattern });
  const { made, said } = await imported(t, {
    'sp/components/Nav.tsx': '/** @jsxImportSource react */\n"use client"; export function Nav({ to }) { return <p><a href={to}>next</a><a href="https://else.example/post/away">away</a><a href="//else.example/post/off">off</a></p>; }',
    'sp/components/Post.tsx': '/** @jsxImportSource react */\n"use client"; export function Post({ text }) { return <b>{text}</b>; }',
    'sp/app/page.tsx': 'import { Nav } from "../components/Nav"; export default () => <><Nav to="/post/one?a=1&b=2#c" /><a href="/post/server%20side">x</a></>;',
    'sp/app/post/[slug]/page.tsx': 'import { notFound } from "spacepress/app"; import { Nav } from "../../../components/Nav"; import { Post } from "../../../components/Post"; const all = { one: "/post/two", two: "/post/lost", "server side": "/", mapped: "/" }; export default ({ params }) => { if (!all[params.slug]) notFound(); return <><Post text={"I am " + params.slug} /><Nav to={all[params.slug]} /></>; };',
    'sp/app/post/new/page.tsx': 'import { Post } from "../../../components/Post"; export default () => <Post text="the form" />;',
    'sp/app/sitemap.xml/route.ts': 'export async function GET() { return new Response("<urlset><url><loc>https://live.example/post/mapped</loc></url><url><loc>https://live.example/post/new</loc></url></urlset>"); }',
    'sp/app/far.xml/route.ts': 'export async function GET() { return new Response(await (await fetch("https://live.example/list")).text()); }',
  }, ['Nav', 'Post'], [page('', '/'), page('post/new/', '/post/new'), page('post/[slug]/', '/post/:slug')], { sitemaps: [{ file: 'sp/app/far.xml/route.ts', path: '/far.xml' }, { file: 'sp/app/sitemap.xml/route.ts', path: '/sitemap.xml' }] });
  assert.deepEqual(Object.values(made['live/Post'].ssr).sort(), ['<b>I am mapped</b>', '<b>I am one</b>', '<b>I am server side</b>', '<b>I am two</b>', '<b>the form</b>']);
  assert.deepEqual(said, []);
});

test('pages without browser components lead to more pages too', async (t) => {
  const page = (name, pattern) => ({ file: `sp/app/${name}page.tsx`, layouts: [], pattern });
  const { made } = await imported(t, {
    'sp/components/Post.tsx': '/** @jsxImportSource react */\n"use client"; export function Post({ text }) { return <b>{text}</b>; }',
    'sp/app/page.tsx': 'export default () => <a href="/list/all">x</a>;',
    'sp/app/list/[name]/page.tsx': 'export default ({ params }) => params.name === "all" ? <a href="/post/one">x</a> : null;',
    'sp/app/post/[slug]/page.tsx': 'import { Post } from "../../../components/Post"; export default ({ params }) => <Post text={"I am " + params.slug} />;',
  }, ['Post'], [page('', '/'), page('list/[name]/', '/list/:name'), page('post/[slug]/', '/post/:slug')]);
  assert.deepEqual(Object.values(made['live/Post'].ssr), ['<b>I am one</b>']);
});

test('a page whose data has another value when a request fails says that it waits', async (t) => {
  const { made, said } = await imported(t, {
    'sp/components/Card.tsx': '/** @jsxImportSource react */\n"use client"; export function Card({ json }) { return <b>{JSON.parse(json).text}</b>; }',
    'sp/app/page.tsx': 'import { Card } from "../components/Card"; export default async () => { let text = "offline"; try { text = await (await fetch("https://api.example")).text(); } catch {} return <Card json={JSON.stringify({ text })} />; };',
  }, ['Card'], [{ file: 'sp/app/page.tsx', layouts: [], pattern: '/' }]);
  // Only for a visitor whose own page says the same.
  assert.deepEqual([Object.values(made['live/Card'].ssr), made['live/Card'].live], [['<b>offline</b>'], undefined]);
  assert.equal(said.length, 1);
  assert.match(said[0], /^\/: some browser components aren't in the first HTML, because Card gets data after a request/);
});

test('a value made by chance or from the clock is left out too, also one made when a file loads', async (t) => {
  const { made, said } = await imported(t, {
    'sp/lib/picks.ts': 'export const pick = Math.random();',
    'sp/components/Card.tsx': '/** @jsxImportSource react */\n"use client"; const Card0 = ({ name, pick, at }) => <main><h1>{name}</h1><i>{pick}</i>{at > 5 && <b>late</b>}</main>; export function Card({ json }) { return <Card0 {...JSON.parse(json)} />; }',
    'sp/app/page.tsx': 'import { Card } from "../components/Card"; import { pick } from "../lib/picks"; export default () => <Card json={JSON.stringify({ name: "Ada", pick, at: Date.now() })} />;',
  }, ['Card'], [{ file: 'sp/app/page.tsx', layouts: [], pattern: '/' }]);
  const { ssr, live } = made['live/Card'];
  assert.deepEqual(live, [['at', 'pick']]);
  assert.ok(Object.values(ssr).includes('<main><h1>Ada</h1><i></i></main>'), JSON.stringify(ssr));
  assert.deepEqual(said, []);
});

test('a part known only per request is left out of the first HTML, with all that could depend on it', async (t) => {
  const views = {
    // What doesn't depend on it stays.
    Plain: ['({ data }) => <main><h1>Title</h1>{data ? <p>Count {data.n}</p> : <p>No count</p>}<footer>Foot</footer></main>', '<main><h1>Title</h1><footer>Foot</footer></main>'],
    Attribute: ['({ data }) => <main><p className={data?.kind}>secret</p><p hidden={!data}>secret</p><i>ok</i></main>', '<main><i>ok</i></main>'],
    And: ['({ data }) => <main>{!data && <b>secret</b>}{data?.open || <b>secret</b>}{data ?? "secret"}<i>ok</i></main>', '<main><i>ok</i></main>'],
    Listed: ['({ data }) => <ul>{(data?.items ?? []).map((one) => <li key={one}>secret {one}</li>)}<li>ok</li></ul>', '<ul><li>ok</li></ul>'],
    Kept: ['({ data }) => { const [on] = useState(data); const n = useMemo(() => (on ? 1 : 2), [on]); return <main>{n === 2 && "secret"}{`secret ${n}`}<i>ok</i></main>; }', '<main><i>ok</i></main>'],
    Below: ['({ data }) => <main><Gate open={data}><b>secret</b></Gate><i>ok</i></main>', '<main><i>ok</i></main>'],
    Shared: ['({ data }) => <Data.Provider value={data}><Reader /><i>ok</i></Data.Provider>', '<i>ok</i>'],
    Drawn: ['({ data }) => { const text = Label(data); return <main>{text === null && "secret"}<i>ok</i></main>; }', undefined],
    // Handlers and effects don't run while the page is drawn.
    Handled: ['({ data }) => { const count = useRef(0); const go = () => { count.current += 1; document.title = "x"; }; useEffect(go, []); return <main>{data && <Press onPress={go} />}<Press onPress={go} /></main>; }', '<main><button>ok</button></main>'],
    Clicked: ['({ data }) => { const go = Opens(() => {}); return <main>{data && <Press onPress={go} />}<Press onPress={go} /></main>; }', '<main><button>ok</button></main>'],
    Loaded: ['({ data }) => <main>{data && <b>secret</b>}{table.a.length}{keyed ? "secret" : "ok"}</main>', '<main>2<!-- -->ok</main>'],
    Lazy: ['({ data }) => <main>{data && <Later />}<i>ok</i></main>', '<main><i>ok</i></main>'],
    Joined: ['({ data }) => <main>{data && <b className={cn("secret", data.kind)} />}<i className={cn("a", "b")}>ok</i></main>', '<main><i class="a b">ok</i></main>'],
    Sorted: ['({ data }) => <main>{data && <b>secret</b>}{Object.values({ a: 2, b: 1 }).sort().map((n) => <i key={n}>{n}</i>)}</main>', '<main><i>1</i><i>2</i></main>'],
    // Code that leaves early leaves the whole component out.
    Early: ['({ data }) => { if (!data) return <b>secret</b>; return <i>secret</i>; }', undefined],
    Written: ['({ data }) => { let hide = false; data && (hide = true); return <main>{hide ? null : "secret"}</main>; }', undefined],
    Changed: ['({ data }) => { const seen = { hide: false }; [data].forEach((one) => { if (one) seen.hide = true; }); return <main>{seen.hide ? null : "secret"}</main>; }', undefined],
    Caught: ['({ data }) => { let hide = true; try { for (const _ of data.items) hide = true; } catch { hide = false; } return <main>{hide ? null : "secret"}</main>; }', undefined],
    Switched: ['({ data }) => { switch (data) { case undefined: return <b>secret</b>; default: return null; } }', undefined],
    Packaged: ['({ data }) => <main>{hide({ data }) ? null : "secret"}<i>ok</i></main>', undefined],
    Asked: ['({ data }) => <main>{ask(() => data) ? null : "secret"}<i>ok</i></main>', undefined],
    // With other data the page could end, so nothing of it may be shown.
    Ends: ['({ data }) => { if (data?.gone) throw new Error("gone"); return <main>secret</main>; }', undefined],
    Swallowed: ['({ data }) => { const hide = (() => { try { for (const _ of data) return true; } finally { return false; } })(); return <main>{hide ? null : "secret"}</main>; }', undefined],
    Foreign: ['({ data }) => <main><Theirs value={data}><Theirs.Read><b>secret</b></Theirs.Read></Theirs><i>ok</i></main>', undefined],
    PackageBeside: ['({ data }) => <main>{data && <b>secret</b>}<i>{told() ?? "ok"}</i></main>', '<main><i>ok</i></main>'],
    PackageGiven: ['({ data }) => <main><Gate open={data}><Kept to={1} /></Gate><i>{told() ?? "secret"}</i></main>', undefined],
    PackageLazy: ['({ data }) => <main>{data && <Away />}<i>{told() ?? "secret"}</i></main>', undefined],
    Told: ['({ data }) => { tell(data); return <main>{told() ? null : "secret"}</main>; }', undefined],
    EndsShared: ['({ data }) => { if (data) seen = true; return <main>{seen ? null : "secret"}</main>; }', undefined],
    // A part that is left out could have called these.
    EndsList: ['({ data }) => { const list = []; const add = () => { list.push(1); return null; }; return <main>{data && <Runs run={add} />}<Runs run={() => list.length ? null : <u>secret</u>} /></main>; }', undefined],
    EndsCalled: ['({ data }) => { const list = useRef([]); return <main>{data && <Calls onDraw={() => { list.current.push(1); }} />}<Runs run={() => list.current.length ? null : <u>secret</u>} /></main>; }', undefined],
    Referred: ['({ data }) => { const flag = useRef(false); return <main>{data && <Runs run={() => { flag.current = true; return null; }} />}<Runs run={() => flag.current ? null : <u>secret</u>} /></main>; }', undefined],
    EndsMaybe: ['({ data }) => { const go = Maybe(() => {}); return <main>{data && <Runs run={go} />}secret</main>; }', undefined],
    EndsRenamed: ['({ data }) => <main>{data && <Renames onDraw={() => { throw 1; }} />}secret</main>', undefined],
    EndsLazy: ['({ data }) => <main>{data && <Later />}<i>secret</i></main>', undefined],
    PackageInside: ['({ data }) => <main>{data && <Kept to={tell} />}{told() ? null : "secret"}</main>', undefined],
    EndsHoisted: ['({ data }) => <main>{data && <Runs run={() => { later(); try { document.title = "x"; } catch {} function later() { hoisted = true; } return null; }} />}<Runs run={() => hoisted ? null : <u>secret</u>} /></main>', undefined],
    EndsNamed: ['({ data }) => <main>{data && <Dials onDraw={() => { throw 1; }} />}secret</main>', undefined],
    ReferredByText: ['({ data }) => { const flag = useRef(false); return <main>{data && <Runs run={() => { flag["current"] = true; return null; }} />}<Runs run={() => flag["current"] ? null : <u>secret</u>} /></main>; }', undefined],
    EndsMarked: ['({ data }) => <main>{data && <Marks />}<Marked /></main>', undefined],
    EndsBelow: ['({ data }) => <main>secret{data?.gone && <Bomb />}</main>', undefined],
  };
  const files = {
    'node_modules/asks/package.json': '{"name":"asks","type":"module","main":"index.js"}',
    'node_modules/asks/index.js': 'import { createContext, useContext } from "react"; export const hide = (it) => Boolean(it.data); export const ask = (get) => { try { return Boolean(get()); } catch { return false; } }; let last; export const Theirs = createContext(null); Theirs.Read = ({ children }) => useContext(Theirs) ? children : null; export const tell = (it) => { last = it; }; export const told = () => last;',
    'src/spacepress/dynamic.tsx': await readFile(new URL('../../create-spacepress/lib/import/files/dynamic.tsx', import.meta.url), 'utf8'),
    'node_modules/classnames/package.json': '{"name":"classnames","main":"index.js"}',
    'node_modules/classnames/index.js': 'module.exports = (...all) => all.filter(Boolean).join(" ");',
    'sp/components/away.tsx': '/** @jsxImportSource react */\nimport { tell } from "asks"; export function Away() { tell(1); return null; }',
    'sp/components/bomb.tsx': '/** @jsxImportSource react */\nexport function Bomb() { throw new Error("gone"); }',
  };
  const pages = [];
  for (const [name, [view]] of Object.entries(views)) {
    const used = ['import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";', /hide\(\{|ask\(|tell\(|told\(|Theirs|<Kept/.test(view) ? 'import { ask, hide, Theirs, tell, told } from "asks";' : '', /Away/.test(view) ? 'import { Away } from "./away";' : '', view.includes('cn(') ? 'import cn from "classnames";' : '', /Later/.test(view) ? `import dynamic from "../../src/spacepress/dynamic"; const Later = dynamic(() => import("./bomb").then((all) => all.Bomb)${name === 'Lazy' ? ', { ssr: false }' : ''});` : '', view.includes('Bomb') ? 'import { Bomb } from "./bomb";' : ''].join(' ');
    files[`sp/components/${name}.tsx`] = `/** @jsxImportSource react */\n"use client"; ${used} const Data = createContext(null); function Reader() { return useContext(Data) ? <u>secret</u> : <s>secret</s>; } function Gate({ open, children }) { return open ? children : null; } function Press({ onPress }) { return <button onClick={onPress}>ok</button>; } function Runs({ run }) { return run(); } ${/Opens/.test(view) ? 'function Opens(onOpen) { return () => { if (document.body.id) return; onOpen(); }; }' : ''} ${/Maybe/.test(view) ? 'function Maybe(onOpen) { return () => { if (typeof document === "object" && document.body.id) return null; onOpen(); return null; }; }' : ''} ${/table/.test(view) ? 'const table = [1, 2].reduce((all, one) => { all.a.push(one); return all; }, { a: [] }); let keyed = false; function press() { keyed = true; } if (typeof window === "object") window.addEventListener("keydown", press);' : ''} ${/hoisted/.test(view) ? 'let hoisted = false;' : ''} ${/<Kept/.test(view) ? 'function Kept({ to }) { tell(1); return null; }' : ''} ${/<Dials/.test(view) ? 'function Dials(props) { props["onDraw"](); return null; }' : ''} ${/<Renames/.test(view) ? 'function Renames({ onDraw: draw }) { draw(); return null; }' : ''} ${/<Calls/.test(view) ? 'function Calls({ onDraw }) { onDraw(); return null; }' : ''} function Label(it) { if (it) return it.name; return null; } let seen = false; ${/seen|Mark/.test(view) ? 'const list = []; function Marks() { list.push(1); return null; } function Marked() { return list.length ? null : <u>secret</u>; }' : ''} const View = ${view}; export function ${name}({ json }) { return <View {...JSON.parse(json)} />; }`;
    files[`sp/app/${name}/page.tsx`] = `import { ${name} } from "../../components/${name}"; const load = async () => { try { return await (await fetch("https://api.example")).json(); } catch { return undefined; } }; export default async () => <${name} json={JSON.stringify({ data: await load(), fixed: "x" })} />;`;
    pages.push({ file: `sp/app/${name}/page.tsx`, layouts: [], pattern: `/${name}` });
  }
  const { made, said } = await imported(t, files, Object.keys(views), pages);
  for (const [name, [, expected]] of Object.entries(views)) {
    const entry = made[`live/${name}`];
    // Drawn as the app shows it without its data, and only for a page that then has none.
    const key = createHash('sha256').update(`0:${JSON.stringify({ json: { data: '\0sp-unknown', fixed: 'x' } })}`).digest('hex').slice(0, 16);
    const found = entry.ssr?.[key] || undefined;
    assert.equal(found?.includes('secret') ?? false, false, `${name}: ${found}`);
    assert.equal(found, expected, `${name}: ${said.filter((line) => line.startsWith(`/${name}:`)).join()}`);
    if (found) { assert.deepEqual(entry.live, [['data']], name); assert.ok(entry.redraw.includes(key), name); }
    else if (!/^Ends/.test(name)) assert.ok(said.some((line) => line.startsWith(`/${name}: `)), `${name} says nothing: ${said.join('\n')}`);
    else assert.ok(said.some((line) => line.startsWith(`/${name}: `) && / can (end the page|change what other components read|call a handler while it draws|use asks)/.test(line)), `${name}: ${said.join('\n')}`);
  }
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
  await file('sp/components/Card.tsx', 'import styles from "../../web/Card.module.scss";\nexport function Card() { return <p className={styles.card}>x</p>; }');
  const make = async (reactApp) => {
    process.env.SP_FRONTEND_REACT_APP = reactApp;
    const made = (await buildReactIslands({ root, dir: 'sp', logLevel: 'silent', islands: [{ id: 'island-card', namespace: 'demo/Card', source: 'sp/components/Card.tsx', exportName: 'Card', ssrCases: [{ key: 'plain', props: {}, hasChildren: false }] }] }))['demo/Card'];
    return { name: /class="([^"]+)"/.exec(made.ssr.plain)[1], css: (await Promise.all(made.styles.map((href) => readFile(path.join(root, 'public', href), 'utf8')))).join('') };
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
    return buildReactIslands({ root, dir: 'sp', logLevel: 'silent', islands: [island('Ring', 'sp/components/Ring.tsx'), island('Shy', 'sp/components/Shy.tsx')] });
  };
  const web = await make();
  assert.equal(web['demo/Ring'].ssr.k.replaceAll('<!-- -->', ''), '<p><b>bell</b>low called more</p>');
  assert.equal(web['demo/Shy'].ssr, undefined);
  // In an ES module package both take the whole object as the default, as Node does.
  assert.equal((await make('module'))['demo/Ring'].ssr.k.replaceAll('<!-- -->', ''), '<p><u></u>low called more</p>');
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
  for (const dir of ['sp/components', 'parts', 'lib', 'public']) await mkdir(path.join(root, dir), { recursive: true });
  const files = {
    'package.json': '{"name":"own","private":true,"type":"module"}',
    'tsconfig.json': '{ "compilerOptions": { "baseUrl": ".", "paths": { "@parts/*": ["./parts/*"], "next/link": ["./lib/link.tsx"], "react": ["./lib/react.d.ts"] } } }',
    'lib/react.d.ts': 'export {};',
    'lib/link.tsx': 'export default function Link({ children }: any) { return <a data-own="">{children}</a>; }',
    'parts/word.ts': 'export interface Word { text: string }\nexport const word: Word = { text: "hi" };',
    'public/logo.svg': '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="18"/>',
    'parts/Hero.tsx': 'import { useState } from "react"; import Link from "next/link"; import { Word, word } from "@parts/word"; import logo from "public/logo.svg"; export function Hero() { const [w] = useState<Word>(word); return <Link>{w.text} {typeof logo} {(logo as any).width}x{(logo as any).height}</Link>; }',
    'sp/components/View.tsx': '"use client"; import { Hero } from "../../parts/Hero"; import own from "../../public/logo.svg"; export function View() { return <p title={typeof own}><Hero /></p>; }',
  };
  await Promise.all(Object.entries(files).map(([file, text]) => writeFile(path.join(root, file), text)));
  const draw = async (reactApp) => {
    process.env.SP_FRONTEND_REACT_APP = reactApp ?? '';
    return (await buildReactIslands({ root, dir: 'sp', logLevel: 'error', islands: [{ id: 'island-view', namespace: 'demo/View', source: 'sp/components/View.tsx', exportName: 'View', ssrCases: [{ key: 'k', props: {}, hasChildren: false }] }] }))['demo/View'].ssr.k.replaceAll('<!-- -->', '');
  };
  assert.equal(await draw('next'), '<p title="string"><a data-own="">hi object 15x18</a></p>');
  assert.equal(await draw('vite'), '<p title="string"><a data-own="">hi string x</a></p>');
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
