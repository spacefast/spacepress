import { db } from "spacepress/server";
import { Live } from "spacepress/app";
import { rename } from "../../actions";

// Rows whose key is their place, rows without one that show their id, and a form about the newest record.
export default async function Turns() {
  const all = await db.signatures.list({ orderBy: { id: "asc" } });
  return (
    <main>
      <Live id="turns">
        <ul className="placed">
          {all.map((s, i) => (
            <li key={i}>
              <form action={rename}>
                <input type="hidden" name="id" value={s.id} />
                <input name="name" />
                <button type="submit">Save {s.name}</button>
              </form>
            </li>
          ))}
        </ul>
        <ul className="shown">
          {all.map((s) => (
            <li>
              <form action={rename}>
                <input name="id" readOnly value={s.id} />
                <input name="name" />
                <button type="submit">Save {s.name}</button>
              </form>
            </li>
          ))}
        </ul>
        <form action={rename} className="newest">
          <input type="hidden" name="id" value={all.at(-1)?.id ?? 0} />
          <textarea name="name" />
          <button type="submit">Reply</button>
        </form>
      </Live>
    </main>
  );
}
