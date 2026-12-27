// Imports the fixture apps, serves the results on WordPress-on-SQLite and reads them in Chromium.
// Needs a built compiler (SP_BIN, default target/debug/spacepress), PHP 8.5+ with pdo_sqlite, npm,
// and `npm ci` plus Chromium's headless shell in tests/differential/client.
//
//   node --test packages/create-spacepress/test/import/import.browser.mjs
import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:https';
import { createRequire } from 'node:module';
import { connect } from 'node:net';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createInterface } from 'node:readline';
import { after, before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { inflateSync } from 'node:zlib';
import { answers } from './garden.ask.mjs';
import { chromiumPath } from '../../../../tests/differential/client/chromium.mjs';

const exec = promisify(execFile);
const here = fileURLToPath(new URL('.', import.meta.url));
const repo = resolve(here, '../../../..');
const bin = process.env.SP_BIN ?? join(repo, 'target/debug/spacepress');
const clientTools = process.env.SP_BROWSER_TOOLS ?? join(repo, 'tests/differential/client');
const { chromium } = createRequire(join(clientTools, 'package.json'))('playwright-core');
const env = { ...process.env, SP_BIN: bin };
let browser;
const work = await mkdtemp(join(tmpdir(), 'spacepress-import-browser-'));
const servers = [];

before(async () => {
  browser = await chromium.launch({ executablePath: chromiumPath() });
});
after(async () => {
  await browser?.close();
  for (const server of servers) server.kill('SIGTERM');
  await rm(work, { recursive: true, force: true });
});

/** `more` is for the environment of the build and the site. */
/** Sends bytes as they are, for requests fetch() refuses to make. */
const raw = (url, text) => new Promise((done, fail) => { let answer = ''; const { hostname, port } = new URL(url); const socket = connect(Number(port), hostname, () => socket.write(text)); socket.setEncoding('utf8').on('data', (part) => { answer += part; }).on('end', () => done(answer)).on('error', fail); });

async function imported(name, more = {}) {
  const project = join(work, name);
  await cp(join(here, name), project, { recursive: true });
  await exec('npm', ['install', '--no-audit', '--no-fund', '--ignore-scripts', '--no-package-lock', '--legacy-peer-deps', '--prefer-offline'], { cwd: project });
  await exec(process.execPath, [join(here, '../../bin/create-spacepress.mjs'), '--import', project, '--allow-dirty', '--no-install'], { env });
  if (existsSync(join(project, 'data/content.mjs'))) await exec(process.execPath, ['data/content.mjs'], { cwd: project, env });
  if (more.CMS_URL) await exec(process.execPath, ['data/build.mjs'], { cwd: project, env: { ...env, ...more, CMS_URL: more.CMS_BUILD } });
  await exec(bin, ['build', project, '--quiet'], { env, maxBuffer: 16 * 1024 * 1024 });
  const server = spawn('php', ['-d', 'memory_limit=512M', join(repo, 'tests/php/serve_built.php'), join(project, 'sp/dist/wp-content')], { env: { ...env, ...more, SP_WP_THEMES: '1' }, stdio: ['ignore', 'pipe', 'inherit'] });
  servers.push(server);
  const { url } = JSON.parse(await new Promise((done, fail) => { createInterface({ input: server.stdout }).once('line', done); server.once('exit', (code) => fail(new Error(`serve_built.php exited ${code}`))); }));
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  return { project, url, page, errors, open: (path) => page.goto(url + path, { waitUntil: 'networkidle' }) };
}

// The apps install, import and build at the same time.
describe('create-spacepress --import', { concurrency: true }, () => {
test('a static Astro layout becomes editable Pages with each document head and public image intact', async () => {
  const { project, url, page, errors, open } = await imported('astro');
  await open('/');
  assert.equal(await page.title(), 'Hills & valleys');
  assert.deepEqual(await page.getByRole('heading', { level: 1 }).allTextContents(), ['Hills & valleys']);
  assert.equal(await page.getAttribute('meta[name=description]', 'content'), 'Café &amp; brood — € 8,50');
  assert.equal(await page.getAttribute('html', 'lang'), 'en');
  assert.equal(await page.$eval('main', (main) => getComputedStyle(main).maxWidth), '720px');
  assert.equal(await page.$eval('img[alt="The ridge"]', (img) => img.naturalWidth), 72);
  assert.equal(await page.textContent('main p'), 'Open');
  assert.equal(await page.textContent('footer'), '2027');
  await page.getByText('Take the ridge →').click();
  await page.waitForURL(url + '/notes/ridge/?x=1&y=2#top');
  assert.equal(await page.title(), 'South &amp; ridge');
  assert.deepEqual(await page.getByRole('heading', { level: 1 }).allTextContents(), ['South &amp; ridge']);
  assert.equal(await page.getAttribute('meta[name=description]', 'content'), 'From the old bridge.');
  assert.equal(await page.textContent('main p'), 'Keep left at the fork & look for the red marker.');
  await open('/notes/');
  assert.equal(await page.title(), 'Walking guide');
  assert.equal(await page.getAttribute('meta[name=description]', 'content'), 'Hiking is fun');
  assert.deepEqual(await page.getByRole('heading', { level: 1 }).allTextContents(), ['Trail map']);
  assert.equal(await page.$eval('img[alt="The ridgeline"]', (img) => img.naturalWidth), 72);
  await page.getByRole('link', { name: 'All walks' }).click();
  await page.waitForURL(url + '/');
  assert.deepEqual(await page.getByRole('heading', { level: 1 }).allTextContents(), ['Hills & valleys']);
  await open('/guide/');
  assert.deepEqual(await page.getByRole('heading', { level: 1 }).allTextContents(), ['Route guide']);
  assert.equal((await fetch(url + '/notes/missing/')).status, 404);
  const route = await fetch(url + '/api/ridge/?name=Rose+%26+Ivy', { headers: { 'X-Source': 'map' } });
  assert.equal(route.status, 200);
  assert.deepEqual(await route.json(), { slug: 'ridge', name: 'Rose & Ivy', source: 'map' });
  const created = await fetch(url + '/api/valley/', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ km: 7 }) });
  assert.equal(created.status, 201);
  assert.equal(created.headers.get('x-route'), 'trails');
  assert.deepEqual(await created.json(), { slug: 'valley', value: { km: 7 } });
  const moved = await fetch(url + '/api/old/', { redirect: 'manual' });
  assert.equal(moved.status, 307);
  assert.equal(new URL(moved.headers.get('location'), url).pathname, '/guide/');
  assert.deepEqual(errors, []);
  const { stdout } = await exec(bin, ['check', project, '--json'], { env });
  assert.deepEqual(JSON.parse(stdout).routePlan.filter((route) => route.type === 'page').map(({ pattern, editing }) => [pattern, editing]).sort(), [['/', 'page'], ['/guide', 'page'], ['/notes', 'page'], ['/notes/ridge', 'page']]);
});

