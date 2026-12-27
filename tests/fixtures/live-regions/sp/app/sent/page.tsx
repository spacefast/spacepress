import { db } from "spacepress/server";
import { Live } from "spacepress/app";
import { rename, shorten } from "../../actions";
import { Pick } from "../../components/Pick";

// What a submit draws over an update: a component about the newest record and an open dialog. The last
// regions each have a form with a field named like something of the form itself.
export default async function Sent() {
  const all = await db.signatures.list({ orderBy: { id: "asc" } });
  const last = all.at(-1);
  return (
    <main>
      <Live id="sent">
        <p className="names">{all.map((s) => s.name).join()}</p>
        <form action={rename} className="newest">
          <input type="hidden" name="id" value={last?.id ?? 0} />
          <input name="name" />
          <button type="submit">Save</button>
        </form>
        <dialog>
          <form action={shorten} className="asked">
            <input type="hidden" name="id" value={last?.id ?? 0} />
            <input name="name" />
            <button type="submit">Save</button>
          </form>
        </dialog>
      </Live>
      <Live id="pick"><Pick name={last?.name ?? ""} /></Live>
      <Live id="filled">
        <form action={rename} className="filled">
          <input type="hidden" name="id" value={last?.id ?? 0} />
          <textarea name="name" defaultValue={last?.name} />
          <button type="submit">Save</button>
        </form>
        <form action={rename} className="other">
          <input type="hidden" name="id" value={all[0]?.id ?? 0} />
          <input name="name" />
          <button type="submit">Save</button>
        </form>
      </Live>
      <Live id="field-a">
        <b className="last">{last?.name}</b>
        <form action={rename}><input type="hidden" name="id" value={last?.id ?? 0} /><input name="contains" /></form>
      </Live>
      <Live id="field-b">
        <b className="last">{last?.name}</b>
        <form action={rename}><input type="hidden" name="id" value={last?.id ?? 0} /><input name="querySelector" /></form>
      </Live>
      <Live id="field-c">
        <b className="last">{last?.name}</b>
        {all.map((s) => <form key={s.id} action={rename}><input type="hidden" name="id" value={s.id} /><input name="parentElement" /></form>)}
      </Live>
    </main>
  );
}
