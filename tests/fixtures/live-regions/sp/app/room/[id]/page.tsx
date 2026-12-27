import { db } from "spacepress/server";
import { Link, Live } from "spacepress/app";
import { rename } from "../../../actions";

// One region on pages that each show something else in it.
export default async function Room({ params }: { params: { id: string } }) {
  const all = await db.signatures.list({ orderBy: { id: "asc" } });
  return (
    <main>
      <Live id="room">
        <h1>Room {params.id}</h1>
        <p className="names">{all.map((s) => s.name).join()}</p>
        <form action={rename} className="say"><input type="hidden" name="id" value={Number(params.id)} /><input name="name" /><button type="submit">Say</button></form>
      </Live>
      <Link href="/room/2" className="second">Second</Link>
    </main>
  );
}
