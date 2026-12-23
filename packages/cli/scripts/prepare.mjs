import { copyFile, mkdir, readdir, rm } from 'node:fs/promises';
import { releaseVersion } from '../../../scripts/release/version.mjs';

/** Copy the files in `from` whose names match `pattern` into `to`. */
async function copyMatching(from, to, pattern) {
  await mkdir(to, { recursive: true });
  const entries = await readdir(from, { withFileTypes: true });
  await Promise.all(entries.filter((entry) => entry.isFile() && pattern.test(entry.name))
    .map((entry) => copyFile(new URL(entry.name, from), new URL(entry.name, to))));
}

await releaseVersion();
const sourceTypes = new URL('../../../types/spacepress/', import.meta.url);
const packageTypes = new URL('../types/', import.meta.url);
const packageClient = new URL('../client/', import.meta.url);
const packageUi = new URL('../ui/', import.meta.url);
await Promise.all([packageTypes, packageClient, packageUi].map((directory) => rm(directory, { recursive: true, force: true })));
await copyMatching(sourceTypes, packageTypes, /\.d\.c?ts$/);
await Promise.all([
  copyMatching(new URL('stubs/', sourceTypes), new URL('stubs/', packageTypes), /\.mjs$/),
  copyMatching(new URL('../../client/src/', import.meta.url), packageClient, /\.(mjs|d\.ts)$/),
  copyMatching(new URL('../../ui/src/', import.meta.url), packageUi, /^index\.mjs$/),
  copyFile(new URL('../../../LICENSE', import.meta.url), new URL('../LICENSE', import.meta.url)),
  copyFile(new URL('../../../runtime/SpacePress/Cli/commands.json', import.meta.url), new URL('../lib/commands.json', import.meta.url)),
]);