test('Next.js request data arrives in the first HTML and in native dynamic GET and POST routes', async () => {
  const { url } = await imported('next-server');
  const headers = { 'x-language': 'fr', cookie: 'shelf=west' };
  // No browser or hydration. The same URL must answer each visitor independently.
  for (const [sent, name] of [[headers, 'fr/west'], [{}, 'en/guest'], [{ 'x-language': 'es', cookie: 'shelf=east' }, 'es/east']]) {
    const page = await fetch(url + '/notes/pine?view=short', { headers: sent });
    assert.equal(page.status, 200);
    assert.match(page.headers.get('cache-control'), /private|no-store/);
    const html = await page.text();
    assert.equal(html.match(/<main>.*?<\/main>/s)?.[0], `<main><h1>pine</h1><p>short</p><strong>${name}</strong></main>`);
  }
  const read = await fetch(url + '/api/notes/pine?view=short', { headers });
  assert.equal(read.status, 200);
  assert.equal(read.headers.get('x-note'), 'pine');
  assert.deepEqual(await read.json(), { id: 'pine', path: '/api/notes/pine', view: 'short', shelf: 'west', translated: true });
  const guest = await fetch(url + '/api/notes/blue%20sky');
  assert.equal(guest.status, 200);
  assert.deepEqual(await guest.json(), { id: 'blue sky', path: '/api/notes/blue%20sky', view: null, shelf: 'guest', translated: false });
  const created = await fetch(url + '/api/notes/oak', { method: 'POST', headers: { ...headers, 'content-type': 'application/json' }, body: JSON.stringify({ title: 'Leaf' }) });
  assert.equal(created.status, 201);
  assert.equal(created.headers.get('x-note'), 'oak');
  assert.deepEqual(await created.json(), { id: 'oak', title: 'Leaf', language: 'fr' });
});

