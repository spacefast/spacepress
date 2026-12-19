// Publishes the packed SpacePress CLI npm tarballs from an assembled release directory
// in dependency order: per-platform @spacepress/cli-* packages first, then spacepress,
// then create-spacepress.
//
// In CI this runs under npm Trusted Publishing (GitHub Actions OIDC, id-token: write)
// with no stored NPM_TOKEN. Already-published versions are skipped so reruns resume cleanly.
//
//   node scripts/release/publish-npm.mjs <release dir> [expected version] [--tag <tag>] [--dry-run] [--registry <url>]
import { spawnSync } from 'node:child_process';
import { access } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { platformPackages } from '../../packages/cli/lib/release.mjs';
import { isEntry, releaseVersion } from './version.mjs';

export const DEFAULT_REGISTRY = 'https://registry.npmjs.org';
// npm registry CDN ingestion for multi-megabyte platform tarballs can lag publish
// acknowledgement by ~6-10 minutes (observed on v0.3.3-rc.1), so allow 15 minutes.
const DEFAULT_VERIFY_ATTEMPTS = 60;
const DEFAULT_VERIFY_DELAY_MS = 15_000;
const DEFAULT_PROBE_TIMEOUT_MS = 30_000;

export function releasePackages() {
  return [
    ...Object.values(platformPackages).map(({ name }) => name),
    'spacepress',
    'create-spacepress',
  ];
}

/** How `npm pack` names a package's tarball, before `-<version>.tgz`. */
export function tarballPrefix(name) {
  return name.replace(/^@/, '').replace('/', '-');
}

export function tarballFilename(name, version) {
  return `${tarballPrefix(name)}-${version}.tgz`;
}

export function defaultDistTag(version) {
  return version.includes('-') ? 'next' : 'latest';
}

export function parseArgs(args) {
  const parsed = {
    releaseDir: undefined,
    requestedVersion: undefined,
    tag: undefined,
    dryRun: false,
    registry: DEFAULT_REGISTRY,
  };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--dry-run') {
      parsed.dryRun = true;
      continue;
    }
    if (arg === '--tag' || arg === '--registry') {
      const value = args[i + 1];
      if (!value || value.startsWith('-')) throw new Error(`${arg} requires a value.`);
      if (arg === '--tag') parsed.tag = value;
      else parsed.registry = value;
      i += 1;
      continue;
    }
    if (arg.startsWith('-')) throw new Error(`Unknown option: ${arg}`);
    if (!parsed.releaseDir) {
      parsed.releaseDir = arg;
    } else if (!parsed.requestedVersion) {
      parsed.requestedVersion = arg;
    } else {
      throw new Error(`Unexpected argument: ${arg}`);
    }
  }
  if (!parsed.releaseDir) {
    throw new Error('Usage: node scripts/release/publish-npm.mjs <release dir> [expected version] [--tag <tag>] [--dry-run] [--registry <url>]');
  }
  return parsed;
}

export async function resolveTarballs(releaseDir, version, names = releasePackages()) {
  const entries = names.map((name) => ({
    name,
    filename: tarballFilename(name, version),
    tarball: join(releaseDir, tarballFilename(name, version)),
  }));
  const missing = [];
  for (const entry of entries) {
    try {
      await access(entry.tarball);
    } catch {
      missing.push(entry.filename);
    }
  }
  if (missing.length > 0) {
    throw new Error(`Release tarballs missing in ${releaseDir}: ${missing.join(', ')}`);
  }
  return entries;
}

function defaultRunCommand(command, args, { timeout } = {}) {
  const result = spawnSync(command, args, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    timeout,
  });
  return {
    status: result.status,
    stdout: result.stdout ?? '',
    stderr: result.stderr ?? '',
    error: result.error,
  };
}

function combinedOutput(result) {
  return [result.stdout, result.stderr].filter(Boolean).join('\n').trim();
}

export function isAlreadyPublishedConflict(output) {
  return /\bEPUBLISHCONFLICT\b|cannot publish over (?:the )?previously published versions?/i.test(output);
}

