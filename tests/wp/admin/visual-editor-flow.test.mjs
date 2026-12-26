// Moving, place, names, pictures and recovery in the visual editor, with real input events.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { expect as playwrightExpect } from './serve-app.mjs';
import { openStudio, paragraph, PHONE, picture, section } from './studio.mjs';

const expect = playwrightExpect.configure({ timeout: 20000 });

test('work on pages in the visual editor', { concurrency: true }, async (t) => {
  // A test names another build with a header, as a deploy would.
  const { pageWith, finger, editor, url, browser, storageState } = await openStudio(t,
    "$GLOBALS['SPACEFAST_SPACEPRESS_CONTEXT']['version_id'] = $_SERVER['HTTP_X_TEST_BUILD'] ?? 'build-A';");

  await Promise.all([
    t.test('a React editor link goes back to the public page on first open and reopen', async () => {
      const context = await browser.newContext({ storageState });
      try {
        const page = await context.newPage();
        const canvas = page.frameLocator('iframe[name="editor-canvas"]');
        const launch = url + '/wp-admin/new/edit-page/guides/?return=%2Fguides%2F';
        const back = page.getByRole('button', { name: 'Back to page', exact: true });
        for (const visit of ['first', 'repeat']) {
          await page.goto(launch);
          await expect(canvas.locator('h1[data-sp-edit]')).toHaveText('People who know the marsh');
          await expect(back, visit).toBeVisible();
          await back.click();
          await page.waitForURL(url + '/guides/');
          await expect(page.locator('h1')).toHaveText('People who know the marsh');
        }
        // Opening from within the admin has no public-page return destination.
        await page.goto(url + '/wp-admin/new/edit-page/guides/');
        await expect(canvas.locator('h1[data-sp-edit]')).toHaveText('People who know the marsh');
        await expect(back).toHaveCount(0);
      } finally {
        await context.close();
      }
    }),

    t.test('a click does not move the page, and a page alone stands in the middle', async () => {
      const { page, canvas, settings, close } = await pageWith(section('First', 'One.') + section('Second', 'Two.'), { viewport: { width: 1120, height: 630 } });
      const sheet = page.locator('.studio-board__sheet');
      const middle = async () => { const { x, width } = await sheet.boundingBox(); return Math.round(x + width / 2); };
      assert.equal(await middle(), 560);
      const heading = canvas.locator('h2.wp-block-heading').first();
      const before = await heading.boundingBox();
      // A double-click finds the same word twice.
      await heading.dblclick({ position: { x: 20, y: 10 } });
      await expect(settings).toBeVisible();
      assert.deepEqual(await heading.boundingBox(), before);
      assert.equal(await heading.evaluate(() => document.getSelection().toString().trim()), 'First');
      await close();
    }),

    t.test('a swipe over the editor scrolls the canvas and a pinch stays under the fingers', async () => {
      const content = Array.from({ length: 20 }, (_, i) => section('Island ' + i, 'An afternoon on the marsh.')).join('');
      const { page, canvas, close, dirty } = await pageWith(content, { ...PHONE, isMobile: true });
      const stage = page.locator('.studio-stage');
      const touch = await finger(page);
      const heading = canvas.locator('h2.wp-block-heading').first();
      await heading.tap();
      await expect(page.getByRole('complementary', { name: 'Selected block' })).toBeVisible();
      await touch.down(190, 450);
      for (let i = 1; i <= 12; i++) await touch.move(190, 450 - i * 18);
      await touch.up();
      await expect.poll(() => stage.evaluate((s) => s.scrollTop)).toBeGreaterThan(150);
      // Let native momentum finish before marking a spot on the page.
      await expect.poll(() => stage.evaluate(async (s) => {
        const y = s.scrollTop;
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        return y === s.scrollTop && y > 150;
      })).toBe(true);
      const sheet = page.locator('.studio-editor');
      const before = await sheet.boundingBox();
      const pinch = async (from, to) => {
        await touch.down(195 - from, 320, { x: 195 + from, y: 320 });
        for (let i = 1; i <= 10; i++) {
          const d = from + (to - from) * i / 10;
          await touch.move(195 - d, 320, { x: 195 + d, y: 320 });
        }
        await touch.up();
      };
      await pinch(50, 90);
      await expect.poll(async () => (await sheet.boundingBox()).width / before.width).toBeGreaterThan(1.65);
      const after = await sheet.boundingBox();
      const ratio = after.width / before.width;
      assert.ok(Math.abs(after.y + (320 - before.y) * ratio - 320) < 4);
      assert.ok(Math.abs(after.x + (195 - before.x) * ratio - 195) < 4);
      assert.equal(await page.evaluate(() => window.visualViewport.scale), 1);
      await pinch(140, 22);
      const edit = page.getByRole('button', { name: /^Edit Notes / });
      await expect(edit).toBeVisible();
      await edit.tap();
      await expect(edit).toHaveCount(0);
      assert.equal(await dirty(), 0);
      await close();
    }),

    t.test('opening the outline on a portrait tablet leaves the page editable', async () => {
      const { page, button, heading, close } = await editor({ viewport: { width: 820, height: 1180 }, hasTouch: true });
      await button('Pages and sections').tap();
      const outline = page.getByRole('navigation', { name: 'Pages and sections' });
      await expect(outline).toBeVisible();
      await button('Pages and sections').tap();
      const bounds = () => page.locator('.studio-editor').boundingBox();
      await expect.poll(async () => (await bounds()).width).toBeCloseTo(796, 0);
      await button('Zoom in').tap();
      await page.setViewportSize({ width: 320, height: 700 });
      await expect.poll(async () => (await bounds()).width).toBeCloseTo(296, 0);
      await expect.poll(() => page.locator('.studio-stage').evaluate((stage) => stage.scrollWidth)).toBe(320);
      await page.setViewportSize({ width: 820, height: 1180 });
      await expect.poll(async () => (await bounds()).width).toBeCloseTo(796, 0);
      await button('Pages and sections').tap();
      await expect(outline).toBeVisible();
      await heading.tap();
      await expect(outline).toHaveCount(0);
      await expect(page.getByRole('complementary', { name: 'Selected block' })).toBeVisible();
      await close();
    }),

    t.test('a block moves with a mouse, a finger or the keyboard, and Escape leaves it', async () => {
      const content = section('One', 'First.') + section('Two', 'Second.') + section('Three', 'Third.');
      for (const kind of ['mouse', 'touch', 'keys']) {
        const { page, canvas, button, settings, titles, close } = await pageWith(content, kind === 'touch' ? PHONE : {});
        await canvas.locator('h2.wp-block-heading').nth(2).click();
        await settings.getByRole('button', { name: 'Section', exact: true }).click();
        const handle = button('Drag to move');
        await expect(handle).toBeVisible();
        const touch = kind === 'touch' ? await finger(page) : null;
        const drag = async (drop) => {
          // The page can still be on its way to where the block is in sight.
          let at = await handle.boundingBox();
          await expect.poll(async () => { const last = at; at = await handle.boundingBox(); return at.x === last.x && at.y === last.y; }).toBe(true);
          const [x, y] = [at.x + at.width / 2, at.y + at.height / 2];
          const to = await canvas.locator('h2.wp-block-heading').first().boundingBox();
          const step = (share) => [x + 20 * share, y + (to.y - 10 - y) * share];
          await (touch ? touch.down(x, y) : page.mouse.move(x, y).then(() => page.mouse.down()));
          if (touch) {
            // Lifting a block from its dock must not edge-scroll away from the destination.
            await touch.move(x, y - 10);
            await expect(page.locator('.studio-chip')).toBeVisible();
            await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
            assert.equal((await canvas.locator('h2.wp-block-heading').first().boundingBox()).y, to.y);
          }
          for (let i = 1; i <= 10; i++) await (touch ? touch.move(...step(i / 10)) : page.mouse.move(...step(i / 10)));
          await expect(page.locator('.studio-chip')).toHaveText(/Before “One”/);
          await expect(page.locator('.studio-drop')).toBeVisible();
          if (!drop) await page.keyboard.press('Escape');
          await (touch ? touch.up() : page.mouse.up());
        };
        if (kind === 'keys') {
          await handle.focus();
          await page.keyboard.press('Enter');
          await page.keyboard.press('ArrowUp');
          await expect(page.locator('#a11y-speak-assertive')).toHaveText(/Before “Two”/);
          await page.keyboard.press('Escape');
          await expect(page.locator('.studio-drop')).toHaveCount(0);
          assert.deepEqual(await titles(), ['One', 'Two', 'Three']);
          await expect(handle).toBeFocused();
          await page.keyboard.press('Enter');
          await page.keyboard.press('ArrowUp');
          await page.keyboard.press('ArrowUp');
          await page.keyboard.press('Enter');
          await expect(handle).toBeFocused();
        } else {
          await drag(false);
          await expect(page.locator('.studio-drop, .studio-chip')).toHaveCount(0);
          assert.deepEqual(await titles(), ['One', 'Two', 'Three']);
          await drag(true);
        }
        await expect.poll(titles).toEqual(['Three', 'One', 'Two']);
        await button('Undo').click();
        await expect.poll(titles).toEqual(['One', 'Two', 'Three']);
        await close();
      }
    }),

    t.test('on a phone the list of pages goes away once it has been used', async () => {
      const { page, canvas, outline, toggle, button, close } = await pageWith(section('First', 'One.'), PHONE);
      await toggle();
      const search = outline.getByRole('searchbox');
      await search.fill('/not-a-page');
      await expect(outline.getByRole('status')).toHaveText('No matches in these pages.');
      await search.fill('/programme');
      await expect(outline.getByRole('button')).toHaveCount(1);
      await outline.getByRole('button', { name: 'Programme' }).click();
      await expect(canvas.locator('.sessions h2')).toHaveText('Saturday');
      await expect(outline).toHaveCount(0);
      await toggle();
      await expect(outline.locator(':focus')).toHaveCount(1);
      await page.keyboard.press('Escape');
      await expect(outline).toHaveCount(0);
      await expect(button('Pages and sections')).toBeFocused();
      await close();
    }),
  ]);

  await Promise.all([
    t.test('Edit lands on the page and the part that the preview shows, and Escape goes back', async () => {
      const long = ['Alder', 'Birch', 'Cedar', 'Dogwood', 'Elm'].map((name) => section(name, 'A tree by the water. '.repeat(20))).join('');
      const { page, canvas, button, preview, live, title, close } = await pageWith(long);
      const frame = preview.frameLocator('iframe');
      const stage = page.locator('.studio-stage');
      const under = async (locator) => Math.round((await locator.boundingBox()).y);
      await button('Preview').click();
      await expect(frame.getByRole('heading', { name: 'Cedar' })).toBeVisible();
      await frame.getByRole('heading', { name: 'Cedar' }).evaluate((node) => window.scrollTo(0, node.getBoundingClientRect().top + window.scrollY));
      await button('Edit').click();
      await live();
      // Right below the header, as it was at the top of the preview.
      await expect.poll(() => under(canvas.getByText('Cedar', { exact: true }))).toBeLessThan(120);
      assert.ok(await under(canvas.getByText('Cedar', { exact: true })) >= 40);

      // From page to page by its links, and then Edit.
      await button('Preview').click();
      await frame.getByRole('link', { name: 'Guides', exact: true }).click();
      await expect(frame.locator('.plain h1')).toHaveText('People who know the marsh');
      await frame.getByRole('link', { name: 'Tern Island Field Days', exact: true }).click();
      await frame.getByRole('link', { name: 'See the programme', exact: true }).click();
      await expect(frame.locator('.sessions h2')).toHaveText('Saturday');
      await button('Edit').click();
      await expect(canvas.locator('.sessions h2')).toHaveText('Saturday');
      await live();
      await expect(page.locator('.studio-board')).toHaveAttribute('aria-label', 'Programme');

      // Escape goes back to what was being edited, also after following links.
      await page.goBack();
      await expect(canvas.getByText('Cedar', { exact: true })).toBeVisible();
      await live();
      await canvas.getByText('Dogwood', { exact: true }).click();
      await expect.poll(() => page.evaluate(() => !!window.wp.data.select('core/block-editor').getSelectedBlockClientId())).toBe(true);
      await page.waitForTimeout(500); // A click moves the page after a second one could have come.
      const top = await stage.evaluate((node) => node.scrollTop);
      await button('Preview').click();
      await frame.getByRole('link', { name: 'Guides', exact: true }).click();
      await expect(frame.locator('.plain h1')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(preview).toHaveCount(0);
      assert.equal(await stage.evaluate((node) => node.scrollTop), top);
      assert.equal(await page.locator('.studio-board').getAttribute('aria-label'), title);
      assert.equal(await page.evaluate(() => { const blocks = window.wp.data.select('core/block-editor'); return String(blocks.getSelectedBlock().attributes.content); }), 'Dogwood');
      await close();
    }),

    t.test('a page keeps its place and its selection while others are open, small or zoomed', async () => {
      const long = ['Alder', 'Birch', 'Cedar', 'Dogwood', 'Elm'].map((name) => section(name, 'A tree by the water. '.repeat(20))).join('');
      const { page, canvas, button, outline, toggle, live, title, settings, close } = await pageWith(long);
      const birch = canvas.getByText('Dogwood', { exact: true });
      await birch.click();
      await page.keyboard.press('End');
      await page.waitForTimeout(500);
      const y = (await birch.boundingBox()).y;
      await toggle();
      await outline.getByRole('button', { name: 'Programme' }).click();
      await expect(canvas.locator('.sessions h2')).toHaveText('Saturday');
      await live();
      await outline.getByRole('button', { name: title, exact: true }).click();
      await expect(birch).toBeVisible();
      await live();
      await toggle();
      const near = async () => Math.abs((await birch.boundingBox()).y - y) < 40;
      await expect.poll(near).toBe(true);
      // The caret is where it was, so typing goes on there.
      await expect(settings.getByRole('navigation')).toContainText('Heading');
      await expect.poll(() => page.evaluate(() => window.wp.data.select('core/block-editor').getSelectionStart().offset)).toBe('Dogwood'.length);
      await button('Show all pages').click();
      await expect(page.locator('.studio-board').nth(1)).toBeVisible();
      await button('Edit one page').click();
      await expect(page.locator('.studio-board')).toHaveCount(1);
      await expect.poll(near).toBe(true);
      await button('Zoom in').click();
      await expect(birch).toBeInViewport();
      await close();
    }),

    t.test('a press and text that come before the editor are not lost', async () => {
      const { page, canvas, go, close, outline, toggle } = await pageWith(section('Tide', 'Low water at noon.'), { viewport: { width: 1120, height: 630 } });
      const text = canvas.locator('p.wp-block-paragraph');
      const { x, y, width, height } = await text.boundingBox();
      // Holds the page's layout back, so that only its picture is there for a while.
      let release;
      const held = new Promise((resolve) => { release = resolve; });
      await page.route('**/page-canvas/**', async (route) => { await held; await route.continue(); });
      const opened = go();
      const copy = page.frameLocator('.studio-board[data-active] iframe');
      await expect(copy.locator('p.wp-block-paragraph')).toHaveText('Low water at noon.');
      await page.mouse.click(x + width - 1, y + height / 2);
      await page.keyboard.type(' Bring boots');
      await expect(page.locator('.studio-editor[data-live]')).toHaveCount(0);
      release();
      await opened;
      await expect(text).toContainText('Bring boots');
      await page.keyboard.type(', and a hat');
      await expect(text).toContainText('Bring boots, and a hat');
      await page.unroute('**/page-canvas/**');

      // A component's own text too, on a page that someone just went to.
      await toggle();
      await outline.getByRole('button', { name: 'Programme' }).click();
      await expect(canvas.locator('.sessions h2')).toBeVisible();
      await canvas.locator('.sessions h2').click();
      await page.keyboard.type('1');
      await expect(canvas.locator('.sessions h2')).toContainText('1');
      await close();
    }),

    t.test('sections go by their own words, also where several are alike', async () => {
      const { page, canvas, outline, toggle, settings, close } = await pageWith(section('First', 'One.') + picture('/marsh.svg', 'A marsh') + paragraph('Only text here'));
      await toggle();
      await expect(outline.locator('ul ul').getByRole('button')).toHaveText(['Header', 'First', 'A marsh', 'Only text here', 'Footer']);
      await outline.getByRole('button', { name: 'Crew' }).click();
      await page.waitForURL(/sp_tsx_page/);
      await expect(outline.locator('ul ul').getByRole('button')).toHaveText(['Header', 'The crew', 'Ida Holm', 'Piet Vos', 'Noor Bakker', 'The boat home', 'Footer'], { timeout: 40000 });
      // The list beside the page names them once and tells them apart.
      await expect(settings.getByRole('list', { name: 'Page sections' }).getByRole('button')).toHaveText(['The crewThey live on the island all summer.', 'Ida HolmCounts the nests', 'Piet VosRuns the ferry', 'Noor BakkerCooks the supper', 'The boat homeThe last boat leaves at ten.']);
      await canvas.locator('h3').nth(1).click();
      await expect(settings.locator('.studio-trail li')).toHaveText(['Crew', 'Piet Vos', 'Heading']);
      await settings.getByRole('button', { name: 'Piet Vos' }).click();
      await expect(settings.getByRole('textbox', { name: 'Paragraph', exact: true })).toHaveValue('Runs the ferry');
      await close();
    }),

    t.test('a new picture asks about the description of the old one', async () => {
      const { page, canvas, button, settings, outline, toggle, close } = await pageWith(picture('/marsh.svg', 'Our own words') + picture('/lantern.svg', ''));
      const ask = page.getByRole('group', { name: 'Description of the new picture' });
      // Gutenberg puts a label of its own on a picture without a description.
      const described = (nth) => page.evaluate((at) => String(window.wp.data.select('core/block-editor').getBlocks()[at].attributes.alt ?? ''), nth);
      const image = (nth) => canvas.locator('figure img').nth(nth);
      const swap = async (nth, name) => {
        await image(nth).click();
        await button('Replace').click();
        await settings.locator('.studio-pictures li button').filter({ has: page.locator(`img[src*="${name}"]`) }).first().click();
        await expect(image(nth)).toHaveAttribute('src', new RegExp(name));
      };
      await swap(0, 'lantern');
      // Neither kept in silence nor thrown away.
      await expect(ask).toContainText('“Our own words” was written for the picture before this one.');
      await ask.getByRole('button', { name: 'Clear it' }).click();
      await expect.poll(() => described(0)).toBe('');
      await expect(ask).toHaveCount(0);
      await button('Undo').click();
      await expect.poll(() => described(0)).toBe('Our own words');
      await button('Back').click();
      // A picture without a description is decoration, and stays that until someone says otherwise.
      await swap(1, 'marsh');
      await expect.poll(() => described(1)).toBe('');
      await expect(ask).toContainText('had no description');
      await ask.getByRole('button', { name: 'Leave it empty' }).click();
      await expect(ask).toHaveCount(0);

      // So does a picture that a React page draws. It and its description are one step to undo.
      await toggle();
      await outline.getByRole('button', { name: 'Crew' }).click();
      await page.waitForURL(/sp_tsx_page/);
      const face = canvas.locator('article img').first();
      await expect(face).toHaveAttribute('data-sp-edit-media', /.+/, { timeout: 40000 });
      await face.click();
      await button('Replace').click();
      await settings.locator('.studio-pictures li button').filter({ has: page.locator('img[src*="lantern"]') }).first().click();
      await expect(face).toHaveAttribute('src', /lantern/);
      await expect(ask).toContainText('“Ida at the hide” was written for the picture before this one.');
      await ask.getByRole('button', { name: 'Keep it' }).click();
      await expect(face).toHaveAttribute('alt', 'Ida at the hide');
      await close();
    }),
  ]);

  await Promise.all([
    t.test('unsaved changes to several pages come back after a crash, and nothing is sent', async () => {
      const { page, canvas, button, outline, toggle, write, notice, live, dirty, visitor, title, close } = await pageWith(section('Tent', 'Dry.'));
      const text = canvas.locator('p.wp-block-paragraph');
      await write(text, ' Mostly.');
      await toggle();
      await outline.getByRole('button', { name: 'Getting Here' }).click();
      await page.waitForURL(/sp_tsx_page/);
      const heading = canvas.locator('h1[data-sp-edit]');
      await expect(heading).toHaveText('Getting here', { timeout: 40000 });
      await live();
      await heading.click();
      await heading.fill('How to get here');
      await page.keyboard.press('Enter');
      const kept = () => page.evaluate(() => Object.entries(sessionStorage).filter(([key]) => key.startsWith('wp-autosave-spacepress-pages')).map(([, value]) => JSON.parse(value).records.length));
      await expect.poll(kept).toEqual([2]);
      const writes = [];
      page.on('request', (request) => { if (!['GET', 'HEAD', 'OPTIONS'].includes(request.method()) && /\/(pages|sp-tsx|reviews|autosaves)/.test(request.url())) writes.push(request.url()); });
      page.on('dialog', (dialog) => dialog.accept());
      // The tab dies without a word to the page, and comes back while the network is gone for writes.
      await page.reload();
      await live();
      await expect(notice).toContainText(`“${title}”`);
      await expect(notice.locator('> div')).toHaveCount(1);
      assert.equal(await dirty(), 0);
      // Waiting with an answer loses nothing.
      await page.reload();
      await live();
      await button('Put them back').click();
      await expect(heading).toHaveText('How to get here');
      await expect(notice).toHaveCount(0);
      assert.equal(await dirty(), 2);
      await toggle();
      await outline.getByRole('button', { name: title }).click();
      await expect(text).toHaveText('Dry. Mostly.');
      assert.deepEqual(writes.filter((address) => !/block-renderer/.test(address)), []);
      assert.doesNotMatch(await visitor(), /Mostly/);
      // It is one step, however many pages there were.
      await button('Undo').click();
      await expect.poll(dirty).toBe(0);
      await expect.poll(kept).toEqual([]);
      await close();
    }),

    t.test('a change to a copy that is gone is never put over the new one', async () => {
      const { page, canvas, button, write, notice, live, dirty, visitor, api, id, close } = await pageWith(section('Fire', 'Low.'), { permissions: ['clipboard-read', 'clipboard-write'] });
      const text = canvas.locator('p.wp-block-paragraph');
      page.on('dialog', (dialog) => dialog.accept());
      await write(text, ' Red.');
      await expect.poll(() => page.evaluate(() => Object.keys(sessionStorage).some((key) => key.startsWith('wp-autosave-spacepress-pages')))).toBe(true);
      await api({ path: '/wp/v2/pages/' + id, method: 'POST', data: { content: section('Fire', 'Out.') } });
      await page.reload();
      await live();
      await expect(notice).toContainText('cannot be put back');
      await expect(button('Put them back')).toHaveCount(0);
      await expect(text).toHaveText('Out.');
      await button('Copy text').click();
      await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain('Low. Red.');
      await button('Discard').click();
      await expect(notice).toHaveCount(0);
      await page.reload();
      await live();
      await expect(notice).toHaveCount(0);
      assert.equal(await dirty(), 0);
      assert.match(await visitor(), /Out\./);

      // Nor is one that was made before the code of the Space changed.
      await write(text, ' Again.');
      await expect.poll(() => page.evaluate(() => Object.keys(sessionStorage).some((key) => key.startsWith('wp-autosave-spacepress-pages')))).toBe(true);
      await page.setExtraHTTPHeaders({ 'x-test-build': 'build-B' });
      await page.reload();
      await live();
      await expect(notice).toContainText('cannot be put back');
      await button('Discard').click();
      await close();
    }),
  ]);
});
