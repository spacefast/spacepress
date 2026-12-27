// What next/server gives a middleware.ts or proxy.ts. Each file runs unchanged, and `answer` turns what it
// returns into what sp/app/proxy.ts sends. Something missing here throws, and the site then answers 500: a check
// that can't run must never let a visitor through.
const missing = (what) => { throw new Error(`${what} isn't available in sp/app/proxy.ts`); };
const text = (value) => String(value ?? "");
const decode = (value) => { try { return decodeURIComponent(value); } catch { return undefined; } };

/** next/dist/server/web/next-url.js: one name for this machine, and an address written without `user:password@` or an empty `?` and `#`. */
const LOCAL = /^(?:127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}|\[::1\]|localhost)$/;
function parsed(input, base) {
  const url = base === undefined ? new URL(text(input)) : new URL(text(input), text(base));
  if (LOCAL.test(url.hostname)) url.hostname = "localhost";
  return url;
}
const unslashed = (path) => path.replace(/\/$/, "") || "/";
export class NextURL {
  constructor(input, base) {
    this.own = parsed(input, base);
    this.slash = this.own.pathname !== "/" && this.own.pathname.endsWith("/");
    this.toString = () => this.href;
    this.toJSON = () => this.href;
  }
  get href() {
    // Another path keeps the slash the address came with, or came without.
    const { protocol, host, pathname, search, hash } = this.own;
    const path = !this.slash ? unslashed(unslashed(pathname)) : pathname.endsWith("/") || !pathname.startsWith("/") ? pathname : `${pathname}/`;
    return `${protocol}//${host}${path}${search}${hash}`;
  }
  set href(value) {
    this.own = parsed(value);
    this.slash = this.own.pathname !== "/" && this.own.pathname.endsWith("/");
  }
  get username() { return this.own.username; }
  set username(value) { this.own.username = value; }
  get password() { return this.own.password; }
  set password(value) { this.own.password = value; }
  get origin() { return this.own.origin; }
  get protocol() { return this.own.protocol; }
  set protocol(value) { this.own.protocol = value; }
  get host() { return this.own.host; }
  set host(value) { this.own.host = value; }
  get hostname() { return this.own.hostname; }
  set hostname(value) { this.own.hostname = value; }
  get port() { return this.own.port; }
  set port(value) { this.own.port = value; }
  get pathname() { return this.own.pathname; }
  set pathname(value) { this.own.pathname = value; }
  get search() { return this.own.search; }
  set search(value) { this.own.search = value; }
  get searchParams() { return this.own.searchParams; }
  get hash() { return this.own.hash; }
  set hash(value) { this.own.hash = value; }
  get basePath() { return ""; }
  get locale() { return ""; }
  get defaultLocale() { return undefined; }
  get domainLocale() { return undefined; }
  get buildId() { return missing("nextUrl.buildId"); }
  clone() { return new NextURL(this.href); }
}

// Cookies work as in next/dist/compiled/@edge-runtime/cookies, step by step: a check may read any of it back.
const nameOf = (one) => typeof one === "string" ? one : one.name;
/** The parts of a Cookie or Set-Cookie line. A value that can't be decoded is left out. */
function parts(line) {
  const all = new Map();
  for (const pair of line.split(/; */)) {
    if (!pair) continue;
    const at = pair.indexOf("=");
    const value = at < 0 ? "true" : decode(pair.slice(at + 1));
    if (value !== undefined) all.set(at < 0 ? pair : pair.slice(0, at), value);
  }
  return all;
}
/** One Set-Cookie line. */
function line(cookie) {
  const list = [`${cookie.name}=${encodeURIComponent(cookie.value ?? "")}`];
  if (cookie.path) list.push(`Path=${cookie.path}`);
  if (cookie.expires || cookie.expires === 0) list.push(`Expires=${(typeof cookie.expires === "number" ? new Date(cookie.expires) : cookie.expires).toUTCString()}`);
  if (typeof cookie.maxAge === "number") list.push(`Max-Age=${cookie.maxAge}`);
  if (cookie.domain) list.push(`Domain=${cookie.domain}`);
  if (cookie.secure) list.push("Secure");
  if (cookie.httpOnly) list.push("HttpOnly");
  if (cookie.sameSite) list.push(`SameSite=${cookie.sameSite}`);
  if (cookie.partitioned) list.push("Partitioned");
  if (cookie.priority) list.push(`Priority=${cookie.priority}`);
  return list.join("; ");
}
const known = (value, names) => names.includes(value.toLowerCase()) ? value.toLowerCase() : undefined;
/** The cookie a Set-Cookie line describes, without what is empty in it. */
function read(text) {
  const [[name, value], ...rest] = Array.from(parts(text).entries());
  const given = Object.fromEntries(rest.map(([key, part]) => [key.toLowerCase().replace(/-/g, ""), part]));
  const cookie = {
    name,
    // Next.js decodes it twice.
    value: decodeURIComponent(value),
    domain: given.domain,
    expires: given.expires ? new Date(given.expires) : undefined,
    httpOnly: Boolean(given.httponly),
    maxAge: typeof given.maxage === "string" ? Number(given.maxage) : undefined,
    path: given.path,
    sameSite: given.samesite ? known(given.samesite, ["strict", "lax", "none"]) : undefined,
    secure: Boolean(given.secure),
    priority: given.priority ? known(given.priority, ["low", "medium", "high"]) : undefined,
    partitioned: Boolean(given.partitioned),
  };
  return Object.fromEntries(Object.entries(cookie).filter(([, part]) => part));
}

