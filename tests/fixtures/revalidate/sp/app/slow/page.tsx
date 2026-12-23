import { revalidated } from "spacepress/server";

export default async function Slow() {
  const kept = await revalidated({ path: "/slow", build: 1000, seconds: 0 }, async () => JSON.stringify({ revalidate: 60 }));
  // Time passes after the answer was read.
  const start = Date.now();
  while (Date.now() - start < 2100) {}
  return <p>{kept}</p>;
}
