// SpacePress typed client runtime. `build.rs` joins this file, `session.ts` and `uploads.ts` into the
// `index.ts`, and the `client.js` with `client.d.ts`, that `spacepress build` writes beside the app's
// `types.ts` (interfaces) and `schema.ts` (the SCHEMA descriptor) in `sp/_generated/client/`.
//
// No dependencies; `fetch`-based; erasable TypeScript only, so Node (type stripping), Bun, Deno and
// bundlers run it as-is. A kind's list, get, create, update, delete, offset pagination and staged steps, an
// action and a global are the app's WordPress Abilities, run through core's run route
// (`/wp-json/wp-abilities/v1/abilities/<app>/<name>/run`). The app's own REST routes
// (`/wp-json/spacepress/v1/…`) carry the rest: `count()`, keyset pages and subscriptions (`_live`), media,
// revisions, soft-delete restore and purge, `auth.me()`, uploads, file streams, sign-in, the schema,
// and every call on a kind that has no abilities (a taxonomy). On a WordPress page `createClient()` reads the site's REST root, the
// app API's namespace and, for a signed-in visitor, the REST nonce the page prints for it; on a static
// page it asks WordPress for them.

import { SCHEMA } from "./schema.ts";
import { createSession, nonceExpired, pageData } from "./session.ts";
import type { SpacePressSessionData } from "./session.ts";
import type { Actions, Collections, Globals, Locale, Media, PrivateFile, RevisionDiff, RevisionSummary, Status, User } from "./types.ts";
import { sendFile, steeredUpload, turnstile, uploadList, uploadOnce, uploadSent, uploadUsed } from "./uploads.ts";
import type { SpacePressUploadList, SpacePressUploadOptions, SpacePressUploadSend, SpacePressUploadTask, SpacePressUploadTaskOptions } from "./uploads.ts";

export type * from "./types.ts";
export { SCHEMA };
export { uploadList };

// ---------------------------------------------------------------------------
// Types derived from the generated interfaces and the SCHEMA descriptor
// ---------------------------------------------------------------------------

type Descriptor = typeof SCHEMA;
type CollectionDescriptors = Descriptor["collections"];

/** Schema keys of every collection (`client.<key>`). */
export type CollectionKey = keyof Collections & keyof CollectionDescriptors & string;

type Row<K extends CollectionKey> = Collections[K]["row"];
type Rels<K extends CollectionKey> = CollectionDescriptors[K]["relations"];
type IdOf<K extends CollectionKey> = Row<K>[CollectionDescriptors[K]["primaryKey"] & keyof Row<K>];

/** `with` keys that load something (`false`/`undefined` entries load nothing). */
type Requested<W> = { [P in keyof W]-?: W[P] extends false | undefined | null ? never : P }[keyof W];

type NestedWith<V> = V extends { with: infer W } ? W : {};

type RelationValue<R, V> = R extends { kind: "one"; collection: infer T extends CollectionKey; optional: infer O }
  ? RowWith<T, NestedWith<V>>
    | (O extends false ? never : null)
    // A relation's own filter or per-parent window can exclude even a required target.
    | (V extends object
        ? ("where" extends keyof V ? null : never)
          | ("offset" extends keyof V ? V["offset"] extends 0 | undefined ? never : null : never)
          | ("limit" extends keyof V ? 0 extends V["limit"] ? null : never : never)
        : never)
  : R extends { kind: "many"; collection: infer T extends CollectionKey }
    ? RowWith<T, NestedWith<V>>[]
    : never;

type WithValue<K extends CollectionKey, P, V> = P extends keyof Rels<K>
  ? RelationValue<Rels<K>[P], V>
  : P extends CollectionDescriptors[K]["mediaList"][number]
    ? Media[] | (null extends Row<K>[P & keyof Row<K>] ? null : never)
    : P extends CollectionDescriptors[K]["media"][number]
      ? Media | null
      : P extends CollectionDescriptors[K]["files"][number]
        ? PrivateFile | number | (null extends Row<K>[P & keyof Row<K>] ? null : never)
        : P extends keyof CollectionDescriptors[K]["attestations"]
          ? (CollectionDescriptors[K]["attestations"][P] extends infer T extends CollectionKey
              ? { by: Row<T> | null; at: string; revision: number | null; current: boolean }
              : never)
            | (null extends Row<K>[P & keyof Row<K>] ? null : never)
          : never;

/**
 * A row of collection `K` loaded with `with: W`: `one` relations become the related row or null,
 * `many` relations a list, and requested media columns are replaced in place by media rows.
 * Unfiltered required relations retain API 1 types. Guard against null if read rules can hide the row.
 * Requested file columns become the file row when the bucket's read rule admits the viewer, else stay the id.
 */
export type RowWith<K extends CollectionKey, W> = [Requested<W>] extends [never]
  ? Row<K>
  : ([Requested<W> & keyof Row<K>] extends [never] ? Row<K> : Omit<Row<K>, Requested<W> & keyof Row<K>>) & {
      -readonly [P in Exclude<Requested<W>, OptionalKeys<Row<K>>>]: WithValue<K, P, W[P]>;
    } & {
      // A column the viewer may not read (field access) stays optional when populated.
      -readonly [P in Extract<Requested<W>, OptionalKeys<Row<K>>>]?: WithValue<K, P, W[P]>;
    };

type OptionalKeys<T> = { [P in keyof T]-?: {} extends Pick<T, P> ? P : never }[keyof T] & PropertyKey;

/** Rejects `with` keys that are neither relations nor media columns (`with: { autor: true }`). */
type ExactWith<K extends CollectionKey, W> = W & { [P in Exclude<keyof W, keyof Collections[K]["with"]>]: never };

type StatusQuery<K extends CollectionKey> = CollectionDescriptors[K]["drafts"] extends true
  ? { /** Shorthand for `where: { status }` (ANDed with `where`). */ status?: Status }
  : {};

type LocaleQuery<K extends CollectionKey> = CollectionDescriptors[K]["localized"] extends true
  ? { /** Rows in this locale, falling back to the default locale per translation group; `"*"` = every row. Default: the default locale. */ locale?: Locale | "*" }
  : {};

export type ListQuery<K extends CollectionKey, W = Collections[K]["with"]> = {
  where?: Collections[K]["filter"];
  /** `{ createdAt: "desc", title: "asc" }` or the wire form `"-createdAt,title"`. */
  orderBy?: Collections[K]["order"];
  limit?: number;
  offset?: number;
  search?: string;
  with?: W;
  /** Soft-delete filter: `"exclude"` (default), `"include"`, or `"only"`. Non-default modes require `restore` or `delete` access. */
  deleted?: "exclude" | "include" | "only";
} & StatusQuery<K> & LocaleQuery<K>;

/**
 * A read. Await it for one answer, or `subscribe` to keep it current: the callback gets the result
 * now and again whenever it changes, always as this client's visitor reads it.
 */
export interface Query<T> extends Promise<T> {
  /** The same for the same call with the same arguments: what a cache or a hook keys on. */
  readonly key: string;
  /**
   * Calls `onData` with the result, and again each time it changes. `onError` gets the problem of a
   * read the server refuses (a `get` whose row is missing or unreadable is a 404) and network
   * failures; the subscription continues. `seed` is an answer rendered on the server
   * (`SpacePress\Live\Module::evaluate`): its data is delivered at once and its token sent with the
   * first request. Returns a function that ends the subscription.
   */
  subscribe(onData: (data: T) => void, onError?: (error: SpacePressError) => void, seed?: { token: string; data: T }): () => void;
  /**
   * Shows subscribers `update(current)` at once, before the server has answered a write. Call
   * `settle()` when the write succeeded (the change stays until the server's next answer replaces
   * it) or `rollback()` when it failed (subscribers get the server's data back).
   */
  optimistic(update: (current: T) => T): { settle(): void; rollback(): void };
}

type PageOptions = { cursor?: string | null } & (
  | { keyset?: never }
  | { keyset: "asc" | "desc"; orderBy?: never; offset?: never; deleted?: never }
);

export interface CollectionClient<K extends CollectionKey> {
  list<const W extends Collections[K]["with"] = Extract<{}, Collections[K]["with"]>>(q?: ListQuery<K, ExactWith<K, W>>): Query<RowWith<K, W>[]>;
  /**
   * One page and the `cursor` of the next (null on the last page): pass it back as `cursor`. A page
   * with `offset` can be awaited but not subscribed to (`subscribe` throws): subscribe by `cursor`.
   * Use `keyset: "asc"` or `"desc"` to continue after the last ID even when earlier rows change.
   */
  paginate<const W extends Collections[K]["with"] = Extract<{}, Collections[K]["with"]>>(
    q?: ListQuery<K, ExactWith<K, W>> & PageOptions,
  ): Query<{ rows: RowWith<K, W>[]; cursor: string | null }>;
  /** With `locale`, the row of `id`'s translation group in that locale (or its fallback). */
  get<const W extends Collections[K]["with"] = Extract<{}, Collections[K]["with"]>>(id: IdOf<K>, q?: { with?: ExactWith<K, W> } & LocaleQuery<K>): Query<RowWith<K, W>>;
  /** How many rows `list` with this filter would return without a limit. */
  count(q?: { where?: Collections[K]["filter"] } & StatusQuery<K> & LocaleQuery<K>): Query<number>;
  create(data: Collections[K]["insert"]): Promise<Row<K>>;
  /**
   * On a collection, add `_rev` (from a read) to the patch to refuse the update when the row changed
   * since: a 409 `stale_revision`. While someone else has the row open in the editor the update is a
   * 409 `locked`; `takeover: true` takes over their edit lock.
   */
  update(id: IdOf<K>, patch: Collections[K]["patch"] & WriteConditions, conditions?: RevisionConditions): Promise<Row<K>>;
  delete(id: IdOf<K>, options?: RevisionConditions): Promise<Row<K>>;
  /** Restores a soft-deleted row (and any cascade-deleted children sharing its deletion group). */
  restore(id: IdOf<K>): Promise<Row<K>>;
  /** Permanently removes the row from storage (default access `"system"`). */
  purge(id: IdOf<K>): Promise<Row<K>>;
  /** `list(q).subscribe(onRows, onError)`. Returns a function that stops watching. */
  watch<const W extends Collections[K]["with"] = Extract<{}, Collections[K]["with"]>>(
    q: ListQuery<K, ExactWith<K, W>> | undefined,
    onRows: (rows: RowWith<K, W>[]) => void,
    onError?: (error: SpacePressError) => void,
  ): () => void;
  revisions: {
    /** Newest first. Needs `update` access on the row. */
    list(id: IdOf<K>): Promise<RevisionSummary[]>;
    get(id: IdOf<K>, revisionId: number): Promise<Row<K>>;
    /** Diffs two revisions (by version or revision id) as this viewer may read them. */
    diff(id: IdOf<K>, fromVersion: number, toVersion: number): Promise<RevisionDiff<Row<K>>>;
    /** Runs the update pipeline with the revision as the patch; returns the updated row. */
    restore(id: IdOf<K>, revisionId: number, conditions?: RevisionConditions): Promise<Row<K>>;
    /** Restore one file from the revision, preserving the rest of the current row. Requires its live token. */
    restoreFile(id: IdOf<K>, revisionId: number, field: CollectionDescriptors[K]["files"][number], conditions: RevisionConditions & ({ ifMatch: string } | { _rev: string })): Promise<Row<K>>;
  };
  /**
   * Save `patch` as the item's staged version: the live row stays as it is until `promote`. One
   * staged version per item, shared by everyone who may update it. Changing a scheduled version
   * cancels its promotion and expires its preview links. Post kinds only.
   * Every staged call needs `update` access on the row, and answers 404 without it.
   */
  stage(id: IdOf<K>, patch: Collections[K]["patch"] & WriteConditions): Promise<StagedVersion<K>>;
  /** The staged version: the row as it would be once promoted. 404 when nothing is staged. */
  staged: {
    (id: IdOf<K>): Promise<StagedVersion<K>>;
    get(id: IdOf<K>): Promise<StagedVersion<K>>;
    save(id: IdOf<K>, patch: Collections[K]["patch"] & WriteConditions): Promise<StagedVersion<K>>;
    diff(id: IdOf<K>): Promise<StagedComparison<K>>;
    promote(id: IdOf<K>, options?: WriteConditions): Promise<Row<K>>;
    discard(id: IdOf<K>, options?: WriteConditions): Promise<{ revision: number }>;
    /** `previewLink`, whose `url` is the API's address when the kind has no public page. */
    preview(id: IdOf<K>, options?: { ttl?: number }): Promise<StagedPreview & { url: string }>;
  };
  /** The staged fields whose value differs from the live row, with both values. */
  compare(id: IdOf<K>): Promise<StagedComparison<K>>;
  /**
   * Make the staged version live, as an update of the row by the caller. With `at` (a future ISO
   * time) the promote is scheduled instead, and `at: null` cancels a scheduled one; both return
   * the staged version.
   */
  promote(id: IdOf<K>, options?: WriteConditions): Promise<Row<K>>;
  promote(id: IdOf<K>, options: { at: string | null } & WriteConditions): Promise<StagedVersion<K>>;
  /** End the staged version. It stays in the row's revisions, as `revision`. */
  discard(id: IdOf<K>, options?: WriteConditions): Promise<{ revision: number }>;
  /** A signed link to the staged version that works without signing in for `ttl` seconds (an hour by default). */
  previewLink(id: IdOf<K>, options?: { ttl?: number }): Promise<StagedPreview>;
}

/** A staged version: the row once promoted, the fields that are staged, who staged last. */
/**
 * A write's conditions on a collection's row: `_rev`, the token a read returned (the row's own, or a
 * staged version's for stage, promote and discard), refuses the write if the row changed since;
 * `takeover` takes over another user's edit lock.
 */
export interface WriteConditions {
  _rev?: string;
  takeover?: boolean;
}

/** Conditions for an update, delete or revision restore: `ifMatch` is another name for `_rev`, the token of the read. */
export interface RevisionConditions extends WriteConditions {
  ifMatch?: string;
}

export interface StagedVersion<K extends CollectionKey> {
  /** The revision holding it. */
  id: number;
  row: Row<K>;
  fields: (keyof Row<K> & string)[];
  by: { id: number; name: string } | null;
  at: string;
  /** When a scheduled promote runs, or null. */
  promoteAt: string | null;
  /** The staged version's token, for the next stage, promote or discard. */
  _rev: string;
  /** Why the last scheduled promote did not run. */
  error?: { code: string; detail: string; at: string };
}

export interface StagedComparison<K extends CollectionKey> extends Omit<StagedVersion<K>, "row" | "fields"> {
  changes: { [F in keyof Row<K> & string]: { field: F; live: Row<K>[F]; staged: Row<K>[F] } }[keyof Row<K> & string][];
}

export interface StagedPreview {
  token: string;
  expiresAt: string;
  /** Reads the staged version without signing in. */
  api: string;
  /** The item's own page showing the staged version, when the kind has a public URL. */
  url: string | null;
}

export interface MediaQuery {
  where?: Record<string, unknown>;
  orderBy?: Record<string, "asc" | "desc"> | string;
  limit?: number;
  offset?: number;
  search?: string;
  /** `image/png`, or every type of a family: `image/*`. */
  mime?: string;
}

export interface MediaClient {
  list(q?: MediaQuery): Promise<Media[]>;
  get(id: number): Promise<Media>;
  /** Continues after a dropped connection and stores the file once. `opts` can report progress, stop it and name it for later. */
  upload(file: Blob, opts?: { alt?: string; title?: string } & SpacePressUploadOptions): Promise<Media>;
  /** The same upload as a task: progress to subscribe to, `pause`, `resume`, `retry` and `cancel`. */
  uploadTask(file: Blob, opts?: { alt?: string; title?: string } & SpacePressUploadTaskOptions): SpacePressUploadTask<Media>;
  /** Editors only. A new `focal` point (0..1 from the top-left) regenerates every `cover` size. */
  update(id: number, patch: { alt?: string | null; focal?: { x: number; y: number } | null }): Promise<Media>;
  delete(id: number): Promise<Media>;
}

type ActionAbilities = Descriptor["abilities"]["actions"];
/** The `f.upload()` inputs of the app's actions that take a file of bucket `B`, as `action.field`. */
type FileFieldOf<B> = {
  [A in keyof ActionAbilities & string]: ActionAbilities[A] extends { readonly files: infer F }
    ? { [P in keyof F & string]: F[P] extends B ? `${A}.${P}` : never }[keyof F & string]
    : never;
}[keyof ActionAbilities & string];

export interface FileBucketClient<B extends string = string> {
  /**
   * The bucket's `accept`, `maxBytes` and `create` rule apply. Continues after a dropped connection and
   * stores the file once. `opts` can report progress, stop it and name it for later. `for` names the `f.upload()`
   * input of an action the file is for: the stored file then has the `ref` that input takes, from the same visitor.
   */
  upload(file: Blob, opts?: SpacePressUploadOptions & { for?: FileFieldOf<B> }): Promise<PrivateFile>;
  /**
   * The same upload as a task: progress to subscribe to, `pause`, `resume`, `retry` and `cancel`. Three run at a
   * time; the others wait for their turn.
   */
  uploadTask(file: Blob, opts?: SpacePressUploadTaskOptions & { for?: FileFieldOf<B> }): SpacePressUploadTask<PrivateFile>;
  /** A list to start uploads in, and to show and steer them together. */
  uploads(opts?: { for?: FileFieldOf<B> }): SpacePressUploadList<PrivateFile>;
  /** The row with a fresh `url`: a signed download link valid for 5 minutes. */
  get(id: number): Promise<PrivateFile>;
  delete(id: number): Promise<PrivateFile>;
}

export type FilesClient = { readonly [B in Descriptor["buckets"][number]]: FileBucketClient<B> };

export interface ActionCallOptions {
  /** Shows the uploads of the files in the input: an `uploadList()`. */
  uploads?: { add(task: SpacePressUploadTask<PrivateFile>): void };
}

/**
 * An `f.upload()` input takes a `File` or `Blob`: the client uploads it to the field's bucket first and sends the
 * action a reference to the stored file. Calling again with the same `File` after a failure continues its upload,
 * or uses the file that is stored already. It also takes a file uploaded with `for`, or its `ref`.
 */
