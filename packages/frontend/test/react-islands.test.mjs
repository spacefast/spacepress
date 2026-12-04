import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { buildReactIslands } from '../src/index.mjs';

function ssrKey(props, hasChildren) {
  const canonical = (v) => {
    if (Array.isArray(v)) return v.map(canonical);
    if (v && typeof v === 'object') {
      return Object.fromEntries(Object.keys(v).sort().map((k) => [k, canonical(v[k])]));
    }
    return v;
  };
  const json = JSON.stringify(canonical(props));
  return createHash('sha256').update(`${hasChildren ? '1:' : '0:'}${json}`).digest('hex').slice(0, 16);
}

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
  const key = ssrKey({}, false);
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
  const key = ssrKey({}, false);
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

  const keyWithChildren = ssrKey({ title: 'Menu', start: 3 }, true);
  const keyNoChildren = ssrKey({ title: 'Plain', start: 2 }, false);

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

test('__spDepEffect shallow Object.is dependency tracking skips unchanged runs and runs cleanup properly', () => {
  // Mirrors the exact helper emitted by `src/client_component.rs::Analysis::store()`.
  let activeEl = { id: 'el-1' };
  const getElement = () => ({ ref: activeEl });
  const __spEffects = new WeakMap();
  const __spDepEffect = (key, deps, run) => {
    const el = getElement().ref;
    if (!el) return;
    let map = __spEffects.get(el);
    if (!map) { map = new Map(); __spEffects.set(el, map); }
    const prev = map.get(key);
    if (prev && prev.deps.length === deps.length && deps.every((v, i) => Object.is(v, prev.deps[i]))) return;
    if (typeof prev?.cleanup === 'function') { const fn = prev.cleanup; prev.cleanup = undefined; fn(); }
    const cleanup = run();
    map.set(key, { deps, cleanup });
  };
  const __spCleanup = () => {
    const el = getElement().ref;
    if (!el) return;
    return () => {
      const map = __spEffects.get(el);
      if (!map) return;
      for (const entry of map.values()) {
        if (typeof entry.cleanup === 'function') entry.cleanup();
      }
      __spEffects.delete(el);
    };
  };

  const log = [];
  const unmount = __spCleanup();

  const tick = (dep) => {
    __spDepEffect('effect1', [dep], () => {
      log.push(`run:${dep}`);
      return () => log.push(`clean:${dep}`);
    });
  };

  tick(1);
  tick(1); // Unchanged dep -> skipped, no cleanup!
  tick(NaN);
  tick(NaN); // Object.is(NaN, NaN) === true -> skipped!
  tick(2);
  unmount();

  assert.deepEqual(log, ['run:1', 'clean:1', 'run:NaN', 'clean:NaN', 'run:2', 'clean:2']);
});
