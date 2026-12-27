// What the npm client's declarations promise, through the client the package ships.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createClient, SpacePressError } from '../src/index.mjs';
import { createHooks, setClient } from '../src/react.mjs';

const kind = (path, extra) => ({ path, ability: path, primaryKey: 'id', drafts: true, revisions: true, relations: {}, media: [], mediaList: [], files: [], ...extra });
const SCHEMA = {
  name: 'demo',
  app: 'demo',
  abilities: {
    actions: { stats: { ability: 'stats', readonly: true, idempotent: true }, rate: { ability: 'rate' } },
    globals: { settings: 'settings' },
  },
  collections: {
    posts: kind('posts', { files: ['deck'] }),
    // An SQL table with revisions, without an ability of its own: every call uses the REST route.
    logs: kind('logs', { ability: undefined, drafts: false }),
    tags: kind('tags', { ability: undefined, drafts: false, revisions: false }),
    // Revisions without `_rev`: `staged: false`.
    notes: kind('notes', { rev: false }),
  },
  globals: ['settings'],
  actions: ['stats', 'rate'],
  buckets: ['inbox'],
};
const json = (body, status = 200) => Response.json(body, { status });
const problem = (status, code) => json({ type: 'about:blank', title: code, status, code, detail: code }, status);
const turn = () => new Promise((done) => setImmediate(done));

/** A client whose requests are recorded and answered by `reply({ method, path, query, input })`. */
function recorded(reply = () => ({ id: 1 }), options = {}) {
  const calls = [];
  const client = createClient(SCHEMA, {
    url: 'https://demo.test/wp-json',
    realtime: { transport: false, pollMs: false },
    ...options,
    fetch: async (url, init = {}) => {
      const u = new URL(url);
      const ability = u.pathname.split('/abilities/demo/')[1]?.replace('/run', '');
      const body = typeof init.body === 'string' && init.body.startsWith('{') ? JSON.parse(init.body) : init.body;
      const input = u.searchParams.has('input') ? JSON.parse(u.searchParams.get('input')) : body?.input ?? body;
      const call = { method: init.method ?? 'GET', path: ability ?? u.pathname.replace('/wp-json/spacepress/v1', ''), query: Object.fromEntries(u.searchParams), input };
      calls.push(call);
      const answer = await reply(call);
      if (answer instanceof Response) return answer;
      return json(ability === undefined ? { data: answer } : answer);
    },
  });
  return { client, calls };
}

// ---- write conditions

test('ifMatch is sent as the revision, through the ability and the REST route', async () => {
  const { client, calls } = recorded();
  await client.posts.update(1, { title: 'Yo' }, { ifMatch: 'r1' });
  await client.posts.delete(1, { ifMatch: 'r2' });
  await client.logs.update(1, { title: 'Yo' }, { ifMatch: 'r3' });
  await client.logs.delete(1, { ifMatch: 'r4', takeover: true });
  await client.posts.revisions.restore(1, 4, { ifMatch: 'r5', takeover: true });
  await client.logs.revisions.restore(2, 5, { _rev: 'r6' });
  assert.deepEqual(calls.map(({ method, path, input, query }) => [method, path, input ?? query]), [
    ['POST', 'posts-update', { id: 1, patch: { title: 'Yo' }, _rev: 'r1' }],
    ['POST', 'posts-delete', { id: 1, _rev: 'r2' }],
    ['PATCH', '/logs/1', { title: 'Yo', _rev: 'r3' }],
    ['DELETE', '/logs/1', { _rev: 'r4', takeover: '1' }],
    ['POST', '/posts/1/revisions/4/restore', { _rev: 'r5', takeover: true }],
    ['POST', '/logs/2/revisions/5/restore', { _rev: 'r6' }],
  ]);
});

test('a file restore never falls back to restoring the record', async () => {
  const { client, calls } = recorded(() => problem(404, 'not_found'));
  const revisions = client.posts.revisions;
  await assert.rejects(revisions.restoreFile(1, 4, 'deck', { ifMatch: 'current' }), { status: 404 });
  await assert.rejects(revisions.restoreFile(1, 4, 'deck'), { status: 422 });
  await assert.rejects(revisions.restoreFile(1, 4, 'title', { _rev: 'current' }), { status: 422 });
  await assert.rejects(revisions.restoreFile(1, 4, '', { _rev: 'current' }), { status: 422 });
  assert.deepEqual(calls.map(({ method, path, input }) => [method, path, input]), [
    ['POST', '/posts/1/revisions/4/restore/deck', { _rev: 'current' }],
  ]);
});

