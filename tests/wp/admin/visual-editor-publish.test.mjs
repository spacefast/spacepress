// Saving, reviewing and publishing in the visual editor. A version is of the whole site, so these cases
// follow each other.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { expect as playwrightExpect } from './serve-app.mjs';
import { openStudio, PHONE, section } from './studio.mjs';

const expect = playwrightExpect.configure({ timeout: 20000 });

test('publish pages from the visual editor', async (t) => {
  const { url, pageWith } = await openStudio(t);

  await t.test('nothing goes live before all of it was looked at, however often someone clicks', async () => {
    const studio = await pageWith(section('Boats', 'Two boats.'));
    const { page, canvas, button, write, visitor, api, link, go, close } = studio;
    const published = [];
    page.on('request', (request) => { if (/\/publish/.test(request.url())) published.push(request.url()); });
    const other = await api({ path: '/wp/v2/pages', method: 'POST', data: { title: 'Quay', status: 'publish', content: section('Ropes', 'Six ropes.') } });
    const text = canvas.locator('p.wp-block-paragraph');
    await write(text, ' And a raft.');
    const state = page.getByRole('group', { name: 'Version', exact: true }).getByRole('button').first();
    await expect(state).toHaveAccessibleName(/^Unsaved\./);
    await button('Save Version').dblclick();
    await expect(button('Review & publish')).toBeEnabled();
    await expect(state).toHaveAccessibleName(/^Saved privately\./);
    await expect(page.getByRole('dialog')).toHaveCount(0);

    // It is there again after a reload, and another page joins it.
    await go(other.id);
    await expect(state).toHaveAccessibleName(/^Saved privately\./);
    await write(text, ' And nets.');
    await button('More ways to save').click();
    await page.getByRole('menuitem', { name: 'Save and review to publish' }).click();
    const dialog = page.getByRole('dialog', { name: /^Publish Version \d+\?$/ });
    await expect(dialog.getByRole('listitem')).toHaveCount(2);
    await expect(dialog.locator('ins')).toHaveText(['Two boats. And a raft.', 'Six ropes. And nets.']);
    const publish = dialog.getByRole('button', { name: 'Publish', exact: true });
    await expect(publish).toBeEnabled();
    // Enter does not reach the button by itself, and Escape is a way out.
    await page.keyboard.press('Enter');
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    assert.deepEqual(published, []);
    assert.doesNotMatch(await visitor(), /raft/);

    // A page opens from the list for a look, and the version is still there to publish.
    await button('Review & publish').click();
    await dialog.getByRole('button', { name: studio.title }).click();
    await expect(studio.preview.frameLocator('iframe').locator('p.wp-block-paragraph')).toHaveText('Two boats. And a raft.');
    await button('Review & publish').click();
    await expect(publish).toBeEnabled();
    await publish.dblclick();
    await expect(page.locator('.studio-live')).toContainText('is live');
    await expect(state).toHaveAccessibleName(/^Live\. Version \d+ is what visitors see\.$/);
    assert.equal(published.length, 1);
    assert.match(await visitor(), /And a raft/);
    assert.match(await visitor(other.link), /And nets/);
    assert.equal(link.includes(url), true);
    await close();
  });

  await t.test('a version that cannot go live says why, and stays private', async () => {
    const { page, canvas, button, write, visitor, api, id, close } = await pageWith(section('Tolls', 'Two coins.'));
    await write(canvas.locator('p.wp-block-paragraph'), ' Or three.');
    await button('Save Version').click();
    await button('Review & publish').click();
    const dialog = page.getByRole('dialog');
    const publish = dialog.getByRole('button', { name: 'Publish', exact: true });
    await expect(publish).toBeEnabled();
    // Someone loses their access while they look at it.
    await page.route('**/reviews/*/publish**', (route) => route.fulfill({ status: 403, contentType: 'application/json', body: JSON.stringify({ code: 'review_forbidden', message: 'You cannot publish these pages.' }) }));
    await publish.click();
    await expect(dialog.getByText('You cannot publish these pages.').first()).toBeVisible();
    await expect(publish).toBeEnabled();
    assert.doesNotMatch(await visitor(), /Or three/);
    await page.unroute('**/reviews/*/publish**');
    // A colleague saves the page meanwhile.
    await api({ path: '/wp/v2/pages/' + id, method: 'POST', data: { content: section('Tolls', 'Free on Sundays.') } });
    await publish.click();
    await expect(dialog.getByText('has been saved since', { exact: false }).first()).toBeVisible();
    await expect(publish).toHaveAttribute('aria-disabled', 'true');
    await expect(dialog.getByText('Saved by someone since.', { exact: false })).toBeVisible();
    assert.match(await visitor(), /Free on Sundays/);
    await close();
  });

  await t.test('what someone types stays clear of the controls around it', async () => {
    for (const options of [{ viewport: { width: 1120, height: 630 } }, PHONE]) {
      const { page, canvas, button, clear, settings, close } = await pageWith(section('First', 'One.') + section('Second', 'Two.') + section('Last', 'Tell us which day you’re coming, and what you can’t eat.'), options);
      const last = canvas.locator('p.wp-block-paragraph').last();
      await last.click();
      await button('Add below').click();
      await page.getByRole('menuitem', { name: 'Text', exact: true }).click();
      const added = canvas.locator('p.wp-block-paragraph').last();
      await expect.poll(() => added.evaluate((node) => node.contains(document.getSelection().anchorNode) && window.parent.document.activeElement === window.frameElement)).toBe(true);
      await page.keyboard.type('Seats are free, but there are only two hundred of them.');
      await expect.poll(() => clear(added)).toBe(true);
      if (options === PHONE) {
        // A floating handle above the new paragraph would cover the preceding sentence.
        const previous = canvas.locator('p.wp-block-paragraph').nth(-2);
        for (const name of ['Add below', 'Drag to move']) {
          const handle = await button(name).boundingBox();
          const line = await previous.boundingBox();
          assert.ok(handle.y >= line.y + line.height || handle.y + handle.height <= line.y);
        }
        // The settings can slide under a finger, so that the press ends on them and not on the page.
        const at = await last.boundingBox();
        await page.mouse.move(at.x + 30, at.y + 8);
        await page.mouse.down();
        await page.mouse.move(195, 760);
        await page.mouse.up();
        await added.click();
        await button('Show settings').click();
        await expect(settings.getByRole('slider', { name: 'Size' })).toBeInViewport();
        await expect.poll(() => clear(added)).toBe(true);
        await button('Hide settings').click();
        // The keyboard of a phone covers the window and does not make it smaller.
        await page.evaluate(() => {
          Object.defineProperty(window.visualViewport, 'height', { configurable: true, get: () => 440 });
          window.visualViewport.dispatchEvent(new Event('resize'));
        });
        await button('Save Version').click();
        const toast = page.locator('.components-snackbar');
        await expect(toast).toBeVisible();
        await expect.poll(async () => { const { y, height } = await toast.boundingBox(); return y + height <= 440; }).toBe(true);
        await added.click();
        await page.keyboard.type(' ');
        await expect.poll(async () => { const { y, height } = await added.boundingBox(); return y > 80 && y + height <= 440; }).toBe(true);
        await expect.poll(() => clear(added)).toBe(true);
      }
      await close();
    }
  });

  await t.test('a save that fails offline keeps the changes, and signing out takes them along', async () => {
    const { page, canvas, button, write, live, notice, visitor, close } = await pageWith(section('Rope', 'Short.'));
    await write(canvas.locator('p.wp-block-paragraph'), ' Longer now.');
    await page.context().setOffline(true);
    await button('Save Version').click();
    await expect(page.locator('.components-snackbar')).toContainText(/changes are still here|offline|connection/i);
    await expect(button('Save Version')).toBeEnabled();
    await page.context().setOffline(false);
    await button('Save Version').click();
    await expect(button('Review & publish')).toBeEnabled();
    assert.doesNotMatch(await visitor(), /Longer now/);
    // Saved, so there is nothing left to offer.
    await page.reload();
    await live();
    await expect(canvas.locator('p.wp-block-paragraph')).toHaveText('Short. Longer now.');
    await expect(notice).toHaveCount(0);
    // WordPress empties this browser's copies on its sign-in page.
    await write(canvas.locator('p.wp-block-paragraph'), ' Private words.');
    await expect.poll(() => page.evaluate(() => JSON.stringify(sessionStorage).includes('Private words'))).toBe(true);
    page.on('dialog', (dialog) => dialog.accept());
    await page.goto(url + '/wp-login.php?loggedout=true');
    assert.equal(await page.evaluate(() => JSON.stringify(sessionStorage).includes('Private words')), false);
    await close();
  });

  await t.test('words typed in the same text during a save and after it are still unsaved', async () => {
    const { page, canvas, button, write, dirty, go, visitor, close } = await pageWith(section('Log', 'One.'));
    const text = canvas.locator('p.wp-block-paragraph');
    await write(text, ' Two.');
    let release;
    const held = new Promise((resolve) => { release = resolve; });
    await page.route('**/reviews/*/seal**', async (route) => { await held; await route.continue(); });
    await button('Save Version').click();
    await expect(button('Saving')).toBeVisible();
    await write(text, ' Three.');
    release();
    await expect(button('Save Version')).toBeEnabled();
    assert.equal(await dirty(), 1);
    await button('Save Version').click();
    await expect(button('Review & publish')).toBeEnabled();
    assert.equal(await dirty(), 0);
    await write(text, ' Four.');
    await expect(button('Save Version')).toBeEnabled();
    assert.equal(await dirty(), 1);
    await button('Save Version').click();
    await expect(button('Review & publish')).toBeEnabled();
    await go();
    await expect(text).toHaveText('One. Two. Three. Four.');
    assert.doesNotMatch(await visitor(), /Two/);
    await close();
  });

  await t.test('shared content and changes on top of a private version come back, and are published by name', async () => {
    const { page, canvas, button, outline, toggle, write, live, notice, go, visitor, title, close } = await pageWith(section('Lamp', 'Lit.'));
    page.on('dialog', (dialog) => dialog.accept());
    const text = canvas.locator('p.wp-block-paragraph');
    await write(text, ' At dusk.');
    await button('Save Version').click();
    await expect(button('Review & publish')).toBeEnabled();
    // Goes on from the private text, and changes what two other pages share.
    await write(text, ' Until dawn.');
    await toggle();
    await outline.getByRole('button', { name: 'Crew' }).click();
    await page.waitForURL(/sp_tsx_page/);
    const boat = canvas.locator('aside h2');
    await expect(boat).toHaveText('The boat home', { timeout: 40000 });
    await live();
    await boat.click();
    await boat.fill('The night boat');
    await page.keyboard.press('Enter');
    await expect.poll(() => page.evaluate(() => Object.entries(sessionStorage).filter(([key]) => key.startsWith('wp-autosave-spacepress-pages')).map(([, value]) => JSON.parse(value).records.length))).toEqual([2]);
    await page.reload();
    await live();
    await expect(boat).toHaveText('The boat home');
    await button('Put them back').click();
    await expect(notice).toHaveCount(0);
    await expect(boat).toHaveText('The night boat');
    await go();
    // Leaving the page by its address is a crash as well.
    await button('Put them back').click();
    await expect(text).toHaveText('Lit. At dusk. Until dawn.');
    await button('Save Version').click();
    await button('Review & publish').click();
    const dialog = page.getByRole('dialog', { name: /^Publish Version/ });
    // The pages that the cases before this one left private are in the version too.
    await expect(dialog.getByRole('listitem').filter({ hasText: title }).locator('ins')).toHaveText('Lit. At dusk. Until dawn.');
    const shared = dialog.getByRole('listitem').filter({ hasText: 'Shared content.' });
    await expect(shared).toContainText('Also on /getting-here/.');
    await expect(shared.locator('ins')).toHaveText('The night boat');
    await dialog.getByRole('button', { name: 'Publish', exact: true }).click();
    await expect(page.locator('.studio-live')).toBeVisible();
    assert.match(await visitor(url + '/getting-here/'), /The night boat/);
    assert.match(await visitor(), /Until dawn/);
    await close();
  });
});
