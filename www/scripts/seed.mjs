// Seeds the featured examples listed by this build through the app API. Existing featured rows
// keep their edits while their position is updated to match the current list;
// retired rows are left untouched in storage and filtered out by /examples and /api/examples.json.
// Authentication comes from the environment.
import { readFileSync } from "node:fs";
import { FEATURED_EXAMPLES as featured } from "../sp/data/featured-examples.ts";

const site = new URL("../", import.meta.url);
const base = (process.env.SITE_URL ?? "http://localhost:8960").replace(/\/$/, "");
const password = process.env.SP_APP_PASSWORD;
if (!password) throw new Error("set SP_APP_PASSWORD to an administrator's username:application-password");
const headers = { authorization: `Basic ${Buffer.from(password).toString("base64")}`, "content-type": "application/json" };
const api = `${base}/wp-json/spacepress/v1/examples`;
async function request(url, options = {}) {
  const response = await fetch(url, { ...options, headers });
  if (!response.ok) throw new Error(`examples API returned HTTP ${response.status}`);
  return response.json();
}
const build = JSON.parse(readFileSync(new URL("public/play-data-v2.json", site), "utf8"));
// Only replace the two shipped descriptions of the retired job. Preserve editor-written text.
const oldWebsiteDescriptions = new Set([
  "The official SpacePress site: its schema, mutations, background jobs, Markdown-synced docs & blog, and TSX pages.",
  "See how this site renders docs, saves shared edits and refreshes GitHub stars in a background job.",
]);
let added = 0;
let updated = 0;
for (const [position, name] of featured.entries()) {
  const current = await request(`${api}?limit=1&where=${encodeURIComponent(JSON.stringify({ name }))}`);
  if (!Array.isArray(current.data)) throw new Error("examples API returned no data array");
  if (current.data.length > 0) {
    const existing = current.data[0];
    const patch = {};
    if (existing.position !== position) patch.position = position;
    // A concurrent edit must win even if it lands between this read and the PATCH.
    if (name === "website" && oldWebsiteDescriptions.has(existing.summary) && existing._rev) {
      patch.summary = build.examples.website.summary;
      patch._rev = existing._rev;
    }
    if (Object.keys(patch).length) {
      await request(`${api}/${existing.id}`, { method: "PATCH", body: JSON.stringify(patch) });
      updated++;
    }
    continue;
  }
  const example = build.examples[name];
  if (!example || typeof example.title !== "string" || typeof example.summary !== "string") throw new Error(`build has no example metadata for ${name}`);
  await request(api, { method: "POST", body: JSON.stringify({ name, title: example.title, summary: example.summary, repo: "spacefast/spacepress", path: name === "website" ? "www" : `examples/${name}`, position }) });
  added++;
}
console.log(`examples: ${added} added, ${updated} updated; existing edits and retired rows retained`);