test('a stale ifMatch refuses the write instead of overwriting', async () => {
  let current = 'r2';
  const { client } = recorded(({ input }) => (input._rev !== undefined && input._rev !== current ? problem(409, 'stale_revision') : { id: 1 }));
  for (const write of [client.posts.update(1, { title: 'Old' }, { ifMatch: 'r1' }), client.posts.delete(1, { ifMatch: 'r1' }), client.posts.revisions.restore(1, 4, { ifMatch: 'r1' })]) {
    await assert.rejects(write, (error) => error instanceof SpacePressError && error.status === 409 && error.code === 'stale_revision');
  }
});

test('patch._rev and takeover keep working, alone or with the same ifMatch', async () => {
  const { client, calls } = recorded();
  await client.posts.update(1, { title: 'Yo', _rev: 'r1', takeover: true });
  await client.posts.update(1, { title: 'Yo', _rev: 'r1' }, { ifMatch: 'r1' });
  await client.posts.delete(1, { _rev: 'r2', takeover: true });
  // `ids.map(client.posts.delete)` passes an index, which is no condition.
  await Promise.all([7].map(client.posts.delete));
  assert.deepEqual(calls.map((c) => c.input), [
    { id: 1, patch: { title: 'Yo' }, _rev: 'r1', takeover: true },
    { id: 1, patch: { title: 'Yo' }, _rev: 'r1' },
    { id: 1, _rev: 'r2', takeover: true },
    { id: 7 },
  ]);
});

test('a taxonomy keeps fields named like conditions', async () => {
  const { client, calls } = recorded();
  await client.tags.update(1, { name: 'A', takeover: false, ifMatch: 'field' });
  assert.deepEqual(calls[0].input, { name: 'A', takeover: false, ifMatch: 'field' });
});

test('a condition that cannot be honoured is refused before anything is sent', async () => {
  const { client, calls } = recorded();
  const since = 'Tue, 22 Dec 2026 00:00:00 GMT';
  const refused = {
    'a date': () => client.posts.update(1, {}, { ifUnmodifiedSince: since }),
    'a date with a revision': () => client.posts.delete(1, { ifMatch: 'r1', ifUnmodifiedSince: since }),
    'two revisions': () => client.posts.update(1, { _rev: 'r1' }, { ifMatch: 'r2' }),
    'two revisions of a delete': () => client.posts.delete(1, { _rev: 'r1', ifMatch: 'r2' }),
    'no revision': () => client.posts.delete(1, { ifMatch: null }),
    'an empty revision': () => client.posts.update(1, {}, { ifMatch: '' }),
    'a kind without revisions': () => client.tags.update(1, {}, { ifMatch: 'r1' }),
    'a kind without _rev': () => client.notes.delete(1, { ifMatch: 'r1' }),
    'a restore without _rev support': () => client.notes.revisions.restore(1, 4, { ifMatch: 'r1' }),
  };
  for (const [name, write] of Object.entries(refused)) {
    await assert.rejects(write(), (error) => error instanceof SpacePressError && error.status === 422 && error.code === 'invalid_input', name);
  }
  assert.deepEqual(calls, []);
});

// ---- queries on actions and globals