export type ActionsClient = {
  [A in keyof Actions]: {} extends Actions[A]["input"]
    ? (input?: Actions[A]["input"], ...options: CallOptionsOf<A>) => Promise<Actions[A]["output"]>
    : (input: Actions[A]["input"], ...options: CallOptionsOf<A>) => Promise<Actions[A]["output"]>;
};
/** Only an action with `f.upload()` inputs takes a second argument, so any other still fits a callback such as `map`'s. */
type CallOptionsOf<A> = A extends keyof ActionAbilities ? (ActionAbilities[A] extends { readonly files: unknown } ? [options?: ActionCallOptions] : []) : [];

export type GlobalsClient = {
  [G in keyof Globals]: {
    get(): Query<Globals[G]["row"]>;
    update(patch: Globals[G]["patch"]): Promise<Globals[G]["row"]>;
  };
};

/** The tokens a signed-in client holds (`auth.session()`). */
export interface Session {
  accessToken: string;
  refreshToken: string;
  /** Epoch milliseconds. */
  expiresAt: number;
}

/** Who is signed in, as `auth.onChange` reports it. */
export interface SignedIn {
  /** Null when the user could not be read, although the session was issued. */
  user: User | null;
  authenticated: true;
  guest: boolean;
  /** When the access token expires (ISO 8601); the client refreshes it. */
  expiresAt: string;
}

export interface AuthClient {
  /**
   * Redirects to `<issuer>/authorize` (PKCE S256); the promise never settles. `provider` goes straight
   * to one of the issuer's sign-in providers; one the site doesn't offer shows the issuer's own screen.
   * `redirectUri` replaces the client's for this sign-in and must be registered like it.
   */
  signIn(opts?: { provider?: string; redirectUri?: string; returnTo?: string }): Promise<never>;
  /** On the redirect URI: exchanges `?code` at `<issuer>/token`, keeps the tokens, returns the user. `url`: the address with the answer, when it isn't the page's. */
  handleCallback(url?: string): Promise<User>;
  /** Starts a guest session (`role: "guest"`) and keeps its tokens. */
  guest(): Promise<User>;
  /** Sends the current guest to the issuer's screens to upgrade in place; never settles. */
  upgrade(): Promise<never>;
  /** The signed-in user (with `member`, the auth collection row, when the app has one), or null. */
  me(): Promise<User | null>;
  /** Revokes the session and forgets the tokens; also signs out at the issuer when `returnTo` is given. */
  signOut(opts?: { returnTo?: string }): Promise<void>;
  /** The held tokens, for server-side callers that forward them; null when signed out. */
  session(): Session | null;
  /** Calls `listener` after each sign-in, and with null after a sign-out. Returns a function that stops it. */
  onChange(listener: (session: SignedIn | null) => void): () => void;
}

/** Reference to a query accepted by `client.cache` (a `Query`, an `api.<kind>.list(...)` ref, or a cache key). */
export type CacheTarget<T = unknown> =
  | Query<T>
  | { readonly __sp: "query"; readonly kind: string; readonly op: "list" | "get" | "count" | "paginate"; readonly id?: string | number; readonly args?: Record<string, unknown> }
  | string;

/** Normalized per-page query cache exposed at `client.cache`. */
export interface ClientCache {
  get<T = unknown>(target: CacheTarget<T>): T | undefined;
  set<T = unknown>(target: CacheTarget<T>, valueOrUpdater: T | ((current: T | undefined) => T)): { settle(): void; rollback(): void };
  optimistic<T = unknown>(target: CacheTarget<T>, update: (current: T) => T): { settle(): void; rollback(): void };
  updateKind(kind: string, update: (current: unknown, descriptor: { kind?: string; op: string; id?: string | number; args?: Record<string, unknown> }) => unknown): { settle(): void; rollback(): void };
  invalidate(topics?: string | readonly string[]): void;
  revisions(): Record<string, number>;
  applyRevisions(revs: Record<string, number>): string[];
  sync(topics?: Record<string, number>): Promise<{ status: number; revisions: Record<string, number>; changed: string[] }>;
}

export type Client = { readonly [K in CollectionKey]: CollectionClient<K> } & {
  readonly media: MediaClient;
  readonly files: FilesClient;
  readonly actions: ActionsClient;
  /** @deprecated Scheduled for removal alongside `global()`. */
  readonly globals: GlobalsClient;
  readonly auth: AuthClient;
  readonly cache: ClientCache;
  /** `GET /wp-json/spacepress/v1`: the app's description (kinds, fields, actions), as `spacepress pull` reads it. */
  schema(): Promise<unknown>;
};

/** One committed transaction's changes, as the runtime's `sp_realtime_changes` hook sends them. */
export interface ChangeNotice {
  id: string;
  at: string;
  /** `ids: null` means "some rows changed": too many to list, or ids withheld from a shared room. */
  changes: { collection: string; ops: ("create" | "update" | "delete")[]; ids: (string | number)[] | null }[];
}

/**
 * Delivers change notices from the host (Cast, a WebSocket relay, Pusher, ...). SpacePress ships none.
 * `connect` starts delivery and returns a stop function; call `status("live")` once notices flow
 * and `status("down")` when they stop, so the client polls meanwhile.
 */
export interface RealtimeTransport {
  connect(deliver: (notice: ChangeNotice) => void, status: (state: "live" | "down") => void): () => void;
}

export interface RealtimeOptions {
  /** The transport. Default: the one a host registered with `registerRealtimeTransport`; `false` = polling only. */
  transport?: RealtimeTransport | false;
  /**
   * How often subscriptions ask the server while no transport is live. Default: adaptive, between
   * the bounds the server gives (2 s after a change, growing by half up to 30 s while nothing
   * changes, each wait jittered by 20%). `{ min, max }` sets the bounds, a number a fixed interval,
   * and `false` turns polling off. A hidden tab doesn't poll; it asks once when it is shown again.
   */
  pollMs?: number | false | { min?: number; max?: number };
  /**
   * A slow safety refresh while the transport is live, covering a notice the transport lost.
   * Default 60000 with up to ±20% jitter per refresh; `false` turns it off.
   */
  livePollMs?: number | false;
  /** Enable lightweight `GET /_sync?topics=...` 304 revision checks on poll ticks (default: true). */
  sync?: boolean;
  /** Enable Spacefast Server-Sent Events (`GET /_events?topics=...`) push invalidation (default: auto from page capability). */
  sse?: boolean;
  /** Optional custom `EventSource` constructor (for tests or non-browser runtimes). */
  EventSource?: new (url: string, init?: { withCredentials?: boolean }) => EventSourceLike;
}

export interface EventSourceLike {
  readonly readyState: number;
  addEventListener(type: string, listener: (event: { data?: string; lastEventId?: string }) => void): void;
  removeEventListener?(type: string, listener: (event: { data?: string; lastEventId?: string }) => void): void;
  close(): void;
}

/**
 * The page-wide registry, on `globalThis` so a host script and an app bundle that each carry their
 * own copy of this client still meet.
 */
interface Registry {
  transport?: RealtimeTransport;
  waiters: Set<() => void>;
}
function registry(): Registry {
  const g = globalThis as { __spRealtime?: Registry };
  return (g.__spRealtime ??= { waiters: new Set() });
}

/** For host scripts: every client on this page, created before or after, uses this transport by default. */
export function registerRealtimeTransport(transport: RealtimeTransport): void {
  const r = registry();
  r.transport = transport;
  for (const wake of [...r.waiters]) wake();
}

export interface ClientOptions {
  /**
   * The site's REST root: "https://x.test/wp-json" (or "https://x.test/?rest_route=" without pretty
   * permalinks; WordPress names it in the `Link: <…>; rel="https://api.w.org/"` header of every page).
   * The app's API URL ("https://x.test/wp-json/spacepress/v1") is accepted too, and a site URL without
   * either is taken as its `/wp-json`. Default: the root a SpacePress page names for the client, else
   * `/wp-json` on the page's origin.
   */
  url?: string;
  /**
   * The app API's route below the REST root, when the site serves it somewhere other than
   * `/spacepress/v1` (`sp_api_namespace`). With it, `url` is taken as the REST root as given, so a
   * site with another REST prefix (`https://x.test/api`) works too. A SpacePress page names both.
   */
  api?: string;
  /**
   * Use what a WordPress page prints for the client (`wp-script-module-data-@spacepress/client`): its
   * REST root and the app API's namespace (unless `url` is given), and a signed-in visitor's REST
   * nonce (unless `fetch`, `headers`, `nonce` or `auth` brings another credential; `true` uses it
   * anyway). A static page prints nothing: the client's first request asks WordPress for the same,
   * at `/wp-admin/admin-ajax.php` on the page's origin. Default: on; `false` does neither.
   */
  wordpress?: boolean;
  /** WordPress cookie auth: the REST nonce; sent as `X-WP-Nonce` with `credentials: "same-origin"`. */
  nonce?: string;
  fetch?: typeof fetch;
  /** Extra headers on every request (e.g. `Authorization: Basic ...` for application passwords). They win over the above. */
  headers?: Record<string, string>;
  /** Frontend sign-in (design §6.2). */
  auth?: AuthOptions;
  /** Live updates for `subscribe` and `watch`. */
  realtime?: RealtimeOptions;
}

export interface AuthOptions {
  /** The spacepress-identity OIDC issuer (`https://x.test/identity`). Default: `issuer` from `GET /auth/config`. */
  issuer?: string;
  /** The registered application's client id. */
  clientId?: string;
  /** Where the issuer sends the browser back (the page that calls `handleCallback()`). */
  redirectUri?: string;
  /** Where tokens live: in memory (default) or `sessionStorage` under `spacepress.auth:<base url>`. */
  storage?: "memory" | "session";
  /** A write rejected as unauthenticated while signed out starts a guest session and is retried once. */
  guests?: boolean;
  /** Another name for `guests`. */
  autoGuest?: boolean;
  /** What to ask the issuer for: `profile` and `email`, beside `openid`. Default: both. */
  scopes?: string[];
}

// ---------------------------------------------------------------------------
// Errors
// ---------------------------------------------------------------------------

/** RFC 9457 problem document, as the runtime sends it. */
export interface Problem {
  type: string;
  title: string;
  status: number;
  code: string;
  detail: string;
  pointer?: string;
}

/** Thrown for every non-2xx response; the fields are the problem document. Network failures: status 0, code "network". */
export class SpacePressError extends Error {
  readonly status: number;
  readonly code: string;
  readonly detail: string;
  readonly title: string;
  readonly type: string;
  readonly pointer?: string;

  constructor(problem: Problem) {
    super(problem.detail);
    this.name = "SpacePressError";
    this.status = problem.status;
    this.code = problem.code;
    this.detail = problem.detail;
    this.title = problem.title;
    this.type = problem.type;
    this.pointer = problem.pointer;
  }
}

function networkError(detail: string): SpacePressError {
  return new SpacePressError({ type: "about:blank", title: "Network error", status: 0, code: "network", detail });
}

/** A request that never got an answer, as `label: why`. */
const failure = (label: string, e: unknown) => networkError(`${label}: ${e instanceof Error ? e.message : String(e)}`);

/** Anything thrown, as a SpacePressError. */
const asError = (e: unknown) => (e instanceof SpacePressError ? e : networkError(String(e)));

// ---------------------------------------------------------------------------
// Wire encoding
// ---------------------------------------------------------------------------

type Json = Record<string, unknown>;

const isObject = (v: unknown): v is Json => typeof v === "object" && v !== null && !Array.isArray(v);

/** JSON text as a plain object, or null when it is missing, malformed or not an object. */
function parseObject(text: string | null | undefined): Json | null {
  if (!text) return null;
  try {
    const v: unknown = JSON.parse(text);
    return isObject(v) ? v : null;
  } catch {
    return null;
  }
}

/** `{ a: "asc", b: "desc" }` → `"a,-b"`. */
function orderParam(order: unknown): string {
  if (typeof order === "string") return order;
  if (!isObject(order)) return "";
  return Object.entries(order)
    .filter(([, dir]) => dir === "asc" || dir === "desc")
    .map(([col, dir]) => (dir === "desc" ? `-${col}` : col))
    .join(",");
}

/** `"a,-b"` → `{ a: "asc", b: "desc" }` (nested `with` options travel as JSON objects). */
function orderObject(order: unknown): unknown {
  if (typeof order !== "string") return order;
  const out: Record<string, "asc" | "desc"> = {};
  for (const part of order.split(",").map((s) => s.trim()).filter(Boolean)) {
    out[part.replace(/^[-+]/, "")] = part.startsWith("-") ? "desc" : "asc";
  }
  return out;
}

function withJson(w: Json): Json {
  const out: Json = {};
  for (const [name, v] of Object.entries(w)) {
    if (v === true) out[name] = true;
    else if (isObject(v)) {
      out[name] = {
        ...v,
        ...(v.orderBy !== undefined ? { orderBy: orderObject(v.orderBy) } : {}),
        ...(isObject(v.with) ? { with: withJson(v.with) } : {}),
      };
    }
  }
  return out;
}

/** Comma list when every entry is `true`; JSON when any entry carries options. */
function withParam(w: unknown): string {
  if (!isObject(w)) return "";
  const json = withJson(w);
  const names = Object.keys(json);
  if (names.length === 0) return "";
  return names.some((n) => json[n] !== true) ? JSON.stringify(json) : names.join(",");
}

function listParams(q: Json | undefined): URLSearchParams {
  const p = new URLSearchParams();
  if (!q) return p;
  if (q.where !== undefined) p.set("where", JSON.stringify(q.where));
  if (typeof q.status === "string") p.set("status", q.status);
  if (typeof q.locale === "string") p.set("locale", q.locale);
  if (typeof q.deleted === "string") p.set("deleted", q.deleted);
  if (q.orderBy !== undefined) {
    const order = orderParam(q.orderBy);
    if (order) p.set("orderBy", order);
  }
  if (typeof q.limit === "number") p.set("limit", String(q.limit));
  if (typeof q.offset === "number") p.set("offset", String(q.offset));
  if (typeof q.search === "string" && q.search !== "") p.set("search", q.search);
  const w = withParam(q.with);
  if (w) p.set("with", w);
  return p;
}

/** One subscribed read, as `POST /_live` takes it: the kind query API's call on a kind. */
type ReadCall =
  | { kind: string; op: "list" | "paginate" | "get" | "count"; args?: Json; id?: string | number }
  /** One `<Live>` region of a page (SpacePress's own pages only): `{ html, kinds }`. */
  | { kind?: undefined; op: "page"; args: { url: string; region: string }; id?: undefined }
  /** A readonly action or a global, by name. `_live` has no such read: the client runs its ability. */
  | { kind?: undefined; op: "action" | "global"; id: string; args: Json };

/** The client's query as that call's arguments: `status` folded into `where`, `orderBy` as an object. */
function liveArgs(q: Json | undefined): Json {
  const args: Json = {};
  if (!q) return args;
  const where = typeof q.status !== "string" ? q.where : q.where === undefined ? { status: q.status } : { AND: [q.where, { status: q.status }] };
  if (where !== undefined) args.where = where;
  const order = orderObject(q.orderBy);
  if (isObject(order) && Object.keys(order).length > 0) args.orderBy = order;
  if (typeof q.limit === "number") args.limit = q.limit;
  if (typeof q.offset === "number") args.offset = q.offset;
  if (q.keyset !== undefined) args.keyset = q.keyset;
  if (typeof q.cursor === "string") args.cursor = q.cursor;
  if (typeof q.search === "string" && q.search !== "") args.search = q.search;
  if (typeof q.locale === "string") args.locale = q.locale;
  if (typeof q.deleted === "string") args.deleted = q.deleted;
  if (isObject(q.with)) {
    const w = withJson(q.with);
    if (Object.keys(w).length > 0) args.with = w;
  }
  return args;
}

