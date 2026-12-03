// Admin dependency provenance and design-token freshness guard.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { access, readdir, readFile } from 'node:fs/promises';

const root = new URL('../../../runtime/admin/', import.meta.url);
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

test('admin provenance manifest tracks pinned stable @wordpress packages with no canary pins or dead snapshots', async () => {
  const inventory = JSON.parse(await readFile(new URL('upstream-inventory.json', root), 'utf8'));
  assert.equal(inventory.format, 2, 'provenance manifest uses format 2');
  assert.equal('upstreamCommit' in inventory, false, 'no untracked upstreamCommit: null field');
  assert.equal(inventory.wordpressPackages?.allowPrereleaseCanaries, false);

  const workspace = await readFile(new URL('apps/pnpm-workspace.yaml', root), 'utf8');
  const lockfile = await readFile(new URL('apps/pnpm-lock.yaml', root), 'utf8');
  assert.equal(sha256(workspace), inventory.workspaceSha256, 'refresh workspaceSha256 in runtime/admin/upstream-inventory.json');
  assert.equal(sha256(lockfile), inventory.lockfileSha256, 'refresh lockfileSha256 in runtime/admin/upstream-inventory.json');

  assert.doesNotMatch(workspace, /@wordpress\/[^\n]*-next\./, 'pnpm-workspace.yaml must pin published stable @wordpress/* versions');
  assert.doesNotMatch(lockfile, /@wordpress\/[^\n]*-next\./, 'pnpm-lock.yaml must resolve only published stable @wordpress/* versions');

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
