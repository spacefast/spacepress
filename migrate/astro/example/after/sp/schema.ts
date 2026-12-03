import { collection, f } from "spacepress";

// Was the `blog` collection in src/content.config.ts. Its `image()` field has no SpacePress field, so
// the collection moved here: the hero image is now a path under public/.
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