/** Deterministic JSON serialization so equivalent argument objects normalize to one cache key while preserving `orderBy` sort precedence. */
function stableStringify(value: unknown, preserveOrder = false, inWhere = false): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map((item) => (item === undefined ? "null" : stableStringify(item, preserveOrder, inWhere))).join(",")}]`;
  const entries = Object.entries(value as Record<string, unknown>).filter(([, v]) => v !== undefined);
  if (!preserveOrder) entries.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${stableStringify(v, preserveOrder || (!inWhere && k === "orderBy"), inWhere || k === "where")}`).join(",")}}`;
}

/** Parse a wire `X-SpacePress-Revisions` header (`buckets:4,tasks:15`) into a map. */
function parseRevisionsHeader(header: string | null | undefined): Record<string, number> | null {
  if (!header) return null;
  const out: Record<string, number> = {};
  let count = 0;
  for (const part of header.split(",")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const colon = trimmed.lastIndexOf(":");
    if (colon <= 0) continue;
    const topic = trimmed.slice(0, colon).trim();
    const rev = Number(trimmed.slice(colon + 1).trim());
    if (topic && Number.isInteger(rev) && rev >= 0) {
      out[topic] = rev;
      count++;
    }
  }
  return count > 0 ? out : null;
}

const seg = (v: string | number) => encodeURIComponent(String(v));

/** A GET or DELETE ability's input, as core's run route reads it: `?input=<JSON>` (Abilities\Register::jsonInput). */
function inputQuery(input: Json): URLSearchParams | undefined {
  return Object.keys(input).length === 0 ? undefined : new URLSearchParams({ input: JSON.stringify(input) });
}

/** The opaque cursor of the page that starts at `offset`: the same `{ offset }` the server's paginate issues. */
function encodeCursor(offset: number): string {
  return base64url(new TextEncoder().encode(JSON.stringify({ offset })));
}

function decodeCursor(cursor: string): number {
  try {
    // Only the token the server issues: `{"offset":<digits>}`. `1e2` or `1.0` decode to integers in
    // JavaScript, but the server refuses them, so the client does too.
    const text = atob(cursor.replace(/-/g, "+").replace(/_/g, "/"));
    const m = /^\{"offset":([1-9][0-9]{0,14})\}$/.exec(text);
    if (m) return Number(m[1]);
  } catch {
    // refused below
  }
  throw invalidQuery("cursor is not one paginate() returned", "/cursor");
}

/** Reject malformed options before normalization could silently start over at the first page. */
function keysetError(q: Json): SpacePressError | undefined {
  if (q.keyset !== "asc" && q.keyset !== "desc") return invalidQuery("keyset must be asc or desc", "/keyset");
  for (const option of ["orderBy", "offset", "deleted"]) {
    if (q[option] !== undefined) return invalidQuery(`${option} cannot be combined with keyset`, `/${option}`);
  }
  if (q.cursor != null && typeof q.cursor !== "string") return invalidQuery("cursor must be a string", "/cursor");
  if (q.limit !== undefined && !(Number.isInteger(q.limit) && (q.limit as number) >= 1)) return invalidQuery("limit must be a positive integer", "/limit");
}

/** A write refused before anything is sent. */
function invalidInput(detail: string, pointer: string): SpacePressError {
  return new SpacePressError({ type: "about:blank", title: "Invalid input", status: 422, code: "invalid_input", detail, pointer });
}

/**
 * A write's conditions as input, `_rev` and `takeover`, from its options and an update's patch, which
 * may name both. A condition that would not hold is refused here, never dropped: the write
 * would overwrite what the caller meant to protect.
 */
function writeConditions(options: unknown, patch: unknown, hasRev: boolean): { _rev?: string; takeover?: true } {
  const given = isObject(options) ? options : {};
  const inPatch = isObject(patch) ? patch : {};
  if (given.ifUnmodifiedSince !== undefined) {
    throw invalidInput("ifUnmodifiedSince can't be checked: SpacePress compares revisions, not dates. Send the row's _rev as ifMatch", "/ifUnmodifiedSince");
  }
  const revs = new Set([inPatch._rev, given._rev, given.ifMatch].filter((rev) => rev !== undefined));
  if (revs.size > 1) throw invalidInput("The write names two different revisions", "/ifMatch");
  const [rev] = revs;
  if (rev !== undefined && (typeof rev !== "string" || rev === "")) throw invalidInput("Send the _rev a read returned", "/ifMatch");
  if (rev !== undefined && !hasRev) throw invalidInput("Rows of this kind have no _rev, so the write can't be conditional", "/ifMatch");
  return { ...(rev !== undefined ? { _rev: rev } : {}), ...(inPatch.takeover || given.takeover ? { takeover: true } : {}) };
}

/** A page argument refused before anything is sent, as the app API refuses it. */
function invalidQuery(detail: string, pointer: string): SpacePressError {
  return new SpacePressError({ type: "about:blank", title: "Invalid query", status: 400, code: "invalid_query", detail, pointer });
}

/** The app's API namespace under the REST root when `url` names none (a host may serve it elsewhere: `sp_api_namespace`). */
const DEFAULT_API = "/spacepress/v1";
/** Server cap on topics per `GET /_sync` or `GET /_events` request (`SyncTransport::MAX_TOPICS`). */
const MAX_SYNC_TOPICS = 32;
/** Server counter trust window (`Module::TRUST_SECONDS`, 300 s): force a full `/_live` read once elapsed. */
const SYNC_TRUST_MS = 300_000;

/**
 * `url` as the REST root and the app's API route below it (SpacePress's own routes: uploads, files,
 * `_live`, sign-in). `…/wp-json` and `…?rest_route=` are roots; a route after either
 * (`…/wp-json/spacepress/v1`, the app's API URL) names the API; a URL ending in the default API
 * namespace is that API on a custom REST prefix; any other URL is a site, whose root is `/wp-json`.
 */
function endpoints(url: string): { root: string; api: string } {
  const [path, search = ""] = url.split(/\?(.*)/s, 2);
  const trimmed = path.replace(/\/+$/, "");
  const suffix = search ? `?${search}` : "";
  const params = new URLSearchParams(search);
  const restRoute = params.get("rest_route");
  if (restRoute !== null) {
    const route = restRoute.replace(/^\/*/, "/").replace(/\/+$/, "");
    params.set("rest_route", "");
    return { root: `${path}?${params}`, api: route || DEFAULT_API };
  }
  const prefix = /\/wp-json(?=\/|$)/.exec(trimmed);
  if (prefix) {
    const split = prefix.index + "/wp-json".length;
    const route = trimmed.slice(split).replace(/^\/*/, "/").replace(/\/+$/, "");
    return { root: trimmed.slice(0, split) + suffix, api: route || DEFAULT_API };
  }
  if (trimmed.endsWith(DEFAULT_API)) return { root: trimmed.slice(0, -DEFAULT_API.length) + suffix, api: DEFAULT_API };
  return { root: `${trimmed}/wp-json` + suffix, api: DEFAULT_API };
}

/**
 * `root` + `/route?query`. Under `?rest_route=` the route is that parameter's value (after any prefix
 * it already has), set by name so the root's other parameters (`&lang=de`) keep theirs, and the
 * route's own query follows with `&`.
 */
function restUrl(root: string, route: string, query?: string): string {
  const [path, search = ""] = root.split(/\?(.*)/s, 2);
  const params = new URLSearchParams(search);
  const restRoute = params.get("rest_route");
  if (restRoute !== null) {
    params.set("rest_route", restRoute.replace(/\/+$/, "") + route);
    return `${path}?${params}${query ? `&${query}` : ""}`;
  }
  const suffix = [search, query].filter(Boolean).join("&");
  return path.replace(/\/+$/, "") + route + (suffix ? `?${suffix}` : "");
}

/**
 * A route of the app API is written `app:/me` until it is sent: a static page learns the API's
 * namespace with its first request.
 */
const API = "app:";

/** How core's run route takes an ability: GET when readonly, DELETE when destructive and idempotent, else POST. */
interface Annotations {
  readonly?: boolean;
  destructive?: boolean;
  idempotent?: boolean;
}

// ---------------------------------------------------------------------------
// Client
// ---------------------------------------------------------------------------

interface Send {
  query?: URLSearchParams;
  json?: unknown;
  /** A body sent as it is. */
  form?: FormData | ArrayBuffer;
  headers?: Record<string, string>;
  signal?: AbortSignal;
  /** A read whose answer names the account: a cached page asks for its own first, as before a write. */
  account?: boolean;
  /** Optional per-request capture of piggybacked `X-SpacePress-Revisions` headers. */
  onRevisions?: (revs: Record<string, number>) => void;
  /** Token and guest endpoints: no held Bearer, no refresh or guest retry. */
  anonymous?: boolean;
  /** Return the whole `{ data, cursor }` envelope of a list instead of `data`. */
  envelope?: boolean;
  /** The answer is the route's own JSON (an ability's output), not a SpacePress `{ data }` envelope. */
  raw?: boolean;
}

/** The poll window a `_sync` or `_live` answer suggests. */
type PollHint = { minMs?: unknown; maxMs?: unknown };

/** A `_sync` probe's answer: 304 unchanged, 200 with the changed topics, 404/405 when the site has no `_sync`. */
type SyncAnswer = { status: number; revisions: Record<string, number>; changed: string[]; poll?: PollHint };

/** What a cached read holds now: data, the error it was refused with, or nothing yet. */
type CachedState = { has: true; data: unknown } | { error: SpacePressError } | undefined;

/** An optimistic update: kept once the server confirms it, or undone. */
type Handle = { settle(): void; rollback(): void };

/** What `auth.session()` exposes, plus what refresh and sign-out need. Stored as JSON under `spacepress.auth:<base>`. */
interface Held extends Session {
  clientId?: string;
  idToken?: string;
  /** One sign-in: random when tokens are first issued, kept by refreshes. Shared through storage. */
  sid?: string;
}

/** SpacePress's guest token response (`/auth/guest`). */
interface Issued {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: User;
  clientId?: string;
}

/** The OIDC issuer's token response (`<issuer>/token`). */
interface OidcTokens {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  id_token?: string;
}

/** The browser globals sign-in touches, looked up at call time (absent on servers). */
interface BrowserGlobals {
  sessionStorage?: { getItem(key: string): string | null; setItem(key: string, value: string): void; removeItem(key: string): void };
  location?: { search: string; href: string; assign(url: string): void };
}

const browser = () => globalThis as unknown as BrowserGlobals;

const PKCE_KEY = "spacepress.auth.pkce";

/** The scopes SpacePress Identity grants. */
const SCOPES = ["openid", "profile", "email"];

function base64url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function randomString(bytes: number): string {
  return base64url(crypto.getRandomValues(new Uint8Array(bytes)));
}

async function s256(verifier: string): Promise<string> {
  return base64url(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))));
}

function authError(status: number, code: string, detail: string): SpacePressError {
  return new SpacePressError({ type: "about:blank", title: code, status, code, detail });
}

/** In-flight refreshes of sessionStorage-backed sessions, by storage key (shared by clients in this tab). */
const refreshes = new Map<string, Promise<boolean>>();

export function createClient(options: ClientOptions = {}): Client {
  const givenApi = options.api === undefined ? undefined : "/" + options.api.replace(/^\/+|\/+$/g, "");
  const given = givenApi !== undefined && options.url !== undefined ? { root: options.url, api: givenApi } : null;
  let { root, api } = given ?? endpoints(options.url ?? "/wp-json");
  // The browser's WordPress login, for a client that brings no credential of its own (`wordpress: true`
  // asks for it explicitly) and calls the page's own origin. Null for every other client.
  const session = options.wordpress === true || (options.wordpress !== false && options.fetch === undefined && options.headers === undefined && options.nonce === undefined && options.auth === undefined)
    ? createSession({
        root: options.url === undefined ? undefined : root,
        me: () => restUrl(root, `${api}/me`),
        fetch: (input, init) => doFetch(input, init),
        error: (status, code, detail, cause) => (status !== 0 ? authError(status, code, detail) : cause === undefined ? networkError(detail) : failure(detail, cause)),
        onData: (data) => {
          asked = true;
          useSite(data);
          // An event stream opened before the account was known is opened again as that account.
          if (sseRestart !== null) syncTransport();
          else connect();
        },
      })
    : null;
  /** Nothing is sent, and no event stream opened, before WordPress was asked whose session this is. */
  let asked = session === null || session.data !== null;
  /** Without `url`, the client calls the REST root and API namespace the page or WordPress names. */
  function useSite(data: SpacePressSessionData | null): void {
    if (options.url !== undefined) return;
    if (typeof data?.root === "string" && data.root !== "") root = data.root;
    if (givenApi !== undefined) api = givenApi;
    else if (typeof data?.api === "string" && data.api.startsWith("/")) api = data.api;
  }
  // A client with its own credential still reads where the page's API is.
  const site = session?.data ?? (options.wordpress === false || options.url !== undefined ? null : pageData());
  useSite(site);
  const pageNonce = () => (options.nonce === undefined || options.nonce === site?.nonce ? session?.nonce : undefined);
  const currentNonce = () => pageNonce() ?? options.nonce;
  const hasAuthHeader = Object.keys(options.headers ?? {}).some((k) => k.toLowerCase() === "authorization");
  // Session storage is keyed as before the client ran abilities: by `url`, else the default API URL.
  const base = (options.url ?? "/wp-json/spacepress/v1").replace(/\/+$/, "");
  const app: string = SCHEMA.app;
  const authOpts = options.auth ?? {};
  const guests = authOpts.guests ?? authOpts.autoGuest;
  const doFetch = (input: string, init: RequestInit) => (options.fetch ?? globalThis.fetch)(input, init);

  // Token storage: memory by default, sessionStorage on request. The record always exists once
  // written: signed out, it keeps only a `sid`, so every sign-in and sign-out (including from the
  // anonymous state) is a distinct generation that late results can be checked against.
  const storageKey = `spacepress.auth:${base}`;
  let memory: Stored = {};
  type Stored = Partial<Held> & { sid?: string };
  function stored(): Stored {
    if (authOpts.storage !== "session") return memory;
    return (parseObject(browser().sessionStorage?.getItem(storageKey)) ?? {}) as Stored;
  }
  function store(next: Stored): void {
    if (authOpts.storage !== "session") {
      memory = next;
      return;
    }
    browser().sessionStorage?.setItem(storageKey, JSON.stringify(next));
  }
  function held(): Held | null {
    const v = stored();
    return typeof v.accessToken === "string" && typeof v.refreshToken === "string" ? (v as Held) : null;
  }
  // Who is signed in is the stored `sid`, shared by every client on the same storage. A sign-in,
  // guest, callback or sign-out starts a new one; a refresh keeps it. Every request, refresh and
  // sign-in remembers the sid it started from and acts only if it is still current: a 401 that
  // arrives after the identity changed is never retried as the new user, and a late result never
  // overwrites or clears a newer session.
  const sidOf = (v: Stored | null): string => v?.sid ?? v?.accessToken ?? "";
  const currentSid = (): string => sidOf(stored());
  function switchTo(next: Held | null, from: string): boolean {
    if (currentSid() !== from) return false;
    store({ ...(next ?? {}), sid: randomString(12) });
    identityChanged();
    return true;
  }
  /** Keep the same identity (refresh): replace the tokens, keep the sid. */
  function hold(next: Held, sid: string): void {
    store({ ...next, sid });
  }
  const expiresAt = (expiresIn: number) => Date.now() + expiresIn * 1000;

  /** `early` takes an answer before its body is read: it is returned without one. */
  async function call(url: string, init: RequestInit, label: string, early?: (res: Response) => boolean): Promise<{ res: Response; parsed: unknown }> {
    let res: Response;
    let text: string;
    try {
      res = await doFetch(url, init);
      if (early?.(res)) return { res, parsed: undefined };
      text = await res.text();
    } catch (e) {
      if (init.signal?.aborted || (e instanceof Error && e.name === "AbortError")) throw e;
      throw failure(label, e);
    }
    try {
      return { res, parsed: text === "" ? undefined : JSON.parse(text) };
    } catch {
      const error = networkError(`${label}: HTTP ${res.status} with a non-JSON body`);
      // Something in front of the site answered: what it refused is in the status alone.
      throw res.ok ? error : Object.assign(error, { cause: { status: res.status } });
    }
  }

  /** A held Bearer authenticates on its own. An explicit nonce is sent as given. */
  const sendsNonce = (tokens: Held | null) => currentNonce() !== undefined && (options.nonce !== undefined || !tokens);
  /** `unauthenticated` from the app API; Identity's own `invalid_token` from any other REST route (core's ability run route), for a Bearer that has expired. */
  const bearerExpired = (error: SpacePressError) => error.status === 401 && (error.code === "unauthenticated" || error.code === "invalid_token");
  /** Refresh the Bearer a request sent, only while the session that sent it is still the current one. */
  const refreshFor = async (tokens: Held, started: string) => currentSid() === started && (await renew(tokens)) && currentSid() === started;

  const appRoute = (route: string) => (route.startsWith(API) ? api + route.slice(API.length) : route);

  /**
   * One exchange with the client's credentials: the held Bearer or the nonce, the caller's own
   * headers over them, and one retry with a fresh nonce when the page's own has expired. Core sends
   * a fresh nonce with every cookie-authenticated answer: it is kept for the next request.
   */
  async function exchange(method: string, route: string, send: Send, retried: boolean, early?: (res: Response) => boolean) {
    // Read before anything is awaited: the caller may change its input once the call returns.
    const body = send.form ?? (send.json === undefined ? undefined : JSON.stringify(send.json));
    // A `_live` POST is a read.
    if (session && !session.known) await session.ready((send.account || (method !== "GET" && route !== `${API}/_live`)) && !send.anonymous && !held() && !hasAuthHeader, send.signal);
    const path = appRoute(route);
    const headers: Record<string, string> = { accept: "application/json" };
    const tokens = send.anonymous ? null : held();
    const started = currentSid();
    if (tokens) headers.authorization = `Bearer ${tokens.accessToken}`;
    const sendNonce = sendsNonce(tokens);
    const nonce = sendNonce ? currentNonce() : undefined;
    if (nonce !== undefined) headers["x-wp-nonce"] = nonce;
    if (typeof body === "string") headers["content-type"] = "application/json";
    for (const [k, v] of Object.entries({ ...send.headers, ...options.headers })) headers[k.toLowerCase()] = v;

    if (session?.data?.user !== undefined && !headers.authorization) headers["x-spacepress-user"] = String(session.data.user);

    const init: RequestInit = { method, headers, body, ...(send.signal ? { signal: send.signal } : {}) };
    if (sendNonce) init.credentials = "same-origin";
    else if (tokens) init.credentials = "omit";
    else if (session && !headers.authorization) init.credentials = session.credentials;
    const sentPageNonce = nonce !== undefined && pageNonce() === nonce && headers["x-wp-nonce"] === nonce;
    const address = restUrl(root, path, send.query?.toString());
    const label = `${method} ${path}`;
    let { res, parsed } = await call(address, init, label, early);
    if (session && sentPageNonce && !retried && currentSid() === started && nonceExpired(res, parsed)) {
      if ((await session.renew()) && currentSid() === started) {
        headers["x-wp-nonce"] = session.nonce as string;
        ({ res, parsed } = await call(address, init, label, early));
        retried = true;
      }
    }
    const renewed = sentPageNonce ? res.headers?.get("x-wp-nonce") : null;
    if (session && renewed) session.nonce = renewed;
    // Only a 401 for the Bearer this client holds is ours to repair, and only for the identity
    // that sent it: after a sign-in or sign-out in between, the request fails as it was sent.
    const bearer = tokens !== null && headers.authorization === `Bearer ${tokens.accessToken}` ? tokens : null;
    return { res, parsed, label, tokens, bearer, started, retried, authorized: headers.authorization !== undefined };
  }

  /** One REST request: `route` below the REST root (`/spacepress/v1/me`, `/wp-abilities/v1/…`). */
  async function request<T>(method: string, path: string, send: Send = {}, retried = false): Promise<T> {
    const answer = await exchange(method, path, send, retried);
    const { res, parsed, label, tokens, bearer, started } = answer;
    if (res.ok) {
      const revs = parseRevisionsHeader(res.headers?.get("x-spacepress-revisions"));
      if (revs) {
        // A read's own revisions confirm what it read; a write's bump the reads that depend on them.
        const isRead = path === `${API}/_live` || path === `${API}/_sync`;
        applyTopicRevisions(revs, !isRead && send.onRevisions === undefined);
        send.onRevisions?.(revs);
      }
      return unwrapped<T>(parsed, send, label);
    }
    const error = toError(res, parsed);
    if (bearerExpired(error) && !send.anonymous && !answer.retried) {
      if (bearer) {
        if (await refreshFor(bearer, started)) return request<T>(method, path, send, true);
      } else if (!tokens && guests && method !== "GET" && !answer.authorized) {
        // An anonymous write becomes a guest's: the one it starts, or the one a concurrent first
        // write started from the same anonymous state. Never a user who signed in meanwhile.
        // Only the guest started from this request's own anonymous generation: one begun later
        // (after a sign-in and sign-out) belongs to someone else's anonymous state.
        if (!held()) await startGuest(started).catch(() => undefined);
        if (guestSid !== "" && currentSid() === guestSid && guestFromSid === started) return request<T>(method, path, send, true);
      }
    }
    throw error;
  }

  /** A route's answer: an ability's own output, or SpacePress's `{ data }` envelope. */
  function unwrapped<T>(parsed: unknown, send: Send, label: string): T {
    if (send.raw) return (parsed === undefined ? null : parsed) as T;
    if (!isObject(parsed) || !("data" in parsed)) throw networkError(`${label}: response has no data`);
    return (send.envelope ? { rows: parsed.data, cursor: parsed.cursor ?? null } : parsed.data) as T;
  }

  /**
   * Runs the app's ability `<app>/<name>` with `input` at core's run route, with the method its
   * annotations ask for. The server checks its input schema, its permission and its output, and
   * answers SpacePress's own errors (with their pointer). `@wordpress/abilities` is not used: its
   * browser-side schema check refuses values the server accepts (a URL with `[]` or `|`), and its
   * GET encoding drops `null`, `[]` and `{}`.
   */
  async function ability<T>(name: string, input: Json, annotations: Annotations = {}, onRevisions?: (revs: Record<string, number>) => void, signal?: AbortSignal, anonymous = false): Promise<T> {
    const full = `${app}/${name}`;
    const route = `/wp-abilities/v1/abilities/${full}/run`;
    const method = annotations.readonly ? "GET" : annotations.destructive && annotations.idempotent ? "DELETE" : "POST";
    if (method === "POST") return request<T>("POST", route, { json: { input }, raw: true, onRevisions, anonymous });
    return request<T>(method, route, { query: inputQuery(input), raw: true, onRevisions, signal, anonymous });
  }

  // One refresh at a time across every client on the same storage: refresh tokens rotate, and
  // presenting a used one revokes the whole family. sessionStorage belongs to one tab, so clients
  // sharing it share this module: an in-flight refresh is kept per storage key, not per client.
  /** Refresh the session `sent` belongs to (the caller checked it is still the current one). */
  function renew(sent: Held): Promise<boolean> {
    const current = held();
    if (!current) return Promise.resolve(false);
    if (current.accessToken !== sent.accessToken) return Promise.resolve(true); // already refreshed
    // Keyed by the session too: a refresh of an earlier sign-in never stands in for this one's.
    const key = `${authOpts.storage === "session" ? storageKey : clientKey}#${currentSid()}`;
    const shared = refreshes.get(key);
    if (shared) return shared;
    const started = refresh(current).finally(() => {
      if (refreshes.get(key) === started) refreshes.delete(key);
    });
    refreshes.set(key, started);
    return started;
  }
  const clientKey = `memory:${randomString(9)}`;

  /** True on a rotated pair. A rejected refresh forgets the tokens; a network failure keeps them for a later try. */
  async function refresh(current: Held): Promise<boolean> {
    const started = currentSid();
    // A rotated pair for a session no longer held is dropped, not stored; the sid stays the same.
    const keep = (next: Held): boolean => {
      if (currentSid() !== started) return false;
      hold(next, started);
      return true;
    };
    try {
      const clientId = current.clientId ?? authOpts.clientId ?? "";
      const out = await issuerPost<OidcTokens>("/token", { grant_type: "refresh_token", refresh_token: current.refreshToken, client_id: clientId });
      return keep({
        accessToken: out.access_token,
        refreshToken: out.refresh_token,
        expiresAt: expiresAt(out.expires_in),
        ...(current.clientId !== undefined ? { clientId: current.clientId } : {}),
        ...((out.id_token ?? current.idToken) !== undefined ? { idToken: out.id_token ?? current.idToken } : {}),
      });
    } catch (e) {
      // A refused refresh signs this session out: a new generation, like any sign-out.
      if (!(e instanceof SpacePressError) || e.status !== 0) switchTo(null, started);
      return false;
    }
  }

  /** Store a guest's tokens unless the session changed since `from` (then the newer one stays). */
  function adopt(out: Issued, from: string): User {
    const adopted = switchTo({
      accessToken: out.accessToken,
      refreshToken: out.refreshToken,
      expiresAt: expiresAt(out.expiresIn),
      ...(typeof out.clientId === "string" ? { clientId: out.clientId } : {}),
    }, from);
    if (!adopted) throw authError(409, "session_changed", "Another sign-in or sign-out happened first");
    return out.user;
  }

  // Concurrent first writes share one guest.
  /** The sid of the guest session this client started ("" when none), and the anonymous sid it replaced. */
  let guestSid = "";
  let guestFromSid = "";
  /** Whether nobody was signed in there: a guest can also replace another one. */
  let guestFromNobody = false;
  // Shared only between calls starting from the same session state; an older completion never
  // clears a newer request.
  const guestings = new Map<string, Promise<User>>();
  function startGuest(from: string): Promise<User> {
    const existing = guestings.get(from);
    if (existing) return existing;
    const nobody = !held();
    const started: Promise<User> = request<Issued>("POST", `${API}/auth/guest`, { json: {}, anonymous: true })
      .then((out) => {
        const user = adopt(out, from);
        guestFromSid = from;
        guestFromNobody = nobody;
        guestSid = currentSid();
        return user;
      })
      .finally(() => {
        if (guestings.get(from) === started) guestings.delete(from);
      });
    guestings.set(from, started);
    return started;
  }

  let issuerUrl: string | undefined = authOpts.issuer?.replace(/\/+$/, "");
  async function issuer(): Promise<string> {
    if (issuerUrl === undefined) {
      const config = await request<{ issuer: string | null }>("GET", `${API}/auth/config`, { anonymous: true });
      if (typeof config.issuer !== "string") throw authError(400, "not_supported", "This app has no sign-in issuer");
      issuerUrl = config.issuer.replace(/\/+$/, "");
    }
    return issuerUrl;
  }

  /** OAuth endpoints answer bare JSON; failures are `{ error, error_description }`. */
  async function issuerPost<T>(path: string, form: Record<string, string>, accessToken?: string): Promise<T> {
    const url = (await issuer()) + path;
    const headers: Record<string, string> = { "content-type": "application/x-www-form-urlencoded" };
    if (accessToken !== undefined) headers.authorization = `Bearer ${accessToken}`;
    const { res, parsed } = await call(url, { method: "POST", headers, body: new URLSearchParams(form).toString() }, `POST ${url}`);
    if (res.ok) return parsed as T;
    const body = isObject(parsed) ? parsed : {};
    const code = typeof body.error === "string" ? body.error : "http_error";
    throw authError(res.status, code, typeof body.error_description === "string" ? body.error_description : `HTTP ${res.status}`);
  }

  /**
   * The scopes asked for, always with `openid`. The issuer refuses a sign-in that names one it doesn't
   * know, so those are left out; when it knows none of them, the client asks for all, as by default.
   */
  function scope(): string {
    const asked = authOpts.scopes ?? SCOPES;
    const unknown = asked.filter((s) => !SCOPES.includes(s));
    if (unknown.length > 0) console.warn(`SpacePress sign-in has no scope ${unknown.join(", ")}: only ${SCOPES.join(", ")}`);
    return SCOPES.filter((s) => s === "openid" || asked.includes(s) || unknown.length === asked.length).join(" ");
  }

  /** Whether the site's issuer offers `provider`. An older site doesn't say: then its own screen asks. */
  async function offers(provider: string): Promise<boolean> {
    const config = await request<{ providers?: unknown }>("GET", `${API}/auth/config`, { anonymous: true }).catch(() => null);
    return Array.isArray(config?.providers) && config.providers.includes(provider);
  }

  async function redirectToIssuer({ provider, redirectUri = authOpts.redirectUri, returnTo }: { provider?: string; redirectUri?: string; returnTo?: string }, extra: Record<string, string>): Promise<never> {
    const { clientId } = authOpts;
    if (!clientId || !redirectUri) throw authError(400, "invalid_input", "auth.clientId and auth.redirectUri are required to sign in");
    const { sessionStorage, location } = browser();
    if (!sessionStorage || !location) throw authError(400, "not_supported", "Redirect sign-in needs a browser");
    const verifier = randomString(64);
    const state = randomString(32);
    const nonce = randomString(32);
    const params = new URLSearchParams({
      response_type: "code",
      client_id: clientId,
      redirect_uri: redirectUri,
      scope: scope(),
      state,
      nonce,
      code_challenge: await s256(verifier),
      code_challenge_method: "S256",
      ...extra,
    });
    const authorize = `/authorize?${params}`;
    const url = (await issuer()) + (provider !== undefined && (await offers(provider)) ? `/provider/start?${new URLSearchParams({ provider, return_to: authorize })}` : authorize);
    sessionStorage.setItem(PKCE_KEY, JSON.stringify({ verifier, state, nonce, redirectUri, ...(returnTo !== undefined ? { returnTo } : {}) }));
    location.assign(url);
    return new Promise<never>(() => {});
  }

  const auth: AuthClient = {
    signIn(opts = {}) {
      return redirectToIssuer(opts, {});
    },
    async handleCallback(url) {
      const { sessionStorage, location } = browser();
      const given = typeof url === "string" ? new URLSearchParams(url.split("#")[0].split("?")[1] ?? "") : null;
      const params = given?.has("state") ? given : new URLSearchParams(location?.search ?? "");
      let pkce: Json = {};
      try {
        pkce = parseObject(sessionStorage?.getItem(PKCE_KEY)) ?? {};
      } catch {
        // A blocked storage read leaves no sign-in state to verify.
      }
      const state = params.get("state");
      if (typeof pkce.state !== "string" || typeof pkce.verifier !== "string" || state !== pkce.state) {
        throw authError(400, "invalid_state", "This sign-in response does not match a sign-in started here");
      }
      sessionStorage?.removeItem(PKCE_KEY);
      const failed = params.get("error");
      if (failed) throw authError(400, failed, params.get("error_description") ?? failed);
      const code = params.get("code");
      if (!code) throw authError(400, "invalid_input", "The sign-in response has no code");
      const clientId = authOpts.clientId ?? "";
      const from = currentSid();
      const out = await issuerPost<OidcTokens>("/token", {
        grant_type: "authorization_code",
        code,
        redirect_uri: typeof pkce.redirectUri === "string" ? pkce.redirectUri : authOpts.redirectUri ?? "",
        client_id: clientId,
        code_verifier: pkce.verifier,
      });
      if (!switchTo({
        accessToken: out.access_token,
        refreshToken: out.refresh_token,
        expiresAt: expiresAt(out.expires_in),
        clientId,
        ...(out.id_token !== undefined ? { idToken: out.id_token } : {}),
      }, from)) throw authError(409, "session_changed", "Another sign-in or sign-out happened first");
      const user = await auth.me();
      if (!user) throw authError(401, "unauthenticated", "The issuer's tokens were not accepted");
      // Back to where signIn({ returnTo }) started: only to this origin, and only when the tokens
      // survive a page load (sessionStorage); with memory storage the caller navigates itself.
      if (typeof pkce.returnTo === "string" && location && authOpts.storage === "session") {
        let to: URL | null = null;
        try {
          to = new URL(pkce.returnTo, location.href);
        } catch {
          to = null;
        }
        if (to && to.origin === new URL(location.href).origin) location.assign(to.href);
      }
      return user;
    },
    guest: () => startGuest(currentSid()),
    async upgrade() {
      const current = held();
      if (!current) throw authError(401, "unauthenticated", "Only a guest session can be upgraded");
      const { handoff } = await issuerPost<{ handoff: string }>("/handoff", {}, current.accessToken);
      return redirectToIssuer({}, { handoff });
    },
    // An app built before `<app>/me` was the signed-in user may have its own `me` action; its
    // `auth.me()` reads the app API's `/me` instead.
    // The app API's `/me`: the user with their member row's fields on it, as before abilities.
    me: () => request<User | null>("GET", `${API}/me`, { account: true }),
    async signOut(opts = {}) {
      const current = held();
      const from = currentSid();
      if (!current) {
        // Already signed out: still a new generation, so a sign-in or guest started before this
        // call can't complete into a session afterwards.
        switchTo(null, from);
        return;
      }
      try {
        await issuerPost("/revoke", { token: current.refreshToken, client_id: current.clientId ?? authOpts.clientId ?? "" });
      } catch (e) {
        // A session the server already ended is signed out; anything else is the caller's to see.
        if (!(e instanceof SpacePressError && e.status === 401)) throw e;
      } finally {
        switchTo(null, from); // only the session this sign-out began with
      }
      if (opts.returnTo !== undefined && current.idToken !== undefined) {
        const params = new URLSearchParams({ id_token_hint: current.idToken, post_logout_redirect_uri: opts.returnTo });
        browser().location?.assign(`${await issuer()}/logout?${params}`);
      }
    },
    session() {
      const current = held();
      return current ? { accessToken: current.accessToken, refreshToken: current.refreshToken, expiresAt: current.expiresAt } : null;
    },
    onChange(listener) {
      const entry = { listener };
      sessionListeners.add(entry);
      return () => void sessionListeners.delete(entry);
    },
  };

  const sessionListeners = new Set<{ listener: (session: SignedIn | null) => void }>();
  let wasSignedIn = held() !== null;
  /** After an identity change: tells `auth.onChange` who is signed in now. */
  async function announceSession(): Promise<void> {
    const tokens = held();
    const sid = currentSid();
    const signedOut = wasSignedIn && tokens === null;
    wasSignedIn = tokens !== null;
    if (sessionListeners.size === 0 || (tokens === null && !signedOut)) return;
    let session: SignedIn | null = null;
    if (tokens !== null) {
      const user = await auth.me().catch(() => null);
      // Someone else signed in or out meanwhile, and has been announced.
      if (currentSid() !== sid) return;
      session = { user, authenticated: true, guest: user?.role === "guest", expiresAt: new Date((held() ?? tokens).expiresAt).toISOString() };
    }
    for (const { listener } of [...sessionListeners]) guarded(() => listener(session));
  }

  // One transport connection per client while anything is watched; polling while it is not live.
  const rtOpts = options.realtime ?? {};
  const pollOpt = rtOpts.pollMs;
  // The exported watch() helper re-runs an arbitrary read on a fixed interval.
  const pollMs = pollOpt === false ? false : typeof pollOpt === "number" ? pollOpt : pollOpt?.max ?? 30_000;
  const livePollMs = rtOpts.livePollMs === undefined ? 60_000 : rtOpts.livePollMs;
  // `poll` listeners are refreshed by the interval above; subscriptions keep their own (see `subscriptions`).
  const listeners = new Set<{ collections: ReadonlySet<string> | null; poll: boolean; onChange: (n: ChangeNotice | null) => void }>();
  const statusListeners = new Set<() => void>();
  let disconnect: (() => void) | null = null;
  let live = false;
  // One timer: `pollMs` while down, `livePollMs` (jittered) while live. Rearmed after each refresh.
  let poller: ReturnType<typeof setTimeout> | null = null;
  let pollerLive = false;
  const dispatch = (notice: ChangeNotice | null) => {
    for (const l of [...listeners]) {
      if (notice === null ? l.poll : l.collections === null || notice.changes.some((c) => l.collections?.has(c.collection))) l.onChange(notice);
    }
  };
  const syncPolling = () => {
    const every = live ? livePollMs : pollMs;
    const want = [...listeners].some((l) => l.poll) && every !== false;
    if (poller !== null && (!want || pollerLive !== live)) {
      clearTimeout(poller);
      poller = null;
    }
    if (!want || poller !== null) return;
    pollerLive = live;
    // Jitter only the live safety poll: every tab of a busy page must not refresh at once.
    const delay = live ? Math.round((every as number) * (0.8 + Math.random() * 0.4)) : (every as number);
    poller = setTimeout(() => {
      poller = null;
      dispatch(null);
      syncPolling();
    }, delay);
  };
  // Built-in Spacefast SSE transport (`GET /_events?topics=...`), opt-in via `SP_SSE_ENABLED`
  // (`site.sse === true`) or `realtime.sse === true`, with automatic fallback to `_sync` if unavailable.
  const EventSourceCtor = rtOpts.EventSource ?? (globalThis as { EventSource?: new (url: string, init?: { withCredentials?: boolean }) => EventSourceLike }).EventSource;
  let sseDisabled = false;
  let sseReconnects = 0;
  let sseRestart: (() => void) | null = null;
  const sseWanted = (): boolean =>
    asked &&
    !sseDisabled &&
    !held() &&
    !hasAuthHeader &&
    rtOpts.transport === undefined &&
    !registry().transport &&
    typeof EventSourceCtor === "function" &&
    (rtOpts.sse === true || (rtOpts.sse !== false && (session?.data ?? site)?.sse === true));
  const createSseTransport = (): RealtimeTransport => ({
    connect(deliverNotice, setStatus) {
      let source: EventSourceLike | null = null;
      let closed = false;
      let currentTopicNames = "";
      const drop = () => {
        source?.close();
        source = null;
        currentTopicNames = "";
      };
      /** A frame's payload, with the topic revisions it carries recorded. Throws on a malformed frame. */
      const frame = (data: string) => {
        const payload = JSON.parse(data) as { revisions?: Record<string, number>; changed?: string[] };
        if (isObject(payload?.revisions)) applyTopicRevisions(payload.revisions as Record<string, number>, false);
        return payload;
      };
      const open = () => {
        if (closed || sseDisabled || typeof EventSourceCtor !== "function" || held() || hasAuthHeader) {
          drop();
          if (!closed) setStatus("down");
          return;
        }
        const map = subscribedTopics();
        const names = Object.keys(map).sort();
        if (names.length === 0 || names.length > MAX_SYNC_TOPICS) {
          drop();
          setStatus("down");
          return;
        }
        const topicNamesKey = names.join(",");
        if (source && topicNamesKey === currentTopicNames) return;
        source?.close();
        currentTopicNames = topicNamesKey;
        const topicsParam = names.map((t) => `${t}:${map[t] ?? 0}`).join(",");
        const params = new URLSearchParams({ topics: topicsParam });
        const sendCreds = sendsNonce(held());
        const nonce = currentNonce();
        if (sendCreds && nonce !== undefined) params.set("_wpnonce", nonce);
        const url = restUrl(root, appRoute(`${API}/_events`), params.toString());
        source = new EventSourceCtor(url, sendCreds ? { withCredentials: true } : undefined);
        source.addEventListener("open", () => {
          if (closed) return;
          sseReconnects = 0;
          setStatus("live");
        });
        source.addEventListener("ready", (ev) => {
          if (closed || typeof ev.data !== "string") return;
          try {
            frame(ev.data);
          } catch {
            // ignore malformed frame
          }
          setStatus("live");
        });
        source.addEventListener("invalidate", (ev) => {
          if (closed || typeof ev.data !== "string") return;
          try {
            const payload = frame(ev.data);
            const changed = Array.isArray(payload?.changed) ? payload.changed.filter((c): c is string => typeof c === "string") : [];
            if (changed.length > 0) {
              deliverNotice({
                id: ev.lastEventId || randomString(8),
                at: new Date().toISOString(),
                changes: changed.map((collection) => ({ collection, ops: ["update"], ids: null })),
              });
            }
          } catch {
            // ignore malformed frame
          }
        });
        source.addEventListener("error", () => {
          if (closed) return;
          setStatus("down");
          sseReconnects++;
          // If the host rejected SSE (readyState === 2 / CLOSED) or failed repeatedly, fall back to `_sync`.
          if (source?.readyState === 2 || sseReconnects >= 3) {
            sseDisabled = true;
            source?.close();
            source = null;
          }
        });
      };
      sseRestart = open;
      open();
      return () => {
        closed = true;
        if (sseRestart === open) sseRestart = null;
        source?.close();
        source = null;
      };
    },
  });

  const connect = () => {
    if (disconnect !== null || listeners.size === 0 || rtOpts.transport === false) return;
    const transport = rtOpts.transport ?? registry().transport ?? (sseWanted() ? createSseTransport() : undefined);
    if (!transport || typeof transport.connect !== "function") return;
    registry().waiters.delete(connect);
    let current = true;
    const stop = transport.connect(
      (notice) => {
        if (current && isObject(notice) && Array.isArray(notice.changes)) dispatch(notice);
      },
      (state) => {
        if (!current) return;
        const was = live;
        live = state === "live";
        syncPolling();
        // Back online: catch up on whatever changed while the transport was down.
        if (live && !was) dispatch(null);
        if (live !== was) for (const changed of [...statusListeners]) changed();
      },
    );
    disconnect = () => {
      current = false;
      live = false;
      stop();
    };
  };
  const realtime = {
    subscribe(collections: readonly string[] | null, onChange: (notice: ChangeNotice | null) => void): () => void {
      const entry = { collections: collections === null ? null : new Set(collections), poll: collections !== null, onChange };
      listeners.add(entry);
      registry().waiters.add(connect);
      connect();
      syncPolling();
      return () => {
        listeners.delete(entry);
        if (listeners.size === 0) {
          registry().waiters.delete(connect);
          disconnect?.();
          disconnect = null;
        }
        syncPolling();
      };
    },
  };

  // Subscriptions (docs/realtime.md). Every subscribed read of this client travels in one
  // `POST /_live`, each with the token of its last answer; the server answers "not modified" or the
  // fresh result. Without a live transport the requests repeat on an adaptive interval; with one, a
  // notice asks at once for the reads it names and the interval becomes the slow safety poll.
  interface Subscriber { onData: (data: unknown) => void; onError?: (error: SpacePressError) => void }
  interface Overlay {
    apply: (current: unknown) => unknown;
    /** Last request number sent for this read before the write was known to be committed (`null`: unsettled, `0`: settled while unsubscribed). */
    after: number | null;
    /** Session id active when this optimistic update was created. */
    sid: string;
  }
  interface Subscription {
    key: string;
    descriptor: ReadCall;
    deps: ReadonlySet<string>;
    token?: string;
    has: boolean;
    /** Backend-confirmed (or seeded) data paired with `token`. Never overwritten by optimistic updates. */
    data: unknown;
    error?: SpacePressError;
    due: boolean;
    /** True when the server returned `{ pending: true }` for this read: retry directly via `_live`, never `_sync`. */
    pendingRetry: boolean;
    /** Session id that owns this subscription's confirmed data and token. */
    sid: string;
    /** Topic revisions confirmed by the server when `data`/`token` were last settled via `_live`. */
    revisions: Map<string, number>;
    /** Epoch ms when this subscription last completed a full `/_live` evaluation. */
    lastFullAt: number;
    subscribers: Set<Subscriber>;
    /** Requests that carried this read: the last one sent, and the last one answered. */
    sent: number;
    answered: number;
    /** `sent` when the last write through this client returned. */
    sentAtWrite: number;
    /** Whether the subscribers were last told of a failure that is not the server's answer to this read. */
    failed: boolean;
    /** A read `_live` doesn't answer (an action, a global): what runs it. */
    run?: (signal: AbortSignal) => Promise<unknown>;
    /** Whether `run` is out, and when it was last sent (epoch ms). */
    running: boolean;
    ranAt: number;
  }
  const subscriptions = new Map<string, Subscription>();
  // Pending optimistic overlays per normalized query key, stored separately from confirmed data so
  // concurrent updates on inactive cache entries roll back independently and survive remounts.
  const overlaysByKey = new Map<string, Overlay[]>();
  // Normalized per-page query cache: retains recent backend-confirmed results across reactive
  // argument transitions (bounded LRU) scoped to the session that produced them.
  const MAX_CACHE_ENTRIES = 200;
  interface CacheEntry {
    descriptor: ReadCall;
    deps: ReadonlySet<string>;
    data: unknown;
    token?: string;
    sid: string;
  }
  const cacheEntries = new Map<string, CacheEntry>();
  const touchCache = (key: string, entry: CacheEntry) => {
    cacheEntries.delete(key);
    cacheEntries.set(key, entry);
    if (cacheEntries.size > MAX_CACHE_ENTRIES) {
      const oldest = cacheEntries.keys().next().value;
      if (oldest !== undefined) {
        cacheEntries.delete(oldest);
        if (!subscriptions.has(oldest)) overlaysByKey.delete(oldest);
      }
    }
  };
  // Known server monotonic topic revisions (`topic => revision`), populated from `_live`, `_sync`,
  // `_events`, and piggybacked `X-SpacePress-Revisions` headers on mutation responses.
  const topicRevisions = new Map<string, number>();
  const syncEnabled = rtOpts.sync !== false;
  let syncSupported = true;
  // Active in-flight batch requests so stale requests are cancelled via `AbortController` when all
  // subscriptions in a batch unsubscribe or transition to new reactive arguments.
  const inFlight = new Map<number, { controller: AbortController; keys: Set<string> }>();
  const abortUnsubscribed = (key: string) => {
    for (const entry of inFlight.values()) {
      entry.keys.delete(key);
      if (entry.keys.size === 0) entry.controller.abort();
    }
  };
  const subscribedTopics = (): Record<string, number> => {
    const out: Record<string, number> = {};
    for (const s of subscriptions.values()) {
      for (const dep of s.deps) out[dep] = topicRevisions.get(dep) ?? 0;
    }
    return out;
  };
  const applyTopicRevisions = (revs: Record<string, number>, invalidateOnBump = true): string[] => {
    const bumped: string[] = [];
    for (const [topic, rev] of Object.entries(revs)) {
      if (typeof rev !== "number" || !Number.isInteger(rev) || rev < 0) continue;
      const prev = topicRevisions.get(topic);
      if (prev === undefined || rev > prev) {
        topicRevisions.set(topic, rev);
        if (prev !== undefined || invalidateOnBump) bumped.push(topic);
      }
    }
    if (invalidateOnBump && bumped.length > 0 && subscriptions.size > 0) {
      markTopicsDue(bumped);
      if (!hidden()) kick();
    }
    return bumped;
  };
  let serverWindow = { min: 2_000, max: 30_000 };
  /** The poll window the server suggests, when it is a sane one. */
  const adoptPoll = (poll?: PollHint) => {
    const { minMs, maxMs } = poll ?? {};
    if (typeof minMs === "number" && typeof maxMs === "number" && minMs > 0 && maxMs >= minMs) serverWindow = { min: minMs, max: maxMs };
  };
  const bounds = () =>
    typeof pollOpt === "number" ? { min: pollOpt, max: pollOpt } : { min: (pollOpt || {}).min ?? serverWindow.min, max: (pollOpt || {}).max ?? serverWindow.max };
  let gap = bounds().min;
  let liveTimer: ReturnType<typeof setTimeout> | null = null;
  /** When the armed poll fires (Date.now() milliseconds). */
  let liveAt = 0;
  let asking = false;
  let askAgain = false;
  let nonTimerKick = false;
  let kicked = false;
  // Requests are numbered as they are sent. An answer to a request for a read sent after a write
  // committed holds that write; each read keeps the numbers of its own requests.
  let sent = 0;
  let writes = 0;
  let stopNotices: (() => void) | null = null;
  /** The visitor the held tokens and data are for: the stored session's id when they were last asked. */
  let askedAs = currentSid();
  /** A new visitor: invalidate cached entries, active snapshots, overlays, and topic revisions. */
  const forget = () => {
    askedAs = currentSid();
    cacheEntries.clear();
    overlaysByKey.clear();
    topicRevisions.clear();
    for (const s of subscriptions.values()) {
      s.sid = askedAs;
      s.due = true;
      s.pendingRetry = false;
      unconfirm(s, true); // a token is for the visitor it was issued to
      s.error = undefined;
    }
    gap = bounds().min;
    void announceSession();
  };
  const syncTransport = () => {
    if (subscriptions.size === 0) return;
    if (sseRestart !== null || (disconnect === null && sseWanted())) {
      disconnect?.();
      disconnect = null;
      connect();
      if (disconnect === null && listeners.size > 0) registry().waiters.add(connect);
      syncPolling();
      reschedule(true);
    }
  };
  const syncIdentity = () => {
    if (currentSid() !== askedAs) {
      forget();
      syncTransport();
    }
  };
  type Listens = { addEventListener?(type: string, fn: (event: unknown) => void): void; removeEventListener?(type: string, fn: (event: unknown) => void): void };
  const page = () => (globalThis as { document?: Listens & { visibilityState?: string; prerendering?: boolean } }).document;
  // A prerendered page is hidden until it is activated, whatever visibilityState says meanwhile.
  const hidden = () => page()?.visibilityState === "hidden" || page()?.prerendering === true;
  const markDue = (which: (s: Subscription) => boolean) => {
    for (const s of subscriptions.values()) if (which(s)) s.due = true;
  };
  /** Whether any of the read's topics passes `test` (without copying the set). */
  const anyDep = (s: Subscription, test: (dep: string) => boolean) => {
    for (const d of s.deps) if (test(d)) return true;
    return false;
  };
  /** Mark due every read that depends on one of `topics`. */
  const markTopicsDue = (topics: Iterable<string>) => {
    const set = new Set(topics);
    markDue((s) => anyDep(s, (d) => set.has(d)));
  };
  /** Forget what the server confirmed for a read (its token and revisions), and with `dropData` what it read. */
  const unconfirm = (s: Subscription, dropData: boolean) => {
    s.token = undefined;
    s.revisions.clear();
    s.lastFullAt = 0;
    if (dropData) {
      s.has = false;
      s.data = undefined;
    }
  };
  /**
   * Runs one subscriber callback. A subscriber's own failure (its render threw, its error handler
   * threw) is its own: the others, the answer and the requests after it all stand. It is reported
   * as the page reports an uncaught error.
   */
  const guarded = (fn: () => void) => {
    try {
      fn();
    } catch (e) {
      const report = (globalThis as { reportError?: (e: unknown) => void }).reportError;
      if (typeof report === "function") report(e);
      else console.error(e);
    }
  };
  /** Tells every subscriber of `s` about `error`, each in its own guarded call. */
  const fail = (s: Subscription, error: SpacePressError) => {
    s.failed = error !== s.error;
    for (const to of [...s.subscribers]) guarded(() => to.onError?.(error));
  };
  const notFoundError = (kind?: string) =>
    new SpacePressError({ type: "about:blank", title: "Not found", status: 404, code: "not_found", detail: `No ${kind} row` });
  const effectiveData = (confirmed: unknown, key: string): unknown => {
    const list = overlaysByKey.get(key);
    if (!list || list.length === 0) return confirmed;
    return list.reduce((current, overlay) => (overlay.sid === askedAs ? overlay.apply(current) : current), confirmed);
  };
  const deliver = (s: Subscription, to: Subscriber) => {
    syncIdentity();
    if (s.sid !== askedAs) return;
    if (s.error) return guarded(() => to.onError?.(s.error!));
    if (!s.has) return;
    // A `get` of a row that is missing, or that this visitor may not read, is the API's 404.
    if (s.descriptor.op === "get" && s.data === null) return guarded(() => to.onError?.(notFoundError(s.descriptor.kind)));
    const data = effectiveData(s.data, s.key);
    guarded(() => to.onData(data));
  };
  const emit = (s: Subscription) => {
    for (const to of [...s.subscribers]) deliver(s, to);
  };
  /**
   * Arms the interval poll. It asks for every subscription, so other requests (a notice, a write,
   * a new subscriber) don't restart it: `restart` is only for a changed interval or state.
   */
  const reschedule = (restart = false) => {
    // An action or a global has no cheap "not modified": alone, it waits the longest gap.
    const every = live ? livePollMs : pollOpt === false ? false : [...subscriptions.values()].every((s) => s.run) ? bounds().max : gap;
    const off = subscriptions.size === 0 || every === false || hidden();
    if (off) {
      if (liveTimer !== null) clearTimeout(liveTimer);
      liveTimer = null;
      return;
    }
    // Jittered, so the tabs of a busy page don't all ask at once. A fixed interval is taken as given.
    const jitter = !live && typeof pollOpt === "number" ? 1 : 0.8 + Math.random() * 0.4;
    const due = Date.now() + Math.round(every * jitter);
    // An armed poll is kept unless this one would come sooner: other requests (a notice, a write,
    // a new subscriber) ask only for some reads, and must never push back the one that asks for all.
    if (liveTimer !== null && !restart && due >= liveAt) return;
    if (liveTimer !== null) clearTimeout(liveTimer);
    liveAt = due;
    liveTimer = setTimeout(() => {
      liveTimer = null;
      markDue((s) => !s.run || Date.now() - s.ranAt >= bounds().max * 0.8);
      void ask(true);
    }, due - Date.now());
  };
  /** Single `GET /_sync?topics=...` request for at most `MAX_SYNC_TOPICS` topics. */
  async function syncProbeChunk(names: string[], topicsMap: Record<string, number>, signal?: AbortSignal, retried = false): Promise<SyncAnswer> {
    const query = new URLSearchParams({ topics: names.map((t) => `${t}:${topicsMap[t] ?? 0}`).join(",") });
    // 304, 404 and 405 are answered before their body is read.
    const answer = await exchange("GET", `${API}/_sync`, { query, signal }, retried, (r) => r.status === 304 || r.status === 404 || r.status === 405);
    const { res, parsed, bearer, started } = answer;
    if (res.status === 304) {
      const revs = parseRevisionsHeader(res.headers?.get("x-spacepress-revisions")) ?? Object.fromEntries(names.map((t) => [t, topicsMap[t] ?? 0]));
      if (currentSid() === started) applyTopicRevisions(revs, false);
      return { status: 304, revisions: revs, changed: [] };
    }
    if (res.status === 404 || res.status === 405) {
      return { status: res.status, revisions: {}, changed: names };
    }
    if (!res.ok) {
      const error = toError(res, parsed);
      if (bearerExpired(error) && !answer.retried && bearer && (await refreshFor(bearer, started))) {
        return syncProbeChunk(names, topicsMap, signal, true);
      }
      throw error;
    }
    const data = isObject(parsed) && isObject(parsed.data) ? parsed.data : {};
    const revisions = isObject(data.revisions) ? (data.revisions as Record<string, number>) : {};
    const changed = Array.isArray(data.changed) ? data.changed.filter((c): c is string => typeof c === "string") : names;
    const poll = isObject(data.poll) ? (data.poll as PollHint) : undefined;
    if (currentSid() === started) applyTopicRevisions(revisions, false);
    return { status: res.status, revisions, changed, poll };
  }
  /** Lightweight `GET /_sync?topics=...` check returning `304` when unchanged or changed topics, chunked within the 32-topic server limit. */
  async function syncProbe(topicsMap: Record<string, number>, signal?: AbortSignal): Promise<SyncAnswer> {
    const names = Object.keys(topicsMap).sort();
    if (names.length === 0) return { status: 304, revisions: {}, changed: [] };
    if (names.length <= MAX_SYNC_TOPICS) return syncProbeChunk(names, topicsMap, signal);
    const revisions: Record<string, number> = {};
    const changed = new Set<string>();
    let poll: PollHint | undefined;
    let status = 304;
    for (let i = 0; i < names.length; i += MAX_SYNC_TOPICS) {
      const part = await syncProbeChunk(names.slice(i, i + MAX_SYNC_TOPICS), topicsMap, signal);
      if (part.status === 404 || part.status === 405) {
        return { status: part.status, revisions: {}, changed: names };
      }
      Object.assign(revisions, part.revisions);
      for (const topic of part.changed) changed.add(topic);
      if (part.poll) poll = part.poll;
      if (part.status !== 304) status = part.status;
    }
    return { status, revisions, changed: [...changed].sort(), ...(poll ? { poll } : {}) };
  }
  /** One answer applied to its subscription; true when the result changed. */
  const settle = (key: string, s: Subscription, result: unknown, request: number, batchRevisions?: Record<string, number>): boolean => {
    if (!isObject(result)) {
      fail(s, networkError("POST /_live: the answer has no result for this read"));
      return false;
    }
    if (result.pending === true) {
      // The server ran out of time for this request; ask again at once directly via `_live`.
      // No data came, so an optimistic update stays and `revisions` and `answered` are untouched.
      s.pendingRetry = true;
      s.due = askAgain = true;
      return false;
    }
    s.pendingRetry = false;
    if (isObject(result.error)) {
      unconfirm(s, false);
      const error = readError(result.error);
      if (error.status === 401 || error.status === 403 || error.status === 404) cacheEntries.delete(s.key);
      // A read that stays refused reports it once, not on every poll.
      const same = s.error !== undefined && s.error.status === error.status && s.error.code === error.code && s.error.detail === error.detail;
      s.error = error;
      if (!same || s.failed) emit(s);
      s.failed = false;
      return false;
    }
    // An answer with data (fresh, or "not modified" over what is held) holds every write committed
    // before its request was sent: advance confirmation and drop updates settled before then.
    s.answered = Math.max(s.answered, request);
    const existing = overlaysByKey.get(key);
    const beforeOverlays = existing?.length ?? 0;
    if (existing) {
      const remaining = existing.filter((o) => o.sid === s.sid && (o.after === null || request <= o.after));
      if (remaining.length === 0) overlaysByKey.delete(key);
      else overlaysByKey.set(key, remaining);
    }
    const dropped = (overlaysByKey.get(key)?.length ?? 0) !== beforeOverlays;
    if (typeof result.token === "string") s.token = result.token;
    const changed = result.changed === true;
    if (changed) {
      s.has = true;
      s.data = result.data;
    }
    if (batchRevisions) {
      for (const dep of s.deps) {
        const rev = batchRevisions[dep];
        if (typeof rev === "number" && Number.isInteger(rev) && rev >= 0) s.revisions.set(dep, rev);
        else s.revisions.delete(dep);
      }
    } else {
      s.revisions.clear();
    }
    const now = Date.now();
    if (changed || s.lastFullAt === 0 || now - s.lastFullAt >= SYNC_TRUST_MS) s.lastFullAt = now;
    if (s.has) touchCache(key, { descriptor: s.descriptor, deps: s.deps, data: s.data, token: s.token, sid: s.sid });
    const recovered = s.error !== undefined || s.failed;
    s.error = undefined;
    s.failed = false;
    if (changed || dropped || recovered) emit(s);
    return changed;
  };
  /** Asks an action or a global by running it. Apart from the batches, which a slow action must not hold up. */
  async function runRead(key: string, s: Subscription): Promise<void> {
    // One at a time, so an older answer never replaces a newer one: what comes due meanwhile runs after.
    if (s.running) return;
    s.running = true;
    s.due = false;
    s.ranAt = Date.now();
    const number = (s.sent = ++sent);
    const visitor = currentSid();
    const controller = new AbortController();
    inFlight.set(number, { controller, keys: new Set([key]) });
    const current = () => subscriptions.get(key) === s && currentSid() === visitor && !controller.signal.aborted;
    try {
      const data = await s.run!(controller.signal);
      if (current()) settle(key, s, { changed: !s.has || JSON.stringify(data) !== JSON.stringify(s.data), data }, number);
    } catch (e) {
      const error = asError(e);
      if (!current()) return;
      if (error.status >= 400 && error.status < 500) settle(key, s, { error: { ...error } }, number);
      else fail(s, error);
    } finally {
      inFlight.delete(number);
      s.running = false;
      if (s.due && subscriptions.get(key) === s && !hidden()) void runRead(key, s);
    }
  }
  async function ask(fromTimer = false): Promise<void> {
    if (!hidden()) {
      syncIdentity();
      for (const [key, s] of subscriptions) if (s.run && s.due) void runRead(key, s);
    }
    if (asking) {
      askAgain = true;
      if (!fromTimer) nonTimerKick = true;
      return;
    }
    asking = true;
    let timerPass = fromTimer;
    try {
      do {
        if (hidden()) return;
        askAgain = false;
        if (nonTimerKick) {
          timerPass = false;
          nonTimerKick = false;
        }
        // Another client on the same storage signed in or out: this one's reads are the old visitor's.
        syncIdentity();
        let due = [...subscriptions.entries()].filter(([, s]) => s.due && !s.run);
        if (due.length === 0) break;
        let changed = false;
        let failed = false;

        // Pressable / stateless PHP default: on timer polls, subscriptions whose cached rows match
        // known server topic revisions (and are within the counter trust window and not pending a
        // retry) run a lightweight `GET /_sync?topics=...` probe first. A `304 Not Modified` skips
        // `POST /_live` completely (<2 ms).
        if (timerPass && syncEnabled && syncSupported) {
          const now = Date.now();
          const probeDue: [string, Subscription][] = [];
          const directDue: [string, Subscription][] = [];
          for (const entry of due) {
            const s = entry[1];
            const eligible =
              // A page's edited text has no topic revision, so only `_live` can say that it is unchanged.
              s.descriptor.op !== "page" &&
              s.has &&
              !s.pendingRetry &&
              s.deps.size > 0 &&
              s.lastFullAt > 0 &&
              now - s.lastFullAt < SYNC_TRUST_MS &&
              !anyDep(s, (d) => !s.revisions.has(d) || topicRevisions.get(d) !== s.revisions.get(d));
            if (eligible) probeDue.push(entry);
            else directDue.push(entry);
          }
          if (probeDue.length > 0) {
            const probeTopics: Record<string, number> = {};
            for (const [, s] of probeDue) {
              s.due = false;
              for (const dep of s.deps) probeTopics[dep] = s.revisions.get(dep)!;
            }
            const visitor = currentSid();
            const controller = new AbortController();
            const probeNum = ++sent;
            inFlight.set(probeNum, { controller, keys: new Set(probeDue.map(([k]) => k)) });
            try {
              const probe = await syncProbe(probeTopics, controller.signal);
              if (currentSid() !== visitor) {
                due = [];
                askAgain = true;
              } else {
                adoptPoll(probe.poll);
                if (probe.status === 304 || probe.status === 200) {
                  // Keep only the subscriptions that changed (200) or were dirtied while the probe was
                  // out, or whose cached rows no longer match the probed and latest topic revisions.
                  const bumped = new Set(probe.status === 200 ? probe.changed : []);
                  const stillDue = probeDue.filter(
                    ([key, s]) =>
                      subscriptions.get(key) === s &&
                      (s.due || anyDep(s, (d) => bumped.has(d) || s.revisions.get(d) !== probeTopics[d] || topicRevisions.get(d) !== probeTopics[d])),
                  );
                  due = [...directDue, ...stillDue];
                  // What is held is current again: it replaces the failure reported since.
                  for (const entry of probeDue) {
                    const [key, s] = entry;
                    if (!s.failed || subscriptions.get(key) !== s || stillDue.includes(entry)) continue;
                    s.failed = false;
                    emit(s);
                  }
                } else if (probe.status === 404 || probe.status === 405) {
                  syncSupported = false;
                  due = [...directDue, ...probeDue];
                }
              }
            } catch (e) {
              if (controller.signal.aborted || currentSid() !== visitor) {
                due = [];
              } else if (e instanceof SpacePressError && (e.status === 401 || e.status === 403)) {
                // Fall through to POST /_live so authorization refusals are isolated per subscription.
                due = [...directDue, ...probeDue];
              } else {
                failed = true;
                const error = asError(e);
                for (const [key, s] of probeDue) if (subscriptions.get(key) === s) fail(s, error);
                due = directDue;
              }
            } finally {
              inFlight.delete(probeNum);
            }
          } else {
            due = directDue;
          }
        }

        for (const batch of batches(due)) {
          // The page can hide while awaiting the probe or an earlier batch. Shown marks every read due again.
          if (hidden()) return;
          const number = ++sent;
          const visitor = currentSid();
          const controller = new AbortController();
          inFlight.set(number, { controller, keys: new Set(batch.map(([k]) => k)) });
          for (const [, s] of batch) {
            s.due = false;
            s.sent = number;
          }
          try {
            const out = await request<{ results?: unknown[]; revisions?: Record<string, number>; poll?: PollHint }>("POST", `${API}/_live`, {
              json: { queries: batch.map(([, s]) => (s.token === undefined ? s.descriptor : { ...s.descriptor, token: s.token })) },
              signal: controller.signal,
            });
            // Sent as a visitor who has since signed in or out: the new visitor's request is already due.
            if (currentSid() !== visitor) continue;
            const batchRevisions = isObject(out.revisions) ? (out.revisions as Record<string, number>) : undefined;
            if (batchRevisions) applyTopicRevisions(batchRevisions, false);
            adoptPoll(out.poll);
            // A subscription ended, or ended and started again, while the request was out has no use for its answer.
            batch.forEach(([key, s], j) => {
              if (subscriptions.get(key) !== s) return;
              changed = settle(key, s, out.results?.[j], number, batchRevisions) || changed;
            });
          } catch (e) {
            if (controller.signal.aborted || currentSid() !== visitor) continue;
            failed = true;
            const error = asError(e);
            const refused = error.status === 401 || error.status === 403;
            for (const [key, s] of batch) {
              if (refused) cacheEntries.delete(key);
              if (subscriptions.get(key) !== s) continue;
              if (refused) {
                unconfirm(s, true);
                s.error = error;
              }
              fail(s, error);
            }
          } finally {
            inFlight.delete(number);
          }
        }
        // Back off while nothing changes, further while the server fails; start over after a change.
        const { min, max } = bounds();
        gap = failed ? Math.min(300_000, Math.max(gap, min) * 2) : changed ? min : Math.min(max, Math.max(gap, min) * 1.5);
        // Any follow-up iteration (pending retry, write during probe, identity change) runs `_live` directly.
        timerPass = false;
      } while (askAgain);
    } finally {
      asking = false;
      // The interval's own poll arms the next one; any other request may only bring it sooner.
      reschedule(fromTimer);
    }
  }
  /**
   * Requests of at most 20 reads and 30,000 bytes, under the endpoint's 20 and 32 KiB. A read too
   * large alone still goes alone, and the server answers it with its 413.
   */
  const utf8 = new TextEncoder();
  const batches = <T extends [string, Subscription]>(due: T[]): T[][] => {
    const out: T[][] = [];
    let batch: T[] = [];
    let size = 0;
    for (const entry of due) {
      const s = entry[1];
      // UTF-8 bytes, as the server counts its body, not UTF-16 characters.
      const bytes = utf8.encode(JSON.stringify(s.token === undefined ? s.descriptor : { ...s.descriptor, token: s.token })).length + 1;
      if (batch.length > 0 && (batch.length === 20 || size + bytes > 30_000)) {
        out.push(batch);
        batch = [];
        size = 0;
      }
      batch.push(entry);
      size += bytes;
    }
    if (batch.length > 0) out.push(batch);
    return out;
  };
  /** Ask soon: every subscription marked due in this turn travels in one request. */
  const kick = () => {
    if (kicked) return;
    kicked = true;
    queueMicrotask(() => {
      kicked = false;
      void ask();
    });
  };
  /** Whether a write to `collection` (undefined: an action's, which may write anything) can change a read `_live` doesn't answer: any can change an action's answer, only its own a global's. */
  const readsAgain = (s: Subscription, collection?: string) =>
    s.descriptor.op === "action" || (s.descriptor.op === "global" && (collection === undefined || collection === `global:${s.descriptor.id}`));
  /** A write through this client: the reads of that collection (or server-returned bumped topics) are asked for at once. */
  const wrote = <T>(run: (onRevisions: (revs: Record<string, number>) => void) => Promise<T>, collection?: string): Promise<T> => {
    let capturedRevs: Record<string, number> | null = null;
    return run((revs) => {
      capturedRevs = capturedRevs === null ? { ...revs } : { ...capturedRevs, ...revs };
    }).then((result) => {
      writes++;
      for (const s of subscriptions.values()) s.sentAtWrite = s.sent;
      if (subscriptions.size > 0) {
        const bumped = capturedRevs ? Object.keys(capturedRevs) : null;
        if (bumped !== null && bumped.length > 0) {
          const set = new Set(bumped);
          markDue(
            (s) =>
              readsAgain(s, collection) ||
              anyDep(s, (d) => set.has(d) || (collection === undefined && !topicRevisions.has(d))) ||
              (collection !== undefined && s.deps.has(collection)),
          );
        } else {
          markDue((s) => readsAgain(s, collection) || collection === undefined || s.deps.has(collection));
        }
        kick();
      }
      return result;
    });
  };
  /** A sign-in or sign-out: every subscription asks again, as the new visitor. */
  function identityChanged(): void {
    // Always invalidate prior-viewer cached entries, overlays, and snapshots even with zero active subscriptions.
    forget();
    if (subscriptions.size === 0) return;
    // Re-evaluate SSE transport for the new identity (tear down anonymous SSE after Bearer sign-in,
    // or open SSE after signing out of a Bearer session while subscriptions remain).
    syncTransport();
    if (!hidden()) kick();
  }
  const shown = () => {
    if (hidden()) {
      for (const { controller } of inFlight.values()) controller.abort();
      return reschedule(true);
    }
    gap = bounds().min;
    markDue(() => true);
    kick();
  };
  /** `pageshow`: only a page restored from the back/forward cache (`persisted`) needs to ask again. */
  const restored = (event: unknown) => {
    if ((event as { persisted?: boolean } | null)?.persisted === true) shown();
  };
  function subscribe(key: string, descriptor: ReadCall, deps: readonly string[], to: Subscriber, seed?: { token: string; data: unknown }, run?: Subscription["run"]): () => void {
    syncIdentity();
    let s = subscriptions.get(key);
    if (!s) {
      const entry = seed === undefined ? cacheEntries.get(key) : undefined;
      const cached = entry && entry.sid === askedAs ? entry : undefined;
      const hasInitial = seed !== undefined || cached !== undefined;
      s = {
        key,
        descriptor,
        deps: new Set(deps),
        has: hasInitial,
        data: seed !== undefined ? seed.data : cached?.data,
        token: seed !== undefined ? seed.token : cached?.token,
        due: true,
        pendingRetry: false,
        sid: askedAs,
        revisions: new Map(),
        lastFullAt: 0,
        subscribers: new Set(),
        sent: 0,
        answered: 0,
        sentAtWrite: 0,
        failed: false,
        run,
        running: false,
        ranAt: 0,
      };
      if (seed !== undefined) touchCache(key, { descriptor, deps: s.deps, data: seed.data, token: seed.token, sid: askedAs });
      subscriptions.set(key, s);
      if (subscriptions.size === 1) {
        // Shown again: a tab made visible, a prerendered page activated (speculation rules), or a page
        // restored from the back/forward cache, which may have been frozen for a long time.
        page()?.addEventListener?.("visibilitychange", shown);
        page()?.addEventListener?.("prerenderingchange", shown);
        (globalThis as Listens).addEventListener?.("pageshow", restored);
        const onStatus = () => {
          // Catch up on what changed while the transport was down; a hidden tab does so when shown.
          if (live) markDue(() => true);
          if (live && !hidden()) kick();
          reschedule(true);
        };
        statusListeners.add(onStatus);
        const stop = realtime.subscribe(null, (notice) => {
          markDue((sub) => notice === null || readsAgain(sub, "") || notice.changes.some((c) => sub.deps.has(c.collection)));
          if (!hidden()) kick(); // a hidden tab asks when it is shown again
        });
        stopNotices = () => {
          statusListeners.delete(onStatus);
          stop();
        };
      } else {
        sseRestart?.();
      }
    }
    const subscription = s;
    subscription.subscribers.add(to);
    // What an earlier subscriber or normalized cache already holds, at once.
    if (subscription.has || subscription.error) queueMicrotask(() => subscription.subscribers.has(to) && deliver(subscription, to));
    // A hidden tab (opened in the background, or prerendered) sends nothing: a seeded read already
    // shows its server-rendered answer, and an unseeded one has no one to show an answer to. Both
    // stay due, and the `shown` handler asks for them when the tab becomes visible.
    if (!hidden()) kick();
    return () => {
      subscription.subscribers.delete(to);
      if (subscription.subscribers.size > 0 || subscriptions.get(key) !== subscription) return;
      subscriptions.delete(key);
      if (!cacheEntries.has(key)) overlaysByKey.delete(key);
      abortUnsubscribed(key);
      if (subscriptions.size > 0) {
        sseRestart?.();
        return;
      }
      page()?.removeEventListener?.("visibilitychange", shown);
      page()?.removeEventListener?.("prerenderingchange", shown);
      (globalThis as Listens).removeEventListener?.("pageshow", restored);
      stopNotices?.();
      stopNotices = null;
      gap = bounds().min;
      reschedule(true);
    };
  }
  function optimistic(key: string, update: (current: unknown) => unknown): Handle {
    syncIdentity();
    const s = subscriptions.get(key);
    const cached = cacheEntries.get(key);
    const activeSid = askedAs;
    if (!(s && s.sid === activeSid) && !(cached && cached.sid === activeSid)) {
      return { settle() {}, rollback() {} };
    }
    const overlay: Overlay = { apply: update, after: null, sid: activeSid };
    const since = writes;
    let dropped = false;
    // Stored in `overlaysByKey` separately from confirmed `data`/`token`, so concurrent updates
    // roll back independently and survive unmount/remount transitions.
    const list = overlaysByKey.get(key);
    if (list) list.push(overlay);
    else overlaysByKey.set(key, [overlay]);
    const drop = () => {
      if (dropped) return;
      dropped = true;
      const cur = overlaysByKey.get(key);
      if (!cur || !cur.includes(overlay)) return;
      const next = cur.filter((o) => o !== overlay);
      if (next.length === 0) overlaysByKey.delete(key);
      else overlaysByKey.set(key, next);
      const liveSub = subscriptions.get(key);
      if (liveSub && liveSub.sid === activeSid && currentSid() === activeSid) emit(liveSub);
    };
    if (s && s.sid === activeSid) {
      try {
        emit(s);
      } catch (e) {
        drop();
        throw e;
      }
    }
    return {
      settle() {
        const cur = overlaysByKey.get(key);
        if (!cur || !cur.includes(overlay)) return;
        const liveSub = subscriptions.get(key);
        if (!liveSub || liveSub.sid !== activeSid) {
          // Inactive cache entry: keep the settled overlay until the next `/_live` read replaces it
          // with server-confirmed data.
          overlay.after = 0;
          return;
        }
        // Kept until an answer that holds the write arrives: one to a request sent after the write
        // returned (a write through this client), or else to one sent from now on.
        overlay.after = writes > since ? liveSub.sentAtWrite : liveSub.sent;
        if (liveSub.answered > overlay.after) return drop(); // that answer is already shown
        if (liveSub.sent > overlay.after) return; // it is on its way
        liveSub.due = true;
        kick();
      },
      rollback: drop,
    };
  }
  /** Resolve a `Query`, an `api.<kind>.list(...)` ref, or a raw key into its normalized cache key. */
  const resolveCacheKey = (target: CacheTarget): string | null => {
    if (typeof target === "string") return target;
    if (!target || typeof target !== "object") return null;
    if ("key" in target && typeof target.key === "string") return target.key;
    if ("__sp" in target && target.__sp === "query") {
      const args = liveArgs(target.args as Json | undefined);
      return stableStringify([target.kind, target.op, target.id ?? null, args]);
    }
    return null;
  };
  /** Read a query's current session-scoped cached state, preserving 404 for cached `get` misses. */
  const readCachedState = (key: string, descriptor?: ReadCall): CachedState => {
    syncIdentity();
    const s = subscriptions.get(key);
    const live = s && s.sid === askedAs ? s : undefined;
    if (live?.error) return { error: live.error };
    if (live && !live.has) return undefined;
    const entry = cacheEntries.get(key);
    const src = live ?? (entry && entry.sid === askedAs ? entry : undefined);
    if (!src) return undefined;
    const desc = descriptor ?? src.descriptor;
    if (desc.op === "get" && src.data === null) return { error: notFoundError(desc.kind) };
    return { has: true, data: effectiveData(src.data, key) };
  };
  const cache: ClientCache & { [CACHE_STATE]: (target: CacheTarget) => CachedState } = {
    get<T = unknown>(target: CacheTarget<T>): T | undefined {
      const key = resolveCacheKey(target);
      if (key === null) return undefined;
      const state = readCachedState(key);
      return state && "has" in state ? (state.data as T) : undefined;
    },
    set<T = unknown>(target: CacheTarget<T>, valueOrUpdater: T | ((current: T | undefined) => T)): Handle {
      const key = resolveCacheKey(target);
      if (key === null) return { settle() {}, rollback() {} };
      const updater = typeof valueOrUpdater === "function"
        ? (valueOrUpdater as (current: unknown) => unknown)
        : () => valueOrUpdater;
      return optimistic(key, updater);
    },
    optimistic<T = unknown>(target: CacheTarget<T>, update: (current: T) => T): Handle {
      const key = resolveCacheKey(target);
      if (key === null) return { settle() {}, rollback() {} };
      return optimistic(key, update as (current: unknown) => unknown);
    },
    updateKind(kind: string, update: (current: unknown, descriptor: { kind?: string; op: string; id?: string | number; args?: Record<string, unknown> }) => unknown) {
      syncIdentity();
      const handles: Handle[] = [];
      const rollback = () => {
        for (let i = handles.length - 1; i >= 0; i--) handles[i].rollback();
      };
      const seen = new Set<string>();
      try {
        for (const [key, s] of subscriptions.entries()) {
          if (s.sid === askedAs && (s.descriptor.kind === kind || s.deps.has(kind))) {
            seen.add(key);
            handles.push(optimistic(key, (current) => update(current, s.descriptor)));
          }
        }
        for (const [key, entry] of cacheEntries.entries()) {
          if (!seen.has(key) && entry.sid === askedAs && (entry.descriptor.kind === kind || entry.deps.has(kind))) {
            handles.push(optimistic(key, (current) => update(current, entry.descriptor)));
          }
        }
      } catch (e) {
        rollback();
        throw e;
      }
      return {
        settle() {
          for (const h of handles) h.settle();
        },
        rollback,
      };
    },
    invalidate(topics?: string | readonly string[]) {
      if (topics === undefined) {
        markDue(() => true);
      } else {
        markTopicsDue(typeof topics === "string" ? [topics] : topics);
      }
      if (subscriptions.size > 0 && !hidden()) kick();
    },
    revisions() {
      syncIdentity();
      return Object.fromEntries(topicRevisions.entries());
    },
    applyRevisions(revs: Record<string, number>) {
      syncIdentity();
      return applyTopicRevisions(revs, true);
    },
    async sync(topics?: Record<string, number>) {
      syncIdentity();
      const target = topics ?? subscribedTopics();
      const out = await syncProbe(target);
      if (out.status === 200 && out.changed.length > 0 && subscriptions.size > 0) {
        markTopicsDue(out.changed);
        if (!hidden()) kick();
      }
      return { status: out.status, revisions: out.revisions, changed: out.changed };
    },
    [CACHE_STATE](target: CacheTarget) {
      const key = resolveCacheKey(target);
      return key === null ? undefined : readCachedState(key);
    },
  };
  /** One answer to one read through `/_live`, for reads with no route of their own. */
  async function once<T>(descriptor: ReadCall): Promise<T> {
    const out = await request<{ results?: unknown[] }>("POST", `${API}/_live`, { json: { queries: [descriptor] } });
    const result = out.results?.[0];
    if (isObject(result) && isObject(result.error)) throw readError(result.error);
    if (!isObject(result) || !("data" in result)) throw networkError("POST /_live: the answer has no result");
    return result.data as T;
  }
  /**
   * `refuse`: why this read can't be subscribed to (it can still be awaited). `keyed`: arguments
   * that tell two reads apart without being sent with the subscription (a paginate's `offset`).
   * `own`: a subscription runs `run` again instead of asking `_live`. `started`: a request already out.
   */
  function query<T>(descriptor: ReadCall, deps: readonly string[], run: (signal?: AbortSignal) => Promise<T>, refuse?: string, keyed?: Json, own = false, started?: Promise<T>): Query<T> {
    // A page read is keyed apart from every kind read, whatever a kind is called.
    const key = stableStringify(descriptor.op === "page" ? ["page", descriptor.args.url, descriptor.args.region] : [descriptor.kind, descriptor.op, descriptor.id ?? null, descriptor.args ?? {}, ...(keyed ? [keyed] : [])]);
    // Unless `started`, nothing is sent until the read is awaited or subscribed to. A hook may take a
    // started read and never await it: its failure is the subscription's to report.
    started?.catch(() => {});
    const promise = () => (started ??= run());
    const read: Omit<Query<T>, typeof Symbol.toStringTag> & {
      [Symbol.toStringTag]: string;
      [QUERY_CACHE]: ClientCache;
      [QUERY_STATE]: () => CachedState;
    } = {
      key,
      then: (onFulfilled, onRejected) => promise().then(onFulfilled, onRejected),
      catch: (onRejected) => promise().catch(onRejected),
      finally: (onFinally) => promise().finally(onFinally),
      [Symbol.toStringTag]: "Query",
      subscribe: (onData, onError, seed) => {
        if (refuse !== undefined) throw new TypeError(refuse);
        return subscribe(key, descriptor, deps, { onData: onData as (data: unknown) => void, onError }, seed, own ? run : undefined);
      },
      optimistic: (update) => optimistic(key, update as (current: unknown) => unknown),
      [QUERY_CACHE]: cache,
      [QUERY_STATE]: () => readCachedState(key, descriptor),
    };
    return read as Query<T>;
  }

  /** A readonly ability of the app as a read. `now` runs it at once; else it runs when awaited or subscribed to. */
  const abilityQuery = (op: "action" | "global", name: string, input: Json, abilityName: string, annotations: Annotations, now = false) => {
    const run = (signal?: AbortSignal) => ability(abilityName, input, annotations, undefined, signal);
    return query({ op, id: name, args: input }, [], run, undefined, undefined, true, now ? run() : undefined);
  };

  /** A write's conditions (`_rev`, `takeover`) as ability input. */
  function conditions(options?: WriteConditions): Json {
    const out: Json = {};
    if (options?._rev !== undefined) out._rev = options._rev;
    if (options?.takeover) out.takeover = true;
    return out;
  }

  /** A patch with its write conditions taken out: `{ patch, _rev?, takeover? }` as the update ability takes it. */
  function patchInput(id: string | number, patch: unknown): Json {
    const { _rev, takeover, ...fields } = (isObject(patch) ? patch : {}) as Json & WriteConditions;
    return { id, patch: fields, ...conditions({ _rev, takeover }) };
  }

  const readonly: Annotations = { readonly: true, idempotent: true };
  const destructive: Annotations = { destructive: true };

  function collection(key: CollectionKey) {
    const desc: { path: string; ability?: string; revisions?: boolean; rev?: boolean; files?: readonly string[] } = SCHEMA.collections[key];
    // A schema generated before `rev` says only whether the kind keeps revisions.
    const hasRev = desc.rev ?? desc.revisions !== false;
    // The kind's own REST routes, for what has no ability: soft-delete restore and purge, a revision
    // diff, and every operation of a kind without abilities (a taxonomy).
    const path = `${API}/${seg(desc.path)}`;
    const one = (id: string | number) => `${path}/${seg(id)}`;
    const kind = desc.ability;
    const op = (suffix: string) => `${kind}-${suffix}`;
    const reads = (q: Json | undefined) => dependencies(key, q?.with, q?.where);
    // A read's input is the subscription's: `status` folded into `where`, `orderBy` as an object (liveArgs).
    const rows = async (q: Json | undefined) => (await ability<{ rows: unknown[] }>(op("list"), liveArgs(q), readonly)).rows;
    // At most 100 rows, as a subscribed list and the app API's lists answer (the ability allows 200).
    const capped = (q: Json | undefined) => (typeof q?.limit === "number" && q.limit > 100 ? { ...q, limit: 100 } : q);
    const list = (q?: Json) =>
      query({ kind: key, op: "list", args: liveArgs(q) }, reads(q), () => (kind === undefined ? request("GET", path, { query: listParams(q) }) : rows(capped(q))));
    const paginate = (q?: Json) => {
      if (q?.keyset !== undefined) {
        // Use the server's ID boundary for both one-shot reads and subscriptions.
        const descriptor: ReadCall = { kind: key, op: "paginate", args: liveArgs(q) };
        const error = keysetError(q);
        return query(descriptor, reads(q), () => error ? Promise.reject(error) : once(descriptor), error?.detail);
      }
      const run = async () => {
        if (kind === undefined) {
          const params = listParams(q);
          if (typeof q?.cursor === "string") params.set("cursor", q.cursor);
          return request("GET", path, { query: params, envelope: true });
        }
        // One row past the page says whether another follows; the cursor is the next page's offset.
        // A page's arguments are refused as the app API refuses them: 400 invalid_query.
        if (q?.limit !== undefined && !(Number.isInteger(q.limit) && (q.limit as number) >= 1)) throw invalidQuery("limit must be a positive integer", "/limit");
        if (q?.offset !== undefined && !(Number.isInteger(q.offset) && (q.offset as number) >= 0)) throw invalidQuery("offset must be a non-negative integer", "/offset");
        const limit = Math.min(typeof q?.limit === "number" ? q.limit : 50, 100);
        const offset = typeof q?.cursor === "string" ? decodeCursor(q.cursor) : typeof q?.offset === "number" ? q.offset : 0;
        const page = await rows({ ...(q ?? {}), cursor: undefined, offset, limit: limit + 1 });
        return { rows: page.slice(0, limit), cursor: page.length > limit ? encodeCursor(offset + limit) : null };
      };
      // A subscribed page is reached by `cursor`: the subscription's paginate takes no `offset`.
      return query({ kind: key, op: "paginate", args: liveArgs(q && { ...q, offset: undefined }) }, reads(q), run,
        typeof q?.offset === "number" ? "paginate({ offset }) can be awaited but not subscribed to: page by cursor" : undefined, typeof q?.offset === "number" ? { offset: q.offset } : undefined);
    };
    // A get reads only what it embeds and in which language.
    const getQuery = (q?: Json) => (q ? { with: q.with, locale: q.locale } : undefined);
    const stage = (id: string | number, patch: unknown) => ability(op("stage"), patchInput(id, patch));
    const staged = (id: string | number) => ability(op("staged-get"), { id }, readonly);
    const compare = (id: string | number) => ability(op("staged-compare"), { id }, readonly);
    const promote = (id: string | number, options?: { at?: string | null } & WriteConditions) =>
      wrote((onRevisions) => ability(op("staged-promote"), { id, ...(options && "at" in options ? { at: options.at } : {}), ...conditions(options) }, {}, onRevisions), key);
    const discard = (id: string | number, options?: WriteConditions) => ability(op("staged-discard"), { id, ...conditions(options) });
    const previewLink = (id: string | number, options?: { ttl?: number }) => ability<StagedPreview>(op("staged-preview"), { id, ...(options?.ttl !== undefined ? { ttl: options.ttl } : {}) });
    const preview = async (id: string | number, options?: { ttl?: number }) => {
      const link = await previewLink(id, options);
      return { ...link, url: link.url ?? link.api };
    };
    return {
      list,
      paginate,
      watch: (q: Json | undefined, onRows: (rows: unknown) => void, onError?: (error: SpacePressError) => void) => list(q).subscribe(onRows, onError),
      get: (id: string | number, q?: Json) => {
        const args = liveArgs(getQuery(q));
        return query({ kind: key, op: "get", id, args }, reads(q), () =>
          kind === undefined ? request("GET", one(id), { query: listParams(getQuery(q)) }) : ability(op("get"), { id, ...args }, readonly));
      },
      count: (q?: Json) => {
        const descriptor: ReadCall = { kind: key, op: "count", args: liveArgs(q ? { where: q.where, search: q.search, status: q.status, locale: q.locale } : undefined) };
        return query<number>(descriptor, dependencies(key, undefined, q?.where), () => once(descriptor));
      },
      create: (data: unknown) =>
        wrote((onRevisions) => (kind === undefined ? request("POST", path, { json: data, onRevisions }) : ability(op("create"), isObject(data) ? data : {}, {}, onRevisions)), key),
      update: async (id: string | number, patch: unknown, options?: RevisionConditions) => {
        const only = writeConditions(options, patch, hasRev);
        const { _rev, takeover, ...fields } = (isObject(patch) ? patch : {}) as Json;
        return wrote((onRevisions) => (kind === undefined ? request("PATCH", one(id), { json: isObject(patch) ? { ...patch, ...only } : patch, onRevisions }) : ability(op("update"), { id, patch: fields, ...only }, {}, onRevisions)), key);
      },
      delete: async (id: string | number, options?: RevisionConditions) => {
        const only = writeConditions(options, undefined, hasRev);
        // A DELETE has no body: its conditions travel in the query.
        const params = new URLSearchParams({ ...(only._rev !== undefined ? { _rev: only._rev } : {}), ...(only.takeover ? { takeover: "1" } : {}) });
        return wrote((onRevisions) => (kind === undefined ? request("DELETE", one(id), { query: params, onRevisions }) : ability(op("delete"), { id, ...only }, destructive, onRevisions)), key);
      },
      restore: (id: string | number) => wrote((onRevisions) => request("POST", `${one(id)}/restore`, { onRevisions }), key),
      purge: (id: string | number) => wrote((onRevisions) => request("DELETE", `${one(id)}/purge`, { onRevisions }), key),
      // Revisions on the app API's routes, which page them, guard a restore against stale reads and edit
      // locks, and read each one as this viewer may.
      revisions: {
        // Every revision, newest first: the API pages them ({ data, cursor }), this follows the cursor.
        list: async (id: string | number) => {
          const all: unknown[] = [];
          let cursor: string | null = null;
          do {
            const query = new URLSearchParams({ limit: "100" });
            if (cursor !== null) query.set("cursor", cursor);
            const page = await request<{ rows: unknown[]; cursor: string | null }>("GET", `${one(id)}/revisions`, { query, envelope: true });
            all.push(...page.rows);
            cursor = page.cursor;
          } while (cursor !== null);
          return all;
        },
        get: (id: string | number, rid: number) => request("GET", `${one(id)}/revisions/${seg(rid)}`),
        diff: (id: string | number, from: number, to: number) =>
          request("GET", `${one(id)}/revisions/diff`, { query: new URLSearchParams({ from: String(from), to: String(to) }) }),
        restore: async (id: string | number, rid: number, options?: RevisionConditions) => {
          const only = writeConditions(options, undefined, hasRev);
          const json = only._rev !== undefined || only.takeover ? only : undefined;
          return wrote((onRevisions) => request("POST", `${one(id)}/revisions/${seg(rid)}/restore`, { json, onRevisions }), key);
        },
        restoreFile: async (id: string | number, rid: number, field: string, options: RevisionConditions) => {
          const json = writeConditions(options, undefined, hasRev);
          if (!json._rev) throw invalidInput("Send the current row revision to restore a file", "/_rev");
          if (!field || field === "." || field === ".." || !desc.files?.includes(field)) throw invalidInput("Choose a file field on this row", "/field");
          return wrote((onRevisions) => request("POST", `${one(id)}/revisions/${seg(rid)}/restore/${seg(field)}`, { json, onRevisions }), key);
        },
      },
      stage,
      staged: Object.assign(staged, { get: staged, save: stage, diff: compare, promote, discard, preview }),
      compare,
      promote,
      discard,
      previewLink,
    };
  }

  /** Uploads to one of SpacePress's REST routes (abilities carry no files), all of them as the visitor who began. */
  const visitorUploads = (base: string, fields?: Record<string, string>) => {
    // Older workers ignore a new metadata field. A separate path makes them refuse the upload instead.
    const route = fields?.for === undefined ? base : base + "/attachment";
    const from = currentSid();
    /** Someone signed out stays that until the end, also when another write makes them a guest meanwhile. */
    let visitor = !held();
    const anonymous = visitor;
    const guest = () => anonymous && currentSid() === guestSid && guestFromSid === from;
    const send: SpacePressUploadSend = async ({ path, method, headers, body, signal }) => {
      if (currentSid() !== from && !guest()) throw authError(409, "session_changed", "Another sign-in or sign-out happened first");
      const answer = () => request<{ data?: unknown } | null>(method, route + path, { headers, form: body, signal, raw: true, anonymous: visitor }).then((a) => a?.data);
      try {
        return await answer();
      } catch (e) {
        if (hasAuthHeader || !(e instanceof SpacePressError)) throw e;
        if (!visitor && currentSid() === from && e.code === "session_changed" && (await auth.me())?.role === "guest") {
          // Begun in an earlier call, before this visitor became a guest: it is finished as it was begun.
          visitor = true;
          return answer();
        }
        if (!visitor || !guests || !bearerExpired(e)) throw e;
        // The bucket takes nobody signed out, so nothing was begun: the whole upload is the guest's.
        if (!held()) await startGuest(from).catch(() => undefined);
        if (!guest()) throw e;
        visitor = false;
        return answer();
      }
    };
    const run = async (attempt: () => Promise<unknown>, signal?: AbortSignal): Promise<unknown> => {
      // Whose session this is comes before the upload: not knowing it is no dropped connection.
      if (session && !held() && !hasAuthHeader) await session.ready(true, signal);
      return attempt().catch((e: unknown) => {
        throw e instanceof Error && !(e instanceof SpacePressError) && ["network", "outcome_unknown"].includes((e as { code?: string }).code ?? "")
          ? new SpacePressError({ type: "about:blank", title: "Network error", status: 0, code: (e as { code?: string }).code as string, detail: e.message })
          : e;
      });
    };
    return { send, run };
  };
  const upload = async (route: string, file: Blob, given: SpacePressUploadOptions, fields?: Record<string, string>) => {
    const opts = { ...given };
    const { send, run } = visitorUploads(route, fields);
    return run(() => sendFile(send, file, opts, fields), opts.signal);
  };
  const enter = turnstile(3);
  const uploadTask = <T>(route: string, file: Blob, given: SpacePressUploadTaskOptions, fields: Record<string, string> = {}): SpacePressUploadTask<T> => {
    const { send, run } = visitorUploads(route, fields);
    return steeredUpload<T>(send, file, given, fields, async (attempt, signal) => {
      const leave = await enter(signal);
      try {
        return await run(attempt, signal);
      } finally {
        leave();
      }
    });
  };
  const mediaFields = ({ alt, title }: { alt?: string; title?: string }) => ({ ...(alt !== undefined ? { alt } : {}), ...(title !== undefined ? { title } : {}) });
  const purposeFields = (opts: { for?: string }): Record<string, string> => (opts.for === undefined ? {} : { for: opts.for });
  const bucketRoute = (bucket: string) => `${API}/files/${seg(bucket)}`;

  /**
   * `input` as an action gets it: each file in it uploaded, and its reference in its place. `fields` maps the path of
   * each `f.upload()` input to its bucket. `used` lets the next call upload the same files again.
   */
  const withFiles = async (name: string, fields: Readonly<Record<string, string>>, input: Json, options?: ActionCallOptions): Promise<{ input: Json; used: () => void; anonymous: boolean }> => {
    // Read before anything is awaited: the caller may change its input once the call returns.
    const copy = JSON.parse(JSON.stringify(input)) as Json;
    const from = currentSid();
    let unowned = false;
    const sent: [Blob, string][] = [];
    const waits: Promise<void>[] = [];
    const attach = async (value: unknown, bucket: string, purpose: string): Promise<unknown> => {
      let file = (typeof value === "string" ? { ref: value } : value) as { ref?: string; ownerId?: number | null };
      if (value instanceof Blob) {
        // A guest's earlier upload can be from before they were one.
        const keys = (from === guestSid && guestFromNobody ? [guestFromSid, from] : [from]).map((sid) => `${clientKey} ${sid} ${purpose}`);
        const key = keys.find((one) => uploadSent(value, one)) ?? `${clientKey} ${from} ${purpose}`;
        sent.push([value, key]);
        const task = uploadOnce(value, key, () => uploadTask<PrivateFile>(bucketRoute(bucket), value, {}, { for: purpose }));
        options?.uploads?.add(task);
        file = await task.result;
      }
      if (typeof file?.ref !== "string" || !file.ref.trim()) throw authError(422, "invalid_file_ref", `Pass a File, or a file uploaded with { for: "${purpose}" }`);
      // FileInput signs id.owner.signature. Owner 0 selects the signed-out request even for a bare ref.
      unowned ||= file.ownerId === null || /^[1-9]\d*\.0\./.test(file.ref);
      return file.ref;
    };
    const walk = (from: unknown, to: unknown, [key, ...rest]: string[], bucket: string, purpose: string, pointer: string): void => {
      if (Array.isArray(from) && Array.isArray(to)) return from.forEach((item, i) => walk(item, to[i], [key, ...rest], bucket, purpose, `${pointer}/${i}`));
      if (!isObject(from) || !isObject(to) || from[key] === undefined || from[key] === null) return;
      const at = `${pointer}/${key}`;
      const value = from[key];
      if (rest.length > 0) return walk(value, to[key], rest, bucket, purpose, at);
      waits.push(attach(value, bucket, purpose).then((ref) => void (to[key] = ref), (e: unknown) => {
        throw e instanceof SpacePressError ? new SpacePressError({ type: e.type, title: e.title, status: e.status, code: e.code, detail: e.detail, pointer: at }) : e;
      }));
    };
    for (const [path, bucket] of Object.entries(fields)) walk(input, copy, path.split("."), bucket, `${name}.${path}`, "");
    await Promise.all(waits);
    // Another write made this visitor a guest since: the files are still the signed-out visitor's, so the action is too.
    const anonymous = unowned && guestFromNobody && guestSid !== "" && currentSid() === guestSid && [guestSid, guestFromSid].includes(from);
    return { input: copy, anonymous, used: () => sent.forEach(([file, key]) => uploadUsed(file, key)) };
  };

  const client: Json = {
    // Media on the app API's routes, which read each item as WordPress lets this viewer see it
    // (an attachment of a draft only for those who may read the draft).
    media: {
      list: async (q?: Json) => {
        const query = listParams(q);
        const mime = typeof q?.mime === "string" ? q.mime : "";
        const family = /^(image|video|audio|text|application)(?:\/\*)?$/.exec(mime)?.[1];
        if (family !== undefined) query.set("media_type", family);
        else if (mime !== "") query.set("mime_type", mime);
        const rows = await request<{ mime?: string }[]>("GET", `${API}/media`, { query });
        // Core drops a type it doesn't accept uploads of from the filter, and answers every type.
        return family === undefined && mime !== "" ? rows.filter((row) => row.mime === mime) : rows;
      },
      get: (id: number) => request("GET", `${API}/media/${seg(id)}`),
      upload: (file: Blob, opts: { alt?: string; title?: string } & SpacePressUploadOptions = {}) => upload(`${API}/media`, file, opts, mediaFields(opts)),
      uploadTask: (file: Blob, opts: { alt?: string; title?: string } & SpacePressUploadTaskOptions = {}) => uploadTask(`${API}/media`, file, opts, mediaFields(opts)),
      update: (id: number, patch: unknown) => request("PATCH", `${API}/media/${seg(id)}`, { json: patch }),
      delete: (id: number) => request("DELETE", `${API}/media/${seg(id)}`),
    },
    files: Object.fromEntries(
      SCHEMA.buckets.map((bucket: string) => [
        bucket,
        {
          upload: (file: Blob, opts: SpacePressUploadOptions & { for?: string } = {}) => upload(bucketRoute(bucket), file, opts, purposeFields(opts)),
          uploadTask: (file: Blob, opts: SpacePressUploadTaskOptions & { for?: string } = {}) => uploadTask(bucketRoute(bucket), file, opts, purposeFields(opts)),
          // A list closes over this client. Only equivalent destinations and transports may
          // share it across renders. Keep clients with their own credentials isolated.
          [UPLOADS]: {
            route: JSON.stringify([root, api, bucket, options.url === undefined, session !== null]),
            transport: options.headers || options.auth || options.nonce !== undefined ? clientKey : options.fetch,
          },
          uploads: (opts: { for?: string } = {}) => uploadList((file) => uploadTask(bucketRoute(bucket), file, {}, purposeFields(opts))),
          get: (id: number) => request("GET", `${bucketRoute(bucket)}/${seg(id)}`),
          delete: (id: number) => request("DELETE", `${bucketRoute(bucket)}/${seg(id)}`),
        },
      ]),
    ),
    actions: Object.fromEntries(
      // An action may write any kind: every subscribed read is asked for once it returns.
      SCHEMA.actions.map((name: string) => {
        type Meta = { ability: string; files?: Readonly<Record<string, string>> } & Annotations;
        const meta: Meta = (SCHEMA.abilities.actions as Record<string, Meta>)[name];
        const { files } = meta;
        const send = (input: Json, anonymous = false) => wrote((onRevisions) => ability(meta.ability, input, meta, onRevisions, undefined, anonymous));
        const run = async (input?: unknown, options?: ActionCallOptions) => {
          const given = isObject(input) ? input : {};
          if (files === undefined) return send(given);
          const ready = await withFiles(name, files, given, options);
          try {
            const result = await send(ready.input, ready.anonymous);
            ready.used();
            return result;
          } catch (e) {
            // The stored file is gone or too old: the next call sends it again.
            if (e instanceof SpacePressError && e.code === "invalid_file_ref") ready.used();
            throw e;
          }
        };
        // A query action is also a read, which `useLive(api.<name>(input))` subscribes to.
        const read = (input?: unknown) => abilityQuery("action", name, isObject(input) ? input : {}, meta.ability, meta);
        return [name, Object.assign(run, meta.readonly ? { [READ]: read } : {}, files !== undefined ? { [UPLOADS]: () => uploadList() } : {})];
      }),
    ),
    globals: Object.fromEntries(
      SCHEMA.globals.map((name: string) => {
        const k: string = (SCHEMA.abilities.globals as Record<string, string>)[name];
        const get = (now: boolean) => abilityQuery("global", name, {}, `global-${k}-get`, readonly, now);
        return [name, {
          get: Object.assign(() => get(true), { [READ]: () => get(false) }),
          update: (patch: unknown) => wrote((onRevisions) => ability(`global-${k}-update`, isObject(patch) ? patch : {}, {}, onRevisions), `global:${name}`),
        }];
      }),
    ),
    auth,
    cache,
    schema: () => request("GET", API),
  };
  for (const key of Object.keys(SCHEMA.collections)) client[key] = collection(key as CollectionKey);
  hubs.set(client, realtime);
  pageReads.set(client, (url, region, deps) => query<{ html: string; kinds: string[] }>({ op: "page", args: { url, region } }, deps, () => once({ op: "page", args: { url, region } })));
  return client as unknown as Client;
}

