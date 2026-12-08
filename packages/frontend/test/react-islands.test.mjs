import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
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
    path.join(root, 'sp/components/Drawer.tsx'),
    `"use client";
import { createContext, useContext, useReducer, useId, type ReactNode } from "react";
import { clsx } from "mini-clsx";
import { Disclosure } from "spacepress/ui";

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

  const manifest = await buildReactIslands({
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
  });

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
  assert.match(ssrWithSlot, /<sp-slot[^>]*data-sp-slot=""[^>]*><\/sp-slot>/);

  const ssrPlain = entry.ssr[keyNoChildren];
  assert.match(ssrPlain, /data-count="2"/);
  assert.match(ssrPlain, /Plain.*2/);

  // Verify sp/_generated/react-islands.json written cleanly.
  const written = JSON.parse(await readFile(path.join(root, 'sp/_generated/react-islands.json'), 'utf8'));
  assert.equal(written.generatedBy, 'spacepress-frontend');
  assert.deepEqual(written.islands['demo/Drawer'], entry);
});

