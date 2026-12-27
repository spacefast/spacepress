// The WordPress login a browser client belongs to. Part of the client; another client of the same REST
// API can use `createSession` with `sessionFetch` from it.
//
// The browser sends its login cookie with every request, so a request runs as whoever is signed in
// when it arrives. A session names the account it started with on each request, and the server
// refuses it once another account is signed in (`SpacePress\Islands::refuse_other_user`).

/**
 * What a SpacePress page prints for the client (`SpacePress\Islands::clientData`), and what WordPress
 * answers a page that prints nothing: the REST root as a path on the site, the app API's namespace,
 * and a signed-in visitor's REST nonce. A signed-out page (cached, prebuilt, exported) has no nonce.
 */
export interface SpacePressSessionData {
  root?: string;
  api?: string;
  sse?: boolean;
  nonce?: string;
  nonceEndpoint?: string;
  /** Proof that the nonce belongs to the WordPress login session that rendered the page. */
  nonceSession?: string;
  /** The account the client keeps to (0: a static page opened signed out); the server refuses its requests as any other. */
  user?: number;
  /** On a cached page of a host whose cookie may sign its visitor in on the API: where to ask for the account. */
  session?: string;
}

export interface SpacePressSessionOptions {
  /** The REST root requests go to, when the caller names it. Default: the page's own WordPress. */
  root?: string;
  /** The app API's `/me`, asked when WordPress's own answer doesn't settle whose session it is. */
  me: () => string;
  /** The error a failed request rejects with. */
  error: (status: number, code: string, detail: string, cause?: unknown) => Error;
  fetch?: (input: string, init: RequestInit) => Promise<Response>;
  /** The question a page that prints no data asks was answered: with the data, or null when there is none. */
  onData?: (data: SpacePressSessionData | null) => void;
}

export interface SpacePressSession {
  /** What the page printed or WordPress answered; null when it has no answer. */
  data: SpacePressSessionData | null;
  /** The REST root the session belongs to, once it is known. Its nonce and account go nowhere else. */
  readonly root: string | undefined;
  /** For a request sent now: without cookies while nobody has said whose they are, so no account's data is shown before one is kept to. */
  readonly credentials: "same-origin" | "omit";
  /** False until the page or WordPress has said whose session this is: a static or a publicly cached page doesn't. */
  known: boolean;
  /** The current REST nonce of a signed-in visitor. */
  nonce: string | undefined;
  /**
   * Asks for the session when it isn't known yet. Nothing may be sent before it resolves. A cached
   * page's reads don't ask: it says where the API is. Its first `write` needs an account, and so does
   * whatever compares one, or a later write could run as another. `signal` ends this wait alone.
   */
  ready(write: boolean, signal?: AbortSignal | null): Promise<void>;
  /** Replaces an expired nonce while the same login is active; false when there is no new one. */
  renew(): Promise<boolean>;
}

/** @internal The data a page prints, or null. */
export function pageData(): SpacePressSessionData | null {
  // The script element WordPress prints, by tag and type as well as id: post content may carry an
  // element with the same id (kses allows `id`), which getElementById would find first.
  const doc = (globalThis as { document?: { querySelector(selector: string): { textContent: string | null } | null } }).document;
  return sessionData(doc?.querySelector?.('script[type="application/json"][id="wp-script-module-data-@spacepress/client"]')?.textContent);
}

function sessionData(text: string | null | undefined): SpacePressSessionData | null {
  try {
    const data: unknown = JSON.parse(text ?? "");
    return typeof data === "object" && data !== null && !Array.isArray(data) ? (data as SpacePressSessionData) : null;
  } catch {
    return null;
  }
}

/**
 * `url` when it is on the page's own origin, where the browser's login cookie goes along; else null.
 */
