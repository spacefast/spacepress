// Prints what the playground component needs for each app it can load: the sources, and what
// "Run in WordPress" needs (lib/blueprint.ts `ExampleRun`). The four featured examples come
// through www/lib; the hero's small app lives in examples/_hero.
// Run after `npm run wasm && npm run showcase` in www/.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runRequest } from "../lib/blueprint.ts";
import { compileFiles, sources } from "../lib/examples.ts";
import { platformVersions } from "../lib/platform.ts";
import { exampleRun, isWritten, ledger, showcaseRoot } from "../lib/showcase.ts";
import { siteExamples } from "../lib/site-examples.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const examples: Record<string, unknown> = {};
const legacyPath = process.argv[2];
let legacyWebsite;

// The hero has no committed migrations. Compile its original schema to get the baseline ledger
// so the first edit in the browser adds a migration to it.
{
  const dir = path.join(here, "../examples/_hero");
  const { files, binary } = sources(dir);
  delete files["seed.php"];
  const history = { ...ledger(dir), binary };
  const output = await compileFiles(runRequest("tasks", files, history));
  Object.assign(history.files, Object.fromEntries(output.migrations));
  const lock = JSON.parse(readFileSync(path.join(dir, "sp/_generated/wp-plugins.lock.json"), "utf8")) as { plugins: { slug: string; version: string }[] };
  examples.tasks = {
    title: "Tasks",
    summary: "Add and complete tasks in a live list backed by a SQL table.",
    files,
    shown: ["sp/schema.ts", "sp/app/page.tsx", "sp/components/TaskList.tsx", "spacepress.config.ts"],
    run: { lock: lock.plugins.map(({ slug, version }) => ({ slug, version })), landing: "/", seed: readFileSync(path.join(dir, "seed.php"), "utf8"), syncSeed: {}, appPages: true, schemaPhp: output.schemaPhp, ledger: history },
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
  const history = { ...ledger(dir, false), binary };
  const output = await compileFiles(runRequest("spacepress-site", files, history));
  Object.assign(history.files, Object.fromEntries(output.migrations));
  const lock = JSON.parse(readFileSync(path.join(dir, "sp/_generated/wp-plugins.lock.json"), "utf8")) as { plugins: { slug: string; version: string }[] };
  const shown = Object.keys(files).filter((file) => isWritten(file) &&
    !file.startsWith("node_modules/") && !file.startsWith("sp/data/") &&
    file !== "tsconfig.json");
  const website = {
    title: "spacepress.dev",
    summary: "See how this site renders docs, saves shared edits and refreshes GitHub stars in a background job.",
    files,
    shown,
    run: { lock: lock.plugins.map(({ slug, version }) => ({ slug, version })), landing: "/examples", seed: "", syncSeed: {}, appPages: true, schemaPhp: output.schemaPhp, ledger: history },
  };
  examples.website = website;
  if (legacyPath) {
    // Already open tabs only send text to the compiler. Inline artwork for those
    // tabs and leave out the optional WordPress icons, which require real files.
    const text = { ...files };
    for (const [file, source] of Object.entries(files)) {
      if (!file.endsWith(".tsx")) continue;
      text[file] = source.replace(/^import (\w+) from "([^"]+\.(png|webp))";/gm, (line, name, rel, type) => {
        const bytes = binary[path.posix.join(path.posix.dirname(file), rel)];
        return bytes ? `const ${name} = "data:image/${type};base64,${bytes}";` : line;
      });
    }
    text["spacepress.config.ts"] = files["spacepress.config.ts"].replace(/^ +(?:logo|favicon): .*$/gm, "");
    const { binary: _, ...ledger } = history;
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
// Where WordPress Playground fetches SpacePress's shared plugin zips (playground-plugins/<slug>.zip).
const plugins = new URL(process.env.PLUGINS_URL ?? "https://spacepress.dev").origin;
const catalog = { platform: { php, sqlite }, plugins, examples };
if (legacyPath) writeFileSync(legacyPath, JSON.stringify({ ...catalog, examples: { ...examples, website: legacyWebsite } }));
process.stdout.write(JSON.stringify(catalog));
