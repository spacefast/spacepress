import { CollectionLoop } from "spacepress/app";

export default function Home() {
  return (
    <main>
      <h1>Home</h1>
      <CollectionLoop kind="notes" orderBy={{ title: "asc" }}>
        {(note) => <h2>{note.title}</h2>}
      </CollectionLoop>
    </main>
  );
}
