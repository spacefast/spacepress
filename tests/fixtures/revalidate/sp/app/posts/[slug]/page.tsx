import { notFound } from "spacepress/app";
import { revalidated } from "spacepress/server";
import { load } from "../../../components/load.js";

export default async function Post({ params }: { params: { slug: string } }) {
  const path = `/posts/${params.slug}`;
  const kept = await revalidated({ path, build: 1000, seconds: 0 }, async () => String(await load(path)));
  const data = JSON.parse(kept ?? "{}") as { kind: string; text: string };
  if (data.kind === "notFound") notFound();
  return <p>{data.text}</p>;
}
