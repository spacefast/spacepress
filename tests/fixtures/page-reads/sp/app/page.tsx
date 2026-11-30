import { listNotes } from "../actions";

export const metadata = async () => {
  const notes = await listNotes({ limit: 50 });
  return { title: `${notes.titles.length} notes` };
};

export default async function Home() {
  const notes = await listNotes({ limit: 50 });
  return (
    <ul className="page-list">{notes.titles.map((t) => <li>{t}</li>)}</ul>
  );
}
