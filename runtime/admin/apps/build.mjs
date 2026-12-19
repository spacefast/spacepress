// Builds the admin's script modules into ../build with the vendored wp-build, then
// adds what the committed bundle needs beyond the modules themselves:
//   THIRD-PARTY-LICENSES.txt  every npm package the modules bundle (from the esbuild
//                             metafiles and the files Sass loaded) plus every notice
//                             that lives in this workspace
//   .manifest.json            a hash of the sources, so tests/php/vendor_drift.php can
//                             tell a stale bundle from a fresh one
// Output is deterministic: the same sources and lockfile produce byte-identical files.
import { renderHome } from "./render-home.mjs";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readdir, readFile, realpath, rename, rm, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const apps = dirname(fileURLToPath(import.meta.url));
const adminUi = resolve(apps, "../../../packages/admin-ui");
const out = resolve(apps, "../build");
const staging = join(apps, "build");
const meta = join(apps, ".build-meta.json");

// Build the shared MIT @spacepress/admin-ui workspace package first so wp-build bundles fresh dist/.
const builtAdminUi = spawnSync(
  process.execPath,
  [join(apps, "node_modules/typescript/bin/tsc"), "-p", join(adminUi, "tsconfig.build.json")],
  { cwd: adminUi, stdio: ["ignore", "inherit", "inherit"] },
);
if (builtAdminUi.status !== 0) process.exit(builtAdminUi.status ?? 1);

// wp-build writes to ./build; the committed bundle lives one level up, beside the plugin's PHP.
// Start from nothing on both sides so an interrupted run leaves nothing behind in the bundle.
await rm(out, { recursive: true, force: true });
await rm(staging, { recursive: true, force: true });
await rm(meta, { force: true });
const built = spawnSync(
  process.execPath,
  [join(apps, "packages/wp-build/bin/wp-build.js"), "--meta", "--meta-out", meta, "build"],
  { cwd: apps, stdio: ["ignore", "inherit", "inherit"] },
);
if (built.status !== 0) process.exit(built.status ?? 1);
await rename(staging, out);
await renderHome(adminUi, out);

// Generated trees and files that are not sources. Mirrors this workspace's .gitignore;
// tests/php/vendor_drift.php skips the same names, so the two digests agree on a fresh
// checkout and after a local typecheck alike.
const generated = (name) =>
  name === "node_modules" || name === ".tsout" || name === "build" || name === ".build-meta.json" || name.endsWith(".tsbuildinfo");
const adminUiGenerated = (name) =>
  name === "node_modules" || name === "dist" || name.endsWith(".tsbuildinfo");

// Regular files below dir, depth first. Symlinks are neither files nor directories here.
async function files(dir, skip = () => false) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (skip(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await files(path, skip)));
    else if (entry.isFile()) found.push(path);
  }
  return found;
}
// POSIX path of `to` relative to `from`, as the inventory and the digest record it.
const posix = (from, to) => relative(from, to).split(sep).join("/");
// Sort [key, ...] pairs by key in code-unit order, independent of locale.
const byFirst = ([a], [b]) => (a < b ? -1 : a > b ? 1 : 0);
// Per-module metafiles land beside their outputs; drop them, they are build-time only.
const outFiles = [];
for (const file of await files(out)) {
  if (file.endsWith(".meta.json")) await rm(file);
  else outFiles.push(file);
}

// Licences of everything bundled from node_modules, by package@version. wp-build records
// inputs relative to each module's own directory, mostly straight into the pnpm store and
// sometimes through a module's own node_modules symlink; the store path after
// `node_modules/.pnpm/` identifies the package either way.
const recorded = JSON.parse(await readFile(meta, "utf8"));
await rm(meta, { force: true });
// Every script in the bundle must be accounted for by a metafile, or the inventory is partial.
const scripts = outFiles.filter((f) => f.endsWith(".js")).map((f) => posix(out, f)).sort();
const recordedScripts = Object.keys(recorded.outputs)
  .filter((o) => o.endsWith(".js"))
  .map((o) => o.slice(o.lastIndexOf("build/") + "build/".length))
  .sort();
