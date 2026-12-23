import { get_current_user_id } from "spacepress/server/wp";
import { load, note } from "../../../components/load.js";

export const kept = {
  built: 1,
  until: () => 0,
  load: async ({ params }: { params: { n: string } }) => String(await load(`/mine/${params.n}`)),
};

/** What the page itself does beside its answer: it is the visitor's, from start to end. */
async function mine(): Promise<string> {
  const ids: number[] = [];
  for (let i = 0; i < 20; i++) {
    ids.push(get_current_user_id());
    await Promise.resolve();
  }
  return ids.every((id) => id > 0) ? "a member" : "nobody";
}

export default async function Page({ kept }: { kept: string | null }) {
  note("the page");
  const who = await mine();
  return <p>{who}: {kept}</p>;
}
