import { db } from "spacepress/server";
import { CollectionLoop, notFound } from "spacepress/app";

// An explicit `where`: the same filter `db.changes.list()` takes.
export default async function Cli() {
  const tag = await db.tags.get({ slug: "cli" });
  if (!tag) notFound();
  return (
    <CollectionLoop kind="changes" where={{ tags: { has: tag.id }, position: 0 }} orderBy={{ date: "desc" }}>
      {(change) => <h2>{change.title}</h2>}
    </CollectionLoop>
  );
}
