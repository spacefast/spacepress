// `<CollectionLoop>` and kind feeds (docs/decisions/2026-12-11-collection-loop.md): a kind with a
// permalink, a read rule, a hidden field and a feed of its own; a taxonomy with a permalink; and
// WordPress's posts under `/blog/` (tests/app_router.rs `collection_loops_and_feeds_answer_as_the_visitor`).
import { defineConfig } from "spacepress";

export default defineConfig({
  name: "loopy",
  permalinks: { changes: "/whats-new/[slug]", tags: "/whats-new/tags/[slug]", teams: "/whats-new/teams/[slug]", areas: "/whats-new/areas/[...path]", posts: "/blog/[slug]", notes: "/notes/[slug]", reports: "/reports/[slug]" },
});