class RequestCookies {
  constructor(headers) {
    this.headers = headers;
    this.all = new Map();
    this.toString = () => this.getAll().map(({ name, value }) => `${name}=${encodeURIComponent(value)}`).join("; ");
    for (const [name, value] of parts(text(headers.get("cookie")))) this.all.set(name, { name, value });
    // SpacePress compiles no class method with this name.
    this[Symbol.iterator] = () => this.all.entries();
  }
  get size() { return this.all.size; }
  get(one) { return this.all.get(nameOf(one)); }
  getAll(...one) { const list = Array.from(this.all.values()); return one.length ? list.filter(({ name }) => name === nameOf(one[0])) : list; }
  has(name) { return this.all.has(name); }
  set(...one) { const [name, value] = one.length === 1 ? [one[0].name, one[0].value] : one; this.all.set(name, { name, value }); return this.write(this); }
  delete(names) { return this.write(Array.isArray(names) ? names.map((name) => this.all.delete(name)) : this.all.delete(names)); }
  clear() { this.all.clear(); return this.write(this); }
  write(result) { this.headers.set("cookie", Array.from(this.all.values()).map(line).join("; ")); return result; }
}

/** A response's cookies are its `set-cookie` headers, read when the response is made and written at each change. */
class ResponseCookies {
  constructor(headers) {
    this.headers = headers;
    this.all = new Map();
    this.toString = () => this.lines().join("; ");
    for (const one of headers.getSetCookie()) if (one) { const cookie = read(one); this.all.set(cookie.name, cookie); }
  }
  get(one) { return this.all.get(nameOf(one)); }
  getAll(...one) { const list = Array.from(this.all.values()); return one.length ? list.filter(({ name }) => name === nameOf(one[0])) : list; }
  has(name) { return this.all.has(name); }
  set(...one) {
    const [name, value, options] = one.length === 1 ? [one[0].name, one[0].value, one[0]] : one;
    const cookie = { name, value, ...options };
    if (typeof cookie.expires === "number") cookie.expires = new Date(cookie.expires);
    if (cookie.maxAge) cookie.expires = new Date(Date.now() + cookie.maxAge * 1000);
    if (cookie.path === null || cookie.path === undefined) cookie.path = "/";
    this.all.set(name, cookie);
    this.headers.delete("set-cookie");
    for (const item of this.lines()) this.headers.append("set-cookie", item);
    this.headers.set("x-middleware-set-cookie", this.lines().join(","));
    return this;
  }
  delete(one) { return this.set({ ...(typeof one === "string" ? {} : one), name: nameOf(one), value: "", expires: new Date(0) }); }
  lines() { return Array.from(this.all.values()).map(line); }
}

