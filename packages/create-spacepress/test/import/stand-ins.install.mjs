// The files that stand in for next/link, next/image and next/dynamic, with React 18 and 19 and the app's own TypeScript.
// Needs npm.
//
//   node --test packages/create-spacepress/test/import/stand-ins.install.mjs
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { plan } from '../../lib/import/index.mjs';

const exec = promisify(execFile);
const files = fileURLToPath(new URL('../../lib/import/files', import.meta.url));

async function checkBrowserEnvironment(root, tsc) {
  const cwd = join(root, 'environment');
  await mkdir(join(cwd, 'app'), { recursive: true });
  await writeFile(join(cwd, 'package.json'), JSON.stringify({ type: 'module', dependencies: { next: '16', react: '19', 'react-dom': '19' } }));
  await writeFile(join(cwd, 'app/layout.tsx'), 'export default function Layout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }');
  await writeFile(join(cwd, 'app/page.tsx'), '"use client"; import { values } from "../env"; export default function Page() { return <h1>{values().join()}</h1>; }');
  await writeFile(join(cwd, 'env.ts'), `export function values(): string[] {
    return [process.env.TEST_PRIVATE || "fallback", process.env.TEST_PRIVATE ?? "missing", process.env.NEXT_PUBLIC_HOST || "empty"];
  }`);
  const state = plan(cwd);
  assert.deepEqual(state.blocks, []);
  await writeFile(join(cwd, 'browser.ts'), `${state.browser.get('env.ts')}
    Object.assign(import.meta, { env: {} });
    // @ts-expect-error Public variables can be absent.
    const required: string = import.meta.env.PUBLIC_HOST;
    const withoutHost = values();
    Object.assign(import.meta.env, { PUBLIC_HOST: 'garden.example' });
    console.log(JSON.stringify([withoutHost, values()]));
  `);
  await exec(process.execPath, [tsc, '--strict', '--module', 'esnext', '--target', 'esnext', '--moduleResolution', 'bundler', 'browser.ts'], { cwd })
    .catch((error) => assert.fail(error.stdout || error.message));
  const { stdout } = await exec(process.execPath, ['browser.js'], { cwd, env: { TEST_PRIVATE: 'server-only' } });
  assert.deepEqual(JSON.parse(stdout), [['fallback', 'missing', 'empty'], ['fallback', 'missing', 'garden.example']]);
}

const NAMES = ['browser', 'link', 'image', 'dynamic', 'pages'];

const part = `export interface Props { label?: string; size?: number }
export function Part({ label }: Props = {}) { return <p>{label}</p>; }
export default Part;
`;
const app = `import { useRef } from "react";
import dynamic from "next/dynamic";
import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import { usePagesRouter, type NextRouter } from "./pages";
export function useCurrentPath() {
  const router: NextRouter = usePagesRouter();
  // @ts-expect-error The current path is a string.
  const invalid: number = router.asPath;
  return router.asPath.split("?")[0];
}
const Named = dynamic(() => import("./part").then((mod) => ({ default: mod.Part })), { ssr: false });
const Plain = dynamic(() => import("./part").then((mod) => mod.Part));
const Whole = dynamic(() => import("./part"), { loading: () => <p>Wait</p> });
export function App(props: Omit<ImageProps, "ref" | "src" | "alt">) {
  const link = useRef<HTMLAnchorElement>(null);
  const image = useRef<HTMLImageElement>(null);
  return <><Named label="a" /><Plain label="a" /><Whole size={1} /><Link ref={link} href="/seeds">Seeds</Link><Image ref={image} {...props} src="/a.png" alt="" /></>;
}
// @ts-expect-error The component has no such value.
export const wrong = <Named label={1} />;
`;
const run = `import { JSDOM } from "jsdom";
const { window } = new JSDOM("<div id=root></div>", { url: "https://garden.example/" });
Object.assign(globalThis, { window, document: window.document });
const said = [];
console.error = (...parts) => said.push(parts.join(" "));
const { createElement, createRef, Fragment } = await import("react");
const { createRoot } = await import("react-dom/client");
const { flushSync } = await import("react-dom");
const { default: Link } = await import("./link.js");
const { default: Image } = await import("./image.js");
const { ServerYear } = await import("./browser.js");
const link = createRef();
let image;
const root = createRoot(document.getElementById("root"));
const draw = (ref) => flushSync(() => root.render(createElement(Fragment, null, createElement(Link, { ref: link, href: "/seeds" }, "Seeds"), createElement(Image, { ref, src: "/a.png", alt: "" }))));
draw((made) => { image = made; });
const first = [link.current?.tagName, link.current?.getAttribute("href"), image?.tagName, image?.getAttribute("src")];
// Earlier compilers supplied a boolean when replacing server markup.
Date.prototype.getFullYear = () => 2001;
const replacing = globalThis[Symbol.for("spacepress.replacing")];
flushSync(() => root.render(createElement(replacing.Provider, { value: true }, createElement(ServerYear, { marker: "1" }))));
const year = document.getElementById("root").textContent;
root.unmount();
console.log(JSON.stringify({ first, year, after: [link.current, image], said }));
`;

