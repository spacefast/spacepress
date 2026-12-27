import { db } from "spacepress/server";
import { Live, type LayoutProps } from "spacepress/app";
import { rename } from "../../actions";

// A region in a layout, which stays while the page below it changes. The last form's hidden field changes
// with the list.
export default async function Panels({ children }: LayoutProps) {
  const all = await db.signatures.list({ orderBy: { name: "asc" } });
  return (
    <main>
      <Live id="panels">
        <ul>
          {all.map((s) => (
            <li key={s.id} className="row">
              <b>{s.name}</b>
              <form action={rename}>
                <input type="hidden" name="id" value={s.id} />
                <details><summary>Note</summary><input name="name" /></details>
                <button type="submit">Save {s.name}</button>
              </form>
            </li>
          ))}
        </ul>
        <form action={rename} className="say">
          <input type="hidden" name="was" value={all.length} />
          <input name="note" />
        </form>
      </Live>
      <input className="outside" />
      {children}
    </main>
  );
}
