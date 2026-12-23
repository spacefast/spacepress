import { revalidated } from "spacepress/server";
import { get_current_user_id } from "spacepress/server/wp";

/** Two loaders at once. The second takes longer, so the first is done in the middle of it. */
async function user(name: string, turns: number): Promise<string | null> {
  return await revalidated({ path: `/both/${name}`, build: 1000, seconds: 0 }, async () => {
    for (let i = 0; i < turns; i++) await Promise.resolve();
    return JSON.stringify({ user: get_current_user_id(), revalidate: 60 });
  });
}

export default async function Both() {
  const [one, two] = await Promise.all([user("one", 1), user("two", 50)]);
  return <p>{one} {two} {String(get_current_user_id() > 0)}</p>;
}
