import { db } from "spacepress/server";
import { Link, Live } from "spacepress/app";
import { CopyButton, Modal } from "spacepress/ui";
import { remove, rename, report } from "../../actions";

// Dialogs a visitor has open while the page changes around them: rows whose Edit goes once they are done, rows
// that swap one question for another, a reply to the newest beside a component and a link only some rows have.
export default async function Held() {
  const all = await db.signatures.list({ orderBy: { id: "asc" } });
  const last = all.at(-1);
  return (
    <main>
      <Live id="admin">
        <p className="names">{all.map((s) => s.name).join()}</p>
        {all.map((s) => (
          <div key={s.id} className="admin">
            {s.name.startsWith("x") ? null : <Modal trigger="Edit" title={`Edit ${s.name}`}><form action={rename}><input type="hidden" name="id" value={s.id} /><input name="name" /><button type="submit">Save</button></form></Modal>}
            <Modal trigger="Delete" title={`Delete ${s.name}?`}><form action={remove}><input type="hidden" name="id" value={s.id} /><button type="submit">Delete</button></form></Modal>
          </div>
        ))}
      </Live>
      <Live id="swap">
        {all.map((s) => (
          <div key={s.id} className="swap">
            {s.name.startsWith("x")
              ? <Modal trigger="Reopen" title={`Reopen ${s.name}?`}><form action={report}><input type="hidden" name="id" value={s.id} /><button type="submit">Yes</button></form></Modal>
              : <Modal trigger="Close" title={`Close ${s.name}?`}><form action={remove}><input type="hidden" name="id" value={s.id} /><button type="submit">Yes</button></form></Modal>}
          </div>
        ))}
      </Live>
      <Live id="beside">
        {all.map((s) => <p key={s.id} className="beside">{s.name}{s.id === last?.id ? <CopyButton text={s.name} /> : null}</p>)}
        <Modal trigger="Reply" title={`Reply to ${last?.name}`} className="copied"><form action={rename}><input type="hidden" name="id" value={last?.id ?? 0} /><input name="name" /><button type="submit">Send</button></form></Modal>
      </Live>
      <Live id="linked">
        {all.map((s) => <p key={s.id} className="linked"><Link href={`/queue/${s.id}`}>{s.name}</Link></p>)}
        <Modal trigger="Reply" title={`Reply to ${last?.name}`} className="with-link"><form action={rename}><input type="hidden" name="id" value={last?.id ?? 0} /><input name="name" /><button type="submit">Send</button></form></Modal>
      </Live>
    </main>
  );
}
