import { abilities } from "spacepress/server/wp";
import { collection, defineConfig, extend, files, global, job, mutation, table, f } from "spacepress";

// Imports "spacepress/server/wp" so sp/_generated/db.d.ts carries the catalog. Every kind of ability the app registers: collection CRUD with revisions and media, an auth
// collection's create (with its `password` input), sync, an action with optional input, a global
// and an agent-visible job. tests/compiler_contracts.rs compares them with Register::operations().
export const documents = files({ accept: ["application/pdf"], maxBytes: 100_000 });
export const notes = collection({
  title: f.text(),
  body: f.text().optional(),
  cover: f.media({ accept: "image" }).optional(),
}, { title: "title", revisions: true, sync: "content/notes/*.json" });
export const guides = collection({
  title: f.text(),
  content: f.richText().optional(),
  deck: f.file(documents).optional(),
  handout: f.file(documents).optional(),
}, { contributors: true });
export const reports = table({ title: f.text(), deck: f.file(documents).optional() }, { revisions: true });
export const drafts = table({ deck: f.file(documents).optional() }, { revisions: true, api: { update: false } });
export const papers = table({ deck: f.file(documents).optional() }, { revisions: true });
export const papersRestoreFile = mutation({ access: "editor" }, (_ctx, i: { original: string }) => i.original);
export const restoreDeck = mutation({ access: "editor" }, async (_ctx, i: { id: number; revision: number }) => {
  const guide = await abilities.call("own/guides-get", { id: i.id });
  if (!guide._rev) return null;
  const restored = await abilities.call("own/guides-restore-file", {
    id: i.id, field: "deck", revision: i.revision, _rev: guide._rev,
  });
  return restored._rev ?? null;
});
export const members = extend("users", { fields: { name: f.text() } });
export const settings = global({ tagline: f.text().optional() });

export const greet = mutation({ access: "anyone" }, (_ctx, i: { who: string; times?: number }) => i.who);

export const reindex = job({ agents: true }, async (_ctx, _input: { from: number }) => {});

export default defineConfig({
  name: "own",
});
