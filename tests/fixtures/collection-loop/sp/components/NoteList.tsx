import { CollectionLoop } from "spacepress/app";

// A paged loop in a component of its own: the page that renders it still declares `?page=N`.
export function NoteList() {
  return (
    <CollectionLoop kind="notes" orderBy={{ title: "asc" }}>
      {(note) => <h2>{note.title}</h2>}
    </CollectionLoop>
  );
}
