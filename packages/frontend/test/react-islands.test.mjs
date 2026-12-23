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
  assert.match(html, /aria-pressed="true"/);
  assert.match(html, /data-theme="dark"/);
  assert.match(html, />Moon<\/span>/);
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
    'sp/components/Broken.tsx': '"use client"; export function Broken() { return <p>{window.name}</p>; }',
  };
  await Promise.all(Object.entries(files).map(([file, text]) => writeFile(path.join(root, file), text)));
  const warned = [];
  const { warn } = console;
  console.warn = (text) => warned.push(text);
  let manifest;
  try {
    manifest = await buildReactIslands({ root, dir: 'sp', logLevel: 'error', islands: ['Card', 'Broken'].map((name) => ({ id: `island-${name.toLowerCase()}`, namespace: `demo/${name}`, source: `sp/components/${name}.tsx`, exportName: name, ssrCases: [{ key: 'k', props: {}, hasChildren: false }] })) });
  } finally { console.warn = warn; }
  const html = manifest['demo/Card'].ssr.k;
  const [, classes] = /class="([^"]+)"/.exec(html);
  const sheet = await readFile(path.join(root, 'public', manifest['demo/Card'].links.find((link) => link.rel === 'stylesheet').href), 'utf8');
  assert.equal(classes.split(' ').length, 2);
  for (const name of classes.split(' ')) assert.ok(sheet.includes(`.${name}`), `${name} is in ${sheet}`);
  const [first, second] = [...html.matchAll(/src="([^"]+)"/g)].map((found) => found[1]);
  assert.match(first, /^data:image\/svg\+xml/);
  assert.equal(await readFile(path.join(root, 'public', second), 'utf8'), files['sp/components/large.svg']);
  assert.equal(manifest['demo/Broken'].ssr, undefined);
  assert.equal(warned.length, 1);
  assert.match(warned[0], /Broken\.tsx: Broken isn't in the page's first HTML/);
});

