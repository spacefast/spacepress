// SpacePress typed client: React hooks for a React frontend that runs outside SpacePress (Next.js, TanStack
// Start, an Astro island, Vite). `spacepress build` copies this file to `sp/_generated/client/`. Do not
// edit the copy.
//
// It imports nothing from "react": you pass your React to `createHooks`, so a project that never
// imports this file needs no React, and the hooks use whichever React the app already bundles.
//
//   import * as React from "react";
//   import { createClient } from "./sp/_generated/client";
//   import { createHooks } from "./sp/_generated/client/react";
//
//   export const first = createClient();
//   export const { useQuery, useMutation } = createHooks(React);
//
// SpacePress's own pages (`sp/app/`) never run React; they keep data live with `<Live>` and `useLive`.

import type { Client, PrivateFile, Query, SpacePressError, uploadList } from "./index.ts";

// Not by name: an app may have a type `ClientCache` of its own, which `index.ts` then exports.
type ClientCache = Client["cache"];
type UploadList<T> = ReturnType<typeof uploadList<T>>;

const QUERY_CACHE = Symbol.for("sp/queryCache");
const QUERY_STATE = Symbol.for("sp/queryState");
const CACHE_STATE = Symbol.for("sp/cacheState");
const READ = Symbol.for("sp/read");
const UPLOADS = Symbol.for("sp/uploads");

type CachedSnapshot = { has: true; data: unknown } | { error: SpacePressError } | undefined;

function queryCache(target: unknown): ClientCache | undefined {
  return target && typeof target === "object" ? (target as Record<symbol, ClientCache | undefined>)[QUERY_CACHE] : undefined;
}

function readCachedState(target: unknown, cache?: ClientCache): CachedSnapshot {
  if (target && typeof target === "object") {
    const fn = (target as Record<symbol, (() => CachedSnapshot) | undefined>)[QUERY_STATE];
    if (typeof fn === "function") return fn();
  }
  if (cache) {
    const fn = (cache as unknown as Record<symbol, ((t: unknown) => CachedSnapshot) | undefined>)[CACHE_STATE];
    if (typeof fn === "function") return fn(target);
    const cached = cache.get(target as Query<unknown>);
    if (cached !== undefined) return { has: true, data: cached };
  }
  return undefined;
}

/** The parts of React the hooks use (React 18 and later, Preact through `preact/compat`). */
export interface ReactLike {
  useSyncExternalStore<S>(subscribe: (onChange: () => void) => () => void, getSnapshot: () => S, getServerSnapshot?: () => S): S;
  useRef<V>(initial: V): { current: V };
  useState<S>(initial: S | (() => S)): [S, (next: S | ((previous: S) => S)) => void];
  // `any` here only so that every function type is accepted as F.
  useCallback<F extends (...args: any[]) => any>(fn: F, deps: readonly unknown[]): F;
  useMemo<V>(factory: () => V, deps: readonly unknown[]): V;
  useLayoutEffect(effect: () => void | (() => void), deps?: readonly unknown[]): void;
  useEffect(effect: () => void | (() => void), deps?: readonly unknown[]): void;
}

export interface QueryState<T> {
  /**
   * The latest result; `undefined` until the first answer. Kept while a later refresh fails on the
   * network; cleared when the server refuses the read (401, 403, 404), as after a sign-out.
   */
  data: T | undefined;
  /** The problem of the last refresh, if it failed: a refused read (401, 403, 404) or the network. */
  error: SpacePressError | undefined;
  /** True until the first answer or error. */
  loading: boolean;
}

export interface UseQueryOptions<T> {
  /** `false` subscribes to nothing and returns `{ data: undefined, loading: false }`. */
  enabled?: boolean;
  /** An answer rendered on the server (`SpacePress\Live\Module::evaluate`): shown at once, and during server rendering. */
  seed?: { token: string; data: T };
}

/** Changes what subscribers of `query` are shown until the write is answered. */
export type Apply = <T>(query: Query<T>, update: (current: T) => T) => void;

/**
 * Optimistic cache store handed to `useMutation(..., { optimistic(store, ...args) { ... } })`.
 * Callable as `store(query, updater)` (backwards compatible) and exposes Convex-style helpers
 * (`getQuery`, `setQuery`, `update`, `updateKind`, `invalidate`).
 */
export interface OptimisticStore {
  <T>(query: Query<T>, update: (current: T) => T): void;
  getQuery<T>(query: Query<T>): T | undefined;
  setQuery<T>(query: Query<T>, valueOrUpdater: T | ((current: T | undefined) => T)): void;
  update<T>(query: Query<T>, update: (current: T) => T): void;
  updateKind(kind: string, update: (current: unknown) => unknown): void;
  invalidate(topics?: string | readonly string[]): void;
}

