// Runs a Node-style (req, res) handler and returns its answer as JSON for the route.
class ApiResponse {
  constructor() { this.statusCode = 200; this.sent = {}; this.text = ""; this.headersSent = false; this.writableEnded = false; }
  // As in Node: once an answer has gone out, nothing after it can change what was sent.
  open() { if (this.headersSent) throw new Error("Cannot set headers after they are sent to the client"); }
  status(code) { if (!this.headersSent) this.statusCode = code; return this; }
  setHeader(name, value) {
    this.open();
    const list = Array.isArray(value) ? value : [value];
    if (String(name).toLowerCase() === "set-cookie" && list.length > 1) throw new Error("A SpacePress route sends one Set-Cookie header. Set one cookie per answer");
    this.sent[String(name).toLowerCase()] = list.join(", ");
    return this;
  }
  getHeader(name) { return this.sent[String(name).toLowerCase()]; }
  removeHeader(name) { this.open(); delete this.sent[String(name).toLowerCase()]; }
  writeHead(code, headers) { this.open(); this.statusCode = code; for (const name of Object.keys(headers ?? {})) this.setHeader(name, headers[name]); return this; }
  write(value) { if (this.writableEnded) return false; this.headersSent = true; this.text += String(value); return true; }
  json(value) { this.open(); if (!this.sent["content-type"]) this.sent["content-type"] = "application/json; charset=utf-8"; return this.end(JSON.stringify(value) ?? ""); }
  send(value) { this.open(); if (value !== null && typeof value === "object") return this.json(value); return this.end(value); }
  end(value) { if (this.writableEnded) return this; if (value !== undefined && value !== null) this.text += String(value); this.headersSent = true; this.writableEnded = true; return this; }
  redirect(code, url) { const short = url === undefined; this.writeHead(short ? 307 : code, { location: String(short ? code : url) }); return this.end(); }
}
export async function answer(handler, request) {
  const res = new ApiResponse();
  const query = {};
  for (const [name] of request.query.entries()) { const all = request.query.getAll(name); query[name] = all.length > 1 ? all : all[0]; }
  for (const name of Object.keys(request.params)) query[name] = request.params[name];
  const cookies = {};
  for (const part of String(request.headers.cookie ?? "").split("; ")) { const at = part.indexOf("="); if (at > 0) cookies[part.slice(0, at)] = new URLSearchParams("v=" + part.slice(at + 1).split("+").join("%2B").split("&").join("%26")).get("v"); }
  const type = String(request.headers["content-type"] ?? "");
  let body = request.body;
  if (type.includes("application/json")) {
    if (request.body) { try { body = JSON.parse(request.body); } catch { return JSON.stringify({ status: 400, headers: {}, body: "Invalid JSON" }); } }
  } else if (type.includes("application/x-www-form-urlencoded")) { body = {}; for (const [name, value] of new URLSearchParams(request.body)) body[name] = value; }
  try { await handler({ method: request.method, headers: request.headers, url: request.url, query, body, cookies }, res); } catch (error) { if (!res.headersSent) throw error; }
  return JSON.stringify({ status: res.statusCode, headers: res.sent, body: res.text });
}
