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

const declaration = { [rust]: /^pub const SERIES: .*$/m, [php]: /^\tpublic const SERIES .*$/m };

/** version.mjs run as CI runs it, in a copy of what it reads, with `file`'s declaration written as `edit` makes it. */
async function run(t, file, edit) {
  const root = await mkdtemp(join(tmpdir(), 'spacepress-version-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const path of ['scripts/release/version.mjs', 'packages/cli/package.json', 'packages/create-spacepress/package.json', 'Cargo.toml', rust, php]) {
    await mkdir(dirname(join(root, path)), { recursive: true });
    await copyFile(new URL(`../../${path}`, import.meta.url), join(root, path));
  }
  if (file) {
    const source = await readFile(join(root, file), 'utf8');
    const edited = source.replace(declaration[file], edit);
    assert.notEqual(edited, source);
    await writeFile(join(root, file), edited);
  }
  return exec(process.execPath, [join(root, 'scripts/release/version.mjs')]);
}
const { version } = JSON.parse(await readFile(new URL('../../packages/cli/package.json', import.meta.url), 'utf8'));
const other = (line) => line.replace(/(["'])[^"']+\1/, '$10.9$1');

test('prints the version when the compiler and the runtime declare its series', async (t) => {
  assert.equal((await run(t)).stdout, `${version}\n`);
  assert.equal((await run(t, php, (line) => `\t// const SERIES = '0.9';\n${line.replace('const SERIES', 'const  SERIES').replaceAll("'", '"')}`)).stdout, `${version}\n`);
});

for (const [name, file] of [['compiler', rust], ['runtime', php]]) {
  const refused = (message) => (error) => error.code === 1 && error.stdout === '' && error.stderr.startsWith(`${file} ${message}`);
  test(`fails when the ${name} declares another series`, async (t) => {
    await assert.rejects(run(t, file, other), refused('declares series 0.9, but Cargo.toml is '));
    await assert.rejects(run(t, file, (line) => `// ${line.trim()}\n${other(line)}`), refused('declares series 0.9, but Cargo.toml is '));
  });
  test(`fails when the ${name} declares no series, or two`, async (t) => {
    await assert.rejects(run(t, file, (line) => `// ${line.trim()}`), refused('must declare SERIES exactly once on a line of its own; found 0.'));
    await assert.rejects(run(t, file, (line) => `${line}\n${other(line)}`), refused('must declare SERIES exactly once on a line of its own; found 2.'));
  });
}
