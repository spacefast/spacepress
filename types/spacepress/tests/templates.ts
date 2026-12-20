// Collection block templates (`template` and `templateLock`).
import { collection, extend, f, table, taxonomy, type BlockTemplateEntry, type BlockTemplateLock } from "spacepress";

declare function QuickAnswer(props: { heading: string }): unknown;
declare function Divider(): unknown;

const starter: readonly BlockTemplateEntry[] = [
  "core/paragraph",
  Divider,
  QuickAnswer,
  ["core/heading", { level: 2, placeholder: "Overview" }],
  [QuickAnswer, { heading: "Summary" }],
  ["Callout", { tone: "info" }, ["core/paragraph", [Divider], ["core/footnotes"]]],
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
  template: [QuickAnswer, "core/paragraph"],
  templateLock: "insert",
});
export const seededPostUid: string = ({} as typeof seededPosts.$inferSelect).uid;

export const templatedPages = extend("pages", {
  template: [["core/heading", { level: 2 }], "core/paragraph"],
  templateLock: false,
});

export const seededTopics = taxonomy({}, { seed: "content/topics/*.json" });
export const seededTopicUid: string = ({} as typeof seededTopics.$inferSelect).uid;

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
