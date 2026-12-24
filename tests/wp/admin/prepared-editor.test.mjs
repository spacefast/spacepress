// Run after cargo build and installing the admin's Playwright Chromium.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, root, serveApp, signIn } from './serve-app.mjs';

test('load the editor of a page before Edit is clicked, without writing or showing an old copy', async (t) => {
  const temp = await mkdtemp(join(tmpdir(), 'sp-prepared-'));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const app = join(temp, 'project');
  await cp(join(root, 'tests/fixtures/component-text'), app, { recursive: true });
  await writeFile(join(app, 'spacepress.config.ts'), 'import { defineConfig } from "spacepress";\nexport default defineConfig({ name: "words" });\n');
  await mkdir(join(app, 'sp/app/doc'));
  await writeFile(join(app, 'sp/app/doc/page.md'), '---\ntitle: Doc\n---\n\nFirst paragraph.\n\nSecond paragraph.\n');
  await mkdir(join(app, 'sp/app/long'));
  await writeFile(join(app, 'sp/app/long/page.md'), '---\ntitle: Long\n---\n\n' + Array.from({ length: 60 }, (_, i) => `Line ${i + 1}.\n`).join('\n'));
  const { url, users, browser } = await serveApp(t, app,
    "<?php add_filter('pre_http_request', static fn () => new WP_Error('offline'));");
  const headers = { 'content-type': 'application/json', authorization: 'Basic ' + Buffer.from(users.admin.appPassword).toString('base64') };
  const api = async (path, data) => {
    const response = await fetch(url + '/wp-json/' + path, { method: data ? 'POST' : 'GET', headers, body: data && JSON.stringify(data) });
    const text = await response.text();
    return { status: response.status, data: text ? JSON.parse(text) : null };
  };
  const lookup = (path) => api('spacepress-admin/v1/edit-page?path=' + encodeURIComponent(path));

  const context = await browser.newContext({ viewport: { width: 1360, height: 910 } });
  const page = await context.newPage();
  page.setDefaultTimeout(30000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const sent = [];
  context.on('request', (request) => sent.push({ method: request.method(), url: decodeURIComponent(request.url()) }));
  const frames = page.locator('sp-dev-bar iframe');
  const host = page.frameLocator('sp-dev-bar iframe');
  const canvas = host.frameLocator('iframe[name="editor-canvas"]');
  const edit = page.locator('sp-dev-bar [data-edit]');
  const save = host.getByRole('button', { name: 'Save', exact: true }).first();

  // A visitor asks for nothing of this, and the page they get names none of it.
  await page.goto(url + '/');
  await page.waitForLoadState('networkidle');
  assert.deepEqual(sent.filter((request) => /prepare-editor|edit-page|wp-admin\/(?!admin-ajax)/.test(request.url)), []);
  assert.doesNotMatch(await (await fetch(url + '/')).text(), /prepare-editor|edit-page/);
  assert.equal((await fetch(url + '/wp-json/spacepress-admin/v1/edit-page?path=/')).status, 401);
  const reader = 'Basic ' + Buffer.from(users.reader.appPassword).toString('base64');
  assert.equal(await (await fetch(url + '/wp-json/spacepress-admin/v1/edit-page?path=/', { headers: { authorization: reader } })).text(), '');

  // Nobody has opened this page. Preparing it would create its history, so only the click does.
  assert.deepEqual(await lookup('/'), { status: 200, data: null });
  assert.deepEqual(await lookup('/'), { status: 200, data: null });
  await signIn(page, 'admin');
  const looked = page.waitForResponse((response) => /edit-page\?path=/.test(response.url()));
  await page.locator('#wp-submit').click();
  await (await looked).finished();
  await expect(edit).toBeVisible();
  await expect(frames).toHaveCount(0);
  await edit.click();
  const closing = canvas.locator('aside h2[data-sp-edit]');
  await expect(closing).toHaveText('Closing words', { timeout: 40000 });
  await expect(frames).toHaveCount(1);

  // The next visit prepares it: hidden, out of reach, and only reading.
  const before = await lookup('/');
  assert.ok(before.data.state);
  sent.length = 0;
  await page.goto(url + '/');
  const history = await page.evaluate(() => window.history.length);
  await expect(closing).toHaveText('Closing words', { timeout: 40000 });
  await page.waitForTimeout(1500); // Its later requests, such as saved view options.
  await expect(closing).not.toBeVisible();
  await expect(host.locator('body')).toHaveCount(1);
  assert.deepEqual(await page.evaluate(() => [document.activeElement.localName, window.history.length]), ['body', history]);
  await page.keyboard.press('Tab');
  assert.notEqual(await page.evaluate(() => document.querySelector('sp-dev-bar').shadowRoot.activeElement?.localName), 'iframe');
  const writes = () => sent.filter((request) => !['GET', 'HEAD', 'OPTIONS'].includes(request.method) && !request.url.includes('/block-renderer/'));
  assert.deepEqual(writes(), []);
  assert.deepEqual(await lookup('/'), before);

  // Whatever else runs in it waits too, however it writes.
  const inner = await (await page.locator('sp-dev-bar iframe').elementHandle()).contentFrame();
  await inner.evaluate(() => {
    window.held = fetch('/?held=fetch', { method: 'POST' }).then((response) => response.status);
    const request = new XMLHttpRequest();
    request.open('POST', '/?held=xhr');
    request.send();
    navigator.sendBeacon('/?held=beacon');
    localStorage.setItem('held', '1');
  });
  await page.waitForTimeout(500);
  assert.deepEqual(sent.filter((request) => request.url.includes('held=')), []);
  assert.equal(await page.evaluate(() => localStorage.getItem('held')), null);

  // A click shows that same frame. The first keystroke counts, undo takes it back, and it can be saved.
  await page.evaluate(() => { window.prepared = document.querySelector('sp-dev-bar').shadowRoot.querySelector('iframe').contentWindow; });
  await edit.click();
  await expect(closing).toBeVisible();
  assert.equal(await page.evaluate(() => window.prepared === document.querySelector('sp-dev-bar').shadowRoot.querySelector('dialog[open] iframe').contentWindow), true);
  await expect(frames).toHaveCount(1);
  assert.equal(typeof await inner.evaluate(() => window.held), 'number');
  await expect.poll(() => sent.filter((request) => request.url.includes('held=')).map((request) => request.url.split('held=')[1]).sort()).toEqual(['beacon', 'fetch', 'xhr']);
  assert.equal(await page.evaluate(() => localStorage.getItem('held')), '1');
  await closing.click();
  await page.keyboard.press('End');
  await page.keyboard.type(' typed');
  await expect(closing).toHaveText('Closing words typed');
  await closing.press('Enter');
  await host.getByRole('button', { name: 'Undo', exact: true }).click();
  await expect(closing).toHaveText('Closing words');
  await host.getByRole('button', { name: 'Redo', exact: true }).click();
  await expect(closing).toHaveText('Closing words typed');
  // Leaving asks about the change.
  const asked = page.waitForEvent('dialog');
  const leaving = host.getByRole('button', { name: 'Back to page', exact: true }).click();
  const question = await asked;
  assert.match(question.message(), /without saving/);
  await question.dismiss();
  await leaving;
  await save.click();
  const saved = page.waitForResponse((response) => response.request().method() === 'POST' && /sp-tsx-text\/\d+/.test(response.url()));
  await host.locator('.entities-saved-states__panel .entities-saved-states__save-button').click();
  assert.equal((await saved).status(), 200);
  assert.notEqual((await lookup('/')).data.state, before.data.state);

  // A change by someone else after the frame loaded: the click opens the text as it is now.
  await page.goto(url + '/');
  await expect(closing).toHaveText('Closing words typed', { timeout: 40000 });
  const id = /edit\/(\d+)/.exec(before.data.edit)[1];
  const { data: read } = await api(`wp/v2/sp-tsx-pages/${id}?context=edit`);
  const [shared] = read.tsxShared.filter((record) => record.title.raw === 'Closing banner');
  const [name] = Object.keys(shared).filter((key) => shared[key] === 'Closing words typed');
  const changed = await api(`wp/v2/sp-tsx-text/${shared.id}`, { [name]: 'Closing by a colleague', _rev: shared._rev, sp_page: Number(id) });
  assert.equal(changed.status, 200);
  await page.waitForTimeout(2100); // An answer is used for two seconds.
  await edit.click();
  await expect(page.locator('sp-dev-bar dialog[open]')).toHaveCount(1);
  await expect(closing).toHaveText('Closing by a colleague', { timeout: 40000 });
  await expect(closing).toBeVisible();
  await expect(frames).toHaveCount(1);

  // The same for a page of WordPress blocks, where no save would notice the old copy.
  await page.goto(url + '/doc/');
  const paragraph = canvas.locator('p[data-block]').first();
  await expect(paragraph).toHaveText('First paragraph.', { timeout: 40000 });
  const doc = /edit\/(\d+)/.exec((await lookup('/doc/')).data.edit)[1];
  assert.equal((await api(`wp/v2/pages/${doc}`, { content: '<!-- wp:paragraph -->\n<p>By a colleague.</p>\n<!-- /wp:paragraph -->' })).status, 200);
  await page.waitForTimeout(2100);
  await edit.click();
  await expect(paragraph).toHaveText('By a colleague.', { timeout: 40000 });

  // The frame loaded before the reader scrolled. It opens at the section in view when Edit was clicked.
  await page.goto(url + '/long/');
  await expect(paragraph).toHaveText('Line 1.', { timeout: 40000 });
  await page.getByText('Line 60.', { exact: true }).scrollIntoViewIfNeeded();
  const first = await page.evaluate(() => [...document.querySelector('.wp-block-post-content').children].find((block) => block.getBoundingClientRect().bottom > 0).textContent);
  assert.notEqual(first, 'Line 1.');
  await edit.click();
  await expect(canvas.locator('p.is-selected')).toHaveText(first);
  await expect(canvas.locator('p.is-selected')).toBeInViewport();

  // A click while the frame still loads keeps that frame, and what is typed there can be saved.
  await page.goto(url + '/doc/');
  await frames.waitFor({ state: 'attached' });
  await edit.click();
  await expect(page.locator('sp-dev-bar dialog[open]')).toHaveCount(1);
  assert.match(await frames.getAttribute('src'), /prepare=1/);
  await expect(paragraph).toBeVisible({ timeout: 40000 });
  await paragraph.click();
  await page.keyboard.press('End');
  await page.keyboard.type(' And me.');
  await expect(paragraph).toHaveText('By a colleague. And me.');
  const written = page.waitForResponse((response) => response.request().method() === 'POST' && new RegExp(`/pages/${doc}\\b`).test(response.url()));
  await save.click();
  assert.equal((await written).status(), 200);
  await expect(host.getByText('updated.', { exact: false }).first()).toBeVisible();

  // The frame lost a file and stays blank. The click loads the editor again.
  await page.route(/\/packages\/boot\/index/, (route) => route.abort(), { times: 1 });
  await page.goto(url + '/doc/');
  await page.waitForFunction(() => document.querySelector('sp-dev-bar')?.shadowRoot.querySelector('iframe')?.contentWindow.spPreparedLost);
  await edit.click();
  await expect(paragraph).toBeVisible({ timeout: 40000 });
  await expect(frames).toHaveCount(1);
  assert.ok(errors.every((message) => /Failed to fetch dynamically imported module: .*\/packages\/boot\/index/.test(message)), errors.join());
  errors.length = 0;

  // Someone who was signed out meanwhile gets the login form, not an editor that cannot save.
  await page.goto(url + '/doc/');
  await expect(paragraph).toHaveText('By a colleague. And me.', { timeout: 40000 });
  await context.clearCookies();
  await page.waitForTimeout(2100);
  await edit.click();
  await expect(host.locator('#loginform')).toBeVisible();
  assert.deepEqual(errors, []);
});
