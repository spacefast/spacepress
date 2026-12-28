import {
  abilityNamespace,
  allowed,
  decodeHtmlEntities,
  hasSystemAuthor,
  isAuthorId,
  isRoleRule,
  isRow,
  map,
  object,
  parseDescribedSchema,
  safeHref,
  text,
  type Collection,
  type Column,
  type Row,
  type Schema,
} from "./model.js";

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type AdminRequest = {
  method?: HttpMethod;
  /** Path relative to the WordPress REST root, e.g. `/spacepress/v1/tags` or `/wp/v2/posts`. */
  path: string;
  body?: unknown;
  formData?: FormData;
  signal?: AbortSignal;
  /** When true, transport should include HTTP response headers (e.g. `X-WP-Total`). */
  needsHeaders?: boolean;
};

export type AdminResponse = {
  status: number;
  headers: Record<string, string>;
  body: unknown;
};

export type AdminTransport = {
  request: (request: AdminRequest) => Promise<AdminResponse>;
};

export type NativeCollectionTransport = {
  path: string;
  postType: string;
  terms: Record<string, string>;
};

export type NativeCollectionMap = Record<string, NativeCollectionTransport>;

export class AdminApiError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly pointer?: string;
  readonly body: unknown;

  constructor(status: number, body: unknown) {
    super(
      status === 409 && isRow(body) && body.code === "stale_revision"
        ? "Someone changed this record. Copy your edits before reloading the latest version."
        : formatErrorMessage(body),
    );
    this.name = "AdminApiError";
    this.status = status;
    this.body = body;
    if (isRow(body)) {
      this.code = text(body.code);
      const data = isRow(body.data) ? body.data : {};
      this.pointer = text(body.pointer) ?? text(data.pointer);
    }
  }
}

export function formatErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  try {
    const e = object(error);
    const d = isRow(e.data) ? e.data : {};
    return (
      [text(e.detail) ?? text(e.message) ?? "Request failed.", text(e.pointer) ?? text(d.pointer)]
        .filter(Boolean)
        .join(" ") || "Request failed."
    );
  } catch {
    return "Request failed.";
  }
}

/** A new record was created, but not its links. Saving again must update `row`, not create another. */
export class LinksNotSavedError extends Error {
  readonly row: Row;
  constructor(row: Row, cause: unknown) {
    super(
      `The record was created, but its linked records weren’t saved. Save again to finish. (${formatErrorMessage(cause)})`,
    );
    this.name = "LinksNotSavedError";
    this.row = row;
  }
}

export function unwrapEnvelope(value: unknown): unknown {
  if (!isRow(value)) return value;
  return "data" in value ? value.data : value;
}

function headerValue(headers: Record<string, string>, name: string): string | undefined {
  const lower = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === lower) return value;
  }
  return undefined;
}

/** SpacePress status names that WordPress core spells differently. */
const WP_STATUS = new Map([["published", "publish"], ["scheduled", "future"]]);
const SP_STATUS = new Map([...WP_STATUS].map(([sp, wp]) => [wp, sp]));

/** A SpacePress status as WordPress core names it (`published` → `publish`). */
function toWpStatus(status: string): string {
  return WP_STATUS.get(status) ?? status;
}

/** A WordPress core status as SpacePress names it (`publish` → `published`). */
function fromWpStatus(status: string): string {
  return SP_STATUS.get(status) ?? status;
}

export type ListOptions = {
  page: number;
  perPage: number;
  search?: string;
  status?: string;
  orderBy?: string;
  direction?: "asc" | "desc" | string;
};

/** A record or a file to choose. `image` is a preview's address. */
export type Choice = { value: string; label: string; image?: string };

const MAX_IDS = 100;

/** WordPress stores a post's title and a term's name escaped. A table holds text as written. */
const storesEscaped = (c: Collection) => c.kindType === "post" || c.kindType === "taxonomy";

const escapeText = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The smallest rendition that still looks sharp in a form. */
function previewUrl(media: Row): string | undefined {
  if (media.media_type !== "image") return undefined;
  const details = isRow(media.media_details) ? media.media_details : {};
  const sizes = isRow(details.sizes) ? details.sizes : {};
  for (const name of ["medium", "thumbnail"]) {
    const size = sizes[name];
    const url = isRow(size) ? safeHref(size.source_url) : undefined;
    if (url) return url;
  }
  return safeHref(media.source_url);
}

function mediaChoice(entry: unknown): Choice {
  const r = object(entry);
  const title = isRow(r.title) ? text(r.title.rendered) : undefined;
  const image = previewUrl(r);
  return {
    value: String(r.id),
    label: title ? decodeHtmlEntities(title) : `#${String(r.id)}`,
    ...(image ? { image } : {}),
  };
}