test('an imported Next.js app serves its pages, islands, metadata and API routes', async () => {
  const { project, url, page, errors, open } = await imported('next');
  await open('/');
  assert.equal(await page.title(), 'Field notes');
  assert.equal(await page.textContent('h1'), 'Latest');
  assert.deepEqual(await page.$$eval('main li a', (links) => links.map((link) => new URL(link.href).pathname.replace(/\/$/, ''))), ['/blog/first', '/blog/second']);
  assert.equal(await page.$eval('meta[name="theme-color"]', (tag) => tag.content), '#112233');
  assert.match(await page.$eval('meta[property="og:image"]', (tag) => tag.content), /\/og\.png$/);
  // Each element keeps its own classes, as in Next.js.
  assert.equal(await page.getAttribute('html', 'class'), 'font-inter-variable');
  assert.match(await page.getAttribute('body', 'class'), /antialiased bg-white/);
  assert.match(await page.$eval('body', (body) => getComputedStyle(body).getPropertyValue('--font-inter')), /Inter/);
  assert.equal(await page.$eval('h1', (node) => getComputedStyle(node).fontSize), '30px', 'Tailwind classes apply');
  assert.equal(await page.textContent('nav a.font-bold'), 'Home');
  assert.equal(await page.textContent('em'), 'from the server');
  await page.click('#like');
  assert.equal(await page.textContent('#like'), 'Likes 4');
  assert.equal(await page.getAttribute('#search-link', 'href'), '/search-notes?q=birch+%26+beech#q');
  await page.click('#search-link');
  assert.equal(await page.textContent('#q'), 'You searched for birch & beech');
  assert.equal(new URL(page.url()).hash, '#q');

  // Without JavaScript the server's own markup is all there.
  const html = await (await fetch(`${url}/`)).text();
  assert.match(html, /First light/);
  await open('/blog/first');
  assert.equal(await page.title(), 'First light | Field notes');
  assert.equal(await page.innerHTML('.prose'), '<p>Hello <strong>sky</strong></p>');
  // The navigation island has a different server shape on a post. The same
  // keyboard link should still be focused after WordPress replaces that island.
  await page.evaluate(() => {
    const plugin = document.createElement('meta');
    plugin.setAttribute('property', 'og:title');
    plugin.content = 'Plugin title';
    document.head.append(plugin);
    window.pluginTag = plugin;
  });
  const head = () => page.evaluate(() => ({
    canonical: document.querySelector('link[rel="canonical"]')?.href,
    images: Array.from(document.querySelectorAll('meta[property="og:image"]'), (tag) => new URL(tag.content).pathname),
    titles: Array.from(document.querySelectorAll('meta[property="og:title"]'), (tag) => tag.content).sort(),
    plugin: window.pluginTag?.isConnected,
  }));
  const post = await head();
  assert.match(post.canonical, /\/blog\/first\/?$/);
  assert.deepEqual(post.images, ['/cover.png', '/detail.png']);
  await page.focus('nav a[href="/"]');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.querySelector('main h1')?.textContent === 'Latest');
  await page.waitForFunction(() => document.querySelector('nav a.font-bold')?.textContent === 'Home');
  assert.equal(await page.evaluate(() => document.activeElement?.textContent), 'Home');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement?.textContent), 'About');
  assert.deepEqual(await head(), { canonical: undefined, images: ['/og.png'], titles: ['Field notes', 'Plugin title'], plugin: true });
  await page.goBack();
  await page.waitForFunction(() => document.querySelector('main h1')?.textContent === 'First light');
  assert.deepEqual(await head(), post);
  // Next.js serves the fallback head, then hydrates with the matched page's completed metadata.
  const missing = await open('/blog/nope');
  assert.equal(missing.status(), 404);
  assert.match(await missing.text(), /<title>Field notes<\/title>/);
  assert.match(await page.getAttribute('meta[name=robots]', 'content'), /noindex/);
  assert.match(await page.textContent('#missing'), /No page here/);
  assert.equal(await page.title(), 'Unknown post | Field notes');
  assert.equal(await page.getAttribute('meta[name=description]', 'content'), 'No post at this address');
  for (const path of ['/blog/early', '/not-a-route']) {
    assert.equal((await open(path)).status(), 404);
    assert.equal(await page.title(), 'Field notes');
  }
  const about = await (await fetch(`${url}/about`)).text();
  const year = about.match(/id="published"[^>]*>(\d{4})</)?.[1];
  assert.ok(year);
  // Change only the browser's year. WordPress reads native performance entries.
  await page.addInitScript(() => { Date.prototype.getFullYear = () => 2001; });
  await open('/about?q=owl?nest');
  await page.waitForFunction(() => document.querySelector('#about')?.textContent === 'Ready in the browser');
  assert.equal(await page.textContent('#published'), year);
  assert.equal(await page.textContent('#later'), '2001');
  assert.equal(await page.textContent('#local'), '2001');
  assert.equal(await page.textContent('nav a.font-bold'), 'About');
  assert.equal(await page.getAttribute('#again', 'href'), '/search-notes?q=owl%3Fnest#q');
  await page.click('#again');
  assert.equal(await page.textContent('#q'), 'You searched for owl?nest');
  assert.equal(new URL(page.url()).hash, '#q');
  await open('/search-notes?q=owls');
  assert.equal(await page.textContent('#q'), 'You searched for owls');
  await open('/search-notes');
  assert.equal(await page.textContent('#q'), 'You searched for nothing');
  await open('/cart');
  assert.equal(new URL(page.url()).pathname.replace(/\/$/, ''), '/about');
  assert.deepEqual(await (await fetch(`${url}/api/hello/7?name=Ada`)).json(), { id: '7', name: 'Ada' });
  const created = await fetch(`${url}/api/hello/7`, { method: 'POST', body: JSON.stringify({ a: 1 }), headers: { 'content-type': 'application/json' } });
  assert.equal(created.status, 201);
  assert.deepEqual(await created.json(), { got: { a: 1 } });
  assert.deepEqual(errors, []);
  const manifest = JSON.parse(await readFile(join(project, 'package.json'), 'utf8'));
  assert.ok(!manifest.dependencies.next && manifest.devDependencies.spacepress);
  assert.equal(manifest.scripts.dev, 'spacepress dev');
});

