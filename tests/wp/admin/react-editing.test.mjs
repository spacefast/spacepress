// Run after cargo build and installing packages/blocks, packages/frontend and the admin's Playwright Chromium.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { compiler, editingTools, expect, root, serveApp, signIn } from './serve-app.mjs';

test('import a React page, edit the mounted component and sync content without state', async (t) => {
  const temp = await mkdtemp(join(tmpdir(), 'sp-react-edit-'));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const app = join(temp, 'project');
  const entry = join(temp, 'Report.tsx');
  await writeFile(entry, `
    import { useState } from "react";
    export default function Report() {
      const [count, setCount] = useState(0);
      const features = [{ title: "Shipping" }, { title: "Returns" }];
      return <section><h2>Field notes</h2><p>First line</p>
        <ul>{features.map((feature, index) => <li key={index}>{feature.title}</li>)}</ul>
        <form onSubmit={event => {event.preventDefault(); setCount(count + 1);}}>
          <button type="submit">Count {count}</button>
        </form>
      </section>;
    }
  `);
  execFileSync(process.execPath, ['--experimental-strip-types', '--input-type=module', '-e',
    'import { main } from "./packages/blocks/src/cli.ts"; process.exitCode = await main(process.argv.slice(1));',
    'editable', entry, '--out', app], { cwd: root, stdio: 'inherit' });
  // Compose the imported block with an ordinary typed React component
  // discovered from its page tag. Gutenberg omits the default enum value.
  const source = join(app, 'sp/app/page.md');
  await writeFile(join(app, 'sp/components/Panel.tsx'), `
    "use client";
    import type { ReactNode } from "react";
    export const islandRuntime = "react";
    export function Panel({ tone, children }: { tone: "dark" | "light"; children: ReactNode }) {
      return <article className={tone}>{children}</article>;
    }
  `);
  const original = await readFile(source, 'utf8');
  await writeFile(source, original.replace('<Report ', '<Panel tone="dark">\n<Report ') + '</Panel>\n');
  await symlink(join(root, 'packages/frontend/node_modules'), join(app, 'node_modules'), 'dir');
  const { url, users, browser } = await serveApp(t, app,
    "<?php $GLOBALS['SPACEFAST_SPACEPRESS_CONTEXT']['version_id'] = 'build-A'; add_filter('pre_http_request', static fn () => new WP_Error('offline'));");

  const page = await browser.newPage();
  page.setDefaultTimeout(20000);
  await page.goto(url + '/');
  await signIn(page, 'admin');
  await page.locator('#wp-submit').click();
  const edit = page.getByRole('link', { name: 'Edit', exact: true });
  await edit.click();
  const host = page.frameLocator('iframe[title="Edit page"]');
  const canvas = host.frameLocator('iframe[name="editor-canvas"]');
  const action = (name) => host.getByRole('button', { name, exact: true });
  const mode = async (name) => {
    await action('Editing mode').click();
    await host.getByRole('menuitemradio', { name, exact: true }).click();
  };
  const heading = canvas.locator('.sp-react-island-canvas h2[data-sp-edit]');
  await expect(heading).toHaveText('Field notes', { timeout: 30000 });
  // The studio has no live components. Gutenberg's own tools do.
  await editingTools(host);
  await mode('Content');
  await heading.click();
  await heading.fill('Edited report');
  await page.keyboard.press('Enter');
  await expect(heading).toHaveText('Edited report');
  const item = canvas.locator('li[data-sp-edit]').last();
  await expect(item).toHaveText('Returns');
  await item.click();
  await item.fill('Refunds');
  await page.keyboard.press('Enter');
  const counter = canvas.getByRole('button', { name: /Count/ });
  await mode('Interact');
  await expect(action('Back to editing')).toBeVisible();
  await counter.click();
  await expect(counter).toHaveText('Count 1');
  await action('Back to editing').click();
  await expect(heading).toHaveText('Edited report');
  await action('Save').first().click();
  await host.getByText('updated.', { exact: false }).first().waitFor();
  await action('Spacefast version history').click();
  const revisions = host.getByText('Build build-A', { exact: true });
  await expect(revisions).toHaveCount(2);
  await revisions.last().click();
  const history = host.locator('.editor-revisions-canvas__content').frameLocator('iframe[name="editor-canvas"]');
  await expect(history.getByText('Field notes', { exact: true }).first()).toBeVisible({ timeout: 30000 });
  await expect(history.getByText('Returns', { exact: true }).first()).toBeVisible();
  await action('Exit').click();
  await expect(heading).toHaveText('Edited report');
  await expect(item).toHaveText('Refunds');
  await action('Back to page').click();
  await expect(page.getByRole('heading', { name: 'Edited report' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Count 0' })).toBeVisible();
  await expect(page.locator('article.dark li').last()).toHaveText('Refunds');
  await expect(page.locator('[data-sp-edit]')).toHaveCount(0);
  execFileSync(compiler, ['sync', app, '--site', url, '--no-commit', '--json'], {
    cwd: root, env: { ...process.env, SP_APP_PASSWORD: users.admin.appPassword },
  });
  const saved = await readFile(join(app, 'sp/app/page.md'), 'utf8');
  assert.match(saved, /<Panel tone="dark">/);
  assert.match(saved, /<Report heading="Edited report"/);
  assert.match(saved, /"title":"Refunds"/);
  assert.doesNotMatch(saved, /Count 1|data-sp-edit/);
});

test('Space Canvas edits one imported route without changing a shared React view on another', async (t) => {
  const app = await mkdtemp(join(tmpdir(), 'sp-import-edit-'));
  await mkdir(join(app, 'app/other'), { recursive: true });
  await mkdir(join(app, 'node_modules/@types'), { recursive: true });
  for (const dep of ['react', 'react-dom']) {
    await symlink(join(root, 'packages/frontend/node_modules', dep), join(app, 'node_modules', dep), 'dir');
  }
  await symlink(join(root, 'runtime/admin/apps/node_modules/@types/react'), join(app, 'node_modules/@types/react'), 'dir');
  await writeFile(join(app, 'package.json'), JSON.stringify({ name: 'travel', dependencies: { next: '16', react: '19', 'react-dom': '19' } }));
  await writeFile(join(app, 'app/layout.tsx'), 'export default function Layout({ children }: { children: React.ReactNode }) { return <html><body>{children}</body></html>; }');
  await writeFile(join(app, 'Intro.tsx'), `"use client";
    import { useId } from "react";
    export default function Intro({ count }: { count?: number }) {
      // A transparent edge of the artwork overlaps the headline.
      return <section id={useId()} style={{position:"relative"}}>
        <div aria-hidden="true" style={{position:"absolute", inset:0}} />
        <p>Day &amp; night</p><output>{count}</output>
      </section>;
    }`);
  for (const [file, from, count] of [['app/page.tsx', '../Intro', 8], ['app/other/page.tsx', '../../Intro', 3]]) {
    await writeFile(join(app, file), `import Intro from "${from}"; export default function Page() { return <Intro count={${count}} />; }`);
  }
  const report = JSON.parse(execFileSync(process.execPath, [
    'packages/create-spacepress/bin/create-spacepress.mjs', '--import', app, '--allow-dirty', '--no-install', '--canvas=/:Intro.tsx', '--json',
  ], { cwd: root, env: { ...process.env, SP_BIN: compiler }, encoding: 'utf8' }));
  assert.deepEqual(report.canvas[0].fields, ['introParagraph']);
  // An imported page and an app-defined queue share the editor, but only page changes are staged.
  await cp(join(root, 'tests/fixtures/copy-checks'), app, { recursive: true });
  const { url, browser, users } = await serveApp(t, app, `<?php
    add_filter('pre_http_request', static fn () => new WP_Error('offline'));
    add_action('sp_admin_init', static function () {
      wp_register_script_module('review-queue', plugins_url('spacepress-admin/review-queue.js'), array('@spacepress-admin/screens'));
      sp_admin_register_init_module('review-queue');
    });`, [['review-queue.js', join(app, 'review-queue.js')]]);
  // The PHP shutdown hooks still read the built plugin when the server stops.
  t.after(() => rm(app, { recursive: true, force: true }));
  const guest = await browser.newPage();
  const visit = async (path, text, count) => {
    await guest.goto(url + path);
    await expect(guest.locator('section p')).toHaveText(text);
    await expect(guest.locator('section output')).toHaveText(count);
    await expect(guest.locator('[data-sp-edit]')).toHaveCount(0);
  };
  await visit('/', 'Day & night', '8');
  const page = await browser.newPage();
  await page.goto(url + '/');
  await signIn(page, 'admin');
  await page.locator('#wp-submit').click();
  await page.waitForURL(url + '/');
  const pages = await (await fetch(url + '/wp-json/wp/v2/pages?_fields=id,link')).json();
  const home = pages.find(({ link }) => new URL(link).pathname === '/');
  await page.goto(url + '/wp-admin/new/types/page/edit/' + home.id);
  const field = page.frameLocator('iframe[name="editor-canvas"]').locator('[data-sp-edit="introParagraph"]');
  await expect(field).toHaveText('Day & night', { timeout: 30000 });
  const preview = page.getByRole('region', { name: 'Preview', exact: true }).frameLocator('iframe');
  await page.getByRole('button', { name: 'Preview', exact: true }).click();
  await expect(preview.locator('section p')).toHaveText('Day & night');
  await page.getByRole('button', { name: 'Edit', exact: true }).click();
  await field.click();
  const settings = page.getByRole('complementary', { name: 'Selected block' });
  await expect(settings.getByRole('button', { name: 'Done' })).toBeVisible();
  await expect(settings.getByRole('group', { name: 'Arrange' })).toHaveCount(0);
  await settings.getByRole('button', { name: 'Done' }).click();
  await expect(settings).toHaveCount(0);
  // A single-component page exposes Fields even before anyone selects text.
  const button = (name) => page.getByRole('button', { name, exact: true });
  const fields = page.getByRole('complementary', { name: 'Page fields' });
  const input = fields.getByRole('textbox', { name: 'Intro paragraph' });
  await button('Fields').click();
  await expect(button('Edit')).toHaveAttribute('aria-pressed', 'true');
  await expect(button('Fields')).toHaveAttribute('aria-expanded', 'true');
  await expect(input).toHaveValue('Day & night');
  await input.press('Escape');
  await expect(button('Fields')).toBeFocused();
  await expect(button('Fields')).toHaveAttribute('aria-expanded', 'false');
  await field.click();
  await field.fill('Morning');
  await page.keyboard.press('Enter');
  await button('Fields').click();
  await expect(input).toHaveValue('Morning');
  await input.fill('Dawn');
  await fields.getByRole('button', { name: 'Done' }).click();
  await expect(field).toHaveText('Dawn');
  await button('Undo').click();
  await expect(field).toHaveText('Morning');
  await button('Redo').click();
  await expect(field).toHaveText('Dawn');
  await button('Fields').click();
  await expect(input).toHaveValue('Dawn');
  const spaceMenu = () => page.getByRole('group', { name: 'Space', exact: true }).locator('[aria-haspopup]').click();
  await spaceMenu();
  await page.getByRole('menuitem', { name: 'Copy Reviews', exact: true }).click();
  const records = page.getByRole('dialog', { name: 'Copy Reviews' });
  const list = records.frameLocator('iframe');
  await expect(list.getByText('Story', { exact: true }).first()).toBeVisible({ timeout: 20000 });
  await records.getByRole('button', { name: 'Close' }).click();
  await expect(input).toHaveValue('Dawn');
  const openChecks = async () => {
    await spaceMenu();
    await page.getByRole('menuitem', { name: 'Copy Checks', exact: true }).click();
  };
  const dialog = page.getByRole('dialog', { name: 'Copy Checks' });
  const homeRow = dialog.getByRole('row').filter({ hasText: 'Home' });
  await openChecks();
  const queue = dialog.getByRole('region', { name: 'Review queue canvas' });
  await expect(queue).toContainText('3 waiting');
  await queue.getByRole('button', { name: 'Review home' }).click();
  await expect(queue).toContainText('2 waiting');
  await expect(queue.getByRole('button', { name: 'Review home' })).toHaveCount(0);
  await expect(homeRow).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(input).toHaveValue('Dawn');
  await openChecks();
  await expect(dialog.getByRole('row').filter({ hasText: 'Story' })).toBeVisible();
  await expect(homeRow).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await page.getByRole('button', { name: 'Save Version', exact: true }).click();
  const review = page.getByRole('button', { name: 'Review & publish' });
  await expect(review).toBeEnabled({ timeout: 20000 });
  await visit('/', 'Day & night', '8');
  await page.reload();
  await expect(field).toHaveText('Dawn', { timeout: 30000 });
  await review.click();
  await page.getByRole('dialog').getByRole('button', { name: 'Publish', exact: true }).click();
  await expect(page.locator('.studio-live')).toContainText('is live', { timeout: 20000 });
  await visit('/', 'Dawn', '8');
  await visit('/other', 'Day & night', '3');
  // The same queue opens from the collapsed dashboard, outside Customize mode.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url + '/wp-admin/new/');
  const reviewCopy = page.getByRole('link', { name: 'Review Copy' });
  await expect(reviewCopy).toBeEnabled();
  const widget = page.getByRole('region', { name: 'Review queue widget' });
  await expect(widget).toContainText('2 waiting');
  await expect(widget.getByText('Story')).toBeVisible();
  await expect(widget.getByRole('button', { name: 'Review home' })).toHaveCount(0);
  await reviewCopy.click();
  await expect(page.getByRole('region', { name: 'Review queue page' })).toContainText('2 waiting');
  await expect(page.getByRole('row').filter({ hasText: 'Story' })).toBeVisible();
  await expect(page.getByRole('row').filter({ hasText: 'Home' })).toHaveCount(0);
  execFileSync(compiler, ['sync', app, '--site', url, '--no-commit', '--json'], {
    cwd: root, env: { ...process.env, SP_APP_PASSWORD: users.admin.appPassword },
  });
  assert.match(await readFile(join(app, report.canvas[0].file), 'utf8'), /introParagraph="Dawn"/);
});
