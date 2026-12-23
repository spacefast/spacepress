import { notFound, type LayoutProps } from "spacepress/app";
import { db } from "spacepress/server";
import { Counter } from "../../../components/Counter";

// Answers by what the site stores, so its answer changes without a new build.
export default async function Notice({ children }: LayoutProps) {
  const names = (await db.signatures.list({})).map((row) => row.name);
  if (names.includes("crash")) throw new Error("The notice layout failed");
  if (!names.includes("open")) notFound();
  return <section><Counter />{children}</section>;
}
