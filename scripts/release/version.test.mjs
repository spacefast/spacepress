import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { promisify } from 'node:util';
import { test } from 'node:test';

const exec = promisify(execFile);
const rust = 'src/platform.rs';
const php = 'runtime/SpacePress/Schema.php';

/** version.mjs run as CI runs it, in a copy of what it reads, with `stale` declaring another series. */
async function run(t, stale) {
  const root = await mkdtemp(join(tmpdir(), 'spacepress-version-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const path of ['scripts/release/version.mjs', 'packages/cli/package.json', 'packages/create-spacepress/package.json', 'Cargo.toml', rust, php]) {
    await mkdir(dirname(join(root, path)), { recursive: true });
    await copyFile(new URL(`../../${path}`, import.meta.url), join(root, path));
  }
  if (stale) {
    const source = await readFile(join(root, stale), 'utf8');
    const edited = source.replace(/(\bSERIES(?:: &str)?\s*= )(["'])[^"']+\2/, '$1$20.9$2');
    assert.notEqual(edited, source);
    await writeFile(join(root, stale), edited);
  }
  return exec(process.execPath, [join(root, 'scripts/release/version.mjs')]);
}

test('prints the version when the compiler and the runtime declare its series', async (t) => {
  const { version } = JSON.parse(await readFile(new URL('../../packages/cli/package.json', import.meta.url), 'utf8'));
  assert.equal((await run(t)).stdout, `${version}\n`);
});

for (const [name, file] of [['compiler', rust], ['runtime', php]]) {
  test(`fails when the ${name} declares another series`, async (t) => {
    await assert.rejects(run(t, file), (error) => error.code === 1 && error.stdout === ''
      && error.stderr.startsWith(`${file} declares series 0.9, but Cargo.toml is `));
  });
}
