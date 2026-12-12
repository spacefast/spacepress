import { CollectionLoop, Live } from "spacepress/app";

// No `where`: at the taxonomy's permalink the loop lists the term the URL names.
export default function Tag() {
  return (
    <main>
      <section id="term">
        <CollectionLoop kind="changes" orderBy={{ date: "desc", position: "asc" }} perPage="all" empty={<p className="empty">No changes for this tag.</p>}>
          {(change) => <h2>{change.title}</h2>}
        </CollectionLoop>
      </section>
      <section id="everything">
        <CollectionLoop kind="changes" orderBy={{ date: "asc", position: "desc" }} perPage="all" inherit={false}>
          {(change) => <h3>{change.title}</h3>}
        </CollectionLoop>
      </section>
      <Live id="paged">
        <CollectionLoop kind="changes" orderBy={{ title: "asc" }} perPage={1}>
          {(change) => <h4>{change.title}</h4>}
        </CollectionLoop>
      </Live>
    </main>
  );
}
