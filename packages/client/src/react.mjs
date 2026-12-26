// spacepress/react (and @spacepress/client/react): React hooks for SpacePress sites.
//
// In `spacepress build`, `"use client"` components that import `useLive`, `useMutation`, `useMount`,
// `useEvent`, `sharedState`, `uploadFile`, and `useUpload` here alongside `useState`, `useEffect`, and `useRef`
// from `"react"` compile directly to WordPress Interactivity API stores with zero React shipped.
//
// In tests, Storybook, or external React frontends (Next.js, Vite, Astro islands), this module
// provides real React implementations backed by `spacepress/client` (`@spacepress/client`).

let boundClient = null;
const QUERY_STATE = Symbol.for("sp/queryState");
const CACHE_STATE = Symbol.for("sp/cacheState");
const READ = Symbol.for("sp/read");
const UPLOADS = Symbol.for("sp/uploads");

function readCachedState(target, client) {
  if (!target || typeof target !== "object") return undefined;
  if (typeof target[QUERY_STATE] === "function") return target[QUERY_STATE]();
  const cache = client?.cache;
  if (cache && typeof cache[CACHE_STATE] === "function") return cache[CACHE_STATE](target);
  const cached = cache?.get?.(target);
  if (cached === undefined) return undefined;
  if (cached === null && target.__sp === "query" && target.op === "get") {
    return {
      error: {
        status: 404,
        code: "not_found",
        message: `No ${target.kind ?? ""} row`,
      },
    };
  }
  return { has: true, data: cached };
}

/**
 * Configure the client instance used by `useLive`, `useMutation`, and `uploadFile` when running in
 * a React app, Storybook, or test harness outside SpacePress's Interactivity API compiler.
 */
export function setClient(client) {
  boundClient = client ?? null;
}

/** Returns the configured client instance, if any. */
export function getClient() {
  return boundClient;
}

function resolveQuery(ref, args) {
  if (!ref) return null;
  if (typeof ref === "string") {
    throw new TypeError(
      `useQuery()/useLive() takes a typed query from _generated/api (e.g. useQuery(api.${ref}.list())), not a string.`,
    );
  }
  if (typeof ref === "function") {
    if (args === "skip" || args === false || args === null) return null;
    if (ref.__sp === "queryFn" && ref.op === "get" && args === undefined) return null;
    return resolveQuery((ref[READ] ?? ref)(args));
  }
  if (ref.__sp === "query") {
    const client = boundClient;
    const collection = client?.[ref.kind];
    if (!collection) return null;
    if (ref.op === "get" && typeof collection.get === "function") {
      return collection.get(ref.id, ref.args);
    }
    if (ref.op === "count" && typeof collection.count === "function") {
      return collection.count(ref.args);
    }
    if (ref.op === "paginate" && typeof collection.paginate === "function") {
      return collection.paginate(ref.args);
    }
    if (typeof collection.list === "function") {
      return collection.list(ref.args);
    }
    return null;
  }
  if (ref.__sp === "actionQuery") {
    return boundClient?.actions?.[ref.name]?.[READ]?.(ref.input) ?? null;
  }
  if (ref.__sp === "global") {
    const client = boundClient;
    const g = client?.globals?.[ref.name];
    if (typeof g?.get !== "function") return null;
    // A client of the app's own may wrap `get`: then its own answer is the read.
    return g.get[READ] ? g.get[READ]() : g.get();
  }
  return ref;
}

function makeOptimisticStore(updates) {
  const apply = (query, update) => {
    const resolved = resolveQuery(query);
    if (resolved?.optimistic) {
      updates.push(resolved.optimistic(update));
    } else if (boundClient?.cache?.optimistic) {
      updates.push(boundClient.cache.optimistic(query, update));
    }
  };
  return Object.assign(apply, {
    getQuery(query) {
      const resolved = resolveQuery(query) ?? query;
      return boundClient?.cache?.get?.(resolved);
    },
    setQuery(query, valueOrUpdater) {
      const updater = typeof valueOrUpdater === "function" ? valueOrUpdater : () => valueOrUpdater;
      apply(query, updater);
    },
    update: apply,
    updateKind(kind, update) {
      if (boundClient?.cache?.updateKind) {
        updates.push(boundClient.cache.updateKind(kind, update));
      }
    },
    invalidate(topics) {
      boundClient?.cache?.invalidate?.(topics);
    },
  });
}

function resolveAction(ref) {
  if (ref && ref.__sp === "action") {
    return async (...call) => {
      const client = boundClient;
      if (!client?.actions?.[ref.name]) {
        throw new Error(
          `useMutation(api.${ref.name}) requires a bound SpacePress client (call setClient(createClient()) in external React apps).`,
        );
      }
      return client.actions[ref.name](...call);
    };
  }
  if (typeof ref === "function") return ref;
  throw new TypeError("useMutation() expects an action reference from #sp/api (api.<name>) or a function.");
}

