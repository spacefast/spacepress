import { collection, defineConfig, table, taxonomy, f } from "spacepress";

export const hiddenTags = taxonomy({});
export const articles = collection({ title: f.text(), labels: f.terms(hiddenTags) });

export const edits = table({
  documentId: f.integer(), title: f.text(), summary: f.text().optional(), actor: f.text(),
}, { access: { read: "admin", create: "admin", update: "admin", delete: false } });

export const documents = collection({
  title: f.text(), body: f.richText().optional(), summary: f.text().optional(),
}, { title: "title", content: "body" });

documents.on({
  async afterUpdate({ row, user, db }) {
    await db.edits.create({
      documentId: row.id, title: row.title, summary: row.summary,
      actor: user ? user.name : "anonymous",
    });
  },
});

export default defineConfig({ name: "coediting", plugins: {
  gutenberg: { version: "24.4.1", sha256: "bdd790a279bc35c750dd70253658868df105ff29e04fb6db5aeb82fd4d3e0b02" },
} });
