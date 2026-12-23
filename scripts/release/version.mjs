import { execFile } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

export const root = new URL('../../', import.meta.url);
const exec = promisify(execFile);

/** Whether the module at `url` is the script Node was started with. */
export const isEntry = (url) => Boolean(process.argv[1]) && pathToFileURL(resolve(process.argv[1])).href === url;

/**
 * Checks that the checkout is at `revision` and that `inputs` match it. With `workingTree`,
 * uncommitted changes are allowed for a local test archive. `label` names the sources in errors.
 */
export async function assertReleaseSources({ revision, inputs, workingTree, label }) {
  if (!/^[0-9a-f]{40}$/.test(revision)) throw new Error('Supply the exact 40-character Git source revision.');
  const cwd = fileURLToPath(root);
  const observed = (await exec('git', ['rev-parse', 'HEAD'], { cwd })).stdout.trim();
  if (observed !== revision) throw new Error('Source revision differs from the observed checkout HEAD.');
  const untracked = (await exec('git', ['ls-files', '--others', '--exclude-standard', '--', ...inputs], { cwd })).stdout.trim();
  if (untracked && !workingTree) throw new Error(`Uncommitted ${label.toLowerCase()} source files exist; commit the release sources or use --working-tree only for a local test archive.`);
  try { await exec('git', ['diff', '--quiet', 'HEAD', '--', ...inputs], { cwd }); }
  catch (error) {
    if (error.code !== 1 || !workingTree) throw new Error(`${label} sources differ from HEAD. Commit the release sources first; --working-tree is only for explicitly labelled local test artifacts.`);
  }
}
export async function releaseVersion(requested, readManifest = (file) => readFile(new URL(file, root), 'utf8')) {
  const cargo = await readManifest('Cargo.toml');
  const version = cargo.match(/^version\s*=\s*"([^"]+)"/m)?.[1];
  if (!version || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(version)) throw new Error('Cargo.toml must declare a semantic release version.');
  for (const file of ['packages/cli/package.json', 'packages/create-spacepress/package.json']) {
    const metadata = JSON.parse(await readManifest(file));
    if (metadata.version !== version) throw new Error(`${file} version ${metadata.version} differs from Cargo.toml ${version}. Update all three before packaging.`);
    for (const [name, wanted] of Object.entries(metadata.optionalDependencies ?? {})) {
      if (wanted !== version) throw new Error(`${file} pins ${name}@${wanted}; platform compiler packages must be exactly ${version}.`);
    }
  }
  // The compiler, the runtime and the schemas they exchange name the release series, such as 1.1.
  const series = version.split('.', 2).join('.');
  const older = [];
  // The PHP pattern is require_series()'s in src/runtime_assets.rs: a declaration on a line of its own, and only one.
  for (const [file, pattern] of [['src/platform.rs', /^pub const SERIES: &str = "([^"]*)";/gm], ['runtime/SpacePress/Schema.php', /^\s*(?:public\s+)?const\s+SERIES\s*=\s*(?:'([^']*)'|"([^"]*)")\s*;/gm]]) {
    const source = await readManifest(file);
    const declared = [...source.matchAll(pattern)];
    if (declared.length !== 1) throw new Error(`${file} must declare SERIES exactly once on a line of its own; found ${declared.length}.`);
    const found = declared[0][1] ?? declared[0][2];
    if (found !== series) throw new Error(`${file} declares series ${found}; version ${version} needs ${series}. Keep the previous series in COMPATIBLE_SERIES.`);
    older.push([...(source.match(/COMPATIBLE_SERIES[^=]*=([^;]*);/)?.[1] ?? '').matchAll(/["'](\d+\.\d+)["']/g)].map(([, name]) => name).join(', '));
  }
  if (older[0] !== older[1]) throw new Error(`COMPATIBLE_SERIES differs: src/platform.rs accepts ${older[0] || 'none'}, runtime/SpacePress/Schema.php accepts ${older[1] || 'none'}.`);
  if (requested && requested.replace(/^v/, '') !== version) throw new Error(`Requested release ${requested} differs from package version ${version}.`);
  return version;
}

if (isEntry(import.meta.url)) {
  releaseVersion(process.argv[2]).then((version) => process.stdout.write(`${version}\n`), (error) => { process.stderr.write(`${error.message}\n`); process.exitCode = 1; });
}