const nothing = { files: [], loaded: 0, total: 0, pending: false };
const none = () => {};
/** What a mutation that takes no files shows. */
const noUploads = {
  getSnapshot: () => nothing,
  subscribe: () => none,
  start: () => Promise.reject(new TypeError("This mutation takes no files")),
  add: none, pause: none, resume: none, retry: none, cancel: none, remove: none, clear: none,
};

/** The list that shows the uploads of an action's files. */
function mutationUploads(target) {
  const action = target?.__sp === "action" ? boundClient?.actions?.[target.name] : target;
  return action?.[UPLOADS]?.() ?? noUploads;
}

/** Resolve the bucket before choosing its list, from `api.<bucket>`, its name or `client.files.<bucket>`. */
function uploadBucket(bucket) {
  const name = typeof bucket === "string" ? bucket : bucket?.bucket;
  const files = typeof bucket?.uploads === "function" ? bucket : boundClient?.files?.[name];
  if (!files?.uploads) {
    throw new Error(
      `useUpload("${name ?? ""}") requires a bound SpacePress client (call setClient(createClient()) in external React apps).`,
    );
  }
  return files;
}

const withUploads = (list, args) => (list !== noUploads && args.length === 1 ? [...args, { uploads: list }] : args);

/** A query's state from a cached snapshot, or `loading` when nothing is cached yet. */
function cachedQueryState(cached, loading) {
  if (!cached) return { data: undefined, error: undefined, loading };
  return "error" in cached
    ? { data: undefined, error: cached.error, loading: false }
    : { data: cached.data, error: undefined, loading: false };
}

/** Run an action with its optimistic updates: settled on success, rolled back newest first on failure. */
async function runOptimistic(optimistic, run, args) {
  const updates = [];
  try {
    optimistic?.(makeOptimisticStore(updates), ...args);
    const result = await run(...args);
    for (const update of updates) update.settle();
    return result;
  } catch (e) {
    for (let i = updates.length - 1; i >= 0; i--) updates[i].rollback();
    throw e;
  }
}

/**
 * Create React `useQuery`, `useLive`, `useMutation`, and `useUpload` hooks bound to the caller's React
 * (React 18+ or Preact via `preact/compat`), with no hard runtime dependency on React.
 */
export function createHooks(React) {
  const useLatestEffect = typeof document === "undefined" ? React.useEffect : React.useLayoutEffect;

  function useQuery(queryOrFn, argsOrOptions, maybeOptions) {
    let resolved;
    let options;
    if (typeof queryOrFn === "function") {
      options = maybeOptions ?? {};
      resolved = options.enabled === false ? null : resolveQuery(queryOrFn, argsOrOptions);
    } else {
      options = argsOrOptions ?? {};
      resolved = options.enabled === false ? null : resolveQuery(queryOrFn);
    }
    const active = resolved && typeof resolved.subscribe === "function" ? resolved : null;
    const key = active?.key ?? null;
    const seed = options.seed;
    const store = React.useMemo(() => {
      const cached = seed === undefined && active !== null ? readCachedState(active, boundClient) : undefined;
      const initial = seed && active !== null
        ? { data: seed.data, error: undefined, loading: false }
        : cachedQueryState(cached, active !== null);
      const held = { state: initial };
      return {
        subscribe(changed) {
          if (active === null) return () => {};
          return active.subscribe(
            (data) => {
              held.state = { data, error: undefined, loading: false };
              changed();
            },
            (error) => {
              const refused = error.status === 401 || error.status === 403 || error.status === 404;
              held.state = { data: refused ? undefined : held.state.data, error, loading: false };
              changed();
            },
            seed,
          );
        },
        snapshot: () => held.state,
        server: () => initial,
      };
    }, [key]);
    return React.useSyncExternalStore(store.subscribe, store.snapshot, store.server);
  }

  /** A different bucket, action or field must never reuse the previous list. */
  function useList(make, target, purpose, transport) {
    const list = React.useMemo(make, [target, purpose, transport]);
    const { getSnapshot, subscribe, add: _, ...steer } = list;
    return { list, uploads: { ...React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot), ...steer } };
  }

  function useUploadHook(bucket, options) {
    const files = uploadBucket(bucket);
    const target = files[UPLOADS];
    return useList(() => files.uploads(options), target?.route ?? files, options?.for, target?.transport).uploads;
  }

  function useMutationHook(target, options = {}) {
    const run = resolveAction(target);
    const action = target?.__sp === "action" ? boundClient?.actions?.[target.name] : target;
    const { list, uploads } = useList(() => mutationUploads(action), action?.[UPLOADS]);
    const [state, setState] = React.useState({ pending: 0, error: undefined });
    const latest = React.useRef({ run, options, list });
    useLatestEffect(() => {
      latest.current = { run, options, list };
    });
    const mutate = React.useCallback(async (...args) => {
      setState((s) => ({ pending: s.pending + 1, error: undefined }));
      try {
        const { run, options, list } = latest.current;
        list.clear();
        const result = await runOptimistic(options.optimistic, (...given) => run(...withUploads(list, given)), args);
        setState((s) => ({ ...s, pending: s.pending - 1 }));
        return result;
      } catch (e) {
        const error = e && typeof e === "object" && "code" in e && "message" in e
          ? e
          : { code: "error", message: e instanceof Error ? e.message : String(e) };
        setState((s) => ({ pending: s.pending - 1, error }));
        throw e;
      }
    }, []);
    const reset = React.useCallback(() => {
      latest.current.list.clear();
      setState((s) => ({ ...s, error: undefined }));
    }, []);
    return { mutate, pending: state.pending > 0, error: state.error, reset, uploads };
  }

  return { useQuery, useLive: useQuery, useMutation: useMutationHook, useUpload: useUploadHook };
}

