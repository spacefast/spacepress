import { notFound, type PageProps } from "spacepress/app";
import { DetailCard } from "../../../components/Cards";

export async function metadata({ db, params }: PageProps<"/customers/[slug]">) {
  const row = await db.caseStudies.get({ slug: String(params.slug) });
  return { title: row ? row.company : "Not found" };
}

export default async function ItemPage({ db, params }: PageProps<"/customers/[slug]">) {
  const row = await db.caseStudies.get({ slug: String(params.slug) });
  if (!row) notFound();
  return <DetailCard back="/customers" backLabel="customers" title={row.company} meta={row.headlineMetric} body={row.body} />;
}
