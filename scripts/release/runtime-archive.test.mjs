import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { access, mkdir, mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { test } from 'node:test';
import { runtimeArchive } from './runtime-archive.mjs';
import { root } from './version.mjs';

const exec = promisify(execFile);
const repo = fileURLToPath(root);

test('runtimeArchive creates a deterministic, extractable GPL runtime archive excluding MIT client and dev artifacts', async (t) => {
  const work = await mkdtemp(join(tmpdir(), 'spacepress-runtime-archive-'));
  t.after(() => rm(work, { recursive: true, force: true }));
  const revision = (await exec('git', ['rev-parse', 'HEAD'], { cwd: repo })).stdout.trim();

  const outA = join(work, 'a');
  const outB = join(work, 'b');
  const first = await runtimeArchive({ output: outA, revision, workingTree: true });
  const second = await runtimeArchive({ output: outB, revision, workingTree: true });

  assert.equal(first.name, second.name);
  assert.equal(first.sha256, second.sha256, 'runtime archive must be byte-for-byte deterministic');
  assert.match(first.name, /^spacepress-runtime-v\d+\.\d+\.\d+.*\.tar\.gz$/);

  const bytes = await readFile(join(outA, first.name));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), first.sha256);
  assert.equal(
    await readFile(join(outA, `${first.name}.sha256`), 'utf8'),
    `${first.sha256}  ${first.name}\n`,
  );

  const extracted = join(work, 'extracted');
  await mkdir(extracted);
  await exec('tar', ['-xzf', join(outA, first.name), '-C', extracted]);

  for (const required of [
    'SpacePress/bootstrap.php',
    'SpacePress/LICENSE',
    'wp-plugin/spacepress-runtime.php',
    'wp-plugin/spacepress-loader.php',
    'wp-plugin/spacepress-commerce.php',
    'spacepress-plugin/spacepress.php',
    'identity/spacepress-identity.php',
    'admin/spacepress-admin.php',
    'LICENSING.md',
    'licenses/GPL-2.0-or-later.txt',
    'SOURCE.json',
  ]) {
    await access(join(extracted, required));
  }

  for (const forbidden of [
    'client/index.ts',
    'SpacePress/composer.json',
    'SpacePress/vendor',
    'admin/upstream-metadata',
  ]) {
    await assert.rejects(access(join(extracted, forbidden)), { code: 'ENOENT' });
  }

  const source = JSON.parse(await readFile(join(extracted, 'SOURCE.json'), 'utf8'));
  assert.equal(source.license, 'GPL-2.0-or-later');
  assert.equal(source.revision, revision);
});
