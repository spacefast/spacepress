import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { apply, undo } from '../lib/import/apply.mjs';
import { plan } from '../lib/import/index.mjs';

const dynamic = 'export const prerender = false;\n';
const ok = dynamic + 'export function GET() { return new Response("OK"); }';

async function project(t, files) {
  const root = await mkdtemp(join(tmpdir(), 'astro-endpoint-'));
  t.after(() => rm(root, { force: true, recursive: true }));
  await writeFile(join(root, 'package.json'), JSON.stringify({ name: 'guides', dependencies: { astro: '7.5.3' } }));
  for (const [file, text] of Object.entries(files)) {
    await mkdir(dirname(join(root, file)), { recursive: true });
    await writeFile(join(root, file), text);
  }
  return root;
}

test('an Astro endpoint becomes a request handler alongside editable pages and undo restores it', async (t) => {
  const file = 'src/pages/api/[lang]/[slug]/index.js';
  const code = dynamic + `
    export const GET = ({ redirect: go }) => go("/guide/");
    export async function POST({ request, params: route }) {
      return new Response(route.lang + "/" + route.slug + ": " + await request.text(), { status: 202 });
    }`;
  const root = await project(t, { [file]: code, 'src/pages/index.astro': '<p>Guide</p>' });
  const state = plan(root);
  assert.deepEqual(state.blocks, []);
  assert.deepEqual(state.canvas.map(({ route }) => route), ['/']);
  await apply(state, root);
  const output = 'sp/app/api/[lang]/[slug]/route.ts';
  assert.equal(state.origins.get(output), file);
  const source = stripTypeScriptTypes(await readFile(join(root, output), 'utf8'));
  const api = await import('data:text/javascript,' + encodeURIComponent(source));
  const get = await api.GET();
  assert.equal(get.status, 302);
  assert.equal(get.headers.get('location'), '/guide/');
  const post = await api.POST({ params: { lang: 'en', slug: 'ridge' }, body: 'Open' });
  assert.equal(post.status, 202);
  assert.equal(await post.text(), 'en/ridge: Open');
  await undo(root);
  assert.equal(await readFile(join(root, file), 'utf8'), code);
});

test('unsupported Astro endpoints and access policies block the import without running the code', async (t) => {
  const source = 'src/pages/api/[slug].ts';
  for (const [code, reason] of [
    ['export const prerender = true; export const GET = () => new Response("static")', /prerender = false/],
    [ok + 'export const access = "authenticated";', /export only GET and POST/],
    [ok + 'export const ALL = () => new Response("no");', /export only GET and POST/],
    [ok + 'throw Error("do not run")', /top-level code/],
    [dynamic + 'export const GET = ({ locals }) => Response.json(locals.user);', /other Astro context/],
    [dynamic + 'export const GET = ({ request }) => checkUser(request);', /port checkUser/],
    [dynamic + 'export const POST = async ({ request }) => Response.json(await request.formData());', /formData/],
    [dynamic + 'export const GET = ({ request }) => Response.json(request.headers.id);', /request.headers.get/],
    [dynamic + 'export const POST = ({ request }) => Response.json(request.json());', /await request.json/],
    [dynamic + 'export const GET = ({ params }) => Response.json(params.unknown);', /named \[segment\]/],
    [dynamic + 'export const GET = ({ redirect }) => redirect("//example.org");', /fixed local redirect/],
    [dynamic + 'export const GET = ({ params, redirect }) => redirect(params.slug);', /fixed local redirect/],
    [dynamic + 'export const GET = ({ redirect }) => redirect("/", 200);', /fixed local redirect/],
    [dynamic + 'export const GET = () => import("astro");', /imported code/],
  ]) {
    const state = plan(await project(t, { [source]: code }));
    assert.match(state.blocks.map(({ reason }) => reason).join('\n'), reason, code);
  }
  for (const [files, reason] of [
    [{ 'src/middleware.ts': 'throw Error("do not run")' }, /request handlers/],
    [{ 'src/pages/foo.md': '# Guide' }, /already becomes/],
    [{ 'src/pages/api/[name].astro': `---\n${dynamic}---\n<p>{Astro.params.name}</p>` }, /already matches/],
    [{ 'src/pages/[...slug].ts': ok }, /Catch-all/],
  ]) {
    const state = plan(await project(t, { [source]: ok, 'src/pages/foo.ts': ok, ...files }));
    assert.match(state.blocks.map(({ reason }) => reason).join('\n'), reason);
  }
});
