// @spacepress/client: typed fetch client SDK for SpacePress sites (browser, Node, Bun, Deno).
// Supports WordPress Abilities execution (`/wp-json/wp-abilities/v1/abilities/<app>/<name>/run`)
// alongside the SpacePress REST API (`/wp-json/spacepress/v1/*`).

export interface Problem {
  type: string;
  title: string;
  status: number;
  code: string;
  detail: string;
  pointer?: string;
}

export declare class SpacePressError extends Error {
  readonly status: number;
  readonly code: string;
  readonly type: string;
  readonly title: string;
  readonly detail: string;
  readonly pointer?: string;
  constructor(problem: Problem);
}

export interface ChangeNotice {
  id: string;
  at: string;
  changes: { collection: string; ops: ("create" | "update" | "delete")[]; ids: number[] | null }[];
}

export interface RealtimeTransport {
  connect(onNotice: (notice: ChangeNotice) => void, onStatus?: (status: "connecting" | "live" | "offline") => void): () => void;
}

export interface EventSourceLike {
  readonly readyState: number;
  addEventListener(type: string, listener: (event: { data?: string; lastEventId?: string }) => void): void;
  removeEventListener?(type: string, listener: (event: { data?: string; lastEventId?: string }) => void): void;
  close(): void;
}

export interface RealtimeOptions {
  transport?: RealtimeTransport | false;
  pollMs?: number | false | { min?: number; max?: number };
  livePollMs?: number | false;
  sync?: boolean;
  sse?: boolean;
  EventSource?: new (url: string, init?: { withCredentials?: boolean }) => EventSourceLike;
}

export type CacheTarget<T = unknown> =
  | Query<T>
  | { readonly __sp: "query"; readonly kind: string; readonly op: "list" | "get" | "count" | "paginate"; readonly id?: string | number; readonly args?: Record<string, unknown> }
  | string;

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

export declare function registerRealtimeTransport(transport: RealtimeTransport): void;

export interface AuthOptions {
  storage?: "memory" | "session";
  clientId?: string;
  redirectUri?: string;
  /** What to ask the issuer for: `profile` and `email`, beside `openid`. Default: both. */
  scopes?: string[];
  /** A write refused as unauthenticated while signed out starts a guest session and is retried once. */
  guests?: boolean;
  /** Another name for `guests`. */
  autoGuest?: boolean;
  /** The SpacePress Identity issuer. Default: the one the site names. */
  issuer?: string;
}

export interface ClientOptions {
  url?: string;
  api?: string;
  nonce?: string;
  wordpress?: boolean;
  headers?: Record<string, string>;
  fetch?: typeof globalThis.fetch;
  auth?: AuthOptions;
  realtime?: RealtimeOptions;
}

export interface Query<T> extends Promise<T> {
  readonly key: string;
  subscribe(
    onData: (value: T) => void,
    onError?: (error: SpacePressError) => void,
    seed?: { token: string; data: T },
  ): () => void;
  optimistic(update: (current: T) => T): { settle(): void; rollback(): void };
}

export interface Session {
  user: { id: number; name?: string; email?: string; role: string } | null;
  authenticated: boolean;
  guest: boolean;
  scopes?: string[];
  expiresAt?: string;
}

export interface AuthClient {
  me(): Promise<Session>;
  guest(): Promise<Session>;
  /**
   * Leaves for the issuer. `provider` goes straight to one of its sign-in providers; one the site
   * doesn't offer shows the issuer's own screen. `redirectUri` must be registered like the client's.
   */
  signIn(options?: { provider?: string; redirectUri?: string; returnTo?: string }): Promise<void>;
  /** `url`: the address with the issuer's answer, when it isn't the page's own. */
  handleCallback(url?: string): Promise<Session>;
  signOut(): Promise<void>;
  /** Calls `listener` after each sign-in, and with null after a sign-out. Returns a function that stops it. */
  onChange(listener: (session: Session | null) => void): () => void;
}

/** How an upload is sent. It continues after a dropped connection and stores the file once. */
export interface UploadOptions {
  /** Default: the `File`'s own name. */
  filename?: string;
  /** Names this upload: 22 to 64 random letters, digits, `-` or `_`. The same call with the same id continues it later, also after a page reload. */
  uploadId?: string;
  /** Stops the upload; the promise rejects with the signal's reason. */
  signal?: AbortSignal;
  /** Bytes the site has so far. Moves once per part. */
  onProgress?: (progress: { loaded: number; total: number }) => void;
}

export interface UploadRequest {
  /** Below the bucket's or the media library's route: `""`, `/tus` or `/tus/<id>`. */
  path: string;
  method: string;
  headers?: Record<string, string>;
  body?: FormData | ArrayBuffer;
  signal?: AbortSignal;
}

