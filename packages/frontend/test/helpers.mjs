// Shared by the frontend tests. Not a test file itself: `node --test test/*.test.mjs` skips it.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

export const compiler = process.env.SP_BIN ?? fileURLToPath(new URL('../../../target/debug/spacepress', import.meta.url));

/** playwright-core as tests/differential/client installs it; this package does not depend on it. */
export function playwright() {
  return createRequire(new URL('../../../tests/differential/client/package.json', import.meta.url))('playwright-core');
}

/** Writes each `{ relative path: contents }` entry under root, creating its directories. */
export async function writeFiles(root, files) {
  for (const [name, contents] of Object.entries(files)) {
    const file = path.join(root, name);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, contents);
  }
}

/** Serves root's built sp/dist/wp-content with the WordPress test fixture and returns its URL. */
export async function serveWordPress(t, root) {
  const runner = fileURLToPath(new URL('../../../tests/php/wp.php', import.meta.url));
  const child = spawn('php', [runner, 'serve', path.join(root, 'sp/dist/wp-content')], {
    env: { ...process.env, SP_WP_THEMES: '1' },
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  t.after(() => child.kill('SIGTERM'));
  const reader = createInterface({ input: child.stdout });
  const [line] = await Promise.race([
    once(reader, 'line'),
    once(child, 'exit').then(([code]) => { throw new Error(`WordPress fixture exited with ${code}`); }),
  ]);
  reader.close();
  const { url } = JSON.parse(line);
  return url;
}
