import { extend, f, table } from "spacepress";

import { createDocsCollection } from "@spacepress/docs/schema";

export const docs = createDocsCollection();

// The blog: WordPress's own posts. Written in the WordPress editor, SpacePress Admin, or as Markdown in
// content/posts/; `sp/app/blog/[slug]/page.tsx` renders each one in the site's layout. Posts have their
// title, slug, content and excerpt already; WordPress's capabilities decide who writes them.
export const posts = extend("posts", {
  label: "Posts",
  sync: "content/posts/*.md",
  comments: { moderation: "first-time", threaded: 2 },
});

// A playground edit someone saved to share: the example it started from and the files they changed.
// Anyone may save one (through `share` in sp/server.ts, which takes these columns as its input and
// also checks the size of `files`) and nobody lists
// them: the playground page reads one by its key.
export const shares = table({
  key: f.text().max(12).unique(),
  example: f.text().max(40),
  files: f.json(),
}, { access: { read: "admin", create: "admin", update: "admin", delete: "admin" } });

// The featured examples and links to their source repositories.
export const examples = table({
  name: f.text().max(60).unique(),
  title: f.text().max(80),
  summary: f.text({ multiline: true }).max(300),
  // "owner/name" on GitHub, and the folder of the example inside it.
  repo: f.text().max(120),
  path: f.text().max(200).default(""),
  position: f.integer().default(0),
  // Keep the retired columns in storage without exposing or accepting their values.
  stars: f.integer().optional().access({ read: false, create: false, update: false }),
  starsAt: f.timestamp().optional().access({ read: false, create: false, update: false }),
}, { access: { read: "anyone", create: "admin", update: "admin", delete: "admin" } });
