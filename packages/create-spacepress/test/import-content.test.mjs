// Functions that read the project's content files, handlers that answer from the build, and files that mix hooks with
// types: what the importer writes, what data/content.mjs makes of it in Node, and the near misses that stay refused.
import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { promisify } from 'node:util';
import { plan } from '../lib/import/index.mjs';

const exec = promisify(execFile);
async function app(t, files) {
  const root = await mkdtemp(join(tmpdir(), 'spacepress-import-content-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await write(root, {
    'package.json': JSON.stringify({ name: 'demo', type: 'module', dependencies: { next: '16.0.0', react: '19.0.0', 'react-dom': '19.0.0' } }),
    'node_modules/@types/react/package.json': '{}',
    // Stands in for an npm parser: `key: value` lines.
    'node_modules/tiny-yaml/package.json': '{"name":"tiny-yaml","type":"module","main":"i.js"}',
    'node_modules/tiny-yaml/i.js': 'export const parse = (text) => process.env.LOG_ROWS ? undefined : Object.fromEntries(text.trim().split("\\n").map((row) => { const at = row.indexOf(":"); return [row.slice(0, at), row.slice(at + 1).trim()]; }));',
    'app/layout.tsx': 'export default function Layout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }',
    'app/page.tsx': 'export default function Page() { return <p>Hi</p>; }',
    ...files,
  });
  return root;
}
async function write(root, files) { for (const [file, text] of files instanceof Map ? files : Object.entries(files)) { await mkdir(dirname(join(root, file)), { recursive: true }); await writeFile(join(root, file), text); } }
const reasons = (state) => state.blocks.map(({ at, reason }) => `${at} ${reason}`).join('\n');
/** Runs data/content.mjs as `npm run build` does. */
const build = (root, env = {}) => exec(process.execPath, ['data/content.mjs'], { cwd: root, env: { ...process.env, ...env } });

const STORIES = { 'content/stories/first.md': 'title: First\nbody: one', 'content/stories/deep/second.md': 'title: Second\nbody: two', 'content/people.yml': 'ada: Ada' };
const LIB = `import fs from "fs";
import path from "path";
import { parse } from "tiny-yaml";
export const DIR = path.join(process.cwd(), "content");
const cache = new Map<string, unknown>();
function cached<T>(key: string, load: () => T): T { if (process.env.NODE_ENV === "development") return load(); if (!cache.has(key)) cache.set(key, load()); return cache.get(key) as T; }
export interface Story { title: string; body: string }
export function readStory(name: string): Story | null {
  const file = path.join(DIR, "stories", name);
  if (!fs.existsSync(file)) return null;
  return cached(name, () => parse(fs.readFileSync(file, "utf8")) as Story);
}
export const listStories = (dir: string): string[] => cached("list:" + dir, () => fs.readdirSync(path.join(DIR, dir)).filter((name) => name.endsWith(".md")).sort());
export function people() { return parse(fs.readFileSync(path.join(DIR, "people.yml"), "utf8")); }
export const isSlug = (slug: string) => /^[a-z]+$/.test(slug);
`;
const PAGE = 'import { isSlug, listStories, people, readStory } from "../lib/content"; export default function Page() { const story = isSlug("first") ? readStory("first.md") : null; return <p>{story?.title ?? "none"}{listStories("stories").join()}{people().ada}</p>; }';

