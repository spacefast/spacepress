import { db } from "spacepress/server";
import { Live } from "spacepress/app";
import { rename } from "../../actions";

// Rows in the order of their names, two forms in a row, and records by the group their name puts them in.
export default async function Busy() {
  const all = await db.signatures.list({ orderBy: { id: "asc" } });
  const sorted = [...all].sort((a, b) => (a.name < b.name ? -1 : 1));
  return (
    <main>
      <p>Rows that move while a visitor types in them.</p>
      <Live id="sorted">
        <p className="names">{all.map((s) => s.name).join()}</p>
        {sorted.map((s) => <form key={s.id} action={rename} className="sorted"><input type="hidden" name="id" value={s.id} /><input name="name" /><button type="submit">Save {s.name}</button></form>)}
      </Live>
      <Live id="votes">
        {all.map((s) => <div key={s.id} className="votes">{s.name}{s.name.startsWith("x") ? null : ["yes", "no"].map((vote) => <form key={vote} action={rename}><input type="hidden" name="id" value={s.id} /><input name="name" /></form>)}</div>)}
      </Live>
      <Live id="grouped">
        {["A", "x"].map((group) => (
          <section key={group}>
            {all.filter((s) => s.name.startsWith("x") === (group === "x")).map((s) => (
              <form key={s.id} action={rename} className="card"><input type="hidden" name="id" value={s.id} /><input name="name" /><button type="submit">Save {s.name}</button></form>
            ))}
          </section>
        ))}
      </Live>
    </main>
  );
}
