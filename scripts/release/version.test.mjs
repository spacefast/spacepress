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

test('the series is read from its one declaration, never from a comment', async () => {
  const version = await releaseVersion();
  for (const [file, declaration] of [['src/platform.rs', /^pub const SERIES: .*$/m], ['runtime/SpacePress/Schema.php', /^\tpublic const SERIES .*$/m]]) {
    const edited = (edit) => releaseVersion(undefined, async (name) => name === file ? (await read(name)).replace(declaration, edit) : read(name));
    const other = (line) => line.replace(/(["'])[^"']+\1/, '$10.1$1');
    assert.equal(await edited((line) => `// ${other(line).trim()}\n${line}`), version);
    await assert.rejects(edited((line) => `// ${line.trim()}\n${other(line)}`), /declares series 0\.1;/);
    await assert.rejects(edited((line) => `// ${line.trim()}`), /exactly once on a line of its own; found 0\./);
    await assert.rejects(edited((line) => `${line}\n${other(line)}`), /exactly once on a line of its own; found 2\./);
  }
  const php = async (name) => name.endsWith('.php') ? (await read(name)).replace(/^\tpublic const SERIES .*$/m, (line) => line.replace('const SERIES', 'const  SERIES').replaceAll("'", '"')) : read(name);
  assert.equal(await releaseVersion(undefined, php), version);
});
