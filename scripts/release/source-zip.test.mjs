import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { assetName, releaseTargets } from '../../packages/cli/lib/release.mjs';
import { writeCompilerAssets } from './compiler-assets.mjs';
import { includeSourcePath, packageSourceZip, stripCargoWorkspace } from './source-zip.mjs';
import { releaseVersion, root } from './version.mjs';

const repoRoot = fileURLToPath(root);

test('includeSourcePath keeps compiler/runtime inputs and drops site, docs, and composer vendor trees', () => {
  for (const included of [
    'Cargo.toml',
    'build.rs',
    'LICENSE',
    'LICENSING.md',
    'licenses/GPL-2.0-or-later.txt',
    'src/host.rs',
    'scripts/dev/studio-download.mjs',
    'crates/oxc-browserslist/Cargo.toml',
    'runtime/SpacePress/Wp/Plugin.php',
    'runtime/admin/.manifest.json',
    'tests/fixtures/platform.json',
    'examples/pantry/spacepress.config.ts',
  ]) {
    assert.equal(includeSourcePath(included), true, included);
  }
  for (const excluded of [
    'www/index.html',
    'docs/getting-started.md',
    'packages/cli/package.json',
    'runtime/vendor/autoload.php',
    'runtime/composer.json',
    'runtime/admin/.gitignore',
    'runtime/SpacePress/vendor-prefixed/pkg/README.md',
    'runtime/SpacePress/vendor-prefixed/pkg/tests/FooTest.php',
  ]) {
    assert.equal(includeSourcePath(excluded), false, excluded);
  }
});

test('stripCargoWorkspace removes only the [workspace] table', () => {
  const before =
    '[package]\nname = "spacepress"\nversion = "0.3.2"\n\n[workspace]\nmembers = [".", "migrate"]\nresolver = "2"\n\n[dependencies]\nserde = "1"\n';
  assert.equal(
    stripCargoWorkspace(before),
    '[package]\nname = "spacepress"\nversion = "0.3.2"\n\n[dependencies]\nserde = "1"\n',
  );
});

test('packageSourceZip emits a deterministic, unzippable trimmed archive with SOURCE.json', async () => {
  const revision = execFileSync('git', ['-C', repoRoot, 'rev-parse', 'HEAD'], {
    encoding: 'utf8',
  }).trim();
  const version = await releaseVersion();
  const dir = await mkdtemp(path.join(tmpdir(), 'spacepress-source-zip-test-'));
  try {
    const out1 = path.join(dir, 'run1');
    const out2 = path.join(dir, 'run2');
    const first = await packageSourceZip({ output: out1, revision });
    const second = await packageSourceZip({ output: out2, revision });

    assert.equal(first.sha256, second.sha256, 'archive bytes must be deterministic across runs');
    assert.equal(first.fileCount, second.fileCount);
    assert.ok(first.fileCount > 100, `expected >100 files, got ${first.fileCount}`);

    // Verify with the system unzip tool that headers, CRCs, and extraction are valid.
    execFileSync('unzip', ['-t', '-q', first.archivePath]);
    const extracted = path.join(dir, 'extracted');
    execFileSync('unzip', ['-q', first.archivePath, '-d', extracted]);

    const provenance = JSON.parse(await readFile(path.join(extracted, 'SOURCE.json'), 'utf8'));
    assert.deepEqual(provenance, {
      repository: 'spacefast/spacepress',
      revision,
      version,
      sourceKind: 'git-commit',
    });

    const manifest = await readFile(path.join(extracted, 'Cargo.toml'), 'utf8');
    assert.doesNotMatch(manifest, /^\[workspace\]$/m);
    assert.match(manifest, /^name = "spacepress"$/m);

    await readFile(path.join(extracted, 'src/host.rs'), 'utf8');
    await readFile(path.join(extracted, 'scripts/dev/studio-download.mjs'), 'utf8');
    await readFile(path.join(extracted, 'runtime/SpacePress/Wp/Plugin.php'), 'utf8');
    await assert.rejects(readFile(path.join(extracted, 'CONTRIBUTING.md'), 'utf8'));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('compiler-assets.mjs requires spacepress-source.zip and records its checksum', async () => {
  const revision = 'a'.repeat(40);
  const version = await releaseVersion();
  const dir = await mkdtemp(path.join(tmpdir(), 'spacepress-compiler-assets-test-'));
  try {
    await writeFile(path.join(dir, 'spacepress.wasm'), 'wasm-bytes');
    for (const target of releaseTargets) {
      const name = assetName({ version, target });
      const bytes = Buffer.from(`archive-${target}`);
      const digest = createHash('sha256').update(bytes).digest('hex');
      await writeFile(path.join(dir, name), bytes);
      await writeFile(path.join(dir, `${name}.sha256`), `${digest}  ${name}\n`);
    }

    await assert.rejects(
      writeCompilerAssets(dir, revision, version),
      /Release assets missing: spacepress-source\.zip/,
    );

    const zipBytes = Buffer.from('source-zip-bytes');
    const zipHash = createHash('sha256').update(zipBytes).digest('hex');
    await writeFile(path.join(dir, 'spacepress-source.zip'), zipBytes);

    const manifest = await writeCompilerAssets(dir, revision, version);
    assert.equal(manifest.version, version);
    assert.equal(manifest.revision, revision);
    assert.equal(manifest.files['spacepress-source.zip'], zipHash);
    assert.equal(
      manifest.files['spacepress.wasm'],
      createHash('sha256').update('wasm-bytes').digest('hex'),
    );
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