/** The React the hooks need, for one component rendered by hand. */
function fakeReact() {
  const slots = [];
  let at = 0;
  let mounted;
  const React = {
    useMemo(make, deps) {
      const slot = slots[at] ?? {};
      if (!slot.deps || deps.some((d, i) => !Object.is(d, slot.deps[i]))) Object.assign(slot, { deps, value: make() });
      slots[at++] = slot;
      return slot.value;
    },
    useSyncExternalStore(subscribe, snapshot) {
      if (mounted?.subscribe !== subscribe) {
        mounted?.stop();
        mounted = { subscribe, stop: subscribe(() => {}) };
      }
      return snapshot();
    },
    useEffect: (effect) => effect(),
    useLayoutEffect: (effect) => effect(),
    useRef: (current) => React.useMemo(() => ({ current }), []),
    useCallback: (fn, deps) => React.useMemo(() => fn, deps),
    useState(initial) {
      const cell = React.useRef(initial);
      return [cell.current, (next) => { cell.current = typeof next === 'function' ? next(cell.current) : next; }];
    },
  };
  return { React, render: (use) => { at = 0; return use(); }, unmount: () => mounted?.stop() };
}
// As `#sp/api` has it: `api.stats(input)`.
const stats = (input) => ({ __sp: 'actionQuery', name: 'stats', input: input ?? {} });
const settings = { __sp: 'global', name: 'settings', op: 'get' };

test('a view uses its bound client for query references, writes and subscription refresh', async (t) => {
  const rate = { __sp: 'action', name: 'rate', kind: 'mutation' };
  const makeSpace = (stars) => recorded(({ path, input }) => {
    if (path === 'stats') return { stars, year: input.year };
    if (path !== 'rate' || input.stars < 0) return problem(403, 'forbidden');
    stars = input.stars;
    return { saved: stars };
  });
  for (const hooks of [createHooks, (await import('../../../runtime/client/react.ts')).createHooks]) {
    const first = makeSpace(2);
    const second = makeSpace(4);
    setClient(second.client);
    t.after(() => setClient(null));
    const overview = fakeReact();
    const inspector = fakeReact();
    t.after(overview.unmount);
    t.after(inspector.unmount);
    const view = (component, client) => {
      const { useQuery } = hooks(component.React, client);
      return () => component.render(() => useQuery(stats({ year: 2026 })));
    };
    const home = view(overview, first.client);
    const detail = view(inspector, first.client);
    const { useAction } = hooks(fakeReact().React, first.client);
    assert.deepEqual(home(), { loading: true, data: undefined, error: undefined });
    detail();
    await turn();
    assert.deepEqual(home().data, { stars: 2, year: 2026 });
    assert.deepEqual(detail().data, home().data);
    assert.deepEqual(first.calls.map(({ method, path }) => [method, path]), [['GET', 'stats']]);
    const action = useAction(rate);
    await assert.rejects(action.run({ stars: -1 }), (error) => error.status === 403 && error.code === 'forbidden');
    assert.deepEqual(detail().data, { stars: 2, year: 2026 });
    assert.deepEqual(await action.run({ stars: 5 }), { saved: 5 });
    await turn();
    assert.deepEqual(home().data, { stars: 5, year: 2026 });
    assert.deepEqual(detail().data, home().data);
    assert.deepEqual(second.calls, [], 'the default client receives no requests');
    assert.throws(() => useAction({ ...rate, name: 'stats' }), TypeError);
    const other = view(inspector, second.client);
    assert.deepEqual(other(), { loading: true, data: undefined, error: undefined }, 'an identical key in a new Space cannot show old data');
    await turn();
    assert.deepEqual(other().data, { stars: 4, year: 2026 });
    assert.deepEqual(home().data, { stars: 5, year: 2026 });
  }
});

test('a pending action stays with its Space when the same view switches clients', async () => {
  const rate = { __sp: 'action', name: 'rate', kind: 'mutation' };
  for (const hooks of [createHooks, (await import('../../../runtime/client/react.ts')).createHooks]) {
    const reply = Promise.withResolvers();
    const first = recorded(() => reply.promise);
    const second = recorded(({ input }) => ({ saved: input.stars }));
    const component = fakeReact();
    const render = ({ client }) => component.render(() => hooks(component.React, client).useAction(rate));
    const original = render(first);
    const failure = assert.rejects(original.run({ stars: 1 }), (error) => error.status === 403);
    assert.equal(render(first).pending, true);
    assert.equal(render(second).pending, false);
    await assert.rejects(original.run({ stars: 2 }), /client or action changed/);
    assert.deepEqual(second.calls, []);
    const saved = render(second).run({ stars: 3 });
    reply.resolve(problem(403, 'forbidden'));
    await failure;
    assert.deepEqual(await saved, { saved: 3 });
    assert.equal(render(second).error, undefined);
    assert.equal(render(second).pending, false);
    assert.equal(render(first).error, undefined);
    await assert.rejects(original.run({ stars: 4 }), /client or action changed/);
    assert.deepEqual(first.calls.map(({ input }) => input), [{ stars: 1 }]);
  }
});