type Hub = { subscribe(collections: readonly string[] | null, onChange: (notice: ChangeNotice | null) => void): () => void };
const hubs = new WeakMap<object, Hub>();
const pageReads = new WeakMap<object, (url: string, region: string, deps: readonly string[]) => Query<{ html: string; kinds: string[] }>>();
const QUERY_CACHE = Symbol.for("sp/queryCache");
const QUERY_STATE = Symbol.for("sp/queryState");
const CACHE_STATE = Symbol.for("sp/cacheState");
/** On a function that asks at once (a query action, a global's `get`): the same read, not sent yet. A hook calls it on every render. */
const READ = Symbol.for("sp/read");
/** On an action with `f.upload()` inputs: makes the list that shows their uploads, which a hook passes with each call. On a bucket: its upload destination and transport. */
const UPLOADS = Symbol.for("sp/uploads");

/**
 * @internal SpacePress's own `<Live>` regions only; not part of the client's API. One region of one of
 * this site's pages as a read: `{ html, kinds }`, kept current like any other subscription (the
 * same batch, polling and notices). `deps` are the kinds the server said the region read: a notice
 * or a write through `client` for one of them asks again at once.
 */
export function pageRead(client: Client, url: string, region: string, deps: readonly string[]): Query<{ html: string; kinds: string[] }> {
  const read = pageReads.get(client) ?? (() => {
    throw new TypeError("pageRead() needs a client from createClient()");
  })();
  return read(url, region, deps);
}