/** Sends one request, resolves to its `data`, and rejects a refused one with an error that has `status` and `code`. */
export type UploadSend = (request: UploadRequest) => Promise<unknown>;

/** An `UploadSend` over a `fetch` of your own; `url` is the bucket's or the media library's REST route. */
export declare function uploadRequests(url: string, send?: typeof fetch): UploadSend;

/** The upload `client.files.<bucket>.upload()` makes, for a client of your own. `fields` are extra text fields (`alt`). */
export declare function sendFile(send: UploadSend, file: Blob, options?: UploadOptions, fields?: Record<string, string>): Promise<unknown>;

/** `sendFile` as a task, over a `send` of your own. */
export declare function uploadTask<T = unknown>(send: UploadSend, file: Blob, options?: UploadTaskOptions, fields?: Record<string, string>): UploadTask<T>;

/** Uploads to show together. `begin` starts one: `(file) => client.files.attachments.uploadTask(file)`. */
export declare function uploadList<T = unknown>(begin?: (file: Blob) => UploadTask<T>): UploadList<T>;

export type UploadPhase = "uploading" | "paused" | "failed" | "cancelling" | "cancelled" | "stored";

/** One upload now. Plain data, and a new object after every change. */
export interface UploadState<T = UploadedFile> {
  /** The upload's `uploadId`, which a list's methods take. */
  readonly uploadId: string;
  readonly name: string;
  readonly type: string;
  /** Bytes the site has. Moves once per part. */
  readonly loaded: number;
  readonly total: number;
  /**
   * `stored` is the only one that says the site has the file. `cancelling` is a cancelled upload whose last bytes were
   * already sent: the site is asked whether it stored the file.
   */
  readonly phase: UploadPhase;
  /** The stored file. */
  readonly file: T | undefined;
  /** Why it `failed`. On a `cancelled` one, `outcome_unknown`: the site may have stored it and could not be asked. */
  readonly error: { readonly code?: string; readonly message: string } | undefined;
}

export type UploadTaskOptions = Omit<UploadOptions, "signal" | "onProgress">;

/** An upload that has begun. `getSnapshot` and `subscribe` fit `useSyncExternalStore`, a Svelte store or a signal. */
export interface UploadTask<T = UploadedFile> {
  readonly uploadId: string;
  getSnapshot(): UploadState<T>;
  subscribe(listener: () => void): () => void;
  /** Stops sending. The site keeps the parts for a day. */
  pause(): void;
  resume(): void;
  /** Continues a failed upload from the bytes the site has. */
  retry(): void;
  /** Ends the upload. A file that is stored already stays, and the upload is `stored`. */
  cancel(): Promise<void>;
  /** The stored file. Rejects when the upload fails or is cancelled; read it again after `retry()`. */
  readonly result: Promise<T>;
}

export interface UploadListState<T = UploadedFile> {
  /** In the order they were started. */
  readonly files: readonly UploadState<T>[];
  /** Bytes of them all, without the cancelled ones. */
  readonly loaded: number;
  readonly total: number;
  /** Whether one is still being sent. A paused or failed one is not. */
  readonly pending: boolean;
}

/** Steers uploads together. A method that takes an `uploadId` means all of them without one. */
export interface UploadList<T = UploadedFile> {
  getSnapshot(): UploadListState<T>;
  subscribe(listener: () => void): () => void;
  /** Uploads one file or several, such as `input.files`. Resolves to the stored files; `files` shows each one too. */
  start(files: Blob | Iterable<Blob> | ArrayLike<Blob> | null | undefined): Promise<T[]>;
  add(task: UploadTask<T>): void;
  pause(uploadId?: string): void;
  resume(uploadId?: string): void;
  retry(uploadId?: string): void;
  cancel(uploadId?: string): void;
  /** Takes uploads off the list, and cancels the ones that are not stored. */
  remove(uploadId?: string): void;
  /** Takes the uploads off the list that are over: stored, failed or cancelled. */
  clear(): void;
}

/** What `useUpload()` returns. */
export type Uploads<T = UploadedFile> = UploadListState<T> & Omit<UploadList<T>, "getSnapshot" | "subscribe" | "add">;

/** A stored private file. */
export interface UploadedFile {
  id: number;
  bucket: string;
  filename: string;
  mime: string;
  size: number;
  sha256?: string | null;
  ownerId: number | null;
  createdAt: string;
  url: string;
  /** Of a file uploaded with `for`: what that action's input takes. */
  ref?: string;
}

export interface UploadPurpose {
  /**
   * The `f.upload()` input of a mutation this file is for, as `action.field` (`items.photo` below a group or repeater).
   * The stored file then has a `ref`, which only that input takes, from the same visitor.
   */
  for?: string;
}