export interface UseMutationOptions<A extends unknown[]> {
  /**
   * Explicit client for untargeted cache operations (`store.updateKind`, `store.invalidate`) when
   * `createHooks(React)` was not bound to a client.
   */
  client?: Pick<Client, "cache">;
  /**
   * Runs synchronously before the write is sent: mutate cached queries through `store`
   * (`store.setQuery(...)`, `store.update(...)`, or `store(query, updater)`). Updates stay until
   * the server's next answer on success and automatically roll back on failure.
   */
  optimistic?: (store: OptimisticStore, ...args: A) => void;
}

/** What a page shows and steers of its uploads: their state, and `start`, `pause`, `resume`, `retry`, `cancel`, `remove` and `clear`. */
export type Uploads<T> = ReturnType<UploadList<T>["getSnapshot"]> & Omit<UploadList<T>, "getSnapshot" | "subscribe" | "add">;

export interface Mutation<A extends unknown[], R> {
  /** Runs the write. Resolves with its result; rejects with its error after rolling back. */
  mutate(...args: A): Promise<R>;
  /** True while at least one call is waiting for its answer. */
  pending: boolean;
  /** The error of the last call that failed; cleared by the next call or `reset()`. */
  error: Error | undefined;
  /** Clears `error`, and takes the uploads that are over off `uploads`. */
  reset(): void;
  /**
   * For an action with `f.upload()` inputs, given itself (`useMutation(client.actions.submitReport)`): the uploads of
   * the files the last call sent. The next `mutate` with the same `File` continues one that failed.
   */
  uploads: Omit<Uploads<PrivateFile>, "start">;
}

export interface Hooks {
  /**
   * Keeps a read current: `useQuery(first.todos.list({ where: { done: false } }))` or Convex-style
   * `useQuery(first.todos.list, { where: { done } })`. Re-subscribes automatically when its
   * normalized `key` changes, cancelling stale in-flight requests.
   */
  useQuery<T>(query: Query<T> | null | undefined | false, options?: UseQueryOptions<T>): QueryState<T>;
  useQuery<Args, T>(queryFn: (args?: Args) => Query<T>, args?: Args | "skip" | null | false, options?: UseQueryOptions<T>): QueryState<T>;
  /** Compatible alias for `useQuery`. */
  useLive<T>(query: Query<T> | null | undefined | false, options?: UseQueryOptions<T>): QueryState<T>;
  useLive<Args, T>(queryFn: (args?: Args) => Query<T>, args?: Args | "skip" | null | false, options?: UseQueryOptions<T>): QueryState<T>;
  /** Wraps a write: `useMutation((title: string) => first.todos.create({ title }), { optimistic })`. */
  useMutation<A extends unknown[], R>(run: (...args: A) => Promise<R>, options?: UseMutationOptions<A>): Mutation<A, R>;
  /**
   * Uploads to show and steer: `useUpload(client.files.photos)`, or `useUpload(client.files.photos, { for:
   * "submitReport.attachment" })` for files an action takes. `start(files)` begins. They go on when the component leaves.
   */
  useUpload<T, O>(bucket: { uploads(options?: O): UploadList<T> }, options?: O): Uploads<T>;
}

const nothing: ReturnType<UploadList<PrivateFile>["getSnapshot"]> = { files: [], loaded: 0, total: 0, pending: false };
const none = () => {};
/** What a write that takes no files shows. */
const noUploads: UploadList<PrivateFile> = {
  getSnapshot: () => nothing,
  subscribe: () => none,
  start: () => Promise.reject(new TypeError("This mutation takes no files")),
  add: none,
  pause: none,
  resume: none,
  retry: none,
  cancel: none,
  remove: none,
  clear: none,
};