test('useLive keeps a query action and a global current', async (t) => {
  let title = 'One';
  const { client, calls } = recorded(({ path, input }) => {
    if (path === 'stats') return { of: input.year };
    if (path === 'global-settings-update') title = input.title;
    return path.startsWith('global-settings') ? { title } : { ok: true };
  });
  setClient(client);
  t.after(() => setClient(null));

  const action = fakeReact();
  const actionHooks = createHooks(action.React);
  let year = 2025;
  const readAction = () => action.render(() => actionHooks.useLive(stats, { year }));
  assert.deepEqual(readAction(), { data: undefined, error: undefined, loading: true });
  await turn();
  assert.deepEqual(readAction(), { data: { of: 2025 }, error: undefined, loading: false });
  year = 2026;
  assert.equal(readAction().loading, true, 'a new argument is a new read');
  await turn();
  assert.deepEqual(readAction().data, { of: 2026 });

  const global = fakeReact();
  const globalHooks = createHooks(global.React);
  const readGlobal = () => global.render(() => globalHooks.useQuery(settings));
  readGlobal();
  await turn();
  assert.deepEqual(readGlobal().data, { title: 'One' });
  const before = calls.filter((c) => c.path === 'stats').length;
  await client.globals.settings.update({ title: 'Two' });
  await turn();
  assert.deepEqual(readGlobal().data, { title: 'Two' }, 'a write through the client refreshes the global');
  // An action may read anything, so a write asks for it again; its answer did not change.
  assert.equal(calls.filter((c) => c.path === 'stats').length, before + 1);
  const globals = () => calls.filter((c) => c.path === 'global-settings-get').length;
  const reads = globals();
  await client.posts.update(1, { title: 'x' });
  await turn();
  assert.equal(globals(), reads, 'a write to a kind leaves a global alone');
  action.unmount();
  global.unmount();
  const sent = calls.length;
  await client.actions.rate({ stars: 5 });
  await turn();
  assert.equal(calls.length, sent + 1, 'nothing is asked for once unsubscribed');
});

test('an action query takes a seed, polls at the slow bound, and reports a refusal', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 1000 });
  let answer = () => ({ n: 1 });
  const { client, calls } = recorded(() => answer(), { realtime: { transport: false, pollMs: { min: 1000, max: 10_000 } } });
  const got = [];
  const stop = client.actions.stats[Symbol.for('sp/read')]({}).subscribe((d) => got.push(d), (e) => got.push(e.status), { token: 't', data: { n: 0 } });
  t.after(() => stop());
  await turn();
  assert.deepEqual(got, [{ n: 0 }, { n: 1 }]);
  for (let s = 0; s < 8; s++) { t.mock.timers.tick(1000); await turn(); }
  assert.equal(calls.length, 1, 'an action is not run on every poll');
  answer = () => problem(403, 'forbidden');
  for (let s = 0; s < 8; s++) { t.mock.timers.tick(1000); await turn(); }
  assert.deepEqual([calls.length, got.at(-1)], [2, 403]);
});

test('calling an action or awaiting a global works as before', async () => {
  const { client, calls } = recorded(({ path }) => ({ path }));
  const sent = client.actions.stats({ year: 1 });
  assert.equal(calls.length, 1, 'an action runs when it is called');
  assert.deepEqual(await sent, { path: 'stats' });
  assert.deepEqual(await client.globals.settings.get(), { path: 'global-settings-get' });
});

test('a global is read when get() is called, so a later write does not change the answer', async () => {
  let title = 'One';
  const { client, calls } = recorded(({ path, input }) => {
    if (path === 'global-settings-update') title = input.title;
    return { title };
  });
  const before = client.globals.settings.get();
  assert.deepEqual(calls.map((c) => c.path), ['global-settings-get']);
  await client.globals.settings.update({ title: 'Two' });
  assert.deepEqual(await before, { title: 'One' });
});

