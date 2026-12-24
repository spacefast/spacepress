import { Content, notFound } from "spacepress/app";
import { db } from "spacepress/server";
import { load } from "../../components/load.js";

export const kept = {
  built: 1,
  until: () => 1000,
  load: async () => String(await load("/listed")),
};

// A kept answer beside a WordPress block that lists posts under their read rule.
export default async function Listed({ kept }: { kept: string | null }) {
  const page = await db.pages.get({ slug: "entries" });
  if (!page) notFound();
  const text = kept ? (JSON.parse(kept) as { text: string }).text : "from the build";
  return <div><p>{text}</p><Content value={page.content} /></div>;
}
