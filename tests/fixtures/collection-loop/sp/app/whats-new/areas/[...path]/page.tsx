import { CollectionLoop } from "spacepress/app";
export default function Area() {
  return (
    <main>
      <CollectionLoop kind="changes" perPage="all">
        {(change) => <h2>{change.title}</h2>}
      </CollectionLoop>
    </main>
  );
}
