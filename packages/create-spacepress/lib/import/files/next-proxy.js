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

const nameOf = (one) => typeof one === "string" ? one : one.name;
class RequestCookies {
  constructor(headers) {
    this.headers = headers;
    this.all = new Map();
    this.toString = () => this.getAll().map(({ name, value }) => `${name}=${encodeURIComponent(value)}`).join("; ");
    for (const pair of text(headers.get("cookie")).split(/; */)) {
      if (!pair) continue;
      const at = pair.indexOf("=");
      const value = at < 0 ? "true" : decode(pair.slice(at + 1));
      if (value !== undefined) this.all.set(at < 0 ? pair : pair.slice(0, at), value);
    }
  }
  get size() { return this.all.size; }
  get(one) { const name = nameOf(one); return this.all.has(name) ? { name, value: this.all.get(name) } : undefined; }
  getAll(one) { const list = Array.from(this.all.entries()).map(([name, value]) => ({ name, value })); return one === undefined ? list : list.filter(({ name }) => name === nameOf(one)); }
  has(name) { return this.all.has(name); }
  set(one, value) { this.all.set(nameOf(one), text(typeof one === "string" ? value : one.value)); return this.write(this); }
  delete(names) { const list = Array.isArray(names) ? names : [names]; const gone = list.map((name) => this.all.delete(name)); this.write(); return Array.isArray(names) ? gone : gone[0]; }
  clear() { this.all.clear(); return this.write(this); }
  write(result) { this.headers.set("cookie", this.toString()); return result; }
}

/** One Set-Cookie line, its parts in Next.js's order. */
function line(cookie) {
  const parts = [`${cookie.name}=${encodeURIComponent(cookie.value ?? "")}`];
  if (cookie.path) parts.push(`Path=${cookie.path}`);
  if (cookie.expires || cookie.expires === 0) parts.push(`Expires=${(cookie.expires instanceof Date ? cookie.expires : new Date(cookie.expires)).toUTCString()}`);
  if (typeof cookie.maxAge === "number") parts.push(`Max-Age=${cookie.maxAge}`);
  if (cookie.domain) parts.push(`Domain=${cookie.domain}`);
  if (cookie.secure) parts.push("Secure");
  if (cookie.httpOnly) parts.push("HttpOnly");
  if (cookie.sameSite) parts.push(`SameSite=${cookie.sameSite === true ? "strict" : cookie.sameSite}`);
  if (cookie.partitioned) parts.push("Partitioned");
  if (cookie.priority) parts.push(`Priority=${cookie.priority}`);
  return parts.join("; ");
}
class ResponseCookies {
  constructor() { this.all = new Map(); this.toString = () => this.lines().join("; "); }
  get(one) { return this.all.get(nameOf(one)); }
  getAll(one) { const list = Array.from(this.all.values()); return one === undefined ? list : list.filter(({ name }) => name === nameOf(one)); }
  has(name) { return this.all.has(name); }
  set(one, value, options) {
    const cookie = typeof one === "string" ? { ...options, name: one, value } : { ...one };
    if (cookie.maxAge) cookie.expires = new Date(Date.now() + cookie.maxAge * 1000);
    if (cookie.path === null || cookie.path === undefined) cookie.path = "/";
    this.all.set(cookie.name, cookie);
    return this;
  }
  delete(one) { const options = typeof one === "string" ? { name: one } : one; return this.set({ ...options, value: "", expires: new Date(0) }); }
  lines() { return Array.from(this.all.values()).map(line); }
}

/** What a response tells Next.js is in its headers, where a proxy made of several checks looks for it. */
function passing(name, value, init) {
  const made = new NextResponse(null, { ...init, headers: init?.headers });
  made.headers.set(name, value);
  if (init?.request?.headers) {
    if (!(init.request.headers instanceof Headers)) throw new Error("request.headers must be an instance of Headers");
    const names = [];
    init.request.headers.forEach((text, key) => { made.headers.set(`x-middleware-request-${key}`, text); names.push(key); });
    made.headers.set("x-middleware-override-headers", names.join(","));
  }
  return made;
}
/** An absolute address, as Next.js asks for. */
const absolute = (url) => { try { return new URL(text(url)).href; } catch { throw new Error(`URL is malformed "${text(url)}". Please use only absolute URLs`); } };
export class NextResponse {
  constructor(body, init) {
    this.content = body === undefined || body === null ? "" : typeof body === "string" ? body : missing("A response body that isn't text");
    this.status = init?.status ?? 200;
    if (!(this.status >= 200 && this.status <= 599)) throw new RangeError("Invalid response status");
    this.statusText = init?.statusText ?? "";
    this.headers = new Headers(init?.headers);
    if (this.content && !this.headers.has("content-type")) this.headers.set("content-type", "text/plain;charset=UTF-8");
    this.cookies = new ResponseCookies();
  }
  get ok() { return this.status >= 200 && this.status < 300; }
  get body() { return missing("response.body"); }
  static json(value, init) {
    const headers = new Headers(init?.headers);
    if (!headers.has("content-type")) headers.set("content-type", "application/json");
    return new NextResponse(JSON.stringify(value), { ...init, headers });
  }
  static redirect(url, init) {
    const status = typeof init === "number" ? init : init?.status ?? 307;
    if (![301, 302, 303, 307, 308].includes(status)) throw new RangeError("Failed to execute \"redirect\" on \"response\": Invalid status code");
    const made = new NextResponse(null, { headers: typeof init === "object" ? init?.headers : undefined, status });
    made.headers.set("location", absolute(url));
    return made;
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

/** A list of cookies in one header, where a date has a comma of its own. */
const split = (header) => header.split(/,(?=\s*[!#$%&'*+.^_`|~0-9A-Za-z-]+=)/).map((part) => part.trim()).filter(Boolean);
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
  for (const cookie of [...split(text(made.headers.get("set-cookie"))), ...(own ? made.cookies.lines() : [])]) headers.push(["set-cookie", cookie]);
  const to = told("rewrite");
  // A `location` ends the request, whatever else the response says.
  if ((!to && !told("next")) || made.headers.get("location")) return JSON.stringify({ status: made.status, headers, body: own ? made.content : await made.text() });
  const names = told("override-headers");
  const sent = {};
  if (names) for (const name of names.split(",").map((part) => part.trim())) { const value = told(`request-${name}`); if (value !== null) sent[name] = value; }
  return JSON.stringify({ headers, ...(to ? { rewrite: to } : {}), ...(names ? { requestHeaders: sent } : {}) });
}
