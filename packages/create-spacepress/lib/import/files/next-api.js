// Runs a Node-style (req, res) handler and returns its answer as JSON for the route.
class ApiResponse {
  constructor() { this.statusCode = 200; this.sent = {}; this.text = ""; this.headersSent = false; this.writableEnded = false; this.code = 0; }
  // As in Node: once an answer has gone out, nothing after it can change what was sent.
  open() { if (this.headersSent) throw new Error("Cannot set headers after they are sent to the client"); }
  send_() { if (!this.headersSent) { this.headersSent = true; this.code = this.statusCode; } }
  status(code) { this.statusCode = code; return this; }
  setHeader(name, value) {
    this.open();
    const list = Array.isArray(value) ? value : [value];
    if (String(name).toLowerCase() === "set-cookie" && list.length > 1) throw new Error("A SpacePress route sends one Set-Cookie header. Set one cookie per answer");
    this.sent[String(name).toLowerCase()] = list.join(", ");
    return this;
  }
  appendHeader(name, value) { const had = this.getHeader(name); return this.setHeader(name, had === undefined ? value : [had].flat().concat(value)); }
  // Next.js answers a list of cookies, also for one.
  getHeader(name) { const key = String(name).toLowerCase(); const value = this.sent[key]; return key === "set-cookie" && value !== undefined ? [value] : value; }
  hasHeader(name) { return this.getHeader(name) !== undefined; }
  getHeaders() { const all = { ...this.sent }; if (all["set-cookie"] !== undefined) all["set-cookie"] = [all["set-cookie"]]; return all; }
  getHeaderNames() { return Object.keys(this.sent); }
  removeHeader(name) { this.open(); delete this.sent[String(name).toLowerCase()]; }
  writeHead(code, reason, headers) { this.open(); this.statusCode = code; const all = typeof reason === "string" ? headers : reason; for (const name of Object.keys(all ?? {})) this.setHeader(name, all[name]); return this; }
  flushHeaders() { this.send_(); }
  write(value) { if (this.writableEnded) return false; this.send_(); this.text += String(value); return true; }
  json(value) { this.open(); if (!this.sent["content-type"]) this.sent["content-type"] = "application/json; charset=utf-8"; return this.end(JSON.stringify(value) ?? ""); }
  send(value) { this.open(); if (value !== null && typeof value === "object") return this.json(value); return this.end(value); }
  end(value) { if (this.writableEnded) return this; if (value !== undefined && value !== null) this.text += String(value); this.send_(); this.writableEnded = true; return this; }
  redirect(code, url) { const short = url === undefined; this.writeHead(short ? 307 : code, { location: String(short ? code : url) }); return this.end(); }
}
/** Every value of a repeated field, as Next.js gives them. */
const collect = (names, all) => { const out = {}; for (const name of names) { const list = all(name); out[name] = list.length > 1 ? list : list[0]; } return out; };
export async function answer(handler, request, rest, loadFiles) {
  const res = new ApiResponse();
  const query = collect(request.query.entries().map(([name]) => name), (name) => request.query.getAll(name));
  // Next.js gives `[...path]` as a list. An empty `[[...path]]` leaves a query value of that name alone.
  for (const name of Object.keys(request.params)) {
    const value = request.params[name];
    if (!rest.includes(name)) query[name] = value;
    else if (value) query[name] = value.split("/");
  }
  const cookies = {};
  for (const part of String(request.headers.cookie ?? "").split("; ")) { const at = part.indexOf("="); const name = part.slice(0, at); if (at > 0 && cookies[name] === undefined) cookies[name] = new URLSearchParams("v=" + part.slice(at + 1).split("+").join("%2B").split("&").join("%26")).get("v"); }
  const type = String(request.headers["content-type"] ?? "");
  let body = request.body;
  if (type.includes("application/json")) {
    try { body = request.body ? JSON.parse(request.body) : {}; } catch { return JSON.stringify({ status: 400, headers: {}, body: "Invalid JSON" }); }
  } else if (type.includes("application/x-www-form-urlencoded")) { const form = new URLSearchParams(request.body); body = collect([...form.keys()], (name) => form.getAll(name)); }
  try {
    if (loadFiles) loadFiles();
    // Node's address starts at the path.
    await handler({ method: request.method, headers: request.headers, url: request.url.replace(/^https?:\/\/[^/?#]*/, ""), query, body, cookies }, res);
  } catch (error) {
    console.error(error);
    // The visitor doesn't get to read what went wrong.
    if (!res.headersSent) return JSON.stringify({ status: 500, headers: {}, body: "Internal Server Error" });
  }
  return JSON.stringify({ status: res.code || res.statusCode, headers: res.sent, body: res.text });
}
