import { db } from "spacepress/server";
import { Live } from "spacepress/app";
import { Disclosure } from "spacepress/ui";
import { rename } from "../../actions";

// Rows that get a component and lose it again.
export default async function Asked() {
  const all = await db.signatures.list({ orderBy: { id: "asc" } });
  return (
    <main>
      <Live id="asked">
        <p className="names">{all.map((s) => s.name).join()}</p>
        {all.map((s) => <div key={s.id} className="once"><b>{s.name}</b>{s.name.startsWith("x") ? <Disclosure summary="More">about {s.name}</Disclosure> : null}<form action={rename}><input type="hidden" name="id" value={s.id} /><input name="name" /><button type="submit">Save {s.name}</button></form></div>)}
      </Live>
    </main>
  );
}
