// The store lane's second app: one of every thing SpacePress installs for a build, so the lane can check
// that a managed boot installs none of it and initialize installs all of it.
import { collection, defineConfig, extend, files, f } from "spacepress";

// Members with a default: the guest role, the identity client and the member backfill.
export const members = extend("users", {
  fields: {
    name: f.text().max(80),
    plan: f.select(["free", "pro"]).default("free"),
  },
  access: { read: "self", update: "self", create: "admin", delete: "admin" },
});

// A private files bucket: the secret, the directory and its deny rules.
export const decks = files({ accept: ["application/pdf"], maxBytes: 100_000, access: { read: "owner", delete: "owner" } });

// A kind with a URL pattern (rewrite rules) and searchable f.text (the search shape).
export const notes = collection({
  title: f.text(),
  body: f.text().optional(),
  deck: f.file(decks).optional(),
}, { title: "title", access: { read: "anyone", create: "editor", update: "editor", delete: "editor" } });

export default defineConfig({
  name: "installlane",
  runtimeSchema: true,
  // URL patterns: rewrite rules registered on every boot and flushed by initialize.
  permalinks: {
    notes: "/notes/:id",
    topics: "/topics/:slug",
  },
});