/** What a response tells Next.js is in its headers, where a proxy made of several checks looks for it. */
function passing(name, value, init) {
  const headers = new Headers(init?.headers);
  headers.set(name, value);
  if (init?.request?.headers) {
    if (!(init.request.headers instanceof Headers)) throw new Error("request.headers must be an instance of Headers");
    const names = [];
    init.request.headers.forEach((text, key) => { headers.set(`x-middleware-request-${key}`, text); names.push(key); });
    headers.set("x-middleware-override-headers", names.join(","));
  }
  return new NextResponse(null, { ...init, headers });
}
/** An absolute address, as Next.js asks for. */
const absolute = (url) => { try { return new URL(text(url)).href; } catch { throw new Error(`URL is malformed "${text(url)}". Please use only absolute URLs`); } };
export class NextResponse {
  constructor(body, init) {
    const status = init?.status ?? 200;
    if (!(status >= 200 && status <= 599)) throw new RangeError("Invalid response status");
    const content = body === undefined || body === null ? null : typeof body === "string" ? body : missing("A response body that isn't text");
    if (content !== null && [204, 205, 304].includes(status)) throw new TypeError(`Invalid response status code ${status}`);
    const headers = new Headers(init?.headers);
    if (content !== null && !headers.has("content-type")) headers.set("content-type", "text/plain;charset=UTF-8");
    // One property, as a Response has none of its own that `{ ...response }` would copy.
    this.own = { content, status, statusText: init?.statusText ?? "", headers, cookies: new ResponseCookies(headers) };
  }
  get status() { return this.own.status; }
  get statusText() { return this.own.statusText; }
  get headers() { return this.own.headers; }
  get cookies() { return this.own.cookies; }
  get ok() { return this.status >= 200 && this.status < 300; }
  get body() { return this.own.content === null ? null : missing("response.body"); }
  /** A plain Response, as in Next.js. */
  clone() { return new Response(this.own.content, { status: this.status, statusText: this.statusText, headers: this.headers }); }
  static json(value, init) {
    const headers = new Headers(init?.headers);
    if (!headers.has("content-type")) headers.set("content-type", "application/json");
    const content = JSON.stringify(value);
    if (content === undefined) throw new TypeError("Value is not JSON serializable");
    return new NextResponse(content, { status: init?.status, statusText: init?.statusText, headers });
  }
  static redirect(url, init) {
    const status = typeof init === "number" ? init : init?.status ?? 307;
    if (![301, 302, 303, 307, 308].includes(status)) throw new RangeError("Failed to execute \"redirect\" on \"response\": Invalid status code");
    const headers = new Headers(typeof init === "object" ? init?.headers : undefined);
    headers.set("location", absolute(url));
    return new NextResponse(null, { ...(typeof init === "object" ? init : {}), headers, status });
  }
  static rewrite(url, init) { return passing("x-middleware-rewrite", absolute(url), init); }
  static next(init) { return passing("x-middleware-next", "1", init); }
  static error() { return missing("NextResponse.error()"); }
}

const METHODS = ["GET", "HEAD", "POST", "PUT", "DELETE", "OPTIONS"];
/**
 * A Request, which is also all that `request.clone()` gives in Next.js: headers of its own, and no `cookies` or
 * `nextUrl`. Its body can be read once.
 */
class PlainRequest {
  constructor(input, init) {
    const from = typeof input === "object" && input.own?.headers ? input.own : undefined;
    // The second one can be a request too, and gives all but its address.
    const other = init?.own?.headers ? init.own : undefined;
    if (!other) for (const name of Object.keys(init ?? {})) if (!["method", "headers", "body", "duplex", "nextConfig"].includes(name) && init[name] !== undefined) missing(`new NextRequest(…, { ${name} })`);
    const method = text((other ?? init)?.method ?? from?.method ?? "GET");
    if (["CONNECT", "TRACE", "TRACK"].includes(method.toUpperCase())) throw new TypeError(`'${method}' HTTP method is unsupported.`);
    const sent = other ? other.content : init?.body;
    const own = sent !== undefined && sent !== null;
    const body = !own ? from?.content ?? null : typeof sent === "string" ? sent : missing("A request body that isn't text");
    const named = METHODS.includes(method.toUpperCase()) ? method.toUpperCase() : method;
    if (body !== null && (named === "GET" || named === "HEAD")) throw new TypeError("Request with GET/HEAD method cannot have body.");
    if (from?.used || other?.used) throw new TypeError("Cannot construct a Request with a Request object that has already been used.");
    const headers = new Headers((other ?? init)?.headers ?? from?.headers);
    if (own && !headers.has("content-type")) headers.set("content-type", "text/plain;charset=UTF-8");
    this.own = { url: from ? input.url : absolute(input), method: named, headers, content: body, used: false };
    // A body moves to the new one.
    if (other && own) other.used = true;
    else if (from && body !== null && !own) from.used = true;
  }
  get url() { return this.own.url; }
  get method() { return this.own.method; }
  get headers() { return this.own.headers; }
  get bodyUsed() { return this.own.used; }
  async text() {
    if (this.own.content === null) return "";
    if (this.own.used) throw new TypeError("Body is unusable: Body has already been read");
    this.own.used = true;
    return this.own.content;
  }
  async json() { return JSON.parse(await this.text()); }
  clone() {
    if (this.own.used) throw new TypeError("unusable");
    const { url, method, headers, content } = this.own;
    return new PlainRequest(url, { method, headers, ...(content === null ? {} : { body: content }) });
  }
  get body() { return this.own.content === null ? null : missing("request.body"); }
  get signal() { return missing("request.signal"); }
  get ip() { return missing("request.ip"); }
  get geo() { return missing("request.geo"); }
  get page() { return missing("request.page"); }
  get ua() { return missing("request.ua"); }
  get referrer() { return missing("request.referrer"); }
  get mode() { return missing("request.mode"); }
  get credentials() { return missing("request.credentials"); }
  get cache() { return missing("request.cache"); }
  get destination() { return missing("request.destination"); }
  get integrity() { return missing("request.integrity"); }
  get keepalive() { return missing("request.keepalive"); }
  get redirect() { return missing("request.redirect"); }
  formData() { return missing("request.formData()"); }
  arrayBuffer() { return missing("request.arrayBuffer()"); }
  blob() { return missing("request.blob()"); }
  bytes() { return missing("request.bytes()"); }
}
export class NextRequest extends PlainRequest {
  constructor(input, init) {
    super(input, init);
    this.own.cookies = new RequestCookies(this.own.headers);
    this.own.nextUrl = new NextURL(this.own.url);
    this.own.address = this.own.nextUrl.toString();
  }
  get url() { return this.own.address; }
  get cookies() { return this.own.cookies; }
  get nextUrl() { return this.own.nextUrl; }
}

