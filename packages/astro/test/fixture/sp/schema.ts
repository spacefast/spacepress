import { collection, f } from "spacepress";

export const notes = collection({
  title: f.text(),
  slug: f.slug({ source: "title" }),
  summary: f.text().optional(),
  body: f.richText().optional(),
  cover: f.media().optional(),
  rank: f.integer().default(0),
  featured: f.boolean().default(false),
  memo: f.text().optional().access({ read: "editor" }),
}, { title: "title", content: "body", access: { read: "anyone", create: "editor", update: "editor", delete: "editor" } });

export const fieldNotes = collection({ title: f.text(), slug: f.slug({ source: "title" }), site: f.text(), note: f.ref(notes).optional().reverse("observations") }, { title: "title", access: { read: "anyone", create: "editor", update: "editor", delete: "editor" } });