test('a hook takes a global as a reference, a function or a read, and rendering again asks nothing', async (t) => {
  for (const [name, target] of [['reference', () => settings], ['function', (client) => client.globals.settings.get], ['read', (client) => client.globals.settings.get()]]) {
    const { client, calls } = recorded(() => ({ title: 'One' }));
    setClient(client);
    t.after(() => setClient(null));
    const component = fakeReact();
    const { useQuery } = createHooks(component.React);
    const held = target(client);
    const read = () => component.render(() => useQuery(held));
    read();
    await turn();
    const sent = calls.length;
    if (name !== 'read') assert.equal(sent, 1, name);
    for (let i = 0; i < 3; i++) assert.deepEqual(read(), { data: { title: 'One' }, error: undefined, loading: false }, name);
    await turn();
    assert.equal(calls.length, sent, name);
    component.unmount();
  }
});

test('a hook takes a getter of the app\'s own that returns a query', async (t) => {
  for (const createAppHooks of [createHooks, (await import('../../../runtime/client/react.ts')).createHooks]) {
    for (const [name, use] of Object.entries({
      'a wrapped get': (client) => () => client.globals.settings.get(),
      'a bound get': (client) => client.globals.settings.get.bind(null),
      'a wrapped list': (client) => () => client.posts.list(),
      'a reference, to a client whose get is wrapped': (client) => {
        setClient({ ...client, globals: { settings: { query: () => client.globals.settings.get(), get() { return this.query(); } } } });
        return settings;
      },
      'a reference, to a client whose get answers another query': (client) => {
        setClient({ ...client, globals: { settings: { get: () => client.posts.list() } } });
        return settings;
      },
    })) {
      // The app's own hooks take a query or a function; references are the package's.
      if (createAppHooks !== createHooks && name.startsWith('a reference')) continue;
      const { client } = recorded(({ path }) => (path === '/_live' ? { results: [{ changed: true, token: 't', data: 'One' }] } : 'One'));
      setClient(client);
      t.after(() => setClient(null));
      const target = use(client);
      const component = fakeReact();
      const { useQuery, useLive } = createAppHooks(component.React);
      for (const hook of [useQuery, useLive]) {
        const read = () => component.render(() => hook(target));
        read();
        await turn();
        await turn();
        assert.deepEqual(read(), { data: 'One', error: undefined, loading: false }, name);
      }
      component.unmount();
    }
  }
});

test('a read that fails and then answers the same data again reports it, so the error goes', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 1000 });
  const live = (changed) => ({ results: [{ changed, token: 't', ...(changed ? { data: [1] } : {}) }], revisions: { posts: 1 } });
  const down = () => problem(500, 'internal');
  const cases = {
    'an action': [{ sync: false }, (client) => client.actions.stats[Symbol.for('sp/read')]({}), [() => [1], down, () => [1]]],
    'a list': [{ sync: false }, (client) => client.posts.list(), [() => live(true), down, () => live(false)]],
    'a list whose probe failed': [{}, (client) => client.posts.list(), [() => live(true), down, ({ path }) => (path === '/_sync' ? new Response(null, { status: 304 }) : live(false))]],
  };
  for (const [name, [realtime, read, answers]] of Object.entries(cases)) {
    let at = 0;
    const { client } = recorded((call) => answers[Math.min(at++, 2)](call), { realtime: { transport: false, pollMs: 200, ...realtime } });
    const got = [];
    const stop = read(client).subscribe((d) => got.push(d), (e) => got.push(e.status));
    for (let i = 0; i < 12; i++) { await turn(); await turn(); t.mock.timers.tick(200); }
    stop();
    assert.deepEqual(got, [[1], 500, [1]], name);
  }
});

// ---- a hidden tab

