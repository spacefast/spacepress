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
    await expect(page.locator('.studio-editor[data-live]')).toBeVisible();
    return {
      page, canvas, heading, saturday: canvas.locator('.sessions h2'),
      button: (name) => page.getByRole('button', { name, exact: true }),
      /** Opens another page from the outline. */
      async open(name) {
        const toggle = page.getByRole('button', { name: 'Pages and sections', exact: true });
        if (await toggle.getAttribute('aria-pressed') !== 'true') await toggle.click();
        await page.getByRole('navigation', { name: 'Pages and sections' }).getByRole('button', { name }).first().click();
      },
      /** The menu under the site's name. */
      async menu(name) {
        await page.getByRole('group', { name: 'Space', exact: true }).locator('[aria-haspopup]').click();
        await page.getByRole('menuitem', { name }).click();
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
      const other = page.frameLocator('.studio-board iframe[title="Home"]');
      await expect(other.locator('.opening h2')).toHaveText('Terns and tides');
      await expect(page.locator('.studio-board > header [aria-label="Unsaved changes"]')).toHaveCount(2);
      // Every page stands in one row from the same line, and is as tall as it is.
      const boxes = () => page.locator('.studio-board__sheet').evaluateAll((all) => all.map((node) => { const { top, bottom, right } = node.getBoundingClientRect(); return { top: Math.round(top), height: Math.round(bottom - top), right }; }));
      await expect.poll(async () => { const all = await boxes(); return all.length === 4 && new Set(all.map(({ top }) => top)).size === 1 && all.every(({ height, right }) => height > 80 && right <= 1440) && new Set(all.map(({ height }) => height)).size > 1; }).toBe(true);
      await button('Edit Home').click();
      await expect(heading).toHaveText('Terns and tides');
      // A React page that nobody has opened gets its document now. It comes into view all the same.
      await open(/Getting Here/);
      await page.waitForURL(/sp_tsx_page/);
      await expect(page.locator('.studio-board[data-active]')).toHaveAttribute('aria-label', 'Getting Here');
      await expect.poll(async () => { const { x } = await page.locator('.studio-board[data-active]').boundingBox(); return x > 0 && x < 260; }).toBe(true);
      await open(/Home/);
      await expect(heading).toHaveText('Terns and tides');
      await button('Undo').click();
      await expect(saturday).toHaveText('Saturday');
      await button('Edit one page').click();
      await expect(saturday).toHaveText('Saturday');
      await close();
    }),

    t.test('a phone reaches every page action and the settings of a block', async () => {
      const { page, canvas, button, menu, close } = await editor({ viewport: { width: 390, height: 780 } });
      const tools = page.getByRole('region', { name: 'Page tools' });
      const outside = await tools.getByRole('button').evaluateAll((all) => all.filter((node) => {
        const { left, right, bottom } = node.getBoundingClientRect();
        return left < 0 || right > window.innerWidth || bottom > 100;
      }).map((node) => node.getAttribute('aria-label') ?? node.textContent));
      assert.deepEqual(outside, []);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
      await canvas.locator('.note p').first().click();
      const settings = page.getByRole('complementary', { name: 'Selected block' });
      await button('Show settings').click();
      await expect(settings.getByRole('slider', { name: 'Size' })).toBeInViewport();
      // The settings leave the block itself in sight.
      await expect.poll(async () => {
        const [block, sheet] = await Promise.all([canvas.locator('.note p').first().boundingBox(), settings.boundingBox()]);
        return block.y >= 90 && block.y + block.height <= sheet.y;
      }).toBe(true);
      await button('Hide settings').click();
      await expect(settings.getByRole('slider', { name: 'Size' })).toBeHidden();
      await settings.getByRole('button', { name: 'Content', exact: true }).click();
      await menu('Show all pages');
      const last = page.getByRole('button', { name: 'Edit Programme' });
      await last.click();
      await expect(canvas.locator('.sessions h2')).toHaveText('Saturday');
      await menu('Edit one page');
      await expect(page.locator('.studio-board')).toHaveCount(1);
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
      // An unsaved page looks as the canvas has it. WordPress's own sheets, which the canvas turns off, stay off.
      const looks = (at) => at.evaluate((node) => { const style = getComputedStyle(node); const box = node.getBoundingClientRect(); return [style.margin, style.fontSize, style.lineHeight, Math.round(box.width)]; });
      const intro = await looks(canvas.locator('.opening p'));
      const requests = [];
      page.on('request', (request) => { if (!['GET', 'HEAD'].includes(request.method())) requests.push(request.url()); });
      await button('Preview').click();
      const preview = page.getByRole('region', { name: 'Preview' });
      const frame = preview.frameLocator('iframe');
      await expect(preview.locator('iframe')).toHaveAttribute('sandbox', 'allow-same-origin');
      await expect(frame.locator('.opening h2')).toHaveText('Not saved yet');
      assert.equal(await frame.locator('#common-css').count(), 0);
      // The frame shows its text before its stylesheet has loaded.
      await expect.poll(async () => (await looks(frame.locator('.opening p'))).slice(0, 3)).toEqual(intro.slice(0, 3));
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
      const settings = page.getByRole('complementary', { name: 'Selected block' });
      await canvas.locator('.note p').last().click();
      await page.keyboard.press('End');
      await page.keyboard.press('Enter');
      await page.keyboard.type('Pack a torch.');
      await expect(canvas.locator('.note p.wp-block-paragraph')).toHaveCount(2);
      await settings.getByRole('button', { name: 'Note', exact: true }).click();
      await settings.getByRole('group', { name: 'Tone' }).getByRole('button', { name: 'reed' }).click();
      await expect(canvas.locator('.note')).toHaveClass('note reed');
      await settings.getByRole('button', { name: 'Move up' }).click();
      await expect.poll(order).toEqual(['note reed', 'opening', 'sessions']);
      await expect(canvas.locator('.note p.wp-block-paragraph')).toHaveText([/ferry/, 'Pack a torch.']);
      for (let step = 0; step < 2; step++) await button('Undo').click();
      await expect.poll(order).toEqual(['opening', 'note marsh', 'sessions']);
      // The section can look different without a change to its code.
      await settings.getByRole('slider', { name: 'Corners' }).fill('30');
      await expect(canvas.locator('.note')).toHaveCSS('border-radius', '30px');
      await settings.getByRole('slider', { name: 'Sides' }).fill('72');
      await expect(canvas.locator('.note')).toHaveCSS('padding-left', '72px');
      await button('Reset Style').click();
      await expect(canvas.locator('.note')).toHaveCSS('padding-left', '40px');
      await expect(canvas.locator('.note')).not.toHaveAttribute('style');
      // The sheet ends where the page does, also after the page gets shorter.
      const ends = () => page.evaluate(() => {
        const frame = document.querySelector('iframe[name="editor-canvas"]');
        const { defaultView, documentElement } = frame.contentDocument;
        return frame.offsetHeight - Math.round(documentElement.querySelector('footer').getBoundingClientRect().bottom + defaultView.scrollY);
      });
      const gaps = async () => {
        for (const gap of ['200', '0', '120']) {
          await settings.getByRole('slider', { name: 'Gap below' }).fill(gap);
          await expect(canvas.locator('.note')).toHaveCSS('margin-bottom', gap + 'px');
          await expect.poll(ends).toBe(0);
        }
      };
      await gaps();
      // Some sites make the page as tall as the window.
      await page.evaluate(() => {
        const { head } = document.querySelector('iframe[name="editor-canvas"]').contentDocument;
        head.append(Object.assign(document.createElement('style'), { textContent: 'html, body.editor-styles-wrapper { height: 100% !important }' }));
      });
      await gaps();
      // A picture of a component is chosen and described beside the page, not in a box over it.
      await canvas.locator('.opening img').click();
      await button('Replace').click();
      await settings.locator('.studio-pictures li button').first().click();
      await button('Back').click();
      await settings.getByRole('textbox', { name: 'Describe' }).fill('Terns at dusk');
      await expect(canvas.locator('.opening img')).toHaveAttribute('alt', 'Terns at dusk');
      await close();
    }),
  ]);

  // One saves pages of the fixture, and puts them back. The others make pages of their own.
  await Promise.all([
    t.test('one page can be saved alone, and leaving asks about the rest', async () => {
      const { page, heading, saturday, button, open, menu, type, close } = await editor();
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
      // Gutenberg's own tools save for visitors, one page at a time if someone wants that. Saving the
      // page that is out of sight neither moves the editor nor touches this one.
      await menu('Editing tools');
      await saveOnly('Home');
      await expect(heading).toHaveText('Leaving soon');
      assert.match(await (await fetch(url + '/programme/')).text(), /A longer Saturday/);
      assert.doesNotMatch(await (await fetch(url + '/')).text(), /Leaving soon/);
      await button('Undo').click();
      await expect(saturday).toHaveText('Saturday');
      await saveOnly('Home');
      await button('Close editing tools').click();
      await expect(button('Save Version')).toBeEnabled();

      await page.getByRole('link', { name: 'Go back' }).click();
      await expect(page.getByRole('dialog', { name: 'Save changes before leaving?' })).toBeVisible();
      await button('Discard changes').click();
      // The list has a preview canvas of its own, so look at where this went and not for a missing frame.
      await expect(page.getByRole('region', { name: 'Page tools' })).toHaveCount(0);
      assert.equal(new URL(page.url()).searchParams.get('p'), '/types/page/list/all');
      assert.equal(await page.evaluate(() => window.wp.data.select('core').__experimentalGetDirtyEntityRecords().length), 0);
      await close();
    }),

    t.test('changes to several pages are shared, previewed and published together', async () => {
      const { page, canvas, button, open, menu, close } = await editor();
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
      // Keep any browser transition over the new page long enough to catch a blocked first click.
      const animation = await page.addStyleTag({ content: '::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation-duration: 2s !important; }' });
      await open(/Volunteers/);
      await write('Volunteers now', 'Volunteers in June');
      await animation.evaluate((style) => style.remove());
      await menu('Share for review');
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
      await menu('Share for review');
      await dialog.getByRole('button', { name: 'Share', exact: true }).click();
      await expect(page.getByRole('heading', { name: 'Page changes', exact: true })).toBeVisible();
      assert.notEqual(new URLSearchParams(new URL(page.url()).search).get('p').split('/').pop(), id);
      // Someone else finds it in the menu of pages.
      await page.goto(url + '/wp-admin/new/types/page/edit/' + home);
      await expect(canvas.locator('.opening h2')).toBeVisible({ timeout: 40000 });
      await menu(/Page changes/);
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
      // The text is on the canvas and in the record before the editor moves on.
      await expect(tide).toHaveText('Tide table for June');
      await expect.poll(() => page.evaluate((page_id) => window.wp.data.select('core').hasEditsForEntityRecord('postType', 'page', page_id), id)).toBe(true);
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
      await button('Save Version').click();
      assert.equal((await refused).status(), 409);
      await expect(page.getByText('This page has changed.', { exact: false }).first()).toBeVisible();
      await expect(tide).toHaveText('Tide table for June');
      await expect(button('Save Version')).toBeEnabled();
      assert.match((await api({ path: `/wp/v2/pages/${id}?context=edit&_fields=content` })).content.raw, /corrected/);
      await close();
    }),
  ]);

  await t.test('a version is private until it is published, also after a reload and an unrelated save', async () => {
    const { page, canvas, button, open, close } = await editor();
    const api = (options) => page.evaluate((given) => window.wp.apiFetch(given), options);
    const group = (title, text, color) => `<!-- wp:group {"style":{"color":{"background":"${color}"}},"layout":{"type":"default"}} --><div class="wp-block-group has-background" style="background-color:${color}"><!-- wp:heading --><h2 class="wp-block-heading">${title}</h2><!-- /wp:heading --><!-- wp:paragraph --><p>${text}</p><!-- /wp:paragraph --></div><!-- /wp:group -->`;
    const { id, link } = await api({ path: '/wp/v2/pages', method: 'POST', data: { title: 'Harbor', status: 'publish',
      content: group('First', 'The first section.', '#dfe8e1') + group('Second', 'The second section.', '#f2b84b') } });
    const other = await api({ path: '/wp/v2/pages', method: 'POST', data: { title: 'Pier', status: 'publish', content: group('Lamps', 'Six of them.', '#dfe8e1') } });
    const edit = async (page_id) => {
      await page.goto(url + '/wp-admin/new/types/page/edit/' + page_id);
      await expect(page.locator('.studio-editor[data-live]')).toBeVisible({ timeout: 40000 });
    };
    const visitor = async (address = link) => (await fetch(address)).text();
    const settings = page.getByRole('complementary', { name: 'Selected block' });
    const sections = canvas.locator('.wp-block-group');
    const order = () => canvas.locator('h2.wp-block-heading').allTextContents();
    const version = page.getByRole('button', { name: /^Version \d+, / });
    await edit(id);

    // The second section is dragged over the first.
    await sections.nth(1).locator('h2').click();
    await settings.getByRole('button', { name: 'Section', exact: true }).click();
    const handle = await button('Drag to move').boundingBox();
    const first = await sections.nth(0).boundingBox();
    await page.mouse.move(handle.x + 8, handle.y + 8);
    await page.mouse.down();
    await page.mouse.move(first.x + 80, first.y + 40, { steps: 12 });
    await expect(async () => {
      await page.mouse.move(first.x + 80 + Math.random() * 4, first.y + 8);
      await expect(page.locator('.studio-drop')).toBeVisible({ timeout: 300 });
      assert.equal(await page.evaluate(() => window.wp.data.select('core/block-editor').getBlockInsertionPoint().index), 0);
    }).toPass({ timeout: 10000 });
    await page.mouse.up();
    await expect.poll(order).toEqual(['Second', 'First']);

    // Its looks, a new text below, and the way back.
    await settings.getByRole('slider', { name: 'Corners' }).fill('24');
    await expect(sections.nth(0)).toHaveCSS('border-radius', '24px');
    await button('Undo').click();
    await expect(sections.nth(0)).toHaveCSS('border-radius', '0px');
    await button('Redo').click();
    await sections.nth(0).locator('p.wp-block-paragraph').click();
    await settings.getByRole('group', { name: 'Align' }).getByRole('button', { name: 'Center' }).click();
    await settings.getByRole('group', { name: 'Words' }).getByRole('button', { name: 'Bold' }).click();
    const changed = sections.nth(0).locator('p.wp-block-paragraph').first();
    await button('Add icon').click();
    await button('★').click();
    await expect(changed).toHaveText('★ The second section.');
    await button('Remove icon').click();
    await expect(changed.locator('strong')).toHaveText('The second section.');
    await expect(changed).toHaveText('The second section.');
    await button('Add below').click();
    await page.getByRole('menuitem', { name: 'Text', exact: true }).click();
    const added = sections.nth(0).locator('p.wp-block-paragraph').nth(1);
    // Gutenberg can keep the focus on the page's body, with the caret in the block.
    await expect.poll(() => added.evaluate((node) => window.parent.document.activeElement === window.frameElement && node.contains(document.getSelection().anchorNode))).toBe(true);
    await page.keyboard.type('Seats are free.');
    await expect(added).toHaveText('Seats are free.');
    await open(/^Pier/);
    const lamps = canvas.locator('h2.wp-block-heading');
    await expect(lamps).toHaveText('Lamps');
    await lamps.click();
    await page.keyboard.press('End');
    await page.keyboard.type(' at night');

    await button('Save Version').click();
    await expect(page.getByText(/^Saved Version \d+\./).first()).toBeVisible();
    await expect(version).toHaveAccessibleName(/Saved, not published/);
    assert.equal(await page.evaluate(() => window.wp.data.select('core').__experimentalGetDirtyEntityRecords().length), 0);
    assert.doesNotMatch(await visitor(), /Seats are free/);
    assert.doesNotMatch(await visitor(other.link), /at night/);

    await edit(id);
    await expect.poll(order).toEqual(['Second', 'First']);
    await expect(added).toHaveText('Seats are free.');
    await expect(button('Undo')).toBeDisabled();
    // The settings of the page are saved alone. The version's text does not go with them.
    await page.evaluate((page_id) => {
      const { editEntityRecord, saveEditedEntityRecord } = window.wp.data.dispatch('core');
      return Promise.resolve(editEntityRecord('postType', 'page', page_id, { menu_order: 7 })).then(() => saveEditedEntityRecord('postType', 'page', page_id)).then(() => null);
    }, id);
    assert.equal((await (await fetch(`${url}/wp-json/wp/v2/pages/${id}?_fields=menu_order`)).json()).menu_order, 7);
    assert.doesNotMatch(await visitor(), /Seats are free/);
    await edit(id);
    await expect(added).toHaveText('Seats are free.');

    // A colleague saves a version of their own. Publishing asks to look at it first.
    const number = Number(/\d+/.exec(await version.textContent())[0]);
    const { id: theirs } = await api({ path: '/spacepress-admin/v1/reviews', method: 'POST', data: { version: true } });
    await api({ path: '/wp/v2/pages/' + other.id, method: 'POST', data: { title: 'Pier, theirs', sp_review: theirs } });
    await api({ path: `/spacepress-admin/v1/reviews/${theirs}/seal`, method: 'POST', data: { count: 1 } });
    const publish = async () => {
      await button('More ways to save').click();
      await page.getByRole('menuitem', { name: `Publish Version ${number}`, exact: true }).click();
    };
    await publish();
    await expect(page.getByText(`Version ${number + 1} was saved by`, { exact: false }).first()).toBeVisible();
    assert.doesNotMatch(await visitor(), /Seats are free/);
    await publish();
    await expect(page.getByText(`Version ${number} is live`, { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: `Version ${number}, What visitors see` })).toBeVisible();
    const live = await visitor();
    assert.match(live, /Seats are free/);
    assert.match(live, /border-radius:24px/);
    assert.match(live, /<strong>The second section\.<\/strong>/);
    assert.ok(live.indexOf('Second') < live.indexOf('First'));
    assert.match(await visitor(other.link), /Lamps at night/);
    // Each page has a WordPress revision of its own.
    assert.match((await api({ path: `/wp/v2/pages/${id}/revisions?context=edit&_fields=content` }))[0].content.raw, /Seats are free/);
    await close();
  });
});
