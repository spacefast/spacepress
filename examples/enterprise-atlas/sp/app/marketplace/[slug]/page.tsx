import { notFound, type PageProps } from "spacepress/app";
import { DetailCard } from "../../../components/Cards";

export async function metadata({ db, params }: PageProps<"/marketplace/[slug]">) {
  const row = await db.products.get({ slug: String(params.slug) });
  return { title: row ? row.name : "Not found" };
}

export default async function ItemPage({ db, params }: PageProps<"/marketplace/[slug]">) {
  const row = await db.products.get({ slug: String(params.slug) });
  if (!row) notFound();
  return <DetailCard back="/marketplace" backLabel="marketplace" title={row.name} meta={row.tagline} body={row.body} />;
}