/** Whether an action's input takes a file, at any depth an input can have. */
export type TakesFile<T> = true extends FileIn<T> ? true : false;
type FileIn<T, Depth extends unknown[] = []> = Depth["length"] extends 8 ? false
  : T extends Blob ? true
  : T extends readonly (infer Item)[] ? FileIn<Item, [...Depth, 0]>
  : T extends object ? { [K in keyof T]-?: FileIn<NonNullable<T[K]>, [...Depth, 0]> }[keyof T]
  : false;

/** The second argument of an action with `f.upload()` inputs: shows the uploads of the files in its input. */
export interface ActionCallOptions {
  uploads?: { add(task: UploadTask): void };
}

export interface MediaClient {
  /** `mime`: a type (`image/png`), or every type of a family (`image/*`). */
  list(query?: { mime?: string; search?: string; limit?: number; offset?: number }): Promise<unknown[]>;
  get(id: number): Promise<unknown>;
  upload(file: Blob, options?: UploadOptions & { alt?: string; title?: string }): Promise<unknown>;
  uploadTask(file: Blob, options?: UploadTaskOptions & { alt?: string; title?: string }): UploadTask<unknown>;
  delete(id: number): Promise<{ deleted: true; id: number }>;
}

export interface FileBucketClient {
  upload(file: Blob, options?: UploadOptions & UploadPurpose): Promise<UploadedFile>;
  /** The same upload as a task: progress to subscribe to, `pause`, `resume`, `retry` and `cancel`. */
  uploadTask(file: Blob, options?: UploadTaskOptions & UploadPurpose): UploadTask;
  /** A list to start uploads in, and to show and steer them together. */
  uploads(options?: UploadPurpose): UploadList;
  get(id: number): Promise<unknown>;
  url(id: number): string;
  delete(id: number): Promise<{ deleted: true; id: number }>;
}

export interface SchemaDescriptor {
  readonly name: string;
  readonly app: string;
  readonly abilities: {
    readonly collections?: Record<string, unknown>;
    readonly actions: Record<string, { readonly ability: string; readonly readonly?: boolean; readonly destructive?: boolean; readonly idempotent?: boolean; readonly files?: Readonly<Record<string, string>> }>;
    readonly globals: Record<string, string>;
  };
  readonly collections: Record<string, {
    readonly path: string;
    readonly ability?: string;
    readonly primaryKey?: string;
    readonly drafts?: boolean;
    readonly localized?: boolean;
    readonly revisions?: boolean;
    /** Whether the kind's rows carry a `_rev`, which an update, delete or revision restore can be made conditional on. */
    readonly rev?: boolean;
    readonly media?: readonly string[];
    readonly mediaList?: readonly string[];
    readonly files?: readonly string[];
    readonly relations?: Record<string, { readonly kind: "one" | "many"; readonly collection: string; readonly optional?: boolean }>;
  }>;
  readonly globals: readonly string[];
  readonly actions: readonly string[];
  readonly buckets: readonly string[];
}

type ListQuery<TFilter, TOrder, TWith> = {
  where?: TFilter;
  orderBy?: TOrder;
  limit?: number;
  offset?: number;
  search?: string;
  with?: TWith;
  deleted?: "exclude" | "include" | "only";
  status?: string;
  locale?: string;
};

type PageOptions = { cursor?: string | null } & (
  | { keyset?: never }
  | { keyset: "asc" | "desc"; orderBy?: never; offset?: never; deleted?: never }
);

/**
 * A write's conditions. `ifMatch` is the row's `_rev`, as a read returned it: the write is refused with
 * a 409 `stale_revision` when the row changed since. `_rev` is another name for it, and `takeover` takes
 * over another user's edit lock. A condition that can't be checked refuses the write before it is sent.
 */
export interface WriteConditions {
  ifMatch?: string;
  _rev?: string;
  takeover?: boolean;
  /** @deprecated SpacePress compares revisions, not dates: a write that names one is refused. Send `ifMatch`. */
  ifUnmodifiedSince?: string;
}

export interface CollectionClient<
  TRow = Record<string, unknown>,
  TInsert = Record<string, unknown>,
  TPatch = Record<string, unknown>,
  TFilter = Record<string, unknown>,
  TOrder = Record<string, "asc" | "desc"> | string,
  TWith = Record<string, unknown>,
