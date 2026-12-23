import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { releaseVersion, root } from './version.mjs';

const read = (file) => readFile(new URL(file, root), 'utf8');

test('a release whose compiler or runtime names another series is refused', async () => {
  const version = await releaseVersion();
  const series = version.split('.', 2).join('.');
  for (const file of ['src/platform.rs', 'runtime/SpacePress/Schema.php']) {
    const stale = async (name) => name === file ? (await read(name)).replaceAll(series, '0.1') : read(name);
    await assert.rejects(releaseVersion(undefined, stale), new RegExp(`${file.replaceAll('.', '\\.')} declares series 0\\.1; version ${version.replaceAll('.', '\\.')} needs ${series.replace('.', '\\.')}`));
  }
});

test('a release whose compiler and runtime accept different older series is refused', async () => {
  const lost = async (name) => name === 'runtime/SpacePress/Schema.php' ? (await read(name)).replace(/(COMPATIBLE_SERIES\s*=\s*array\( self::SERIES), '[^']*'/, '$1') : read(name);
  await assert.rejects(releaseVersion(undefined, lost), /COMPATIBLE_SERIES differs/);
});
