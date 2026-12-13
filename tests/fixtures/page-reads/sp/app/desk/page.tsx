import { db } from "spacepress/server";

export default async function Desk() {
  return <h1>{(await db.desk.get()).notice}</h1>;
}