function onPageOrigin(url: string | undefined): URL | null {
  const page = globalThis as { document?: { baseURI?: string }; location?: { href: string }; origin?: string };
  const href = page.location?.href;
  if (url === undefined || href === undefined) return null;
  try {
    // A `srcdoc` frame and a `blob:` worker have an origin, though a path doesn't resolve against their address.
    const origin = page.origin ?? new URL(href).origin;
    const base = page.document?.baseURI ?? href;
    const parsed = new URL(url, base.startsWith("blob:") ? origin : base);
    parsed.pathname = parsed.pathname.replace(/\/{2,}/g, "/"); // a server reads `//blog` as `/blog`
    return parsed.origin !== "null" && parsed.origin === origin ? parsed : null;
  } catch {
    return null;
  }
}

/** The path of the WordPress a REST root belongs to: `/` for `/wp-json`, `/blog/` for `/blog/?rest_route=/`. */
function siteOf(root: URL): string {
  const path = root.searchParams.has("rest_route") ? `${root.pathname}/` : root.pathname.replace(/\/+$/, "").replace(/[^/]*$/, "");
  return path.replace(/[^/]+\.php\/+$/, "").replace(/\/+$/, "") + "/";
}

/** Whether `url` is the REST root `root` or a route below it. `?rest_route=` reaches the same API without pretty permalinks. */
function within(url: URL, root: URL | null): boolean {
  if (root === null) return false;
  if (url.searchParams.has("rest_route")) return siteOf(url) === siteOf(root);
  // `/index.php/wp-json` is `/wp-json` on a server that rewrites nothing.
  const path = (u: URL) => `${u.pathname.replace(/\/index\.php(?=\/)/, "").replace(/\/+$/, "")}/`;
  return !root.searchParams.has("rest_route") && path(url).startsWith(path(root));
}

/** `url` as no cache or service worker has stored it: an earlier answer may be another account's. */
const unstored = (url: string) => `${url}${url.includes("?") ? "&" : "?"}_=${crypto.randomUUID?.() ?? String(Math.random()).slice(2)}`;

/** Whether a session of this cached page exists. */
let pageHasSession = false;
/**
 * How long ago (seconds) a cached page's new client took its login. The page's first client may be created
 * long after the page was opened (a component loads it on its first click), so it counts from the page's
 * own request; a client created later, as after a sign-in, counts from its creation.
 */
function sessionAge(): () => string {
  const clock = globalThis.performance;
  // `now()` may stop while the device sleeps; the wall clock does not.
  const elapsed = () => Math.max(clock.now(), Date.now() - clock.timeOrigin);
  // Node's types know no "navigation" entries.
  const page = (clock as unknown as { getEntriesByType(type: string): { fetchStart?: number }[] }).getEntriesByType("navigation")[0];
  const since = pageHasSession ? elapsed() : page?.fetchStart ?? elapsed();
  pageHasSession = true;
  return () => (Math.max(0, elapsed() - since) / 1000).toFixed(3);
}

const SAME_ORIGIN = { credentials: "same-origin", mode: "same-origin", cache: "no-store" } as const;