test('hiding during a sync probe defers the live read until the page is shown', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 1000 });
  const listeners = new Map();
  const saved = Object.getOwnPropertyDescriptor(globalThis, 'document');
  const doc = { visibilityState: 'visible', addEventListener: (type, fn) => listeners.set(type, fn), removeEventListener: (type) => listeners.delete(type) };
  Object.defineProperty(globalThis, 'document', { configurable: true, value: doc });
  t.after(() => (saved ? Object.defineProperty(globalThis, 'document', saved) : delete globalThis.document));
  const probe = Promise.withResolvers();
  let revision = 1;
  const { client, calls } = recorded(({ path }) => (path === '/_sync' ? probe.promise : { results: [{ changed: true, token: `${revision}`, data: [revision] }], revisions: { posts: revision } }), { realtime: { transport: false, pollMs: 200 } });
  const got = [];
  t.after(client.posts.list().subscribe((data) => got.push(data)));
  await turn();
  t.mock.timers.tick(200);
  await turn();
  doc.visibilityState = 'hidden';
  listeners.get('visibilitychange')();
  revision++;
  probe.resolve({ changed: ['posts'], revisions: { posts: revision } });
  await turn();
  assert.deepEqual(calls.map((c) => c.path), ['/_live', '/_sync']);
  doc.visibilityState = 'visible';
  listeners.get('visibilitychange')();
  await turn();
  assert.deepEqual(got, [[1], [2]]);
});

// ---- sign-in

/** The browser globals sign-in uses; `visited` resolves with the address the page leaves for. */
function browser(t, href = 'https://app.test/callback') {
  const store = new Map();
  let leave;
  const visited = new Promise((done) => { leave = done; });
  const saved = ['sessionStorage', 'location'].map((name) => [name, Object.getOwnPropertyDescriptor(globalThis, name)]);
  const define = (name, value) => Object.defineProperty(globalThis, name, { configurable: true, value });
  define('sessionStorage', { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k) });
  define('location', { href, search: new URL(href).search, assign: leave });
  t.after(() => { for (const [name, d] of saved) d ? Object.defineProperty(globalThis, name, d) : delete globalThis[name]; });
  return { visited, pkce: () => JSON.parse(store.get('spacepress.auth.pkce')) };
}
const auth = { issuer: 'https://demo.test/identity', clientId: 'app', redirectUri: 'https://app.test/callback' };
const user = { id: 7, name: 'Ada', role: 'author' };
const signedIn = ({ path }) => {
  if (path === '/auth/config') return { issuer: auth.issuer, guests: true, providers: ['google'] };
  if (path.endsWith('/token')) return json({ access_token: 'a', refresh_token: 'r', expires_in: 300 });
  if (path.endsWith('/revoke')) return json({});
  if (path === '/auth/guest') return { accessToken: 'g', refreshToken: 'r', expiresIn: 300, user: { ...user, role: 'guest' } };
  return path === '/me' ? user : { id: 1 };
};

test('onChange reports sign-in and sign-out until it is stopped', async (t) => {
  browser(t);
  let role = 'guest';
  const { client } = recorded((call) => (call.path === '/me' ? { ...user, role } : signedIn(call)), { auth });
  const seen = [];
  const stop = client.auth.onChange((session) => seen.push(session));
  assert.deepEqual(await client.auth.guest(), { ...user, role: 'guest' }, 'guest() still answers the user');
  await turn();
  assert.equal(seen.length, 1);
  const { expiresAt, ...session } = seen[0];
  assert.deepEqual(session, { user: { ...user, role: 'guest' }, authenticated: true, guest: true });
  assert.ok(Date.parse(expiresAt) > Date.now());
  await client.auth.signOut();
  assert.deepEqual(seen.slice(1), [null]);
  stop();
  await client.auth.guest();
  await turn();
  assert.equal(seen.length, 2);
});

test('signIn takes the scopes, provider and redirectUri it is given', async (t) => {
  const page = browser(t);
  const { client } = recorded(signedIn, { auth: { ...auth, scopes: ['email'] } });
  void client.auth.signIn({ provider: 'google', redirectUri: 'https://app.test/other', returnTo: '/drafts' });
  const start = new URL(await page.visited);
  assert.equal(`${start.origin}${start.pathname}`, 'https://demo.test/identity/provider/start');
  assert.equal(start.searchParams.get('provider'), 'google');
  const authorize = new URL(start.searchParams.get('return_to'), 'https://demo.test');
  assert.equal(authorize.pathname, '/authorize');
  assert.equal(authorize.searchParams.get('scope'), 'openid email');
  assert.equal(authorize.searchParams.get('redirect_uri'), 'https://app.test/other');
  assert.equal(page.pkce().returnTo, '/drafts');
});

