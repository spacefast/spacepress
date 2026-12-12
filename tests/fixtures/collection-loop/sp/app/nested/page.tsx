import { CollectionLoop } from "spacepress/app";

// A loop inside another loop's item: each outer item is still its own post to WordPress.
export default function Nested() {
  return (
    <main>
      <CollectionLoop kind="changes" orderBy={{ title: "asc" }} perPage={2}>
        {(change) => (
          <section>
            <h2>{change.title}</h2>
            <CollectionLoop kind="notes" perPage="all">
              {(note) => <h3>{note.title}</h3>}
            </CollectionLoop>
          </section>
        )}
      </CollectionLoop>
    </main>
  );
}
