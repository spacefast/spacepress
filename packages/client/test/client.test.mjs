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

test('targeted <Live> browser module does not clone documentElement or navigate the whole page', () => {
  const path = fileURLToPath(new URL('../../../runtime/SpacePress/Render/client/live-region.js', import.meta.url));
  const src = readFileSync(path, 'utf8');
  assert.equal(src.includes('cloneNode(true)'), false, 'live-region.js must not call document.documentElement.cloneNode(true)');
  assert.equal(src.includes('actions.navigate'), false, 'live-region.js must not call full-document actions.navigate()');
  assert.equal(src.includes('createElement("div")'), false, 'live-region.js should parse fragment HTML inertly via <template>');
  assert.match(src, /export function patchRegion\(/, 'live-region.js should export targeted patchRegion');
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
