import { noteTitles } from "../actions";
import { NoteList } from "../components/NoteList";

export const metadata = { title: "Home" };

export default async function Home() {
  const notes = await noteTitles();
  return (
    <>
      <h1>Home</h1>
      {notes.length === 0 ? <p className="empty">Nothing yet.</p> : <NoteList notes={notes} />}
    </>
  );
}
