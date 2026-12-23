import { revalidated } from "spacepress/server";
import { load } from "../../components/load.js";

export default async function Page() {
  const kept = await revalidated({ path: "/members", build: 1000, seconds: 60 }, async () => String(await load("/members")));
  return <p>{kept ?? "from the build"}</p>;
}
