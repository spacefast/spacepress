// `export const template` and <TemplatePart> (docs/pages.md "Block templates").
import { collection, extend, f, table, type BlockTemplateEntry, type BlockTemplateLock } from "spacepress";
import { TemplatePart, type Template } from "spacepress/app";

export const theme: Template = "theme";
export const blank: Template = "blank";
export const custom: Template = "landing";
// @ts-expect-error a template is a slug
export const wrong: Template = 3;

export const header = TemplatePart({ slug: "header", tagName: "header" });
// @ts-expect-error a part needs its slug
export const missing = TemplatePart({ tagName: "header" });

const starter: readonly BlockTemplateEntry[] = [
  "core/paragraph",
  ["core/heading", { level: 2, placeholder: "Overview" }],
  ["Callout", { tone: "info" }, ["core/paragraph", ["core/footnotes"]]],
];
const lock: BlockTemplateLock = "insert";

export const seededArticles = collection(
  { title: f.text(), content: f.richText().optional() },
  {
    seed: "content/articles/*.md",
    template: starter,
    templateLock: lock,
  },
);
export const seededArticleUid: string = ({} as typeof seededArticles.$inferSelect).uid;

export const seededObjectArticles = collection(
  { title: f.text(), content: f.richText().optional() },
  {
    seed: { path: "content/articles/*.md", format: "md" },
    templateLock: false,
  },
);
export const seededObjectUid: string = ({} as typeof seededObjectArticles.$inferSelect).uid;

export const seededPosts = extend("posts", {
  seed: { path: "content/posts/*.md", format: "md" },
});
export const seededPostUid: string = ({} as typeof seededPosts.$inferSelect).uid;

table(
  { title: f.text() },
  {
    // @ts-expect-error template is only allowed on collection()
    template: ["core/paragraph"],
  },
);
collection(
  { title: f.text(), content: f.richText().optional() },
  {
    // @ts-expect-error templateLock must be "all" | "insert" | "contentOnly" | false
    templateLock: "strict",
  },
);
