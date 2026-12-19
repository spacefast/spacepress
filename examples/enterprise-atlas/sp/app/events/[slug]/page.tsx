import { notFound, type PageProps } from "spacepress/app";
import { DetailCard } from "../../../components/Cards";

export async function metadata({ db, params }: PageProps<"/events/[slug]">) {
  const row = await db.events.get({ slug: String(params.slug) });
  return { title: row ? row.title : "Not found" };
}

export default async function ItemPage({ db, params }: PageProps<"/events/[slug]">) {
  const row = await db.events.get({ slug: String(params.slug) });
  if (!row) notFound();
  return <DetailCard back="/events" backLabel="events" title={row.title} meta={row.location} body={row.body} />;
}
