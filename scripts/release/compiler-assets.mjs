// Records the immutable source and checksums of a release's compiler assets, after checking that
// every target the release workflow builds has its archive and a matching .sha256 under the name
// the npm launcher downloads (packages/cli/lib/release.mjs).
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { assetName, digest, releaseTargets } from "../../packages/cli/lib/release.mjs";
import { runtimeAssetName } from "./runtime-archive.mjs";
import { isEntry, releaseVersion } from "./version.mjs";

const SHARED_ASSETS = ["spacepress-source.zip", "spacepress.wasm"];

export async function writeCompilerAssets(directory, revision) {
  if (!directory || !/^[a-f0-9]{40}$/.test(revision ?? "")) {
    throw new Error("Usage: compiler-assets.mjs <assets-directory> <source-revision>");
  }
  const version = await releaseVersion();
  const present = new Set(await readdir(directory));
  const runtimeArchive = runtimeAssetName({ version });
  const expected = [
    ...releaseTargets.map((target) => assetName({ version, target })),
    runtimeArchive,
  ];
  const missing = [...SHARED_ASSETS, ...expected.flatMap((name) => [name, `${name}.sha256`])].filter(
    (name) => !present.has(name),
  );
  if (missing.length) throw new Error(`Release assets missing: ${missing.join(", ")}`);
  const stray = [...present].filter(
    (name) => /^spacepress-(?:runtime-)?v.+\.tar\.gz$/.test(name) && !expected.includes(name),
  );
  if (stray.length) {
    throw new Error(`Unexpected compiler archives (wrong version or target): ${stray.join(", ")}`);
  }
  const files = {};
  for (const name of [...SHARED_ASSETS, ...expected].sort()) {
    files[name] = await digest(path.join(directory, name));
    if (SHARED_ASSETS.includes(name)) continue;
    const receipt = (await readFile(path.join(directory, `${name}.sha256`), "utf8")).trim();
    if (receipt !== `${files[name]}  ${name}`) {
      throw new Error(`${name}.sha256 does not match the archive.`);
    }
  }
  const manifest = { version, revision, files };
  await writeFile(
    path.join(directory, "compiler-assets.json"),
    JSON.stringify(manifest, null, 2) + "\n",
  );
  return manifest;
}

if (isEntry(import.meta.url)) {
  const [directory, revision] = process.argv.slice(2);
  writeCompilerAssets(directory, revision).catch((error) => {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  });
}