export function createHooks(React: ReactLike, client?: Pick<Client, "cache">): Hooks {
  // No hook reads or writes a ref while rendering (the React Compiler's rule): the store is made
  // from the read of the render that starts it, and a mutation reads its latest callbacks only
  // when it runs. Effects that copy them run before the browser paints; on a server, where layout
  // effects warn and never run, a plain effect stands in.
  const useLatestEffect = typeof document === "undefined" ? React.useEffect : React.useLayoutEffect;

  function useQuery<T>(
    queryOrFn: Query<T> | ((args?: any) => Query<T>) | null | undefined | false,
    argsOrOptions?: any,
    maybeOptions?: UseQueryOptions<T>,
  ): QueryState<T> {
    let query: Query<T> | null | undefined | false;
    let options: UseQueryOptions<T>;
    if (typeof queryOrFn === "function") {
      options = maybeOptions ?? {};
      query = argsOrOptions === "skip" || argsOrOptions === false || argsOrOptions === null ? null : ((queryOrFn as { [READ]?: typeof queryOrFn })[READ] ?? queryOrFn)(argsOrOptions);
    } else {
      query = queryOrFn;
      options = (argsOrOptions ?? {}) as UseQueryOptions<T>;
    }
    const active = query && options.enabled !== false ? query : null;
    const key = active?.key ?? null;
    const seed = options.seed;
    // The read is usually built inline, so a new object arrives with every render. Reads with the
    // same key are the same read, so the store starts one subscription per key, from the read of
    // the render that made it.
    const store = React.useMemo(() => {
      const cache = active !== null ? queryCache(active) ?? client?.cache : client?.cache;
      const cached = seed === undefined && active !== null ? readCachedState(active, cache) : undefined;
      const initial: QueryState<T> = seed && active !== null
        ? { data: seed.data, error: undefined, loading: false }
        : cached && active !== null
          ? "error" in cached
            ? { data: undefined, error: cached.error, loading: false }
            : { data: cached.data as T, error: undefined, loading: false }
          : { data: undefined, error: undefined, loading: active !== null };
      // The snapshot useSyncExternalStore reads: a new object whenever an answer arrives.
      const held = { state: initial };
      return {
        subscribe(changed: () => void): () => void {
          if (active === null) return () => {};
          return active.subscribe(
            (data) => {
              held.state = { data, error: undefined, loading: false };
              changed();
            },
            (error) => {
              // A network failure keeps what was shown. A refusal (401, 403, a 404 on `get`) means
              // this visitor may not read it, for example after signing out: the data goes.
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
      // Keyed on the read's key on purpose: a new object for the same read is the same subscription.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key]);
    return React.useSyncExternalStore(store.subscribe, store.snapshot, store.server);
  }

  /** A different bucket, action or field must never reuse the previous list. */
  function useList<T>(make: () => UploadList<T>, target: unknown, purpose?: string, transport?: unknown): { list: UploadList<T>; uploads: Uploads<T> } {
    const list = React.useMemo(make, [target, purpose, transport]);
    const { getSnapshot, subscribe, add: _, ...steer } = list;
    return { list, uploads: { ...React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot), ...steer } };
  }

  function useUpload<T, O>(bucket: { uploads(options?: O): UploadList<T>; [UPLOADS]?: { route: string; transport?: unknown } }, options?: O): Uploads<T> {
    const target = bucket[UPLOADS];
    return useList(() => bucket.uploads(options), target?.route ?? bucket, (options as { for?: string } | undefined)?.for, target?.transport).uploads;
  }

  function useMutation<A extends unknown[], R>(run: (...args: A) => Promise<R>, options: UseMutationOptions<A> = {}): Mutation<A, R> {
    const make = (run as { [UPLOADS]?: () => UploadList<PrivateFile> })[UPLOADS];
    const { list, uploads } = useList(() => make?.() ?? noUploads, make);
    const [state, setState] = React.useState<{ pending: number; error: Error | undefined }>({ pending: 0, error: undefined });
    const latest = React.useRef({ run, options, list });
    useLatestEffect(() => {
      latest.current = { run, options, list };
    });
    const mutate = React.useCallback(async (...args: A): Promise<R> => {
      const updates: { settle(): void; rollback(): void }[] = [];
      const explicitCache = (): ClientCache | undefined => latest.current.options.client?.cache ?? client?.cache;
      const requireClientCache = (op: string): ClientCache => {
        const c = explicitCache();
        if (!c) {
          throw new TypeError(`store.${op}() requires a client: pass it to createHooks(React, client) or useMutation(run, { client })`);
        }
        return c;
      };
      const apply = <T,>(query: Query<T>, update: (current: T) => T) => {
        updates.push(query.optimistic(update));
      };
      const store = Object.assign(apply, {
        getQuery<T>(query: Query<T>): T | undefined {
          return (queryCache(query) ?? explicitCache())?.get<T>(query);
        },
        setQuery<T>(query: Query<T>, valueOrUpdater: T | ((current: T | undefined) => T)): void {
          const fn = typeof valueOrUpdater === "function" ? (valueOrUpdater as (current: T) => T) : () => valueOrUpdater;
          updates.push(query.optimistic(fn));
        },
        update: apply,
        updateKind(kind: string, update: (current: unknown) => unknown): void {
          updates.push(requireClientCache("updateKind").updateKind(kind, (current) => update(current)));
        },
        invalidate(topics?: string | readonly string[]): void {
          requireClientCache("invalidate").invalidate(topics);
        },
      }) as OptimisticStore;
      setState((s) => ({ pending: s.pending + 1, error: undefined }));
      try {
        const { run, options, list } = latest.current;
        options.optimistic?.(store, ...args);
        list.clear();
        const result = await (run as (...args: unknown[]) => Promise<R>)(...args, ...(list !== noUploads && args.length === 1 ? [{ uploads: list }] : []));
        for (const update of updates) update.settle();
        setState((s) => ({ ...s, pending: s.pending - 1 }));
        return result;
      } catch (e) {
        for (const update of updates.reverse()) update.rollback();
        const error = e instanceof Error ? e : new Error(String(e));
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

  return { useQuery, useLive: useQuery, useMutation, useUpload };
}
