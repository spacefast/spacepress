import { collection, f } from "spacepress";

export interface DocsCollectionOptions {
  label?: string;
  sync?: `${string}/**/*.md`;
}

export function createDocsCollection(options: DocsCollectionOptions = {}) {
  return collection(
    {
      title: f.text(),
      slug: f.slug({ source: "title" }),
      content: f.richText().optional(),
      description: f.text().optional(),
    },
    {
      label: options.label ?? "Docs",
      hierarchical: true,
      sync: options.sync ?? "content/docs/**/*.md",
      access: { read: "anyone", create: "editor", update: "editor", delete: "editor" },
    },
  );
}
