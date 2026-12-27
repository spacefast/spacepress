import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { plan } from '../lib/import/index.mjs';

async function astro(t, files) {
  const root = await mkdtemp(join(tmpdir(), 'astro-paths-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFile(join(root, 'package.json'), JSON.stringify({ name: 'trails', dependencies: { astro: '7.5.3' } }));
  for (const [file, body] of Object.entries(files)) {
    await mkdir(dirname(join(root, file)), { recursive: true });
    await writeFile(join(root, file), body);
  }
  return plan(root);
}

test('each literal Astro path becomes a separate editable page with scoped params, props and slots', async (t) => {
  const state = await astro(t, {
    'src/pages/[lang]/[slug]/index.astro': `---
import Frame from '../../../Frame.astro';
export async function getStaticPaths() {
  return [
    { params: { lang: 'en', slug: 'lake' }, props: { name: 'Lake & hill', km: 2 } },
    { params: { slug: 'meer', lang: 'nl' }, props: { name: 'Meer', km: 4 }, cacheKey: 'v1' },
  ] as const;
}
const { slug: link } = Astro.params;
const { name: title } = Astro.props;
---
<Frame label={title}><a href={'/' + Astro.params.lang + '/' + link}>{Astro.props.km + 1}</a></Frame>`,
    'src/Frame.astro': '<main><h1>{Astro.props.label}</h1><p>{Astro.params.lang}</p><slot /></main>',
  });
  assert.deepEqual(state.blocks, []);
  assert.deepEqual(state.canvas, ['en/lake', 'nl/meer'].map((path) => ({
    route: '/' + path, file: `sp/app/${path}/page.md`, fields: ['heading', 'paragraph', 'href', 'label'],
  })));
  assert.match(state.files.get(state.canvas[0].file), /heading="Lake &amp; hill" paragraph="en" href="\/en\/lake" label="3"/);
  assert.match(state.files.get(state.canvas[1].file), /heading="Meer" paragraph="nl" href="\/nl\/meer" label="5"/);
});

test('typed Astro getStaticPaths expands a rest parameter and keeps favicon links on the generated layout', async (t) => {
  const state = await astro(t, {
    'src/pages/docs/[...path].astro': `---
import type { GetStaticPaths } from 'astro';
export const prerender = true;
export const getStaticPaths = (() => [{ params: { path: 'start/here' } }]) satisfies GetStaticPaths;
---
<html lang="en"><head>
  <meta name="generator" content={Astro.generator} />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="icon" href="/favicon.ico" />
  <title>Welcome</title>
</head><body><h1>{Astro.params.path}</h1></body></html>`,
  });
  assert.deepEqual(state.blocks, []);
  assert.deepEqual(state.canvas, [{ route: '/docs/start/here', file: 'sp/app/docs/start/here/(astro)/page.md', fields: ['heading'] }]);
  assert.match(state.files.get(state.canvas[0].file), /heading="start\/here"/);
  assert.match(state.files.get('sp/app/docs/start/here/(astro)/layout.tsx'), /\/favicon.svg.*\/favicon.ico/);
  assert.match(state.notes.map((item) => item.reason).join('\n'), /generator tag/);
});

test('Astro refuses dynamic code, invalid paths and collisions without executing the generator', async (t) => {
  for (const [result, reason] of [
    ['loadPosts()', /literal array/],
    ['[]', /nonempty/],
    ['[{ params: { slug: "first" } }, ...more]', /literal objects/],
    ['[{ params: { slug: "first", lang: "en" } }]', /exactly one/],
    ['[{ params: { slug: "first" }, props: { title: compute() } }]', /literal strings or numbers/],
    ['[{ params: { slug: "first" }, props: { ...data } }]', /literal keys/],
    ['[{ params: { slug: "first" }, props: { nested: {} } }]', /literal strings or numbers/],
    ['[{ params: { slug: "one" } }, { params: { slug: "ONE" } }]', /repeats/],
    ['[{ params: { slug: "a-b" } }, { params: { slug: "a_b" } }]', /same block name/],
    ...['', '.', '..', 'a/b', '%2f', 'WP-admin', '404'].map((name) => [`[{ params: { slug: "${name}" } }]`, /fixed, non-reserved/]),
  ]) {
    const state = await astro(t, { 'src/pages/[slug].astro': `---\nexport const getStaticPaths = () => ${result};\n---\n<h1>Guide</h1>` });
    assert.match(state.blocks.map((block) => block.reason).join('\n'), reason, result);
  }
  const state = await astro(t, {
    'src/pages/[...slug].astro': '---\nexport function getStaticPaths() { return [{params:{slug:"x/../y"}}]; }\n---\n<h1>Guide</h1>',
    'src/pages/guide.astro': '<h1>Guide</h1>',
    'src/pages/[slug].astro': '---\nexport function getStaticPaths() { return [{params:{slug:"guide"}}]; }\n---\n<h1>Other</h1>',
    'src/pages/posts/[slug].astro': '---\nexport function getStaticPaths() { callServer(); return [{params:{slug:"post"}}]; }\n---\n<h1>Guide</h1>',
    'src/fetch.ts': 'throw Error("must not run")',
  });
  const errors = state.blocks.map((block) => block.reason).join('\n');
  assert.match(errors, /fixed, non-reserved/);
  assert.match(errors, /same block name/);
  assert.match(errors, /request handlers/);
  assert.match(errors, /literal array/);
});
