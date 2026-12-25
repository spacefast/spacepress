// Run after cargo build and installing packages/blocks, packages/frontend and the admin's Playwright Chromium.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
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
