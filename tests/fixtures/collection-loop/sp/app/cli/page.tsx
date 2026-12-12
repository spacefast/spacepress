import { db } from "spacepress/server";
import { CollectionLoop, notFound } from "spacepress/app";

// An explicit `where`: the same filter `db.changes.list()` takes.
export default async function Cli() {
  const tag = await db.tags.get({ slug: "cli" });
  if (!tag) notFound();
  return (
    <main>
      <CollectionLoop kind="changes" where={{ tags: { has: tag.id }, position: 0 }} orderBy={{ date: "desc" }} empty={notFound()}>
        {(change) => <h2>{change.title}</h2>}
      </CollectionLoop>
      <CollectionLoop kind="changes" with={{ teams: { columns: { name: true } } }} empty={<p className="restricted">No teams</p>}>
        {(change) => <p className="teams">{change.teams.map((team) => team.name).join(", ")}</p>}
      </CollectionLoop>
      <CollectionLoop kind="notes" with={{ change: true, gallery: true }}>
        {(note) => <p className="linked">{note.change?.title ?? "Hidden"} / {note.gallery?.length ?? "Unset"}</p>}
      </CollectionLoop>
    </main>
  );
}
