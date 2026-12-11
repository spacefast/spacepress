import { db } from "spacepress/server";
import { notFound, type PageProps } from "spacepress/app";

export default async function Change({ params }: PageProps<"/whats-new/[slug]">) {
  const change = await db.changes.get({ slug: params.slug });
  if (!change) notFound();
  return <h1>{change.title}</h1>;
}
