export const kept = {
  until: () => 0,
  load: async () => JSON.stringify({ text: "slow", revalidate: 60 }),
};

export default function Slow({ kept }: { kept: string | null }) {
  // Time passes after the answer was read.
  const start = Date.now();
  while (Date.now() - start < 2100) {}
  return <p>{kept}</p>;
}
