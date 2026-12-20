import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { api, wp } from "../../../tests/wp/env.ts";
export * from "../../../tests/wp/env.ts";

export const harnessPath = fileURLToPath(new URL("../../../tests/wp/harness.sh", import.meta.url));

/** POST a JSON body to a migrated action; returns the status and the parsed response. */
export async function postAction(name: string, input: object = {}, headers: Record<string, string> = {}): Promise<{ status: number; body: any }> {
  const response = await fetch(`${api}/actions/${name}`, {
    method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(input),
  });
  return { status: response.status, body: await response.json() };
}

/** A migrated action that must succeed; returns its `data`. */
export async function action(name: string, input: object = {}): Promise<unknown> {
  const { status, body } = await postAction(name, input);
  assert.equal(status, 200, JSON.stringify(body));
  assert.ok(typeof body === "object" && body !== null && "data" in body);
  return body.data;
}

/**
 * Copy the original Space's private upload root into wp-content/uploads, the step
 * docs/migrating-from-zero.md asks for before the content import (run: the stack's WP-CLI).
 */
export function copyOriginalUploads(storage: string, run: (...args: string[]) => string = wp): void {
  run("eval", `$src = ${JSON.stringify(storage)}; $dst = wp_upload_dir()['basedir'];
    foreach (new RecursiveIteratorIterator(new RecursiveDirectoryIterator($src, FilesystemIterator::SKIP_DOTS)) as $f) {
      $to = $dst . substr($f->getPathname(), strlen($src)); wp_mkdir_p(dirname($to)); copy($f->getPathname(), $to);
    }`);
}

/** Exercise importer classes directly inside the destination WordPress. */
export function importEval(code: string): string {
  return wp("eval", `require_once '/tmp/spacepress-import/bootstrap.php'; ${code}`);
}

export function importArgs(operation: string, positionals: string[], flags: string[]): string[] {
  const options = Object.fromEntries(flags.map((flag) => {
    const [key, value] = flag.slice(2).split("=");
    return [key, value ?? true];
  }));
  return ["eval-file", "/tmp/spacepress-import/entry.php", JSON.stringify([operation, positionals, options])];
}
