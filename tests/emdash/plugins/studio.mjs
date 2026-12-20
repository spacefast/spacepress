import { cp, mkdtemp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { command, deleteStudioRegistration, first, freePort, STUDIO_PACKAGE, wp } from '../starter/local.mjs';

export { command, freePort };
export const example = fileURLToPath(new URL('.', import.meta.url));
export async function project() {
  const root = await mkdtemp(join(tmpdir(), 'spacepress-official-plugins-'));
  const directory = join(root, 'plugin-workshop');
  await mkdir(directory);
  await cp(join(example, 'spacepress.config.ts'), join(directory, 'spacepress.config.ts'));
  return { root, directory };
}
export async function install(directory) {
  const status = JSON.parse(await command(['dev', 'status', directory]));
  const site = join(directory, '.sp/dev/wordpress');
  const plugin = join(site, 'wp-content/plugins/spacepress-official-plugins');
  await cp(join(example, 'wordpress/spacepress-official-plugins'), plugin, { recursive: true, errorOnExist: true, force: false });
  await cp(join(example, 'LICENSE.upstream'), join(plugin, 'LICENSE.upstream'));
  const run = (...args) => wp(directory, ...args);
  await run('plugin', 'activate', 'spacepress-official-plugins');
  return { site, base: status.siteUrl.replace(/\/$/, ''), wp: run };
}
export async function dispose(directory) {
  const site = join(directory, '.sp/dev/wordpress');
  await command(['dev', 'stop', directory]);
  const status = JSON.parse(await command(['dev', 'status', directory]));
  if (status.isOnline !== false) throw new Error('Owned Studio site did not stop');
  const deleted = await deleteStudioRegistration(site);
  return { stopped: true, deletedStudioPath: site, studioOutput: deleted.stdout.trim() };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const owned = await project();
  await command(['dev', owned.directory, '--port', String(await freePort()), '--no-watch']);
  const installed = await install(owned.directory);
  const { seed } = await import('./seed.mjs');
  await seed(installed);
  const { base } = installed;
  await writeFile(join(owned.root, 'README.txt'), `Owned disposable project: ${owned.directory}\nOpen: ${base}/?spacepress-plugins=1\nStop: ${first} dev stop ${owned.directory}\nDelete registration: npx --yes --package ${STUDIO_PACKAGE} -- studio delete --path ${owned.directory}/.sp/dev/wordpress --no-files\n`);
  console.log(`Project: ${owned.directory}\nPublication: ${base}/?spacepress-plugins=1\nNative admin: ${base}/wp-admin/\n${await readFile(join(owned.root, 'README.txt'), 'utf8')}`);
}
