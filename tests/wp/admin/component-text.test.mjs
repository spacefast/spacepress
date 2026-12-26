// Run after cargo build and installing the admin's Playwright Chromium.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { compiler, editingTools, expect, root, serveApp, signIn } from './serve-app.mjs';

test('edit text of a shared component beside the page and sync it into its file', async (t) => {
  const temp = await mkdtemp(join(tmpdir(), 'sp-component-text-'));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const app = join(temp, 'project');
  await cp(join(root, 'tests/fixtures/component-text'), app, { recursive: true });
  // The PHP suite uses the same app without SpacePress Admin.
  await writeFile(join(app, 'spacepress.config.ts'), 'import { defineConfig } from "spacepress";\nexport default defineConfig({ name: "words" });\n');
  const { url, users, browser } = await serveApp(t, app,
    "<?php add_filter('pre_http_request', static fn () => new WP_Error('offline'));");
  const context = await browser.newContext({ viewport: { width: 1360, height: 910 } });
  const page = await context.newPage();
  page.setDefaultTimeout(20000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(url + '/');
  await signIn(page, 'admin');
  await page.locator('#wp-submit').click();

  const host = page.frameLocator('iframe[title="Edit page"]');
  const canvas = host.frameLocator('iframe[name="editor-canvas"]');
  const button = (name) => host.getByRole('button', { name, exact: true });
  const edit = async (field, value) => {
    await field.click();
    await field.fill(value);
    await field.press('Enter');
    await expect(field).toHaveText(value);
  };
  const written = (type) => page.waitForResponse((res) => res.request().method() === 'POST' && new RegExp(`/${type}/\\d+(\\?|$)`).test(res.url()));
  const visitor = await browser.newPage();
  const shows = async (path, text) => {
    await visitor.goto(url + path);
    await expect(visitor.locator('main')).toContainText(text);
  };
  await page.locator('sp-dev-bar [data-edit]').click();
  const closing = canvas.locator('aside h2[data-sp-edit]');
  await expect(closing).toHaveText('Closing words', { timeout: 40000 });
  await expect(canvas.locator('h1[data-sp-edit]')).toHaveText('Title one');

  // Every section in the sidebar shows its name, with or without the mark for shared content.
  const names = await host.getByRole('list', { name: 'Page sections' }).locator('button > span:first-child').evaluateAll((all) => all.map((name) => name.clientWidth));
  assert.ok(names.length > 1 && names.every((width) => width > 100), `section names are ${names} px wide`);

  // What other pages show too is marked and named, on the page and beside it.
  const color = (field) => field.evaluate((element) => {
    const probe = element.ownerDocument.body.appendChild(element.ownerDocument.createElement('i'));
    probe.style.color = 'var(--wp-block-synced-color)';
    const synced = element.ownerDocument.defaultView.getComputedStyle(probe).color;
    probe.remove();
    return element.ownerDocument.defaultView.getComputedStyle(element).outlineColor === synced;
  });
  await closing.click();
  assert.equal(await color(closing), true);
  // An administrator can open the guarded page, so it is named too.
  const others = ['/built/', '/members/', '/plain/', '/story/'];
  const note = host.locator('.sp-inline-shared');
  await expect(note).toHaveText('Closing banner · Also on 4 other pages');
  await note.getByRole('button', { name: 'Also on 4 other pages', exact: true }).click();
  await expect(note.getByRole('listitem')).toHaveText(others);
  const section = host.getByRole('region', { name: 'Closing banner' });
  await section.getByText('Also on 4 other pages').click();
  await expect(section.getByRole('listitem')).toHaveText(others);
  if (process.env.SP_COMPONENT_SHOT) await page.screenshot({ path: process.env.SP_COMPONENT_SHOT + '.click.png', animations: 'disabled' });

  // Escape closes the note, though the focus is in the canvas.
  await closing.click();
  await expect(note).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(note).toHaveCount(0);

  // Gutenberg's own save panel is one step away. It saves for visitors at once.
  await editingTools(host);
  // One undo history, and a panel that names what else the change touches.
  await edit(closing, 'Closing typed');
  await button('Undo').click();
  await expect(closing).toHaveText('Closing words');
  await button('Redo').click();
  await expect(closing).toHaveText('Closing typed');
  await button('Save').first().click();
  const panel = host.locator('.entities-saved-states__panel');
  await expect(panel.locator('.entities-saved-states__text-prompt')).toHaveCSS('padding-left', '16px');
  await expect(panel.getByRole('button', { name: 'Shared content', exact: true })).toBeVisible();
  await expect(panel.getByRole('checkbox', { name: 'Closing banner', exact: true })).toBeChecked();
  if (process.env.SP_COMPONENT_SHOT) await page.screenshot({ path: process.env.SP_COMPONENT_SHOT, animations: 'disabled' });
  await panel.getByRole('button', { name: 'Cancel', exact: true }).click();
  await shows('/', 'Closing words');

  // A copy opened before the save is refused, and says so.
  const other = await context.newPage();
  await other.goto(url + '/story/');
  await other.locator('sp-dev-bar [data-edit]').click();
  const otherHost = other.frameLocator('iframe[title="Edit page"]');
  const otherCanvas = otherHost.frameLocator('iframe[name="editor-canvas"]');
  const late = otherCanvas.locator('aside h2[data-sp-edit]');
  await expect(late).toHaveText('Closing words', { timeout: 40000 });
  await editingTools(otherHost);

  await button('Save').first().click();
  let saved = written('sp-tsx-text');
  await panel.locator('.entities-saved-states__save-button').click();
  assert.equal((await saved).status(), 200);
  await shows('/', 'Closing typed');
  await shows('/story/', 'Closing typed');
  // The next save starts from the answer of this one.
  await edit(closing, 'Closing again');
  await button('Save').first().click();
  saved = written('sp-tsx-text');
  await panel.locator('.entities-saved-states__save-button').click();
  assert.equal((await saved).status(), 200);
  await shows('/story/', 'Closing again');

  // Shared content has its own history. An earlier text comes back as an edit, which Undo takes away.
  await button('Back to Space Canvas').click();
  await expect(host.locator('.studio-editor[data-live]')).toBeVisible();
  await closing.click();
  await expect(section.getByText('Also on 4 other pages')).toBeVisible();
  await host.getByRole('button', { name: 'History of Closing banner', exact: true }).click();
  const versions = host.getByRole('menuitem');
  await expect(versions).toHaveCount(3);
  if (process.env.SP_COMPONENT_SHOT) await page.screenshot({ path: process.env.SP_COMPONENT_SHOT + '.history.png', animations: 'disabled' });
  await versions.last().click();
  await expect(closing).toHaveText('Closing words');
  await shows('/', 'Closing again');
  await button('Undo').click();
  await expect(closing).toHaveText('Closing again');

  await late.click();
  await late.fill('Closing late');
  await late.press('Enter');
  await otherHost.getByRole('button', { name: 'Save', exact: true }).first().click();
  const refused = other.waitForResponse((res) => res.request().method() === 'POST' && /sp-tsx-text\/\d+/.test(res.url()));
  await otherHost.locator('.entities-saved-states__save-button').click();
  assert.equal((await refused).status(), 409);
  await expect(otherHost.getByText('Closing banner has changed.', { exact: false }).first()).toBeVisible();
  await expect(late).toHaveText('Closing late');
  await shows('/story/', 'Closing again');
  await other.close({ runBeforeUnload: false });

  // Text only one page shows is saved with the page, without another entry.
  const story = await context.newPage();
  await story.goto(url + '/story/');
  await story.locator('sp-dev-bar [data-edit]').click();
  const storyHost = story.frameLocator('iframe[title="Edit page"]');
  const title = storyHost.frameLocator('iframe[name="editor-canvas"]').locator('h1[data-sp-edit]');
  await expect(title).toHaveText('Story words', { timeout: 40000 });
  await title.click();
  assert.equal(await color(title), false);
  await expect(storyHost.locator('.sp-inline-shared')).toHaveCount(0);
  await title.fill('Story typed');
  await title.press('Enter');
  await editingTools(storyHost);
  const own = story.waitForResponse((res) => res.request().method() === 'POST' && /sp-tsx-pages\/\d+(\?|$)/.test(res.url()));
  await storyHost.getByRole('button', { name: 'Save', exact: true }).first().click();
  assert.equal((await own).status(), 200);
  await expect(storyHost.locator('.entities-saved-states__panel')).toHaveCount(0);
  await shows('/story/', 'Story typed');

  // A colleague saves another text, and this tab reads the page's record again. Its canvas still has
  // the text from before, so the next save is refused instead of putting that back.
  const id = /sp-tsx-pages\/(\d+)/.exec((await own).url())[1];
  const colleague = async (data) => {
    const answer = await fetch(`${url}/wp-json/wp/v2/sp-tsx-pages/${id}?context=edit`, { method: data ? 'POST' : 'GET', body: data && JSON.stringify(data),
      headers: { 'content-type': 'application/json', authorization: 'Basic ' + Buffer.from(users.admin.appPassword).toString('base64') } });
    assert.equal(answer.status, 200);
    return answer.json();
  };
  const read = await colleague();
  assert.ok(read.content.raw.includes('Story staff note'));
  await colleague({ content: read.content.raw.replace('Story staff note', 'Note by a colleague'), _rev: read._rev });
  const again = story.waitForResponse((res) => res.request().method() === 'GET' && new RegExp(`/sp-tsx-pages/${id}\\b`).test(res.url()));
  await title.click();
  await title.evaluate((node, page) => {
    const { dispatch, select } = node.ownerDocument.defaultView.parent.wp.data;
    dispatch('core').invalidateResolution('getEntityRecord', ['postType', 'sp_tsx_page', page]);
    select('core').getEntityRecord('postType', 'sp_tsx_page', page);
  }, Number(id));
  assert.equal((await again).status(), 200);
  await title.fill('Story late');
  await title.press('Enter');
  const stale = story.waitForResponse((res) => res.request().method() === 'POST' && /sp-tsx-pages\/\d+(\?|$)/.test(res.url()));
  await storyHost.getByRole('button', { name: 'Save', exact: true }).first().click();
  assert.equal((await stale).status(), 409);
  assert.ok((await colleague()).content.raw.includes('Note by a colleague'));
  await shows('/story/', 'Story typed');

  // Nor does restoring earlier text replace what this tab never showed.
  await title.evaluate((node) => {
    const { dispatch, select } = node.ownerDocument.defaultView.parent.wp.data;
    const { parse, serialize } = node.ownerDocument.defaultView.parent.wp.blocks;
    const blocks = parse(select('core/editor').getEditedPostContent());
    delete blocks[0].attributes._rev;
    dispatch('core/editor').editPost({ content: serialize(blocks), blocks });
  });
  const restored = story.waitForResponse((res) => res.request().method() === 'POST' && /sp-tsx-pages\/\d+(\?|$)/.test(res.url()));
  await storyHost.getByRole('button', { name: 'Save', exact: true }).first().click();
  const restore = await restored;
  assert.ok(!/"_rev":"/.test(JSON.parse(restore.request().postData()).content));
  assert.equal(restore.status(), 409);
  assert.ok((await colleague()).content.raw.includes('Note by a colleague'));

  // A revision whose component text is no longer stored says so before it is restored.
  const past = await context.newPage();
  past.setDefaultTimeout(20000);
  await past.route(/sp-tsx-pages(\/|%2F)\d+(\/|%2F)revisions/, async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replace(/(wp:sp-tsx\\?\/page-\w+ \{)/g, '$1\\"_spGone\\":true,');
    await route.fulfill({ response, body });
  });
  await past.goto(url + '/story/');
  await past.locator('sp-dev-bar [data-edit]').click();
  const pastHost = past.frameLocator('iframe[title="Edit page"]');
  await expect(pastHost.frameLocator('iframe[name="editor-canvas"]').locator('main h1[data-sp-edit]')).toBeVisible({ timeout: 40000 });
  const goneNotice = pastHost.locator('.components-notice', { hasText: 'Some text of this revision is no longer stored.' });
  await expect(goneNotice).toHaveCount(0);
  await editingTools(pastHost);
  await pastHost.getByRole('tab', { name: 'Page', exact: true }).click();
  await pastHost.getByRole('button', { name: /^Open revisions screen/ }).click();
  await expect(pastHost.frameLocator('.editor-revisions-canvas__content iframe[name="editor-canvas"]').locator('main h1')).toBeVisible();
  await expect(goneNotice).toBeInViewport();
  assert.equal(await goneNotice.evaluate((node) => { const { left, top, width, height } = node.getBoundingClientRect(); return node.contains(document.elementFromPoint(left + width / 2, top + height / 2)); }), true);
  if (process.env.SP_COMPONENT_SHOT) await past.screenshot({ path: process.env.SP_COMPONENT_SHOT + '.gone.png', animations: 'disabled' });
  await pastHost.getByRole('button', { name: 'Exit', exact: true }).click();
  await expect(goneNotice).toHaveCount(0);
  await past.close();

  // The page can be saved without the shared change made beside it.
  const mixed = await context.newPage();
  await mixed.goto(url + '/mixed/');
  await mixed.locator('sp-dev-bar [data-edit]').click();
  const mixedHost = mixed.frameLocator('iframe[title="Edit page"]');
  const mixedCanvas = mixedHost.frameLocator('iframe[name="editor-canvas"]');
  for (const [field, was, now] of [[mixedCanvas.locator('main h1[data-sp-edit]'), 'Page words', 'Page typed'],
    [mixedCanvas.locator('main h2 mark[data-sp-edit]'), 'accent', 'accent typed'],
    [mixedCanvas.locator('main ol b[data-sp-edit]').first(), 'Tile one', 'Tile typed'],
    [mixedCanvas.locator('main footer [data-sp-edit]'), 'Footer words', 'Footer typed']]) {
    await expect(field).toHaveText(was, { timeout: 40000 });
    await field.click();
    await field.fill(now);
    await field.press('Enter');
  }
  await editingTools(mixedHost);
  await mixedHost.getByRole('button', { name: 'Save', exact: true }).first().click();
  const choices = mixedHost.locator('.entities-saved-states__panel');
  await expect(choices.getByRole('checkbox')).toHaveCount(2);
  await choices.getByRole('checkbox', { name: 'Site footer', exact: true }).uncheck();
  const alone = mixed.waitForResponse((res) => res.request().method() === 'POST' && /sp-tsx-pages\/\d+(\?|$)/.test(res.url()));
  await choices.locator('.entities-saved-states__save-button').click();
  assert.equal((await alone).status(), 200);
  await shows('/mixed/', 'Page typed');
  await expect(visitor.locator('main h2')).toHaveText('Slab accent typed');
  await expect(visitor.locator('main')).toContainText('Footer words');

  // Both at once, twice. The panel saves the page as a changed record, then as the open post.
  const answers = [];
  mixed.on('response', (res) => {
    if (res.request().method() === 'POST' && /sp-tsx-(pages|text)\/\d+(\?|$)/.test(res.url())) answers.push(res.status());
  });
  for (const round of ['one', 'two']) {
    for (const field of [mixedCanvas.locator('main h1[data-sp-edit]'), mixedCanvas.locator('main footer [data-sp-edit]')]) {
      await field.click();
      await field.fill('Both ' + round);
      await field.press('Enter');
    }
    await mixedHost.getByRole('button', { name: 'Save', exact: true }).first().click();
    await choices.locator('.entities-saved-states__save-button').click();
    await expect(mixedHost.locator('.components-snackbar').filter({ hasText: 'Site updated.' })).toBeVisible();
    await expect(mixedHost.getByRole('button', { name: 'Save', exact: true }).first()).toBeDisabled();
    await expect(mixedHost.getByText('This page has changed.', { exact: false })).toHaveCount(0);
    await shows('/mixed/', 'Both ' + round);
    await expect(visitor.locator('main footer')).toContainText('Both ' + round);
  }
  assert.ok(answers.length >= 4 && answers.every((status) => status === 200), `saves were answered ${answers}`);

  const file = (name) => readFile(join(app, 'sp/components', name), 'utf8');
  const before = await file('closing-banner.tsx');
  execFileSync(compiler, ['sync', app, '--site', url, '--no-commit', '--json'], {
    cwd: root, env: { ...process.env, SP_APP_PASSWORD: users.admin.appPassword },
  });
  assert.equal(await file('closing-banner.tsx'), before.replace('Closing words', 'Closing again'));
  assert.match(await file('story.tsx'), /<h1>Story typed<\/h1>/);
  const mixedFile = await readFile(join(app, 'sp/app/mixed/page.tsx'), 'utf8');
  assert.ok(mixedFile.includes('<Accent>{"accent typed"}</Accent>') && mixedFile.includes('{ title: "Tile typed", body: "Body one" }'), mixedFile);
  assert.deepEqual(errors, []);
});