test('an app that reads content files and makes values when it loads answers as Next.js does', async () => {
  const { project, url, page, errors, open } = await imported('content', { GARDEN_ORIGIN: 'https://live.garden.example' });
  await open('/');
  assert.deepEqual(await page.$$eval('#entries li', (items) => items.map((item) => item.textContent)), ['Seed swap', 'First frost']);
  assert.equal(await page.textContent('#gardeners'), 'Ada 4, Grace 7');
  assert.equal(await page.textContent('#beds'), 'north: bean pea; south: pea artichoke');
  assert.equal(await page.textContent('#labels'), 'Bean at 3 a packet, Pea at 2 a packet, Artichoke at 9 a packet');
  assert.equal(await page.textContent('#sorted'), 'Artichoke Bean Pea');
  // The site's own variable, and not the one the build ran with.
  assert.equal(await page.textContent('#origin'), 'https://live.garden.example https://live.garden.example/feed.json');
  assert.equal(await page.textContent('#visits'), '42');
  await open('/entries/first-frost');
  assert.equal(await page.title(), 'First frost');
  assert.equal(await page.textContent('#tags'), 'Cold, Soil');
  assert.equal(await page.textContent('#body'), 'The beans are done. Cover the beds \u{1F331} before Friday.');
  assert.equal(await page.textContent('#plain'), 'The beans are done Cover the beds  before Friday');
  assert.equal((await open('/entries/nope')).status(), 404);
  assert.equal(await page.title(), 'No such entry');
  for (const path of ['/entries/constructor', '/label/rose', '/label/constructor']) assert.equal((await fetch(url + path)).status, 404, path);
  assert.deepEqual(await (await fetch(`${url}/feed.json`)).json(), [{ title: 'Seed swap', url: 'https://live.garden.example/entries/seed-swap' }, { title: 'First frost', url: 'https://live.garden.example/entries/first-frost' }]);
  const label = await fetch(`${url}/label/pea`);
  assert.equal(label.status, 200);
  assert.equal(label.headers.get('content-type'), 'image/x-label');
  assert.match(label.headers.get('cache-control'), /max-age=86400/);
  assert.equal(inflateSync(Buffer.from(await label.arrayBuffer())).toString(), 'Pea label');
  assert.deepEqual(errors, []);
  // The content folder stays out of what is deployed, and its parser out of the server code.
  const built = await readdir(join(project, 'sp/dist/wp-content'), { recursive: true });
  assert.ok(!built.some((file) => /first-frost\.md$|gardeners\.yml$/.test(file)));
});

