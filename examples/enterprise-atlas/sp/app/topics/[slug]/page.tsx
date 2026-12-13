import { Link, notFound, type PageProps } from "spacepress/app";

export async function metadata({ db, params }: PageProps<"/topics/[slug]">) {
  const row = await db.topics.get({ slug: String(params.slug) });
  return { title: row ? row.name : "Not found" };
}

export default async function ItemPage({ db, params }: PageProps<"/topics/[slug]">) {
  const row = await db.topics.get({ slug: String(params.slug) });
  if (!row) notFound();
  return (
    <article className="atlas-card">
      <p className="atlas-meta"><Link href="/topics">← Back to topics</Link></p>
      <h1>{row.name}</h1>
      {row.accent ? <p className="atlas-meta">{row.accent}</p> : null}
      {row.description ? <div className="atlas-body">{row.description}</div> : null}
    </article>
  );
}
