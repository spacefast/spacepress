// Imports the two fixture apps, serves the results on WordPress-on-SQLite and reads them in Chromium.
// Needs a built compiler (SP_BIN, default target/debug/spacepress), PHP 8.5+ with pdo_sqlite, npm,
// and `npm ci` plus Chromium's headless shell in tests/differential/client.
//
//   node --test packages/create-spacepress/test/import/import.browser.mjs
import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { cp, mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { homedir, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createInterface } from 'node:readline';
import { after, before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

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
  const cache = join(homedir(), '.cache/ms-playwright');
  const shell = (await readdir(cache)).filter((name) => name.startsWith('chromium_headless_shell-')).sort().reverse()[0];
  browser = await chromium.launch({ executablePath: join(cache, shell, 'chrome-headless-shell-linux64/chrome-headless-shell') });
});
after(async () => {
  await browser?.close();
  for (const server of servers) server.kill('SIGTERM');
  await rm(work, { recursive: true, force: true });
});

async function imported(name) {
  const project = join(work, name);
  await cp(join(here, name), project, { recursive: true });
  await exec('npm', ['install', '--no-audit', '--no-fund', '--ignore-scripts', '--no-package-lock', '--legacy-peer-deps', '--prefer-offline'], { cwd: project });
  await exec(process.execPath, [join(here, '../../bin/create-spacepress.mjs'), '--import', project, '--allow-dirty', '--no-install'], { env });
  await exec(bin, ['build', project, '--quiet'], { env, maxBuffer: 16 * 1024 * 1024 });
  const server = spawn('php', ['-d', 'memory_limit=512M', join(repo, 'tests/php/serve_built.php'), join(project, 'sp/dist/wp-content')], { env: { ...env, SP_WP_THEMES: '1' }, stdio: ['ignore', 'pipe', 'inherit'] });
  servers.push(server);
  const { url } = JSON.parse(await new Promise((done, fail) => { createInterface({ input: server.stdout }).once('line', done); server.once('exit', (code) => fail(new Error(`serve_built.php exited ${code}`))); }));
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  return { project, url, page, errors, open: (path) => page.goto(url + path, { waitUntil: 'networkidle' }) };
}

// Both apps install, import and build at the same time.
describe('create-spacepress --import', { concurrency: true }, () => {
test('an imported Next.js app serves its pages, islands, metadata and API routes', async () => {
  const { project, url, page, errors, open } = await imported('next');
  await open('/');
  assert.equal(await page.title(), 'Field notes');
  assert.equal(await page.textContent('h1'), 'Latest');
  assert.deepEqual(await page.$$eval('main li a', (links) => links.map((link) => new URL(link.href).pathname.replace(/\/$/, ''))), ['/blog/first', '/blog/second']);
  assert.equal(await page.$eval('meta[name="theme-color"]', (tag) => tag.content), '#112233');
  assert.match(await page.$eval('meta[property="og:image"]', (tag) => tag.content), /\/og\.png$/);
  assert.match(await page.getAttribute('body', 'class'), /font-inter-variable antialiased bg-white/);
  assert.match(await page.$eval('body', (body) => getComputedStyle(body).getPropertyValue('--font-inter')), /Inter/);
  assert.equal(await page.$eval('h1', (node) => getComputedStyle(node).fontSize), '30px', 'Tailwind classes apply');
  assert.equal(await page.textContent('nav a.font-bold'), 'Home');
  assert.equal(await page.textContent('em'), 'from the server');
  await page.click('#like');
  assert.equal(await page.textContent('#like'), 'Likes 4');

  // Without JavaScript the server's own markup is all there.
  const html = await (await fetch(`${url}/`)).text();
  assert.match(html, /First light/);
  await open('/blog/first');
  assert.equal(await page.title(), 'First light | Field notes');
  assert.equal(await page.innerHTML('.prose'), '<p>Hello <strong>sky</strong></p>');
  assert.equal((await fetch(`${url}/blog/nope`)).status, 404);
  await open('/blog/nope');
  assert.match(await page.textContent('#missing'), /No page here/);
  await open('/about');
  await page.waitForFunction(() => document.querySelector('#about')?.textContent === 'Ready in the browser');
  assert.equal(await page.textContent('nav a.font-bold'), 'About');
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
});
