// Uploads that continue after a dropped connection. `spacepress build` copies this file next to
// `index.ts`; it has no dependencies, so another client of the same REST API can use it too
// (`sendFile` with `uploadRequests`). Do not edit the copy.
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
   * the file it already stored. Keep it secret, and use a new one for each file. Default: a new one.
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
/** Failures in a row, without a part getting through, before the upload rejects (about 90 seconds). */
const ATTEMPTS = 8;
/** A phone that changes networks can leave a request waiting for an answer that never comes. */
const TIMEOUT_MS = 180_000;

/** `SpacePressUploadSend` over a `fetch` of the caller's own: `url` is the bucket's or the media library's route. */
export function uploadRequests(url: string, send: typeof fetch = (input, init) => globalThis.fetch(input, init)): SpacePressUploadSend {
  return async ({ path, method, headers, body, signal }) => {
    // A site without pretty permalinks has the route in the query (`/?rest_route=/…`).
    const res = await send(url + path, { method, headers: { accept: "application/json", ...headers }, body, signal });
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

const statusOf = (e: unknown): number => {
  const status = (e as { status?: unknown } | null)?.status;
  return typeof status === "number" ? status : 0;
};
const codeOf = (e: unknown): unknown => (e as { code?: unknown } | null)?.code;

/** Whether the same request may succeed later: no answer, a server error, or a refusal of one part. */
function passing(e: unknown): boolean {
  const status = statusOf(e);
  return [0, 408, 425, 429, 460].includes(status) || status >= 500 || codeOf(e) === "upload_offset_mismatch"
    || (status === 413 && codeOf(e) !== "payload_too_large" && codeOf(e) !== "quota_exceeded");
}

/**
 * Uploads `file` and resolves to the stored file. `fields` are extra text fields of the multipart
 * request (`alt`). Rejects with the last error `send` gave, or with `signal`'s reason.
 */
export async function sendFile(send: SpacePressUploadSend, file: Blob, options: SpacePressUploadOptions = {}, fields: Record<string, string> = {}): Promise<unknown> {
  const { signal, onProgress } = options;
  const id = options.uploadId ?? randomId();
  if (!/^[\w-]{22,64}$/.test(id)) throw new TypeError("uploadId takes 22 to 64 random letters, digits, - or _: crypto.randomUUID()");
  signal?.throwIfAborted();
  const filename = options.filename ?? ("name" in file && typeof file.name === "string" ? file.name : "upload");
  const total = file.size;
  const progress = (loaded: number) => onProgress?.({ loaded, total });
  const stored = (result: unknown): unknown => {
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

  const whole = (limited = signal): Promise<unknown> => {
    const form = new FormData();
    form.append("file", file, filename);
    for (const [name, value] of Object.entries(fields)) form.append(name, value);
    return send({ path: "", method: "POST", headers: { "idempotency-key": id }, body: form, signal: limited });
  };
  let lost: unknown;
  if (total <= WHOLE) {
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
  while (limit === undefined) {
    try {
      const answer = (await timed(signal, (limited) => send({ path: "/tus", method: "GET", signal: limited }))) as { chunkBytes?: unknown } | null | undefined;
      limit = typeof answer?.chunkBytes === "number" ? answer.chunkBytes : 0;
    } catch (e) {
      if (codeOf(e) === "session_changed") throw e;
      if (passing(e)) await failed(e);
      else limit = 0;
    }
  }
  if (limit <= 0) {
    if (lost !== undefined) throw lost;
    progress(0);
    return stored(await whole());
  }

  const digest = await digestOf(file, signal);
  const metadata = (more: Record<string, string>) => Object.entries({ filename, uploadId: id, ...(digest === undefined ? {} : { digest }), ...fields, ...more })
    .map(([name, value]) => `${name} ${base64(new TextEncoder().encode(value))}`).join(",");
  const tus = { "tus-resumable": "1.0.0" };
  let part = Math.min(WHOLE, limit);
  /** The last part size that failed: twice in a row means a proxy's limit, not the connection. */
  let refusedSize = 0;
  let begun = false;
  let restarts = 0;
  let offset: number | undefined;
  /** Some hosts block PATCH. Until a part got through, each failure tries the other way in. */
  let patch = true;
  let through = false;
  for (;;) {
    signal?.throwIfAborted();
    const bytes = offset === undefined ? undefined : await file.slice(offset, offset + part).arrayBuffer();
    const checksum = bytes && globalThis.crypto?.subtle ? base64(await sha256(bytes)) : undefined;
    const started = Date.now();
    try {
      let state: { offset: number; file: unknown } | undefined;
      if (offset === undefined || bytes === undefined) {
        // Begins the upload, or says where it stands. `same`: this call sent the earlier parts, from this very file.
        const headers = { ...tus, "upload-length": String(total), "upload-metadata": metadata(begun ? { same: "1" } : {}) };
        state = (await timed(signal, (limited) => send({ path: "/tus", method: "POST", headers, signal: limited }))) as typeof state;
        begun = true;
      } else {
        const headers: Record<string, string> = { ...tus, "content-type": "application/offset+octet-stream", "upload-offset": String(offset) };
        if (checksum !== undefined) headers["upload-checksum"] = `sha256 ${checksum}`;
        if (!patch) headers["x-http-method-override"] = "PATCH";
        state = (await timed(signal, (limited) =>
          send({ path: `/tus/${id}`, method: patch ? "PATCH" : "POST", headers, body: bytes, signal: limited }))) as typeof state;
        through = true;
        failures = 0;
        if (bytes.byteLength >= refusedSize) refusedSize = 0;
        state ??= { offset: offset + bytes.byteLength, file: null };
        const took = Date.now() - started;
        if (took < 4_000) part = Math.min(part * 2, limit);
        else if (took > 15_000) part = Math.max(part / 2, Math.min(SMALLEST_PART, limit));
      }
      if (state?.file) return stored(state.file);
      if (typeof state?.offset !== "number") throw new Error("The site did not say where the upload stands");
      offset = state.offset;
      progress(offset);
    } catch (e) {
      if (signal?.aborted) throw signal.reason;
      offset = undefined;
      if ((codeOf(e) === "upload_not_found" || codeOf(e) === "file_digest_mismatch") && restarts++ < 2) continue;
      if (bytes !== undefined && codeOf(e) !== "upload_offset_mismatch") {
        const size = part;
        part = Math.max(part / 2, Math.min(SMALLEST_PART, limit));
        if (statusOf(e) === 413 || refusedSize === size) limit = part;
        refusedSize = size;
        if (!through) {
          patch = !patch;
          if ([403, 405, 501].includes(statusOf(e)) && codeOf(e) === "http_error" && !patch) continue;
        }
      }
      await failed(e);
    }
  }
}

/** Runs one request with a time limit beside the caller's signal. */
async function timed<T>(signal: AbortSignal | undefined, run: (signal: AbortSignal) => Promise<T>): Promise<T> {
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
