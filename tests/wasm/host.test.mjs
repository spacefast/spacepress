import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { hostFs, call } from './host-fs.mjs';

const target = process.env.CARGO_TARGET_DIR ?? 'target';
const first = path.resolve(target, 'debug/spacepress');
let exports;
const module = await WebAssembly.instantiate(fs.readFileSync(path.join(target, 'wasm32-unknown-unknown/wasm/spacepress.wasm')), { host: hostFs(() => exports) });
exports = module.instance.exports;

/** Runs `fn` with a fresh temporary directory, removed afterwards. */
function withTemp(prefix, fn) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  try { return fn(temp); } finally { fs.rmSync(temp, { recursive: true, force: true }); }
}

/** The wasm `capture` matches the native capture written to `dir`, file by file. */
function assertCaptureMatchesNative(capture, dir) {
  for (const [key, file] of [['app', 'app.spacepress.json'], ['vendor', 'vendor.spacepress.json'], ['manifest', 'manifest.json']]) {
    assert.equal(capture[key], fs.readFileSync(path.join(dir, file), 'utf8'), file);
  }
}

/** sp_check passes on a config made of `lines`, and wasm32 memory stays under its ceiling. */
function assertChecksUnderCeiling(lines) {
  const result = call(exports, 'sp_check', {
    project: '/project',
    files: { 'spacepress.config.ts': lines.join('\n') + '\n' },
  });
  assert.deepEqual(result.check.diagnostics, []);
  const mib = exports.memory.buffer.byteLength / (1024 * 1024);
  assert.ok(mib < 256, `expected wasm32 memory < 256 MiB, got ${mib.toFixed(1)} MiB`);
}

test('host imports capture pantry byte for byte like native sources', () => {
  withTemp('spacepress-wasm-sources-', (temp) => {
    execFileSync(first, ['sources', 'examples/pantry', '--out', path.join(temp, 'native')]);
    assertCaptureMatchesNative(call(exports, 'sp_sources', { project: path.resolve('examples/pantry') }), path.join(temp, 'native'));
    assert.deepEqual(call(exports, 'sp_check', { project: path.resolve('examples/pantry') }).check.diagnostics, []);
  });
});

test('a host brings edits back into a file on disk that a page imports', () => {
  withTemp('spacepress-wasm-writeback-', (project) => {
    const source = 'export const editable = true;\nexport function A() { return <p>Text</p>; }\n';
    fs.mkdirSync(path.join(project, 'sp/app'), { recursive: true });
    fs.writeFileSync(path.join(project, 'sp/app/page.tsx'), "import { A } from '../a'; export default () => <A />;");
    for (const file of ['a.tsx', 'unused.tsx']) fs.writeFileSync(path.join(project, 'sp', file), source);
    const run = (file) => call(exports, 'sp_writeback', { project, root: 'sp', file, source, component: true, overrides: { text_1: 'New' } });
    assert.deepEqual(run('a.tsx'), { status: 'updated', source: source.replace('Text', 'New') });
    assert.equal(run('unused.tsx').status, 'conflict');
  });
});

test('host capture gives npm imports an actionable stable diagnostic', () => {
  const response = call(exports, 'sp_sources', { project: '/project', packages: false, files: {
    'spacepress.config.ts': 'import thing from "some-npm-package"; export default thing;',
  } });
  assert.equal(response.check.diagnostics[0].code, 'sp_source_needs_local_capture');
});

test('wasm capture and check refuse a ledger still at sp/migrations/', () => {
  const files = {
    'spacepress.config.ts': "import { defineConfig, table, mutation, f } from 'spacepress'; export const notes = table({ body: f.text().optional() }); export default defineConfig({});",
    'sp/migrations/snapshot.json': '{"version":2,"tables":{}}',
  };
  const moved = 'sp/migrations/ moved to sp/_generated/migrations/';
  const sources = call(exports, 'sp_sources', { project: '/project', packages: false, files });
  assert.equal(sources.check.diagnostics[0].message, moved);
  const check = call(exports, 'sp_check', { project: '/project', files });
  assert.deepEqual(check.check.diagnostics.map((d) => d.message), [moved]);
});

test('wasm and native capture include the same synced Markdown files', () => {
  withTemp('spacepress-wasm-sync-', (temp) => {
    const project = path.join(temp, 'project');
    const files = {
      'spacepress.config.ts': "import { defineConfig, collection, f } from 'spacepress'; export const posts = collection({ title: f.text(), body: f.richText().optional() }, { title: 'title', content: 'body', sync: 'content/posts/*.md' }); export default defineConfig({});",
      'content/posts/hello.md': '---\ntitle: Hello\n---\nA **seed**.\n',
      'content/posts/ignored.txt': 'not synced',
    };
    for (const [name, text] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(project, name)), { recursive: true });
      fs.writeFileSync(path.join(project, name), text);
    }
    execFileSync(first, ['sources', project, '--out', path.join(temp, 'native')]);
    const native = fs.readFileSync(path.join(temp, 'native/app.spacepress.json'), 'utf8');
    const disk = call(exports, 'sp_sources', { project });
    const memory = call(exports, 'sp_sources', { project: '/project', files });
    assert.equal(disk.app, native);
    assert.equal(memory.app, native);
    assert.equal(JSON.parse(disk.app).files['content/posts/hello.md'], files['content/posts/hello.md']);
    assert.equal(JSON.parse(disk.app).files['content/posts/ignored.txt'], undefined);
  });
});

