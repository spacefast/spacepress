import { Link, notFound, type PageProps } from "spacepress/app";

export const prerender = true;

export async function metadata({ db, params }: PageProps<"/changelog/[slug]">) {
  const row = await db.changelogs.get({ slug: String(params.slug) });
  return { title: row ? row.title : "Not found" };
}

export default async function ItemPage({ db, params }: PageProps<"/changelog/[slug]">) {
  const row = await db.changelogs.get({ slug: String(params.slug) });
  if (!row) notFound();
  return (
    <article className="atlas-card">
      <p className="atlas-meta"><Link href="/changelog">← Back to changelog</Link></p>
      <h1>{row.title}</h1>
      {row.summary ? <p className="atlas-meta">{row.summary}</p> : null}
      {row.body ? <div className="atlas-body">{row.body}</div> : null}
    </article>
  );
}