/**
 * Create a reactive shared state object usable both in SpacePress Interactivity API components
 * (compiled to global store `state`) and in plain React / tests.
 */
export function sharedState(initial) {
  return { ...initial };
}

/**
 * Run `effect` once on mount. Compiles to `data-wp-init` in SpacePress `"use client"` components.
 */
export function useMount(effect) {
  if (typeof globalThis.window === "undefined") return;
  try {
    const cleanup = effect();
    if (typeof cleanup === "function") return cleanup;
  } catch {
    // Let caller surface errors if run inside React lifecycle.
  }
}

/**
 * Subscribe to a `window` or `document` event. Compiles to `data-wp-on-window--<event>` /
 * `data-wp-on-document--<event>` in SpacePress `"use client"` components.
 */
export function useEvent(event, listener, target = "window") {
  if (typeof globalThis.window === "undefined") return;
  const host = target === "document" ? globalThis.document : globalThis.window;
  host?.addEventListener?.(event, listener);
  return () => host?.removeEventListener?.(event, listener);
}

/**
 * Reactive query kept current via `spacepress/client` (`useQuery(api.notes.list, { search })` or
 * `useQuery(api.notes.list({ limit: 20 }))`). Compiles to a server-seeded, reactive Interactivity
 * API subscription in SpacePress `"use client"` components.
 */
export function useQuery(queryOrFn, argsOrOptions, maybeOptions) {
  if (typeof queryOrFn === "string") {
    throw new TypeError(
      `useQuery() takes a typed query from _generated/api (e.g. useQuery(api.${queryOrFn}.list())), not a string.`,
    );
  }
  const options = typeof queryOrFn === "function" ? (maybeOptions ?? {}) : (argsOrOptions ?? {});
  if (options.enabled === false) {
    return { data: undefined, error: undefined, loading: false };
  }
  const resolved = typeof queryOrFn === "function"
    ? resolveQuery(queryOrFn, argsOrOptions)
    : resolveQuery(queryOrFn);
  if (!resolved) {
    return { data: undefined, error: undefined, loading: false };
  }
  return cachedQueryState(readCachedState(resolved, boundClient), true);
}

/**
 * Compatible alias for `useQuery`: `useLive(api.notes.list({ limit: 20 }))` or `useLive(api.notes.list, { search })`.
 */
export function useLive(queryOrFn, argsOrOptions, maybeOptions) {
  if (typeof queryOrFn === "string") {
    throw new TypeError(
      `useLive() takes a typed query from _generated/api (e.g. useLive(api.${queryOrFn}.list())), not a string.`,
    );
  }
  return useQuery(queryOrFn, argsOrOptions, maybeOptions);
}

/**
 * Bind an action reference from `_generated/api` (`useMutation(api.addNote, { optimistic(store, args) { ... } })`).
 * Compiles to reactive Interactivity API state + WP Abilities run call in `"use client"` components;
 * in non-React contexts/tests, dispatches through the bound client (`setClient`) with optimistic updates & rollback.
 */
export function useMutation(action, options = {}) {
  const run = resolveAction(action);
  const list = mutationUploads(action);
  return {
    mutate: (...args) => runOptimistic(options?.optimistic, (...given) => run(...withUploads(list, given)), args),
    pending: false,
    error: undefined,
    reset: list.clear,
    uploads: steerable(list),
  };
}

/**
 * Upload a browser `File` or `Blob` to a registered `files()` private bucket via `spacepress/client`.
 */
export async function uploadFile(bucket, file, options) {
  const name = typeof bucket === "string" ? bucket : bucket?.bucket;
  const client = boundClient;
  if (!name || !client?.files?.[name]?.upload) {
    throw new Error(
      `uploadFile("${name ?? ""}") requires a bound SpacePress client (call setClient(createClient()) in external React apps).`,
    );
  }
  return client.files[name].upload(file, options);
}

/** A list as the hooks return it, read when asked. */
function steerable({ getSnapshot, subscribe: _, add: __, ...steer }) {
  const state = Object.fromEntries(Object.keys(nothing).map((key) => [key, { enumerable: true, get: () => getSnapshot()[key] }]));
  return Object.defineProperties(steer, state);
}

/**
 * Uploads to a `files()` bucket to show and steer: `const photos = useUpload(api.photos)`, then
 * `photos.start(files)`. Compiles to reactive Interactivity API state in `"use client"` components.
 */
export function useUpload(bucket, options) {
  return steerable(uploadBucket(bucket).uploads(options));
}
