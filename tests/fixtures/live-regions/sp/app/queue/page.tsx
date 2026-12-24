import { db } from "spacepress/server";
import { Link, Live } from "spacepress/app";
import { Disclosure } from "spacepress/ui";
import { remove, rename } from "../../actions";

export default async function Queue() {
  const all = await db.signatures.list({ orderBy: { name: "asc" } });
  return (
    <main>
      <Live id="queue">
        <input className="loose" defaultValue="start" />
        <ul>
          {all.map((s) => (
            <li key={s.id} className="row">
              <Link href={`/queue/${s.id}`}>{s.name}</Link>
              <form action={rename}>
                <input type="hidden" name="id" value={s.id} />
                <input type="hidden" name="was" value={s.name} />
                <input name="name" defaultValue={s.name} />
                <input name="note" />
                <button type="submit">Rename {s.name}</button>
              </form>
              <Disclosure className="more" summary={`About ${s.name}`}>{s.name} details</Disclosure>
              <form action={remove}>
                <input type="hidden" name="id" value={s.id} />
                <button type="submit">Remove {s.name}</button>
              </form>
            </li>
          ))}
        </ul>
      </Live>
    </main>
  );
}
