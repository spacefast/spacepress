import { db } from "spacepress/server";
import { Link, Live } from "spacepress/app";
import { remove, rename } from "../../actions";

// Rows of links and forms only. The rename form also carries what the row was when it was drawn, and
// the last form names its record on the button.
export default async function Plain() {
  const all = await db.signatures.list({ orderBy: { name: "asc" } });
  return (
    <main>
      <Live id="plain">
        <input className="loose" defaultValue="start" />
        <ul>
          {all.map((s) => (
            <li key={s.id} className="row">
              <Link href={`/queue/${s.id}`}>{s.name}</Link>
              <form action={rename}>
                <input type="hidden" name="id" value={s.id} />
                <input type="hidden" name="was" value={s.name} />
                <input name="name" defaultValue={s.name} />
                <input name="note" />
                <button type="submit">Rename {s.name}</button>
              </form>
              <form action={remove}>
                <input name="note" />
                <button type="submit" name="id" value={s.id}>Remove {s.name}</button>
              </form>
            </li>
          ))}
        </ul>
      </Live>
    </main>
  );
}