test('an imported TanStack Start app serves its layouts, loaders, islands and server routes', async () => {
  const { url, page, errors, open } = await imported('start');
  await open('/');
  assert.equal(await page.title(), 'Start notes');
  assert.equal(await page.$eval('meta[name="description"]', (tag) => tag.content), 'Notes');
  assert.equal(await page.textContent('nav a.font-bold'), 'Home');
  assert.equal(await page.textContent('nav a.underline'), 'Posts', 'a class the link always has stays when it is not active');
  await page.click('#count');
  assert.equal(await page.textContent('#count'), 'Count 3');
  await open('/posts');
  assert.deepEqual(await page.$$eval('#posts li', (items) => items.map((item) => item.textContent)), ['First light', 'Second dusk', 'Missing post']);
  assert.equal(await page.textContent('#pick'), 'Pick a post.');
  await open('/posts/2');
  assert.equal(await page.title(), 'Second dusk');
  assert.equal(await page.textContent('#posts h4'), 'Second dusk', 'the parent route still wraps its child');
  assert.equal(await page.textContent('nav a.font-bold'), 'Posts');
  await open('/posts/2/deep');
  assert.equal(await page.textContent('#deep h4'), 'Second dusk #2');
  assert.equal(await page.$('#posts'), null, 'posts_ leaves the parent layout');
  await page.click('#open');
  assert.equal(await page.textContent('#open'), 'Opened');
  await open('/route-a');
  assert.equal(await page.textContent('#shell'), 'Route A');
  assert.equal((await fetch(`${url}/posts/missing`)).status, 404);
  await open('/posts/missing');
  assert.match(await page.textContent('#missing'), /Nothing here/);
  await open('/old');
  assert.equal(new URL(page.url()).pathname.replace(/\/$/, ''), '/posts');
  assert.deepEqual(await (await fetch(`${url}/api/users/7?name=Ada`)).json(), { id: '7', name: 'Ada' });
  assert.deepEqual(errors, []);
});

