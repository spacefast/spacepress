// Seeds the featured examples listed by this build through the app API. Existing featured rows
// keep their edits and star counts while their position is updated to match the current list;
// retired rows are left untouched in storage and filtered out by /examples and /api/examples.json.
// Authentication comes from the environment.
import { readFileSync } from "node:fs";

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
const featured = ["website", "todo", "drive-store", "docs-site", "full-site"];
let added = 0;
let updated = 0;
for (const [position, name] of featured.entries()) {
  const current = await request(`${api}?limit=1&where=${encodeURIComponent(JSON.stringify({ name }))}`);
  if (!Array.isArray(current.data)) throw new Error("examples API returned no data array");
  if (current.data.length > 0) {
    const existing = current.data[0];
    if (existing.position !== position) {
      await request(`${api}/${existing.id}`, { method: "PATCH", body: JSON.stringify({ position }) });
      updated++;
    }
    continue;
  }
  const example = build.examples[name];
  if (!example || typeof example.title !== "string" || typeof example.summary !== "string") throw new Error(`build has no example metadata for ${name}`);
  await request(api, { method: "POST", body: JSON.stringify({ name, title: example.title, summary: example.summary, repo: "spacefast/spacepress", path: name === "website" ? "www" : `examples/${name}`, position }) });
  added++;
}
console.log(`examples: ${added} added, ${updated} repositioned; existing edits and retired rows retained`);
