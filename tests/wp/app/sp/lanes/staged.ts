// Lane fragment for the WP test app; only this lane edits this file. Every kind, action and job it
// exports registers under its export name, and a name another lane or the app uses fails the build.
//
// Staged versions (docs/staged.md): a public kind with a URL, an owner-filtered update rule, a field
// only admins read and set, a unique field, and a hook that records every update of a row.
import { collection, table, f } from "spacepress";

export const bulletins = collection({
  title: f.text().min(1).max(80),
  slug: f.slug({ source: "title" }).optional(),
  body: f.richText().optional(),
  summary: f.text().optional(),
  code: f.text().unique().max(40).optional(),
  ownerId: f.integer().optional(),
  memo: f.text().access({ read: "admin", update: "admin" }).optional(),
}, {
  title: "title",
  content: "body",
  access: {
    read: (ctx) => ctx.user && ctx.user.role !== "subscriber" ? true : { status: "published" },
    create: "author",
    // Editors and admins update any bulletin; an author only their own.
    update: (ctx) => ctx.user?.role === "admin" || ctx.user?.role === "editor" ? true : { ownerId: ctx.user?.id ?? -1 },
    delete: "editor",
  },
}).on({
  async afterUpdate({ row, previous, user, db }) {
    await db.bulletinLog.create({ bulletinId: row.id, change: `${previous.title} -> ${row.title}`, by: user ? user.name : "nobody" });
  },
});
/** One row per update of a bulletin: what changed and who made the update. */
export const bulletinLog = table({ bulletinId: f.integer(), change: f.text(), by: f.text() }, { access: { read: "editor" } });
/** A kind that turned staged versions off. */
export const fixedNotes = collection({ title: f.text() }, { staged: false, access: { read: "anyone", create: "editor", update: "editor", delete: "editor" } });
/** Extra relations for this lane's collections: `(r) => ({ myCollection: { ... } })`. */
export const relations = (r: unknown) => ({});
/** Top-level options this lane owns (e.g. webhooks, media, locales). */
export const config = {};
