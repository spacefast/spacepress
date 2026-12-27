// Changes the project in one step: everything it replaces or removes is copied first, and a write
// that fails puts it all back.
import { createHash, randomUUID } from 'node:crypto';
import { lstatSync } from 'node:fs';
import { chmod, cp, lstat, mkdir, readFile, readdir, rename, rm, rmdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

/** Holds the project's own files as they were. Git doesn't have the ignored or uncommitted ones. */
export const BACKUP = '.spacepress-import-backup';
/** Where undo puts what it finds and can't tell from someone's work. */
export const KEPT = '.spacepress-import-kept';

/** Whether a path leaves the project: by `..`, or through a symbolic link anywhere along it. */
export function leaves(root, file) {
  if (/^([\\/]|[A-Za-z]:)/.test(file) || file.split(/[\\/]/).includes('..')) return true;
  let at = root;
  for (const part of file.split('/')) {
    at = join(at, part);
    try { if (lstatSync(at).isSymbolicLink()) return true; } catch { return false; }
  }
  return false;
}

const LOCKS = ['package-lock.json', 'npm-shrinkwrap.json', 'pnpm-lock.yaml', 'yarn.lock', 'bun.lock', 'bun.lockb'];
/** Folders a SpacePress build fills. Not .sp/, which holds the local site and its content. */
const OUTPUT = ['sp/dist', 'sp/_generated', 'public/spacepress-assets', 'public/spacepress-styles', 'public/spacepress-islands'];
/** How data/build.mjs starts the pages it writes. */
const REBUILT = '// Written by data/build.mjs.';
const parents = (file) => { const up = []; for (let at = dirname(file); at !== '.'; at = dirname(at)) up.push(at); return up; };
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
/** Where a file sits in the backup. The backup's own .gitignore keeps `git clean` away from it. */
const spotOf = (file) => file === '.gitignore' ? '.gitignore.original' : file;
const exists = (path) => lstat(path).then(() => true, () => false);
const read = async (path) => { try { return await readFile(path); } catch { return undefined; } };

/**
 * Puts a finished file where `file` is. Writing into the old one would also change a copy of the
 * project that shares its files through hard links, and leave half a file when the import is killed.
 */
async function replace(root, file, scratch, make) {
  const next = join(root, BACKUP, scratch);
  try { await make(next); await rename(next, join(root, file)); } catch (error) { await rm(next, { force: true }); throw error; }
}
/** Where replace() makes a file. import.json names it, so undo knows it from someone's own file. */
const scratchName = () => `.new-${randomUUID()}`;
const write = (root, file, scratch, text) => replace(root, file, scratch, async (next) => {
  await writeFile(next, text);
  const old = await lstat(join(root, file)).catch(() => undefined);
  if (old) await chmod(next, old.mode & 0o7777);
});
/** Puts a file back from the backup, unless it is still as it was. */
async function restore(root, file, scratch) {
  const from = join(root, BACKUP, spotOf(file));
  const now = await read(join(root, file));
  if (now && now.equals(await readFile(from))) return;
  await mkdir(dirname(join(root, file)), { recursive: true });
  await replace(root, file, scratch, (next) => cp(from, next, { preserveTimestamps: true }));
}
/** What is in the backup that the import didn't put there. */
async function strays(root, own) {
  const ours = new Set(['.gitignore', 'import.json', ...own.map(spotOf)]);
  const found = [];
  const look = async (dir) => { for (const item of await readdir(join(root, BACKUP, dir), { withFileTypes: true })) { const file = dir ? `${dir}/${item.name}` : item.name; if (item.isDirectory()) await look(file); else if (!item.isFile() || !ours.has(file)) found.push(file); } };
  await look('');
  return found;
}
/** Deletes the import's own files, and the folders that leaves empty. */
async function clear(root, own) {
  for (const file of ['import.json', ...own.map(spotOf), '.gitignore']) await rm(join(root, BACKUP, file), { force: true });
  const empty = async (dir) => { for (const item of await readdir(dir, { withFileTypes: true })) if (item.isDirectory()) await empty(join(dir, item.name)); await rmdir(dir).catch(() => {}); };
  await empty(join(root, BACKUP));
}
const record = (root, entry) => replace(root, `${BACKUP}/import.json`, entry.scratch, (next) => writeFile(next, JSON.stringify(entry)));

export async function apply(state, root, { signals = process } = {}) {
  // Ctrl+C stops before the next file, and puts everything back like any other failure.
  let stopped;
  const stop = (name) => { stopped = name; };
  const STOPS = ['SIGINT', 'SIGTERM', 'SIGHUP'];
  for (const name of STOPS) signals.on(name, stop);
  const step = () => { if (stopped) throw new Error('stopped before it finished'); };
  const changed = new Set([...state.files.keys(), ...state.copies.keys(), ...state.remove, '.gitignore']);
  const off = () => { for (const name of STOPS) signals.off(name, stop); };
  const refuse = (why) => { off(); throw new Error(why); };
  for (const file of [...changed, ...state.copies.values(), BACKUP]) if (leaves(root, file)) refuse(`${file} is outside this project, or behind a symbolic link. Nothing was changed.`);
  if (await exists(join(root, BACKUP))) refuse(`${BACKUP} already exists, from an earlier import. Move or delete it first. Nothing was changed.`);
  const scratch = scratchName();
  const kept = [];
  const made = [];
  const locks = [];
  const folders = [];
  const written = {};
  const folder = async (file) => { for (const dir of parents(file).reverse()) if (!(await exists(join(root, dir)))) await mkdir(join(root, dir)); };
  // Only the import that made this folder may remove it. Another one can have started just before.
  await mkdir(join(root, BACKUP)).catch((error) => refuse(error.code === 'EEXIST' ? `Another import is running here: ${BACKUP} already exists. Nothing was changed by this one.` : `Can't write to this folder: ${error.message}. Nothing was changed.`));
  try {
    // Its own rule, so undoing the project's .gitignore doesn't leave the only copy of a file to `git clean`.
    await writeFile(join(root, BACKUP, '.gitignore'), '*\n');
    for (const file of changed) {
      step();
      if (!(await exists(join(root, file)))) { made.push(file); continue; }
      const spot = spotOf(file);
      await mkdir(dirname(join(root, BACKUP, spot)), { recursive: true });
      await cp(join(root, file), join(root, BACKUP, spot), { preserveTimestamps: true, errorOnExist: true, force: false });
      kept.push(file);
    }
    // The install changes these. Undo puts them back with the rest.
    for (const file of LOCKS) if (!changed.has(file) && !leaves(root, file) && await exists(join(root, file))) { step(); await cp(join(root, file), join(root, BACKUP, file), { preserveTimestamps: true }); locks.push(file); }
    const absent = LOCKS.filter((file) => !locks.includes(file) && !changed.has(file));
    const had = [];
    for (const dir of OUTPUT) if (await exists(join(root, dir))) had.push(dir);
    for (const file of made) for (const dir of parents(file).reverse()) if (!folders.includes(dir) && !(await exists(join(root, dir)))) folders.push(dir);
    const ignore = kept.includes('.gitignore') ? `${(await readFile(join(root, '.gitignore'), 'utf8')).trimEnd()}\n` : '';
    const texts = new Map([...state.files, ['.gitignore', `${ignore}${state.ignore}${BACKUP}/\n`]]);
    // Before the first change: an import that is killed can still be undone, and undo knows its files
    // from ones edited since.
    for (const [file, from] of state.copies) written[file] = hash(await readFile(join(root, from)));
    for (const [file, text] of texts) written[file] = hash(text);
    await record(root, { kept, made, folders, locks, absent, had, written, scratch });
    // An install writes into a lockfile, so one shared through a hard link gets its own copy.
    for (const file of locks) if ((await lstat(join(root, file))).nlink > 1) await replace(root, file, scratch, (next) => cp(join(root, BACKUP, file), next, { preserveTimestamps: true }));
    // Copies first: a file can be both a source here and one that a later write replaces.
    for (const [file, from] of state.copies) { step(); await folder(file); await replace(root, file, scratch, (next) => cp(join(root, from), next)); }
    for (const [file, text] of texts) { step(); await folder(file); await write(root, file, scratch, text); }
    for (const file of state.remove) { step(); await rm(join(root, file)); }
    step();
  } catch (error) {
    const failed = [];
    // Only what this import wrote. Something else may have put a file there meanwhile.
    for (const file of made) { const now = await read(join(root, file)); if (now && hash(now) === written[file]) await rm(join(root, file)).catch(() => failed.push(file)); }
    for (const file of kept) await restore(root, file, scratch).catch(() => failed.push(file));
    for (const dir of folders.reverse()) await rmdir(join(root, dir)).catch(() => {});
    if (failed.length) throw new Error(`The import failed: ${error.message}. These files couldn't be put back: ${failed.join(', ')}. Your originals are in ${BACKUP}.`);
    await clear(root, [scratch, ...kept, ...locks]);
    throw new Error(`The import failed: ${error.message}. Your files were put back as they were.`);
  } finally { off(); }
  // Folders these files leave empty. SpacePress refuses even an empty pages/.
  for (const dir of [...new Set(state.remove.flatMap(parents))].sort((a, b) => b.length - a.length)) await rmdir(join(root, dir)).catch(() => {});
  return kept.length;
}

/** Notes the files as the import's own install left them, so undo knows them from later changes. */
export async function installed(root) {
  const entry = JSON.parse(await readFile(join(root, BACKUP, 'import.json'), 'utf8'));
  entry.installed = {};
  for (const file of LOCKS) { const now = leaves(root, file) ? undefined : await read(join(root, file)); if (now) entry.installed[file] = hash(now); }
  await record(root, entry);
}

/**
 * Undoes an import that finished, or one that was cut off: `create-spacepress --undo-import`.
 * Everything is checked before the first change. Undo deletes only files whose content the import
 * recorded. What a build or a later install wrote could hold someone's work, so it moves to KEPT.
 */
export async function undo(root) {
  const list = join(root, BACKUP, 'import.json');
  if (leaves(root, `${BACKUP}/import.json`) || !(await exists(list))) throw new Error(`There is no import to undo here: ${BACKUP}/import.json isn't there.`);
  const { kept, made, folders, locks, absent, had, written, scratch, installed = {} } = JSON.parse(await readFile(list, 'utf8'));
  for (const file of [scratch, ...kept, ...made, ...locks, ...absent, ...folders, ...OUTPUT.filter((dir) => !had.includes(dir))]) if (typeof file !== 'string' || leaves(root, file)) throw new Error(`${file} is outside this project, or behind a symbolic link. Nothing was changed.`);
  let savedIn = KEPT;
  if (await exists(join(root, KEPT))) {
    // Reuse only an undo folder, never a link or an unrelated project folder.
    if (leaves(root, `${KEPT}/.gitignore`) || (await read(join(root, KEPT, '.gitignore')))?.toString() !== '*\n') {
      throw new Error(`${KEPT} already exists. Move it somewhere else first. Nothing was changed.`);
    }
    savedIn = `${KEPT}/undo-${randomUUID()}`;
  }
  const yours = [];
  const moved = [];
  for (const file of new Set([...kept, ...made, ...locks, ...absent])) {
    const path = join(root, file);
    // A folder where a file has to go, or a file where a folder has to.
    const blocked = await Promise.all(parents(file).map((dir) => lstat(join(root, dir)).then((item) => !item.isDirectory(), () => false)));
    const here = await lstat(path).catch(() => undefined);
    if ((here && !here.isFile()) || blocked.includes(true)) { yours.push(file); continue; }
    if (!here) continue;
    const now = await read(path);
    if ([written[file], installed[file]].includes(hash(now))) continue;
    const was = await read(join(root, BACKUP, spotOf(file)));
    if (was && hash(was) === hash(now)) continue;
    // A later install or build may have written these, or someone may have edited them.
    if (LOCKS.includes(file) || (made.includes(file) && String(now).startsWith(REBUILT))) moved.push(file); else yours.push(file);
  }
  if (yours.length) throw new Error(`These files changed after the import, or something new is in their place: ${yours.slice(0, 8).join(', ')}${yours.length > 8 ? ', …' : ''}. Move your changes somewhere else first. Nothing was changed.`);
  for (const file of [...kept, ...locks]) if (!(await exists(join(root, BACKUP, spotOf(file))))) throw new Error(`${BACKUP} no longer has ${file}. Nothing was changed.`);
  for (const dir of OUTPUT) if (!had.includes(dir) && await exists(join(root, dir)) && !(await rmdir(join(root, dir)).then(() => true, () => false))) moved.push(dir);
  const others = await strays(root, [scratch, ...kept, ...locks]);
  for (const file of others) moved.push(`${BACKUP}/${file}`);
  if (moved.length) {
    await mkdir(join(root, savedIn));
    // Keeps it out of commits, and away from `git clean`.
    await writeFile(join(root, savedIn, '.gitignore'), '*\n');
    for (const file of moved) { await mkdir(dirname(join(root, savedIn, file)), { recursive: true }); await rename(join(root, file), join(root, savedIn, file)); }
  }
  for (const file of [...made, ...absent]) await rm(join(root, file), { force: true });
  for (const file of [...kept, ...locks]) await restore(root, file, scratch);
  for (const dir of [...folders].reverse()) await rmdir(join(root, dir)).catch(() => {});
  // The list goes first, so an undo cut off here isn't taken for one still to do.
  await clear(root, [scratch, ...kept, ...locks]);
  const left = [];
  for (const dir of ['sp', '.sp']) if (await exists(join(root, dir))) left.push(dir);
  return { count: kept.length, left, moved, savedIn };
}
