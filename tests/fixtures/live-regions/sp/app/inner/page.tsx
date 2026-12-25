import { db } from "spacepress/server";
import { Live } from "spacepress/app";
import { Disclosure } from "spacepress/ui";
import { rename } from "../../actions";

// A region without a component inside one that has one.
export default async function Inner() {
  const all = await db.signatures.list({ orderBy: { id: "asc" } });
  return (
    <main>
      <Live id="outer">
        <p className="names">{all.map((s) => s.name).join()}</p>
        <Disclosure summary="Help">oldest first</Disclosure>
        <Live id="inner">
          {all.map((s) => <div key={s.id} className="inner"><b>{s.name}</b><form action={rename}><input type="hidden" name="id" value={s.id} /><input name="name" /><button type="submit">Save {s.name}</button></form></div>)}
        </Live>
      </Live>
    </main>
  );
}
