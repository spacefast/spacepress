// Shared helpers for the WordPress suites: the harness's `up` JSON (written by run.sh to
// tests/wp/.harness.json), WP-CLI and SQL through harness.sh, and raw HTTP against SpacePress's API
// (/wp-json/spacepress/v1, spec §3a) and core /wp/v2.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export type Role = "admin" | "editor" | "author" | "subscriber";
interface Harness {
  url: string;
  wp: string;
  plugin: string;
  identity: { clientId: string } | null;
  users: Record<Role, { id: number; appPassword: string }>;
}

const here = dirname(fileURLToPath(import.meta.url));
/** tests/wp/harness.sh, for suites that spawn it themselves. */
export const harnessSh = join(here, "harness.sh");
/** The binary run.sh built; honours CARGO_TARGET_DIR so parallel worktrees can share none. */
export const spBinary = () => `${process.env.CARGO_TARGET_DIR ?? join(here, "../../target")}/debug/spacepress`;
export const harness: Harness = JSON.parse(readFileSync(process.env.SP_WP_HARNESS ?? join(here, ".harness.json"), "utf8"));
export const api = `${harness.url}/wp-json/spacepress/v1`;
export const core = `${harness.url}/wp-json/wp/v2`;

export function auth(role: Role): Record<string, string> {
  return basic(role, harness.users[role].appPassword);
}
const basic = (login: string, password: string) => ({ Authorization: "Basic " + btoa(`${login}:${password}`) });

/** A page of the site, redirects not followed. */
export const page = (path: string, headers: Record<string, string> = {}) => fetch(`${harness.url}${path}`, { redirect: "manual", headers });

/** WP-CLI inside the stack; returns trimmed stdout. */
export function wp(...args: string[]): string {
  return execFileSync(harnessSh, ["wp", ...args], { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 }).trim();
}

/** WP-CLI that may exit non-zero; returns stdout either way (`wp spacepress` prints {error} and exits 1). */
export function wpTry(...args: string[]): string {
  try {
    return wp(...args);
  } catch (e: any) {
    return String(e.stdout).trim();
  }
}

/** `wp spacepress <cmd> ...`: SpacePress's trusted CLI on WordPress; returns `data`. */
export function first(...args: string[]): any {
  const out = JSON.parse(wp("spacepress", ...args));
  assert.ok("data" in out, JSON.stringify(out));
  return out.data;
}

/** `wp eval` whose PHP echoes JSON; returns it parsed. */
export function wpJson(php: string, ...flags: string[]): any {
  return JSON.parse(wp("eval", php, ...flags));
}

/** `wp eval` of a PHP file (its opening tag stripped); returns its output. */
export function wpEvalFile(file: URL): string {
  return wp("eval", readFileSync(file, "utf8").replace(/^<\?php\s*/, ""));
}

/** A scoped application password for $role (`spacepress identity agent add`), with its Basic header. */
export function agent(role: Role, ...flags: string[]): { header: Record<string, string>; id: string; password: string } {
  const out = first("identity", "agent", "add", role, `--name=agent-${run}-${Math.random().toString(36).slice(2)}`, ...flags);
  return { header: basic(role, out.password), id: out.id, password: out.password };
}

/** Install a must-use plugin from PHP source (base64 keeps the source free of shell/PHP escaping). */
export function muPlugin(name: string, php: string): void {
  wp("eval", `wp_mkdir_p(WPMU_PLUGIN_DIR); file_put_contents(WPMU_PLUGIN_DIR . '/${name}.php', base64_decode('${Buffer.from(php).toString("base64")}'));`);
}
export function removeMuPlugin(name: string): void {
  wp("eval", `@unlink(WPMU_PLUGIN_DIR . '/${name}.php');`);
}

/** The change notices tests/wp/mu-plugins/realtime-log.php wrote, oldest first. */
export type Notice = { id: string; at: string; changes: { collection: string; ops: string[]; ids: (number | string)[] | null }[] };
export function notices(): Notice[] {
  const raw = wp("eval", "$f = WP_CONTENT_DIR . '/spacepress-test-realtime.jsonl'; echo is_file($f) ? file_get_contents($f) : '';");
  return raw === "" ? [] : raw.split("\n").filter(Boolean).map((l) => JSON.parse(l));
}

/** Waits until `ok()` holds or a deadline passes; each turn yields to the event loop (no sleeps). */
export async function until(what: string, ok: () => boolean | Promise<boolean>, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;
  while (!(await ok())) {
    assert.ok(Date.now() < deadline, `timed out waiting for ${what}`);
    await new Promise((r) => setImmediate(r));
  }
}

/** Rows of a MariaDB query as objects (harness `sql` prints a TSV with a header line). */
export function sql(query: string): Record<string, string>[] {
  const out = execFileSync(harnessSh, ["sql", query], { encoding: "utf8" }).trimEnd();
  if (out === "") return [];
  const [head, ...lines] = out.split("\n");
  const cols = head.split("\t");
  return lines.map((l) => Object.fromEntries(l.split("\t").map((v, i) => [cols[i], v])));
}

export interface Res {
  status: number;
  type: string;
  json: any;
}

export async function http(method: string, url: string, opts: { as?: Role; body?: unknown; form?: FormData } = {}): Promise<Res> {
  const headers: Record<string, string> = opts.as ? auth(opts.as) : {};
  let body: BodyInit | undefined;
  if (opts.form) body = opts.form;
  else if (opts.body !== undefined) {
    headers["content-type"] = "application/json";
    body = JSON.stringify(opts.body);
  }
  // undici reports every transport failure as "fetch failed"; the cause (ECONNRESET, ...) is the clue.
  const res = await fetch(url, { method, headers, body }).catch((e: Error & { cause?: { code?: string; message?: string } }) => {
    throw new Error(`${method} ${url}: ${e.message} (${e.cause?.code ?? e.cause?.message ?? "no cause"})`, { cause: e });
  });
  const text = await res.text();
  let json: any;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error(`${method} ${url} → ${res.status}, not JSON: ${text.slice(0, 500)}`);
  }
  return { status: res.status, type: res.headers.get("content-type") ?? "", json };
}

/** A 2xx SpacePress call; returns `data`. */
export async function ok(method: string, path: string, opts: Parameters<typeof http>[2] = {}): Promise<any> {
  const r = await http(method, api + path, opts);
  assert.ok(r.status < 300, `${method} ${path} → ${r.status} ${JSON.stringify(r.json)}`);
  return r.json.data;
}

/** A SpacePress problem document with the expected status/code/pointer; returns it. */
export async function problem(method: string, path: string, opts: Parameters<typeof http>[2], expect: { status: number; code: string; pointer: string | undefined }) {
  const r = await http(method, api + path, opts);
  assert.match(r.type, /^application\/problem\+json/);
  assert.deepEqual({ status: r.status, code: r.json.code, pointer: r.json.pointer }, expect, r.json.detail);
  return r.json;
}

export const qs = (o: Record<string, unknown>) =>
  "?" + new URLSearchParams(Object.entries(o).map(([k, v]) => [k, typeof v === "string" ? v : JSON.stringify(v)])).toString();

/** Unique per process so suites can share one WordPress. */
export const run = Date.now().toString(36);