test('getStaticProps with revalidate and fallback keeps its Next.js meaning on WordPress', async () => {
  // A CMS on this machine, with its own certificate. SpacePress's fetch() only reaches HTTPS addresses.
  const cert = join(work, 'cms.crt');
  const key = join(work, 'cms.key');
  await exec('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '1', '-subj', '/CN=localhost', '-addext', 'subjectAltName=DNS:localhost,DNS:cms.test', '-keyout', key, '-out', cert]);
  const answers = { '/home': { title: 'Built' }, '/posts/first': { title: 'First' }, '/docs': { title: 'Docs' } };
  const seen = [];
  const cms = createServer({ cert: await readFile(cert), key: await readFile(key) }, (req, res) => {
    seen.push(`${req.url} ${req.headers.authorization}`);
    const answer = answers[req.url] ?? { missing: true };
    res.writeHead(answer.status ?? 200, { 'content-type': 'application/json' }).end(JSON.stringify(answer));
  });
  await new Promise((done) => cms.listen(0, '127.0.0.1', done));
  after(() => cms.close());
  const { port } = cms.address();
  const mu = join(work, 'cms.php');
  await writeFile(mu, `<?php
add_filter( 'sp_fetch_resolve', static fn ( $answer, $host ) => 'cms.test' === $host ? array( '127.0.0.1' ) : $answer, 10, 2 );
add_filter( 'sp_fetch_allow_address', static fn ( $open, $address, $host ) => $open || 'cms.test' === $host, 10, 3 );
add_filter( 'http_request_args', static fn ( $args, $url ) => str_contains( $url, '//cms.test' ) ? array( 'sslcertificates' => ${JSON.stringify(cert)} ) + $args : $args, 10, 2 );
`);
  const { url, page, errors, open } = await imported('static', { CMS_KEY: 'a-secret', CMS_URL: `https://cms.test:${port}`, CMS_BUILD: `https://localhost:${port}`, NODE_EXTRA_CA_CERTS: cert, SP_SERVE_MU: mu });
  const html = async (path) => (await fetch(url + path)).text();
  /** The title in a page's props, whether or not its HTML has it already. */
  const title = async (path) => /"title":"(.*?)"/.exec((await html(path)).replaceAll('\\', ''))?.[1];
  /** Runs WP-Cron, as a host does, until the page shows this title. */
  const until = async (path, wanted) => {
    for (const end = Date.now() + 30_000; Date.now() < end;) { if (await title(path) === wanted) return; await fetch(`${url}/wp-cron.php`); }
    assert.fail(`${path} never showed ${wanted}, but ${await title(path)}`);
  };
  answers['/home'] = { title: 'Changed' };
  const first = await html('/');
  assert.match(first, /<h1>Built<\/h1>/, 'the build\'s answer is in the HTML, however old it is');
  await until('/', 'Changed');
  await open('/');
  assert.equal(await page.textContent('h1'), 'Changed');
  // The CMS fails: the last answer stays through a refresh.
  answers['/home'] = { status: 500 };
  const asked = () => seen.filter((line) => line.startsWith('/home')).length;
  const before = asked();
  for (const end = Date.now() + 30_000; asked() === before && Date.now() < end;) { assert.equal(await title('/'), 'Changed'); await fetch(`${url}/wp-cron.php`); }
  assert.ok(asked() > before, 'a refresh met the failing CMS');
  assert.equal(await title('/'), 'Changed');
  // Data the build has seen is in the HTML again.
  answers['/home'] = { title: 'Built' };
  await until('/', 'Built');
  assert.match(await html('/'), /<h1>Built<\/h1>/);
  // Addresses getStaticPaths didn't list.
  assert.match(await html('/posts/first'), /<h1>First<\/h1>/);
  assert.equal((await fetch(`${url}/posts/later`)).status, 404);
  // The site remembers for `revalidate` seconds that it wasn't there.
  answers['/posts/later'] = { title: 'Later' };
  await until('/posts/later', 'Later');
  await open('/posts/later');
  assert.equal(await page.textContent('h1'), 'Later');
  // An optional catch-all with nothing in it, and names every JavaScript object has.
  assert.match(await html('/docs'), /<h1>Docs home<\/h1>/);
  answers['/docs'] = { title: 'New docs' };
  await until('/docs', 'New docs home');
  assert.match(await html('/docs/a/b'), /docs a\/b/i);
  for (const path of ['/docs/c', '/docs/constructor', '/docs/__proto__']) assert.equal((await fetch(url + path)).status, 404, path);
  assert.ok(seen.every((line) => line.endsWith('Bearer a-secret')));
  for (const path of ['/', '/posts/later']) assert.doesNotMatch(await html(path), /a-secret|CMS_KEY/);
  assert.deepEqual(errors, []);
});

// garden.next.json holds Next.js's answers for the same app. `different` lists what the import answers otherwise, on purpose.
test('an imported app answers its rules, proxy and own files as Next.js does', async () => {
  const { project, url, page, errors, open } = await imported('garden');
  const host = new URL(url).host;
  const moved = (location) => ({ status: 307, type: '', location, frame: 'DENY', body: location });
  const different = {
    // Next.js compares this address with the proxy's text as it stands, then finds no page. SpacePress decodes it first, so the check runs.
    '/%6Dembers': () => moved('/open?next=%2Fmembers'),
    // Next.js fails on text that isn't UTF-8. Here no address with rules is read that has no clear meaning.
    '/beds/%FF': () => ({ status: 400, type: 'text/plain', body: 'Bad Request' }),
    // A redirect() in a page: Next.js sends the layout's HTML with it, and here nothing is sent.
    '/plots/old': (answer) => ({ status: 307, type: ours['/plots/old'].type, location: answer.location, frame: 'DENY', cookies: answer.cookies, links: [] }),
    // The proxy throws. Next.js's error page lacks the config's headers.
    '/seen {"cookie":"seed=broken"}': (answer) => ({ ...answer, frame: 'DENY' }),
    // Not in generateStaticParams, and its props hold the parameter: the browser draws the component.
    '/beds/x%3Ay': ({ text: _, ...answer }) => answer,
  };
  const next = JSON.parse(await readFile(join(here, 'garden.next.json'), 'utf8'));
  const ours = await answers(host);
  const wrong = {};
  for (const [name, wanted] of Object.entries(next)) {
    const want = different[name]?.(wanted) ?? wanted;
    for (const key of new Set([...Object.keys(want), ...Object.keys(ours[name])])) if (JSON.stringify(want[key]) !== JSON.stringify(ours[name][key])) (wrong[name] ??= {})[key] = { next: want[key], ours: ours[name][key] };
  }
  assert.deepEqual(wrong, {});

  // What the build drew for an address goes out only with that address's own answer.
  const raw = async (path, headers = {}) => { const answer = await fetch(url + path, { headers, redirect: 'manual' }); return `${answer.status} ${await answer.text()}`; };
  assert.match(await raw('/beds/north'), /secret-north/);
  assert.match(await raw('/beds/members-bed', { cookie: 'pass=yes' }), /secret-members-bed/);
  const drawn = (await readdir(join(project, 'sp/dist'), { recursive: true })).filter((file) => /(^|\/)drawn\/[^/]+$/.test(file)).map((file) => `/${file.slice(file.indexOf('wp-content/'))}`);
  // `/beds/closed-bed.md` is a bed of that name, as in Next.js.
  const kept = ['/beds/closed-bed', '/beds/members-bed'].flatMap((path) => [path, `${path}/`, `${path}.md`, `${path}?a=1`, `${path}/feed`, `${path}/embed`, path.toUpperCase()]);
  const lists = ['/wp-json/', '/wp-json/wp/v2/pages', '/wp-json/wp/v2/search?search=bed', '/?rest_route=/wp/v2/pages', '/sitemap.xml', '/llms.txt'];
  for (const headers of [{}, { accept: 'text/markdown' }, { 'x-sp-navigate': '1' }]) for (const path of [...kept, ...lists, ...drawn]) {
    // This proxy lets a request for Markdown past its check, here and in Next.js (the table has it).
    if (headers.accept && path.includes('members-bed')) continue;
    assert.doesNotMatch(await raw(path, headers), /secret-(closed|members)-bed(?!\.md)/, `${path} ${JSON.stringify(headers)}`);
  }

  await open('/beds/north');
  await page.click('button');
  assert.match(await page.textContent('main p'), /bed north at \/beds\/north secret-north open/);
  assert.deepEqual(errors, []);
});

test('files and pages behind a proxy open only for whom it lets in, and content never depends on the build machine', async () => {
  const { project, url } = await imported('closed');
  const ask = async (path, headers = {}, method = 'GET') => { const answer = await fetch(url + path, { headers, method, redirect: 'manual' }); return { status: answer.status, headers: answer.headers, body: await answer.text() }; };
  const files = { '/members/My%20plan.pdf': ['application/pdf', 'garden-secret on paper'], '/bearbeitung-%C3%BC/plan.csv': ['text/csv; charset=utf-8', 'garden-secret auf Papier'] };
  const pass = { cookie: 'pass=1' };
  for (const [path, [type, text]] of Object.entries(files)) {
    const open = await ask(path, pass);
    assert.deepEqual([open.status, open.headers.get('content-type'), open.body], [200, type, text], path);
    assert.match(open.headers.get('cache-control'), /private/);
    const part = await ask(path, { ...pass, range: 'bytes=0-5' });
    assert.deepEqual([part.status, part.body, part.headers.get('content-range')], [206, 'garden', `bytes 0-5/${text.length}`]);
    assert.equal((await ask(path, { ...pass, 'if-none-match': open.headers.get('etag') })).status, 304);
    const head = await ask(path, pass, 'HEAD');
    assert.deepEqual([head.status, head.body, head.headers.get('content-length')], [200, '', String(text.length)]);
    assert.deepEqual([(await ask(path)).status, (await ask(path)).body], [401, 'members only'], path);
    assert.equal((await ask(path, { cookie: 'pass=1; seed=broken' })).status, 500, path);
    for (const more of ['?a=1', '?rest_route=/', '?rest_route[]=1', '/', '.md']) assert.doesNotMatch((await ask(path + more)).body, /garden-secret/, path + more);
  }
  // What a visitor sends never answers for the proxy: Next.js takes these names from the request first.
  const spoofs = [{ 'x-middleware-next': '1' }, { 'x-middleware-rewrite': '/' }, { 'x-middleware-rewrite': `${url}/copies` }, { 'x-middleware-override-headers': 'cookie', 'x-middleware-request-cookie': 'pass=1' }, { 'x-middleware-set-cookie': 'pass=1; Path=/' }, { 'x-middleware-skip': '1' }, { 'x-matched-path': '/' }, { 'x-original-url': '/' }, { 'x-sp-navigate': '1' }, { 'set-cookie': 'pass=1' }, { location: '/' }, {}];
  for (const headers of spoofs) for (const path of ['/copies', '/copies/plan.pdf']) {
    const answer = await ask(path, headers);
    assert.deepEqual([answer.status, answer.body, answer.headers.get('x-path')], [403, 'no copies', path], `${path} ${JSON.stringify(headers)}`);
  }
  for (const headers of spoofs) assert.doesNotMatch((await ask('/', headers)).body, /garden-secret/);
  // The address a proxy reads is the one that is shown, whatever the visitor calls the host.
  for (const host of ['x?', 'x#', 'x/', 'x\\y', 'garden.test:80?', 'garden.test']) for (const path of ['/copies', '/copies/plan.pdf', '/members', '/members/My%20plan.pdf']) {
    const answer = await raw(url, `GET ${path} HTTP/1.1\r\nHost: ${host}\r\nConnection: close\r\n\r\n`);
    assert.match(answer, host === 'garden.test' ? /^HTTP\/1\.1 40[13] / : /^HTTP\/1\.1 400 /, `${host} ${path}`);
    assert.doesNotMatch(answer, /garden-secret/);
  }
  assert.match((await ask('/copies', pass)).body, /garden-secret page/);
  assert.equal((await ask('/copies/plan.pdf', pass)).body, 'garden-secret copies');
  // A file has one address. The matcher is about that one, and a folder's isn't its index.html's.
  assert.deepEqual([(await ask('/docs/index.html')).status, (await ask('/docs/index.html', pass)).body], [401, '<p>garden-secret docs</p>']);
  for (const path of ['/docs/', '/docs', '/docs/index.html/', '/docs//index.html', '/docs/%69ndex.html', '/index.php/docs/index.html', '/wp-content/uploads/c/docs/index.html', '/wp-content/uploads/sp/c/docs/index.html']) assert.doesNotMatch((await ask(path)).body, /garden-secret/, path);
  // Every file of the build, at the address a web server gives it.
  const built = (await readdir(join(project, 'sp/dist/wp-content'), { recursive: true, withFileTypes: true })).filter((entry) => entry.isFile() && /spacepress-app-/.test(entry.parentPath)).map((entry) => join(entry.parentPath, entry.name));
  const holds = [];
  for (const file of built) {
    if (!(await readFile(file)).includes('garden-secret')) continue;
    holds.push(file);
    const address = `/wp-content${file.slice(join(project, 'sp/dist/wp-content').length)}`;
    for (const headers of [{}, pass]) assert.doesNotMatch((await ask(address, headers)).body, /garden-secret/, address);
  }
  assert.equal(holds.filter((file) => /\/sp\/app\/files\/[0-9a-f]+\.php$/.test(file)).length, 4);
  assert.deepEqual(holds.filter((file) => !file.endsWith('.php')), []);
  for (const [path, text] of [['/robots.txt', /Disallow: \/members/], ['/.well-known/security.txt', /garden@example/], ['/logo.svg', /<svg/]]) assert.match((await ask(path)).body, text);
  assert.equal((await ask('/members')).status, 401);
  assert.match((await ask('/members', pass)).body, /beds kept/);
  const out = await ask('/logout', { cookie: 'session=x' });
  assert.deepEqual([out.status, out.headers.get('location'), out.headers.getSetCookie()], [307, '/', ['session=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT']]);

  // zod reads all of process.env, and this machine shows drafts.
  const drafts = join(work, 'drafts');
  await cp(join(here, 'closed'), drafts, { recursive: true });
  await cp(join(project, 'node_modules'), join(drafts, 'node_modules'), { recursive: true });
  for (const [file, text] of Object.entries({
    'content/plan.md': 'draft garden-secret', '.env.local': 'SHOW_DRAFTS=1\n', 'lib/env.ts': 'import { z } from "zod";\nexport const env = z.object({ SHOW_DRAFTS: z.string().optional() }).parse(process.env);\n',
    'lib/content.ts': 'import fs from "node:fs";\nimport path from "node:path";\nimport { env } from "./env";\nexport function read(name: string): string | null {\n  const file = path.join(process.cwd(), "content", name + ".md");\n  if (!fs.existsSync(file)) return null;\n  const text = fs.readFileSync(file, "utf8");\n  return text.startsWith("draft") && env.SHOW_DRAFTS !== "1" ? null : text;\n}\n',
    'app/page.tsx': 'import { read } from "../lib/content";\nexport default function Page() { return <p>{read("plan") ?? "hidden"}</p>; }\n',
  })) { await mkdir(join(drafts, file, '..'), { recursive: true }); await writeFile(join(drafts, file), text); }
  const refused = await exec(process.execPath, [join(here, '../../bin/create-spacepress.mjs'), '--import', drafts, '--allow-dirty', '--no-install'], { env }).then(() => assert.fail('it was imported'), (error) => error);
  assert.match(`${refused.stdout}${refused.stderr}`, /lib\/content\.ts[^]*reads SHOW_DRAFTS, whose value here isn't the site's/);
});
});
