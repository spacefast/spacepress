// Uploads that continue after a dropped connection. Part of the client; another client of the same REST
// API can use `sendFile` with `uploadRequests` from it.
//
// A small file is one multipart request. A larger one goes in parts to the site's tus 1.0 route
// (`SpacePress\Media\ResumableUpload`), and after a failure the site says which byte is next. Both name
// the upload with the same random id, so the site stores the file once however often it is sent.

export interface SpacePressUploadProgress {
  /** Bytes the site has. Moves once per part, and reaches `total` when the file is stored. */
  loaded: number;
  total: number;
}

export interface SpacePressUploadOptions {
  /** Default: the `File`'s own name. */
  filename?: string;
  /**
   * Names this upload: 22 to 64 random letters, digits, `-` or `_`, such as `crypto.randomUUID()`. Keep it
   * with the file, and the same call continues the upload later, also after a page reload, or returns
   * the file it already stored. Keep it secret, and use a new one for each file and after a cancel. Default: a new one.
   */
  uploadId?: string;
  /** Stops sending and rejects. The site keeps the parts for a day, for the same `uploadId`. */
  signal?: AbortSignal;
  onProgress?: (progress: SpacePressUploadProgress) => void;
}

export interface SpacePressUploadRequest {
  /** Below the bucket's or the media library's route: `""`, `/tus` or `/tus/<id>`. */
  path: string;
  method: string;
  headers?: Record<string, string>;
  body?: FormData | ArrayBuffer;
  signal?: AbortSignal;
}

/**
 * Sends one request and resolves to the `data` of its JSON answer (undefined without a body). Rejects a
 * refused one with an error that has the answer's `status` and `code`; without a `status`, or with 0,
 * it got no usable answer.
 */
export type SpacePressUploadSend = (request: SpacePressUploadRequest) => Promise<unknown>;

const MIB = 1_048_576;
/** Up to here a file is one request. Also the first part's size: nginx's default limit for a request body. */
const WHOLE = MIB;
const SMALLEST_PART = MIB / 4;
/** Failures in a row, without the site getting further, before the upload rejects. The waits between them add up to about 90 seconds. */
const ATTEMPTS = 8;
/** A phone that changes networks can leave a request waiting for an answer that never comes. */
const TIMEOUT_MS = 180_000;

