// Prints what the playground component needs for each app it can load: the sources, and what
// "Run in WordPress" needs (lib/blueprint.ts `ExampleRun`). The four featured examples come
// through www/lib; the hero's small app lives in examples/_hero.
// Run after `npm run wasm && npm run showcase` in www/.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runRequest, type ExampleRun } from "../lib/blueprint.ts";
import { compileFiles, sources } from "../lib/examples.ts";
import { platformVersions } from "../lib/platform.ts";
import { exampleRun, isWritten, ledger, lockPlugins, pluginOrigin, showcaseRoot } from "../lib/showcase.ts";
import { siteExamples } from "../lib/site-examples.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const examples: Record<string, unknown> = {};
const legacyPath = process.argv[2];
let legacyWebsite;

// An app outside examples/, compiled once so the first edit in the browser adds a migration
// to its ledger.
async function baselineRun(dir: string, name: string, files: Record<string, string>, binary: Record<string, string>, { landing, seed, includePublic = true }: { landing: string; seed: string; includePublic?: boolean }): Promise<ExampleRun> {
  const history = { ...ledger(dir, includePublic), binary };
  const output = await compileFiles(runRequest(name, files, history));
  Object.assign(history.files, Object.fromEntries(output.migrations));
  return { lock: lockPlugins(dir), landing, seed, syncSeed: {}, appPages: true, schemaPhp: output.schemaPhp, ledger: history };
}

// The hero has no committed migrations. Compile its original schema to get the baseline ledger
// so the first edit in the browser adds a migration to it.
{
  const dir = path.join(here, "../examples/_hero");
  const { files, binary } = sources(dir);
  delete files["seed.php"];
  examples.tasks = {
    title: "Tasks",
    summary: "Add and complete tasks in a live list backed by a SQL table.",
    files,
    shown: ["sp/schema.ts", "sp/app/page.tsx", "sp/components/TaskList.tsx", "spacepress.config.ts"],
    run: await baselineRun(dir, "tasks", files, binary, { landing: "/", seed: readFileSync(path.join(dir, "seed.php"), "utf8") }),
  };
}

// This site itself: the same source that is serving the page, so a reader can change it and see
// what it compiles to. Leave out public/, which contains binary build assets.
{
  const dir = path.join(here, "..");
  const { files, binary } = sources(dir, [
    "spacepress.config.ts", "tsconfig.json", "sp",
    "node_modules/@spacepress/docs/package.json", "node_modules/@spacepress/docs/src",
  ]);
  const run = await baselineRun(dir, "spacepress-site", files, binary, { landing: "/examples", seed: "", includePublic: false });
  const shown = Object.keys(files).filter((file) => isWritten(file) &&
    !file.startsWith("node_modules/") && !file.startsWith("sp/data/") &&
    file !== "tsconfig.json");
  const website = {
    title: "spacepress.dev",
    summary: "See how this site renders docs, saves shared edits and publishes a blog.",
    files,
    shown,
    run,
  };
  examples.website = website;
  if (legacyPath) {
    // Already open tabs only send text to the compiler. Inline artwork and fonts for those
    // tabs and leave out the optional WordPress icons, which require real files.
    const text = { ...files };
    const inline = (file: string, rel: string) => {
      const bytes = binary[path.posix.join(path.posix.dirname(file), rel)];
      const type = rel.endsWith(".woff2") ? "font/woff2" : `image/${path.posix.extname(rel).slice(1)}`;
      return bytes && `data:${type};base64,${bytes}`;
    };
    for (const [file, source] of Object.entries(files)) {
      if (file.endsWith(".tsx")) {
        text[file] = source.replace(/^import (\w+) from "([^"]+\.(?:png|webp|woff2))";/gm, (line, name, rel) => {
          const url = inline(file, rel);
          return url ? `const ${name} = "${url}";` : line;
        });
      } else if (file.endsWith(".css")) {
        text[file] = source.replace(/url\("(\.[^"]+\.woff2)"\)/g, (match, rel) => {
          const url = inline(file, rel);
          return url ? `url("${url}")` : match;
        });
      }
    }
    text["spacepress.config.ts"] = files["spacepress.config.ts"].replace(/^ +(?:logo|favicon): .*$/gm, "");
    const { binary: _, ...ledger } = run.ledger;
    const compiled = await compileFiles(runRequest("spacepress-site", text, ledger));
    legacyWebsite = { ...website, files: text, run: { ...website.run, ledger, schemaPhp: compiled.schemaPhp } };
  }
}

for (const entry of siteExamples) {
  const { name, title, summary } = entry;
  const { files, binary } = sources(path.join(showcaseRoot, name));
  // Shown for editing: what a developer writes. Installed packages still go to the compiler.
  const shown = Object.keys(files).filter((file) => !file.startsWith("node_modules/") && isWritten(file) && !/^(package\.json|build-client\.mjs)$/.test(file));
  examples[name] = { title, summary, files, shown, run: await exampleRun(entry, files, binary) };
}
const { php, sqlite } = platformVersions();
const catalog = { platform: { php, sqlite }, plugins: pluginOrigin, examples };
if (legacyPath) writeFileSync(legacyPath, JSON.stringify({ ...catalog, examples: { ...examples, website: legacyWebsite } }));
process.stdout.write(JSON.stringify(catalog));