/**
 * Runs `read` now and again whenever one of `collections` (schema keys) changes, while `client`'s
 * transport is live, or on its polling interval otherwise. For reads a `subscribe` can't express:
 * an action's result, a global. Returns a function that stops watching.
 */
export function watch<T>(
  client: Client,
  collections: readonly CollectionKey[],
  read: () => Promise<T>,
  onResult: (value: T) => void,
  onError?: (error: SpacePressError) => void,
): () => void {
  const hub = hubs.get(client) ?? (() => {
    throw new TypeError("watch() needs a client from createClient()");
  })();
  return watchWith(hub, collections, read, onResult, onError);
}

function watchWith<T>(hub: Hub, collections: readonly string[], read: () => Promise<T>, onResult: (value: T) => void, onError?: (error: SpacePressError) => void): () => void {
  // Coalesced: one read in flight; changes during it schedule exactly one more.
  let stopped = false;
  let running = false;
  let again = false;
  const refresh = async (): Promise<void> => {
    if (running) {
      again = true;
      return;
    }
    running = true;
    try {
      do {
        again = false;
        try {
          const value = await read();
          if (!stopped) onResult(value);
        } catch (e) {
          if (!stopped) onError?.(asError(e));
        }
      } while (again && !stopped);
    } finally {
      running = false;
    }
  };
  const unsubscribe = hub.subscribe(collections, () => void refresh());
  void refresh();
  return () => {
    stopped = true;
    unsubscribe();
  };
}

