import { CollectionLoop } from "spacepress/app";

// The loop lists every item, and the URL must still name a team the visitor may read.
export default function Team() {
  return (
    <main>
      <CollectionLoop kind="changes" orderBy={{ title: "asc" }} perPage="all" inherit={false}>
        {(change) => <h2>{change.title}</h2>}
      </CollectionLoop>
    </main>
  );
}
