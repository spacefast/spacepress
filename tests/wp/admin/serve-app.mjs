// Shared setup for the in-place editing browser tests: build an app, serve it on a fresh WordPress
// (tests/php/wp.php serve) with the dev bar's mu-plugin, and open Chromium.
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import { copyFile, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { DEV_PLUGIN } from '../../../scripts/dev/studio.mjs';

export const root = fileURLToPath(new URL('../../../', import.meta.url));
export const { chromium, expect } = createRequire(join(root, 'runtime/admin/apps/package.json'))('@playwright/test');
export const compiler = join(process.env.CARGO_TARGET_DIR ?? join(root, 'target'), 'debug/spacepress');

// WordPress shutdown hooks still read the built plugin. Dispose in dependency order,
// including when setup fails before the browser opens.
export async function temporaryApp(t, prefix) {
  const directory = await mkdtemp(join(tmpdir(), prefix));
  let stopServer;
  let browser;
  t.after(async () => {
    try {
      await browser?.close();
    } finally {
      try {
        await stopServer?.();
      } finally {
        await rm(directory, { recursive: true, force: true });
      }
    }
  });

  async function serveApp(app, offline, adminModules = []) {
    if (stopServer) throw new Error('Already serving this app');
    const wp = await startWordPress(app, offline, adminModules);
    const finished = once(wp, 'exit');
    stopServer = async () => { wp.kill(); await finished; };
    const lines = createInterface({ input: wp.stdout });
    const first = await lines[Symbol.asyncIterator]().next();
    assert.ok(!first.done, 'WordPress started');
    const { url, users } = JSON.parse(first.value);
    browser = await chromium.launch();
    return { url, users, browser };
  }

  return { directory, serveApp };
}

/**
 * Builds `app`, adds the dev bar and `offline` (the body of mu-plugins/offline.php) to its wp-content,
 * serves it with a `reader` subscriber.
 */
async function startWordPress(app, offline, adminModules) {
  execFileSync(compiler, ['build', app], { cwd: root, stdio: 'inherit' });
  const content = join(app, 'sp/dist/wp-content');
  await mkdir(join(content, 'mu-plugins'), { recursive: true });
  await writeFile(join(content, 'mu-plugins/dev.php'), DEV_PLUGIN);
  await writeFile(join(content, 'mu-plugins/offline.php'), offline);
  for (const [file, source] of adminModules) await copyFile(source, join(content, 'plugins/spacepress-admin', file));
  return spawn('php', ['tests/php/wp.php', 'serve', content, 'reader=subscriber'], {
    cwd: root, env: { ...process.env, SP_WP_THEMES: '1' }, stdio: ['ignore', 'pipe', 'inherit'],
  });
}

/** Signs in as the harness user `name` from the dev bar's "Sign in to edit" link on the current page. */
export async function signIn(page, name) {
  await page.getByText('Sign in to edit', { exact: true }).click();
  // wp-login.php focuses a field 200 ms after it loads, and a password typed at that moment lands in the name.
  await page.waitForFunction(() => document.activeElement?.matches('#user_login, #user_pass'));
  await page.locator('#user_login').fill(name);
  await page.locator('#user_pass').fill('spacepress-test-' + name);
}

/** Turns a view option on or off in the editor's Options menu, under Appearance. */
export async function toggleView(editor, name) {
  await editor.locator('.editor-header').getByRole('button', { name: 'Options', exact: true }).click();
  await editor.getByRole('menuitem', { name: 'Appearance', exact: true }).click();
  await editor.getByRole('menuitemcheckbox', { name, exact: true }).click();
  await editor.getByRole('menuitemcheckbox', { name, exact: true }).press('Escape');
  await editor.getByRole('menuitem', { name: 'Appearance', exact: true }).press('Escape');
  await expect(editor.getByRole('menu')).toHaveCount(0);
}

/** Opens Gutenberg's own toolbars and sidebar, from the menu under the site's name. */
export async function editingTools(editor) {
  await editor.getByRole('group', { name: 'Space', exact: true }).locator('[aria-haspopup]').click();
  await editor.getByRole('menuitem', { name: 'Editing tools', exact: true }).click();
  await expect(editor.getByRole('navigation', { name: 'Page editing' })).toBeVisible();
}
