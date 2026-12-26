// node --test packages/create-spacepress/test/native-types.install.mjs
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { copyFile, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { promisify } from 'node:util';

const exec = promisify(execFile);
const app = `
import { createRootRouteWithContext, createFileRoute, createRouter, getRouteApi, useMatch, useSearch, Link } from './navigation';

const root = createRootRouteWithContext<{ locale: string }>()({});
const team = createFileRoute('/$team')({
  validateSearch: { parse: () => ({ tab: 'items' }) },
  beforeLoad: async ({ context, params }) => ({ label: context.locale + params.team }),
});
const page = createFileRoute('/$team/files/$')({
  validateSearch: search => ({ page: Number(search.page) }),
  loaderDeps: ({ search }) => ({ offset: search.page * 10 }),
  loader: async ({ context, params, deps }) => ({
    title: context.label + params._splat,
    offset: deps.offset,
  }),
  component: Page,
});
const tree = root.addChildren([team.addChildren([page])]);
const router = createRouter({ routeTree: tree, context: { locale: 'en' } });
declare module './navigation' {
  interface Register { router: typeof router }
  interface FileRoutesByPath {
    '/$team': { parentRoute: typeof root; preLoaderRoute: typeof team };
    '/$team/files/$': { parentRoute: typeof team; preLoaderRoute: typeof page };
  }
}
// @ts-expect-error The generated tree has no such route.
getRouteApi("/$team/filse/$");
function Page() {
  const api = getRouteApi('/$team/files/$');
  const title: string = api.useLoaderData({ select: data => data.title });
  const tab = useSearch({ from: '/$team/files/$', select: search => search.tab });
  tab.toUpperCase();
  const params = page.useParams();
  const match = useMatch({ from: '/$team/files/$', shouldThrow: false });
  // @ts-expect-error This match may be absent.
  match.loaderData.offset;
  // @ts-expect-error No such parameter on this route.
  params.item;
  // @ts-expect-error The loader returns a number here.
  const text: string = api.useLoaderData().offset;
  // @ts-expect-error Search values retain their validated types.
  page.useSearch().page.toUpperCase();
  return <Link to="/$team" params={{ team: params.team }}>{title + tab}</Link>;
}
`;

test('native navigation infers route parameters, parent context, search and loader results without router dependencies', async (t) => {
  const cwd = await mkdtemp(join(tmpdir(), 'spacepress-navigation-'));
  t.after(() => rm(cwd, { recursive: true, force: true }));
  await writeFile(join(cwd, 'package.json'), JSON.stringify({ private: true }));
  await exec('npm', ['install', '--no-audit', '--no-fund', '--ignore-scripts', '--no-package-lock', '--prefer-offline', '@types/react@19', 'typescript@5.9.3'], { cwd });
  await copyFile(new URL('../lib/import/files/navigation.d.ts', import.meta.url), join(cwd, 'navigation.d.ts'));
  await writeFile(join(cwd, 'app.tsx'), app);
  const tsc = join(cwd, 'node_modules/typescript/bin/tsc');
  await exec(process.execPath, [tsc, '--noEmit', '--strict', '--module', 'preserve', '--target', 'es2023', '--jsx', 'react-jsx', 'app.tsx'], { cwd })
    .catch((error) => assert.fail(error.stdout || error.message));
});