for (const major of [18, 19]) test(`refs, types and years work with React ${major}`, async (t) => {
  const root = await mkdtemp(join(tmpdir(), `spacepress-stand-ins-${major}-`));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFile(join(root, 'package.json'), JSON.stringify({ name: 'stand-ins', private: true, type: 'module' }));
  await exec('npm', ['install', '--no-audit', '--no-fund', '--ignore-scripts', '--no-package-lock', '--prefer-offline', `react@${major}`, `react-dom@${major}`, `@types/react@${major}`, `@types/react-dom@${major}`, 'typescript@5.9.3', '@types/node@20', 'jsdom@26'], { cwd: root });
  for (const name of NAMES) await cp(join(files, `${name}.tsx`), join(root, `${name}.tsx`));
  await writeFile(join(root, 'part.tsx'), part);
  await writeFile(join(root, 'app.tsx'), app);
  const tsc = join(root, 'node_modules/typescript/bin/tsc');
  if (major === 19) await t.test('browser environment reads keep public values optional and private values absent', () => checkBrowserEnvironment(root, tsc));
  await t.test('Next image imports are metadata and ordinary SpacePress assets are URLs', () => checkBrowserImages(root, tsc));
  if (major === 19) await t.test('ES2021 roots can type-check generated content and routes without unused imports', () => checkServerTypes(root, tsc));
  const paths = Object.fromEntries(['link', 'image', 'dynamic'].map((name) => [`next/${name}`, [`./${name}.tsx`]]));
  for (const strict of [true, false]) {
    await writeFile(join(root, 'tsconfig.json'), JSON.stringify({ compilerOptions: { strict, strictNullChecks: true, noEmit: true, jsx: 'react-jsx', target: 'esnext', module: 'esnext', moduleResolution: 'bundler', lib: ['dom', 'dom.iterable', 'esnext'], skipLibCheck: true, types: [], paths }, files: ['app.tsx'] }));
    await exec(process.execPath, [tsc, '-p', root], { cwd: root }).catch((error) => {
      assert.fail(`strict: ${strict}\n${error.stdout || error.message}`);
    });
  }
  const { default: ts } = await import(join(root, 'node_modules/typescript/lib/typescript.js'));
  for (const name of NAMES) {
    const { outputText } = ts.transpileModule(await readFile(join(root, `${name}.tsx`), 'utf8'), { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext } });
    await writeFile(join(root, `${name}.js`), outputText.replace('from "./browser"', 'from "./browser.js"'));
  }
  await writeFile(join(root, 'run.js'), run);
  const { stdout } = await exec(process.execPath, ['run.js'], { cwd: root });
  assert.deepEqual(JSON.parse(stdout), { first: ['A', '/seeds', 'IMG', '/a.png'], year: '2001', after: [null, null], said: [] });
});

