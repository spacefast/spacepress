import { Link, notFound, type PageProps } from "spacepress/app";

export async function metadata({ db, params }: PageProps<"/vendors/[slug]">) {
  const row = await db.vendors.get({ slug: String(params.slug) });
  return { title: row ? row.name : "Not found" };
}

export default async function ItemPage({ db, params }: PageProps<"/vendors/[slug]">) {
  const row = await db.vendors.get({ slug: String(params.slug) });
  if (!row) notFound();
  return (
    <article className="atlas-card">
      <p className="atlas-meta"><Link href="/vendors">← Back to vendors</Link></p>
      <h1>{row.name}</h1>
      {row.tier ? <p className="atlas-meta">{row.tier}</p> : null}
      {row.bio ? <div className="atlas-body">{row.bio}</div> : null}
    </article>
  );
}