/** The cookies in one `set-cookie` header, where a date has a comma of its own: next/dist/server/web/utils.js. */
function split(header) {
  const out = [];
  let start = 0;
  for (let at = header.indexOf(","); at >= 0; at = header.indexOf(",", at + 1)) {
    if (!/^,\s*[^=;,]*=/.test(header.slice(at))) continue;
    out.push(header.slice(start, at));
    start = at + 1;
  }
  return [...out, header.slice(start)].map((part) => part.trim()).filter(Boolean);
}
/**
 * Names by which a response tells Next.js what to do. Next.js 16.4.5 takes them from every request, as PHP does here
 * (`Facade::headers()`): a proxy that copies the visitor's headers into its answer would let the visitor decide.
 */
const INTERNAL = ["x-middleware-rewrite", "x-middleware-redirect", "x-middleware-set-cookie", "x-middleware-skip", "x-middleware-override-headers", "x-middleware-next", "x-now-route-matches", "x-matched-path", "x-nextjs-data", "x-next-resume-state-length", "next-resume"];
export async function answer(run, request, loadFiles) {
  if (loadFiles) loadFiles();
  const later = [];
  const asked = request.method === "GET" || request.method === "HEAD" ? undefined : request.body || undefined;
  const headersIn = new Headers(request.headers);
  for (const name of INTERNAL) headersIn.delete(name);
  const made = await run(new NextRequest(request.url, { method: request.method, headers: headersIn, ...(asked ? { body: asked } : {}) }), { waitUntil: (work) => { later.push(work); }, passThroughOnException: () => missing("event.passThroughOnException()") });
  for (const work of later) { try { await work; } catch (error) { console.error(error); } }
  if (made === undefined || made === null) return "null";
  const own = made instanceof NextResponse;
  if (!own && !(typeof made.status === "number" && made.headers)) throw new Error("this proxy returned something other than a response");
  // The same reading of the headers as in Next.js: next/dist/server/lib/router-utils/resolve-routes.js.
  const told = (name) => made.headers.get(`x-middleware-${name}`);
  const headers = [];
  made.headers.forEach((value, name) => { if (name !== "set-cookie" && !name.startsWith("x-middleware-")) headers.push([name, value]); });
  for (const cookie of made.headers.getSetCookie().flatMap(split)) headers.push(["set-cookie", cookie]);
  const to = told("rewrite");
  // A `location` ends the request, whatever else the response says.
  if ((!to && !told("next")) || made.headers.get("location")) return JSON.stringify({ status: made.status, headers, body: own ? made.own.content ?? "" : await made.text() });
  const names = told("override-headers");
  // The page sees the cookies that `response.cookies` set, and not one that only a header names.
  const jar = new Headers();
  for (const one of split(text(told("set-cookie")))) jar.append("set-cookie", one);
  const cookies = Object.fromEntries(new ResponseCookies(jar).getAll().map(({ name, value }) => [name, text(value)]));
  const sent = {};
  if (names) for (const name of names.split(",").map((part) => part.trim())) { const value = told(`request-${name}`); if (value !== null) sent[name] = value; }
  return JSON.stringify({ headers, requestCookies: cookies, ...(to ? { rewrite: to } : {}), ...(names ? { requestHeaders: sent } : {}) });
}
