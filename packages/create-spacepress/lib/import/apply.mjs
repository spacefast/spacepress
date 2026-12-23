// Changes the project in one step: everything it replaces or removes is copied first, and a write
// that fails puts it all back.
import { createHash } from 'node:crypto';
import { lstatSync } from 'node:fs';
import { cp, lstat, mkdir, readFile, rm, rmdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

/** Holds the project's own files as they were. Git doesn't have the ignored or uncommitted ones. */
export const BACKUP = '.spacepress-import-backup';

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
  const kept = [];
  const made = [];
  const folders = [];
  const folder = async (file) => { for (const dir of parents(file).reverse()) if (!(await exists(join(root, dir)))) await mkdir(join(root, dir)); };
  try {
    await mkdir(join(root, BACKUP));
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
    const locks = [];
    for (const file of LOCKS) if (!changed.has(file) && !leaves(root, file) && await exists(join(root, file))) { step(); await cp(join(root, file), join(root, BACKUP, file), { preserveTimestamps: true }); locks.push(file); }
    const had = [];
    for (const dir of OUTPUT) if (await exists(join(root, dir))) had.push(dir);
    // Written before the first change, so an import that is killed can still be undone.
    const record = (more) => writeFile(join(root, BACKUP, 'import.json'), JSON.stringify({ kept, made, folders, locks, had, ...more }));
    for (const file of made) for (const dir of parents(file).reverse()) if (!folders.includes(dir) && !(await exists(join(root, dir)))) folders.push(dir);
    await record({});
    const ignore = kept.includes('.gitignore') ? `${(await readFile(join(root, '.gitignore'), 'utf8')).trimEnd()}\n` : '';
    // Copies first: a file can be both a source here and one that a later write replaces.
    for (const [file, from] of state.copies) { step(); await folder(file); await cp(join(root, from), join(root, file)); }
    for (const [file, text] of state.files) { step(); await folder(file); await writeFile(join(root, file), text); }
    for (const file of state.remove) { step(); await rm(join(root, file)); }
    step();
    await writeFile(join(root, '.gitignore'), `${ignore}${state.ignore}${BACKUP}/\n`);
    const written = {};
    for (const file of [...state.files.keys(), ...state.copies.keys(), '.gitignore']) written[file] = hash(await readFile(join(root, file)));
    await record({ written });
  } catch (error) {
    const failed = [];
    for (const file of made) await rm(join(root, file), { force: true }).catch(async () => { if (await exists(join(root, file))) failed.push(file); });
    for (const file of kept) await mkdir(dirname(join(root, file)), { recursive: true }).then(() => cp(join(root, BACKUP, spotOf(file)), join(root, file), { preserveTimestamps: true })).catch(() => failed.push(file));
    for (const dir of folders.reverse()) await rmdir(join(root, dir)).catch(() => {});
    if (failed.length) throw new Error(`The import failed: ${error.message}. These files couldn't be put back: ${failed.join(', ')}. Your originals are in ${BACKUP}.`);
    await rm(join(root, BACKUP), { recursive: true, force: true });
    throw new Error(`The import failed: ${error.message}. Your files were put back as they were.`);
  } finally { off(); }
  // Folders these files leave empty. SpacePress refuses even an empty pages/.
  for (const dir of [...new Set(state.remove.flatMap(parents))].sort((a, b) => b.length - a.length)) await rmdir(join(root, dir)).catch(() => {});
  return kept.length;
}

/**
 * Undoes an import that finished, or one that was cut off: `create-spacepress --undo-import`.
 * Everything is checked before the first change, so work done since is never written over.
 */
export async function undo(root) {
  const list = join(root, BACKUP, 'import.json');
  if (leaves(root, `${BACKUP}/import.json`) || !(await exists(list))) throw new Error(`There is no import to undo here: ${BACKUP}/import.json isn't there.`);
  const { kept, made, folders, locks = [], had = [], written } = JSON.parse(await readFile(list, 'utf8'));
  for (const file of [...kept, ...made, ...locks, ...folders]) if (typeof file !== 'string' || leaves(root, file)) throw new Error(`${file} is outside this project, or behind a symbolic link. Nothing was changed.`);
  const read = async (path) => { try { return await readFile(path); } catch { return undefined; } };
  const yours = [];
  for (const file of new Set([...kept, ...made])) {
    const path = join(root, file);
    // A folder where a file has to go, or a file where a folder has to.
    const blocked = await Promise.all(parents(file).map((dir) => lstat(join(root, dir)).then((item) => !item.isDirectory(), () => false)));
    const here = await lstat(path).catch(() => undefined);
    if ((here && !here.isFile()) || blocked.includes(true)) { yours.push(file); continue; }
    if (!here) continue;
    const now = await read(path);
    if (written?.[file] ? hash(now) === written[file] : !written) continue;
    if (String(now).startsWith(REBUILT)) continue;
    const was = await read(join(root, BACKUP, spotOf(file)));
    if (was && hash(was) === hash(now)) continue;
    yours.push(file);
  }
  if (yours.length) throw new Error(`These files changed after the import, or something new is in their place: ${yours.slice(0, 8).join(', ')}${yours.length > 8 ? ', …' : ''}. Move your changes somewhere else first. Nothing was changed.`);
  for (const file of [...kept, ...locks]) if (!(await exists(join(root, BACKUP, spotOf(file))))) throw new Error(`${BACKUP} no longer has ${file}. Nothing was changed.`);
  for (const file of made) await rm(join(root, file), { force: true });
  // What a build wrote. It can always be made again.
  for (const dir of OUTPUT) if (!had.includes(dir) && !leaves(root, dir) && !(dir === 'sp/_generated' && await exists(join(root, dir, 'migrations')))) await rm(join(root, dir), { recursive: true, force: true });
  for (const file of [...kept, ...locks]) { await mkdir(dirname(join(root, file)), { recursive: true }); await cp(join(root, BACKUP, spotOf(file)), join(root, file), { preserveTimestamps: true }); }
  for (const dir of [...folders].reverse()) await rmdir(join(root, dir)).catch(() => {});
  await rm(join(root, BACKUP), { recursive: true });
  const left = [];
  for (const dir of ['sp', '.sp']) if (await exists(join(root, dir))) left.push(dir);
  return { count: kept.length, left };
}
