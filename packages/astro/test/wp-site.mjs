// A WordPress-on-SQLite site for the integration tests (tests/php/wp.php serve), and an admin API
// client for it. Not a test file: the `*.test.mjs` files import it.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { join, resolve } from "node:path";
import { createInterface } from "node:readline";

const repo = resolve(import.meta.dirname, "../../..");

/**
 * Serve `contentDir` (a built app's `sp/dist/wp-content`). `args`: extra users (`name=role`) and
 * options for wp.php; `env`: added to this process's environment. Resolves with the site's
 * description (its first line of output) once it answers, and rejects if it fails or exits first.
 */
export async function serveSite(contentDir, { args = [], env = {}, php = ["-d", "memory_limit=512M"] } = {}) {
  const server = spawn("php", [...php, join(repo, "tests/php/wp.php"), "serve", contentDir, ...args], {
    env: { ...process.env, SP_WP_CLI: "1", ...env },
    stdio: ["ignore", "pipe", "inherit"],
  });
  const line = await new Promise((ok, fail) => {
    createInterface({ input: server.stdout }).once("line", ok);
    server.once("error", fail);
    server.once("exit", (code) => fail(new Error(`wp.php serve exited ${code}`)));
  });
  return { site: JSON.parse(line), server };
}

/**
 * `api(method, path, body)` as the site's admin. A path under `/wp-json` is sent as is; any other
 * path is relative to `/wp-json/spacepress/v1`. Answers the envelope's `data` (or the body).
 */
export function siteApi(site, user = "admin") {
  return async (method, path, body) => {
    const headers = { accept: "application/json", authorization: `Basic ${btoa(site.users[user].appPassword)}` };
    if (body !== undefined) headers["content-type"] = "application/json";
    const url = path.startsWith("/wp-json") ? `${site.url}${path}` : `${site.url}/wp-json/spacepress/v1${path}`;
    const response = await fetch(url, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
    const json = await response.json();
    assert.ok(response.ok, `${method} ${path}: ${JSON.stringify(json)}`);
    return json.data ?? json;
  };
}
