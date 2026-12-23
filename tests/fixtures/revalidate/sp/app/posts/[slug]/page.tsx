import { notFound } from "spacepress/app";
import { load } from "../../../components/load.js";

export const kept = {
  built: 1,
  until: () => 0,
  load: async ({ params }: { params: { slug: string } }) => String(await load(`/posts/${params.slug}`)),
};

export default function Post({ kept }: { kept: string | null }) {
  const data = JSON.parse(kept ?? "{}") as { kind: string; text: string };
  if (data.kind === "notFound") notFound();
  return <p>{data.text}</p>;
}
