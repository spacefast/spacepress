// Run like import.browser.mjs, with pnpm, a built compiler and the WordPress PHP test dependencies.
import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { once } from 'node:events';
import { createRequire } from 'node:module';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { createInterface } from 'node:readline';
import { stripVTControlCharacters, promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { files } from './start-browser-fixture.mjs';
import { chromiumPath } from '../../../../tests/differential/client/chromium.mjs';

const exec = promisify(execFile);
const repo = fileURLToPath(new URL('../../../..', import.meta.url));
const tools = process.env.SP_BROWSER_TOOLS ?? join(repo, 'tests/differential/client');
const { chromium } = createRequire(join(tools, 'package.json'))('playwright-core');
const bin = resolve(process.env.SP_BIN ?? join(repo, 'target/debug/spacepress'));
const cli = join(repo, 'packages/create-spacepress/bin/create-spacepress.mjs');
const env = { ...process.env, SP_BIN: bin, SP_WP_THEMES: '1' };

async function serve(t, cwd, command, args, address) {
  const child = spawn(command, args, { cwd, env, stdio: ['ignore', 'pipe', 'inherit'] });
  const exited = once(child, 'exit');
  const stop = async () => {
    if (child.exitCode === null && child.signalCode === null) child.kill('SIGTERM');
    await exited;
  };
  t.after(stop);
  const output = createInterface({ input: child.stdout });
  for await (const line of output) {
    const url = address(stripVTControlCharacters(line));
    if (url) return { url: url.replace(/\/$/, ''), stop };
  }
  throw new Error(command + ' stopped before reporting a local address');
}

async function verify(browser, url, converted) {
  const get = async (path, init) => {
    const res = await fetch(url + path, { ...init, redirect: 'manual' });
    return [res.status, res.headers.get('x-demo'), res.headers.get('content-type'), await res.text()];
  };
  assert.deepEqual(await get('/api/health'), [200, null, 'text/plain;charset=UTF-8', 'Ready']);
  assert.deepEqual(await get('/api/items/7'), [403, null, 'text/plain;charset=UTF-8', 'Denied']);
  for (const [id, label] of [['7', 'Lime'], ['42', 'Fig']]) {
    const [status, header, type, body] = await get('/api/items/' + id, { headers: { 'x-demo-role': 'reader' } });
    assert.deepEqual([status, header, type, JSON.parse(body)], [200, 'read', 'application/json', { id, label }]);
  }
  assert.deepEqual(await get('/api/items/42', { method: 'POST', body: 'blue & green' }),
    [201, 'created', 'text/plain;charset=UTF-8', '42:blue & green']);

  const noScript = await browser.newPage({ javaScriptEnabled: false });
  await noScript.route('**/*', route => new URL(route.request().url()).origin === url ? route.continue() : route.abort());
  for (const [path, headings] of [['/items/7', ['Lime #7']], ['/about', ['About this catalog']], ['/data', []], ['/client', []]]) {
    const response = await noScript.goto(url + path);
    assert.equal(response.status(), 200);
    assert.deepEqual(await noScript.locator('h1').allTextContents(), headings);
    if (path === '/items/7') assert.equal(await noScript.locator('h1').getAttribute('data-id'), '7');
    if (path === '/client') assert.doesNotMatch(await response.text(), /Browser only/);
    if (path === '/data') {
      if (converted) {
        const payload = await noScript.locator('#spacepress-app').getAttribute('data-sp-loader');
        assert.deepEqual(JSON.parse(payload), { value: 'Three <four> & five' });
      } else assert.match(await response.text(), /Three .*five/);
    }
  }
  await noScript.close();

  const page = await browser.newPage();
  const errors = [];
  const documents = [];
  const data = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.route('**/*', route => {
    const request = route.request();
    const target = new URL(request.url());
    if (target.origin !== url) return route.abort();
    if (request.resourceType() === 'document') documents.push(target.pathname);
    if (request.resourceType() === 'fetch') data.push(target.pathname);
    return route.continue();
  });
  // A remount can look identical while discarding focus or typed values.
  await page.addInitScript(() => {
    new MutationObserver((_, observer) => {
      const first = document.querySelector('h1');
      if (first) { window.initialHeading = first; observer.disconnect(); }
    }).observe(document, { subtree: true, childList: true });
  });
  await page.goto(url + '/items/7', { waitUntil: 'networkidle' });
  assert.equal(await page.evaluate(() => window.initialHeading === document.querySelector('h1')), true);
  for (const [link, heading] of [['Data', 'Three <four> & five'], ['Client', 'Browser only'], ['Next item', 'Fig #42']]) {
    await page.getByText(link, { exact: true }).click();
    await page.getByRole('heading', { name: heading, exact: true }).waitFor();
  }
  assert.equal(await page.locator('h1').getAttribute('data-id'), '42');
  assert.deepEqual(documents, ['/items/7']);
  if (converted) assert.deepEqual(data, ['/data', '/items/42']);
  for (const [path, heading] of [['/data', 'Three <four> & five'], ['/client', 'Browser only'], ['/about', 'About this catalog']]) {
    const reads = data.length;
    await page.goto(url + path, { waitUntil: 'networkidle' });
    assert.equal(await page.locator('h1').innerText(), heading);
    if (converted) assert.equal(data.length, reads, 'a direct visit must reuse server data');
    if (path === '/about') assert.equal(await page.evaluate(() => window.initialHeading === document.querySelector('h1')), true);
  }
  assert.deepEqual(errors, []);
  await editDraft(page, url, errors);
  assert.deepEqual(errors, []);
  await page.close();
}

// Playwright supplies the same local REST bridge to Start and both conversions.
// The actual editor session and draft stay in a separate WordPress installation.
async function editDraft(page, url, errors) {
  const wp = spawn('php', [join(import.meta.dirname, 'start-draft.php')], { stdio: ['pipe', 'pipe', 'inherit'] });
  const exited = once(wp, 'exit');
  const replies = createInterface({ input: wp.stdout })[Symbol.asyncIterator]();
  const writes = [];
  const reads = [];
  try {
    await page.route(url + '/api/draft', async route => {
      const request = route.request();
      if (request.method() === 'PUT') writes.push(request.postDataJSON());
      else if (request.method() !== 'GET') return route.abort();
      wp.stdin.write((request.postData() ?? '{}') + '\n');
      const reply = await replies.next();
      if (reply.done) return route.abort();
      const json = JSON.parse(reply.value);
      if (request.method() === 'GET') reads.push(json);
      await route.fulfill({ json });
    });
    const denied = page.waitForResponse(url + '/api/items/7');
    await page.goto(url + '/member');
    assert.equal((await denied).status(), 403);
    await page.waitForURL(url + '/client');
    await page.getByRole('heading', { name: 'Browser only', exact: true }).waitFor();
    assert.deepEqual([reads, writes], [[], []]);
    assert.equal(await page.locator('iframe').count(), 0);
    // Chromium may report the intentional 403 as a failed resource.
    if (errors.length) assert.match(errors.shift(), /^Failed to load resource: .*status of 403/);
    await page.setExtraHTTPHeaders({ 'x-demo-role': 'reader' });
    await page.goto(url + '/member');
    await page.getByRole('heading', { name: 'Reader Lime', exact: true }).waitFor();
    const frame = page.frameLocator('iframe[title="Edit"]');
    const field = frame.getByLabel('Subtitle');
    assert.equal(await field.inputValue(), 'First harvest');
    assert.deepEqual(reads.at(-1), { status: 'draft', subtitle: 'First harvest' });
    await field.fill('Second harvest');
    await frame.getByText('Save draft', { exact: true }).click();
    await frame.getByText('Draft saved', { exact: true }).waitFor();
    await page.reload();
    assert.equal(await field.inputValue(), 'Second harvest');
    assert.deepEqual(reads.at(-1), { status: 'draft', subtitle: 'Second harvest' });
    await page.getByText('Leave editor').click();
    await page.waitForURL(url + '/client');
    await page.goBack();
    assert.equal(await field.inputValue(), 'Second harvest');
    assert.deepEqual(writes, [{ subtitle: 'Second harvest' }]);
  } finally {
    wp.stdin.end();
    assert.equal((await exited)[0], 0);
  }
}

test('Start and both browser imports serve the same pages and HTTP handlers', { timeout: 240_000 }, async (t) => {
  const work = await mkdtemp(join(tmpdir(), 'start-browser-'));
  t.after(() => rm(work, { recursive: true, force: true }));
  const browser = await chromium.launch({ executablePath: chromiumPath() });
  t.after(() => browser.close());
  const original = join(work, 'original');
  for (const [name, text] of Object.entries(files)) {
    await mkdir(dirname(join(original, name)), { recursive: true });
    await writeFile(join(original, name), text);
  }
  await exec('pnpm', ['install', '--ignore-scripts', '--lockfile=false'], { cwd: original });
  const start = await serve(t, original, process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1'],
    line => line.match(/Local:\s+(http:\/\/127\.0\.0\.1:\d+)/)?.[1]);
  try { await verify(browser, start.url, false); } finally { await start.stop(); }
  for (const flag of ['--client-router', '--native-router']) {
    await t.test(flag, async (t) => {
      const dir = join(work, flag.slice(2));
      await mkdir(dir);
      for (const name of ['src', 'vite.config.ts', 'package.json']) await cp(join(original, name), join(dir, name), { recursive: true });
      await symlink(join(original, 'node_modules'), join(dir, 'node_modules'), 'dir');
      const { stdout } = await exec(process.execPath, [cli, '--import', flag, '--allow-dirty', '--no-install', '--json', dir], { env });
      const report = JSON.parse(stdout);
      assert.equal(report.status, 'imported');
      assert.deepEqual(report.pages, ['/about', '/client', '/data', '/items/[id]', '/member']);
      await exec(process.execPath, ['node_modules/typescript/bin/tsc', '--noEmit', '--strict', '--skipLibCheck',
        '--target', 'es2022', '--module', 'esnext', '--moduleResolution', 'bundler', '--allowImportingTsExtensions',
        '--jsx', 'react-jsx', 'src/client.tsx'], { cwd: dir });
      const checked = await exec(bin, ['check', dir, '--json'], { env });
      const { routePlan } = JSON.parse(checked.stdout);
      assert.deepEqual(routePlan.filter(route => route.type === 'route').map(route => route.pattern).sort(), ['/api/health', '/api/items/:id']);
      await exec(bin, ['build', dir, '--quiet'], { env, maxBuffer: 16 * 1024 * 1024 });
      const content = join(dir, 'sp/dist/wp-content');
      const site = await serve(t, dir, 'php', [join(repo, 'tests/php/serve_built.php'), content], line => JSON.parse(line).url);
      try { await verify(browser, site.url, true); } finally { await site.stop(); }
      const bundle = join(content, 'plugins/spacepress-app-start-browser/public/spacepress-assets');
      const scripts = (await readdir(bundle, { recursive: true })).filter(file => file.endsWith('.js'));
      assert.ok(scripts.length > 0);
      for (const script of scripts) assert.doesNotMatch(await readFile(join(bundle, script), 'utf8'), /x-demo-role|Lime|Three <four>/);
      await exec(process.execPath, [cli, '--undo-import', dir], { env });
      for (const name of [...Object.keys(files), 'src/routeTree.gen.ts']) {
        assert.deepEqual(await readFile(join(dir, name)), await readFile(join(original, name)), name);
      }
    });
  }
});