export type ListResult = {
  rows: Row[];
  proposalIds?: number[];
  hasMore: boolean;
  total?: number;
};

export type SpacepressAdminClientOptions = {
  transport: AdminTransport;
  /** Relative REST namespace prefix for SpacePress Facade. Defaults to `/spacepress/v1`. */
  apiPrefix?: string;
  /** Viewer's SpacePress role (`admin` | `editor` | `author` | `subscriber` | `guest`). */
  role?: string;
  /** Collection names mapped to the signed-in contributor’s WordPress user ID. */
  contributions?: Record<string, unknown>;
  /** Optional native WordPress post-type transport map (when talking directly to `/wp/v2/*`). */
  native?: NativeCollectionMap;
  /** The host's published origin. Only local, runtime-resolved destinations are joined to it. */
  publicUrl?: string | null;
  /**
   * When true (e.g. external hosts without a `native` post-type map), treat
   * `kindType === "post"` collections with a writable content column as
   * Gutenberg-edited.
   */
  inferNativePostEditor?: boolean;
  /** Optional readable collection whitelist for Overview screens. */
  readable?: string[];
  /** Optional preloaded `/wp-json/spacepress/v1` describe payload. */
  initialSchema?: unknown;
  /** Already validated bootstrap for hosts that cache the parsed schema. */
  parsedSchema?: Schema;
};

/**
 * Transport-agnostic client for SpacePress collections, records, globals, media, and files.
 * Works identically inside WordPress (`/wp-admin/new/` via `apiFetch`) and inside external
 * dashboards (`apps/my` via Spacefast's authenticated REST proxy).
 */
export class SpacepressAdminClient {
  private readonly transport: AdminTransport;
  readonly apiPrefix: string;
  private currentRole: string;
  private contributions: Row;
  private readonly publicUrl?: string | null;
  private readonly nativeMap: NativeCollectionMap;
  private readonly inferNativePostEditor: boolean;
  readonly readable?: string[];
  private schemaPromise: Promise<Schema> | null = null;
  private rolePromise: Promise<string> | null = null;
  private resolvedAppName?: string;

  constructor(options: SpacepressAdminClientOptions) {
    this.transport = options.transport;
    this.apiPrefix = (options.apiPrefix ?? "/spacepress/v1").replace(/\/+$/, "");
    this.currentRole = options.role ?? "subscriber";
    this.contributions = options.contributions ?? {};
    this.publicUrl = options.publicUrl;
    this.nativeMap = options.native ?? {};
    this.inferNativePostEditor = options.inferNativePostEditor ?? false;
    this.readable = options.readable;
    if (options.parsedSchema) {
      this.resolvedAppName = options.parsedSchema.name;
      this.schemaPromise = Promise.resolve(options.parsedSchema);
    } else if (options.initialSchema !== undefined) {
      try {
        const parsed = parseDescribedSchema(options.initialSchema);
        this.resolvedAppName = parsed.name;
        this.schemaPromise = Promise.resolve(parsed);
      } catch {
        this.schemaPromise = null;
      }
    }
  }

  get appName(): string | undefined {
    return this.resolvedAppName;
  }

  get role(): string {
    return this.currentRole;
  }

  setRole(role: string): void {
    this.currentRole = role;
    this.contributions = {};
  }

  contributorId(c: Collection): number | undefined {
    if (c.access.update !== "contributor" || allowed(c.access.update, this.role)) return;
    const id = this.contributions[c.name];
    return isAuthorId(id) ? id : undefined;
  }

  /** Whether a native list may ask core for every status, not just the published ones. */
  canListAllStatuses(c: Collection): boolean {
    return allowed(c.access.update, this.role) && allowed("author", this.role);
  }

  canCreate(c: Collection): boolean {
    return allowed(c.access.create, this.role) ||
      (c.access.create === "contributor" && this.contributorId(c) !== undefined);
  }

  statuses(c: Collection): string[] {
    const options = c.columns.status?.options ?? [];
    return this.contributorId(c) === undefined
      ? options
      : options.filter((status) => status === "draft" || status === "pending");
  }

  listStatuses(c: Collection): string[] {
    const statuses = this.statuses(c);
    return this.contributorId(c) !== undefined && c.columns.status?.options.includes("published")
      ? [...statuses, "published"]
      : statuses;
  }

  /** Whether the collection's list reads core's posts API, which has no price, stock or SKU for a product. */
  listsNatively(c: Collection): boolean {
    return Boolean(this.nativeConfig(c.name)) && c.commerce !== "product";
  }

  nativeConfig(collection: string): NativeCollectionTransport | undefined {
    return this.nativeMap[collection];
  }