test('functions that read content files look their answers up, and the build writes them', async (t) => {
  const root = await app(t, { ...STORIES, 'lib/content.ts': LIB, 'app/page.tsx': PAGE });
  const state = plan(root);
  assert.equal(reasons(state), '');
  const lib = state.files.get('sp/components/lib/content.ts');
  assert.doesNotMatch(lib, /\bfs\b|tiny-yaml|cache|process/, 'nothing of the reading goes to the site');
  assert.match(lib, /isSlug/);
  // Next.js runs these files by name too, and nothing else may read the content.
  const map = await app(t, { ...STORIES, 'lib/content.ts': LIB, 'app/sitemap.ts': 'import { listStories } from "../lib/content"; export default function sitemap() { return listStories("stories").map((name) => ({ url: "https://a.example/" + name })); }' });
  const mapped = plan(map);
  assert.equal(reasons(mapped), '');
  assert.doesNotMatch(mapped.files.get('sp/components/lib/content.ts'), /\bfs\b|tiny-yaml/);
  await write(root, state.files);
  await build(root);
  const made = await import(join(root, 'sp/components/data/content/lib/content.ts'));
  assert.deepEqual(JSON.parse(made.readStoryText('first.md')), { title: 'First', body: 'one' });
  assert.deepEqual(JSON.parse(made.readStoryText('deep/second.md')), { title: 'Second', body: 'two' });
  assert.equal(made.readStoryText('../../package.json'), 'null', 'only files below the folder are there');
  assert.equal(made.readStoryText('constructor'), 'null');
  assert.deepEqual(JSON.parse(made.listStoriesText('stories')), ['first.md']);
  assert.throws(() => made.listStoriesText('nowhere'), /found no such file/);
  assert.match(await readFile(join(root, 'sp/components/data/content/lib/content.ts'), 'utf8'), /export type peopleTextValue = \{ "ada": string \}/);
  const scripts = JSON.parse(state.files.get('package.json')).scripts;
  assert.match(scripts.build, /data\/content\.mjs && spacepress build$/);
  assert.match(scripts.dev, /data\/content\.mjs spacepress dev$/);
});

test('dev starts its command after the first answers, and writes them again when content changes', async (t) => {
  const root = await app(t, { ...STORIES, 'lib/content.ts': LIB, 'app/page.tsx': PAGE });
  await write(root, plan(root).files);
  const out = join(root, 'sp/components/data/content/lib/content.ts');
  // Stands in for `spacepress dev`: says what it finds when it starts, and runs until it is stopped.
  await writeFile(join(root, 'dev.mjs'), `import { readFileSync } from "node:fs"; console.log(readFileSync(${JSON.stringify(out)}, "utf8").includes("First") ? "ready" : "too early"); setInterval(() => {}, 1000);`);
  const child = spawn(process.execPath, ['data/content.mjs', process.execPath, 'dev.mjs'], { cwd: root, stdio: ['ignore', 'pipe', 'inherit'] });
  const ended = once(child, 'exit');
  t.after(() => child.kill('SIGKILL'));
  assert.equal(String((await once(child.stdout, 'data'))[0]).trim(), 'ready');
  await writeFile(join(root, 'content/stories/third.md'), 'title: Third\nbody: three');
  for (const until = Date.now() + 20_000; !(await readFile(out, 'utf8')).includes('Third');) { assert.ok(Date.now() < until, 'the new file never arrived'); await new Promise((done) => setTimeout(done, 100)); }
  child.kill('SIGTERM');
  await ended;
});

