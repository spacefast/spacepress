import { db } from "spacepress/server";
import { Link, Live } from "spacepress/app";
import { post, rename, report, shorten, tick } from "../../actions";
import { Rating } from "../../components/Rating";

// Rows whose key is their place, rows without one that show their id, and forms about the newest record
// (two in a region of their own) that name it in a hidden field, on the button and in a select. One has a component with its own hidden
// field, one a list of records to tick, and one a field outside it.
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
          <select name="note">
            <option>short</option>
            <option>long</option>
          </select>
          <textarea name="name" />
          <button type="submit">Reply</button>
        </form>
        <form action={rename} className="button">
          <textarea name="name" />
          <button type="submit" name="id" value={all.at(-1)?.id ?? 0}>Reply</button>
        </form>
        <form action={rename} className="picked">
          <select name="id">
            {all.map((s) => <option value={s.id}>{s.name}</option>)}
          </select>
          <textarea name="name" />
          <button type="submit">Reply</button>
        </form>
        <form action={shorten} className="refused">
          <input type="hidden" name="id" value={all.at(-1)?.id ?? 0} />
          <textarea name="name" />
          <button type="submit">Reply</button>
        </form>
        <form action={tick} className="ticks">
          {all.map((s) => (
            <label key={s.id}>
              <input type="checkbox" name="ids" value={s.id} />
              {s.name}
            </label>
          ))}
          <button type="submit">Tick</button>
        </form>
        <form action={rename} id="tied" className="tied">
          <input type="hidden" name="id" value={all.at(-1)?.id ?? 0} />
          <button type="submit">Reply</button>
        </form>
        <textarea name="name" form="tied" className="outside" />
        <form action={rename} className="rated">
          <input type="hidden" name="id" value={all[0]?.id ?? 0} />
          <Rating />
          <button type="submit">Rate</button>
        </form>
      </Live>
      <Live id="chat">
        <p className="last">{all.at(-1)?.name}</p>
        <form action={post} className="chat">
          <input name="name" />
          <button type="submit">Send</button>
        </form>
        <form action={report} className="report">
          <input type="hidden" name="id" value={all.at(-1)?.id ?? 0} />
          <textarea name="name" />
          <button type="submit">Report {all.at(-1)?.name}</button>
        </form>
        <ul className="names">
          {all.slice(0, 3).map((s) => (
            <li>
              <form action={rename}>
                <input type="hidden" name="id" value={s.id} />
                <input name="name" defaultValue={s.name} />
                <button type="submit">Save</button>
              </form>
            </li>
          ))}
        </ul>
        <form action={rename} className="flip">
          <input type="hidden" name="id" value={all[0]?.id ?? 0} />
          <input type="hidden" name="name" value={all[0]?.name === "on" ? "off" : "on"} />
          <button type="submit">Turn {all[0]?.name === "on" ? "off" : "on"}</button>
        </form>
        <ul className="split">
          {all.slice(0, 3).map((s) => (
            <li>
              <form id={`split-${s.id}`} action={rename}>
                <input type="hidden" name="id" value={s.id} />
              </form>
              <input name="name" form={`split-${s.id}`} />
              <button type="submit" form={`split-${s.id}`}>Save</button>
            </li>
          ))}
        </ul>
        <ul className="marked">
          {all.slice(0, 3).map((s) => (
            <li id={`row-${s.id}`}>
              <form action={rename}>
                <input type="hidden" name="id" value={s.id} />
                <input name="name" />
                <button type="submit">Save {s.name}</button>
              </form>
            </li>
          ))}
        </ul>
      </Live>
      <Live id="odd">
        <form action={rename} className="odd">
          <input type="hidden" name="id" value={all.at(-1)?.id ?? 0} />
          <input name="elements" />
          <button type="submit">Save</button>
        </form>
      </Live>
      <Live id="apart">
        <form action={rename} className="apart">
          <input type="hidden" name="id" value={all.at(-1)?.id ?? 0} />
          <textarea name="name" />
          <button type="reset">Clear</button>
          <button type="submit">Reply</button>
        </form>
      </Live>
      <a href="#there" className="hash">There</a>
      <Link href="/panels" className="away">Away</Link>
      <Link href="/panels/1" className="further">Further</Link>
    </main>
  );
}
