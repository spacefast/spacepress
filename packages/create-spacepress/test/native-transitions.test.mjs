import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createMemoryHistory, createRouter, isNotFound, notFound, redirect } from '../lib/import/files/transitions.js';
import { stripSearchParams } from '../lib/import/files/urls.js';

const route = (options, ...children) => ({ options, children });
function site(href, tree, options = {}) {
  const history = createMemoryHistory({ initialEntries: [href] });
  return createRouter({ routeTree: tree, history, ...options });
}

test('direct visits apply validated defaults and search middleware without replacing the entry state', async () => {
  const tree = route({ validateSearch: () => ({ page: 1 }) }, route({
    path: '/inbox',
    validateSearch: (search) => ({ tab: search.tab ?? 'all', unread: false, q: '' }),
    search: { middlewares: [stripSearchParams({ page: 1 })] },
    loaderDeps: ({ search }) => [search.tab, search.page],
    loader: ({ location, deps }) => [location.href, ...deps],
  }));
  const router = site('/frame/inbox#new', tree, { basepath: '/frame' });
  const { history } = router;
  const initial = history.location.state;
  await router.load();
  assert.equal(history.location.href, '/frame/inbox?tab=all&unread=false&q=#new');
  assert.equal(history.location.state, initial);
  assert.equal(router.state.location.search.tab, 'all');
  assert.deepEqual(router.state.matches.at(-1).loaderData, ['/inbox?tab=all&unread=false&q=#new', 'all', 1]);
  await router.navigate({ to: '/inbox', search: { tab: 'sent' }, state: { source: 'nav' } });
  assert.equal(history.location.href, '/frame/inbox?tab=sent&unread=false&q=');
  assert.equal(history.location.state.source, 'nav');
  assert.equal(history.location.state.__TSR_index, 1);
  assert.equal(history.length, 2);
  await history.back();
  assert.equal(router.state.location.state, initial);
  assert.equal(router.state.location.hash, 'new');
});

test('settled parent guards and loaders supply context to pending children without mutating earlier snapshots', async () => {
  const started = Promise.withResolvers(), ready = Promise.withResolvers();
  const leaf = route({ path: '/$name' });
  leaf.lazyFn = async () => ({ options: {
    loader: async ({ context, parentMatchPromise, params }) => {
      const parent = await parentMatchPromise;
      started.resolve();
      return [context.user, params.name, parent.loaderData, await ready.promise];
    },
    head: ({ loaderData }) => ({ meta: [{ title: loaderData.join('/') }] }),
  } });
  const tree = route({ beforeLoad: ({ context }) => ({ user: context.owner }) },
    route({ id: '/_team', loader: ({ params }) => params.name.toUpperCase() }, leaf));
  const router = site('/project?q=a%20b', tree, { context: { owner: 'member' } });
  const loading = router.load();
  const first = router.state;
  await started.promise;
  assert.equal(first.pendingMatches[0].status, 'pending');
  const pending = router.state.pendingMatches;
  assert.deepEqual(pending.map((m) => m.status), ['success', 'success', 'pending']);
  assert.equal(pending[1].context.user, 'member');
  assert.equal(router.state.matches, pending);
  ready.resolve('loaded');
  await loading;
  assert.equal(pending[2].status, 'pending');
  assert.equal(router.state.location.href, '/project?q=a%20b');
  assert.deepEqual(router.state.matches.at(-1).meta, [{ title: 'member/project/PROJECT/loaded' }]);
});

test('a redirect replaces the guarded entry, skips its children and preserves back navigation', async () => {
  const tree = route({}, route({ path: '/' }),
    route({ path: '/private', beforeLoad: () => redirect({ to: '/next' }) },
      route({ path: '/child', loader: () => assert.fail('protected data loaded') })),
    route({ path: '/next', loader: () => { throw redirect({ to: '/public' }); } }),
    route({ path: '/public', loader: () => 'signed out' }),
    route({ path: '/loop', beforeLoad: () => redirect({ to: '/loop' }) }));
  const router = site('/', tree);
  await router.load();
  const destinations = [];
  router.subscribe('onResolved', ({ toLocation }) => destinations.push(toLocation.href));
  await router.navigate({ to: '/private/child' });
  assert.equal(router.state.matches.at(-1).loaderData, 'signed out');
  assert.equal(router.history.length, 2);
  await router.history.back();
  assert.deepEqual(destinations, ['/public', '/']);
  await router.navigate({ to: '/loop' });
  assert.match(router.state.matches.at(-1).error.message, /Too many redirects/);
  assert.equal(router.state.isLoading, false);
});