export function isPublished(name, version, {
  runCommand = defaultRunCommand,
  registry = DEFAULT_REGISTRY,
  timeoutMs = DEFAULT_PROBE_TIMEOUT_MS,
} = {}) {
  const result = runCommand(
    'npm',
    ['view', `${name}@${version}`, 'version', '--json', '--registry', registry],
    { timeout: timeoutMs },
  );
  if (result.status !== 0) {
    if (result.error) {
      throw new Error(`Unable to check ${name}@${version} on npm: ${result.error.message}`);
    }
    const output = combinedOutput(result);
    if (/\bE404\b|\b404 Not Found\b/i.test(output)) return false;
    throw new Error(`Unable to check ${name}@${version} on npm${output ? `:\n${output}` : ''}`);
  }
  const trimmed = result.stdout.trim();
  if (!trimmed) return false;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    throw new Error(`npm view returned invalid JSON for ${name}@${version}: ${trimmed}`);
  }
  return parsed === version;
}

async function verifyPublished(names, version, {
  runCommand,
  registry,
  attempts = DEFAULT_VERIFY_ATTEMPTS,
  delayMs = DEFAULT_VERIFY_DELAY_MS,
  wait = delay,
  log,
}) {
  let missing = [...names];
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const stillMissing = [];
    for (const name of missing) {
      if (!isPublished(name, version, { runCommand, registry })) {
        stillMissing.push(name);
      }
    }
    if (stillMissing.length === 0) return;
    if (attempt === attempts) {
      throw new Error(
        `npm publish verification timed out; missing ${stillMissing.map((name) => `${name}@${version}`).join(', ')}`,
      );
    }
    log(`Waiting for npm registry to serve ${stillMissing.map((name) => `${name}@${version}`).join(', ')} (${attempt}/${attempts})...`);
    missing = stillMissing;
    await wait(delayMs);
  }
}

export async function publishRelease(releaseDir, {
  version,
  tag = defaultDistTag(version),
  dryRun = false,
  registry = DEFAULT_REGISTRY,
  packages = releasePackages(),
  runCommand = defaultRunCommand,
  verifyAttempts = DEFAULT_VERIFY_ATTEMPTS,
  verifyDelayMs = DEFAULT_VERIFY_DELAY_MS,
  wait = delay,
  log = (line) => process.stdout.write(`${line}\n`),
} = {}) {
  if (!version) throw new Error('Release version is required.');
  const entries = await resolveTarballs(releaseDir, version, packages);
  const published = [];
  const skipped = [];
  const pendingVerification = [];

  for (const { name, tarball } of entries) {
    if (!dryRun && isPublished(name, version, { runCommand, registry })) {
      skipped.push(name);
      log(`Skipping ${name}@${version}; already published on npm.`);
      continue;
    }

    const args = [
      'publish',
      tarball,
      '--registry',
      registry,
      '--access',
      'public',
      '--tag',
      tag,
      '--ignore-scripts',
    ];
    if (dryRun) args.push('--dry-run');

    const result = runCommand('npm', args);
    if (result.status !== 0) {
      const output = combinedOutput(result);
      if (!dryRun && !result.error && result.status !== null && isAlreadyPublishedConflict(output)) {
        skipped.push(name);
        pendingVerification.push(name);
        log(`npm reports ${name}@${version} already exists; will verify visibility.`);
        continue;
      }
      const detail = output || result.error?.message || `exit ${result.status}`;
      throw new Error(`Failed to publish ${name}@${version}:\n${detail}`);
    }

    published.push(name);
    if (!dryRun) pendingVerification.push(name);
    log(`Published ${name}@${version} (tag: ${tag})${dryRun ? ' [dry-run]' : ''}`);
  }

  if (!dryRun && pendingVerification.length > 0) {
    await verifyPublished(pendingVerification, version, {
      runCommand,
      registry,
      attempts: verifyAttempts,
      delayMs: verifyDelayMs,
      wait,
      log,
    });
    log(`Verified ${entries.length} npm packages at ${version}.`);
  }

  return { version, tag, published, skipped };
}

if (isEntry(import.meta.url)) {
  const { releaseDir, requestedVersion, tag, dryRun, registry } = parseArgs(process.argv.slice(2));
  const version = await releaseVersion(requestedVersion);
  await publishRelease(resolve(releaseDir), { version, tag, dryRun, registry });
}
