import { db } from "spacepress/server";
import { Live } from "spacepress/app";
import { CopyButton, Disclosure, Modal } from "spacepress/ui";
import { rename } from "../../actions";

// The same records twice, the second time the newest three with their forms in a Disclosure and a Modal, and
// a reply to the newest. Then the records by the group their name puts them in.
export default async function Asked() {
  const all = await db.signatures.list({ orderBy: { id: "asc" } });
  const last = all.at(-1);
  return (
    <main>
      <Live id="asked">
        <p className="names">{all.map((s) => s.name).join()}</p>
        <ul>{all.map((s) => <li key={s.id}>{s.name}<CopyButton text={s.name} /><Disclosure summary="More">about {s.name}</Disclosure><Modal trigger="See">{s.name}</Modal></li>)}</ul>
        <ul>
          {all.slice(-3).map((s) => (
            <li key={s.id} className="edit">
              <b>{s.name}</b>
              <Disclosure summary="Edit">
                <form action={rename}><input type="hidden" name="id" value={s.id} /><input name="name" /><button type="submit">Save {s.name}</button></form>
              </Disclosure>
              <Modal trigger="Delete" title="Sure?"><p className="ask">Delete {s.name}?</p></Modal>
            </li>
          ))}
        </ul>
        <Disclosure summary="Reply" className="reply">
          <form action={rename}><input type="hidden" name="id" value={last?.id ?? 0} /><input name="name" /><button type="submit">Reply to {last?.name}</button></form>
        </Disclosure>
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
