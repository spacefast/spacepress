// Runs a Node-style (req, res) handler and returns its answer as JSON for the route.
class ApiResponse {
  constructor() { this.statusCode = 200; this.sent = {}; this.text = ""; this.headersSent = false; }
  status(code) { this.statusCode = code; return this; }
  setHeader(name, value) { this.sent[String(name).toLowerCase()] = Array.isArray(value) ? value.join(", ") : String(value); return this; }
  getHeader(name) { return this.sent[String(name).toLowerCase()]; }
  removeHeader(name) { delete this.sent[String(name).toLowerCase()]; }
  writeHead(code, headers) { this.statusCode = code; for (const name of Object.keys(headers ?? {})) this.setHeader(name, headers[name]); return this; }
  write(value) { this.text += String(value); return true; }
  json(value) { if (!this.sent["content-type"]) this.sent["content-type"] = "application/json; charset=utf-8"; this.text = JSON.stringify(value) ?? ""; this.headersSent = true; return this; }
  send(value) { if (value !== null && typeof value === "object") return this.json(value); return this.end(value); }
  end(value) { if (value !== undefined && value !== null) this.text += String(value); this.headersSent = true; return this; }
  redirect(code, url) { const fixed = url === undefined; this.statusCode = fixed ? 307 : code; this.sent.location = String(fixed ? code : url); this.headersSent = true; return this; }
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
  await handler({ method: request.method, headers: request.headers, url: request.url, query, body, cookies }, res);
  return JSON.stringify({ status: res.statusCode, headers: res.sent, body: res.text });
}
