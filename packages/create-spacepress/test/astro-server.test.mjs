import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { apply, undo } from '../lib/import/apply.mjs';
import { plan } from '../lib/import/index.mjs';

const demand = (html, declarations = '') => `---\nexport const prerender = false;\n${declarations}\n---\n${html}`;

async function project(t, files) {
  const root = await mkdtemp(join(tmpdir(), 'astro-server-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFile(join(root, 'package.json'), JSON.stringify({ name: 'guides', dependencies: { astro: '7.5.3' } }));
  for (const [file, text] of Object.entries(files)) {
    await mkdir(dirname(join(root, file)), { recursive: true });
    await writeFile(join(root, file), text);
  }
  return root;
}

test('on-demand Astro pages keep the route in code alongside editable static pages', async (t) => {
  const files = {
    'src/pages/index.astro': '<h1>Home</h1>',
    'src/pages/info.astro': demand('<p>Field guide</p>'),
    'src/pages/guides/[lang]/[slug].astro': demand('<Frame name={name}><p>{Astro.params.lang}</p></Frame>',
      "import Frame from '../../../components/Frame.astro'; const { slug: name } = Astro.params;"),
    'src/components/Frame.astro': '<html lang="en"><head><title>Field notes</title></head><body><main><h1>{Astro.props.name}</h1><slot /></main></body></html>',
  };
  const root = await project(t, files);
  const state = plan(root);
  assert.deepEqual(state.blocks, []);
  assert.deepEqual(state.canvas, [{ route: '/', file: 'sp/app/page.md', fields: ['heading'] }]);
  assert.deepEqual(state.routes.map(({ path }) => path).sort(), ['/', '/guides/[lang]/[slug]', '/info']);
  assert.equal(state.origins.get('sp/app/guides/[lang]/[slug]/page.tsx'), 'src/pages/guides/[lang]/[slug].astro');
  assert.equal(state.origins.get('sp/app/info/page.tsx'), 'src/pages/info.astro');
  await apply(state, root);
  await undo(root);
  for (const [file, content] of Object.entries(files)) assert.equal(await readFile(join(root, file), 'utf8'), content);
});

test('unsupported on-demand logic and colliding Astro routes block conversion', async (t) => {
  const root = await project(t, {
    'src/pages/hidden.astro': demand('<p>Private</p>', 'if (!Astro.locals.user) throw Error("Sign in");'),
    'src/pages/hidden/[user].astro': demand('<p>{Astro.request.url}</p>'),
    'src/pages/link/[next].astro': demand('<a href={Astro.params.next}>Continue</a>'),
    'src/pages/math/[n].astro': demand('<p>{Astro.params.n + 1}</p>'),
    'src/pages/archive/[...path].astro': demand('<p>{Astro.params.path}</p>'),
    'src/pages/guide/[id].astro': demand('<p>First</p>'),
    'src/pages/guide/[name].astro': demand('<p>Second</p>'),
    'src/pages/about.astro': demand('<p>About</p>'),
    'src/pages/about.md': '# About',
  });
  const errors = plan(root).blocks.map(({ at, reason }) => `${at} ${reason}`).join('\n');
  assert.match(errors, /hidden\.astro .*frontmatter/);
  assert.match(errors, /hidden\/\[user\]\.astro .*port this request expression/);
  assert.match(errors, /request-dependent href/);
  assert.match(errors, /outside calculations/);
  assert.match(errors, /Catch-all/);
  assert.match(errors, /already matches \/guide/);
  assert.match(errors, /already becomes sp\/app\/about\/page.md/);
});
