import { collection, f } from "spacepress";

export const blog = collection({
  title: f.text(),
  description: f.text(),
  pubDate: f.date(),
  heroImage: f.text().optional(),
  tags: f.json<string[]>().default([]),
  slug: f.slug(),
  body: f.richText().optional(),
}, {
  title: "title",
  content: "body",
  hierarchical: true,
  sync: "src/content/blog/**/*.md",
  access: { read: "anyone", create: "editor", update: "editor", delete: "editor" },
});