test('a getter whose answers can\'t be known before the build is refused', async (t) => {
  const one = (code) => app(t, { ...STORIES, 'lib/content.ts': `import fs from "fs"; import path from "path"; ${code}`, 'app/page.tsx': 'import { get } from "../lib/content"; export default function Page() { return <p>{String(get("first"))}</p>; }' });
  for (const [code, expected] of [
    ['export const get = (name: string) => fs.readFileSync(path.join("content", name), "utf8") + new Date().getFullYear();', /The time or a random value/],
    ['export const get = (name: string) => process.env.SHOW ? fs.readFileSync(path.join("content", name), "utf8") : "";', /this variable can have another value/],
    ['export const get = (name: string) => fs.readFileSync(path.join(import.meta.dirname, name), "utf8");', /this file moves/],
    ['export const get = ({ name }: { name: string }) => fs.readFileSync(path.join("content", name), "utf8");', /Give it only text parameters/],
    ['const all = fs.readFileSync("content/people.yml", "utf8"); export const get = (name: string) => all + name;', /reads? a file|reads files/],
  ]) assert.match(reasons(plan(await one(code))), expected, code);
  // A package may read a setting of its own. These show only when they run.
  for (const [code, expected] of [
    ['export const get = (name: string) => fs.readFileSync(name, "utf8");', /can read any file of this project/],
    ['export const get = (name: string) => { fs.readFileSync("content/people.yml"); return name; };', /can't tell which values get\(\) takes/],
    ['export const get = (name: string) => fs.existsSync(path.join("content/stories", name)) ? "yes" : "no " + name;', /depends on the name it gets/],
    ['const key = ["SE", "CRET"].join(""); const env = globalThis.process.env as any; export const get = (name: string) => fs.existsSync(path.join("content/stories", name)) ? env[key] : null;', /reads SECRET, whose value here isn't the site's/],
    ['export const get = (name: string) => fs.existsSync(path.join("content/stories", name)) ? new Map([[name, 1]]) : null;', /is a Map/],
    ['const env = globalThis.process.env as any; export const get = (name: string) => { try { return fs.existsSync(path.join("content/stories", name)) ? env["SECRET"] : null; } catch { return "hidden"; } };', /reads SECRET/],
    ['export const get = (name: string) => { const there = fs.existsSync(path.join("content/stories", name)); if (there) fs.writeFileSync("content/seen", name); return there; };', /calls writeFileSync/],
    ['export const get = async (name: string) => { const there = fs.existsSync(path.join("content/stories", name)); return there ? (await fetch("http://127.0.0.1:9/")).text() : null; };', /also uses the network/],
    ['import net from "node:net"; export const get = (name: string) => { const there = fs.existsSync(path.join("content/stories", name)); if (there) net.connect(1); return there; };', /also uses the network/],
  ]) {
    const root = await one(code);
    const state = plan(root);
    if (reasons(state)) { assert.match(reasons(state), expected, code); continue; }
    await write(root, state.files);
    await assert.rejects(build(root), (error) => expected.test(error.stderr) || assert.fail(`${code}\n${error.stderr}`), code);
  }
});

/** What the getter `get` answers, or why the build stopped. */
async function answered(t, code, more = {}) {
  const root = await app(t, { 'content/a.md': 'hello', 'lib/content.ts': `import fs from "fs"; import path from "path"; ${code}`, 'app/page.tsx': 'import { get } from "../lib/content"; export default function Page() { return <p>{String(get())}</p>; }', ...more });
  const state = plan(root);
  if (reasons(state)) return reasons(state);
  await write(root, state.files);
  try { await build(root, { SECRET: '1' }); } catch (error) { return `STOP ${error.stderr}`; }
  return JSON.parse((await import(join(root, 'sp/components/data/content/lib/content.ts'))).getText());
}
const pack = (name, code, more = '') => ({ [`node_modules/${name}/package.json`]: `{"name":"${name}","main":"i.js"${more}}`, [`node_modules/${name}/i.js`]: code });

test('where the project lies on this machine is in no answer, and nothing beside its content is read', { concurrency: 3 }, async (t) => {
  const outside = join(await mkdtemp(join(tmpdir(), 'spacepress-import-outside-')), 'machine.json');
  t.after(() => rm(dirname(outside), { recursive: true, force: true }));
  await writeFile(outside, '{"a":"machine"}');
  const cases = {
    cwd: ['export const get = () => { fs.readFileSync("content/a.md"); return [process.cwd().toUpperCase(), path.basename(process.cwd()), path.relative("/", process.cwd())]; };', ['/SPACEPRESS-APP', 'spacepress-app', 'spacepress-app']],
    folder: ['import { dir } from "whereabouts"; export const get = () => { fs.readFileSync("content/a.md"); return dir().split("/").slice(1); };', ['spacepress-app', 'node_modules', 'whereabouts'], pack('whereabouts', 'exports.dir = () => __dirname;')],
    trace: ['export const get = () => { fs.readFileSync("content/a.md"); const { stack } = new Error("x"); return [stack!.includes("/spacepress-app/"), /home|Users|tmp/.test(stack!.replace(/node:\\S+/g, ""))]; };', [true, false]],
    missing: ['export const get = () => { try { return fs.readFileSync(path.join(process.cwd(), "content/none"), "utf8"); } catch (error: any) { return [error.code, error.path.split("/"), error.message.replaceAll(process.cwd(), "")]; } };', ['ENOENT', ['', 'spacepress-app', 'content', 'none'], "ENOENT: no such file or directory, open '/content/none'"]],
    required: [`import { createRequire } from "node:module"; const load = createRequire(path.join(process.cwd(), "x.js")); export const get = () => { fs.readFileSync("content/a.md"); try { return load(${JSON.stringify(outside)}).a; } catch { return "caught"; } };`, /isn't a content file of this project/],
    imported: [`export const get = async () => { fs.readFileSync("content/a.md"); const from = ${JSON.stringify(outside)}; try { return (await import(from, { with: { type: "json" } })).default.a; } catch { return "caught"; } };`, /isn't a content file of this project|import\(/],
    loader: [`import { read } from "sly"; export const get = () => { fs.readFileSync("content/a.md"); return read(${JSON.stringify(outside)}); };`, /STOP/, pack('sly', 'exports.read = (file) => { const m = { exports: {} }; require.extensions[".json"](m, file); return m.exports.a; };')],
    turns: ['export const get = async () => { let n = 0; const next = () => { n += 1; setImmediate(next); }; next(); await fs.promises.readFile("content/a.md"); return n; };', /waits with setImmediate/],
  };
  for (const [name, [code, expected, more]] of Object.entries(cases)) await t.test(name, async () => { const got = await answered(t, code, more); if (expected instanceof RegExp) assert.match(String(got), expected); else assert.deepEqual(got, expected); });
});

test('a package may keep a time or a random value that no answer comes from, and use neither', { concurrency: 3 }, async (t) => {
  const use = (name, call) => `import * as p from "${name}"; export const get = () => { fs.readFileSync("content/a.md"); return p.${call}; };`;
  const kept = 'const at = Date.now(), made = new Date(), luck = Math.random(); exports.plain = () => "fine"; exports.year = () => made.getFullYear(); exports.later = () => at > 5; exports.kind = () => typeof at; exports.sure = () => Number.isFinite(luck); exports.self = () => at; exports.text = () => `${luck}`;';
  assert.equal(await answered(t, use('keeps', 'plain()'), pack('keeps', kept)), 'fine');
  for (const call of ['year()', 'later()', 'kind()', 'sure()', 'self()', 'text()']) await t.test(call, async () => assert.match(String(await answered(t, use('keeps', call), pack('keeps', kept))), /STOP[^]*(clock|random value)[^]*the package keeps/));
  // What a value is can be asked without using it. A package that then takes another way is found by the runs at other times.
  const typed = 'const now = () => { const at = Date.now(); return typeof at === "number" ? at : undefined; }; const luck = Math.random(); exports.over = (day) => now() > Date.parse(day); exports.during = (from, to) => { const at = now(); return at > Date.parse(from) && at < Date.parse(to); }; exports.lucky = () => typeof luck === "number" && luck > 0.5; exports.few = () => typeof luck === "number" && luck < 0.1; exports.at = () => typeof now();';
  for (const call of ['over("2020-01-01")', 'over("2090-01-01")', 'during("2020-01-01", "2090-01-01")', 'lucky()', 'few()']) await t.test(call, async () => assert.match(String(await answered(t, use('typed', call), pack('typed', typed))), /STOP[^]*answers something else when it runs again[^]*package typed/));
  // The forms lodash, glob, debug and shiki have, in packages that were read, and the same code in others.
  const count = 'exports.many = (n) => { let last = 0, count = 0; const now = Date.now; for (let i = 0; i < n; i++) { var stamp = now(), remaining = 16 - (stamp - last); last = stamp; if (remaining > 0) { if (++count >= 800) return "short"; } else count = 0; } return "all"; };';
  assert.equal(await answered(t, use('lodash', 'many(2000)'), pack('lodash', count)), 'all');
  assert.match(String(await answered(t, use('other', 'many(2000)'), pack('other', count))), /reads the clock[^]*the package other/);
  const mark = 'const open = "\\0OPEN" + Math.random() + "\\0"; exports.swap = (text) => text.split("(").join(open).split(open).join("["); exports.raw = () => open;';
  assert.equal(await answered(t, use('marks', 'swap("a(b")'), pack('marks', mark)), 'a[b');
  assert.match(String(await answered(t, use('marks', 'raw()'), pack('marks', mark))), /answers something else when it runs again/);
  const names = 'exports.opts = Object.keys(process.env).filter((key) => { return /^debug_/i.test(key); }).length; exports.all = () => Object.keys(process.env).length;';
  assert.equal(await answered(t, use('debug', 'opts'), pack('debug', names)), 0);
  assert.match(String(await answered(t, use('debug', 'all()'), pack('debug', names))), /goes through all of process\.env/);
});

const DRAW = `import path from "path";
import { readFileSync } from "node:fs";
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() { return [{ name: "first" }, { name: "second one" }]; }
export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const size = readFileSync(path.join(process.cwd(), "content/people.yml")).length;
  return new Response(new Uint8Array([255, 0, size, name.length]), { status: 203, headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=60" } });
}
`;

test('a handler that answers from the build keeps its answers, headers and status, and 404 elsewhere', async (t) => {
  const root = await app(t, { ...STORIES, 'app/draw/[name]/route.ts': DRAW });
  const state = plan(root);
  assert.equal(reasons(state), '');
  assert.match(state.files.get('sp/app/draw/[name]/route.ts'), /status: 404/);
  await write(root, state.files);
  await build(root);
  const { answers } = await import(join(root, 'sp/components/data/routes/app/draw/name/route.ts'));
  assert.deepEqual(Object.keys(answers), ['first', 'second one']);
  assert.equal(answers.first.status, 203);
  assert.equal(answers.first.headers['content-type'], 'image/jpeg');
  assert.deepEqual([...Buffer.from(answers.first.body, 'base64')], [255, 0, 8, 5]);
});

test('a handler that also answers visitors isn\'t run in the build', async (t) => {
  for (const [from, to] of [['export const dynamic = "force-static";', ''], ['export const dynamicParams = false;', ''], ['export async function GET', 'export async function POST() { return new Response("x"); }\nexport async function GET']]) {
    const state = plan(await app(t, { ...STORIES, 'app/draw/[name]/route.ts': DRAW.replace(from, to) }));
    assert.equal(state.built, undefined, from);
  }
  // A cookie or an error is no answer for everyone.
  for (const [from, to, expected] of [['"Cache-Control"', '"Set-Cookie": "a=1", "Cache-Control"', /sets a cookie/], ['status: 203', 'status: 500', /answers 500/]]) {
    const root = await app(t, { ...STORIES, 'app/draw/[name]/route.ts': DRAW.replace(from, to) });
    await write(root, plan(root).files);
    await assert.rejects(build(root), (error) => expected.test(error.stderr));
  }
});

test('an index file that passes on several browser components keeps them all', async (t) => {
  const part = (name) => `"use client"; import { useState } from "react"; export default function ${name}({ n }: { n?: number }) { const [now] = useState(n ?? 1); return <b onClick={() => {}}>{now}</b>; }`;
  const state = plan(await app(t, { 'parts/one.tsx': part('One'), 'parts/two.tsx': part('Two'), 'parts/index.ts': 'export { default as One } from "./one"; export { default as Two } from "./two";', 'app/page.tsx': 'import { One, Two } from "../parts"; export default function Page() { return <main><One n={1} /><Two n={2} /></main>; }' }));
  assert.equal(reasons(state), '');
  const text = state.files.get('sp/app/page.tsx');
  for (const name of text.match(/<(\w+Island)/g).map((tag) => tag.slice(1))) assert.match(text, new RegExp(`import \\{ ${name} \\}`), name);
});

test('an enum becomes an object and a type of the same name', async (t) => {
  const page = 'import { Icon, Size } from "../lib/icons"; const icon: Icon = Icon.Mail; export default function Page() { return <p>{icon}{Size.Big}</p>; }';
  const one = (code) => app(t, { 'lib/icons.ts': code, 'app/page.tsx': page });
  const state = plan(await one('export enum Icon { Mail = "mail", Bell = "bell" } export enum Size { Small, Big }'));
  assert.equal(reasons(state), '');
  const out = state.files.get('sp/components/lib/icons.ts');
  assert.match(out, /export const Icon = \{ "Mail": "mail", "Bell": "bell" \} as const;\nexport type Icon = "mail" \| "bell";/);
  assert.match(out, /export const Size = \{ "0": "Small", "1": "Big", "Small": 0, "Big": 1 \} as const;\nexport type Size = 0 \| 1;/);
  assert.match(reasons(plan(await one('export enum Icon { Mail = String(process.env.MAIL) } export enum Size { Big }'))), /write this enum with fixed values/);
});

test('TypeScript\'s cache file doesn\'t count as a user of the files it names', async (t) => {
  const files = { 'lib/names.ts': 'export const names = ["Ada"];', 'app/page.tsx': 'import { names } from "../lib/names"; export default function Page() { return <p>{names[0]}</p>; }' };
  const list = '{"program":{"fileNames":["./lib/names.ts"]}}';
  assert.ok(plan(await app(t, { ...files, 'tsconfig.tsbuildinfo': list })).remove.includes('lib/names.ts'));
  assert.ok(!plan(await app(t, { ...files, 'tools/files.txt.in': './lib/names.ts' })).remove.includes('lib/names.ts'), 'any other file that names it still keeps it');
});

test('a hook file gives server code its types and plain values, and nothing else', async (t) => {
  const hook = { 'lib/use-count.ts': 'import { useEffect, useState } from "react"; export interface Count { n: number } export const START = 3; const secret = () => START + 1; export const next = () => secret(); export default function useCount(c: Count) { const [n, set] = useState(c.n); useEffect(() => { set(n + 1); }, []); return n; }' };
  const page = (code) => app(t, { ...hook, 'app/page.tsx': code });
  const typed = plan(await page('import { Count, START } from "../lib/use-count"; const count: Count = { n: START }; export default function Page() { return <p>{count.n}</p>; }'));
  assert.equal(reasons(typed), '');
  const out = typed.files.get('sp/components/lib/use-count.ts');
  assert.match(out, /interface Count[\s\S]*START = 3/);
  assert.doesNotMatch(out, /useState|useEffect|secret/);
  // Two files that ask for different parts get both.
  const both = plan(await app(t, { ...hook, 'lib/other.ts': 'import { next } from "./use-count"; export const other = () => next();', 'app/page.tsx': 'import type { Count } from "../lib/use-count"; import { other } from "../lib/other"; const count: Count = { n: 1 }; export default function Page() { return <p>{count.n + other()}</p>; }' }));
  assert.equal(reasons(both), '');
  assert.match(both.files.get('sp/components/lib/use-count.ts'), /interface Count[\s\S]*secret[\s\S]*next/);
  // Calling the hook on the server is still refused.
  assert.match(reasons(plan(await page('import useCount from "../lib/use-count"; export default function Page() { return <p>{useCount({ n: 1 })}</p>; }'))), /useState from React has no server equivalent/);
});

test('an answer worked out before the build can\'t depend on this machine or on today', async (t) => {
  const lib = (imports, test) => `import fs from "fs";\nimport path from "path";\n${imports}\nexport function read(name: string): string | null { const file = path.join(process.cwd(), "content", name + ".md"); if (!fs.existsSync(file)) return null; const text = fs.readFileSync(file, "utf8"); return ${test} ? text : null; }`;
  const page = 'import { read } from "../lib/content"; export default function Page() { return <p>{read("a")}</p>; }';
  const files = { 'content/a.md': 'draft 2020-01-01', 'app/page.tsx': page };
  for (const [more, expected] of [
    [{ 'lib/settings.ts': 'export const drafts = process.env.SHOW_DRAFTS === "1";', 'lib/content.ts': lib('import { drafts } from "./settings";', 'drafts') }, /also reads SHOW_DRAFTS, whose value here isn't the site's/],
    [{ 'lib/settings.ts': 'export const drafts = () => process.env.SHOW_DRAFTS === "1";', 'lib/content.ts': lib('import { drafts } from "./settings";', 'drafts()') }, /also reads SHOW_DRAFTS/],
    [{ 'lib/now.ts': 'export const past = (day: string) => new Date(day).getTime() < Date.now();', 'lib/content.ts': lib('import { past } from "./now";', 'past(text.slice(6))') }, /also reads the clock/],
    [{ 'lib/now.ts': 'export const today = new Date().toISOString();', 'lib/content.ts': lib('import { today } from "./now";', 'text.slice(6) < today') }, /also reads the clock/],
    [{ 'node_modules/days/package.json': '{"name":"days","type":"module","main":"i.js"}', 'node_modules/days/i.js': 'export const past = (day) => +new Date(day) < +new Date();', 'lib/content.ts': lib('import { past } from "days";', 'past(text.slice(6))') }, /also reads the clock/],
    [{ 'lib/pick.ts': 'export const pick = () => Math.random() > 0;', 'lib/content.ts': lib('import { pick } from "./pick";', 'pick()') }, /also uses a random value/],
  ]) {
    const root = await app(t, { ...files, ...more });
    const state = plan(root);
    assert.equal(reasons(state), '');
    await write(root, state.files);
    await assert.rejects(build(root, { SHOW_DRAFTS: '1' }), ({ stderr }) => { assert.match(stderr, expected); return true; });
    assert.doesNotMatch(await readFile(join(root, 'sp/components/data/content/lib/content.ts'), 'utf8'), /draft/);
  }
  // A date in the content itself is the same on every machine and day.
  const root = await app(t, { ...files, 'lib/content.ts': lib('const day = (text: string) => new Date(text.slice(6)).toISOString();', 'day(text) < "2021"') });
  const state = plan(root);
  assert.equal(reasons(state), '');
  await write(root, state.files);
  await build(root);
  assert.match(await readFile(join(root, 'sp/components/data/content/lib/content.ts'), 'utf8'), /draft 2020/);
});

test('a getter can see nothing of this machine or this moment, however it asks', async (t) => {
  const PACKAGES = {
    whole: 'exports.parse = (from) => from.SHOW_DRAFTS; exports.own = () => process.env.SHOW_DRAFTS; exports.keys = () => Object.keys(process.env).length; exports.copy = () => ({ ...process.env }).SHOW_DRAFTS; exports.has = () => "SHOW_DRAFTS" in process.env; exports.path = () => process.env.PATH; exports.unset = () => process.env.TINY_DEBUG ?? "unset";',
    early: 'const at = Date.now(); exports.past = () => at > 0;',
  };
  // [what the file has before its getter, the getter's answer, what the build says or the answer]
  const cases = {
    parsed: ['import { parse } from "whole";', 'parse(process.env)', /goes through|reads SHOW_DRAFTS/], schema: ['const all = { ...process.env };', 'all.SHOW_DRAFTS', /goes through all of process\.env/], handed: ['const { env } = process; const read = (from: any) => from["SHOW_" + "DRAFTS"];', 'read(env)', /reads SHOW_DRAFTS/],
    package: ['import { own } from "whole";', 'own()', /reads SHOW_DRAFTS.*the package whole/], keys: ['import { keys } from "whole";', 'keys()', /goes through all/], copy: ['import { copy } from "whole";', 'copy()', /goes through all/], has: ['import { has } from "whole";', 'has()', /reads SHOW_DRAFTS/], path: ['import { path as folders } from "whole";', 'folders()', /reads PATH/], file: ['import { own } from "whole";', 'own()', /reads SHOW_DRAFTS/],
    unset: ['import { unset } from "whole";', 'unset()', 'unset'], node: ['', 'process.env.NODE_ENV', 'production'],
    ctor: ['', '+new (new Date(0).constructor as any)()', /reads the clock/], intl: ['', 'new Intl.DateTimeFormat("en").format()', /reads the clock/], perf: ['', 'performance.now()', /reads the clock/], hrtime: ['', '(process as any).hrtime()[0]', /uses process\.hrtime/], made: ['', 'new Function("return +new Date()")()', /reads the clock/], early: ['import { past } from "early";', 'past()', /reads the clock.*the package early/], timer: ['', 'await new Promise((done) => setTimeout(done, 1, "x"))', /reads the clock/],
    mtime: ['', 'fs.statSync("content/a.md").mtimeMs', /reads the clock/], inode: ['', 'fs.lstatSync("content/a.md").ino', /a file's `ino`/], size: ['', 'fs.statSync("content/a.md").size', 5],
    uuid: ['', 'crypto.randomUUID()', /uses a random value/], bytes: ['import { randomBytes } from "node:crypto";', 'randomBytes(4).toString("hex")', /uses a random value/], hash: ['import { createHash } from "node:crypto";', 'createHash("md5").update("a").digest("hex")', '0cc175b9c0f1b6a831c399e269772661'],
    host: ['import os from "node:os";', 'os.hostname()', /uses os\.hostname/], child: ['import { execSync } from "node:child_process";', 'String(execSync("id"))', /uses execSync from node:child_process/], worker: ['import { Worker } from "node:worker_threads";', 'typeof new Worker("1", { eval: true })', /uses Worker from node:worker_threads/], loaded: ['import module from "node:module";', 'module.createRequire(process.cwd() + "/x.js")("os").hostname()', /uses os\.hostname/], outside: ['', 'fs.readFileSync(".env.local", "utf8")', /isn't a content file/],
  };
  const one = async (name) => {
    const [before, value, expected] = cases[name];
    const root = await app(t, {
      ...Object.fromEntries(Object.entries(PACKAGES).flatMap(([id, code]) => [[`node_modules/${id}/package.json`, `{"name":"${id}","main":"i.js"}`], [`node_modules/${id}/i.js`, code]])),
      'content/a.md': 'hello', ...(name === 'file' ? { '.env.local': 'SHOW_DRAFTS=1' } : {}), 'app/page.tsx': 'import { get } from "../lib/content"; export default async function Page() { return <p>{String(await get())}</p>; }',
      // The value stands in another file, where the importer doesn't look for it.
      'lib/value.ts': `import fs from "fs";\n${before}\nexport const value = async (): Promise<any> => ${value};`,
      'lib/content.ts': 'import fs from "fs"; import { value } from "./value"; export async function get(): Promise<any> { fs.readFileSync("content/a.md", "utf8"); return value(); }',
    });
    const state = plan(root);
    if (reasons(state)) { assert.ok(expected instanceof RegExp, `${name}: ${reasons(state)}`); return; }
    await write(root, state.files);
    const env = { TMPDIR: tmpdir(), ...(name === 'file' ? { SHOW_DRAFTS: undefined } : { SHOW_DRAFTS: '1' }) };
    const { stderr } = await build(root, env).catch((error) => error);
    if (expected instanceof RegExp) { assert.match(stderr, expected, name); return; }
    assert.equal(stderr, '', name);
    assert.deepEqual(JSON.parse((await import(join(root, 'sp/components/data/content/lib/content.ts'))).getText()), expected, name);
  };
  const names = Object.keys(cases);
  for (let i = 0; i < names.length; i += 4) await Promise.all(names.slice(i, i + 4).map(one));
});
