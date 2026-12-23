import { notFound, redirect } from "spacepress/app";
import { revalidated } from "spacepress/server";
import { load } from "../components/load.js";

export default async function Home() {
  const kept = await revalidated({ path: "/", build: 1000, seconds: 60 }, async () => String(await load("/home")));
  if (!kept) return <p>from the build</p>;
  const data = JSON.parse(kept) as { kind: string; text: string };
  if (data.kind === "notFound") notFound();
  if (data.kind === "redirect") redirect(data.text, 307);
  return <p>{data.text}</p>;
}
