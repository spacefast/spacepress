import { CollectionLoop, notFound } from "spacepress/app";

// An item that stops the render: the page is the app's 404, and links no feed.
export default function Broken() {
  return (
    <main>
      <CollectionLoop kind="changes" perPage="all">
        {(change) => <h2>{change.title}</h2>}
      </CollectionLoop>
      <CollectionLoop kind="changes" perPage="all">
        {(change) => {
          if (change.title === "Alpha") notFound();
          return <h2>{change.title}</h2>;
        }}
      </CollectionLoop>
    </main>
  );
}
