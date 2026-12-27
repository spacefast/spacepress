import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { apply, undo } from '../lib/import/apply.mjs';
import { plan } from '../lib/import/index.mjs';

const image = `---
import mark from '../assets/mark.svg';
---
<img src={mark.src} alt="Trail" />`;

async function project(t, page, svg) {
  const root = await mkdtemp(join(tmpdir(), 'astro-assets-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, 'src/pages'), { recursive: true });
  await mkdir(join(root, 'src/assets'), { recursive: true });
  await writeFile(join(root, 'package.json'), JSON.stringify({ name: 'trails', dependencies: { astro: '7.5.3' } }));
  await writeFile(join(root, 'src/pages/index.astro'), page);
  if (svg) await writeFile(join(root, 'src/assets/mark.svg'), svg);
  return root;
}

test('Astro copies local SVGs as assets and scopes the component stylesheet without losing editable copy', async (t) => {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="10"><path fill="url(#a)" d="M0 0L1 2"/><defs><linearGradient id="a"><stop stop-color="#fff"/></linearGradient></defs></svg>';
  const page = `${image}
    <h1>Ridge <svg viewBox="0 0 4 4"><path fill="currentColor" d="M0 0L1 2"/></svg></h1>
    <pre>src/pages</pre>
    <style>h1 {color:red} @media (max-width: 720px) { h1 {color:blue} }</style>`;
  const root = await project(t, page, svg);
  const state = plan(root);
  assert.deepEqual(state.blocks, []);
  assert.deepEqual(state.canvas, [{ route: '/', file: 'sp/app/page.md', fields: ['alt', 'heading', 'text'] }]);
  assert.equal(state.copies.get('sp/components/assets/mark.svg'), 'src/assets/mark.svg');
  const [css] = [...state.files.keys()].filter((path) => path.startsWith('sp/components/astro-') && path.endsWith('.css'));
  const scope = css.slice('sp/components/astro-'.length, -4);
  assert.match(state.files.get(css), /@media/);
  assert.equal(state.files.get(css).split(`h1[data-astro-cid-${scope}]`).length, 3);
  await apply(state, root);
  assert.equal(await readFile(join(root, 'sp/components/assets/mark.svg'), 'utf8'), svg);
  await undo(root);
  assert.equal(await readFile(join(root, 'src/pages/index.astro'), 'utf8'), page);
  assert.equal(await readFile(join(root, 'src/assets/mark.svg'), 'utf8'), svg);
});

test('unsupported SVG documents, inline icons and styles stop Astro import', async (t) => {
  for (const svg of [
    '<svg onload="start()"></svg>',
    '<svg><script>start()</script></svg>',
    '<svg><path fill="url(https://example.invalid/icon.svg)"/></svg>',
    '<svg><path style="opacity:1;display:none"/></svg>',
    '<?xml-stylesheet href="file.css"?><svg/>',
    '<svg><path/></svg><svg/>',
  ]) {
    const state = plan(await project(t, image, svg));
    assert.match(state.blocks[0].reason, /plain SVG/);
    assert.deepEqual([...state.copies], []);
  }
  for (const [markup, reason] of [
    ['<svg><foreignObject><p>Text</p></foreignObject></svg>', /only path elements/],
    ['<svg><path fill="url(#other)"/></svg>', /literal attributes/],
    ['<path d="M0 0"/>', /inside an inline icon/],
    ['<pre>two  spaces</pre>', /whitespace-sensitive/],
    ['<style is:global>h1 { color: red }</style>', /plain CSS/],
    ['<style>div { background: url(../map.png) }</style>', /CSS dependencies/],
  ]) {
    const state = plan(await project(t, '<h1>Ridge</h1>' + markup));
    assert.match(state.blocks[0].reason, reason);
  }
});