if (JSON.stringify(scripts) !== JSON.stringify(recordedScripts)) {
  throw new Error(`metafiles cover ${recordedScripts.length} scripts but the bundle has ${scripts.length}`);
}
const adminUiReal = await realpath(adminUi);
const store = join(apps, "node_modules", ".pnpm");
const inputs = [];
for (const input of [...Object.keys(recorded.inputs), ...recorded.sassInputs]) {
  if (input.includes("node_modules/.pnpm/") || !input.includes("node_modules/")) {
    inputs.push(input);
    continue;
  }
  // The recorded path is relative to a module directory we no longer know; the part from the
  // last `node_modules/` on is the package path, which every module's node_modules links into
  // the same store entry.
  const pkgPath = input.slice(input.lastIndexOf("node_modules/") + "node_modules/".length);
  const linked = join(apps, "node_modules", pkgPath);
  try {
    inputs.push(await realpath(linked));
  } catch (error) {
    if (pkgPath.startsWith("@spacepress/admin-ui/")) {
      const resolved = await realpath(resolve(adminUi, pkgPath.slice("@spacepress/admin-ui/".length)));
      if (resolved.startsWith(adminUiReal + sep)) {
        inputs.push(resolved);
        continue;
      }
    }
    throw error;
  }
}
const licenses = new Map();
const isNotice = (name) => /^(LICEN[CS]E|COPYING|NOTICE)(\b|[.\-_])/i.test(name);
// The "License" section of a Markdown README: from its heading to the next heading of the
// same or higher level, or the end of the file.
function readmeLicence(text) {
  const lines = text.split(/\r?\n/);
  const start = lines.findIndex((line) => /^#+\s*licen[cs]e\b/i.test(line));
  if (start === -1) return "";
  const level = lines[start].match(/^#+/)[0].length;
  let end = lines.findIndex((line, i) => i > start && /^#+\s/.test(line) && line.match(/^#+/)[0].length <= level);
  if (end === -1) end = lines.length;
  return lines.slice(start, end).join("\n").trim() + "\n";
}
// What package.json itself declares when the package ships no notice at all.
function manifestTerms(pkg) {
  const who = typeof pkg.author === "string" ? pkg.author : pkg.author?.name;
  const repo = typeof pkg.repository === "string" ? pkg.repository : pkg.repository?.url;
  const parts = [`Licence declared in package.json: ${pkg.license ?? "none"}.`];
  if (who) parts.push(`Author: ${who}.`);
  if (repo) parts.push(`Source: ${repo}.`);
  return parts.join(" ") + "\n";
}
// Many inputs share a package directory; read and parse each package.json once.
const manifests = new Map();
async function manifest(dir) {
  if (!manifests.has(dir)) {
    let pkg;
    try {
      pkg = JSON.parse(await readFile(join(dir, "package.json"), "utf8"));
    } catch {
      pkg = {};
    }
    manifests.set(dir, pkg);
  }
  return manifests.get(dir);
}
for (const input of inputs) {
  const marker = input.indexOf("node_modules/.pnpm/");
  if (marker === -1) continue;
  let dir = dirname(join(store, input.slice(marker + "node_modules/.pnpm/".length)));
  while (dir.startsWith(store) && dir !== store) {
    // The nearest manifest with a name is the package; nested manifests that only set
    // "type" or "sideEffects" (Babel's helpers, Emotion's sub-paths) are not.
    const pkg = await manifest(dir);
    if (!pkg.name) {
      dir = dirname(dir);
      continue;
    }
    if (!pkg.name.startsWith("@spacepress-admin/")) {
      const key = pkg.name + "@" + pkg.version;
      if (!licenses.has(key)) {
        const entries = await readdir(dir);
        const texts = [];
        for (const name of entries.filter(isNotice).sort()) texts.push(await readFile(join(dir, name), "utf8"));
        if (texts.length === 0) {
          // No licence file: the README's licence section, else the manifest's own terms.
          const readme = entries.find((name) => /^readme(\.|$)/i.test(name));
          const section = readme && readmeLicence(await readFile(join(dir, readme), "utf8"));
          texts.push(section || manifestTerms(pkg));
        }
        licenses.set(key, `${key} (${JSON.stringify(pkg.license ?? "see notice")})\n${texts.join("\n")}`);
      }
    }
    break;
  }
}
// Every source file of this workspace and of @spacepress/admin-ui, walked once for both the
// workspace notices and the source digest.
const appFiles = await files(apps, generated);
const adminUiFiles = await files(adminUi, adminUiGenerated);
const isNoticeFile = (file) => isNotice(file.slice(file.lastIndexOf(sep) + 1));
// Notices that live in this workspace (including @spacepress/admin-ui) rather than in node_modules.
const workspaceNotices = [
  ...appFiles
    .map((file) => [posix(apps, file), file])
    .filter(([label, file]) => /^(packages|routes|fields)\//.test(label) && isNoticeFile(file)),
  ...adminUiFiles.filter(isNoticeFile).map((file) => [`packages/admin-ui/${posix(adminUi, file)}`, file]),
];
workspaceNotices.sort(byFirst);
const sections = [...licenses.entries()].sort(byFirst).map(([, text]) => text);
for (const [label, file] of workspaceNotices) {
  sections.push(`${label}\n${await readFile(file, "utf8")}`);
}
await writeFile(join(out, "THIRD-PARTY-LICENSES.txt"), sections.join("\n\n---\n\n"));

// sources = sha256 of "<sha256 hex>  <path>\n" lines (sha256sum format), one per source file
// under apps/ and packages/admin-ui/, sorted by POSIX path. tests/php/vendor_drift.php recomputes it.
const sha256 = (data) => createHash("sha256").update(data).digest("hex");
const lines = await Promise.all([
  ...appFiles.map(async (path) => [posix(apps, path), sha256(await readFile(path))]),
  ...adminUiFiles.map(async (path) => [`../../../packages/admin-ui/${posix(adminUi, path)}`, sha256(await readFile(path))]),
]);
lines.sort(byFirst);
await writeFile(
  join(out, ".manifest.json"),
  JSON.stringify({ sources: sha256(lines.map(([p, h]) => h + "  " + p + "\n").join("")) }, null, 2) + "\n",
);
