// Changes the project in one step: everything it replaces or removes is copied first, and a write
// that fails puts it all back.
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

const parents = (file) => { const up = []; for (let at = dirname(file); at !== '.'; at = dirname(at)) up.push(at); return up; };
const exists = (path) => lstat(path).then(() => true, () => false);

export async function apply(state, root) {
  const changed = new Set([...state.files.keys(), ...state.copies.keys(), ...state.remove, '.gitignore']);
  for (const file of [...changed, ...state.copies.values(), BACKUP]) if (leaves(root, file)) throw new Error(`${file} is outside this project, or behind a symbolic link. Nothing was changed.`);
  if (await exists(join(root, BACKUP))) throw new Error(`${BACKUP} already exists, from an earlier import. Move or delete it first. Nothing was changed.`);
  const kept = [];
  const made = [];
  const folders = [];
  const folder = async (file) => { for (const dir of parents(file).reverse()) if (!(await exists(join(root, dir)))) { await mkdir(join(root, dir)); folders.push(dir); } };
  try {
    for (const file of changed) {
      if (!(await exists(join(root, file)))) { made.push(file); continue; }
      await mkdir(dirname(join(root, BACKUP, file)), { recursive: true });
      await cp(join(root, file), join(root, BACKUP, file), { preserveTimestamps: true, errorOnExist: true, force: false });
      kept.push(file);
    }
    const ignore = kept.includes('.gitignore') ? `${(await readFile(join(root, '.gitignore'), 'utf8')).trimEnd()}\n` : '';
    // Copies first: a file can be both a source here and one that a later write replaces.
    for (const [file, from] of state.copies) { await folder(file); await cp(join(root, from), join(root, file)); }
    for (const [file, text] of state.files) { await folder(file); await writeFile(join(root, file), text); }
    for (const file of state.remove) await rm(join(root, file));
    await writeFile(join(root, '.gitignore'), `${ignore}${state.ignore}${BACKUP}/\n`);
  } catch (error) {
    const failed = [];
    for (const file of made) await rm(join(root, file), { force: true }).catch(async () => { if (await exists(join(root, file))) failed.push(file); });
    for (const file of kept) await mkdir(dirname(join(root, file)), { recursive: true }).then(() => cp(join(root, BACKUP, file), join(root, file), { preserveTimestamps: true })).catch(() => failed.push(file));
    for (const dir of folders.reverse()) await rmdir(join(root, dir)).catch(() => {});
    if (failed.length) throw new Error(`The import failed: ${error.message}. These files couldn't be put back: ${failed.join(', ')}. Your originals are in ${BACKUP}.`);
    await rm(join(root, BACKUP), { recursive: true, force: true });
    throw new Error(`The import failed: ${error.message}. Your files were put back as they were.`);
  }
  // Folders these files leave empty. SpacePress refuses even an empty pages/.
  for (const dir of [...new Set(state.remove.flatMap(parents))].sort((a, b) => b.length - a.length)) await rmdir(join(root, dir)).catch(() => {});
  return kept.length;
}