/** The session of the WordPress at `root`, or null when `root` isn't on the page's origin. */
export function createSession(options: SpacePressSessionOptions): SpacePressSession | null {
  const named = onPageOrigin(options.root);
  if (options.root !== undefined && named === null) return null;
  /** Data of another REST API on this origin has nothing to say about the named one. */
  const applies = (data: SpacePressSessionData | null) => (data !== null && (named === null || within(named, onPageOrigin(data.root))) ? data : null);
  const send = options.fetch ?? ((input: string, init: RequestInit) => globalThis.fetch(input, init));
  const own = applies(pageData());
  // The WordPress to ask. An exported page names a hosted site, which this origin can't answer for.
  const at = named ?? onPageOrigin(own?.root);
  // A nonce without an account is what a page of an earlier runtime printed: WordPress ties it to its login.
  const known = own !== null && (own.user !== undefined || own.nonce !== undefined || at === null);
  // A cached page names no account. The server refuses a login that began after the page was opened.
  const age = own !== null && !known ? sessionAge() : null;
  const question = `${at?.origin ?? ""}${own?.session ?? `${at === null ? "/" : siteOf(at)}wp-admin/admin-ajax.php?action=spacepress_client`}`;
  let asking: Promise<void> | null = null;

  const unexpected = (status: number) => options.error(0, "network_error", `WordPress session: unexpected answer (HTTP ${status})`);
  async function get(url: string): Promise<{ status: number; body: SpacePressSessionData | null }> {
    try {
      const res = await send(unstored(url), { ...SAME_ORIGIN, redirect: "manual" });
      const text = await res.text();
      return { status: res.status, body: res.ok || res.status === 409 ? sessionData(text) : null };
    } catch (e) {
      throw options.error(0, "network_error", "WordPress session", e);
    }
  }

  /**
   * Asks WordPress for what a rendered page prints, once (`SpacePress\Islands::client_session`). On a
   * static page a server that has no such answer (an exported site, an older runtime) and no accounts
   * either leaves the client a visitor. Anything else (offline, a service worker's fallback page, an access gate) fails the
   * request, which is never sent as a visitor's instead, and the next request asks again.
   */
  async function ask(): Promise<void> {
    const { status, body } = await get(age === null ? question : `${question}&age=${age()}`);
    if (status === 409) throw options.error(409, "session_changed", "The WordPress login session changed. Reload the page.");
    let data: SpacePressSessionData | null = null;
    if (typeof body?.root === "string") data = applies(body);
    // A cached page that says where to ask gets no other answer: `/me` can't tell when a login began.
    else if (own?.session !== undefined || (at === null ? ![400, 404, 405].includes(status) : [408, 425, 429].includes(status) || status >= 500)) throw unexpected(status);
    // Whoever answered, the browser's cookie may still sign in on the API.
    if (data === null) data = await whoami();
    session.data = data ?? own;
    session.nonce = session.data?.nonce;
    session.known = true;
    options.onData?.(session.data);
  }

  /**
   * The account a request without a nonce runs as, from the API itself: a frontend may forward only the
   * REST root to WordPress, and WordPress may keep `wp-admin` elsewhere. Null when it has no accounts.
   */
  async function whoami(): Promise<SpacePressSessionData | null> {
    const { status, body } = await get(options.me());
    if ([400, 404, 405].includes(status)) return null;
    if (body === null || !("data" in body)) throw unexpected(status);
    return { ...own, root: options.root ?? own?.root ?? "/wp-json/", user: (body as { data: { id?: number } | null }).data?.id ?? 0 };
  }

  const session: SpacePressSession = {
    data: own,
    get credentials() {
      return session.known || session.data !== null ? "same-origin" : "omit";
    },
    get root() {
      return options.root ?? session.data?.root;
    },
    known,
    nonce: own?.nonce,
    ready(write: boolean, signal?: AbortSignal | null): Promise<void> {
      if (session.known || (!write && session.data !== null)) return Promise.resolve();
      asking ??= ask().finally(() => {
        asking = null;
      });
      // A read from a known address goes on when the question fails, as a visitor's (`credentials`).
      const answered = write || at === null ? asking : asking.catch(() => undefined);
      if (!signal) return answered;
      return new Promise((resolve, reject) => {
        const abort = () => reject(signal.reason);
        if (signal.aborted) abort();
        signal.addEventListener("abort", abort, { once: true });
        answered.then(resolve, reject).finally(() => signal.removeEventListener("abort", abort));
      });
    },
    /** The server issues a fresh nonce only while the login session that got the first one is active. */
    async renew(): Promise<boolean> {
      const { nonceEndpoint, nonceSession } = session.data ?? {};
      if (typeof nonceEndpoint !== "string" || typeof nonceSession !== "string") return false;
      let res: Response;
      let text: string;
      try {
        res = await send(unstored(nonceEndpoint), { ...SAME_ORIGIN, headers: { "x-spacepress-rest-session": nonceSession } });
        text = res.ok ? (await res.text()).trim() : "";
      } catch {
        return false;
      }
      if (res.status === 409) throw options.error(409, "session_changed", "The WordPress login session changed. Reload the page.");
      if (!/^[a-z0-9]{10}$/i.test(text)) return false;
      session.nonce = text;
      return true;
    },
  };
  return session;
}

