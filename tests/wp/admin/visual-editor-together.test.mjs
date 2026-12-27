// Two people in the visual editor at once, over WordPress's own channel. Run it with
// `node --test tests/wp/admin/visual-editor-together.test.mjs`. Collaboration needs the Gutenberg release
// that SpacePress supports, which the app asks for itself. The first build downloads it.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openStudio, paragraph, PHONE } from './studio.mjs';
import { expect as playwrightExpect, signIn } from './serve-app.mjs';

const expect = playwrightExpect.configure({ timeout: 20000 });
const CONFIG = `import { defineConfig } from "spacepress";
export default defineConfig({ name: "field-days", plugins: {
  gutenberg: { version: "24.6.0", sha256: "07bacd144da5fc2a61430a390522c812f23bcd967310da2b1cae86cd35588b73" },
} });`;
const TOGETHER = "add_filter('pre_option_gutenberg-experiments', static fn () => ['gutenberg-real-time-collaboration' => true]);";

test('two people edit, discuss, save and publish pages together', { timeout: 300000 }, async (t) => {
  const { url, browser, pageWith } = await openStudio(t, TOGETHER, CONFIG);
  const login = await browser.newContext();
  const start = await login.newPage();
  await start.goto(url + '/');
  await signIn(start, 'editor');
  await start.locator('#wp-submit').click();
  await start.waitForURL(url + '/');
  const storageState = await login.storageState();
  await login.close();

  /** The same page for a second person, who signed in as an editor. */
  async function peer(id, options = {}) {
    const context = await browser.newContext({ storageState, viewport: { width: 1120, height: 630 }, ...options });
    const page = await context.newPage();
    page.setDefaultTimeout(20000);
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(`${url}/wp-admin/new/types/page/edit/${id}`);
    await expect(page.locator('.studio-editor[data-live]')).toBeVisible({ timeout: 40000 });
    return { page, canvas: page.frameLocator('iframe[name="editor-canvas"]'), button: (name) => page.getByRole('button', { name, exact: true }), async close() { assert.deepEqual(errors, []); await context.close(); } };
  }
  const line = (who, at = 0) => who.canvas.locator('p.wp-block-paragraph').nth(at);
  const people = (who) => who.page.locator('.studio-people');
  const notes = (who) => who.page.getByRole('complementary', { name: 'Notes and comments' });
  const status = (who) => who.page.locator('.studio-version button[aria-haspopup]').first().getAttribute('aria-label');
  const type = async (who, at, text) => { await line(who, at).click(); await who.page.keyboard.press('End'); await who.page.keyboard.type(text); };
  async function both(content, options) {
    const mine = await pageWith(content, { viewport: { width: 1120, height: 630 } });
    const theirs = await peer(mine.id, options);
    await expect(people(mine)).toBeVisible();
    return [mine, theirs, async () => { await Promise.all([mine.close(), theirs.close()]); }];
  }

  // Each on a page of its own, one after the other: a version holds every page that is unsaved.
  await t.test('later edits stay out of a version that is being published, and nothing is typed twice', async () => {
    const [mine, theirs, close] = await both(paragraph('Tide') + paragraph('Body'));
    await type(mine, 0, ' one');
    await expect(line(theirs)).toHaveText('Tide one');
    await mine.button('Save Version').click();
    await expect.poll(() => status(theirs)).toMatch(/^Unpublished · Version 1\. Saved by admin/);
    await mine.button('Review & publish').click();
    const dialog = mine.page.getByRole('dialog');
    await expect(dialog.getByRole('button', { name: 'Publish', exact: true })).toBeEnabled();
    await type(theirs, 1, ' LATER');
    await expect(dialog).toContainText('edited since');
    await dialog.getByRole('button', { name: 'Publish', exact: true }).click();
    await expect(dialog).toHaveCount(0);
    const seen = await mine.visitor();
    assert.match(seen, /Tide one/);
    assert.doesNotMatch(seen, /LATER/);
    await expect(line(mine, 1)).toHaveText('Body LATER');
    // An editor that opens the page again joins the same document.
    await theirs.page.reload();
    await expect(theirs.page.locator('.studio-editor[data-live]')).toBeVisible({ timeout: 40000 });
    await expect(line(theirs)).toHaveText('Tide one');
    await type(theirs, 0, ' two');
    await expect(line(mine)).toHaveText('Tide one two');
    await theirs.button('Undo').click();
    await expect(line(mine)).toHaveText('Tide one');
    await expect(line(mine, 1)).toHaveText('Body LATER');
    await mine.button('Save Version').click();
    await expect(mine.button('Review & publish')).toBeEnabled();
    await close();
  });

  await t.test('a lost connection or a lock stops saving, and keeps what was typed', async () => {
    const [mine, theirs, close] = await both(paragraph('Dock'));
    const save = mine.button('Save Version');
    await type(mine, 0, ' a');
    await expect(save).toBeEnabled();
    const lock = (on) => mine.page.evaluate((locked) => window.wp.data.dispatch('core/editor')[locked ? 'lockPostSaving' : 'unlockPostSaving']('test'), on);
    await lock(true);
    await expect(save).toBeDisabled();
    await lock(false);
    await expect(save).toBeEnabled();
    let away = true;
    await mine.page.context().route('**/wp-sync/**', (route) => away ? route.abort() : route.continue());
    await expect(save).toBeDisabled();
    await type(mine, 0, ' away');
    await type(theirs, 0, ' b');
    away = false;
    await expect(save).toBeEnabled({ timeout: 40000 });
    await expect(line(theirs)).toContainText('away');
    await expect(line(theirs)).toContainText(' b');
    await expect(line(mine)).toHaveText(await line(theirs).innerText());
    await mine.button('Undo').click();
    await expect(line(theirs)).not.toContainText('away');
    await expect(line(theirs)).toContainText(' b');
    await save.click();
    await expect(mine.button('Review & publish')).toBeEnabled();
    await close();
  });

  await t.test('a note reaches the other person, outlives its block, and never reaches visitors', async () => {
    const [mine, theirs, close] = await both(paragraph('First') + paragraph('Second') + paragraph('Third'));
    await line(mine, 1).click();
    await mine.page.locator('.studio-notes-button').click();
    await notes(mine).getByRole('menuitem', { name: /Add note/ }).click();
    await notes(mine).getByRole('textbox').first().click();
    await mine.page.keyboard.type('Keep this?');
    await notes(mine).getByRole('button', { name: 'Add note' }).last().click();
    const thread = (who) => notes(who).locator('.editor-collab-sidebar-panel__thread');
    await expect(thread(mine)).toContainText('Keep this?');
    await expect(theirs.page.locator('.studio-notes-button small')).toHaveText('1');
    await theirs.page.locator('.studio-notes-button').click();
    await expect(thread(theirs)).toContainText('Keep this?');
    await mine.button('Close notes').click();
    await line(mine, 1).click();
    await mine.button('Remove').click();
    await mine.page.locator('.studio-notes-button').click();
    await thread(mine).click();
    await expect(notes(mine)).toContainText('Needs a new location');
    await line(mine, 1).click();
    await thread(mine).click();
    await notes(mine).getByRole('button', { name: 'Attach to what is selected' }).click();
    await expect(notes(mine)).not.toContainText('Needs a new location');
    await mine.button('Close notes').click();
    await mine.button('Save Version').click();
    await mine.button('Review & publish').click();
    const dialog = mine.page.getByRole('dialog');
    await expect(dialog).toContainText('1 open note');
    await dialog.getByRole('button', { name: 'Publish', exact: true }).click();
    await expect(dialog).toHaveCount(0);
    assert.doesNotMatch(await mine.visitor(), /Keep this|noteId|wp-note|<p[^>]*>Second/);
    assert.equal((await fetch(`${url}/wp-json/wp/v2/comments?type=note&post=${mine.id}`)).status, 401);
    await close();
  });

  await t.test('people are shown where they work, over no words, at every size', async () => {
    const [mine, theirs, close] = await both(paragraph('Trains leave the central station every half hour, and the walk to the harbor takes ten minutes from there.') + paragraph('Bring a coat.'), PHONE);
    await line(mine).click();
    let step = 0;
    // The names and faces of others against every line of text, in the pixels of the screen.
    const covered = (who) => who.page.evaluate(() => {
      const frame = document.querySelector('iframe[name="editor-canvas"]');
      const outer = frame.getBoundingClientRect();
      const scale = outer.width / frame.offsetWidth;
      const marks = Array.from(document.querySelectorAll('.studio-beside:not([hidden]) .studio-face, .studio-beside[data-kind="bar"]:not([hidden]), .studio-pointer[data-named]:not([hidden]) .studio-pointer__name'), (mark) => mark.getBoundingClientRect()).filter((box) => box.width);
      const range = frame.contentDocument.createRange();
      const words = Array.from(frame.contentDocument.querySelectorAll('p.wp-block-paragraph'), (text) => { range.selectNodeContents(text); return Array.from(range.getClientRects()); }).flat();
      return { marks: marks.length, over: marks.filter((mark) => words.some((box) => outer.left + box.left * scale < mark.right && outer.left + box.right * scale > mark.left + 1 && outer.top + box.top * scale < mark.bottom - 2 && outer.top + box.bottom * scale > mark.top + 2)).length };
    });
    // Pointers are sent once the page's channel has both people, so the hand keeps moving until then.
    await expect(async () => {
      const box = await line(mine).boundingBox();
      await mine.page.mouse.move(box.x + 90 + ++step * 3, box.y + 5);
      await expect(theirs.page.locator('.studio-pointer:not([hidden])')).toHaveCount(1, { timeout: 1000 });
    }).toPass({ timeout: 20000 });
    await expect.poll(() => covered(theirs)).toEqual({ marks: 1, over: 0 });
    await line(theirs).tap();
    await expect(mine.page.locator('.studio-beside:not([hidden])')).toHaveCount(1);
    assert.equal((await covered(mine)).over, 0);
    // Visitors get none of it.
    assert.doesNotMatch(await mine.visitor(), /studio-pointer|wp-sync/);
    await theirs.close();
    await expect(people(mine)).toHaveCount(0, { timeout: 45000 });
    await mine.close();
  });
});
