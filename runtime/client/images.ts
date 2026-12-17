// SpacePress host API for build tools and Fetch servers. Keep this module dependency-free.
type Awaitable<T> = T | Promise<T>;
export type ImageType = "image/png" | "image/jpeg" | "image/webp";

export type ImageSource = {
  /** Canonical output path. Include the site and variant in revision when sharing a cache. */
  path: string;
  contentType: ImageType;
  revision?: string;
  /** Seconds. Without a revision or a positive TTL a renderer runs on every request. */
  ttl?: number;
  /** Check both the source page and the image, including on conditional requests. */
  allowed?: (path: string) => Awaitable<boolean>;
} & (
  | { bytes: Uint8Array; render?: never }
  | { render: (path: string) => Awaitable<Uint8Array>; bytes?: never }
);

export function isImage(bytes: Uint8Array, type: ImageType): boolean {
  const size = bytes.byteLength;
  const matches = (offset: number, ...signature: number[]) =>
    signature.every((value, i) => bytes[offset + i] === value);
  return (
    size <= 8 * 1024 * 1024 &&
    ((type === "image/png" &&
      matches(0, 137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82) &&
      matches(size - 12, 0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130)) ||
      (type === "image/jpeg" && matches(0, 255, 216, 255) && matches(size - 2, 255, 217)) ||
      (type === "image/webp" &&
        matches(0, 82, 73, 70, 70) &&
        matches(8, 87, 69, 66, 80, 86, 80, 56) &&
        new DataView(bytes.buffer, bytes.byteOffset, size).getUint32(4, true) === size - 8))
  );
}

async function renderImage(source: ImageSource) {
  if ((source.bytes !== undefined) === (source.render !== undefined)) {
    throw new Error("Provide either image bytes or a renderer");
  }
  const bytes = source.bytes ?? (await source.render(source.path));
  if (!isImage(bytes, source.contentType))
    throw new Error(`Invalid or oversized ${source.contentType} image`);
  // A Buffer may be a view into a much larger slab owned by the renderer.
  const snapshot = new Uint8Array(bytes);
  if (source.allowed && !(await source.allowed(source.path))) return null;
  return snapshot;
}

type Cached = { bytes: Uint8Array<ArrayBuffer>; expires: number };

/** A bounded cache per host. A new revision immediately stops matching work already in flight. */
export class ImageCache {
  readonly #maxBytes: number;
  readonly #maxEntries: number;
  readonly #entries = new Map<string, Cached>();
  readonly #pending = new Map<string, Promise<Uint8Array<ArrayBuffer> | null>>();
  #size = 0;

  constructor({ maxEntries = 256, maxBytes = 32 * 1024 * 1024 } = {}) {
    if (![maxEntries, maxBytes].every((n) => Number.isSafeInteger(n) && n > 0)) {
      throw new RangeError("Invalid image cache capacity");
    }
    this.#maxBytes = maxBytes;
    this.#maxEntries = maxEntries;
  }

  #remove(key: string, entry: Cached) {
    this.#entries.delete(key);
    this.#size -= entry.bytes.byteLength;
  }

  async #load(source: ImageSource, key: string, ttl: number) {
    const cached = this.#entries.get(key);
    if (cached) {
      this.#remove(key, cached);
      if (Date.now() < cached.expires) {
        this.#entries.set(key, cached);
        this.#size += cached.bytes.byteLength;
        return cached.bytes;
      }
    }
    const pending = this.#pending.get(key);
    if (pending) {
      const bytes = await pending;
      if (source.allowed && !(await source.allowed(source.path))) return null;
      return bytes;
    }
    const work = renderImage(source);
    this.#pending.set(key, work);
    try {
      const bytes = await work;
      if (bytes && bytes.byteLength <= this.#maxBytes) {
        this.#entries.set(key, { bytes, expires: Date.now() + ttl * 1000 });
        this.#size += bytes.byteLength;
        for (const [oldKey, entry] of this.#entries) {
          if (this.#entries.size <= this.#maxEntries && this.#size <= this.#maxBytes) break;
          this.#remove(oldKey, entry);
        }
      }
      return bytes;
    } finally {
      this.#pending.delete(key);
    }
  }

  async read(source: ImageSource): Promise<Uint8Array<ArrayBuffer> | null> {
    const { path, contentType, revision, allowed } = source;
    if (allowed && !(await allowed(path))) return null;
    const ttl = source.ttl ?? (revision ? 86400 : 0);
    const bytes =
      Number.isFinite(ttl) && ttl > 0 && !source.bytes
        ? await this.#load(source, JSON.stringify([path, contentType, revision, ttl]), ttl)
        : await renderImage(source);
    return bytes?.slice() ?? null;
  }
}