test('handleCallback reads the address it is given and exchanges the code for the same redirectUri', async (t) => {
  const page = browser(t);
  const { client, calls } = recorded(signedIn, { auth });
  void client.auth.signIn({ redirectUri: 'https://app.test/other' });
  await page.visited;
  assert.deepEqual(await client.auth.handleCallback(`https://app.test/other?code=c1&state=${page.pkce().state}`), user);
  const exchange = new URLSearchParams(calls.find((c) => c.path.endsWith('/token')).input);
  assert.deepEqual([exchange.get('code'), exchange.get('redirect_uri')], ['c1', 'https://app.test/other']);
});

for (const [asked, sent] of [[['posts:write', 'profile'], 'openid profile'], [['posts:write'], 'openid profile email'], [['openid'], 'openid']]) {
  test(`scopes ${asked} ask the issuer for ${sent}`, async (t) => {
    const page = browser(t);
    t.mock.method(console, 'warn', () => {});
    const { client } = recorded(signedIn, { auth: { ...auth, scopes: asked } });
    void client.auth.signIn();
    assert.equal(new URL(await page.visited).searchParams.get('scope'), sent);
    assert.equal(console.warn.mock.callCount(), asked.includes('posts:write') ? 1 : 0);
  });
}

test('a provider the site does not offer shows the issuer own screen', async (t) => {
  const page = browser(t);
  const { client } = recorded(signedIn, { auth });
  void client.auth.signIn({ provider: 'unknown' });
  assert.equal(new URL(await page.visited).pathname, '/identity/authorize');
});

test('autoGuest starts a guest session for a refused write, as guests does', async () => {
  let refused = false;
  const { client, calls } = recorded((call) => {
    if (call.path === 'posts-create' && !refused) return (refused = true) && problem(401, 'unauthenticated');
    return signedIn(call);
  }, { auth: { autoGuest: true } });
  assert.deepEqual(await client.posts.create({ title: 'Hi' }), { id: 1 });
  assert.deepEqual(calls.map((c) => c.path), ['posts-create', '/auth/guest', 'posts-create']);
});

for (const option of ['guests', 'autoGuest']) {
  test(`${option} starts a guest session for a refused upload`, async () => {
    const { client, calls } = recorded((call) => {
      if (call.path === '/files/inbox') return calls.some((c) => c.path === '/auth/guest') ? { id: 9 } : problem(401, 'unauthenticated');
      return signedIn(call);
    }, { auth: { [option]: true } });
    assert.deepEqual(await client.files.inbox.upload(new Blob(['x']), { filename: 'a.txt' }), { id: 9 });
    assert.deepEqual(calls.map((c) => c.path), ['/files/inbox', '/auth/guest', '/files/inbox']);
  });
}

// ---- staged versions and media

test('staged is callable and carries the declared members', async () => {
  const { client, calls } = recorded(({ path }) => (path === 'posts-staged-preview' ? { token: 't', expiresAt: 'later', api: 'https://demo.test/api', url: null } : { id: 1 }));
  await client.posts.staged(1);
  await client.posts.staged.get(1);
  await client.posts.staged.save(1, { title: 'Next' });
  await client.posts.staged.diff(1);
  await client.posts.staged.promote(1);
  await client.posts.staged.discard(1);
  const preview = await client.posts.staged.preview(1);
  assert.deepEqual([preview.url, preview.expiresAt], ['https://demo.test/api', 'later'], 'url is always an address that opens');
  assert.deepEqual(calls.map((c) => [c.path, c.input]), [
    ['posts-staged-get', { id: 1 }],
    ['posts-staged-get', { id: 1 }],
    ['posts-stage', { id: 1, patch: { title: 'Next' } }],
    ['posts-staged-compare', { id: 1 }],
    ['posts-staged-promote', { id: 1 }],
    ['posts-staged-discard', { id: 1 }],
    ['posts-staged-preview', { id: 1 }],
  ]);
  assert.equal((await client.posts.previewLink(1)).url, null);
});

