import { notFound, type PageProps } from "spacepress/app";
import { DetailCard } from "../../../components/Cards";

export const prerender = true;

export async function metadata({ db, params }: PageProps<"/guides/[slug]">) {
  const row = await db.guides.get({ slug: String(params.slug) });
  return { title: row ? row.title : "Not found" };
}

export default async function ItemPage({ db, params }: PageProps<"/guides/[slug]">) {
  const row = await db.guides.get({ slug: String(params.slug) });
  if (!row) notFound();
  return <DetailCard back="/guides" backLabel="guides" title={row.title} meta={row.difficulty} body={row.body} />;
}
