import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { test } from 'node:test';
import { collectFiles, runtimeArchive, shouldSkip } from './runtime-archive.mjs';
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
    'SpacePress/vendor-prefixed/wp-php-toolkit/markdown/LICENSE.md',
    'SpacePress/vendor-prefixed/wp-php-toolkit/markdown/vendor-patched/nette/utils/license.md',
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
    'SpacePress/vendor-prefixed/wp-php-toolkit/markdown/README.md',
    'admin/upstream-metadata',
    'admin/upstream-inventory.json',
  ]) {
    await assert.rejects(access(join(extracted, forbidden)), { code: 'ENOENT' });
  }

  const source = JSON.parse(await readFile(join(extracted, 'SOURCE.json'), 'utf8'));
  assert.equal(source.license, 'GPL-2.0-or-later');
  assert.equal(source.revision, revision);
});

test('shouldSkip retains vendor license markdown notices while dropping non-license markdown', () => {
  assert.equal(shouldSkip('SpacePress/vendor-prefixed/pkg/LICENSE.md', 'LICENSE.md'), false);
  assert.equal(shouldSkip('SpacePress/vendor-prefixed/pkg/license.md', 'license.md'), false);
  assert.equal(shouldSkip('SpacePress/vendor-prefixed/pkg/COPYING.md', 'COPYING.md'), false);
  assert.equal(shouldSkip('SpacePress/vendor-prefixed/pkg/NOTICE.md', 'NOTICE.md'), false);
  assert.equal(shouldSkip('SpacePress/vendor-prefixed/pkg/README.md', 'README.md'), true);
  assert.equal(shouldSkip('SpacePress/vendor-prefixed/pkg/CHANGELOG.md', 'CHANGELOG.md'), true);
});

test('collectFiles excludes untracked ignored files when filtered to tracked git paths', async (t) => {
  const work = await mkdtemp(join(tmpdir(), 'spacepress-runtime-tracked-'));
  t.after(() => rm(work, { recursive: true, force: true }));
  const spDir = join(work, 'SpacePress');
  await mkdir(spDir, { recursive: true });
  await writeFile(join(spDir, 'bootstrap.php'), '<?php\n');
  await writeFile(join(spDir, 'bootstrap.php.bak'), 'ignored backup\n');

  const trackedOnly = [];
  await collectFiles(spDir, 'SpacePress', trackedOnly, {
    files: new Set(['SpacePress/bootstrap.php']),
    dirs: new Set(['SpacePress']),
  });
  assert.deepEqual(
    trackedOnly.map((e) => e.path),
    ['SpacePress/bootstrap.php'],
  );

  const workingTree = [];
  await collectFiles(spDir, 'SpacePress', workingTree, null);
  assert.deepEqual(
    workingTree.map((e) => e.path),
    ['SpacePress/bootstrap.php', 'SpacePress/bootstrap.php.bak'],
  );
});