test('a stale loader cannot redirect or publish after a newer navigation commits', async () => {
  const started = Promise.withResolvers(), slow = Promise.withResolvers();
  const tree = route({}, route({ path: '/' }), route({ path: '/next', loader: () => 'current' }),
    route({ path: '/slow', loader: ({ abortController }) => {
      started.resolve(abortController.signal);
      return slow.promise;
    } }));
  const router = site('/', tree);
  await router.load();
  const prior = router.navigate({ to: '/slow' });
  const signal = await started.promise;
  await router.navigate({ to: '/next' });
  assert.equal(signal.aborted, true);
  const settled = router.state;
  slow.resolve(redirect({ to: '/' }));
  await prior;
  assert.equal(router.state, settled);
  assert.equal(router.state.matches.at(-1).loaderData, 'current');
  assert.equal(router.history.location.href, '/next');
});

test('partial paths retain a successful layout, explicit notFound targets the nearest boundary', async () => {
  const tree = route({ head: () => ({ meta: [{ title: 'home' }] }) },
    route({ path: '/team', notFoundComponent: () => null, loader: () => 'team' },
      route({ path: '/item', loader: () => assert.fail('partial leaf loaded') }),
      route({ path: '/missing', beforeLoad: () => notFound({ data: 'missing' }) }),
      route({ path: '/failed', loader: () => { throw new Error('offline'); } })));
  const router = site('/team/item/unknown', tree);
  await router.load();
  const parent = router.state.matches.at(-1);
  assert.equal(parent.routeId, '/team');
  assert.equal(parent.status, 'success');
  assert.equal(parent.loaderData, 'team');
  assert.equal(parent.globalNotFound, true);
  await router.navigate({ to: '/team/missing' });
  const missing = router.state.matches.at(-1);
  assert.equal(missing.cause, 'stay');
  assert.equal(missing.status, 'notFound');
  assert.equal(isNotFound(missing.error), true);
  assert.equal(missing.error.routeId, '/team');
  assert.equal(missing.error.data, 'missing');
  assert.deepEqual(router.state.matches[0].meta, [{ title: 'home' }]);
  await router.navigate({ to: '/team/failed' });
  assert.equal(router.state.matches.at(-1).error.message, 'offline');
  assert.deepEqual(router.state.matches[0].meta, [{ title: 'home' }]);
});

test('a fresh loader runs again for changed dependencies, parameters and invalidation', async () => {
  let version = 1;
  const router = site('/one?page=1', route({}, route({
    path: '/$item', staleTime: Infinity,
    loaderDeps: ({ search }) => [search.page],
    loader: ({ cause, params, deps }) => [cause, params.item, ...deps, version],
  })));
  await router.load();
  const data = () => router.state.matches.at(-1).loaderData;
  version = 2;
  await router.navigate({ to: '/one', search: { page: 1, filter: 'mine' } });
  assert.deepEqual(data(), ['enter', 'one', 1, 1]);
  await router.navigate({ to: '/one', search: { page: 2 } });
  assert.deepEqual(data(), ['stay', 'one', 2, 2]);
  await router.navigate({ to: '/two', search: true });
  assert.deepEqual(data(), ['enter', 'two', 2, 2]);
  version = 3;
  await router.invalidate();
  assert.deepEqual(data(), ['stay', 'two', 2, 3]);
});

test('blocking a replace or back keeps the original history entry and resolved page', async () => {
  const router = site('/one', route({}, route({ path: '/$item' })));
  await router.load();
  await router.navigate({ to: '/two' });
  const page = router.state;
  const release = router.block(({ next }) => next.pathname !== '/allowed');
  await router.navigate({ to: '/blocked', replace: true });
  await router.history.back();
  assert.equal(router.state, page);
  assert.equal(router.history.location.href, '/two');
  await router.navigate({ to: '/allowed', replace: true });
  release();
  await router.history.back();
  assert.equal(router.state.location.href, '/one');
  await router.history.forward();
  assert.equal(router.state.location.href, '/allowed');
});

test('a root missing-page boundary keeps the root layout and its metadata for nested failures', async () => {
  const tree = route({ notFoundComponent: () => null, head: () => ({ meta: [{ title: 'site' }] }) },
    route({ path: '/projects' }, route({ path: '/hidden', loader: () => notFound({ data: 'hidden' }) })));
  const router = site('/projects/unknown', tree);
  await router.load();
  assert.equal(router.state.matches[0].globalNotFound, true);
  await router.navigate({ to: '/projects/hidden' });
  const root = router.state.matches[0];
  assert.equal(root.globalNotFound, true);
  assert.equal(root.status, 'success');
  assert.equal(root.error.data, 'hidden');
  assert.deepEqual(root.meta, [{ title: 'site' }]);
});
