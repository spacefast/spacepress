// Run with node --test tests/emdash/official-sites/visual-editing.mjs after building the CLI,
// spacepress-migrate and admin. Uses the same PHP/Chromium setup as the app import tests.
// With Playwright WebKit installed, set SP_CANVAS_DEVICE=iphone for touch and mobile layout.
import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { promisify } from 'node:util';
import { serveSite } from '../../../packages/astro/test/wp-site.mjs';
import { chromiumPath, signIn } from '../../differential/client/chromium.mjs';

const root = resolve(import.meta.dirname, '../../..');
const bin = process.env.SP_BIN ?? join(root, 'target/debug/spacepress');
const migrate = process.env.SP_MIGRATE_BIN ?? bin + '-migrate';
const env = { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' };
const exec = promisify(execFile);
const tools = process.env.SP_BROWSER_TOOLS ?? join(root, 'tests/differential/client');
const iphone = process.env.SP_CANVAS_DEVICE === 'iphone';
const { chromium, webkit, devices } = createRequire(join(tools, 'package.json'))('playwright-core');
const blog = join(import.meta.dirname, 'blog');
const path = '/posts/building-for-the-long-term';
const original = 'Building for the Long Term';
const replacement = 'Bridges & boats';

async function buildFrontend(work, frontend) {
  const { stdout } = await exec('npm', ['pack', '--silent', '--pack-destination', work], { cwd: join(root, 'packages/astro') });
  await exec(migrate, ['--from', 'emdash', 'theme', blog, '--template', 'blog', '--adapter', join(work, stdout.trim()), '--out', frontend]);
  await exec('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', '--prefer-offline'], { cwd: frontend, env });
  await exec('npm', ['run', 'build'], { cwd: frontend, env });
}

async function buildBackend(backend, origin) {
  await exec(migrate, ['--from', 'emdash', 'content', join(blog, 'seed/seed.json'), '--out', backend, '--frontend', origin]);
  await exec(bin, ['build', backend, '--quiet'], { env });
}

async function start(t, work) {
  const backend = join(work, 'backend');
  const frontend = join(work, 'frontend');
  const holder = createServer().listen(0, '127.0.0.1');
  t.after(() => { if (holder.listening) holder.close(); });
  await once(holder, 'listening');
  const port = holder.address().port;
  const origin = 'http://127.0.0.1:' + port;
  await Promise.all([buildFrontend(work, frontend), buildBackend(backend, origin)]);
  const { site, server } = await serveSite(join(backend, 'sp/dist/wp-content'), { env: { SP_WP_CLI: '0' } });
  t.after(() => server.kill());
  await new Promise(done => holder.close(done));
  const astro = spawn(process.execPath, ['dist/server/entry.mjs'], {
    cwd: frontend, env: { ...env, PORT: String(port), HOST: '127.0.0.1', SP_URL: site.url }, stdio: ['ignore', 'pipe', 'ignore'],
  });
  t.after(() => astro.kill());
  await new Promise((ready, fail) => {
    astro.once('error', fail);
    astro.once('exit', code => fail(new Error('Astro exited before startup: ' + code)));
    astro.stdout.once('data', ready);
  });
  return { origin, wordpress: site.url };
}

async function screenshot(page, name) {
  if (!process.env.SP_CANVAS_SHOTS) return;
  if (iphone) {
    await page.screenshot({ path: join(process.env.SP_CANVAS_SHOTS, 'blog-iphone-' + name + '.png'), animations: 'disabled', scale: 'css' });
    return;
  }
  await page.screenshot({ path: join(process.env.SP_CANVAS_SHOTS, 'blog-' + name + '.png'), animations: 'disabled' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: join(process.env.SP_CANVAS_SHOTS, 'blog-phone-' + name + '.png'), animations: 'disabled' });
  await page.setViewportSize({ width: 1440, height: 960 });
}

async function previewDraft(editor, origin, action) {
  const [preview] = await Promise.all([
    editor.waitForResponse(response => {
      const url = new URL(response.url());
      return response.request().isNavigationRequest() && url.origin === origin && url.searchParams.has('preview');
    }),
    editor.getByRole('button', { name: action, exact: true }).click(),
  ]);
  await preview.finished();
  assert.equal(preview.status(), 200);
  assert.equal(preview.headers()['cache-control'], 'private, no-store');
}

