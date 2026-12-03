import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { bind, createClient, SpacePressError } from '../src/index.mjs';
import { createHooks, getClient, setClient, sharedState, uploadFile, useLive, useMutation, useQuery } from '../src/react.mjs';

const SCHEMA = {
  name: 'demo',
  app: 'demo',
  abilities: {
    collections: {},
    actions: {
      ping: { ability: 'ping', readonly: true },
    },
    globals: {
      settings: 'settings',
    },
  },
  collections: {
    posts: {
      path: 'posts',
      ability: 'posts',
      primaryKey: 'id',
      drafts: true,
      localized: false,
      media: [],
      mediaList: [],
      files: [],
      relations: {},
    },
  },
  globals: ['settings'],
  actions: ['ping'],
  buckets: ['inbox'],
};

test('@spacepress/client bind(SCHEMA) calls WordPress Abilities run routes for kinds, actions, and globals', async () => {
  const calls = [];
  const mockFetch = async (url, init = {}) => {
    calls.push({ url: String(url), method: init.method ?? 'GET', body: init.body });
    if (String(url).includes('/abilities/demo/posts-list/run')) {
      return new Response(JSON.stringify({ rows: [{ id: 1, title: 'Hello' }] }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    if (String(url).includes('/abilities/demo/ping/run')) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    if (String(url).includes('/abilities/demo/global-settings-get/run')) {
      return new Response(JSON.stringify({ siteName: 'Demo' }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    return new Response(JSON.stringify({ code: 'not_found', message: 'Not found', data: { status: 404 } }), {
      status: 404,
      headers: { 'content-type': 'application/json' },
    });
  };

  const makeClient = bind(SCHEMA);
  const client = makeClient({ url: 'https://demo.test', fetch: mockFetch });
  const posts = await client.posts.list({ limit: 5 });
  assert.deepEqual(posts, [{ id: 1, title: 'Hello' }]);
  assert.match(calls[0].url, /\/wp-json\/wp-abilities\/v1\/abilities\/demo\/posts-list\/run/);

  const pong = await client.actions.ping();
  assert.deepEqual(pong, { ok: true });
  assert.match(calls[1].url, /\/wp-json\/wp-abilities\/v1\/abilities\/demo\/ping\/run/);

  const settings = await client.globals.settings.get();
  assert.deepEqual(settings, { siteName: 'Demo' });
  assert.match(calls[2].url, /\/wp-json\/wp-abilities\/v1\/abilities\/demo\/global-settings-get\/run/);
});

test('@spacepress/client createClient refuses missing SCHEMA and maps WordPress errors to SpacePressError', async () => {
  assert.throws(() => createClient(null), TypeError);
  const client = createClient(SCHEMA, {
    url: 'https://demo.test',
    fetch: async () =>
      new Response(JSON.stringify({ code: 'rest_ability_not_found', message: 'Missing', data: { status: 404 } }), {
        status: 404,
        headers: { 'content-type': 'application/json' },
      }),
  });
  await assert.rejects(() => client.posts.list(), (err) => {
    assert.ok(err instanceof SpacePressError);
    assert.equal(err.status, 404);
    assert.equal(err.code, 'not_found');
    return true;
  });
});

test('spacepress/react (@spacepress/client/react) supports typed api refs for useLive, useMutation, and uploadFile', async () => {
  const shared = sharedState({ count: 0 });
  assert.deepEqual(shared, { count: 0 });
  assert.throws(() => useLive('posts'), TypeError);
  const liveRef = { __sp: 'query', kind: 'posts', op: 'list', args: { limit: 5 } };
  assert.deepEqual(useLive(liveRef, { enabled: false }), { data: undefined, error: undefined, loading: false });
  assert.equal(typeof createHooks, 'function');

  const uploaded = { id: 7, bucket: 'inbox', filename: 'a.txt', mime: 'text/plain', size: 2, ownerId: 1, createdAt: '2026-11-26T00:00:00Z', url: 'https://demo.test/f/7' };
  setClient({
    actions: {
      ping: async (input) => ({ ok: true, echo: input }),
    },
    files: {
      inbox: {
        upload: async () => uploaded,
      },
    },
  });
  assert.ok(getClient());
  const pingAction = useMutation({ __sp: 'action', name: 'ping', kind: 'mutation' });
  assert.deepEqual(await pingAction.mutate({ hi: 1 }), { ok: true, echo: { hi: 1 } });
  assert.deepEqual(await uploadFile('inbox', new Blob(['hi']), { filename: 'a.txt' }), uploaded);
  setClient(null);
  await assert.rejects(() => uploadFile('inbox', new Blob(['hi'])), /requires a bound SpacePress client/);
});

test('reactive useQuery / useLive cancels stale in-flight requests via AbortController and hydrates from normalized cache', async () => {
  const signals = [];
  const resolvers = [];
  const fetchMock = async (url, init = {}) => {
    signals.push(init.signal);
    const body = init.body ? JSON.parse(init.body) : {};
    return new Promise((resolve, reject) => {
      init.signal?.addEventListener('abort', () => {
        const err = new Error('Aborted');
        err.name = 'AbortError';
        reject(err);
      });
      resolvers.push((rows) => {
        resolve(
          new Response(
            JSON.stringify({
              data: {
                results: body.queries.map((q) => ({
                  changed: true,
                  token: `tok-${q.args?.search ?? ''}`,
                  data: rows,
                })),
                revisions: { posts: 1 },
              },
            }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          ),
        );
      });
    });
  };

  const client = createClient(SCHEMA, {
    url: 'https://demo.test',
    fetch: fetchMock,
    realtime: { transport: false, pollMs: false },
  });
  setClient(client);

  const seenA = [];
  const stopA = client.posts.list({ search: 'alp' }).subscribe((rows) => seenA.push(rows));
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(signals.length, 1);
  assert.equal(signals[0].aborted, false);

  // User types next character: unsubscribe old query and subscribe new query while first request is still in flight.
  stopA();
  assert.equal(signals[0].aborted, true, 'stale in-flight query should be aborted via AbortController');

  const seenB = [];
  const stopB = client.posts.list({ search: 'alpha' }).subscribe((rows) => seenB.push(rows));
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(signals.length, 2);
  assert.equal(signals[1].aborted, false);
  resolvers[1]([{ id: 1, title: 'Alpha' }]);
  await new Promise((r) => setTimeout(r, 10));
  assert.deepEqual(seenB, [[{ id: 1, title: 'Alpha' }]]);
  assert.equal(seenA.length, 0);

  // Normalized cache retains latest result for synchronous 0 ms hydration via useQuery / useLive.
  const listFn = (args) => ({ __sp: 'query', kind: 'posts', op: 'list', args });
  assert.deepEqual(useQuery(listFn, { search: 'alpha' }), {
    data: [{ id: 1, title: 'Alpha' }],
    error: undefined,
    loading: false,
  });
  assert.deepEqual(useQuery(listFn, 'skip'), {
    data: undefined,
    error: undefined,
    loading: false,
  });
  assert.deepEqual(useLive(listFn, { search: 'alpha' }), {
    data: [{ id: 1, title: 'Alpha' }],
    error: undefined,
    loading: false,
  });

  stopB();
  setClient(null);
});

test('optimistic useMutation updates cache synchronously, rolls back on error, and applies piggybacked server revisions', async () => {
  let failAction = false;
  let serverRows = [{ id: 1, title: 'One' }];
  const calls = [];
  const fetchMock = async (url, init = {}) => {
    const u = String(url);
    calls.push({ url: u, method: init.method ?? 'GET' });
    if (u.includes('/_live')) {
      return new Response(
        JSON.stringify({
          data: {
            results: [{ changed: true, token: `tok-${serverRows.length}`, data: serverRows }],
            revisions: { posts: serverRows.length },
          },
        }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    }
    if (u.includes('/abilities/demo/ping/run')) {
      if (failAction) {
        return new Response(
          JSON.stringify({ code: 'sp_forbidden', message: 'Denied', data: { status: 403 } }),
          { status: 403, headers: { 'content-type': 'application/json' } },
        );
      }
      serverRows = [...serverRows, { id: 2, title: 'Saved' }];
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: {
          'content-type': 'application/json',
          'x-spacepress-revisions': 'posts:2',
        },
      });
    }
    return new Response('{}', { status: 404 });
  };

  const client = createClient(SCHEMA, {
    url: 'https://demo.test',
    fetch: fetchMock,
    realtime: { transport: false, pollMs: false },
  });
  setClient(client);

  const frames = [];
  const stop = client.posts.list({ limit: 10 }).subscribe((rows) => frames.push(rows));
  await new Promise((r) => setTimeout(r, 15));
  assert.deepEqual(frames.at(-1), [{ id: 1, title: 'One' }]);

  const queryRef = { __sp: 'query', kind: 'posts', op: 'list', args: { limit: 10 } };
  const addMutation = useMutation(
    { __sp: 'action', name: 'ping', kind: 'mutation' },
    {
      optimistic(store, input) {
        const prev = store.getQuery(queryRef) ?? [];
        store.setQuery(queryRef, [...prev, { id: -1, title: input.title }]);
      },
    },
  );

  // Failure path: synchronous optimistic update followed by clean rollback.
  failAction = true;
  const failing = addMutation.mutate({ title: 'Optimistic Fail' });
  assert.deepEqual(frames.at(-1), [
    { id: 1, title: 'One' },
    { id: -1, title: 'Optimistic Fail' },
  ]);
  await assert.rejects(() => failing);
  assert.deepEqual(frames.at(-1), [{ id: 1, title: 'One' }]);

  // Success path: synchronous optimistic update, piggybacked X-SpacePress-Revisions refreshes immediately.
  failAction = false;
  const succeeding = addMutation.mutate({ title: 'Optimistic OK' });
  assert.deepEqual(frames.at(-1), [
    { id: 1, title: 'One' },
    { id: -1, title: 'Optimistic OK' },
  ]);
  await succeeding;
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(client.cache.revisions().posts, 2);
  assert.deepEqual(frames.at(-1), [
    { id: 1, title: 'One' },
    { id: 2, title: 'Saved' },
  ]);

  stop();
  setClient(null);
});

test('progressive _sync 304 fast path and _events SSE invalidation with fallback', async () => {
  let postRev = 5;
  const seenUrls = [];
  const fetchMock = async (url) => {
    const u = String(url);
    seenUrls.push(u);
    if (u.includes('/_sync')) {
      const parsed = new URL(u);
      const topics = parsed.searchParams.get('topics');
      if (topics === `posts:${postRev}`) {
        return new Response(null, { status: 304, headers: { 'x-spacepress-revisions': `posts:${postRev}` } });
      }
      return new Response(
        JSON.stringify({ data: { revisions: { posts: postRev }, changed: ['posts'], transport: 'poll' } }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    }
    if (u.includes('/_live')) {
      return new Response(
        JSON.stringify({
          data: {
            results: [{ changed: true, token: `tok-${postRev}`, data: [{ id: postRev, title: `Rev ${postRev}` }] }],
            revisions: { posts: postRev },
          },
        }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    }
    return new Response('{}', { status: 404 });
  };

  // 1. Pressable `_sync` 304 fast path and bumped 200 refresh.
  const syncClient = createClient(SCHEMA, {
    url: 'https://demo.test',
    fetch: fetchMock,
    realtime: { transport: false, pollMs: false, sync: true },
  });
  const syncFrames = [];
  const stopSync = syncClient.posts.list().subscribe((rows) => syncFrames.push(rows));
  await new Promise((r) => setTimeout(r, 15));
  assert.equal(syncClient.cache.revisions().posts, 5);
  const liveBefore = seenUrls.filter((u) => u.includes('/_live')).length;
  const unchanged = await syncClient.cache.sync();
  assert.equal(unchanged.status, 304);
  assert.deepEqual(unchanged.changed, []);
  await new Promise((r) => setTimeout(r, 15));
  assert.equal(seenUrls.filter((u) => u.includes('/_live')).length, liveBefore, '304 must not trigger /_live POST');

  postRev = 6;
  const bumped = await syncClient.cache.sync();
  assert.equal(bumped.status, 200);
  assert.deepEqual(bumped.changed, ['posts']);
  await new Promise((r) => setTimeout(r, 20));
  assert.deepEqual(syncFrames.at(-1), [{ id: 6, title: 'Rev 6' }]);
  stopSync();

  // 2. Spacefast SSE `_events` opt-in transport receives `invalidate` and refreshes immediately.
  const createdSources = [];
  class FakeEventSource {
    constructor(url) {
      this.url = url;
      this.readyState = 1;
      this.listeners = new Map();
      createdSources.push(this);
    }
    addEventListener(type, fn) {
      if (!this.listeners.has(type)) this.listeners.set(type, []);
      this.listeners.get(type).push(fn);
    }
    emit(type, event = {}) {
      for (const fn of this.listeners.get(type) ?? []) fn(event);
    }
    close() {
      this.readyState = 2;
    }
  }

  const sseClient = createClient(SCHEMA, {
    url: 'https://demo.test',
    fetch: fetchMock,
    realtime: { sse: true, pollMs: false, livePollMs: false, EventSource: FakeEventSource },
  });
  const sseFrames = [];
  const stopSse = sseClient.posts.list().subscribe((rows) => sseFrames.push(rows));
  await new Promise((r) => setTimeout(r, 15));
  assert.equal(createdSources.length, 1);
  assert.match(createdSources[0].url, /\/wp-json\/spacepress\/v1\/_events\?topics=posts/);
  createdSources[0].emit('open');
  postRev = 7;
  createdSources[0].emit('invalidate', {
    lastEventId: 'posts:7',
    data: JSON.stringify({ revisions: { posts: 7 }, changed: ['posts'] }),
  });
  await new Promise((r) => setTimeout(r, 20));
  assert.deepEqual(sseFrames.at(-1), [{ id: 7, title: 'Rev 7' }]);
  stopSse();
});

test('targeted <Live> browser module morphs in place and delegates to router only for island hydration/context changes', () => {
  const path = fileURLToPath(new URL('../../../runtime/SpacePress/Render/client/live-region.js', import.meta.url));
  const src = readFileSync(path, 'utf8');
  assert.equal(src.includes('documentElement.cloneNode'), false, 'live-region.js must not call document.documentElement.cloneNode(true)');
  assert.equal(src.includes('createElement("div")'), false, 'live-region.js should parse fragment HTML inertly via <template>');
  assert.match(src, /export function patchRegion\(/, 'live-region.js should export targeted patchRegion');
  assert.match(src, /export function needsIslandHydration\(/, 'live-region.js should export needsIslandHydration');
  assert.match(src, /if \(needsIslandHydration\(target, template\.content\)\)/, 'router hydration must be gated on inserted or context-changed islands');
});

test('SSE skips EventSource when Authorization header is set, passes _wpnonce for cookie auth, and avoids reconnect churn on same topics', async () => {
  const opened = [];
  class TrackingEventSource {
    constructor(url, init) {
      this.url = url;
      this.init = init;
      this.readyState = 1;
      this.closed = false;
      this.listeners = new Map();
      opened.push(this);
    }
    addEventListener(type, fn) {
      if (!this.listeners.has(type)) this.listeners.set(type, []);
      this.listeners.get(type).push(fn);
    }
    emit(type, ev = {}) {
      for (const fn of this.listeners.get(type) ?? []) fn(ev);
    }
    close() {
      this.closed = true;
      this.readyState = 2;
    }
  }

  let rev = 1;
  const fetchMock = async () =>
    new Response(
      JSON.stringify({
        data: { results: [{ changed: true, token: `t-${rev}`, data: [] }], revisions: { posts: rev } },
      }),
      { status: 200, headers: { 'content-type': 'application/json' } },
    );

  // 1. Custom Authorization header must not open native EventSource (cannot attach Authorization header).
  const authed = createClient(SCHEMA, {
    url: 'https://demo.test',
    headers: { Authorization: 'Basic dXNlcjpwYXNz' },
    fetch: fetchMock,
    realtime: { sse: true, pollMs: false, livePollMs: false, EventSource: TrackingEventSource },
  });
  const stopAuthed = authed.posts.list().subscribe(() => {});
  await new Promise((r) => setTimeout(r, 15));
  assert.equal(opened.length, 0, 'EventSource must not open when Authorization header is present');
  stopAuthed();

  // 2. Cookie nonce passes _wpnonce and withCredentials, and adding a second query on the same topic does not churn SSE.
  const cookieClient = createClient(SCHEMA, {
    url: 'https://demo.test',
    nonce: 'abc1234567',
    fetch: fetchMock,
    realtime: { sse: true, pollMs: false, livePollMs: false, EventSource: TrackingEventSource },
  });
  const stop1 = cookieClient.posts.list({ limit: 5 }).subscribe(() => {});
  await new Promise((r) => setTimeout(r, 15));
  assert.equal(opened.length, 1);
  assert.match(opened[0].url, /_wpnonce=abc1234567/);
  assert.deepEqual(opened[0].init, { withCredentials: true });
  opened[0].emit('invalidate', { lastEventId: 'posts:2', data: JSON.stringify({ revisions: { posts: 2 }, changed: ['posts'] }) });
  const stop2 = cookieClient.posts.list({ limit: 10 }).subscribe(() => {});
  await new Promise((r) => setTimeout(r, 15));
  assert.equal(opened.length, 1, 'subscribing another query on the same topic set must not close/reopen EventSource');
  assert.equal(opened[0].closed, false);
  stop1();
  stop2();
  assert.equal(opened[0].closed, true);
});

test('_sync 403 falls through to /_live to isolate unauthorized topics without failing public queries', async () => {
  const multiSchema = {
    ...SCHEMA,
    collections: {
      posts: { path: 'posts', ability: 'posts' },
      secrets: { path: 'secrets', ability: 'secrets' },
    },
  };
  let liveCalls = 0;
  const fetchMock = async (url, init = {}) => {
    const u = String(url);
    if (u.includes('/_sync')) {
      return new Response(
        JSON.stringify({ type: 'about:blank', title: 'Forbidden', status: 403, code: 'forbidden', detail: 'Denied' }),
        { status: 403, headers: { 'content-type': 'application/problem+json' } },
      );
    }
    if (u.includes('/_live')) {
      liveCalls++;
      const body = JSON.parse(init.body);
      const results = body.queries.map((q) =>
        q.kind === 'secrets'
          ? { error: { type: 'about:blank', title: 'Forbidden', status: 403, code: 'forbidden', detail: 'Denied' } }
          : { changed: true, token: `p-${liveCalls}`, data: [{ id: liveCalls, title: 'Public' }] },
      );
      return new Response(
        JSON.stringify({ data: { results, revisions: { posts: liveCalls, secrets: liveCalls } } }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    }
    return new Response('{}', { status: 404 });
  };

  const client = createClient(multiSchema, {
    url: 'https://demo.test',
    fetch: fetchMock,
    realtime: { transport: false, pollMs: 25, sync: true },
  });
  const publicErrors = [];
  const publicData = [];
  const secretErrors = [];
  const stopPub = client.posts.list().subscribe((d) => publicData.push(d), (e) => publicErrors.push(e));
  const stopSec = client.secrets.list().subscribe(() => {}, (e) => secretErrors.push(e));
  await new Promise((r) => setTimeout(r, 80));
  stopPub();
  stopSec();
  assert.equal(publicErrors.length, 0, 'public query must not fail when another topic causes _sync 403');
  assert.ok(publicData.length >= 1, 'public query keeps receiving data');
  assert.ok(secretErrors.some((e) => e.status === 403), 'unauthorized query still receives its own 403');
});

test('CWE-525 / CWE-200: sign-out clears inactive cache entries and invalidates active snapshots/overlays', async () => {
  let rows = [{ id: 1, title: 'Private row' }];
  const fetchMock = async (url) => {
    const u = String(url);
    if (u.includes('/_live')) {
      return new Response(
        JSON.stringify({ data: { results: [{ changed: true, token: 'tok-priv', data: rows }], revisions: { posts: 1 } } }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    }
    return new Response('{}', { status: 200, headers: { 'content-type': 'application/json' } });
  };

  // 1. Unsubscribed private query is cleared on sign-out even with zero active subscriptions.
  const client = createClient(SCHEMA, {
    url: 'https://demo.test',
    fetch: fetchMock,
    realtime: { transport: false, pollMs: false },
  });
  const q = client.posts.list({ limit: 5 });
  const stop = q.subscribe(() => {});
  await new Promise((r) => setTimeout(r, 15));
  assert.deepEqual(client.cache.get(q), [{ id: 1, title: 'Private row' }]);
  stop(); // zero active subscriptions now
  assert.deepEqual(client.cache.get(q), [{ id: 1, title: 'Private row' }]);
  await client.auth.signOut();
  assert.equal(client.cache.get(q), undefined, 'inactive cache must be cleared on sign-out');
  assert.deepEqual(client.cache.revisions(), {}, 'topic revisions must be cleared on sign-out');

  // 2. Active subscription snapshot and overlays are cleared synchronously on sign-out before next _live returns.
  let holdLive;
  const heldClient = createClient(SCHEMA, {
    url: 'https://demo.test',
    fetch: async (url) => {
      if (String(url).includes('/_live') && holdLive) {
        await holdLive;
      }
      return fetchMock(url);
    },
    realtime: { transport: false, pollMs: false },
  });
  const q2 = heldClient.posts.list({ limit: 3 });
  const stop2 = q2.subscribe(() => {});
  await new Promise((r) => setTimeout(r, 15));
  q2.optimistic((cur) => [...cur, { id: 99, title: 'Optimistic private' }]);
  assert.equal(heldClient.cache.get(q2).length, 2);

  let release;
  holdLive = new Promise((r) => {
    release = r;
  });
  await heldClient.auth.signOut();
  assert.equal(heldClient.cache.get(q2), undefined, 'active subscription data and overlays must not leak after sign-out');
  const lateSubscriberData = [];
  const stopLate = q2.subscribe((d) => lateSubscriberData.push(d));
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(lateSubscriberData.length, 0, 'new subscriber must not receive prior viewer data before new session loads');
  rows = [{ id: 2, title: 'Public row' }];
  release();
  await new Promise((r) => setTimeout(r, 15));
  assert.deepEqual(lateSubscriberData, [[{ id: 2, title: 'Public row' }]]);
  stopLate();
  stop2();
});

test('optimistic updates on inactive cache entries keep confirmed data separate, roll back independently, and survive remount', async () => {
  let serverCount = 0;
  let returnUnchanged = false;
  const fetchMock = async (url, init = {}) => {
    const u = String(url);
    if (u.includes('/_live')) {
      const body = JSON.parse(init.body);
      const token = body.queries[0].token;
      if (returnUnchanged && token === 'tok-0') {
        return new Response(
          JSON.stringify({ data: { results: [{ changed: false, token: 'tok-0' }], revisions: { posts: 1 } } }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        );
      }
      return new Response(
        JSON.stringify({ data: { results: [{ changed: true, token: `tok-${serverCount}`, data: serverCount }], revisions: { posts: 1 } } }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    }
    return new Response('{}', { status: 404 });
  };

  const client = createClient(SCHEMA, {
    url: 'https://demo.test',
    fetch: fetchMock,
    realtime: { transport: false, pollMs: false },
  });
  const countQ = client.posts.count();
  const stop0 = countQ.subscribe(() => {});
  await new Promise((r) => setTimeout(r, 15));
  assert.equal(client.cache.get(countQ), 0);
  stop0(); // now inactive in cacheEntries with confirmed=0, token='tok-0'

  // Concurrent updates A (+1) and B (+10) on inactive entry:
  const hA = countQ.optimistic((n) => n + 1);
  const hB = countQ.optimistic((n) => n + 10);
  assert.equal(client.cache.get(countQ), 11);

  // Rolling back A leaves B intact (10), then rolling back B restores confirmed 0.
  hA.rollback();
  assert.equal(client.cache.get(countQ), 10);
  hB.rollback();
  assert.equal(client.cache.get(countQ), 0);

  // B succeeds while A fails: B's update stays visible (10), confirmed stays 0 until next _live.
  const hA2 = countQ.optimistic((n) => n + 1);
  const hB2 = countQ.optimistic((n) => n + 10);
  hB2.settle();
  hA2.rollback();
  assert.equal(client.cache.get(countQ), 10);

  // Remount during an unsettled optimistic update; rollback removes it from mounted view even if /_live says unchanged for tok-0.
  const hC = countQ.optimistic((n) => n + 100);
  returnUnchanged = true;
  const frames = [];
  const stop1 = countQ.subscribe((v) => frames.push(v));
  await new Promise((r) => setTimeout(r, 15));
  // Settled hB2 was replaced by server's tok-0 (confirmed 0), unsettled hC (+100) stays overlaid -> 100.
  assert.equal(frames.at(-1), 100);
  hC.rollback();
  assert.equal(frames.at(-1), 0, 'rolling back hC restores confirmed 0 on mounted view');
  assert.equal(client.cache.get(countQ), 0);
  stop1();
});

test('timer _sync probe chunks above 32 topics, retries pending _live directly, guards 304 after mid-probe write, and respects trust window', async () => {
  const manyCollections = {};
  for (let i = 1; i <= 35; i++) {
    manyCollections[`c${i}`] = { path: `c${i}`, ability: `c${i}` };
  }
  const bigSchema = { ...SCHEMA, collections: manyCollections };
  const syncChunks = [];
  let rev = 1;
  const fetchMock = async (url, init = {}) => {
    const u = String(url);
    if (u.includes('/_sync')) {
      const topics = new URL(u).searchParams.get('topics').split(',');
      syncChunks.push(topics.length);
      if (topics.length > 32) {
        return new Response(JSON.stringify({ code: 'invalid_input', message: 'At most 32 topics' }), { status: 422 });
      }
      return new Response(null, { status: 304 });
    }
    if (u.includes('/_live')) {
      const body = JSON.parse(init.body);
      const revisions = {};
      const results = body.queries.map((q) => {
        revisions[q.kind] = rev;
        return { changed: true, token: `t-${q.kind}-${rev}`, data: [{ kind: q.kind, rev }] };
      });
      return new Response(JSON.stringify({ data: { results, revisions } }), { status: 200, headers: { 'content-type': 'application/json' } });
    }
    return new Response('{}', { status: 404 });
  };

  // 1. 35 topics chunk cleanly into <=32 topics per _sync request without errors.
  const bigClient = createClient(bigSchema, {
    url: 'https://demo.test',
    fetch: fetchMock,
    realtime: { transport: false, pollMs: 30, sync: true },
  });
  const errors = [];
  const stops = [];
  for (let i = 1; i <= 35; i++) {
    stops.push(bigClient[`c${i}`].list().subscribe(() => {}, (e) => errors.push(e)));
  }
  await new Promise((r) => setTimeout(r, 90));
  for (const s of stops) s();
  assert.equal(errors.length, 0, 'chunked _sync probe must not fail with 422');
  assert.ok(syncChunks.length >= 2, 'should have issued chunked _sync requests');
  assert.ok(syncChunks.every((len) => len <= 32), `every _sync chunk must be <= 32 topics, got ${syncChunks}`);

  // 2. Pending _live result retries directly via _live even when topicRevisions is already current.
  let liveCount = 0;
  let syncCount = 0;
  let returnPendingOnce = false;
  const pendingClient = createClient(SCHEMA, {
    url: 'https://demo.test',
    fetch: async (url) => {
      const u = String(url);
      if (u.includes('/_sync')) {
        syncCount++;
        if (syncCount === 1) {
          return new Response(JSON.stringify({ data: { revisions: { posts: 8 }, changed: ['posts'] } }), { status: 200, headers: { 'content-type': 'application/json' } });
        }
        return new Response(null, { status: 304, headers: { 'x-spacepress-revisions': 'posts:8' } });
      }
      if (u.includes('/_live')) {
        liveCount++;
        if (returnPendingOnce) {
          returnPendingOnce = false;
          return new Response(JSON.stringify({ data: { results: [{ pending: true }], revisions: { posts: 8 } } }), { status: 200, headers: { 'content-type': 'application/json' } });
        }
        return new Response(
          JSON.stringify({ data: { results: [{ changed: true, token: `tok-${liveCount}`, data: [{ id: liveCount }] }], revisions: { posts: liveCount === 1 ? 7 : 8 } } }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        );
      }
      return new Response('{}', { status: 404 });
    },
    realtime: { transport: false, pollMs: 30, sync: true },
  });
  const pendingFrames = [];
  const stopPending = pendingClient.posts.list().subscribe((d) => pendingFrames.push(d));
  await new Promise((r) => setTimeout(r, 15));
  returnPendingOnce = true;
  await new Promise((r) => setTimeout(r, 70));
  stopPending();
  assert.ok(liveCount >= 3, `pending _live result must retry directly via _live (liveCount=${liveCount})`);
  assert.deepEqual(pendingFrames.at(-1), [{ id: 3 }]);

  // 3. Write landing during an in-flight timer _sync probe forces a _live refresh rather than accepting 304 for stale rows.
  let raceSyncCalls = 0;
  let raceLiveCalls = 0;
  let serverVersion = 5;
  let releaseFirstProbe;
  const raceClient = createClient(SCHEMA, {
    url: 'https://demo.test',
    fetch: async (url) => {
      const u = String(url);
      if (u.includes('/_sync')) {
        raceSyncCalls++;
        if (raceSyncCalls === 1) {
          await new Promise((r) => {
            releaseFirstProbe = r;
          });
          return new Response(null, { status: 304, headers: { 'x-spacepress-revisions': 'posts:5' } });
        }
        return new Response(null, { status: 304, headers: { 'x-spacepress-revisions': `posts:${serverVersion}` } });
      }
      if (u.includes('/abilities/demo/posts-create/run')) {
        serverVersion = 6;
        return new Response(JSON.stringify({ id: 6 }), {
          status: 200,
          headers: { 'content-type': 'application/json', 'x-spacepress-revisions': 'posts:6' },
        });
      }
      if (u.includes('/_live')) {
        raceLiveCalls++;
        return new Response(
          JSON.stringify({
            data: { results: [{ changed: true, token: `t-${serverVersion}`, data: [{ id: serverVersion }] }], revisions: { posts: serverVersion } },
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        );
      }
      return new Response('{}', { status: 404 });
    },
    realtime: { transport: false, pollMs: 25, sync: true },
  });
  const raceFrames = [];
  const stopRace = raceClient.posts.list().subscribe((d) => raceFrames.push(d));
  try {
    for (let i = 0; i < 40 && !releaseFirstProbe; i++) await new Promise((r) => setTimeout(r, 10));
    assert.ok(releaseFirstProbe, 'timer probe should be in flight');
    await raceClient.posts.create({ title: 'mid-probe' });
    releaseFirstProbe();
    await new Promise((r) => setTimeout(r, 40));
    assert.deepEqual(raceFrames.at(-1), [{ id: 6 }], 'must refresh rev-6 rows via _live instead of accepting stale 304');
    assert.ok(raceLiveCalls >= 2);
  } finally {
    stopRace();
  }

  // 4. After counter trust window (300s), timer bypasses _sync and performs a full _live read.
  const realNow = Date.now;
  let fakeNow = realNow();
  Date.now = () => fakeNow;
  let trustLiveCalls = 0;
  let trustSyncCalls = 0;
  let stopTrust = () => {};
  try {
    const trustClient = createClient(SCHEMA, {
      url: 'https://demo.test',
      fetch: async (url) => {
        const u = String(url);
        if (u.includes('/_sync')) {
          trustSyncCalls++;
          return new Response(null, { status: 304, headers: { 'x-spacepress-revisions': 'posts:1' } });
        }
        if (u.includes('/_live')) {
          trustLiveCalls++;
          return new Response(
            JSON.stringify({ data: { results: [{ changed: true, token: `tw-${trustLiveCalls}`, data: [{ id: trustLiveCalls }] }], revisions: { posts: 1 } } }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          );
        }
        return new Response('{}', { status: 404 });
      },
      realtime: { transport: false, pollMs: 25, sync: true },
    });
    stopTrust = trustClient.posts.list().subscribe(() => {});
    await new Promise((r) => setTimeout(r, 45));
    assert.equal(trustLiveCalls, 1);
    assert.ok(trustSyncCalls >= 1, 'should use _sync 304 within trust window');
    fakeNow += 301_000;
    await new Promise((r) => setTimeout(r, 45));
    assert.ok(trustLiveCalls >= 2, 'must bypass _sync and run full _live read once TRUST_SECONDS elapses');
  } finally {
    stopTrust();
    Date.now = realNow;
  }
});

test('query keys preserve orderBy sort precedence while canonicalizing unordered where filters', () => {
  const client = createClient(SCHEMA, {
    url: 'https://demo.test',
    fetch: async () => new Response('{}', { status: 200 }),
    realtime: { transport: false, pollMs: false },
  });
  const a = client.posts.list({ orderBy: { priority: 'desc', title: 'asc' }, where: { status: 'published', author: 1 } });
  const b = client.posts.list({ orderBy: { title: 'asc', priority: 'desc' }, where: { author: 1, status: 'published' } });
  const c = client.posts.list({ orderBy: { priority: 'desc', title: 'asc' }, where: { author: 1, status: 'published' } });
  assert.notEqual(a.key, b.key, 'different orderBy key order must produce distinct query keys');
  assert.equal(a.key, c.key, 'same orderBy with reordered where keys must produce the same query key');

  const nestedA = client.posts.list({ with: { comments: { orderBy: { createdAt: 'desc', id: 'asc' } } } });
  const nestedB = client.posts.list({ with: { comments: { orderBy: { id: 'asc', createdAt: 'desc' } } } });
  assert.notEqual(nestedA.key, nestedB.key, 'nested relation orderBy key order must stay distinct');
});

test('cached get(id) miss stays in 404 not-found state while count 0 and empty list stay successful', async () => {
  const client = createClient(SCHEMA, {
    url: 'https://demo.test',
    fetch: async (url, init = {}) => {
      const body = JSON.parse(init.body);
      const results = body.queries.map((q) => {
        if (q.op === 'get') return { changed: true, token: 't-miss', data: null };
        if (q.op === 'count') return { changed: true, token: 't-zero', data: 0 };
        return { changed: true, token: 't-empty', data: [] };
      });
      return new Response(JSON.stringify({ data: { results, revisions: { posts: 1 } } }), { status: 200, headers: { 'content-type': 'application/json' } });
    },
    realtime: { transport: false, pollMs: false },
  });
  setClient(client);
  const missErrors = [];
  const stopGet = client.posts.get(999).subscribe(() => {}, (e) => missErrors.push(e));
  const stopCount = client.posts.count().subscribe(() => {});
  const stopList = client.posts.list().subscribe(() => {});
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(missErrors.length, 1);
  assert.equal(missErrors[0].status, 404);
  stopGet();
  stopCount();
  stopList();

  // Standalone useQuery and cache.get must keep missing get(999) in not-found state, not { data: null }.
  assert.equal(client.cache.get(client.posts.get(999)), undefined);
  const missState = useQuery({ __sp: 'query', kind: 'posts', op: 'get', id: 999, args: {} });
  assert.equal(missState.data, undefined);
  assert.equal(missState.loading, false);
  assert.equal(missState.error?.status, 404);

  // Valid falsy/empty results (0, []) stay successful.
  assert.deepEqual(useQuery({ __sp: 'query', kind: 'posts', op: 'count', args: {} }), { data: 0, error: undefined, loading: false });
  assert.deepEqual(useQuery({ __sp: 'query', kind: 'posts', op: 'list', args: {} }), { data: [], error: undefined, loading: false });
  setClient(null);
});

test('definitive 401/403/404 read refusals evict cached entries while transient network or 500 failures preserve them', async () => {
  for (const status of [401, 403, 404]) {
    let phase = 'ok';
    let releaseRemount;
    const client = createClient(SCHEMA, {
      url: 'https://demo.test',
      fetch: async () => {
        if (phase === 'ok') {
          return new Response(
            JSON.stringify({ data: { results: [{ changed: true, token: 't1', data: [{ id: 1, title: 'secret' }] }], revisions: { posts: 1 } } }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          );
        }
        if (phase === 'refuse') {
          return new Response(
            JSON.stringify({ data: { results: [{ error: { status, code: 'forbidden', detail: 'Access denied' } }] } }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          );
        }
        await new Promise((r) => { releaseRemount = r; });
        return new Response(
          JSON.stringify({ data: { results: [{ error: { status, code: 'forbidden', detail: 'Access denied' } }] } }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        );
      },
      realtime: { transport: false, pollMs: 15, sync: false },
    });

    const query = client.posts.list();
    const received = [];
    const errors = [];
    const stop = query.subscribe((rows) => received.push(rows), (err) => errors.push(err));
    try {
      await new Promise((r) => setTimeout(r, 25));
      assert.deepEqual(received.at(-1), [{ id: 1, title: 'secret' }]);
      assert.deepEqual(client.cache.get(query), [{ id: 1, title: 'secret' }]);

      phase = 'refuse';
      await new Promise((r) => setTimeout(r, 40));
      assert.ok(errors.some((e) => e.status === status), `expected status ${status} refusal, got ${JSON.stringify(errors)}`);
    } finally {
      stop();
    }

    assert.equal(client.cache.get(query), undefined, `cache.get() must be evicted after ${status}`);

    phase = 'remount';
    const remountRows = [];
    const stopRemount = query.subscribe((rows) => remountRows.push(rows), () => {});
    try {
      await new Promise((r) => setTimeout(r, 15));
      assert.deepEqual(remountRows, [], `remount after ${status} must not emit stale cached rows`);
    } finally {
      stopRemount();
      releaseRemount?.();
    }
  }

  // Transient network failure and 500 server error must preserve cached rows.
  for (const mode of ['network', '500']) {
    let phase = 'ok';
    const client = createClient(SCHEMA, {
      url: 'https://demo.test',
      fetch: async () => {
        if (phase === 'ok') {
          return new Response(
            JSON.stringify({ data: { results: [{ changed: true, token: 't1', data: [{ id: 2, title: 'cached' }] }], revisions: { posts: 1 } } }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          );
        }
        if (mode === 'network') throw new TypeError('offline');
        return new Response(
          JSON.stringify({ data: { results: [{ error: { status: 500, code: 'internal_error', detail: 'Temporary error' } }] } }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        );
      },
      realtime: { transport: false, pollMs: 15, sync: false },
    });

    const query = client.posts.list();
    const errors = [];
    const stop = query.subscribe(() => {}, (err) => errors.push(err));
    try {
      await new Promise((r) => setTimeout(r, 25));
      assert.deepEqual(client.cache.get(query), [{ id: 2, title: 'cached' }]);

      phase = 'fail';
      await new Promise((r) => setTimeout(r, 40));
      assert.ok(errors.length >= 1, `expected error for ${mode}`);
    } finally {
      stop();
    }

    assert.deepEqual(client.cache.get(query), [{ id: 2, title: 'cached' }], `cache must survive ${mode} failure`);
  }
});

test('batch /_live HTTP 401/403 evicts cached entries while batch 500 preserves them', async () => {
  for (const status of [401, 403]) {
    let phase = 'ok';
    let releaseRemount;
    const client = createClient(SCHEMA, {
      url: 'https://demo.test',
      fetch: async () => {
        if (phase === 'ok') {
          return new Response(
            JSON.stringify({ data: { results: [{ changed: true, token: 't1', data: [{ id: 7, title: 'private' }] }], revisions: { posts: 1 } } }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          );
        }
        if (phase === 'refuse') {
          return new Response(
            JSON.stringify({ code: status === 401 ? 'unauthenticated' : 'suspended', detail: 'Account suspended', status }),
            { status, headers: { 'content-type': 'application/json' } },
          );
        }
        await new Promise((r) => { releaseRemount = r; });
        return new Response(
          JSON.stringify({ code: 'suspended', detail: 'Account suspended', status }),
          { status, headers: { 'content-type': 'application/json' } },
        );
      },
      realtime: { transport: false, pollMs: 15, sync: false },
    });

    const query = client.posts.list();
    const errors = [];
    const stop = query.subscribe(() => {}, (err) => errors.push(err));
    try {
      await new Promise((r) => setTimeout(r, 25));
      assert.deepEqual(client.cache.get(query), [{ id: 7, title: 'private' }]);

      phase = 'refuse';
      await new Promise((r) => setTimeout(r, 40));
      assert.ok(errors.some((e) => e.status === status), `expected batch status ${status}`);
      assert.equal(client.cache.get(query), undefined, `mounted cache.get() must be evicted on batch ${status}`);
    } finally {
      stop();
    }

    assert.equal(client.cache.get(query), undefined, `unmounted cache.get() must stay evicted on batch ${status}`);

    phase = 'remount';
    const remountRows = [];
    const stopRemount = query.subscribe((rows) => remountRows.push(rows), () => {});
    try {
      await new Promise((r) => setTimeout(r, 15));
      assert.deepEqual(remountRows, [], `remount after batch ${status} must not emit stale rows`);
    } finally {
      stopRemount();
      releaseRemount?.();
    }
  }

  let phase = 'ok';
  const client500 = createClient(SCHEMA, {
    url: 'https://demo.test',
    fetch: async () => {
      if (phase === 'ok') {
        return new Response(
          JSON.stringify({ data: { results: [{ changed: true, token: 't1', data: [{ id: 8, title: 'keep' }] }], revisions: { posts: 1 } } }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        );
      }
      return new Response(JSON.stringify({ code: 'internal_error', detail: 'Server busy', status: 500 }), {
        status: 500,
        headers: { 'content-type': 'application/json' },
      });
    },
    realtime: { transport: false, pollMs: 15, sync: false },
  });
  const q500 = client500.posts.list();
  const errs500 = [];
  const stop500 = q500.subscribe(() => {}, (err) => errs500.push(err));
  try {
    await new Promise((r) => setTimeout(r, 25));
    phase = 'fail';
    await new Promise((r) => setTimeout(r, 40));
    assert.ok(errs500.some((e) => e.status === 500));
  } finally {
    stop500();
  }
  assert.deepEqual(client500.cache.get(q500), [{ id: 8, title: 'keep' }], 'batch 500 must preserve cached snapshot');
});

test('pending /_live result does not advance write confirmation before retry completes', async () => {
  let liveCall = 0;
  let releaseRetry;
  const client = createClient(SCHEMA, {
    url: 'https://demo.test',
    fetch: async (url) => {
      const u = String(url);
      if (u.includes('/abilities/demo/posts-create/run')) {
        return new Response(JSON.stringify({ id: 2, title: 'saved' }), { status: 200, headers: { 'content-type': 'application/json' } });
      }
      liveCall++;
      if (liveCall === 1) {
        return new Response(
          JSON.stringify({ data: { results: [{ changed: true, token: 't1', data: [{ id: 1, title: 'one' }] }], revisions: { posts: 1 } } }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        );
      }
      if (liveCall === 2) {
        return new Response(JSON.stringify({ data: { results: [{ pending: true }] } }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        });
      }
      await new Promise((r) => { releaseRetry = r; });
      return new Response(
        JSON.stringify({ data: { results: [{ changed: true, token: 't2', data: [{ id: 1, title: 'one' }, { id: 2, title: 'saved' }] }], revisions: { posts: 2 } } }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    },
    realtime: { transport: false, pollMs: false },
  });

  const frames = [];
  const q = client.posts.list();
  const stop = q.subscribe((rows) => frames.push(rows));
  try {
    await new Promise((r) => setTimeout(r, 20));
    assert.deepEqual(frames.at(-1), [{ id: 1, title: 'one' }]);

    const opt = q.optimistic((rows) => [...rows, { id: -1, title: 'saving' }]);
    assert.deepEqual(frames.at(-1), [{ id: 1, title: 'one' }, { id: -1, title: 'saving' }]);

    await client.posts.create({ title: 'saved' });
    // Let liveCall #2 return { pending: true } and start liveCall #3 (held open) BEFORE settle().
    for (let i = 0; i < 40 && !releaseRetry; i++) await new Promise((r) => setTimeout(r, 5));
    assert.ok(releaseRetry, 'retry request should be in flight after pending answer');

    opt.settle();
    assert.deepEqual(
      frames.at(-1),
      [{ id: 1, title: 'one' }, { id: -1, title: 'saving' }],
      'settling after { pending: true } must keep optimistic overlay until retry confirms',
    );

    releaseRetry();
    await new Promise((r) => setTimeout(r, 20));
    assert.deepEqual(frames.at(-1), [{ id: 1, title: 'one' }, { id: 2, title: 'saved' }]);
  } finally {
    releaseRetry?.();
    stop();
  }
});

test('SSE eligibility is re-evaluated after sign-out from a held Bearer session', async () => {
  const opened = [];
  class MockEventSource {
    constructor(url) {
      this.url = url;
      this.closed = false;
      this.readyState = 1;
      this.listeners = new Map();
      opened.push(this);
    }
    addEventListener(type, fn) {
      if (!this.listeners.has(type)) this.listeners.set(type, []);
      this.listeners.get(type).push(fn);
    }
    emit(type, ev = {}) {
      for (const fn of this.listeners.get(type) ?? []) fn(ev);
    }
    close() {
      this.closed = true;
      this.readyState = 2;
    }
  }

  let liveCalls = 0;
  let guestCalls = 0;
  const client = createClient(SCHEMA, {
    url: 'https://demo.test',
    auth: { issuer: 'https://auth.demo.test' },
    fetch: async (url) => {
      const u = String(url);
      if (u.includes('/auth/guest')) {
        guestCalls++;
        return new Response(
          JSON.stringify({ data: { accessToken: `tok-${guestCalls}`, refreshToken: `ref-${guestCalls}`, expiresIn: 3600, user: { id: guestCalls } } }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        );
      }
      if (u.includes('auth.demo.test') || u.includes('/revoke') || u.includes('/auth/sign-out')) {
        return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'content-type': 'application/json' } });
      }
      liveCalls++;
      return new Response(
        JSON.stringify({ data: { results: [{ changed: true, token: `t-${liveCalls}`, data: [{ id: liveCalls }] }], revisions: { posts: liveCalls } } }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    },
    realtime: { sse: true, pollMs: false, EventSource: MockEventSource },
  });

  // Start with a held Bearer session before subscribing.
  await client.auth.guest();
  const stop = client.posts.list().subscribe(() => {});
  try {
    await new Promise((r) => setTimeout(r, 20));
    assert.equal(opened.length, 0, 'Bearer-authenticated session must not open SSE');

    await client.auth.signOut();
    await new Promise((r) => setTimeout(r, 20));
    assert.equal(opened.length, 1, 'signing out with active subscriptions must open SSE');
    assert.equal(opened[0].closed, false);

    // Remote SSE invalidation triggers a live refresh even with pollMs: false.
    const beforeInvalidate = liveCalls;
    opened[0].emit('invalidate', { data: JSON.stringify({ revisions: { posts: 99 }, changed: ['posts'] }) });
    await new Promise((r) => setTimeout(r, 20));
    assert.ok(liveCalls > beforeInvalidate, 'SSE opened after sign-out must deliver remote invalidations');

    // Signing back in with a Bearer session tears down SSE again.
    await client.auth.guest();
    assert.equal(opened[0].closed, true, 'signing back in with Bearer token must close SSE');
  } finally {
    stop();
  }
});

test('cache.updateKind rolls back earlier updates in reverse order if a later updater throws', async () => {
  const client = createClient(SCHEMA, {
    url: 'https://demo.test',
    fetch: async (url, init = {}) => {
      const body = JSON.parse(init.body);
      const results = body.queries.map((q) =>
        q.op === 'count'
          ? { changed: true, token: 'tc', data: 1 }
          : { changed: true, token: 'tl', data: [{ id: 1, title: 'original' }] },
      );
      return new Response(JSON.stringify({ data: { results, revisions: { posts: 1 } } }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    },
    realtime: { transport: false, pollMs: false },
  });

  const listFrames = [];
  const countFrames = [];
  const listQ = client.posts.list();
  const countQ = client.posts.count();
  const stopList = listQ.subscribe((rows) => listFrames.push(rows));
  const stopCount = countQ.subscribe((n) => countFrames.push(n));
  try {
    await new Promise((r) => setTimeout(r, 20));
    assert.deepEqual(listFrames.at(-1), [{ id: 1, title: 'original' }]);
    assert.equal(countFrames.at(-1), 1);

    assert.throws(
      () =>
        client.cache.updateKind('posts', (current, desc) => {
          if (desc.op === 'list') return [...current, { id: 2, title: 'optimistic' }];
          throw new Error('count updater failed');
        }),
      /count updater failed/,
    );

    assert.deepEqual(listFrames.at(-1), [{ id: 1, title: 'original' }], 'list must roll back to confirmed rows');
    assert.deepEqual(client.cache.get(listQ), [{ id: 1, title: 'original' }], 'list cache must reflect confirmed rows');
    assert.equal(client.cache.get(countQ), 1, 'count cache must not retain poisoned throwing overlay');
  } finally {
    stopList();
    stopCount();
  }
});