async function checkBrowserImages(root, tsc) {
  const cwd = join(root, 'images');
  await mkdir(join(cwd, 'app'), { recursive: true });
  await mkdir(join(cwd, 'public'));
  await writeFile(join(cwd, 'package.json'), JSON.stringify({ dependencies: { next: '16', react: '19' } }));
  await writeFile(join(cwd, 'tsconfig.json'), JSON.stringify({
    compilerOptions: { strict: true, noEmit: true, jsx: 'react-jsx', target: 'esnext', module: 'esnext', moduleResolution: 'bundler', baseUrl: '.', types: [] },
    files: ['app/page.tsx', 'assets.d.ts', 'plain.ts'],
  }));
  await writeFile(join(cwd, 'public/badge.png'), Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/w8AAwMCAO+jRZkAAAAASUVORK5CYII=', 'base64'));
  await writeFile(join(cwd, 'app/layout.tsx'), 'export default function Layout({ children }: { children: React.ReactNode }) { return <html><body>{children}</body></html>; }');
  await writeFile(join(cwd, 'app/page.tsx'), `"use client";
    import type { StaticImageData } from "next/image";
    import badge from "public/badge.png";
    import second from "../public/badge.png";
    import url from "../public/badge.png?url";
    export default function Page() {
      const first: StaticImageData = badge;
      const src: string = second.src;
      const plain: string = url;
      return <img src={src} width={first.width} alt={plain} />;
    }`);
  const state = plan(cwd);
  assert.deepEqual(state.blocks, []);
  for (const file of ['app/page.tsx', 'tsconfig.json', 'src/spacepress/image.tsx']) {
    await mkdir(join(cwd, file, '..'), { recursive: true });
    await writeFile(join(cwd, file), state.files.get(file));
  }
  await cp(new URL('../../../../types/spacepress/assets.d.ts', import.meta.url), join(cwd, 'assets.d.ts'));
  await writeFile(join(cwd, 'plain.ts'), 'import badge from "./public/badge.png"; export const url: string = badge;');
  await exec(process.execPath, [tsc, '-p', cwd], { cwd }).catch((error) => assert.fail(error.stdout || error.message));
}

// Next projects often include every TS file in the root tsconfig, even the
// server files which SpacePress compiles to PHP with its own TS settings.
async function checkServerTypes(root, tsc) {
  const cwd = join(root, 'server');
  const write = async (file, text) => {
    await mkdir(join(cwd, file, '..'), { recursive: true });
    await writeFile(join(cwd, file), text);
  };
  await write('package.json', JSON.stringify({ type: 'module', dependencies: { next: '16', react: '19' } }));
  await write('app/layout.tsx', 'export default function Layout({ children }: { children: React.ReactNode }) { return <html><body>{children}</body></html>; }');
  await write('app/page.tsx', 'import { read } from "../content"; export default function Page() { return <p>{read("title.txt")}</p>; }');
  await write('content/title.txt', 'Hello');
  await write('content.ts', 'import fs from "node:fs"; import path from "node:path"; export function read(name: string) { const file = path.join(process.cwd(), "content", name); return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null; }');
  await write('app/ping/route.ts', 'export function GET(){ return new Response("OK"); }');
  await write('app/label/route.ts', `import fs from "node:fs";
    export const dynamic = "force-static";
    export function GET(){ return new Response(fs.readFileSync("content/title.txt", "utf8")); }`);
  const state = plan(cwd);
  assert.deepEqual(state.blocks, []);
  for (const [file, text] of state.files) await write(file, text);
  await exec(process.execPath, ['data/content.mjs'], { cwd });
  // Check each module separately. A lib directive in one would otherwise
  // also be in effect for all the other files in the TypeScript program.
  for (const file of ['sp/app/ping/route.ts', 'sp/app/label/route.ts', state.content[0].out]) {
    await exec(process.execPath, [tsc, '--noEmit', '--strict', '--noUnusedLocals', '--noUnusedParameters', '--skipLibCheck', '--target', 'es2021', '--module', 'esnext', '--moduleResolution', 'bundler', '--types', 'node', file], { cwd })
      .catch((error) => assert.fail(error.stdout || error.message));
  }
  const { readText } = await import(join(cwd, state.content[0].out));
  assert.equal(JSON.parse(readText('title.txt')), 'Hello');
  assert.equal(JSON.parse(readText('constructor')), null);
  const { GET } = await import(join(cwd, 'sp/app/ping/route.ts'));
  assert.equal(await (await GET()).text(), 'OK');
}