  collectionForPostType(postType: string): string {
    return (
      Object.entries(this.nativeMap).find(([, entry]) => entry.postType === postType)?.[0] ??
      postType
    );
  }

  clearSchemaCache(): void {
    this.schemaPromise = null;
  }

  resetSchemaCache(): void {
    this.clearSchemaCache();
  }

  /** Resolve the viewer's live SpacePress role via `GET <apiPrefix>/me` if needed. */
  async resolveRole(): Promise<string> {
    if (this.rolePromise) return this.rolePromise;
    this.rolePromise = this.requestRow({ path: `${this.apiPrefix}/me` })
      .then((me) => {
        const resolved = text(me.role);
        if (resolved) this.currentRole = resolved;
        this.contributions = isRow(me.contributions) ? me.contributions : {};
        return this.currentRole;
      })
      .catch(() => this.currentRole);
    return this.rolePromise;
  }

  async requestRaw(request: AdminRequest): Promise<AdminResponse> {
    const res = await this.transport.request(request);
    if (res.status < 200 || res.status >= 300) {
      throw new AdminApiError(res.status, res.body);
    }
    return res;
  }

  async requestJson(request: AdminRequest): Promise<unknown> {
    const res = await this.requestRaw(request);
    return res.body;
  }

  /** A request whose answer is one object, with or without a `{ data }` envelope. */
  private async requestRow(request: AdminRequest): Promise<Row> {
    return object(unwrapEnvelope(await this.requestJson(request)));
  }

  schema(options?: { force?: boolean }): Promise<Schema> {
    if (!options?.force && this.schemaPromise) return this.schemaPromise;
    const pending = this.requestJson({ path: this.apiPrefix })
      .then((described) => {
        const parsed = parseDescribedSchema(described);
        this.resolvedAppName = parsed.name;
        return parsed;
      })
      .catch((error: unknown) => {
        if (this.schemaPromise === pending) this.schemaPromise = null;
        throw error;
      });
    this.schemaPromise = pending;
    return pending;
  }

  async collectionSpec(name: string, options?: { force?: boolean }): Promise<Collection> {
    const c = (await this.schema(options)).collections[name];
    if (!c) throw new Error("Collection not found.");
    return c;
  }

  targetPath(collection: string, suffix = ""): string {
    const n = this.nativeConfig(collection);
    return n ? `${n.path}${suffix}` : `${this.apiPrefix}/${encodeURIComponent(collection)}${suffix}`;
  }

  fromNative(c: Collection, value: unknown): Row {
    const terms = this.nativeConfig(c.name)?.terms ?? {};
    const r = object(value);
    const coreFields = new Set([c.title, c.content, c.slug, c.excerpt, "status", "publishedAt"]);
    const result: Row = Object.fromEntries(
      Object.entries(map(r.meta ?? {})).filter(
        ([key]) =>
          key in c.columns &&
          !(key in terms) &&
          key !== c.primaryKey &&
          !coreFields.has(key),
      ),
    );
    for (const [column, key] of Object.entries(terms)) {
      if (column in c.columns && key in r) result[column] = r[key];
    }
    const core = (key: string, col: string | undefined, decode = false) => {
      if (!col || !(key in r)) return;
      const v = r[key];
      if (v && typeof v === "object") {
        const obj = object(v);
        if (obj.raw !== undefined) {
          result[col] = obj.raw;
        } else if (typeof obj.rendered === "string") {
          result[col] = decode ? decodeHtmlEntities(obj.rendered) : obj.rendered;
        } else {
          result[col] = obj.rendered;
        }
      } else {
        result[col] = v;
      }
    };
    core("id", c.primaryKey);
    core("title", c.title, true);
    core("content", c.content, false);
    core("slug", c.slug, true);
    core("excerpt", c.excerpt, true);
    core("status", "status");
    core("date_gmt", "publishedAt");
    if (hasSystemAuthor(c)) {
      result.author = r.author ?? null;
    }
    if (typeof r.modified_gmt === "string" && r.modified_gmt) {
      result._modified = r.modified_gmt;
    }
    if (!("_link" in c.columns) && typeof r.link === "string" && r.link) {
      result._link = r.link;
    }
    if (typeof result.status === "string") result.status = fromWpStatus(result.status);
    return result;
  }

  private facadeRecordPath(c: Collection, id?: string): string {
    const path = this.facadePath(c, id);
    return this.publicUrl && c.kindType === "post" && !this.nativeConfig(c.name)
      ? `${path}?viewPath=1`
      : path;
  }

  private fromFacadeRecord(c: Collection, payload: unknown): Row {
    return isRow(payload) && "data" in payload
      ? this.fromFacade(c, payload.data, payload.viewPath)
      : this.fromFacade(c, payload);
  }