test('wasm captures the full-site pages bundle byte for byte like native sources', () => {
  withTemp('spacepress-wasm-pages-', (temp) => {
    const project = path.join(temp, 'site');
    fs.cpSync(path.resolve('examples/full-site'), project, { recursive: true, filter: (source) => !source.split(path.sep).includes('.sp') });
    execFileSync(first, ['sources', project, '--out', path.join(temp, 'native')]);
    const capture = call(exports, 'sp_sources', { project });
    assertCaptureMatchesNative(capture, path.join(temp, 'native'));
    const files = JSON.parse(capture.app).files;
    for (const name of ['sp/app/notes/[slug]/page.tsx', 'sp/app/notes/[slug]/note.module.css', 'sp/app/about/compass.svg', 'sp/components/CheerButton.tsx']) {
      assert.equal(typeof files[name], 'string', name);
    }
    const ledger = 'sp/_generated/migrations';
    const memory = Object.fromEntries(Object.entries(files).filter(([name]) => !name.startsWith(`${ledger}/`)));
    for (const entry of fs.readdirSync(path.join(project, ledger), { recursive: true, withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const file = path.join(entry.parentPath, entry.name);
      const name = path.relative(project, file).split(path.sep).join('/');
      memory[name] = fs.readFileSync(file, 'utf8');
    }
    assert.equal(call(exports, 'sp_sources', { project: '/site', files: memory }).app, capture.app, 'an in-memory project captures the same bytes');
  });
});

test('wasm and native resolve build-time namespace members and refuse the same whole values', () => {
  const source = (handler) => `import { defineConfig, mutation } from 'spacepress';
import * as ns from './sp/ns.mjs';
function tagged(s: string) { return s; }
Object.assign(tagged, { prefix: 'p' });
export const probe = mutation({}, () => ${handler});
export default defineConfig({ name: 'ns' });
`;
  const helper = 'export const shout = (value) => value.toUpperCase();\nexport const constants = { SEP: "/" };\n';
  for (const handler of ["[ns.shout('a'), ns.constants.SEP, tagged('x'), tagged.prefix]", 'Object.keys(ns)', '[tagged]']) {
    withTemp('spacepress-wasm-namespace-', (temp) => {
      fs.writeFileSync(path.join(temp, 'spacepress.config.ts'), source(handler));
      fs.mkdirSync(path.join(temp, 'sp'));
      fs.writeFileSync(path.join(temp, 'sp/ns.mjs'), helper);
      let native;
      try { native = JSON.parse(execFileSync(first, ['check', temp, '--json'], { encoding: 'utf8' })); }
      catch (error) { native = JSON.parse(error.stdout); }
      const wasm = call(exports, 'sp_check', { project: temp }).check;
      const shape = (report) => report.diagnostics.map(({ code, message, help, location }) => ({ code, message, help, line: location?.line, column: location?.column }));
      assert.deepEqual(shape(wasm), shape(native), handler);
      assert.equal(native.diagnostics.length === 0, handler.startsWith('[ns.'), handler);
    });
  }
});

test('wasm check compiles 800 functions with 8 chained bare-identifier calls well below the wasm32 memory ceiling', () => {
  const lines = [
    `import { defineConfig, mutation } from 'spacepress';`,
    `function step(x: number): number { return x + 1; }`,
  ];
  for (let i = 0; i < 800; i++) {
    lines.push(`function fn${i}(x0: number): number {`);
    for (let j = 1; j <= 8; j++) {
      lines.push(`  const x${j} = step(x${j - 1});`);
    }
    lines.push(`  return x8; }`);
  }
  lines.push(`export const run = mutation({ access: 'admin' }, async (_ctx, { n }: { n: number }) => { let total = 0;`);
  for (let i = 0; i < 800; i++) {
    lines.push(`  total += fn${i}(n + ${i});`);
  }
  lines.push(`  return { total }; }); export default defineConfig({ name: 'wasm-chained' });`);
  assertChecksUnderCeiling(lines);
});

test('wasm check compiles 300 handlers sharing object helpers and classes well below the wasm32 memory ceiling', () => {
  const lines = [
    `import { defineConfig, mutation } from 'spacepress';`,
    `type Item = { id: number; label: string; count: number | null };`,
    `class Logger { prefix = 'app'; format(s: string) { return this.prefix + ':' + s; } }`,
  ];
  for (let h = 0; h < 10; h++) {
    lines.push(`function helper${h}(x: Item): Item { return { id: x.id + ${h}, label: x.label, count: x.count }; }`);
  }
  for (let i = 0; i < 300; i++) {
    const h0 = i % 10;
    const h1 = (i + 1) % 10;
    lines.push(
      `export const action${i} = mutation({ access: 'admin' }, async (_ctx, { id, label }: { id: number; label: string }) => {`,
      `  const logger = new Logger();`,
      `  const base: Item = { id, label, count: 1 };`,
      `  const a = helper${h0}(base);`,
      `  const b = helper${h1}(a);`,
      `  b.count = 2;`,
      `  const tag = logger.format(b.label);`,
      `  return { id: b.id, tag, count: b.count };`,
      `});`,
    );
  }
  lines.push(`export default defineConfig({ name: 'wasm-realistic' });`);
  assertChecksUnderCeiling(lines);
});
