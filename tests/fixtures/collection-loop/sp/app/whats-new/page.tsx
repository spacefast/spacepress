import type { KindRow } from "spacepress";
import { CollectionLoop } from "spacepress/app";

function Tags({ change }: { change: KindRow<"changes", { tags: true }> }) {
  return <p className="tags">{change.tags.map((tag) => tag.name).join(", ")}</p>;
}

export default function WhatsNew() {
  return (
    <main>
      <h1>What's new</h1>
      <CollectionLoop kind="changes" orderBy={{ date: "desc", position: "asc", slug: "asc" }} with={{ tags: true }} perPage={2} className="changes">
        {(change, index, all) => (
          <article id={change.slug ?? ""} data-index={index} data-of={all.length}>
            <h2>{change.title}</h2>
            <Tags change={all[index] ?? change} />
            <time>{change.date}</time>
            <p className="internal">{change.internal ?? ""}</p>
          </article>
        )}
      </CollectionLoop>
    </main>
  );
}
