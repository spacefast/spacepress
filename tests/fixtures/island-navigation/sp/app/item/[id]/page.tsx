import { notFound } from "spacepress/app";

export default function Page({ params }: { params: { id: string } }) {
  if (params.id !== "1") notFound();
  return <h1>Item {params.id}</h1>;
}