/** `SpacePressUploadSend` over a `fetch` of the caller's own: `url` is the bucket's or the media library's route. */
export function uploadRequests(url: string, send: typeof fetch = (input, init) => globalThis.fetch(input, init)): SpacePressUploadSend {
  return async ({ path, method, headers, body, signal }) => {
    // The route ends before the query, or inside it on a site without pretty permalinks (`/?rest_route=/…&lang=fr`).
    const address = url.replace(/^(?:[^?#]*\?(?:[^#]*&)?rest_route=[^&#]*|[^?#]*)/, (route) => route + path);
    const res = await send(address, { method, headers: { accept: "application/json", ...headers }, body, signal });
    const text = await res.text();
    let answer: { data?: unknown; code?: unknown; detail?: unknown; message?: unknown } | undefined;
    try {
      answer = text === "" ? undefined : JSON.parse(text);
    } catch {
      // A proxy's own page: its status decides.
    }
    if (res.ok && (text === "" || answer !== undefined)) return answer?.data;
    throw Object.assign(new Error(String(answer?.detail ?? answer?.message ?? `HTTP ${res.status}`)), {
      status: res.ok ? 0 : res.status,
      code: typeof answer?.code === "string" ? answer.code : "http_error",
    });
  };
}

/** The answer's status; from `cause` when an error for an unreadable answer keeps it there. */
const statusOf = (e: unknown): number => {
  const { status, cause } = (e ?? {}) as { status?: unknown; cause?: unknown };
  if (typeof status === "number" && status !== 0) return status;
  return typeof cause === "object" && cause !== null && "status" in cause && typeof cause.status === "number" ? cause.status : 0;
};
const codeOf = (e: unknown): unknown => (e as { code?: unknown } | null)?.code;
/** An answer that can't be the site's own: as good as none. */
const unusable = (message: string) => Object.assign(new Error(message), { status: 0, code: "network" });

/** Whether the same request may succeed later: no answer, a server error, or a refusal of one part. */
function passing(e: unknown): boolean {
  const status = statusOf(e);
  return [0, 408, 425, 429, 460].includes(status) || status >= 500 || codeOf(e) === "upload_offset_mismatch"
    || (status === 413 && codeOf(e) !== "payload_too_large" && codeOf(e) !== "quota_exceeded");
}

/** What earlier attempts at one upload may have left on the site. A task keeps it from one attempt to the next. */
interface UploadTrace {
  /** A task made it: a file whose outcome no one can tell is an error of its own there, not the last one `send` gave. */
  task?: boolean;
  /** The whole file was sent in one request, and no answer said that it was not stored. */
  whole?: boolean;
  /** Parts of the file may be there. */
  begun?: boolean;
  /** Only this task has handled this very Blob at that address. A retained uploadId alone cannot say so. */
  address?: string;
  /** The last part was sent, and no answer said what became of it. */
  last?: boolean;
}

/** Whether the site said that this request stored nothing. A part from an old offset may have been stored before. */
const refusal = (e: unknown): boolean => {
  const status = statusOf(e);
  return status >= 400 && status < 500 && status !== 408 && codeOf(e) !== "upload_offset_mismatch";
};

const unknownOutcome = () => Object.assign(new Error("The connection dropped, and this site can't say whether it stored the file. Choose the file again to send it again."), { status: 0, code: "outcome_unknown" });

/** What a request says about the file: `Upload-Metadata`. */
const uploadMetadata = (entries: Record<string, string>) => ({
  "upload-metadata": Object.entries(entries).map(([name, value]) => `${name} ${base64(new TextEncoder().encode(value))}`).join(","),
});
const TUS = { "tus-resumable": "1.0.0" };
const nameOf = (file: Blob, given?: string) => given ?? ("name" in file && typeof file.name === "string" ? file.name : "upload");

/**
 * Uploads `file` and resolves to the stored file. `fields` are extra text fields of the multipart
 * request (`alt`, `title`). Rejects with the last error `send` gave, or with `signal`'s reason.
 */
export async function sendFile(send: SpacePressUploadSend, file: Blob, options: SpacePressUploadOptions = {}, fields: Record<string, string> = {}): Promise<unknown> {
  return attemptFile(send, file, options, fields, {});
}

async function attemptFile(send: SpacePressUploadSend, file: Blob, options: SpacePressUploadOptions, fields: Record<string, string>, trace: UploadTrace): Promise<unknown> {
  const { signal, onProgress } = options;
  const id = options.uploadId ?? randomId();
  if (!/^[\w-]{22,64}$/.test(id)) throw new TypeError("uploadId takes 22 to 64 random letters, digits, - or _: crypto.randomUUID()");
  signal?.throwIfAborted();
  const filename = nameOf(file, options.filename);
  const total = file.size;
  const progress = (loaded: number) => onProgress?.({ loaded, total });
  const stored = (result: unknown): unknown => {
    if ((result as { id?: unknown } | null | undefined)?.id === undefined) throw unusable("The answer to the upload names no stored file");
    progress(total);
    return result;
  };
  let failures = 0;
  /** Waits longer after each failure in a row, less when the browser says it is online again. */
  const failed = async (e: unknown): Promise<void> => {
    if (signal?.aborted) throw signal.reason;
    if (!passing(e) || ++failures > ATTEMPTS) throw e;
    await pause(Math.min(500 * 2 ** (failures - 1), 30_000) * (0.75 + Math.random() / 2), signal);
  };

  const whole = async (limited = signal): Promise<unknown> => {
    const form = new FormData();
    form.append("file", file, filename);
    for (const [name, value] of Object.entries(fields)) form.append(name, value);
    const sentBefore = trace.whole;
    trace.whole = true;
    try {
      return await send({ path: "", method: "POST", headers: { "idempotency-key": id }, body: form, signal: limited });
    } catch (e) {
      // A refusal is about this request, not about an earlier one whose answer was lost.
      if (refusal(e)) trace.whole = sentBefore && codeOf(e) !== "upload_deleted";
      throw e;
    }
  };
  // An earlier attempt may have stored it: the site is asked first, as after a lost answer below.
  let lost: unknown = trace.whole ? unknownOutcome() : undefined;
  if (total <= WHOLE && lost === undefined) {
    progress(0);
    try {
      return stored(await timed(signal, whole));
    } catch (e) {
      if (signal?.aborted || !passing(e)) throw e;
      // It may be stored. A site that takes parts can say so; asking an older one again could store it twice.
      lost = e;
    }
  }

  let limit: number | undefined;
  /** The site stores a whole file once for each upload id, so it can be sent again. An older one doesn't say. */
  let once = false;
  while (limit === undefined) {
    try {
      const answer = (await timed(signal, (limited) => send({ path: "/tus", method: "GET", signal: limited }))) as { chunkBytes?: unknown } | null | undefined;
      limit = Number.isSafeInteger(answer?.chunkBytes) ? (answer?.chunkBytes as number) : 0;
      once = answer?.chunkBytes === 0;
    } catch (e) {
      if (codeOf(e) === "session_changed") throw e;
      if (passing(e)) await failed(e);
      else limit = 0;
    }
  }
  if (limit <= 0) {
    try {
      if (lost !== undefined && !once) throw lost;
      progress(0);
      return stored(await whole());
    } catch (e) {
      throw trace.task && trace.whole && !once && !signal?.aborted ? unknownOutcome() : e;
    }
  }

  const digest = await digestOf(file, signal);
  const metadata = (more: Record<string, string>) => uploadMetadata({ filename, uploadId: id, ...(digest === undefined ? {} : { digest }), ...fields, ...more });
  let part = Math.min(WHOLE, limit);
  /** Parts lost in a row, and the last size lost twice in a row that has not got through since. */
  let misses = 0;
  let refusedSize = 0;
  /** The furthest the site said it is. */
  let reached = 0;
  let restarts = 0;
  let offset: number | undefined;
  /** Some hosts block PATCH. Until a part got through, each failure tries the other way in. */
  let patch = true;
  let through = false;
  let sentWhole = false;
  for (;;) {
    signal?.throwIfAborted();
    const bytes = offset === undefined ? undefined : await file.slice(offset, offset + part).arrayBuffer();
    const checksum = bytes && globalThis.crypto?.subtle ? base64(await sha256(bytes)) : undefined;
    const started = Date.now();
    try {
      let state: { id?: unknown; offset?: unknown; file?: unknown } | null | undefined;
      if (offset === undefined || bytes === undefined) {
        // Begins the upload, or says where it stands. `same` also covers a previous attempt by this task.
        const headers = { ...TUS, "upload-length": String(total), ...metadata(trace.address !== undefined ? { same: "1" } : {}) };
        trace.begun = true;
        state = (await timed(signal, (limited) => send({ path: "/tus", method: "POST", headers, signal: limited }))) as typeof state;
        if (typeof state?.id !== "string") throw unusable("The site did not say where the upload is");
        trace.address = state.id;
        if (typeof state.offset === "number" && state.offset > reached) {
          reached = state.offset;
          failures = 0;
        }
      } else {
        const headers: Record<string, string> = { ...TUS, "content-type": "application/offset+octet-stream", "upload-offset": String(offset), "idempotency-key": id };
        if (checksum !== undefined) headers["upload-checksum"] = `sha256 ${checksum}`;
        if (!patch) headers["x-http-method-override"] = "PATCH";
        if (offset + bytes.byteLength === total) trace.last = true;
        state = (await timed(signal, (limited) =>
          send({ path: `/tus/${trace.address}`, method: patch ? "PATCH" : "POST", headers, body: bytes, signal: limited }))) as typeof state;
        through = true;
        misses = 0;
        if (bytes.byteLength >= refusedSize) refusedSize = 0;
        state ??= { offset: offset + bytes.byteLength };
        const took = Date.now() - started;
        if (took < 4_000) part = Math.min(part * 2, limit);
        else if (took > 15_000) part = Math.max(part / 2, Math.min(SMALLEST_PART, limit));
      }
      if (state?.file) return stored(state.file);
      // Every byte without a file: the answer with the file was not for us. Ask again.
      if (typeof state?.offset !== "number" || state.offset >= total) throw unusable("The site did not say where the upload stands");
      offset = state.offset;
      trace.last = false;
      trace.whole = false;
      progress(offset);
    } catch (e) {
      if (signal?.aborted) throw signal.reason;
      // Only what refused the part itself says that it isn't stored.
      if (bytes !== undefined && refusal(e)) trace.last = false;
      // It was stored, and someone deleted it: nothing is uncertain any more.
      if (codeOf(e) === "upload_deleted") trace.last = trace.whole = false;
      offset = undefined;
      if (codeOf(e) === "too_many_uploads" && reached === 0 && !through) {
        // No room for parts, and none sent: as one request, unless the server can't take that much at once.
        if (sentWhole) throw e;
        sentWhole = true;
        progress(0);
        try {
          return stored(await whole());
        } catch (answer) {
          if (signal?.aborted) throw signal.reason;
          if (statusOf(answer) === 413 && codeOf(answer) !== "quota_exceeded") throw e;
          // It may be stored: the site gives the file when asked to begin again, or refuses for good.
          await failed(answer);
          continue;
        }
      }
      if ((codeOf(e) === "upload_not_found" || codeOf(e) === "file_digest_mismatch") && restarts++ < 2) continue;
      if (bytes !== undefined && codeOf(e) !== "upload_offset_mismatch") {
        const size = part;
        const refused = statusOf(e) === 413;
        // One drop says nothing about the size. Two in a row do, and the same size again is a limit on the way.
        if (refused || ++misses > 1) part = Math.max(size / 2, Math.min(SMALLEST_PART, limit));
        if (refused || (misses === 2 && refusedSize === size)) limit = part;
        if (misses === 2) refusedSize = size;
        if (!through) {
          patch = !patch;
          if ([403, 405, 501].includes(statusOf(e)) && (codeOf(e) === "http_error" || codeOf(e) === "network") && !patch) continue;
        }
      }
      await failed(e);
    }
  }
}

/**
 * Ends an upload that is no longer wanted: the site forgets its parts. Resolves to the file when the site had
 * stored it already, which cancelling does not undo.
 */
async function forgetFile(send: SpacePressUploadSend, file: Blob, options: SpacePressUploadOptions, fields: Record<string, string>): Promise<unknown> {
  // Beginning an empty file stores it.
  if (file.size === 0) throw unknownOutcome();
  const { uploadId = "", filename } = options;
  const metadata = uploadMetadata({ filename: nameOf(file, filename), uploadId, ...fields });
  // Only a request that names the upload by its secret is told which file it became, and a site finishes the part it is storing first.
  const state = (await timed(undefined, (signal) => send({ path: "/tus", method: "POST", headers: { ...TUS, "upload-length": String(file.size), ...metadata }, signal }))) as { id?: unknown; file?: unknown } | null | undefined;
  if (state?.file) return state.file;
  if (typeof state?.id !== "string") throw unusable("The site did not say where the upload is");
  // The last part can have arrived in between: then the site answers the file here.
  const ended = await timed(undefined, (signal) => send({ path: `/tus/${state.id}`, method: "DELETE", headers: { ...TUS, "idempotency-key": uploadId, prefer: "return=representation" }, signal }));
  const receipt = ended as { file?: unknown; cancelled?: boolean } | null | undefined;
  if (receipt?.file) return receipt.file;
  // A legacy worker answers 204 even when the file has already been stored.
  if (receipt?.cancelled !== true) throw unknownOutcome();
  return undefined;
}

// ---------------------------------------------------------------------------
// Uploads a page can show and steer
// ---------------------------------------------------------------------------

export type SpacePressUploadPhase = "uploading" | "paused" | "failed" | "cancelling" | "cancelled" | "stored";

/** One upload now. Plain data, and a new object after every change. */
export interface SpacePressUploadState<T = unknown> extends SpacePressUploadProgress {
  /** The upload's `uploadId`, which a list's methods take. */
  readonly uploadId: string;
  readonly name: string;
  readonly type: string;
  /**
   * `stored` is the only one that says the site has the file; `loaded` can reach `total` just before.
   * `cancelling` means the last bytes may have arrived, possibly before a reload. The site is asked whether it stored the file.
   */
  readonly phase: SpacePressUploadPhase;
  /** The stored file. */
  readonly file: T | undefined;
  /**
   * Why it `failed`. On a `cancelled` upload, `outcome_unknown` says that the site may have stored the file
   * and could not be asked.
   */
  readonly error: (Error & { code?: string; status?: number }) | undefined;
}

export type SpacePressUploadTaskOptions = Omit<SpacePressUploadOptions, "signal" | "onProgress">;

/** An upload that has begun. `getSnapshot` and `subscribe` fit React's `useSyncExternalStore`, a Svelte store or a signal. */
export interface SpacePressUploadTask<T = unknown> {
  readonly uploadId: string;
  getSnapshot(): SpacePressUploadState<T>;
  /** Calls `listener` after every change. Returns a function that stops it. */
  subscribe(listener: () => void): () => void;
  /** Stops sending. The site keeps the parts for a day. */
  pause(): void;
  /** Continues a paused upload from the bytes the site has. */
  resume(): void;
  /** Continues a failed upload from the bytes the site has. */
  retry(): void;
  /** Ends the upload and has the site remove its parts. A file that is stored already stays, and the upload is `stored`. */
  cancel(): Promise<void>;
  /**
   * Resolves to the stored file, and rejects when the upload fails or is cancelled. It waits while the upload
   * is paused. After `retry()`, read it again for the new attempt.
   */
  readonly result: Promise<T>;
}

/** `sendFile` as a task, over a `send` of the caller's own. */
export function uploadTask<T = unknown>(send: SpacePressUploadSend, file: Blob, options: SpacePressUploadTaskOptions = {}, fields: Record<string, string> = {}): SpacePressUploadTask<T> {
  return steeredUpload<T>(send, file, options, fields, (attempt) => attempt());
}

/** @internal `around` runs each attempt: what comes before it, and how its errors are reported. */
export function steeredUpload<T>(send: SpacePressUploadSend, file: Blob, given: SpacePressUploadTaskOptions, fields: Record<string, string>, around: (attempt: () => Promise<unknown>, signal: AbortSignal) => Promise<unknown>): SpacePressUploadTask<T> {
  const uploadId = given.uploadId ?? randomId();
  const options = { filename: given.filename, uploadId };
  // An earlier page may already have sent the entire file under an id the caller kept.
  const restored = given.uploadId !== undefined;
  const trace: UploadTrace = { task: true };
  const changes = listeners();
  let state: SpacePressUploadState<T> = { uploadId, name: nameOf(file, given.filename), type: file.type, phase: "uploading", loaded: 0, total: file.size, file: undefined, error: undefined };
  const set = (next: Partial<SpacePressUploadState<T>>) => {
    state = { ...state, ...next };
    changes.tell();
  };
  let running: AbortController | undefined;
  const halt = () => {
    running?.abort(new DOMException("The upload was stopped", "AbortError"));
    running = undefined;
  };
  // The answer of an attempt that was stopped counts too: the file is there, and a later attempt has nothing left to send.
  const stored = (result: unknown) => {
    if (state.phase === "stored") return;
    halt();
    set({ phase: "stored", loaded: state.total, file: result as T, error: undefined });
  };
  const run = () => {
    const attempt = new AbortController();
    const { signal } = attempt;
    running = attempt;
    const onProgress = ({ loaded }: SpacePressUploadProgress) => {
      if (running === attempt && loaded !== state.loaded) set({ loaded });
    };
    around(() => attemptFile(send, file, { ...options, signal, onProgress }, fields, trace), signal).then(stored, (error) => {
      if (running !== attempt) return;
      running = undefined;
      set({ phase: "failed", error });
    });
  };
  const continues = (from: SpacePressUploadPhase) => () => {
    if (state.phase !== from) return;
    set({ phase: "uploading", error: undefined });
    // A listener may have paused or cancelled it meanwhile, or continued it itself.
    if (state.phase === "uploading" && running === undefined) run();
  };
  let cancelled: Promise<void> | undefined;
  const end = async () => {
    halt();
    const uncertain = restored || trace.whole || trace.last;
    set({ phase: uncertain ? "cancelling" : "cancelled", error: undefined });
    if (!uncertain && !trace.begun) return;
    try {
      const kept = await forgetFile(send, file, options, fields);
      if (kept !== undefined) stored(kept);
      else if (state.phase === "cancelling") set({ phase: "cancelled" });
    } catch (e) {
      // Parts nobody removes expire on the site. Only a file that may be stored is worth telling.
      if (state.phase === "cancelling") set({ phase: "cancelled", error: codeOf(e) === "upload_deleted" ? undefined : unknownOutcome() });
    }
  };
  run();
  const task: SpacePressUploadTask<T> = {
    uploadId,
    getSnapshot: () => state,
    subscribe: changes.add,
    pause() {
      if (state.phase !== "uploading") return;
      halt();
      set({ phase: "paused" });
    },
    resume: continues("paused"),
    retry: continues("failed"),
    cancel() {
      if (state.phase === "stored") return Promise.resolve();
      if (cancelled === undefined) {
        let done = () => {};
        // Set before listeners hear of it: one of them may cancel too.
        cancelled = new Promise((resolve) => (done = resolve));
        void end().finally(done);
      }
      return cancelled;
    },
    get result() {
      return new Promise<T>((resolve, reject) => {
        const settle = () => {
          if (state.phase === "stored") resolve(state.file as T);
          else if (state.phase === "failed") reject(state.error);
          else if (state.phase === "cancelled") reject(state.error ?? Object.assign(new Error("The upload was cancelled"), { name: "AbortError", code: "upload_cancelled" }));
          else return false;
          return true;
        };
        if (settle()) return;
        const stop = changes.add(() => {
          if (settle()) stop();
        });
      });
    },
  };
  traces.set(task, trace);
  return task;
}

const traces = new WeakMap<object, UploadTrace>();

/** The uploads of one form or page together. */
export interface SpacePressUploadListState<T = unknown> extends SpacePressUploadProgress {
  /** In the order they were started. */
  readonly files: readonly SpacePressUploadState<T>[];
  /** Whether one is still being sent. A paused or failed one is not. */
  readonly pending: boolean;
}

/** Steers uploads together. A method that takes an `uploadId` means all of them without one. */
export interface SpacePressUploadList<T = unknown> {
  getSnapshot(): SpacePressUploadListState<T>;
  subscribe(listener: () => void): () => void;
  /**
   * Uploads one file or several, such as `input.files`. Resolves to the stored files, in order, and rejects when
   * one of them fails or is cancelled. `files` shows each one too, so the promise can be left alone.
   */
  start(files: SpacePressUploadSource): Promise<T[]>;
  /** Shows a task that was started elsewhere. */
  add(task: SpacePressUploadTask<T>): void;
  pause(uploadId?: string): void;
  resume(uploadId?: string): void;
  retry(uploadId?: string): void;
  cancel(uploadId?: string): void;
  /** Takes uploads off the list, and cancels the ones that are not stored. */
  remove(uploadId?: string): void;
  /** Takes the uploads off the list that are over: stored, failed or cancelled. */
  clear(): void;
}

export type SpacePressUploadSource = Blob | Iterable<Blob> | ArrayLike<Blob> | null | undefined;

/** Uploads to show together. `begin` starts one: `(file) => client.files.attachments.uploadTask(file)`. */
export function uploadList<T = unknown>(begin: (file: Blob) => SpacePressUploadTask<T> = () => {
  throw new TypeError("These are the uploads of an action: pass the file in its input");
}): SpacePressUploadList<T> {
  const changes = listeners();
  let tasks: { task: SpacePressUploadTask<T>; stop: () => void }[] = [];
  let state: SpacePressUploadListState<T> = { files: [], loaded: 0, total: 0, pending: false };
  const update = () => {
    const files = tasks.map(({ task }) => task.getSnapshot());
    const counted = files.filter((file) => file.phase !== "cancelled");
    const sum = (key: "loaded" | "total") => counted.reduce((all, file) => all + file[key], 0);
    state = { files, loaded: sum("loaded"), total: sum("total"), pending: files.some(({ phase }) => phase === "uploading" || phase === "cancelling") };
    changes.tell();
  };
  const add = (task: SpacePressUploadTask<T>) => {
    if (tasks.some((one) => one.task.uploadId === task.uploadId)) return;
    tasks.push({ task, stop: task.subscribe(update) });
    update();
  };
  const drop = (gone: (task: SpacePressUploadTask<T>) => boolean) => {
    const kept = tasks.filter(({ task }) => !gone(task));
    if (kept.length === tasks.length) return;
    for (const one of tasks) if (!kept.includes(one)) one.stop();
    tasks = kept;
    update();
  };
  const each = (uploadId: string | undefined, act: (task: SpacePressUploadTask<T>) => unknown) => {
    for (const { task } of [...tasks]) if (uploadId === undefined || task.uploadId === uploadId) act(task);
  };
  return {
    getSnapshot: () => state,
    subscribe: changes.add,
    start(files) {
      // Read now: an `input.files` empties with its input.
      const started = (files instanceof Blob ? [files] : Array.from(files ?? [])).map(begin);
      started.forEach(add);
      const all = Promise.all(started.map((task) => task.result));
      all.catch(() => undefined);
      return all;
    },
    add,
    pause: (uploadId) => each(uploadId, (task) => task.pause()),
    resume: (uploadId) => each(uploadId, (task) => task.resume()),
    retry: (uploadId) => each(uploadId, (task) => task.retry()),
    cancel: (uploadId) => each(uploadId, (task) => task.cancel()),
    remove(uploadId) {
      each(uploadId, (task) => task.cancel());
      drop((task) => uploadId === undefined || task.uploadId === uploadId);
    },
    clear: () => drop((task) => ["stored", "failed", "cancelled"].includes(task.getSnapshot().phase)),
  };
}

const shownIn = new WeakMap<object, SpacePressUploadList<any>>();

/**
 * @internal For the islands `spacepress build` compiles: the list whose state `held` shows, an object of the
 * component's reactive context.
 */
export function uploadsIn(held: object, make: () => SpacePressUploadList<any> = uploadList): SpacePressUploadList<any> {
  const known = shownIn.get(held);
  if (known !== undefined) return known;
  const list = make();
  shownIn.set(held, list);
  list.subscribe(() => {
    const { files, ...sums } = list.getSnapshot();
    Object.assign(held, sums, { files: files.map((file) => ({ ...file, error: file.error && { code: file.error.code ?? "error", message: file.error.message } })) });
  });
  return list;
}

const sentFor = new WeakMap<Blob, Map<string, SpacePressUploadTask<any>>>();

/**
 * @internal The one upload of `file` for `purpose`: the action's input and whose upload it is. A later call continues
 * it, or finds the file stored, and begins again only when it was cancelled or refused for good.
 */
export function uploadOnce<T>(file: Blob, purpose: string, begin: () => SpacePressUploadTask<T>): SpacePressUploadTask<T> {
  const tasks = sentFor.get(file) ?? new Map<string, SpacePressUploadTask<T>>();
  sentFor.set(file, tasks);
  const known = tasks.get(purpose);
  const { phase, error } = known?.getSnapshot() ?? {};
  const trace = known && traces.get(known);
  // While the site may have stored it, only the same upload finds that file.
  const refused = phase === "failed" && !passing(error) && refusal(error) && !trace?.whole && !trace?.last;
  if (known !== undefined && phase !== "cancelled" && phase !== "cancelling" && !refused) {
    known.retry();
    known.resume();
    return known;
  }
  const task = begin();
  tasks.set(purpose, task);
  return task;
}

/** @internal Whether {@link uploadOnce} has an upload of `file` for `purpose`. */
export const uploadSent = (file: Blob, purpose: string): boolean => sentFor.get(file)?.has(purpose) ?? false;

/** @internal An action took the file, or can't use the stored one any more: the next call uploads it again. */
export function uploadUsed(file: Blob, purpose: string): void {
  sentFor.get(file)?.delete(purpose);
}

function listeners() {
  const all = new Set<() => void>();
  return {
    add(listener: () => void): () => void {
      // A wrapper of its own, so that one function can listen twice.
      const own = () => listener();
      all.add(own);
      return () => void all.delete(own);
    },
    tell: () => [...all].forEach((listener) => listener()),
  };
}

/** @internal Lets `most` run at a time. Resolves to what makes room for the next one, and rejects with `signal`'s reason. */
export function turnstile(most: number): (signal: AbortSignal) => Promise<() => void> {
  let busy = 0;
  const waiting: (() => void)[] = [];
  const leave = () => {
    busy--;
    waiting.shift()?.();
  };
  return (signal) =>
    new Promise((resolve, reject) => {
      const enter = () => {
        signal.removeEventListener("abort", give);
        busy++;
        resolve(leave);
      };
      const give = () => {
        const place = waiting.indexOf(enter);
        if (place >= 0) waiting.splice(place, 1);
        reject(signal.reason);
      };
      if (signal.aborted) return reject(signal.reason);
      if (busy < most) return enter();
      signal.addEventListener("abort", give, { once: true });
      waiting.push(enter);
    });
}

/** Runs one request with a time limit beside the caller's signal. */
async function timed<T>(signal: AbortSignal | undefined, run: (signal: AbortSignal) => Promise<T>): Promise<T> {
  signal?.throwIfAborted();
  const limited = new AbortController();
  const stop = () => limited.abort(signal?.reason);
  const timer = setTimeout(() => limited.abort(new DOMException("The site did not answer in time", "TimeoutError")), TIMEOUT_MS);
  signal?.addEventListener("abort", stop, { once: true });
  try {
    return await run(limited.signal);
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", stop);
  }
}

function pause(ms: number, signal?: AbortSignal): Promise<void> {
  const target = globalThis as Partial<Pick<EventTarget, "addEventListener" | "removeEventListener">>;
  return new Promise((resolve, reject) => {
    const done = () => {
      clearTimeout(timer);
      target.removeEventListener?.("online", done);
      signal?.removeEventListener("abort", done);
      if (signal?.aborted) reject(signal.reason);
      else resolve();
    };
    const timer = setTimeout(done, ms);
    target.addEventListener?.("online", done);
    signal?.addEventListener("abort", done);
  });
}

const sha256 = async (bytes: BufferSource): Promise<Uint8Array> => new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));

/**
 * What identifies the file's bytes: the SHA-256 of its 1 MiB blocks' SHA-256 digests, so a browser never
 * holds more than one block. Undefined where it has no `crypto.subtle` (plain HTTP).
 */
async function digestOf(file: Blob, signal?: AbortSignal): Promise<string | undefined> {
  if (!globalThis.crypto?.subtle) return undefined;
  const digests = new Uint8Array(Math.ceil(file.size / MIB) * 32);
  for (let block = 0; block * MIB < file.size; block++) {
    signal?.throwIfAborted();
    digests.set(await sha256(await file.slice(block * MIB, (block + 1) * MIB).arrayBuffer()), block * 32);
  }
  return Array.from(await sha256(digests), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function base64(bytes: Uint8Array): string {
  return btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(""));
}

const randomId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, "0")).join("");
