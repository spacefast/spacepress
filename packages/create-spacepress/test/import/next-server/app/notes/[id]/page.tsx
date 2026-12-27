import { reader } from "../../reader";

export const dynamic = "force-dynamic";

export default async function Note({ params: note, searchParams: query }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ view?: string }>;
}) {
  const { id } = await note;
  const { view } = await query;
  const name = await reader();
  return <main><h1>{id}</h1><p>{view ?? "full"}</p><strong>{name}</strong></main>;
}