/** @internal Whether WordPress refused the request's nonce. The app API puts core's error code in a header. */
export function nonceExpired(res: Response, body: unknown): boolean {
  return res.status === 403 && (
    (body as { code?: unknown } | null | undefined)?.code === "rest_cookie_invalid_nonce" || res.headers?.get("spacepress-reason") === "rest_cookie_invalid_nonce"
  );
}

/** A body the caller may still change, as it is now. */
function bodyNow(body: RequestInit["body"]): RequestInit["body"] {
  if (body instanceof FormData) {
    const copy = new FormData();
    for (const [name, value] of body as unknown as Iterable<[string, string | File]>) {
      if (typeof value === "string") copy.append(name, value);
      else copy.append(name, value, value.name);
    }
    return copy;
  }
  if (body instanceof URLSearchParams) return new URLSearchParams(body);
  return body instanceof ArrayBuffer || ArrayBuffer.isView(body) ? new Blob([body as ArrayBuffer]) : body;
}

/**
 * `fetch` for a client of its own making: each request to the session's REST API waits for the session,
 * names its account and carries its nonce, and is sent once more when only the nonce had expired. A
 * request that brings an `Authorization` header or a nonce, omits credentials or goes anywhere else is
 * sent as it is. Before comparing accounts on a cached page, await `session.ready(true)`.
 */
export function sessionFetch(session: SpacePressSession, send: typeof fetch = (input, init) => globalThis.fetch(input, init)): typeof fetch {
  let preservesOmit: boolean | undefined;
  return (async (input: Parameters<typeof fetch>[0], given: RequestInit = {}) => {
    // Read before anything is awaited: the caller may change its input once the call returns.
    const request = input instanceof Request ? input : null;
    const address = request?.url ?? String(input);
    const init = { ...given, body: bodyNow(given.body) };
    const headers = new Headers(init.headers ?? request?.headers);
    const url = onPageOrigin(address);
    const elsewhere = () => url === null || (session.root !== undefined && !within(url, onPageOrigin(session.root)));
    if (headers.has("authorization") || headers.has("x-wp-nonce") || (init.credentials ?? request?.credentials) === "omit" || elsewhere()) return send(request ?? address, given);
    // Some fetch implementations report "include" even on a Request created with "omit".
    // In that case only an explicit mode in the second argument can opt into session headers.
    if (request && init.credentials !== "same-origin" && init.credentials !== "include") {
      preservesOmit ??= new Request(address, { credentials: "omit" }).credentials === "omit";
      if (!preservesOmit) return send(request, given);
    }
    const kept = request?.clone();
    const method = (init.method ?? request?.method ?? "GET").toUpperCase();
    // WordPress runs a GET as the method these name.
    const overridden = headers.has("x-http-method-override") || url?.searchParams.has("_method") === true;
    await session.ready(overridden || (method !== "GET" && method !== "HEAD"), init.signal ?? request?.signal);
    if (elsewhere()) return send(kept ?? address, { ...init, headers }); // a static page learns its root with the answer
    const attempt = () => {
      if (session.nonce !== undefined) headers.set("x-wp-nonce", session.nonce);
      if (session.data?.user !== undefined) headers.set("x-spacepress-user", String(session.data.user));
      return send(kept?.clone() ?? address, { ...init, headers, credentials: session.credentials });
    };
    let res = await attempt();
    const sent = headers.get("x-wp-nonce");
    if (sent !== null && res.status === 403 && !(init.body instanceof ReadableStream)
      && nonceExpired(res, await res.clone().json().catch(() => null)) && (await session.renew())) res = await attempt();
    const renewed = sent === null ? null : res.headers.get("x-wp-nonce");
    if (renewed) session.nonce = renewed;
    return res;
  }) as typeof fetch;
}
