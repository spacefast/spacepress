export const metadata = { title: "Search" };

export default async function Search({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "nothing" } = await searchParams;
  return <p id="q">You searched for {q}</p>;
}
