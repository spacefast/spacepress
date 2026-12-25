import { db } from "spacepress/server";
import { Live } from "spacepress/app";
import { Disclosure } from "spacepress/ui";
import { Basket } from "../../components/Basket";

// The newest three, each with a Disclosure, beside a list a component draws.
export default async function Newest() {
  const all = await db.signatures.list({ orderBy: { id: "asc" } });
  return (
    <main>
      <Basket />
      <Live id="top">
        <p className="names">{all.map((s) => s.name).join()}</p>
        {all.slice(-3).map((s) => <div key={s.id} className="top"><Disclosure summary="More">about {s.name}</Disclosure></div>)}
      </Live>
    </main>
  );
}
