import { revalidated } from "spacepress/server";
import { get_current_user_id } from "spacepress/server/wp";

export default async function Me({ params }: { params: { n: string } }) {
  const kept = await revalidated({ path: `/me/${params.n}`, build: 1000, seconds: 0 }, async () => JSON.stringify({ user: get_current_user_id(), revalidate: 60 }));
  return <p>{kept}</p>;
}
