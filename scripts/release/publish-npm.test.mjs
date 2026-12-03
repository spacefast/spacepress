import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { test } from 'node:test';
import {
  DEFAULT_REGISTRY,
  defaultDistTag,
  parseArgs,
  publishRelease,
  releasePackages,
  resolveTarballs,
  tarballFilename,
} from './publish-npm.mjs';

async function seedTarballs(dir, version, names = releasePackages()) {
  for (const name of names) {
    await writeFile(join(dir, tarballFilename(name, version)), `tarball:${name}@${version}`);
  }
}

test('releasePackages puts platform packages before spacepress and create-spacepress', () => {
  const packages = releasePackages();
  const cliIndex = packages.indexOf('spacepress');
  const scaffolderIndex = packages.indexOf('create-spacepress');
  assert.ok(cliIndex > 0, 'platform packages must precede spacepress');
  assert.equal(scaffolderIndex, packages.length - 1, 'create-spacepress must be last');
  for (const name of packages.slice(0, cliIndex)) {
    assert.match(name, /^@spacepress\/cli-/);
  }
});

test('defaultDistTag routes prereleases to next and stable versions to latest', () => {
  assert.equal(defaultDistTag('1.0.0'), 'latest');
  assert.equal(defaultDistTag('0.3.2'), 'latest');
  assert.equal(defaultDistTag('1.0.0-rc.1'), 'next');
  assert.equal(defaultDistTag('1.0.0-alpha.0'), 'next');
});

test('parseArgs validates options and positional arguments', () => {
  assert.deepEqual(parseArgs(['release', 'v1.0.0', '--tag', 'beta', '--dry-run']), {
    releaseDir: 'release',
    requestedVersion: 'v1.0.0',
    tag: 'beta',
    dryRun: true,
    registry: DEFAULT_REGISTRY,
  });
  assert.throws(() => parseArgs([]), /Usage:/);
  assert.throws(() => parseArgs(['release', '--tag']), /--tag requires a value/);
  assert.throws(() => parseArgs(['release', '--unknown']), /Unknown option/);
});

test('resolveTarballs fails fast when any expected tarball is missing', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'spacepress-publish-missing-'));
  try {
    await writeFile(join(dir, 'spacepress-1.0.0.tgz'), 'tarball');
    await assert.rejects(
      resolveTarballs(dir, '1.0.0'),
      /Release tarballs missing.*spacepress-cli-darwin-arm64-1\.0\.0\.tgz/,
    );
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('publishRelease publishes in order, skips already-published packages, and verifies registry visibility', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'spacepress-publish-ok-'));
  try {
    const version = '1.0.0';
    await seedTarballs(dir, version);

    const visible = new Set(['@spacepress/cli-darwin-arm64']);
    const pendingPolls = new Map();
    const calls = [];
    const logs = [];

    const runCommand = (cmd, args) => {
      calls.push([cmd, ...args]);
      if (args[0] === 'view') {
        const spec = args[1];
        const pkgName = spec.slice(0, spec.lastIndexOf('@'));
        if (visible.has(pkgName)) {
          return { status: 0, stdout: JSON.stringify(version), stderr: '' };
        }
        const remaining = pendingPolls.get(pkgName);
        if (remaining !== undefined) {
          if (remaining <= 1) {
            visible.add(pkgName);
            return { status: 0, stdout: JSON.stringify(version), stderr: '' };
          }
          pendingPolls.set(pkgName, remaining - 1);
        }
        return { status: 1, stdout: '', stderr: 'npm error code E404\nnpm error 404 Not Found' };
      }
      if (args[0] === 'publish') {
        const file = args[1];
        const match = releasePackages().find((name) => basename(file) === tarballFilename(name, version));
        assert.ok(match, `unexpected tarball path: ${file}`);
        // Simulate registry lag on spacepress so verification must poll once.
        if (match === 'spacepress') {
          pendingPolls.set(match, 2);
        } else {
          visible.add(match);
        }
        return { status: 0, stdout: `+ ${match}@${version}\n`, stderr: '' };
      }
      throw new Error(`Unexpected command: ${cmd} ${args.join(' ')}`);
    };

    const result = await publishRelease(dir, {
      version,
      runCommand,
      verifyAttempts: 3,
      verifyDelayMs: 1,
      wait: async () => {},
      log: (line) => logs.push(line),
    });

    assert.deepEqual(result.skipped, ['@spacepress/cli-darwin-arm64']);
    assert.deepEqual(result.published, releasePackages().filter((name) => name !== '@spacepress/cli-darwin-arm64'));
    assert.equal(result.tag, 'latest');

    const publishCalls = calls.filter(([, sub]) => sub === 'publish');
    assert.equal(publishCalls.length, releasePackages().length - 1);
    assert.ok(publishCalls.at(-2)[2].endsWith('spacepress-1.0.0.tgz'));
    assert.ok(publishCalls.at(-1)[2].endsWith('create-spacepress-1.0.0.tgz'));
    assert.ok(publishCalls[0].includes('--access') && publishCalls[0].includes('public'));
    assert.ok(publishCalls[0].includes('--ignore-scripts'));
    assert.ok(logs.some((line) => line.includes('Waiting for npm registry to serve spacepress@1.0.0')));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('publishRelease handles EPUBLISHCONFLICT idempotently and supports --dry-run', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'spacepress-publish-conflict-'));
  try {
    const version = '1.0.0-rc.1';
    const subset = ['@spacepress/cli-darwin-arm64', 'spacepress'];
    await seedTarballs(dir, version, subset);

    const dryCalls = [];
    const dry = await publishRelease(dir, {
      version,
      packages: subset,
      dryRun: true,
      runCommand: (cmd, args) => {
        dryCalls.push(args);
        return { status: 0, stdout: '', stderr: '' };
      },
      log: () => {},
    });
    assert.equal(dry.tag, 'next');
    assert.deepEqual(dry.published, subset);
    assert.ok(dryCalls.every((args) => args[0] === 'publish' && args.includes('--dry-run') && args.includes('next')));

    let viewCalls = 0;
    const conflict = await publishRelease(dir, {
      version,
      packages: subset,
      runCommand: (_cmd, args) => {
        if (args[0] === 'view') {
          viewCalls += 1;
          if (viewCalls <= 2) return { status: 1, stdout: '', stderr: 'E404' };
          return { status: 0, stdout: JSON.stringify(version), stderr: '' };
        }
        return {
          status: 1,
          stdout: '',
          stderr: 'npm error code EPUBLISHCONFLICT\nYou cannot publish over the previously published versions: 1.0.0-rc.1.',
        };
      },
      verifyAttempts: 2,
      verifyDelayMs: 1,
      wait: async () => {},
      log: () => {},
    });
    assert.deepEqual(conflict.published, []);
    assert.deepEqual(conflict.skipped, subset);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
