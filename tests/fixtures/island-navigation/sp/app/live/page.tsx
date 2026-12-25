import { Link, Live } from "spacepress/app";
import { db } from "spacepress/server";
import { Visits } from "../../components/Visits";

export default async function Page() {
  const count = await db.visits.count();
  return (
    <div>
      <h1>Live</h1>
      <Live id="visits"><Visits count={count} /></Live>
      <Link id="to-words" href="/words">Words</Link>
    </div>
  );
}