/** The collection and every collection its `with` loads: a change to any of them refreshes the read. */
function dependencies(key: string, w: unknown, where?: unknown, seen = new Set<string>()): string[] {
  seen.add(key);
  const relations: Record<string, { collection?: string }> = (SCHEMA.collections as Record<string, { relations?: Record<string, { collection?: string }> }>)[key]?.relations ?? {};
  if (isObject(w)) {
    for (const [name, v] of Object.entries(w)) {
      const target = relations[name]?.collection;
      if (!v || typeof target !== "string") continue;
      dependencies(target, isObject(v) ? v.with : undefined, isObject(v) ? v.where : undefined, seen);
    }
  }
  // A filter through a relation (`{ author: { name: "x" } }`, under AND, OR or NOT too) reads that kind.
  const filter = (f: unknown) => {
    if (Array.isArray(f)) return f.forEach(filter);
    if (!isObject(f)) return;
    for (const [name, v] of Object.entries(f)) {
      if (name === "AND" || name === "OR" || name === "NOT") filter(v);
      // `{ rel: { ... } }` filters the related rows; `{ rel: [] }` asks for rows with none of them.
      else if (typeof relations[name]?.collection === "string" && (isObject(v) || (Array.isArray(v) && v.length === 0))) dependencies(relations[name]!.collection!, undefined, isObject(v) ? v : undefined, seen);
    }
  };
  filter(where);
  return [...seen];
}