test('the official blog can stage, review and publish a post through Space Canvas', async t => {
  const work = await mkdtemp(join(tmpdir(), 'spacepress-visual-'));
  t.after(() => rm(work, { recursive: true, force: true }));
  const { origin, wordpress } = await start(t, work);
  const browser = iphone ? await webkit.launch() : await chromium.launch({ executablePath: chromiumPath() });
  t.after(() => browser.close());
  const errors = [];
  async function localPage() {
    const viewport = iphone ? devices['iPhone 15'] : { viewport: { width: 1440, height: 960 } };
    const page = await browser.newPage({ ...viewport, serviceWorkers: 'block' });
    await page.context().route('**/*', route =>
      [origin, wordpress].includes(new URL(route.request().url()).origin) ? route.continue() : route.abort());
    page.on('pageerror', error => errors.push(error.name));
    return page;
  }
  const visitor = await localPage();
  const editor = await localPage();
  const heading = visitor.locator('h1');
  await visitor.goto(origin + path);
  assert.equal((await heading.innerText()).trim(), original);
  assert.equal(await visitor.locator('[data-emdash-ref]').count(), 0);

  await screenshot(visitor, 'visitor');
  await editor.goto(origin + '/_emdash/admin/edit?path=' + encodeURIComponent(path));
  assert.equal(new URL(editor.url()).pathname, '/wp-login.php');
  await signIn(editor);
  const canvas = editor.frameLocator('iframe[title="Space Canvas preview"]');
  // The title streams before the footer bridge has made it selectable.
  const field = canvas.locator('h1[data-emdash-ref][tabindex]');
  await field[iphone ? 'tap' : 'click']();
  const title = editor.getByRole('textbox', { name: 'Title', exact: true });
  assert.equal(await title.inputValue(), original);
  await canvas.locator('h1[contenteditable]').fill('An unsaved headline');
  await editor.getByRole('button', { name: 'Undo', exact: true }).click();
  await canvas.getByRole('heading', { name: original, exact: true }).waitFor();
  assert.equal(await title.inputValue(), original);
  await title.fill('A temporary edit');
  await canvas.getByRole('heading', { name: 'A temporary edit', exact: true }).waitFor();
  await field[iphone ? 'tap' : 'click']();
  const inline = canvas.locator('h1[contenteditable]');
  await inline.fill('Cancel this edit');
  await inline.press('Escape');
  await canvas.getByRole('heading', { name: 'A temporary edit', exact: true }).waitFor();
  await field[iphone ? 'tap' : 'click']();
  await inline.fill(replacement);
  await inline.press('Enter');
  await editor.getByRole('button', { name: 'Save draft', exact: true }).waitFor();
  assert.equal(await title.inputValue(), replacement);
  await canvas.getByRole('heading', { name: replacement, exact: true }).waitFor();
  await screenshot(editor, 'selected');

  await previewDraft(editor, origin, 'Save draft');
  assert.equal((await field.innerText()).trim(), replacement);
  await visitor.reload();
  assert.equal((await heading.innerText()).trim(), original);

  await editor.reload();
  await field[iphone ? 'tap' : 'click']();
  assert.equal(await title.inputValue(), replacement);
  await editor.getByText('Posts · ' + replacement, { exact: true }).waitFor();
  // A reloaded frame gets the public version until the editor requests its draft.
  assert.equal((await field.innerText()).trim(), original);
  await previewDraft(editor, origin, 'Preview draft');
  assert.equal((await field.innerText()).trim(), replacement);
  await editor.getByRole('button', { name: 'Review', exact: true }).click();
  const review = editor.getByRole('dialog', { name: 'Review changes' });
  await review.waitFor();
  await screenshot(editor, 'review');
  assert.equal(await review.locator('del').innerText(), original);
  assert.equal(await review.locator('ins').innerText(), replacement);
  await review.getByRole('button', { name: 'Publish', exact: true }).click();
  await review.waitFor({ state: 'hidden' });
  await visitor.reload();
  assert.equal((await heading.innerText()).trim(), replacement);
  await editor.reload();
  await field[iphone ? 'tap' : 'click']();
  assert.equal(await title.inputValue(), replacement);
  assert.equal(await editor.getByRole('button', { name: 'Review', exact: true }).isDisabled(), true);

  // A native post body should open as individual Gutenberg blocks. Editing its first
  // paragraph must leave the following heading and the previous title edit intact.
  const body = canvas.locator('[data-post-content] [data-emdash-ref][tabindex]');
  const paragraphs = visitor.locator('[data-post-content] p');
  const before = await paragraphs.allInnerTexts();
  const after = 'Edited from Space Canvas.';
  await body.locator('p').first()[iphone ? 'tap' : 'click']();
  const block = editor.locator('aside [data-type="core/paragraph"][contenteditable=true]').first();
  assert.match(await block.innerText(), /^Every few years the industry/);
  await block.fill(after);
  await screenshot(editor, 'blocks');
  await previewDraft(editor, origin, 'Save draft');
  await body.getByText(after, { exact: true }).waitFor();
  await visitor.reload();
  assert.deepEqual(await paragraphs.allInnerTexts(), before);
  await editor.getByRole('button', { name: 'Review', exact: true }).click();
  await review.getByRole('button', { name: 'Publish', exact: true }).click();
  await review.waitFor({ state: 'hidden' });
  await visitor.reload();
  assert.deepEqual(await paragraphs.allInnerTexts(), [after, ...before.slice(1)]);
  assert.equal((await heading.innerText()).trim(), replacement);
  assert.equal(await visitor.getByRole('heading', { name: 'What survives', exact: true }).count(), 1);
  assert.deepEqual(errors, []);
});
