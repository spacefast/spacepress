import { CollectionLoop } from "spacepress/app";

export default function WhatsNew() {
  return (
    <main>
      <h1>What's new</h1>
      <CollectionLoop kind="changes" orderBy={{ date: "desc", position: "asc" }} perPage={2} className="changes">
        {(change, index, all) => (
          <article id={change.slug ?? ""} data-index={index} data-of={all.length}>
            <h2>{change.title}</h2>
            <time>{change.date}</time>
            <p className="internal">{change.internal ?? ""}</p>
          </article>
        )}
      </CollectionLoop>
    </main>
  );
}
