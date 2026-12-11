import { CollectionLoop } from "spacepress/app";

// No `where`: at the taxonomy's permalink the loop lists the term the URL names.
export default function Tag() {
  return (
    <main>
      <section id="term">
        <CollectionLoop kind="changes" orderBy={{ date: "desc", position: "asc" }} perPage="all">
          {(change) => <h2>{change.title}</h2>}
        </CollectionLoop>
      </section>
      <section id="everything">
        <CollectionLoop kind="changes" orderBy={{ date: "asc", position: "desc" }} perPage="all" inherit={false}>
          {(change) => <h3>{change.title}</h3>}
        </CollectionLoop>
      </section>
    </main>
  );
}
