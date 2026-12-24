// Lane fragment for the WP test app; only this lane edits this file. Every kind, action and job it
// exports registers under its export name, and a name another lane or the app uses fails the build.
//
// Lane B (field access + conditional fields, phase 2 §4): a post-backed collection whose columns
// carry `.access` and `.showIf`, linked to a `table()` table with an admin-only column.
import { collection, table, f } from "spacepress";
import { posts } from "../blog/spacepress.config.ts";

export const fieldTeams = table({
  name: f.text(),
  budget: f.integer().access({ read: "admin" }).optional(),
  // SQLite takes a default longer than its column; MySQL refuses the whole table.
  foundedOn: f.date().defaultNow(),
}, { access: { read: "anyone", create: "editor", update: "editor", delete: "editor" } });

export const fieldStaff = collection({
  name: f.text(),
  email: f.email().access({ read: "editor" }).optional(),
  ownerId: f.integer().optional(),
  // Owners and editors see the salary; only admins change it.
  salary: f.integer().access({
    read: (ctx) => ctx.user !== null && (ctx.user.role === "editor" || ctx.user.role === "admin" || ctx.data.ownerId === ctx.user.id),
    update: "admin",
  }).optional(),
  kind: f.select(["basic", "pro"]).optional(),
  active: f.boolean().optional(),
  plan: f.text().showIf({ kind: "pro" }).optional(),
  discount: f.integer().showIf({ OR: [{ kind: { in: ["basic", "pro"] } }, { active: true }] }).optional(),
  // `status` is a core post column, not an SCF field: settled from the saved row when the form renders.
  headline: f.text().showIf({ status: "published", kind: "pro" }).optional(),
  // A reference to a post-backed collection renders as SCF post_object, whose inequality is '!=='.
  postNote: f.text().showIf({ postId: { ne: 1 } }).validate((v, ctx) => v !== "pro only" || ctx.data.kind === "pro" || "Only pro staff take this note").optional(),
  always: f.text().showIf({ OR: [{}, { kind: "pro" }] }).optional(),
  postId: f.ref(() => posts).optional(),
  notes: f.group({
    public: f.text().validate((value, ctx) => ctx.data.notes?.public === value || "Invalid note").optional(),
    private: f.text().access({ read: "editor" }).showIf({ public: { isNotNull: true } }).optional(),
  }).optional(),
  teamId: f.ref(fieldTeams).optional(),
}, {
  title: "name",
  access: {
    read: "anyone",
    create: "author",
    update: (ctx) => ctx.user?.role === "admin" || ctx.user?.role === "editor" ? true : { ownerId: ctx.user?.id ?? -1 },
    delete: "editor",
  },
});
/** Top-level options this lane owns (e.g. webhooks, media, locales). */
export const config = {};