/** Match a complete If-None-Match field, including weak validators and commas inside tags. */
function matchesValidator(field: string | null, etag: string) {
  if (!field) return false;
  if (field.trim() === "*") return true;
  const item = /[ \t]*(?:,|(?:W\/)?("[!#-~\x80-\xff]*")[ \t]*(?:,|$))/y;
  let found = false;
  while (item.lastIndex < field.length) {
    const match = item.exec(field);
    if (!match) return false;
    if (match[1] === etag) found = true;
  }
  return found;
}

/** Send an authorized, already resolved image. HTTP cache policy is independent of origin reuse. */
export async function imageResponse(
  request: Pick<Request, "method" | "headers">,
  image: { body: Uint8Array; contentType: string },
  cacheControl = "private, no-store",
): Promise<Response> {
  if (!/^image\/(?:png|jpeg|webp|gif|avif)$/.test(image.contentType)) {
    throw new Error("Unsupported image type");
  }
  const body = new Uint8Array(image.body);
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", body));
  const etag =
    '"' + Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join("") + '"';
  const headers = {
    "content-type": image.contentType,
    "cache-control": cacheControl,
    "x-content-type-options": "nosniff",
    "content-security-policy": "default-src 'none'; sandbox",
    etag,
  };
  if (matchesValidator(request.headers.get("if-none-match"), etag)) {
    return new Response(null, { status: 304, headers });
  }
  return new Response(request.method === "HEAD" ? null : body, { headers });
}

/** Only an explicit provider match claims a route. Hosts retain their own fallback handler. */
export async function serveImage(
  request: Request,
  resolve: (path: string) => Awaitable<ImageSource | null>,
  options: { cache?: ImageCache; cacheControl?: string } = {},
): Promise<Response | null> {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const source = await resolve(new URL(request.url).pathname);
  if (!source) return null;
  const body = await (options.cache ?? new ImageCache()).read(source);
  if (!body) return new Response(null, { status: 404, headers: { "cache-control": "no-store" } });
  return imageResponse(request, { body, contentType: source.contentType }, options.cacheControl);
}

/** Export to the host's storage only after resolving and validating the same provider as HTTP. */
export async function exportImage<T>(
  source: ImageSource,
  write: (path: string, bytes: Uint8Array) => Awaitable<T>,
  cache = new ImageCache(),
): Promise<T> {
  const path = source.path;
  const parts = path.slice(1).split("/").map(decodeURIComponent);
  if (
    !path.startsWith("/") ||
    parts.some((s) => !s || s === "." || s === ".." || /[/\\?#\0]/.test(s))
  ) {
    throw new Error("Invalid image export path");
  }
  const extension = /\.(png|jpe?g|webp)$/iu.exec(parts.at(-1) ?? "")?.[1]?.toLowerCase();
  if (extension && `image/${extension === "jpg" ? "jpeg" : extension}` !== source.contentType) {
    throw new Error("Export path does not match image type");
  }
  const body = await cache.read(source);
  if (!body) throw new Error("Image export denied");
  return write(path, body);
}
