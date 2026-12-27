import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { apply, undo } from '../lib/import/apply.mjs';
import { plan } from '../lib/import/index.mjs';

async function project(t, pages) {
  const root = await mkdtemp(join(tmpdir(), 'astro-markdown-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFile(join(root, 'package.json'), JSON.stringify({ dependencies: { astro: '7.5.3' } }));
  for (const [file, text] of Object.entries(pages)) {
    const path = join(root, 'src/pages', file);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, text);
  }
  return root;
}

test('mixed Astro imports preserve Markdown routes, draft status and original bytes after undo', async (t) => {
  const pages = {
    'index.astro': '<h1>Home</h1>',
    'notes/index.md': '# Notes\n\n[Return home](/)\n',
    'notes/post.md': '---\r\ntitle: "Café: a walk"\r\ndescription: Shore birds\r\ndraft: true\r\n---\r\n\r\n**Field notes**\r\n',
    'photos.md': '---\ndraft: false\n---\n# Photos\n\n![A tern](/images/tern.jpg)\n',
  };
  const root = await project(t, pages);
  const state = plan(root);
  assert.deepEqual(state.blocks, []);
  assert.deepEqual(state.routes.map(({ path }) => path), ['/', '/notes', '/notes/post', '/photos']);
  assert.deepEqual(state.canvas.map(({ route }) => route), ['/']);
  await apply(state, root);
  const read = (file) => readFile(join(root, file), 'utf8');
  assert.equal(await read('sp/app/notes/page.md'), pages['notes/index.md']);
  assert.equal(await read('sp/app/notes/post/(astro)/page.md'), '---\ntitle: "Café: a walk"\ndescription: Shore birds\nstatus: draft\n---\n\n**Field notes**\n');
  assert.equal(await read('sp/app/photos/page.md'), '---\nstatus: published\n---\n# Photos\n\n![A tern](/images/tern.jpg)\n');
  await undo(root);
  for (const [file, source] of Object.entries(pages)) assert.equal(await read('src/pages/' + file), source);
});

test('unsupported Markdown layouts, metadata, assets and conflicting routes stop the import', async (t) => {
  const root = await project(t, {
    'index.astro': '<h1>Home</h1>',
    'index.md': '# Conflicting home',
    'about.md': '---\nlayout: ../layouts/Private.astro\n---\n# About',
    'report.md': '---\ndraft: "true"\n---\n# Report',
    'feed.md': '---\ndraft: true\ndraft: false\n---\n# Feed',
    'image.md': '# Gallery\n\n![A photo](./photo.jpg)',
    'script.md': '# Widget\n\n<script src="/widget.js"></script>',
    '[slug].md': '# A dynamic page',
  });
  const errors = Object.fromEntries(plan(root).blocks.map(({ at, reason }) => [at, reason]));
  assert.match(errors['src/pages/index.md'], /another file already becomes/);
  assert.match(errors['src/pages/about.md'], /layout/);
  assert.match(errors['src/pages/report.md'], /boolean draft/);
  assert.match(errors['src/pages/feed.md'], /duplicate/);
  assert.match(errors['src/pages/image.md'], /public/);
  assert.match(errors['src/pages/script.md'], /inline HTML/);
  assert.match(errors['src/pages/[slug].md'], /fixed, non-reserved/);
});
