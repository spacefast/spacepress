// A static host's `_headers` and `_redirects` as SpacePress request rules. With SP_BIN, the rules are also compiled,
// and a site built from them is asked over HTTP on WordPress.
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { source } from '../lib/import/ast.mjs';
import { Project } from '../lib/import/project.mjs';
import { staticHost } from '../lib/import/static-host.mjs';

const exec = promisify(execFile);
const HEADERS = 'public/_headers';
const REDIRECTS = 'public/_redirects';

async function folder(t, files) {
  const root = await mkdtemp(join(tmpdir(), 'spacepress-static-host-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const [file, text] of Object.entries(files)) { await mkdir(dirname(join(root, file)), { recursive: true }); await writeFile(join(root, file), text); }
  return root;
}
/** Reads an app's rules. `routes` are the paths of its pages. */
async function read(t, files, routes = [], more = {}) {
  const project = new Project(await folder(t, { 'package.json': '{}', ...files }));
  const plan = { project, routes: routes.map((path) => ({ path, file: `src/routes${path}.tsx` })), moved: new Set(), blocks: [], notes: [], ...more };
  plan.block = (at, reason) => plan.blocks.push(`${at} ${reason}`);
  plan.note = (at, reason) => plan.notes.push(`${at} ${reason}`);
  plan.read = [...staticHost(plan)];
  return plan;
}
const redirects = (t, text, routes, files) => read(t, { ...files, [REDIRECTS]: text }, routes);
const headers = (t, text, routes, more) => read(t, { [HEADERS]: text }, routes, more);

// The shapes a dashboard's own files have: a CSP for every page, assets, old addresses and invitation links.
const APP = {
  [HEADERS]: "/*\n  Content-Security-Policy: frame-ancestors 'none'\n  X-Frame-Options: DENY\n\n# Hashed files.\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/wp-content/uploads/a/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n",
  [REDIRECTS]: '# Old addresses\n/tour https://example.com/discover 301\n/search /search/smart 301\n/search/ /search/smart 301\n/:team/:space/settings/analytics /:team/:space/tags 301\n/old/* /new/:splat\n/redeem/* /redeem/invitation.html 200\n/join/* /join/invitation.html 200\n',
};
const ROUTES = ['/', '/search', '/search/smart', '/[team]/[space]/tags', '/new/[...rest]', '/redeem/[code]', '/join', '/join/[token]'];

test('headers, redirects and invitation pages move, and each file is handled', async (t) => {
  const plan = await read(t, APP, ROUTES);
  assert.deepEqual(plan.blocks, []);
  assert.deepEqual(plan.requests, {
    headers: [
      { source: '/:splat(.*)', headers: [{ key: 'Content-Security-Policy', value: "frame-ancestors 'none'" }, { key: 'X-Frame-Options', value: 'DENY' }] },
      { source: '/assets/:splat(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ],
    redirects: [
      { source: '/tour', destination: 'https://example.com/discover', statusCode: 301 },
      { source: '/search', destination: '/search/smart', statusCode: 301 },
      { source: '/:team/:space/settings/analytics', destination: '/:team/:space/tags', statusCode: 301 },
      { source: '/old/:splat(.*)', destination: '/new/:splat', statusCode: 302 },
    ],
  });
  assert.deepEqual([plan.read, [...plan.moved]], [[HEADERS, REDIRECTS], [HEADERS, REDIRECTS]]);
  const notes = plan.notes.join('\n');
  // Nothing is left out without a word.
  assert.match(notes, /_headers:9 the Cache-Control for \/wp-content\/uploads\/a\/assets\/\* was left out/);
  assert.match(notes, /_redirects:7 not needed any more: \/redeem\/\[code\] answers at the visitor's own address/);
  assert.match(notes, /_redirects:8 not needed any more: \/join\/\[token\] answers .* is now a 404/);
  assert.match(notes, /_redirects:3 this redirect answers before \/search\./);
});

test('an app without these files is left alone, and rules it already has stay', async (t) => {
  const none = await read(t, {}, ['/']);
  assert.deepEqual([none.read, none.requests, none.moved.size], [[], undefined, 0]);
  const own = { source: '/a', destination: '/b', statusCode: 308 };
  const more = await read(t, { [REDIRECTS]: '/c /d 307!\n' }, [], { requests: { redirects: [own] } });
  assert.deepEqual(more.requests.redirects, [own, { source: '/c', destination: '/d', statusCode: 307 }]);
  const empty = await read(t, { [REDIRECTS]: '\uFEFF# nothing\r\n\r\n', [HEADERS]: '' });
  assert.deepEqual([empty.requests, empty.moved.size, empty.blocks], [undefined, 2, []]);
});

test('a 200 rule goes only when the page it shows is the route that answers there', async (t) => {
  const shell = await redirects(t, '/* /index.html 200\n', ['/', '/[team]']);
  assert.deepEqual([shell.blocks, shell.requests], [[], undefined]);
  assert.match(shell.notes.join('\n'), /\/, \/\[team\] answer at the visitor's own address/);
  for (const [rule, routes, expected, files] of [
    ['/join/* /join/invitation.html 200', ['/join'], /no route makes that page/],
    ['/join/* /help/invitation.html 200', ['/join/[token]', '/help/[topic]'], /at an address that \/join\/\[token\] answers/],
    ['/join/* /join/invitation.html 200', ['/join/[token]', '/join/invitation'], /at an address that \/join\/\[token\] answers/],
    ['/join/* /join/invitation.html 200', ['/join/[token]'], /shows the file public\/join\/invitation\.html/, { 'public/join/invitation.html': 'x' }],
    ['/app/* /index.html 200', ['/', '/other/[id]'], /no route answers/],
    ['/join/* /join/invitation.html 200!', ['/join/[token]'], /200!/],
    ['/api/* https://api.example.com/:splat 200', [], /shows another site/],
    ['/join/* /join/:splat 200', ['/join/[token]'], /isn't one fixed page/],
  ]) {
    const plan = await redirects(t, rule, routes, files);
    assert.match(plan.blocks.join('\n'), expected, rule);
    assert.equal(plan.requests, undefined, rule);
  }
});

test('a redirect SpacePress would answer differently is refused at its line, and the file stays', async (t) => {
  for (const [rule, expected, routes] of [
    ['/a /b 404', /status 404/], ['/a /b 418', /status 418/],
    ['/a /b 301 Country=nl', /\(Country\)/], ['/a /b 301 # why', /\(#\)/], ['/a /b soon', /\(soon\)/],
    ['/a id=:id /b/:id 301', /depends on the query/], ['/a', /no address to lead to/],
    ['https://old.example/* https://new.example/:splat 301', /one host name/], ['a /b', /starts with \//],
    ['/a?x=1 /b', /characters in its address/], ['/a%20b /b', /characters in its address/], ['/a(b) /b', /characters in its address/],
    ['/*/a /b', undefined], ['/a*b /b', /isn't at the end/], ['/a/:x* /b', /isn't at the end/], ['/:x/:x /b', /more than once/], ['/*/b/* /c', /more than once/],
    ['/a /b?x=1', /leads to an address with a query/], ['/a /b/:id', /name that its own address doesn't have/],
    ['/a //evil.example/', /something other than a path/], ['/a javascript:alert(1)', /something other than a path/], ['/:h https://:h.example/', /something other than a path/],
    ['/a /old.html', /a file of the old build/], ['/a /b/../c', /characters that the two servers/],
    ['/wp-admin/x /b', /WordPress keeps/], ['/WP-Content/* /b', /WordPress keeps/], ['/wp-*/x /b', /WordPress keeps/],
    ['/a /a/', /leads back to itself/], ['/a /b\n/b /a', /leads back to itself/], ['/Docs /docs', /capital letter/], ['/x/* /x/y', /leads back to itself/],
    // WordPress shows the page /docs at /docs/, which this rule fits and the static host's page didn't.
    ['/docs/* /other', /at \/docs /, ['/docs']],
    ['/join/* /join/invitation.html 200\n/join/old /x 301', /comes after the 200 rule/, ['/join/[token]', '/x']],
  ]) {
    const plan = await redirects(t, `# first\n${rule}\n`, routes);
    if (!expected) { assert.deepEqual(plan.blocks, [], rule); continue; }
    assert.match(plan.blocks.join('\n'), expected, rule);
    assert.match(plan.blocks[0], /^public\/_redirects:[23] /, rule);
    assert.deepEqual([plan.requests, plan.moved.size, plan.read], [undefined, 0, [REDIRECTS]], rule);
  }
});

test('the first of two rules for one address stays, and the other is named', async (t) => {
  const plan = await redirects(t, '/a /b 301\n/a/ /c 302\n');
  assert.deepEqual(plan.requests.redirects, [{ source: '/a', destination: '/b', statusCode: 301 }]);
  assert.match(plan.notes.join('\n'), /_redirects:2 left out: an earlier rule for \/a/);
});

test('a header SpacePress would send differently is refused without its value', async (t) => {
  for (const [text, expected, routes] of [
    ['  X-A: 1', /no address above it/], ['/a\n  ! X-A', /can't take a header away/], ['/a\n  Basic-Auth: me:hunter2', /export const access/],
    ['/a\n  X-A', /isn't a header/], ['/a\n  X-A:', /isn't a header/], ['/a\n  X A: 1', /isn't a header/], ['/a\n  X-A: hunter2é', /isn't a header/],
    ['/a\n  Location: /b', /belongs to the server/], ['/a\n  X-Accel-Redirect: /b', /belongs to the server/], ['/a\n  Netlify-CDN-Cache-Control: hunter2', /belongs to the server/],
    ['/:id\n  X-A: :id*', /fill in differently/], ['/a/*\n  X-A: :splat', /fill in differently/], ['/a\n  X-A: :id', /fill in differently/],
    ['/*\n  X-A: hunter2\n/a/*\n  X-A: 2', /also set for \/\*/], ['/:x/b\n  X-A: 1\n/a/*\n  x-a: 2', /also set for \/:x\/b/],
    ['https://a.example/*\n  X-A: 1', /one host name/], ['/wp-content/*\n  X-A: 1', /WordPress keeps/],
  ]) {
    const plan = await headers(t, `${text}\n`, routes);
    assert.match(plan.blocks.join('\n'), expected, text);
    assert.doesNotMatch(plan.blocks.join('\n'), /hunter2/);
    assert.deepEqual([plan.requests, plan.moved.size], [undefined, 0], text);
  }
});

test('header rules that never meet, or agree, move', async (t) => {
  const plan = await headers(t, '/a/*\n  X-A: 1\n  X-A: 2\n/b/*\n  X-A: 3\n/a/c\n  X-B: :8080\n/:id/d\n  X-C: is-:id\n/b/e\n  X-A: 3\n', ['/a']);
  assert.deepEqual(plan.blocks, []);
  assert.deepEqual(plan.requests.headers.map(({ source: at, headers: set }) => [at, ...set.map(({ key, value }) => `${key}=${value}`)]), [
    ['/a/:splat(.*)', 'X-A=1,2'], ['/b/:splat(.*)', 'X-A=3'], ['/a/c', 'X-B=:8080'], ['/:id/d', 'X-C=is-:id'], ['/b/e', 'X-A=3'],
  ]);
  assert.match(plan.notes.join('\n'), /_headers:11 X-A is also set for \/b\/\*, and is now sent once/);
  assert.match(plan.notes.join('\n'), /_headers:1 the page \/a gets these headers too/);
});

test('a site that adds a slash to its addresses refuses rules written without one', async (t) => {
  const plan = await read(t, APP, ROUTES, { trailingSlash: true });
  assert.deepEqual([plan.requests, plan.moved.size, plan.blocks.length], [undefined, 0, 2]);
});

test('one file that can\'t move leaves the other alone', async (t) => {
  const plan = await read(t, { [HEADERS]: '/a\n  X-A: 1\n', [REDIRECTS]: '/a /b 404\n' });
  assert.deepEqual([Object.keys(plan.requests), [...plan.moved], plan.blocks.length], [['headers'], [HEADERS], 1]);
});

const page = (text, params) => `export default function Page(${params ? `{ params }: { params: { ${params}: string } }` : ''}) { return <p>${text}</p>; }\n`;
for (const trailingSlash of [undefined, false]) test(`a site built from the rules answers as the static host did, with trailingSlash ${trailingSlash}`, { skip: !process.env.SP_BIN && 'Set SP_BIN to the built compiler to run WordPress' }, async (t) => {
  const plan = await read(t, { ...APP, [REDIRECTS]: `${APP[REDIRECTS]}/v:n-x /new/:n 303\n/p+q /new/plus 307\n/ext/* https://example.com/:splat#top 308\n` }, ROUTES, { trailingSlash });
  assert.deepEqual(plan.blocks, []);
  const root = await folder(t, {
    'spacepress.config.ts': `import { defineConfig } from "spacepress";\nexport default defineConfig(${source({ name: 'static-host', wordpressUrls: false, trailingSlash, ...plan.requests })});\n`,
    'sp/app/layout.tsx': 'import type { ReactNode } from "spacepress/app";\nexport default function Layout({ children }: { children: ReactNode }) { return <>{children}</>; }\n',
    'sp/app/page.tsx': page('home'), 'sp/app/join/page.tsx': page('join'), 'sp/app/join/[token]/page.tsx': page('join {params.token}', 'token'), 'sp/app/redeem/[code]/page.tsx': page('redeem {params.code}', 'code'),
  });
  await exec(resolve(process.env.SP_BIN), ['build', root]);
  const asked = {
    '/': [200, 'home'], '/join/a/b': [404], '/search': [301, '/search/smart'], '/search/smart': [404], '/tour': [301, 'https://example.com/discover'], '/tour?a=1': [301, 'https://example.com/discover?a=1'],
    '/ann/site/settings/analytics': [301, '/ann/site/tags'], '/ann/site/more/settings/analytics': [404],
    '/old/a/b?x=1': [302, '/new/a/b?x=1'], '/v12-x': [303, '/new/12'], '/p+q': [307, '/new/plus'], '/ppq': [404], '/ext/a': [308, 'https://example.com/a#top'],
    // The page gets the visitor's own token, and not the name of the old prerendered file.
    ...(trailingSlash === false
      ? { '/join': [200, 'join'], '/join/': [308, '/join'], '/join/tok_123': [200, 'join tok_123'], '/redeem/A-b9': [200, 'redeem A-b9'], '/search/': [308, '/search'], '/old/': [308, '/old'] }
      : { '/join': [301, '/join/'], '/join/': [200, 'join'], '/join/tok_123/': [200, 'join tok_123'], '/redeem/A-b9/': [200, 'redeem A-b9'], '/search/': [301, '/search/smart'], '/old/': [302, '/new/'] }),
  };
  assert.equal(/\/old\/ itself no longer redirects/.test(plan.notes.join('\n')), trailingSlash === false);
  const ask = fileURLToPath(new URL('../../../tests/php/ask.php', import.meta.url));
  const running = exec(process.env.PHP || 'php', ['-d', 'memory_limit=512M', ask, join(root, 'sp/dist/wp-content')], { env: { ...process.env, SP_WP_THEMES: '1' }, maxBuffer: 64 * 1024 * 1024 });
  running.child.stdin.end(JSON.stringify(Object.keys(asked).map((path) => [path, '', 'GET'])));
  const seen = JSON.parse((await running).stdout);
  for (const [path, [status, expected]] of Object.entries(asked)) {
    const got = seen[path];
    assert.equal(got.status, status, path);
    if (status >= 300 && status < 400) assert.equal(got.headers.location, expected, path);
    else if (expected) assert.equal(got.text, expected, path);
    if (status === 200) assert.deepEqual([got.headers['x-frame-options'], got.headers['content-security-policy']], ['DENY', "frame-ancestors 'none'"], path);
  }
});
