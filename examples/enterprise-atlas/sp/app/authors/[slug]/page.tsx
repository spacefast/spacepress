import { notFound, type PageProps } from "spacepress/app";
import { DetailCard } from "../../../components/Cards";

export async function metadata({ db, params }: PageProps<"/authors/[slug]">) {
  const row = await db.authors.get({ slug: String(params.slug) });
  return { title: row ? row.name : "Not found" };
}

export default async function ItemPage({ db, params }: PageProps<"/authors/[slug]">) {
  const row = await db.authors.get({ slug: String(params.slug) });
  if (!row) notFound();
  return <DetailCard back="/authors" backLabel="authors" title={row.name} meta={row.role} body={row.bio} />;
}
