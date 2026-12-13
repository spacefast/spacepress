import { Link, notFound, type PageProps } from "spacepress/app";

export async function metadata({ db, params }: PageProps<"/marketplace/[slug]">) {
  const row = await db.products.get({ slug: String(params.slug) });
  return { title: row ? row.name : "Not found" };
}

export default async function ItemPage({ db, params }: PageProps<"/marketplace/[slug]">) {
  const row = await db.products.get({ slug: String(params.slug) });
  if (!row) notFound();
  return (
    <article className="atlas-card">
      <p className="atlas-meta"><Link href="/marketplace">← Back to marketplace</Link></p>
      <h1>{row.name}</h1>
      {row.tagline ? <p className="atlas-meta">{row.tagline}</p> : null}
      {row.body ? <div className="atlas-body">{row.body}</div> : null}
    </article>
  );
}
