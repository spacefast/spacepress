import { db } from "spacepress/server";
import { Live } from "spacepress/app";
import { Disclosure, Modal } from "spacepress/ui";
import { rename } from "../../actions";

// What a visitor can be busy with while records come and go: a dialog about the newest record, dialogs in rows
// without a key, rows that lose one of two components, rows in the order of their names, a dialog only the
// newest row has, and two forms in a row.
export default async function Busy() {
  const all = await db.signatures.list({ orderBy: { id: "asc" } });
  const last = all.at(-1);
  const sorted = [...all].sort((a, b) => (a.name < b.name ? -1 : 1));
  const top = all.slice(-3);
  return (
    <main>
      <Live id="newest">
        <p className="names">{all.map((s) => s.name).join()}</p>
        <Modal trigger="Delete" title="Sure?" className="newest"><p className="ask">Delete {last?.name}?</p><form action={rename}><input type="hidden" name="id" value={last?.id ?? 0} /><button type="submit">Yes</button></form></Modal>
      </Live>
      <Live id="unkeyed">
        {all.map((s) => <Modal trigger="Delete" title={s.name} className="unkeyed"><form action={rename}><input type="hidden" name="id" value={s.id} /><button type="submit">Yes</button></form></Modal>)}
      </Live>
      <Live id="done">
        {all.map((s) => <div key={s.id} className="done">{s.name.startsWith("x") ? null : <Disclosure summary="Edit">edit</Disclosure>}<Modal trigger="Delete" title={`Delete ${s.name}?`}>sure</Modal></div>)}
      </Live>
      <Live id="sorted">
        {sorted.map((s) => <form key={s.id} action={rename} className="sorted"><input type="hidden" name="id" value={s.id} /><input name="name" /><button type="submit">Save {s.name}</button></form>)}
      </Live>
      <Live id="only">
        {top.map((s) => <div key={s.id} className="only">{s.name}{s.id === last?.id ? <Modal trigger="Edit" title={s.name}><form action={rename}><input type="hidden" name="id" value={s.id} /><input name="name" /></form></Modal> : null}</div>)}
      </Live>
      <Live id="votes">
        {all.map((s) => <div key={s.id} className="votes">{s.name}{s.name.startsWith("x") ? null : ["yes", "no"].map((vote) => <form key={vote} action={rename}><input type="hidden" name="id" value={s.id} /><input name="name" /></form>)}</div>)}
      </Live>
    </main>
  );
}
