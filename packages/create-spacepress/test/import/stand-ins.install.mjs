// The files that stand in for next/link, next/image and next/dynamic, with React 18 and 19 and the app's own TypeScript.
// Needs npm.
//
//   node --test packages/create-spacepress/test/import/stand-ins.install.mjs
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const exec = promisify(execFile);
const files = fileURLToPath(new URL('../../lib/import/files', import.meta.url));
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
  await exec('npm', ['install', '--no-audit', '--no-fund', '--ignore-scripts', '--no-package-lock', '--prefer-offline', `react@${major}`, `react-dom@${major}`, `@types/react@${major}`, `@types/react-dom@${major}`, 'typescript@5.9.3', 'jsdom@26'], { cwd: root });
  for (const name of NAMES) await cp(join(files, `${name}.tsx`), join(root, `${name}.tsx`));
  await writeFile(join(root, 'part.tsx'), part);
  await writeFile(join(root, 'app.tsx'), app);
  const tsc = join(root, 'node_modules/typescript/bin/tsc');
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