> {
  list(query?: ListQuery<TFilter, TOrder, TWith>): Query<TRow[]>;
  /** Pass back the returned cursor. With keyset, rows are ordered by ID in the selected direction. */
  paginate(query?: ListQuery<TFilter, TOrder, TWith> & PageOptions): Query<{ rows: TRow[]; cursor: string | null }>;
  get(id: number | string, options?: { with?: TWith; deleted?: "exclude" | "include" | "only"; locale?: string }): Query<TRow>;
  count(query?: { where?: TFilter; search?: string; status?: string; locale?: string }): Query<number>;
  create(data: TInsert): Promise<TRow>;
  update(id: number | string, patch: TPatch, conditions?: WriteConditions): Promise<TRow>;
  delete(id: number | string, conditions?: WriteConditions): Promise<{ deleted: true; id: number | string }>;
  restore?(id: number | string): Promise<TRow>;
  purge?(id: number | string): Promise<{ purged: true; id: number | string }>;
  revisions?: {
    list(id: number | string): Promise<unknown[]>;
    get(id: number | string, revisionId: number): Promise<unknown>;
    diff(id: number | string, fromId: number, toId: number): Promise<unknown>;
    restore(id: number | string, revisionId: number, conditions?: WriteConditions): Promise<TRow>;
    restoreFile(id: number | string, revisionId: number, field: string, conditions: WriteConditions & ({ ifMatch: string } | { _rev: string })): Promise<TRow>;
  };
  staged?: {
    (id: number | string): Promise<unknown>;
    get(id: number | string): Promise<unknown>;
    diff(id: number | string): Promise<unknown>;
    save(id: number | string, patch: TPatch): Promise<unknown>;
    promote(id: number | string): Promise<TRow>;
    discard(id: number | string): Promise<void>;
    preview(id: number | string): Promise<{ url: string; expiresAt: string }>;
  };
}

export interface AppDefinition {
  collections?: Record<string, { row: unknown; insert?: unknown; patch?: unknown; filter?: unknown; order?: unknown; with?: unknown }>;
  globals?: Record<string, { row: unknown; patch?: unknown }>;
  actions?: Record<string, { input: unknown; output: unknown }>;
  buckets?: readonly string[];
}

export type BoundClient<TApp extends AppDefinition = AppDefinition> = {
  readonly [K in keyof NonNullable<TApp["collections"]>]: NonNullable<TApp["collections"]>[K] extends {
    row: infer R;
    insert?: infer I;
    patch?: infer P;
    filter?: infer F;
    order?: infer O;
    with?: infer W;
  }
    ? CollectionClient<R, I, P, F, O, W>
    : CollectionClient;
} & {
  readonly media: MediaClient;
  readonly files: Record<string, FileBucketClient>;
  readonly actions: {
    readonly [K in keyof NonNullable<TApp["actions"]>]: NonNullable<TApp["actions"]>[K] extends {
      input: infer I;
      output: infer O;
    }
      ? {} extends I
        ? (input?: I, ...options: TakesFile<I> extends true ? [options?: ActionCallOptions] : []) => Promise<O>
        : (input: I, ...options: TakesFile<I> extends true ? [options?: ActionCallOptions] : []) => Promise<O>
      : (input?: Record<string, unknown>, options?: ActionCallOptions) => Promise<unknown>;
  };
  /** @deprecated Scheduled for removal alongside `global()`. */
  readonly globals: {
    readonly [K in keyof NonNullable<TApp["globals"]>]: NonNullable<TApp["globals"]>[K] extends {
      row: infer R;
      patch?: infer P;
    }
      ? { get(): Query<R>; update(patch: P): Promise<R> }
      : { get(): Query<Record<string, unknown>>; update(patch: Record<string, unknown>): Promise<Record<string, unknown>> };
  };
  readonly auth: AuthClient;
  readonly cache: ClientCache;
  readonly schema: () => Promise<unknown>;
  [collection: string]: any;
};

/**
 * Bind a generated `SCHEMA` descriptor to produce a typed `createClient(options?)` factory
 * (the Convex / Prisma 7 pattern: generated code holds the app's types and SCHEMA; the runtime
 * ships in `@spacepress/client`).
 */
export declare function bind<TApp extends AppDefinition = AppDefinition>(
  schema: SchemaDescriptor,
): (options?: ClientOptions) => BoundClient<TApp>;

/** Create a client directly from a generated `SCHEMA` descriptor and optional `ClientOptions`. */
export declare function createClient<TApp extends AppDefinition = AppDefinition>(
  schema: SchemaDescriptor,
  options?: ClientOptions,
): BoundClient<TApp>;

export declare function pageRead(
  client: BoundClient<any>,
  url: string,
  region: string,
  deps: readonly string[],
): Query<{ html: string; kinds: string[] }>;

export declare function watch<T>(
  client: BoundClient<any>,
  collections: readonly string[],
  read: () => Promise<T>,
  onResult: (value: T) => void,
  onError?: (error: SpacePressError) => void,
): () => void;