  /**
   * A record as the form and lists show it. Only "&" is unescaped in a title: the form saves
   * what it shows, so an escaped tag must not become a real one. A field authored in the app
   * is never treated as navigation metadata.
   */
  private fromFacade(c: Collection, value: unknown, viewPath?: unknown): Row {
    let row = object(value);
    const title = c.title && storesEscaped(c) ? row[c.title] : undefined;
    if (c.title && typeof title === "string") row = { ...row, [c.title]: title.replace(/&amp;/g, "&") };
    if ("_link" in c.columns) return row;
    const path = safeHref(viewPath);
    if (!path && !("_link" in row)) return row;
    const fields = { ...row };
    delete fields._link;
    if (path?.startsWith("/") && !/[?#\\]/.test(path)) fields._link = path;
    return fields;
  }

  /** An absolute link keeps its host, since a store can answer on several domains. */
  private resolvePublicHref(link: string): string | undefined {
    if (!link.startsWith("/")) {
      const url = new URL(link);
      return url.username || url.password ? undefined : link;
    }
    if (!this.publicUrl) return undefined;
    try {
      const base = new URL(this.publicUrl);
      const url = new URL(link, base);
      return url.origin === base.origin && !url.username && !url.password
        ? safeHref(url.href)
        : undefined;
    } catch {
      return undefined;
    }
  }

  viewLink(c: Collection, row: Row): string | undefined {
    if (row.status !== "published") return undefined;
    if (c.commerce === "product") {
      const productUrl = safeHref(row.url);
      if (productUrl) return this.resolvePublicHref(productUrl);
    }
    if ("_link" in c.columns) return undefined;
    const link = safeHref(row._link);
    if (!link) return undefined;
    if (this.nativeConfig(c.name)) return link;
    if (c.kindType !== "post" || !link.startsWith("/")) return undefined;
    return this.resolvePublicHref(link);
  }

  /** SpacePress registers `complete-order` only for a store whose products track stock. */
  async canCompleteOrders(): Promise<boolean> {
    const { collections } = await this.schema();
    return Object.values(collections).some(
      (c) => c.commerce === "product" && Object.hasOwn(c.columns, "stockQuantity"),
    );
  }

  async completeOrder(id: number): Promise<void> {
    if (!Number.isSafeInteger(id) || id < 1) {
      throw new Error("Invalid order ID.");
    }
    const schema = await this.schema();
    const namespace = schema.name ? abilityNamespace(schema.name) : "";
    if (!namespace) {
      throw new Error("Order actions are unavailable for this store.");
    }
    await this.requestJson({
      method: "POST",
      path: `/wp-abilities/v1/abilities/${encodeURIComponent(namespace)}/complete-order/run`,
      body: { input: { id } },
    });
  }

  toNative(c: Collection, values: Row): Row {
    const terms = this.nativeConfig(c.name)?.terms ?? {};
    const result: Row = {};
    const meta: Row = {};
    for (const [key, v] of Object.entries(values)) {
      if (key === c.primaryKey) continue;
      if (key in terms) result[terms[key]] = v;
      else if (key === c.title) result.title = v;
      else if (key === c.content) result.content = v;
      else if (key === c.slug) result.slug = v;
      else if (key === c.excerpt) result.excerpt = v;
      else if (key === "status") result.status = typeof v === "string" ? toWpStatus(v) : v;
      else if (key === "publishedAt") result.date_gmt = v;
      else meta[key] = v;
    }
    if (Object.keys(meta).length) result.meta = meta;
    return result;
  }

  private isOwnSubmission(row: Row, author: number): boolean {
    return row.author === author && (row.status === "draft" || row.status === "pending");
  }

  /** A null row means Add New. No record exists yet to resolve conditional rules. */
  usesNativeEditor(c: Collection, row: Row | null, editable: boolean): boolean {
    const author = this.contributorId(c);
    if (c.access.update === "contributor" && !allowed(c.access.update, this.role)) {
      if (author === undefined || (row && !this.isOwnSubmission(row, author))) return false;
    }
    const role = this.currentRole;
    const isStaticWritableRule = (rule: unknown) =>
      (rule === undefined ||
        rule === true ||
        rule === "anyone" ||
        (rule === "authenticated" && role !== "guest") ||
        isRoleRule(rule)) &&
      allowed(rule, role);
    const isPostCollection =
      Boolean(this.nativeConfig(c.name)) ||
      (this.inferNativePostEditor &&
        c.kindType === "post" &&
        typeof c.route === "string" &&
        c.route.startsWith("/wp/v2/") &&
        (author !== undefined || isStaticWritableRule(c.access.update)));
    if (!isPostCollection || !c.content || !editable) return false;
    if (row === null && !(isStaticWritableRule(c.access.read) && (author !== undefined
      ? this.canCreate(c)
      : isStaticWritableRule(c.access.create) && isStaticWritableRule(c.access.update)))) {
      return false;
    }
    // Gutenberg submits the core fields together, so fall back to the form
    // when any of them is masked, read-only or conditional.
    return [c.content, c.title, c.slug, c.excerpt, "status", "publishedAt"].every((key) => {
      if (!key || !c.columns[key]) return true;
      const column = c.columns[key];
      return row === null
        ? [column.read, column.create, column.write].every(isStaticWritableRule)
        : key in row && isStaticWritableRule(column.write);
    });
  }

  async list(c: Collection, opts: ListOptions, signal?: AbortSignal): Promise<ListResult> {
    const q = new URLSearchParams();
    if (c.access.update === "contributor" && allowed(c.access.update, this.role)) q.set("sp_review", "1");
    // Published is a separate reading list. The default list stays private to this author.
    const author = opts.status === "published" ? undefined : this.contributorId(c);
    const statuses = this.statuses(c);
    const filter = opts.status && opts.status !== "all" && (author === undefined || statuses.includes(opts.status))
      ? opts.status
      : undefined;
    // Only core knows when a product last changed, so a list in that order still reads it.
    const isNative =
      this.listsNatively(c) || (opts.orderBy === "_modified" && Boolean(this.nativeConfig(c.name)));
    if (isNative) {
      q.set("context", "view");
      if (author !== undefined) q.set("author", String(author));
      if (filter) {
        q.set("status", toWpStatus(filter));
      } else if (author !== undefined) {
        q.set("status", statuses.join(","));
      } else if (statuses.length && this.canListAllStatuses(c)) {
        q.set("status", statuses.map(toWpStatus).join(","));
      }
      q.set("per_page", String(opts.perPage));
      q.set("page", String(opts.page));
      if (opts.search) q.set("search", opts.search);
      if (opts.orderBy) {
        q.set(
          "orderby",
          opts.orderBy === c.title ? "title" : opts.orderBy === "_modified" ? "modified" : "id",
        );
      }
      q.set("order", opts.direction ?? "desc");
    } else {
      q.set("limit", String(opts.perPage + 1));
      q.set("offset", String((opts.page - 1) * opts.perPage));
      const where: Row = {};
      if (opts.search && c.title) {
        const forms = [{ ilike: `%${opts.search}%` }];
        // WordPress may store "&" escaped, which the title shown does not tell.
        const stored = escapeText(opts.search);
        if (storesEscaped(c) && stored !== opts.search) forms.push({ ilike: `%${stored}%` });
        where[c.title] = forms.length > 1 ? { OR: forms } : forms[0];
      }
      if (author !== undefined) {
        where.author = author;
        where.status = { in: statuses };
      }
      if (filter && "status" in c.columns) where.status = filter;
      if (Object.keys(where).length) {
        q.set("where", JSON.stringify(where));
      }
      if (opts.orderBy) {
        q.set("orderBy", `${opts.direction === "asc" ? "" : "-"}${opts.orderBy}`);
      }
    }
    let result: AdminResponse;
    try {
      result = await this.requestRaw({
        signal,
        path: isNative ? this.targetPath(c.name, `?${q}`) : `${this.facadePath(c)}?${q}`,
        ...(isNative ? { needsHeaders: true } : {}),
      });
    } catch (error) {
      // A deleted last page is empty on the facade but out of range on the posts API.
      if (
        isNative &&
        opts.page > 1 &&
        error instanceof AdminApiError &&
        error.status === 400 &&
        error.code === "rest_post_invalid_page_number"
      ) {
        return { rows: [], hasMore: false };
      }
      throw error;
    }
    const envelope = !isNative && isRow(result.body) ? result.body : null;
    const cursor = envelope ? (text(envelope.cursor) ?? text(envelope.nextCursor)) : undefined;
    const rows = isNative ? result.body : unwrapEnvelope(result.body);
    if (!Array.isArray(rows)) throw new Error("Expected a list from the API.");
    const review = isNative
      ? headerValue(result.headers, "X-SpacePress-Proposals")?.split(",").map(Number)
      : envelope?.proposalIds;
    const totalHeader = headerValue(result.headers, "X-WP-Total");
    const total = isNative
      ? (totalHeader === undefined ? undefined : Number(totalHeader))
      : envelope?.total;
    return {
      hasMore: Boolean(cursor) || rows.length > opts.perPage,
      ...(Array.isArray(review) ? { proposalIds: review.filter(isAuthorId) } : {}),
      rows: rows
        .slice(0, opts.perPage)
        .map((r: unknown) => (isNative ? this.fromNative(c, r) : this.fromFacade(c, r))),
      total: typeof total === "number" && Number.isFinite(total) ? total : undefined,
    };
  }

  async read(c: Collection, id: string, signal?: AbortSignal): Promise<{ row: Row; editable: boolean }> {
    const author = this.contributorId(c);
    let editable = allowed(c.access.update, this.currentRole) || author !== undefined;
    const record = (row: Row) => ({
      row,
      editable: editable && (author === undefined || this.isOwnSubmission(row, author)),
    });
    const nativeTransport = this.nativeConfig(c.name);
    if (!nativeTransport || author !== undefined) {
      // The facade includes stored block markup and the live revision needed for a proposal.
      const payload = await this.requestJson({ path: this.facadeRecordPath(c, id), signal });
      return record(this.fromFacadeRecord(c, payload));
    }
    const basePath = `${nativeTransport.path}/${encodeURIComponent(id)}`;
    let value: unknown;
    try {
      value = await this.requestJson({
        signal,
        path: `${basePath}?context=${editable ? "edit" : "view"}`,
      });
    } catch (error: unknown) {
      const status = error instanceof AdminApiError ? error.status : undefined;
      if (!editable || (status !== 401 && status !== 403)) throw error;
      value = await this.requestJson({ path: `${basePath}?context=view`, signal });
      editable = false;
    }
    return record(this.fromNative(c, value));
  }

  /** `<apiPrefix>/<name>`: a collection's or a global's facade route. */
  private namedPath(name: string): string {
    return `${this.apiPrefix}/${encodeURIComponent(name)}`;
  }

  private facadePath(c: Collection, id?: string): string {
    const base = this.namedPath(c.name);
    return id ? `${base}/${encodeURIComponent(id)}` : base;
  }

  private proposalRow(staged: Row): Row {
    if (!isRow(staged.row) || !text(staged._rev)) throw new Error("Missing proposal revision.");
    return { ...staged.row, _rev: staged._rev };
  }

  async proposal(c: Collection, id: string, signal?: AbortSignal): Promise<Row | null> {
    try {
      return this.proposalRow(await this.requestRow({ path: this.facadePath(c, id) + "/staged", signal }));
    } catch (error) {
      if (error instanceof AdminApiError && error.status === 404) return null;
      throw error;
    }
  }

  async propose(c: Collection, id: string, changes: Row): Promise<Row> {
    if (!text(changes._rev)) throw new Error("Reload this record before proposing changes.");
    return this.proposalRow(await this.requestRow({
      path: this.facadePath(c, id) + "/staged",
      method: "PATCH",
      body: changes,
    }));
  }

  async compareProposal(c: Collection, id: string, signal?: AbortSignal) {
    const data = await this.requestRow({
      path: this.facadePath(c, id) + "/staged/compare", signal,
    });
    if (data.proposal !== true || !Array.isArray(data.changes) || typeof data._rev !== "string" || !data._rev) {
      throw new Error("This suggestion is no longer waiting for review.");
    }
    const changes = data.changes.map((item: unknown) => {
      const change = object(item);
      const field = text(change.field);
      if (!field || !c.columns[field] || !("live" in change) || !("staged" in change)) {
        throw new Error("Reload this suggestion to review the latest changes.");
      }
      return { label: c.columns[field].label, live: change.live, staged: change.staged };
    });
    return { changes, revision: data._rev, author: isRow(data.by) ? text(data.by.name) : undefined };
  }

  async decideProposal(c: Collection, id: string, revision: string, accept: boolean): Promise<void> {
    const path = this.facadePath(c, id) + "/staged";
    await this.requestRaw(accept
      ? { path: path + "/promote", method: "POST", body: { _rev: revision } }
      : { path: path + "?_rev=" + encodeURIComponent(revision), method: "DELETE" });
  }

  async save(c: Collection, values: Row, id?: string): Promise<Row> {
    // Match read() so contributor forms send the revision as a write condition.
    const isNative = this.nativeConfig(c.name) && (!id || this.contributorId(c) === undefined);
    const payload = await this.requestJson({
      path: isNative ? this.targetPath(c.name, id ? `/${encodeURIComponent(id)}` : "") : this.facadeRecordPath(c, id),
      method: id && !isNative ? "PATCH" : "POST",
      body: isNative ? this.toNative(c, values) : values,
    });
    if (!isNative) return this.fromFacadeRecord(c, payload);
    const saved = this.fromNative(c, payload);
    return this.saveDroppedLinks(c, values, saved).catch((error: unknown) => {
      throw id ? error : new LinksNotSavedError(saved, error);
    });
  }

  /** WordPress's route on an older SpacePress answers 200 but keeps a list of links as it was. */
  private async saveDroppedLinks(c: Collection, values: Row, saved: Row): Promise<Row> {
    const ids = (value: unknown) => (Array.isArray(value) ? value : []).join();
    const dropped = Object.keys(values).filter(
      (key) => c.columns[key]?.type === "refList" && key in saved && ids(saved[key]) !== ids(values[key]),
    );
    if (!dropped.length) return saved;
    const row = await this.requestRow({
      path: this.facadePath(c, String(saved[c.primaryKey])),
      method: "PATCH",
      body: Object.fromEntries(dropped.map((key) => [key, values[key]])),
    });
    return { ...saved, ...Object.fromEntries(dropped.map((key) => [key, row[key]])) };
  }

  async remove(c: Collection, id: string): Promise<void> {
    await this.requestRaw({
      path: this.targetPath(c.name, `/${encodeURIComponent(id)}`),
      method: "DELETE",
    });
  }

  readGlobal(name: string): Promise<Row> {
    return this.requestRow({ path: this.namedPath(name) });
  }

  saveGlobal(name: string, changes: Row): Promise<Row> {
    return this.requestRow({ path: this.namedPath(name), method: "PATCH", body: changes });
  }

  /** Records a reference can point to, matching `search`. */
  async searchRecords(
    reference: NonNullable<Column["reference"]>,
    search: string,
    signal?: AbortSignal,
  ): Promise<Choice[]> {
    const target = await this.collectionSpec(reference.collection);
    const { rows } = await this.list(target, { page: 1, perPage: 30, search }, signal);
    return this.recordChoices(target, reference.column, rows);
  }

  /** The records a field already points to. One the viewer may not read is left out. */
  async recordsById(
    reference: NonNullable<Column["reference"]>,
    ids: readonly string[],
    numeric: boolean,
    signal?: AbortSignal,
  ): Promise<Choice[]> {
    const target = await this.collectionSpec(reference.collection);
    const pages = await this.inPages(ids, async (page) => {
      const where = { [reference.column]: { in: numeric ? page.map(Number) : page } };
      const query = new URLSearchParams({ where: JSON.stringify(where), limit: String(page.length) });
      const rows = unwrapEnvelope(
        await this.requestJson({ path: `${this.facadePath(target)}?${query}`, signal }),
      );
      if (!Array.isArray(rows)) throw new Error("Expected a list from the API.");
      return rows.map((row) => this.fromFacade(target, row));
    });
    return this.recordChoices(target, reference.column, pages);
  }

  private recordChoices(target: Collection, column: string, rows: Row[]): Choice[] {
    return rows.flatMap((row) => {
      const key = row[column];
      if (typeof key !== "string" && typeof key !== "number") return [];
      const title = target.title ? row[target.title] : undefined;
      const label = typeof title === "string" || typeof title === "number" ? String(title) : "";
      return [{ value: String(key), label: label || `#${String(row[target.primaryKey] ?? key)}` }];
    });
  }

  private async inPages<T>(
    ids: readonly string[],
    load: (page: string[]) => Promise<T[]>,
  ): Promise<T[]> {
    const pages: Promise<T[]>[] = [];
    for (let i = 0; i < ids.length; i += MAX_IDS) pages.push(load(ids.slice(i, i + MAX_IDS)));
    return (await Promise.all(pages)).flat();
  }

  private async media(query: string, signal?: AbortSignal): Promise<Choice[]> {
    const response = await this.requestJson({ signal, path: `/wp/v2/media?${query}` });
    if (!Array.isArray(response)) throw new Error("Expected media results.");
    return response.map(mediaChoice);
  }

  searchMedia(search: string, signal?: AbortSignal, accept?: string): Promise<Choice[]> {
    const type = accept === "image" ? "&media_type=image" : "";
    return this.media(`per_page=30&search=${encodeURIComponent(search)}${type}`, signal);
  }

  mediaById(ids: readonly string[], signal?: AbortSignal): Promise<Choice[]> {
    return this.inPages(ids, (page) =>
      this.media(`include=${page.join(",")}&per_page=${page.length}`, signal),
    );
  }

  async uploadMedia(file: File): Promise<Choice> {
    const formData = new FormData();
    formData.append("file", file);
    const row = await this.requestRow({ path: "/wp/v2/media", method: "POST", formData });
    if (typeof row.id !== "number") throw new Error("The upload returned no file identity.");
    return mediaChoice(row);
  }

  getFile(bucket: string, id: string | number): Promise<Row> {
    return this.requestRow({
      path: `${this.apiPrefix}/files/${encodeURIComponent(bucket)}/${encodeURIComponent(String(id))}`,
    });
  }

  uploadFile(bucket: string, file: File): Promise<Row> {
    const formData = new FormData();
    formData.append("file", file);
    return this.requestRow({
      path: `${this.apiPrefix}/files/${encodeURIComponent(bucket)}`,
      method: "POST",
      formData,
    });
  }
}

export type RestProxyCaller = (input: {
  method: HttpMethod;
  path: string;
  body?: Record<string, unknown>;
  upload?: { filename: string; contentType: string; base64: string };
  signal?: AbortSignal;
}) => Promise<AdminResponse>;

/** What the proxy accepts in one request. */
const MAX_PROXY_UPLOAD = 16 * 1024 * 1024;

async function proxyUpload(form: FormData) {
  const file = form.get("file");
  if (!(file instanceof File)) throw new Error("Choose a file to upload.");
  if (file.size > MAX_PROXY_UPLOAD) {
    throw new Error("Choose a file up to 16 MB, or add larger files in the full admin.");
  }
  const bytes = new Uint8Array(await file.arrayBuffer());
  let binary = "";
  // Spreading a whole photo into one call overflows the stack.
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return {
    filename: file.name.replace(/[/\\\r\n\0]/g, "-").slice(-255) || "upload",
    contentType: file.type || "application/octet-stream",
    base64: btoa(binary),
  };
}

/**
 * Adapt a Spacefast control-plane REST proxy (`POST /v1/spaces/{spaceId}/content/rest`)
 * into an `AdminTransport`.
 */
export function createRestProxyTransport(callRest: RestProxyCaller): AdminTransport {
  return {
    request: async (req) => {
      return callRest({
        method: req.method ?? "GET",
        path: req.path,
        body: isRow(req.body) ? req.body : undefined,
        ...(req.formData ? { upload: await proxyUpload(req.formData) } : {}),
        signal: req.signal,
      });
    },
  };
}

export type ApiFetchLike = (options: {
  path?: string;
  url?: string;
  method?: string;
  data?: unknown;
  body?: FormData;
  parse?: boolean;
  signal?: AbortSignal;
}) => Promise<unknown>;

/**
 * Adapt WordPress's `@wordpress/api-fetch` into an `AdminTransport`.
 * Routes under `apiPrefix` (default `/spacepress/v1`) are sent to `apiBaseUrl` via `url`
 * so `api-fetch` preserves nonce/cookie middleware for custom namespaces.
 */
/** A Response's headers as a plain record (anything with `forEach`, so test doubles work too). */
function headerRecord(headers: { forEach(cb: (value: string, key: string) => void): void }) {
  const record: Record<string, string> = {};
  headers.forEach((value, key) => {
    record[key] = value;
  });
  return record;
}

export function createApiFetchTransport(
  apiFetchFn: ApiFetchLike,
  options: { apiBaseUrl: string; apiPrefix?: string },
): AdminTransport {
  const apiPrefix = (options.apiPrefix ?? "/spacepress/v1").replace(/\/+$/, "");
  const apiBaseUrl = options.apiBaseUrl.replace(/\/+$/, "");
  return {
    request: async (req) => {
      const target =
        req.path === apiPrefix || req.path.startsWith(`${apiPrefix}/`) || req.path.startsWith(`${apiPrefix}?`)
          ? { url: `${apiBaseUrl}${req.path.slice(apiPrefix.length)}` }
          : { path: req.path };
      const fetchOptions: Parameters<ApiFetchLike>[0] = {
        ...target,
        method: req.method,
        data: req.formData ? undefined : req.body,
        body: req.formData,
        signal: req.signal,
      };
      if (req.needsHeaders) {
        fetchOptions.parse = false;
      }
      try {
        const raw = await apiFetchFn(fetchOptions);
        if (typeof Response !== "undefined" && raw instanceof Response) {
          const body = raw.status === 204 ? null : await raw.json().catch(() => null);
          return { status: raw.status, headers: headerRecord(raw.headers), body };
        }
        return { status: 200, headers: {}, body: raw };
      } catch (error: unknown) {
        if (typeof Response !== "undefined" && error instanceof Response) {
          const body = await error.json().catch(() => ({ message: error.statusText || "Request failed." }));
          return { status: error.status, headers: headerRecord(error.headers), body };
        }
        if (isRow(error)) {
          const data = isRow(error.data) ? error.data : {};
          const status = Number(error.status ?? data.status);
          if (Number.isFinite(status) && status >= 400 && status < 600) {
            return { status, headers: {}, body: error };
          }
        }
        throw error;
      }
    },
  };
}