test('media.list filters by mime, and an upload carries its title', async () => {
  const { client, calls } = recorded(({ method }) => (method === 'POST' ? { id: 1 } : []));
  await client.media.list({ mime: 'image/png', limit: 5 });
  await client.media.list({ mime: 'image/*' });
  await client.media.upload(new Blob(['x']), { filename: 'a.png', title: 'A cat' });
  assert.deepEqual(calls[0].query, { limit: '5', mime_type: 'image/png' });
  assert.deepEqual(calls[1].query, { media_type: 'image' });
  assert.equal(calls[2].input.get('title'), 'A cat');
});

test('a large upload keeps its title, reports progress, goes on after a dropped part, and belongs to the page\'s account', async (t) => {
  const page = { root: '/wp-json/', api: '/spacepress/v1', session: '/wp-admin/admin-ajax.php?action=spacepress_client' };
  const saved = ['document', 'location'].map((name) => [name, Object.getOwnPropertyDescriptor(globalThis, name)]);
  const define = (name, value) => Object.defineProperty(globalThis, name, { configurable: true, value });
  define('document', { visibilityState: 'visible', querySelector: () => ({ textContent: JSON.stringify(page) }) });
  define('location', { href: 'https://demo.test/', search: '' });
  t.after(() => { for (const [name, d] of saved) d ? Object.defineProperty(globalThis, name, d) : delete globalThis[name]; });
  t.mock.method(Math, 'random', () => 0);
  const file = new Blob([new Uint8Array(1_500_000)]);
  /** One site: whose session it answers, and an upload that loses its second part once. */
  const site = (session) => {
    const seen = [];
    let got = 0;
    let dropped = false;
    const answer = (data, status = 200) => json({ data }, status);
    const client = createClient(SCHEMA, {
      wordpress: true,
      fetch: async (url, init = {}) => {
        const { pathname } = new URL(url, 'https://demo.test');
        const headers = Object.fromEntries(new Headers(init.headers));
        const method = init.method ?? 'GET';
        seen.push({ call: `${method} ${pathname.replace('/wp-json/spacepress/v1', '')}`, headers });
        if (pathname.endsWith('admin-ajax.php')) return session();
        if (method === 'GET') return answer({ chunkBytes: 1_048_576 });
        if (method === 'POST') return answer({ id: 'a1', offset: got, size: file.size }, 201);
        if (got > 0 && !dropped) {
          dropped = true;
          throw new TypeError('connection lost');
        }
        assert.equal(Number(headers['upload-offset']), got);
        got += init.body.byteLength;
        return answer({ id: 'a1', offset: got, size: file.size, ...(got === file.size ? { file: { id: 9 } } : {}) });
      },
    });
    return { client, seen };
  };

  const own = site(() => json({ ...page, user: 7 }));
  const progress = [];
  const media = await own.client.media.upload(file, { filename: 'cat.png', title: 'A café cat', alt: 'Asleep', onProgress: ({ loaded }) => progress.push(loaded) });
  assert.deepEqual(media, { id: 9 });
  assert.deepEqual(own.seen.map((s) => s.call), [
    'GET /wp-admin/admin-ajax.php', 'GET /media/tus', 'POST /media/tus', 'PATCH /media/tus/a1', 'PATCH /media/tus/a1', 'POST /media/tus', 'PATCH /media/tus/a1',
  ]);
  assert.deepEqual(progress, [0, 1_048_576, 1_048_576, 1_500_000]);
  const metadata = Object.fromEntries(own.seen[2].headers['upload-metadata'].split(',').map((pair) => pair.split(' ')).map(([name, value]) => [name, Buffer.from(value, 'base64').toString()]));
  assert.deepEqual([metadata.filename, metadata.title, metadata.alt], ['cat.png', 'A café cat', 'Asleep']);
  assert.deepEqual(new Set(own.seen.slice(1).map((s) => s.headers['x-spacepress-user'])), new Set(['7']), 'every request names the account');

  const other = site(() => json({ code: 'session_changed' }, 409));
  await assert.rejects(other.client.media.upload(file, { title: 'No' }), (e) => e.status === 409 && e.code === 'session_changed');
  assert.deepEqual(other.seen.map((s) => s.call), ['GET /wp-admin/admin-ajax.php'], 'nothing is sent as the newer login');
});