/** WordPress's error codes as the client's: the status and code callers already handle. */
function wordPressError(wpCode: string, message: string, givenStatus: number, body: Json, data: Json): SpacePressError {
  // SpacePress's own errors travel through core as `sp_<code>`, with their status and pointer.
  let code = wpCode.startsWith("sp_") ? wpCode.slice(3) : wpCode;
  let status = givenStatus;
  switch (code) {
    // Core answers 401 to a caller it doesn't know and 403 to one it does (rest_authorization_required_code).
    case "ability_permission_denied":
    case "ability_invalid_permissions":
    case "rest_ability_cannot_execute":
    case "rest_forbidden":
    case "rest_cannot_create":
    case "rest_cannot_edit":
    case "rest_cannot_delete":
    case "rest_cannot_read":
      code = status === 401 ? "unauthenticated" : "forbidden";
      status = code === "unauthenticated" ? 401 : 403;
      break;
    case "ability_invalid_input":
    case "rest_invalid_param":
    case "rest_missing_callback_param":
      code = "invalid_input";
      status = status && status !== 400 ? status : 422;
      break;
    case "rest_ability_not_found":
    case "rest_no_route":
    case "rest_post_invalid_id":
      code = "not_found";
      status = 404;
      break;
    case "rest_ability_invalid_method":
    case "rest_no_route_method":
      code = "method_not_allowed";
      status = 405;
      break;
    case "rest_cookie_invalid_nonce":
      code = "forbidden";
      status = 403;
      break;
    default:
      if (code === "") code = status ? "http_error" : "error";
  }
  const pointer = typeof data.pointer === "string" ? data.pointer : typeof body.pointer === "string" ? body.pointer : undefined;
  let title = typeof body.title === "string" ? body.title : typeof data.title === "string" ? data.title : undefined;
  // Core adds status-only data to permission errors, moving the original data into additional_data.
  if (title === undefined && Array.isArray(body.additional_data)) {
    title = body.additional_data.find((entry: unknown): entry is { title: string } => isObject(entry) && typeof entry.title === "string")?.title;
  }
  return new SpacePressError({
    type: typeof body.type === "string" ? body.type : "about:blank",
    title: title ?? code,
    status: status || 500,
    code,
    detail: message,
    ...(pointer !== undefined ? { pointer } : {}),
  });
}

