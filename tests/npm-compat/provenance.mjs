// Refresh registry provenance; compilation/verification itself needs no network.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { hash, probes } from "./cases.mjs";
const modules = path.resolve(process.env.NPM_COMPAT_NODE_MODULES ?? fileURLToPath(new URL("./node_modules", import.meta.url)));
// Every probe's lookups at once; the entries keep the probes' order.
const entries = await Promise.all(probes.map(async (probe) => {
  const encoded = encodeURIComponent(probe.name);
  const downloadsUrl = `https://api.npmjs.org/downloads/point/last-week/${encoded}`;
  const [metadataResponse, downloadsResponse, source] = await Promise.all([
    fetch(`https://registry.npmjs.org/${encoded}/${probe.version}`),
    fetch(downloadsUrl),
    readFile(path.join(modules, probe.name, probe.entry)),
  ]);
  if (!metadataResponse.ok)
    throw new Error(`registry lookup failed: ${probe.name} ${metadataResponse.status}`);
  const metadata = await metadataResponse.json();
  const downloads = downloadsResponse.ok
    ? await downloadsResponse.json()
    : { error: downloadsResponse.status };
  return {
    name: probe.name,
    version: metadata.version,
    license: metadata.license,
    repository: metadata.repository,
    exports: metadata.exports ?? null,
    module: metadata.module ?? null,
    main: metadata.main ?? null,
    unpackedBytes: metadata.dist.unpackedSize ?? null,
    tarball: metadata.dist.tarball,
    integrity: metadata.dist.integrity ?? null,
    shasum: metadata.dist.shasum,
    selectedSource: probe.entry,
    selectedSourceBytes: source.length,
    selectedSourceSha256: hash(source),
    downloads: { url: downloadsUrl, ...downloads },
  };
}));
await writeFile(
  new URL("./provenance.json", import.meta.url),
  JSON.stringify({ fetchedAt: new Date().toISOString(), packages: entries }, null, 2) + "\n",
);
