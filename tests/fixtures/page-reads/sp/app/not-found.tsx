import { db } from "spacepress/server";

export default async function NotFound() {
  return <h1>Missing page: {(await db.desk.get()).notice}</h1>;
}
