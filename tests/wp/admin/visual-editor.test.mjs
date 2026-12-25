// Run after cargo build and installing the admin's Playwright Chromium.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cp, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect as playwrightExpect, root, serveApp, signIn } from './serve-app.mjs';

// Each page switch mounts a new Gutenberg canvas. Use the same deadline for its
// contents as for the navigation actions, including when several editors open together.
const expect = playwrightExpect.configure({ timeout: 20000 });

test('edit several pages in one editor', { concurrency: true }, async (t) => {
  const temp = await mkdtemp(join(tmpdir(), 'sp-visual-editor-'));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const app = join(temp, 'project');
  await cp(join(root, 'tests/fixtures/visual-editor'), app, { recursive: true });
  const { url, browser } = await serveApp(t, app,
    "<?php add_filter('pre_http_request', static fn () => new WP_Error('offline'));");
  const setup = await browser.newContext();
  const login = await setup.newPage();
  await login.goto(url + '/');
  await signIn(login, 'admin');
  await login.locator('#wp-submit').click();
  await login.waitForURL(url + '/');
  const storageState = await setup.storageState();
  await setup.close();
  const ids = await (await fetch(url + '/wp-json/wp/v2/pages?per_page=20&_fields=id,link')).json();
  const home = ids.find(({ link }) => new URL(link).pathname === '/').id;

  /** Each case has its own editor. */
  async function editor(options = {}) {
    const context = await browser.newContext({ storageState, viewport: { width: 1440, height: 900 }, ...options });
    const page = await context.newPage();
    page.setDefaultTimeout(20000);
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(url + '/wp-admin/new/types/page/edit/' + home);
    const canvas = page.frameLocator('iframe[name="editor-canvas"]');
    const heading = canvas.locator('.opening h2');
    await expect(heading).toHaveText('Two days among the terns', { timeout: 40000 });
    return {
      page, canvas, heading, saturday: canvas.locator('.sessions h2'),
      button: (name) => page.getByRole('button', { name, exact: true }),
      async open(name) {
        await page.getByRole('button', { name: /^Pages/ }).click();
        await page.getByRole('menuitemradio', { name }).click();
      },
      async type(field, value) {
        await field.click();
        await field.fill(value);
        await field.press('Enter');
        await expect(field).toHaveText(value);
      },
      async close() {
        assert.deepEqual(errors, []);
        await context.close();
      },
    };
  }

  // These save nothing, so they can share the pages.
  await Promise.all([
    t.test('unsaved edits and one history cover every page, one by one and on the canvas', async () => {
      const { page, heading, saturday, button, open, type, close } = await editor();
      await type(heading, 'Terns and tides');
      await open(/Programme/);
      await expect(saturday).toHaveText('Saturday');
      await expect(page.getByRole('dialog')).toHaveCount(0);
      await type(saturday, 'Saturday on the marsh');
      await open(/Home/);
      await expect(heading).toHaveText('Terns and tides');
      // The last change was made on the other page, so Undo and Redo show it there.
      await button('Undo').click();
      await expect(saturday).toHaveText('Saturday');
      await button('Redo').click();
      await expect(saturday).toHaveText('Saturday on the marsh');

      await button('Show all pages').click();
      await expect(page.getByRole('button', { name: /^Edit (Home|Guides|Programme|Getting Here)$/ })).toHaveCount(4);
      const other = page.frameLocator('.spacepress-artboard iframe[title="Home"]');
      await expect(other.locator('.opening h2')).toHaveText('Terns and tides');
      await expect(page.locator('.spacepress-pages-canvas__label [aria-label="Unsaved changes"]')).toHaveCount(2);
      const boxes = await page.locator('.spacepress-pages-canvas > .editor-visual-editor, .spacepress-artboard').evaluateAll((all) => all.map((node) => node.getBoundingClientRect().height));
      assert.ok(boxes.length === 4 && boxes.every((height) => height > 200), `pages are ${boxes} px high`);
      await button('Edit Home').click();
      await expect(heading).toHaveText('Terns and tides');
      await button('Undo').click();
      await expect(saturday).toHaveText('Saturday');
      await button('Edit one page').click();
      await expect(saturday).toHaveText('Saturday');
      await close();
    }),

    t.test('a phone reaches every page action and the zoom controls cover no page', async () => {
      const { page, button, close } = await editor({ viewport: { width: 390, height: 780 } });
      const bar = page.getByRole('navigation', { name: 'Page editing' });
      const outside = await bar.getByRole('button').evaluateAll((all) => all.filter((node) => {
        const { left, right } = node.getBoundingClientRect();
        return left < 0 || right > window.innerWidth;
      }).map((node) => node.getAttribute('aria-label') ?? node.textContent));
      assert.deepEqual(outside, []);
      await button('Pages').click();
      await page.getByRole('menuitem', { name: 'Show all pages' }).click();
      const last = page.getByRole('button', { name: 'Edit Programme' });
      await last.scrollIntoViewIfNeeded();
      const zoom = await page.getByRole('group', { name: 'Zoom' }).boundingBox();
      const region = await page.locator('.spacepress-pages-canvas').boundingBox();
      assert.ok(region.y + region.height <= zoom.y, `pages end at ${region.y + region.height}, zoom starts at ${zoom.y}`);
      assert.ok(zoom.y + zoom.height <= 780);
      await last.click();
      await expect(page.frameLocator('iframe[name="editor-canvas"]').locator('.sessions h2')).toHaveText('Saturday');
      await button('Pages').click();
      await page.getByRole('menuitem', { name: 'Edit one page' }).click();
      await expect(page.getByRole('group', { name: 'Zoom' })).toHaveCount(0);
      await close();
    }),

    t.test('the preview shows unsaved text on every page and only follows links', async () => {
      const { page, canvas, heading, button, open, type, close } = await editor();
      await type(heading, 'Not saved yet');
      await open(/Guides/);
      // The first visit creates the editable React page before mounting its editor.
      await page.waitForURL(/sp_tsx_page/);
      const guide = canvas.locator('h1[data-sp-edit]');
      await expect(guide).toHaveText('People who know the marsh', { timeout: 40000 });
      await type(guide, 'Wardens of the marsh');
      await open(/Home/);
      await expect(heading).toHaveText('Not saved yet');
      const requests = [];
      page.on('request', (request) => { if (!['GET', 'HEAD'].includes(request.method())) requests.push(request.url()); });
      await button('View').click();
      await page.getByRole('menuitem', { name: 'Preview changes' }).click();
      const preview = page.getByRole('region', { name: 'Preview' });
      const frame = preview.frameLocator('iframe');
      await expect(preview.locator('iframe')).toHaveAttribute('sandbox', 'allow-same-origin');
      await expect(frame.locator('.opening h2')).toHaveText('Not saved yet');
      await frame.getByRole('link', { name: 'Guides', exact: true }).click();
      await expect(frame.locator('.plain h1')).toHaveText('Wardens of the marsh');
      await frame.getByRole('link', { name: 'Tern Island Field Days', exact: true }).click();
      await frame.getByRole('link', { name: 'See the programme', exact: true }).click();
      await expect(frame.locator('.sessions h2')).toHaveText('Saturday');
      await page.keyboard.press('Escape');
      await expect(preview).toHaveCount(0);
      await expect(heading).toHaveText('Not saved yet');
      assert.deepEqual(requests.filter((request) => !/admin-ajax|autosaves|batch/.test(request)), []);
      await close();
    }),

    t.test('a section written as a component can be restyled, moved and filled', async () => {
      const { page, canvas, button, close } = await editor();
      const order = () => canvas.locator('.is-root-container').evaluate((root) => Array.from(root.children, (block) => block.querySelector('section')?.className));
      const tools = page.getByRole('toolbar', { name: 'Block tools' });
      await canvas.locator('.note p').last().click();
      await page.keyboard.press('End');
      await page.keyboard.press('Enter');
      await page.keyboard.type('Pack a torch.');
      await expect(canvas.locator('.note p.wp-block-paragraph')).toHaveCount(2);
      await button('Document Overview').click();
      await page.getByRole('treegrid').getByRole('link', { name: 'Note', exact: true }).click();
      await page.getByRole('combobox', { name: 'Tone' }).click();
      await page.getByRole('option', { name: 'reed' }).click();
      await expect(canvas.locator('.note')).toHaveClass('note reed');
      await tools.getByRole('button', { name: 'Move up' }).click();
      await expect.poll(order).toEqual(['note reed', 'opening', 'sessions']);
      await expect(canvas.locator('.note p.wp-block-paragraph')).toHaveText([/ferry/, 'Pack a torch.']);
      for (let step = 0; step < 2; step++) await button('Undo').click();
      await expect.poll(order).toEqual(['opening', 'note marsh', 'sessions']);
      await close();
    }),
  ]);

  // One saves pages of the fixture, and puts them back. The others make pages of their own.
  await Promise.all([
    t.test('one page can be saved alone, and leaving asks about the rest', async () => {
      const { page, heading, saturday, button, open, type, close } = await editor();
      const panel = page.locator('.entities-saved-states__panel');
      const saveOnly = async (skip) => {
        await button('Save').click();
        await panel.getByRole('checkbox', { name: skip, exact: true }).uncheck();
        const written = page.waitForResponse((res) => res.request().method() === 'POST' && /wp\/v2\/pages\/\d+/.test(res.url()));
        await page.locator('.entities-saved-states__save-button').click();
        assert.equal((await written).status(), 200);
      };
      await type(heading, 'Leaving soon');
      await open(/Programme/);
      await expect(saturday).toHaveText('Saturday');
      await type(saturday, 'A longer Saturday');
      await page.goBack();
      await expect(heading).toHaveText('Leaving soon');
      // Saving the page that is out of sight neither moves the editor nor touches this one.
      await saveOnly('Home');
      await expect(heading).toHaveText('Leaving soon');
      assert.match(await (await fetch(url + '/programme/')).text(), /A longer Saturday/);
      assert.doesNotMatch(await (await fetch(url + '/')).text(), /Leaving soon/);
      await button('Undo').click();
      await expect(saturday).toHaveText('Saturday');
      await saveOnly('Home');

      await page.getByRole('link', { name: 'Go back' }).click();
      await expect(page.getByRole('dialog', { name: 'Save changes before leaving?' })).toBeVisible();
      await button('Discard changes').click();
      // The list has a preview canvas of its own, so look at where this went and not for a missing frame.
      await expect(page.getByRole('navigation', { name: 'Page editing' })).toHaveCount(0);
      assert.equal(new URL(page.url()).searchParams.get('p'), '/types/page/list/all');
      assert.equal(await page.evaluate(() => window.wp.data.select('core').__experimentalGetDirtyEntityRecords().length), 0);
      await close();
    }),

    t.test('changes to several pages are shared, previewed and published together', async () => {
      const { page, canvas, button, open, type, close } = await editor();
      const api = (options) => page.evaluate((given) => window.wp.apiFetch(given), options);
      const block = (text) => `<!-- wp:heading --><h2 class="wp-block-heading">${text}</h2><!-- /wp:heading -->`;
      const made = [];
      for (const title of ['Camping', 'Volunteers']) made.push(await api({ path: '/wp/v2/pages', method: 'POST', data: { title, status: 'publish', content: block(title + ' now') } }));
      const text = async (index) => (await (await fetch(made[index].link)).text());
      await page.goto(url + '/wp-admin/new/types/page/edit/' + made[0].id);
      const words = canvas.locator('h2.wp-block-heading');
      const write = async (from, to) => {
        await expect(words).toHaveText(from, { timeout: 40000 });
        await words.click();
        await page.keyboard.press('ControlOrMeta+a');
        await page.keyboard.type(to);
        await expect(words).toHaveText(to);
      };
      await write('Camping now', 'Camping in June');
      await open(/Volunteers/);
      await write('Volunteers now', 'Volunteers in June');
      await button('View').click();
      await page.getByRole('menuitem', { name: 'Share for review' }).click();
      const dialog = page.getByRole('dialog', { name: 'Share for review' });
      await expect(dialog.getByRole('listitem')).toHaveCount(2);
      await dialog.getByRole('textbox', { name: 'Name' }).fill('June');
      await dialog.getByRole('button', { name: 'Share', exact: true }).click();
      await expect(page.getByRole('heading', { name: 'June', exact: true })).toBeVisible();
      assert.equal(await page.evaluate(() => window.wp.data.select('core').__experimentalGetDirtyEntityRecords().length), 0);
      assert.match(await text(0), /Camping now/);
      const frame = page.frameLocator('iframe[title="Preview"]');
      await expect(frame.getByRole('heading', { name: 'Camping in June' })).toBeVisible();
      await button('Volunteers').click();
      await expect(frame.getByRole('heading', { name: 'Volunteers in June' })).toBeVisible();
      if (process.env.SP_VISUAL_SHOT) await page.screenshot({ path: process.env.SP_VISUAL_SHOT + '.review.png', animations: 'disabled' });
      // Someone saves one of the pages. Nothing can be published until it is shared again.
      const id = new URLSearchParams(new URL(page.url()).search).get('p').split('/').pop();
      await api({ path: '/wp/v2/pages/' + made[1].id, method: 'POST', data: { content: block('Volunteers, full') } });
      await button('Publish all changes').click();
      await expect(page.getByText('“Volunteers” has been saved since', { exact: false }).first()).toBeVisible();
      await expect(page.getByText('Saved by someone since.', { exact: false })).toHaveCount(1);
      await expect(button('Publish all changes')).toBeDisabled();
      if (process.env.SP_VISUAL_SHOT) await page.screenshot({ path: process.env.SP_VISUAL_SHOT + '.outdated.png', animations: 'disabled' });
      assert.match(await text(0), /Camping now/);
      await button('Close without publishing').click();
      await expect(page.getByText(/^Closed without publishing\. Shared by/)).toBeVisible();

      // Shared again from the page as it is now.
      await page.goto(url + '/wp-admin/new/types/page/edit/' + made[0].id);
      await write('Camping now', 'Camping in June');
      await open(/Volunteers/);
      await write('Volunteers, full', 'Volunteers in June');
      await button('View').click();
      await page.getByRole('menuitem', { name: 'Share for review' }).click();
      await dialog.getByRole('button', { name: 'Share', exact: true }).click();
      await expect(page.getByRole('heading', { name: 'Page changes', exact: true })).toBeVisible();
      assert.notEqual(new URLSearchParams(new URL(page.url()).search).get('p').split('/').pop(), id);
      // Someone else finds it in the menu of pages.
      await page.goto(url + '/wp-admin/new/types/page/edit/' + home);
      await expect(canvas.locator('.opening h2')).toBeVisible({ timeout: 40000 });
      await page.getByRole('button', { name: /^Pages/ }).click();
      await page.getByRole('menuitem', { name: /Page changes/ }).click();
      await expect(page.getByRole('heading', { name: 'Page changes', exact: true })).toBeVisible();
      await button('Publish all changes').click();
      await expect(page.getByText(/^Published\. Shared by/)).toBeVisible();
      assert.match(await text(0), /Camping in June/);
      assert.match(await text(1), /Volunteers in June/);
      await close();
    }),

    t.test('a page that a colleague saved meanwhile is not overwritten', async () => {
      // A page of its own, so that the other cases keep theirs.
      const { page, canvas, button, open, type, close } = await editor();
      const api = (options) => page.evaluate((given) => window.wp.apiFetch(given), options);
      const body = '<!-- wp:heading --><h2 class="wp-block-heading">Tide table</h2><!-- /wp:heading -->';
      const { id } = await api({ path: '/wp/v2/pages', method: 'POST', data: { title: 'Tides', status: 'publish', content: body } });
      await page.goto(url + '/wp-admin/new/types/page/edit/' + id);
      const tide = canvas.locator('h2.wp-block-heading');
      await expect(tide).toHaveText('Tide table', { timeout: 40000 });
      await tide.click();
      await page.keyboard.press('End');
      await page.keyboard.type(' for June');
      await open(/Programme/);
      await expect(canvas.locator('.sessions h2')).toBeVisible();
      const colleague = await browser.newContext({ storageState });
      const other = await colleague.newPage();
      await other.goto(url + '/wp-admin/new/types/page');
      await other.waitForFunction(() => window.wp?.apiFetch);
      await other.evaluate(({ id, content }) => window.wp.apiFetch({ path: '/wp/v2/pages/' + id, method: 'POST', data: { content } }), { id, content: body.replace('Tide table', 'Tide table, corrected') });
      await colleague.close();
      await open(/Tides/);
      await expect(tide).toHaveText('Tide table for June');
      const refused = page.waitForResponse((res) => res.request().method() === 'POST' && res.url().includes('/wp/v2/pages/' + id));
      await button('Save').click();
      assert.equal((await refused).status(), 409);
      await expect(page.getByText('This page has changed.', { exact: false }).first()).toBeVisible();
      await expect(tide).toHaveText('Tide table for June');
      assert.match((await api({ path: `/wp/v2/pages/${id}?context=edit&_fields=content` })).content.raw, /corrected/);
      await close();
    }),
  ]);
});
