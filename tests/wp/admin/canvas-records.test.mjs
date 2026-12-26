import { test } from 'node:test';
import { cp, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect as playwrightExpect, root, serveApp, signIn } from './serve-app.mjs';

const expect = playwrightExpect.configure({ timeout: 20000 });

test('a collection card opens its own record without leaving the unsaved page', async (t) => {
  const temp = await mkdtemp(join(tmpdir(), 'sp-card-'));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const app = join(temp, 'project');
  await cp(join(root, 'tests/fixtures/visual-editor'), app, { recursive: true });
  await writeFile(join(app, 'spacepress.config.ts'), `
    import { defineConfig } from 'spacepress';
    export default defineConfig({ name: 'field-days', permalinks: { walks: '/walks/[slug]' } });`);
  await mkdir(join(app, 'content/walks'), { recursive: true });
  await writeFile(join(app, 'sp/schema.ts'), `
    import { collection, f } from 'spacepress';
    export const walks = collection({
      title: f.text(), slug: f.slug({ source: 'title' }), content: f.richText().optional(),
    }, { seed: 'content/walks/*.md', access: { read: 'anyone', create: 'editor', update: 'editor', delete: 'editor' } });`);
  for (const name of ['Dawn', 'Dusk']) {
    await writeFile(join(app, 'content/walks', name.toLowerCase() + '.md'), '---\ntitle: ' + name + '\nstatus: published\n---\n\nMeet at the ferry.\n');
  }
  await writeFile(join(app, 'sp/components/Walks.tsx'), `
    import { CollectionLoop } from 'spacepress/app';
    export const blocks = ['Walks'];
    export function Walks({ heading }: { heading: string }) {
      return <section><h2>{heading}</h2><CollectionLoop kind="walks" perPage="all">
        {(walk) => <article><h3>{walk.title}</h3></article>}
      </CollectionLoop></section>;
    }`);
  await writeFile(join(app, 'sp/app/page.md'), '---\ntitle: Home\n---\n\n<Walks heading="Guided walks" />\n');
  const { url, browser } = await serveApp(t, app, "<?php add_filter('pre_http_request', static fn () => new WP_Error('offline'));");
  const page = await browser.newPage();
  page.setDefaultTimeout(20000);
  await page.goto(url + '/');
  await expect(page.getByText('Dusk', { exact: true })).toBeVisible();
  await expect(page.locator('[data-sp-record]')).toHaveCount(0);
  await signIn(page, 'admin');
  await page.locator('#wp-submit').click();
  await page.waitForURL(url + '/');
  const pages = await (await fetch(url + '/wp-json/wp/v2/pages?_fields=id,link')).json();
  const home = pages.find(({ link }) => new URL(link).pathname === '/');
  await page.goto(url + '/wp-admin/new/types/page/edit/' + home.id);
  const canvas = page.frameLocator('iframe[name="editor-canvas"]');
  const heading = canvas.locator('[data-sp-edit="heading"]');
  await heading.click();
  await heading.fill('Walk with a warden');
  await page.keyboard.press('Enter');
  const card = canvas.locator('[data-sp-collection="walks"]').filter({ hasText: 'Dusk' });
  await card.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Walks' });
  const record = dialog.frameLocator('iframe');
  const title = record.frameLocator('iframe[name="editor-canvas"]').locator('h1[contenteditable=true]');
  await expect(title).toHaveText('Dusk');
  await title.fill('Sunset');
  const save = record.getByRole('button', { name: 'Save', exact: true }).first();
  await expect(save).toBeEnabled();
  const prompted = page.waitForEvent('dialog');
  const closing = dialog.getByRole('button', { name: 'Close' }).click();
  const warning = await prompted;
  await warning.dismiss();
  await closing;
  await expect(title).toHaveText('Sunset');
  await save.click();
  await expect(save).toBeDisabled();
  await dialog.getByRole('button', { name: 'Close' }).click();
  await expect(canvas.locator('[data-sp-collection="walks"]')).toHaveText(['Dawn', 'Sunset']);
  await expect(heading).toHaveText('Walk with a warden');
});