/** Problem documents map field by field; WordPress core errors (`{ code, message, data: { status } }`) are mapped onto the same shape. */
/** A `/_live` read's own refusal (`result.error`), with its status when it is an error status. */
function readError(error: Json): SpacePressError {
  return toError(new Response(null, { status: typeof error.status === "number" && error.status >= 400 ? error.status : 500 }), error);
}

function toError(res: Response, body: unknown): SpacePressError {
  // A WordPress error (`{ code, message, data }`, no `detail`): core's codes as the client's.
  if (isObject(body) && typeof body.code === "string" && typeof body.detail !== "string" && typeof body.message === "string") {
    const data = isObject(body.data) ? body.data : {};
    return wordPressError(body.code, body.message, typeof data.status === "number" ? data.status : res.status, body, data);
  }
  if (isObject(body) && typeof body.code === "string") {
    const detail = typeof body.detail === "string" ? body.detail : typeof body.message === "string" ? body.message : res.statusText;
    return new SpacePressError({
      type: typeof body.type === "string" ? body.type : "about:blank",
      title: typeof body.title === "string" ? body.title : res.statusText || `HTTP ${res.status}`,
      status: typeof body.status === "number" ? body.status : res.status,
      code: body.code,
      detail,
      ...(typeof body.pointer === "string" ? { pointer: body.pointer } : {}),
    });
  }
  return new SpacePressError({
    type: "about:blank",
    title: res.statusText || `HTTP ${res.status}`,
    status: res.status,
    code: "http_error",
    detail: `HTTP ${res.status}`,
  });
}
