import { db } from "spacepress/server";
import { Live } from "spacepress/app";
import { Disclosure } from "spacepress/ui";
import { Basket } from "../../components/Basket";

// Rows with a component the server numbers, beside a list a component draws and what a script puts in the page.
export default async function Unfold() {
  const all = await db.signatures.list({ orderBy: { id: "asc" } });
  return (
    <main>
      <Basket />
      <div className="map"></div>
      <Live id="unfold">
        <p className="names">{all.map((s) => s.name).join()}</p>
        <ul>{all.map((s) => <li key={s.id}>{s.name}<Disclosure summary="More">in</Disclosure></li>)}</ul>
      </Live>
    </main>
  );
}
