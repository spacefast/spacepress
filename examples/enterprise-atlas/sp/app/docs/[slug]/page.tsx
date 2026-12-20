import { notFound, type PageProps } from "spacepress/app";
import { DetailCard } from "../../../components/Cards";

export const prerender = true;

export async function metadata({ db, params }: PageProps<"/docs/[slug]">) {
  const row = await db.docs.get({ slug: String(params.slug) });
  return { title: row ? row.title : "Not found" };
}

export default async function ItemPage({ db, params }: PageProps<"/docs/[slug]">) {
  const row = await db.docs.get({ slug: String(params.slug) });
  if (!row) notFound();
  return <DetailCard back="/docs" backLabel="docs" title={row.title} meta={row.summary} body={row.body} />;
}
