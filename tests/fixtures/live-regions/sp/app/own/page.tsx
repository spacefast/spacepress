import { db } from "spacepress/server";
import { Live } from "spacepress/app";
import { Disclosure } from "spacepress/ui";
import { rename } from "../../actions";

// Rows with a `data-wp-key` of the page's own beside a component.
export default async function Own() {
  const all = await db.signatures.list({ orderBy: { id: "asc" } });
  return (
    <main>
      <Live id="own">
        <p className="names">{all.map((s) => s.name).join()}</p>
        <Disclosure summary="Help">newest first</Disclosure>
        {[...all].reverse().map((s) => <div key={s.id} data-wp-key={`card:${s.id}`} className="own"><b>{s.name}</b><form action={rename}><input type="hidden" name="id" value={s.id} /><input name="name" /><button type="submit">Save {s.name}</button></form></div>)}
      </Live>
    </main>
  );
}
