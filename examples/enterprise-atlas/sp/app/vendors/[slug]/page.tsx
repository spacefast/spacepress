import { notFound, type PageProps } from "spacepress/app";
import { DetailCard } from "../../../components/Cards";

export async function metadata({ db, params }: PageProps<"/vendors/[slug]">) {
  const row = await db.vendors.get({ slug: String(params.slug) });
  return { title: row ? row.name : "Not found" };
}

export default async function ItemPage({ db, params }: PageProps<"/vendors/[slug]">) {
  const row = await db.vendors.get({ slug: String(params.slug) });
  if (!row) notFound();
  return <DetailCard back="/vendors" backLabel="vendors" title={row.name} meta={row.tier} body={row.bio} />;
}
