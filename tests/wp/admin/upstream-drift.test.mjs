// Admin dependency provenance and design-token freshness guard.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { access, readdir, readFile } from 'node:fs/promises';

const root = new URL('../../../runtime/admin/', import.meta.url);
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const STABLE_SEMVER = /^\d+\.\d+\.\d+$/;

function stripQuotes(value) {
  const trimmed = value.trim();
  if ((trimmed.startsWith("'") && trimmed.endsWith("'")) || (trimmed.startsWith('"') && trimmed.endsWith('"'))) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseWorkspaceWordPressPins(yaml) {
  const sections = { catalog: new Map(), overrides: new Map() };
  let section = null;
  for (const line of yaml.split('\n')) {
    if (/^\S/.test(line)) {
      const match = line.match(/^(catalog|overrides):/);
      section = match ? match[1] : null;
      continue;
    }
    if (!section) continue;
    const entry = line.match(/^\s+(['"]?@wordpress\/[^:'"]+['"]?):\s*([^\s#]+)/);
    if (!entry) continue;
    sections[section].set(stripQuotes(entry[1]), stripQuotes(entry[2]));
  }
  return sections;
}

function parseLockfileWordPressVersions(yaml) {
  const found = [];
  let section = null;
  let currentPackage = null;
  for (const line of yaml.split('\n')) {
    if (/^\S/.test(line)) {
      const match = line.match(/^([a-zA-Z]+):/);
      section = match ? match[1] : null;
      currentPackage = null;
      continue;
    }
    if (section === 'overrides') {
      const match = line.match(/^\s+(['"]?@wordpress\/[^:'"]+['"]?):\s*([^\s#]+)/);
      if (match) {
        found.push({ source: 'overrides', pkg: stripQuotes(match[1]), version: stripQuotes(match[2]) });
      }
    } else if (section === 'packages') {
      const match = line.match(/^  (['"]?@wordpress\/[^@'"]+)@([^'":]+)['"]?:\s*$/);
      if (match) {
        found.push({ source: 'packages', pkg: stripQuotes(match[1]), version: stripQuotes(match[2]) });
      }
    } else if (section === 'catalogs' || section === 'importers') {
      const pkgMatch = line.match(/^\s+(['"]?@wordpress\/[^:'"]+['"]?):\s*$/);
      if (pkgMatch) {
        currentPackage = stripQuotes(pkgMatch[1]);
        continue;
      }
      if (currentPackage) {
        const verMatch = line.match(/^\s+version:\s*([^\s#]+)/);
        if (verMatch) {
          const version = stripQuotes(verMatch[1]).split('(')[0];
          found.push({ source: section, pkg: currentPackage, version });
          currentPackage = null;
        } else if (/^\s{0,6}\S/.test(line)) {
          currentPackage = null;
        }
      }
    } else if (section === 'snapshots') {
      const topMatch = line.match(/^  (['"]?@wordpress\/[^@'"]+)@([^'":(]+)/);
      if (topMatch) {
        found.push({ source: 'snapshots', pkg: stripQuotes(topMatch[1]), version: stripQuotes(topMatch[2]) });
      } else {
        const depMatch = line.match(/^\s+(['"]?@wordpress\/[^:'"]+['"]?):\s*([^\s#]+)/);
        if (depMatch) {
          const version = stripQuotes(depMatch[2]).split('(')[0];
          found.push({ source: 'snapshots', pkg: stripQuotes(depMatch[1]), version });
        }
      }
    }
  }
  return found;
}

test('admin provenance manifest tracks pinned stable @wordpress packages with no prerelease pins or dead snapshots', async () => {
  const inventory = JSON.parse(await readFile(new URL('upstream-inventory.json', root), 'utf8'));
  assert.equal(inventory.format, 2, 'provenance manifest uses format 2');
  assert.equal('upstreamCommit' in inventory, false, 'no untracked upstreamCommit: null field');
  assert.equal(inventory.wordpressPackages?.allowPrereleaseCanaries, false);

  const workspace = await readFile(new URL('apps/pnpm-workspace.yaml', root), 'utf8');
  const lockfile = await readFile(new URL('apps/pnpm-lock.yaml', root), 'utf8');
  assert.equal(sha256(workspace), inventory.workspaceSha256, 'refresh workspaceSha256 in runtime/admin/upstream-inventory.json');
  assert.equal(sha256(lockfile), inventory.lockfileSha256, 'refresh lockfileSha256 in runtime/admin/upstream-inventory.json');

  const workspacePins = parseWorkspaceWordPressPins(workspace);
  assert.ok(workspacePins.catalog.size > 0, 'pnpm-workspace.yaml catalog must declare @wordpress/* pins');
  assert.ok(workspacePins.overrides.size > 0, 'pnpm-workspace.yaml overrides must declare @wordpress/* pins');

  for (const [section, pins] of Object.entries(workspacePins)) {
    for (const [pkg, version] of pins) {
      assert.match(
        version,
        STABLE_SEMVER,
        `pnpm-workspace.yaml ${section} pin ${pkg}@${version} must be a stable semver release without prerelease suffix`
      );
    }
  }

  const keyPins = inventory.wordpressPackages?.keyPins;
  assert.ok(keyPins && Object.keys(keyPins).length > 0, 'upstream-inventory.json must list wordpressPackages.keyPins');
  for (const [pkg, version] of Object.entries(keyPins)) {
    assert.match(version, STABLE_SEMVER, `upstream-inventory.json keyPins[${pkg}] must be a stable semver release`);
    assert.equal(
      workspacePins.catalog.get(pkg),
      version,
      `upstream-inventory.json keyPins[${pkg}] (${version}) must match pnpm-workspace.yaml catalog (${workspacePins.catalog.get(pkg)})`
    );
    if (workspacePins.overrides.has(pkg)) {
      assert.equal(
        workspacePins.overrides.get(pkg),
        version,
        `upstream-inventory.json keyPins[${pkg}] (${version}) must match pnpm-workspace.yaml overrides (${workspacePins.overrides.get(pkg)})`
      );
    }
  }

  const lockVersions = parseLockfileWordPressVersions(lockfile);
  assert.ok(
    lockVersions.some(entry => entry.source === 'packages'),
    'pnpm-lock.yaml must contain resolved @wordpress/* packages'
  );
  for (const { source, pkg, version } of lockVersions) {
    assert.match(
      version,
      STABLE_SEMVER,
      `pnpm-lock.yaml ${source} resolution ${pkg}@${version} must be a stable semver release without prerelease suffix`
    );
  }

  await assert.rejects(
    access(new URL('upstream-metadata/', root)),
    { code: 'ENOENT' },
    'dead runtime/admin/upstream-metadata/ snapshots must stay removed'
  );
});

async function sources(dir, extensions) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules') continue;
    const path = new URL(entry.name + (entry.isDirectory() ? '/' : ''), dir);
    if (entry.isDirectory()) files.push(...await sources(path, extensions));
    else if (extensions.some(extension => entry.name.endsWith(extension))) files.push(path);
  }
  return files;
}

test('admin styles only consume design tokens provided by the shipped theme', async () => {
  const built = await sources(new URL('build/', root), ['.js']);
  const source = (await Promise.all(['packages', 'routes', 'fields', 'dashboard-widgets'].map(
    dir => sources(new URL(`apps/${dir}/`, root), ['.css', '.scss', '.ts', '.tsx'])
  ))).flat();
  const texts = await Promise.all([...built, ...source].map(async path => {
    const text = (await readFile(path, 'utf8')).replaceAll('\\n', '\n');
    return [path.pathname, path.pathname.endsWith('.js') ? text : text.replace(/\/\*[\s\S]*?\*\//g, '')];
  }));
  const definitions = new Set(texts.flatMap(([, text]) =>
    [...text.matchAll(/(--wpds-[\w-]+)\s*:/g)].map(match => match[1])
  ));
  assert.ok(definitions.has('--wpds-color-background-surface-neutral'), 'theme tokens are bundled');
  const missing = texts.flatMap(([path, text]) =>
    [...new Set([...text.matchAll(/var\(\s*(--wpds-[\w-]+)/g)].map(match => match[1]))]
      .filter(token => !definitions.has(token)).map(token => `${path}: ${token}`)
  );
  assert.deepEqual(missing, [], 'undefined design tokens silently discard CSS declarations');
});
