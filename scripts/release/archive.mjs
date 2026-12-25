import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFile, cp, lstat, mkdir, mkdtemp, open, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { assetName, digest } from '../../packages/cli/lib/release.mjs';
import { NOTICE_FILE } from './runtime-archive.mjs';
import { assertReleaseSources, isEntry, releaseVersion, root } from './version.mjs';

const exec = promisify(execFile);

export async function archive({ binary, target, output, revision, workingTree = false }) {
  const version = await releaseVersion();
  await assertReleaseSources({
    revision, workingTree, label: 'Compiler/runtime',
    inputs: ['types', 'src', 'crates', 'runtime', 'scripts', 'packages/frontend', 'build.rs', 'Cargo.toml', 'Cargo.lock', 'rust-toolchain', 'LICENSE', 'LICENSING.md', 'licenses'],
  });
  if (!(await lstat(binary)).isFile()) throw new Error('Release binary must be a regular file.');
  const name = assetName({ version, target });
  await mkdir(output, { recursive: true });
  const destination = join(output, name);
  const reserve = await open(destination, 'wx');
  let stage;
  try {
    await reserve.close();
    stage = await mkdtemp(join(tmpdir(), 'spacepress-release-'));
    await copyFile(binary, join(stage, 'spacepress'));
    await cp(new URL('types/spacepress/', root), join(stage, 'types'), { recursive: true });
    await mkdir(join(stage, 'licenses'));
    for (const name of ['LICENSE', 'LICENSING.md', 'Cargo.lock']) await copyFile(new URL(name, root), join(stage, name));
    for (const notice of ['types/node/LICENSE', 'types/undici-types/LICENSE']) {
      const destination = join(stage, 'licenses', notice);
      await mkdir(dirname(destination), { recursive: true });
      await copyFile(new URL(notice, root), destination);
    }
    // Cargo.lock owns versions/checksums; retain upstream license text as well as expressions.
    const metadata = JSON.parse((await exec('cargo', ['metadata', '--locked', '--format-version', '1', '--filter-platform', target], {
      cwd: fileURLToPath(root), maxBuffer: 16 * 1024 * 1024,
    })).stdout);
    const dependencies = [];
    const upstreamNotices = new Map();
    /** Standard license texts kept in this repository, for dependencies that ship none. */
    const canonical = { 'MPL-2.0': 'licenses/MPL-2.0.txt' };
    for (const dependency of metadata.packages.filter((dependency) => dependency.source !== null)) {
      const directory = dirname(dependency.manifest_path);
      const retained = new Set();
      const retain = async (relative, write) => {
        const destination = join(stage, 'licenses/rust', `${dependency.name}-${dependency.version}`, relative);
        await mkdir(dirname(destination), { recursive: true });
        await write(destination);
        retained.add(relative);
      };
      async function crateNotices(path, prefix = '') {
        for (const entry of await readdir(path, { withFileTypes: true })) {
          const relative = join(prefix, entry.name);
          if (entry.isDirectory() && !['target', '.git'].includes(entry.name)) await crateNotices(join(path, entry.name), relative);
          if (!entry.isFile() || !NOTICE_FILE.test(entry.name)) continue;
          await retain(relative, (destination) => copyFile(join(directory, relative), destination));
        }
      }
      await crateNotices(directory);
      if (dependency.license_file) {
        const relative = dependency.license_file;
        if (relative.startsWith('/') || relative.split(/[\\/]/).includes('..')) throw new Error(`License file escapes dependency ${dependency.name}.`);
        await retain(relative, (destination) => copyFile(join(directory, relative), destination));
      }
      let upstreamNotice;
      if (!retained.size && canonical[dependency.license]) {
        // Some crates (servo's selectors) ship no license file in the tarball or the repository;
        // their files carry the notice header, and the license itself is the standard text.
        await retain('LICENSE', (destination) => copyFile(new URL(canonical[dependency.license], root), destination));
      }
      if (!retained.size) {
        // Some Oxc crates omit the workspace license from their registry tarball.
        // Recover it only from the exact Git revision recorded by Cargo's package.
        const vcs = JSON.parse(await readFile(join(directory, '.cargo_vcs_info.json'), 'utf8'));
        const repository = new URL(dependency.repository);
        if (repository.hostname !== 'github.com' || !/^[a-f0-9]{40}$/.test(vcs.git?.sha1)) throw new Error(`No verifiable original license notice for ${dependency.name}.`);
        // `repository` may point inside the repo (`/owner/repo/tree/main/crate`); raw files live at /owner/repo/<sha>/.
        const [owner, repo] = repository.pathname.split('/').filter(Boolean);
        if (!owner || !repo) throw new Error(`No verifiable original license notice for ${dependency.name}.`);
        // Repositories name the file differently (taffy keeps LICENSE.md); take the first that exists.
        const base = `https://raw.githubusercontent.com/${owner}/${repo.replace(/\.git$/, '')}/${vcs.git.sha1}/`;
        let url, bytes, status;
        for (const name of ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'LICENSE-MIT', 'LICENSE-APACHE', 'COPYING']) {
          url = base + name;
          bytes = upstreamNotices.get(url);
          if (bytes) break;
          const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
          status = response.status;
          if (!response.ok) { await response.body?.cancel(); continue; }
          bytes = Buffer.from(await response.arrayBuffer());
          if (!bytes.length || bytes.length > 1024 * 1024) throw new Error(`Invalid upstream notice size for ${dependency.name}.`);
          upstreamNotices.set(url, bytes);
          break;
        }
        if (!bytes) throw new Error(`Cannot retrieve original license for ${dependency.name} from its recorded source revision (HTTP ${status}).`);
        await retain(url.slice(base.length), (destination) => writeFile(destination, bytes));
        upstreamNotice = { url, sha256: createHash('sha256').update(bytes).digest('hex') };
      }
      dependencies.push({ name: dependency.name, version: dependency.version, source: dependency.source, repository: dependency.repository, license: dependency.license, notices: [...retained].sort(), ...(upstreamNotice ? { upstreamNotice } : {}) });
    }
    await writeFile(join(stage, 'licenses/DEPENDENCIES.json'), JSON.stringify(dependencies.sort((a, b) => `${a.name}@${a.version}`.localeCompare(`${b.name}@${b.version}`)), null, 2) + '\n');
    await writeFile(join(stage, 'SOURCE.json'), JSON.stringify({
      version, target, revision, sourceKind: workingTree ? 'local-working-tree-test' : 'git-commit', source: `https://github.com/spacefast/spacepress/tree/${revision}`,
      signed: false, licenses: `LICENSE is MIT and LICENSING.md maps every component to its license. The compiled spacepress CLI binary is MIT and embeds no GPL PHP runtime files (those are distributed separately in spacepress-runtime-v${version}.tar.gz under GPL-2.0-or-later). Rust notices and metadata are under licenses/rust/ and licenses/DEPENDENCIES.json; exact versions and registry checksums are recorded in Cargo.lock.`,
    }, null, 2) + '\n');
    // GNU tar treats a drive letter in the archive argument as a remote host.
    await exec('tar', ['-czf', name, '-C', stage, 'spacepress', 'LICENSE', 'LICENSING.md', 'Cargo.lock', 'SOURCE.json', 'licenses', 'types'], { cwd: output });
    const sha256 = await digest(destination);
    await writeFile(`${destination}.sha256`, `${sha256}  ${name}\n`, { flag: 'wx' });
    return { name, sha256, target, version, revision };
  } catch (error) { await rm(destination, { force: true }); throw error; }
  finally { if (stage !== undefined) await rm(stage, { recursive: true, force: true }); }
}

if (isEntry(import.meta.url)) {
  const [binary, target, output, revision, mode] = process.argv.slice(2);
  if (!binary || !target || !output || !revision) throw new Error('Usage: node scripts/release/archive.mjs <binary> <rust-target> <output-directory> <source-revision>');
  if (mode && mode !== '--working-tree') throw new Error('Unknown archive option.');
  process.stdout.write(JSON.stringify(await archive({ binary: resolve(binary), target, output: resolve(output), revision, workingTree: mode === '--working-tree' })) + '\n');
}
