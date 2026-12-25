// The visual editor on tests/fixtures/visual-editor, for the browser tests of the studio.
import assert from 'node:assert/strict';
import { cp, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect as playwrightExpect, root, serveApp, signIn } from './serve-app.mjs';

const expect = playwrightExpect.configure({ timeout: 20000 });
export const PHONE = { viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true };
export const paragraph = (text) => `<!-- wp:paragraph --><p>${text}</p><!-- /wp:paragraph -->`;
export const section = (title, text) => `<!-- wp:group {"style":{"spacing":{"padding":{"top":"48px","bottom":"48px"}}},"layout":{"type":"default"}} --><div class="wp-block-group" style="padding-top:48px;padding-bottom:48px"><!-- wp:heading --><h2 class="wp-block-heading">${title}</h2><!-- /wp:heading -->${paragraph(text)}</div><!-- /wp:group -->`;
export const picture = (src, alt) => `<!-- wp:image --><figure class="wp-block-image"><img src="${src}" alt="${alt}"/></figure><!-- /wp:image -->`;

/** Serves the fixture and signs in. `extra` is PHP for the site's offline plugin, and `config` the app's own. */
export async function openStudio(t, extra = '', config = null) {
  const temp = await mkdtemp(join(tmpdir(), 'sp-visual-editor-'));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const app = join(temp, 'project');
  await cp(join(root, 'tests/fixtures/visual-editor'), app, { recursive: true });
  if (config) await writeFile(join(app, 'spacepress.config.ts'), config);
  const { url, browser } = await serveApp(t, app,
    "<?php add_filter('pre_http_request', static fn () => new WP_Error('offline'));" + extra);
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

  let made = 0;

  /** An editor on a page of its own, so that cases can run beside each other. */
  async function pageWith(content, options = {}) {
    const studio = await editor(options);
    const { page, canvas, button } = studio;
    const api = (given) => page.evaluate((request) => window.wp.apiFetch(request), given);
    const title = `Notes ${++made}`;
    const { id, link } = await api({ path: '/wp/v2/pages', method: 'POST', data: { title, status: 'publish', content } });
    const live = () => expect(page.locator('.studio-editor[data-live]')).toBeVisible({ timeout: 40000 });
    const go = async (page_id = id) => {
      await page.goto(`${url}/wp-admin/new/types/page/edit/${page_id}`);
      await live();
    };
    await go();
    return {
      ...studio, api, id, link, title, live, go,
      settings: page.getByRole('complementary', { name: 'Selected block' }),
      outline: page.getByRole('navigation', { name: 'Pages and sections' }),
      preview: page.getByRole('region', { name: 'Preview' }),
      notice: page.locator('.studio-notices'),
      visitor: async (address = link) => (await fetch(address)).text(),
      dirty: () => page.evaluate(() => window.wp.data.select('core').__experimentalGetDirtyEntityRecords().length),
      titles: () => canvas.locator('h2.wp-block-heading').allTextContents(),
      /** Whether nothing of the studio covers it. */
      clear: (locator) => locator.evaluate((node) => {
        const frame = window.frameElement;
        const outer = frame.getBoundingClientRect();
        const scale = outer.width / frame.offsetWidth;
        const box = node.getBoundingClientRect();
        const [left, right, top, bottom] = [outer.left + box.left * scale, outer.left + box.right * scale, outer.top + box.top * scale, outer.top + box.bottom * scale];
        const chrome = window.parent.document.querySelectorAll('.studio-pill, .studio-panel, .components-snackbar, .studio-notices > div');
        return top >= 0 && bottom <= window.parent.innerHeight && Array.from(chrome).every((other) => {
          const at = other.getBoundingClientRect();
          return !at.height || at.right <= left || at.left >= right || at.bottom <= top || at.top >= bottom;
        });
      }),
      async write(locator, text) {
        await locator.click();
        await page.keyboard.press('End');
        await page.keyboard.type(text);
        await expect(locator).toContainText(text.trim());
      },
      toggle: () => button('Pages and sections').click(),
    };
  }

  /** A finger on the screen, as the browser gets it. */
  async function finger(page) {
    const session = await page.context().newCDPSession(page);
    const send = (type, points) => session.send('Input.dispatchTouchEvent', { type, touchPoints: points });
    return {
      down: (x, y, second) => send('touchStart', second ? [{ x, y, id: 0 }, { ...second, id: 1 }] : [{ x, y }]),
      move: (x, y, second) => send('touchMove', second ? [{ x, y, id: 0 }, { ...second, id: 1 }] : [{ x, y }]),
      up: () => send('touchEnd', []),
    };
  }

  return { url, home, browser, storageState, editor, pageWith, finger };
}
