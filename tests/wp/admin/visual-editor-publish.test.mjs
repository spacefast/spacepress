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
      const { page, canvas, button, clear, settings, close } = await pageWith(section('First', 'One.') + section('Second', 'Two.') + section('Last', 'The end.'), options);
      const last = canvas.locator('p.wp-block-paragraph').last();
      await last.click();
      await button('Add below').click();
      await page.getByRole('menuitem', { name: 'Text', exact: true }).click();
      const added = canvas.locator('p.wp-block-paragraph').last();
      await expect.poll(() => added.evaluate((node) => node.contains(document.getSelection().anchorNode) && window.parent.document.activeElement === window.frameElement)).toBe(true);
      await page.keyboard.type('Seats are free, but there are only two hundred of them.');
      await expect.poll(() => clear(added)).toBe(true);
      if (options === PHONE) {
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
});
