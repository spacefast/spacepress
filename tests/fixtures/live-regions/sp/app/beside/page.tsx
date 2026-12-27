import { db } from "spacepress/server";
import { Live } from "spacepress/app";
import { Basket } from "../../components/Basket";

// Beside the region: a list a component draws, and what a script or the visitor puts in the page.
export default async function Beside() {
  const all = await db.signatures.list({ orderBy: { id: "asc" } });
  return (
    <main>
      <Basket />
      <div className="map"></div>
      <Live id="beside">
        <p className="names">{all.map((s) => s.name).join()}</p>
        <ul>{all.map((s) => <li key={s.id}>{s.name}</li>)}</ul>
      </Live>
    </main>
  );
}
