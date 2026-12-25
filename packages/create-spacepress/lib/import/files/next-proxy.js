// What next/server gives a middleware.ts or proxy.ts. Each file runs unchanged, and `answer` turns what it
// returns into what sp/app/proxy.ts sends. Something missing here throws, and the site then answers 500: a check
// that can't run must never let a visitor through.
const missing = (what) => { throw new Error(`${what} isn't available in sp/app/proxy.ts`); };
const text = (value) => String(value ?? "");
const decode = (value) => { try { return decodeURIComponent(value); } catch { return undefined; } };

/** An address, with `clone()` as Next.js's own has. */
export class NextURL {
  constructor(input, base) {
    this.own = base === undefined ? new URL(text(input)) : new URL(text(input), text(base));
    this.toString = () => this.own.href;
    this.toJSON = () => this.own.href;
  }
  get href() { return this.own.href; }
  set href(value) { this.own.href = value; }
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
  clone() { return new NextURL(this.own.href); }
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

export class NextRequest {
  constructor(request) {
    this.method = request.method;
    this.headers = new Headers(request.headers);
    this.nextUrl = new NextURL(request.url);
    this.address = request.url;
    this.cookies = new RequestCookies(this.headers);
    this.content = request.body;
    this.bodyUsed = false;
  }
  get url() { return this.address; }
  async text() { return this.content; }
  async json() { return JSON.parse(this.content); }
  clone() { return this; }
  get body() { return missing("request.body"); }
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
export async function answer(run, request, loadFiles) {
  if (loadFiles) loadFiles();
  const later = [];
  const made = await run(new NextRequest(request), { waitUntil: (work) => { later.push(work); }, passThroughOnException: () => missing("event.passThroughOnException()") });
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
  const sent = {};
  if (names) for (const name of names.split(",").map((part) => part.trim())) { const value = told(`request-${name}`); if (value !== null) sent[name] = value; }
  return JSON.stringify({ headers, ...(to ? { rewrite: to } : {}), ...(names ? { requestHeaders: sent } : {}) });
}
