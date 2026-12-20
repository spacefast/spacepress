// The system suite's third site: examples/blog as its owner installs it on a fresh WordPress (design
// §5.8 acceptance): the example's committed posts (content/posts/*.md) against the new site, where
// `spacepress sync --check` reports them (exit 2), `spacepress sync` creates them, and a second run is a no-op.
// The example is also built and checked for drift in tests/compiler.rs (the blog example test).
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { copySite, install, repo, spBin, work, first, wp } from "./project.ts";

const receipt: { url: string; users: Record<"editor", { appPassword: string }> } = JSON.parse(readFileSync(join(repo, "tests/system/.harness-blog.json"), "utf8"));
const wpContent = join(repo, "tests/system/.wp-content-blog");
const project = join(work, "blog");
const sync = (...flags: string[]) =>
  spawnSync(spBin, ["sync", project, "--site", receipt.url, "--no-commit", "--json", ...flags], { encoding: "utf8", env: { ...process.env, SP_APP_PASSWORD: `editor:${receipt.users.editor.appPassword}` } });

test("the blog's committed posts sync into a fresh WordPress, once", async () => {
  copySite(project, "examples/blog");
  first("build", project, "--quiet");
  install(join(project, "sp/dist/wp-content"), wpContent);
  wp("plugin", "activate", "secure-custom-fields", "action-scheduler", "mcp-adapter", "two-factor", "spacepress-runtime", "spacepress-identity", "spacepress-app-blog");

  const check = sync("--check");
  assert.equal(check.status, 2, check.stdout + check.stderr);
  const initial = sync();
  assert.equal(initial.status, 0, initial.stdout + initial.stderr);
  assert.equal(JSON.parse(initial.stdout).data.applied, 2);
  // A no-op: nothing applied, written, refused or in conflict.
  const again = sync();
  assert.equal(again.status, 0, again.stdout + again.stderr);
  const { applied, written, refused, conflicts, failed } = JSON.parse(again.stdout).data;
  assert.deepEqual({ applied, written, refused, conflicts, failed }, { applied: 0, written: [], refused: [], conflicts: [], failed: [] });

  // Both posts, as the files say: the published one public, the draft only for staff.
  const api = `${receipt.url}/wp-json/spacepress/v1`;
  const editor = { Authorization: "Basic " + btoa(`editor:${receipt.users.editor.appPassword}`) };
  const posts = (await (await fetch(`${api}/posts?orderBy=title`, { headers: editor })).json()).data;
  assert.deepEqual(posts.map((p: { title: string; status: string; tags: string[] }) => [p.title, p.status, p.tags]), [
    ["Hello, SpacePress", "published", ["news"]],
    ["Typed content, plain files", "draft", ["guide"]],
  ]);
  const anon = (await (await fetch(`${api}/posts`)).json()).data;
  assert.deepEqual(anon.map((p: { title: string }) => p.title), ["Hello, SpacePress"]);
});
