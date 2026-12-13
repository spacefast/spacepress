import { Link, notFound, type PageProps } from "spacepress/app";

export async function metadata({ db, params }: PageProps<"/authors/[slug]">) {
  const row = await db.authors.get({ slug: String(params.slug) });
  return { title: row ? row.name : "Not found" };
}

export default async function ItemPage({ db, params }: PageProps<"/authors/[slug]">) {
  const row = await db.authors.get({ slug: String(params.slug) });
  if (!row) notFound();
  return (
    <article className="atlas-card">
      <p className="atlas-meta"><Link href="/authors">← Back to authors</Link></p>
      <h1>{row.name}</h1>
      {row.role ? <p className="atlas-meta">{row.role}</p> : null}
      {row.bio ? <div className="atlas-body">{row.bio}</div> : null}
    </article>
  );
}
