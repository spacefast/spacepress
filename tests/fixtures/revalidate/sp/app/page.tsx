import { notFound, redirect } from "spacepress/app";
import { load } from "../components/load.js";

export const kept = {
  built: 1,
  until: () => 1000,
  load: async () => String(await load("/home")),
};

export default function Home({ kept }: { kept: string | null }) {
  if (!kept) return <p>from the build</p>;
  const data = JSON.parse(kept) as { kind: string; text: string };
  if (data.kind === "notFound") notFound();
  if (data.kind === "redirect") redirect(data.text, 307);
  return <p>{data.text}</p>;
}
