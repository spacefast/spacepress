import { listNotes } from "../../actions";

// Another input is another run of the query.
export default async function Kind() {
  const notes = await listNotes({ limit: 10 });
  return <ul className="kind-list">{notes.titles.map((t) => <li>{t}</li>)}</ul>;
}
