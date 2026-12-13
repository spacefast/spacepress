import { Link, notFound, type PageProps } from "spacepress/app";

export const prerender = true;

export async function metadata({ db, params }: PageProps<"/guides/[slug]">) {
  const row = await db.guides.get({ slug: String(params.slug) });
  return { title: row ? row.title : "Not found" };
}

export default async function ItemPage({ db, params }: PageProps<"/guides/[slug]">) {
  const row = await db.guides.get({ slug: String(params.slug) });
  if (!row) notFound();
  return (
    <article className="atlas-card">
      <p className="atlas-meta"><Link href="/guides">← Back to guides</Link></p>
      <h1>{row.title}</h1>
      {row.difficulty ? <p className="atlas-meta">{row.difficulty}</p> : null}
      {row.body ? <div className="atlas-body">{row.body}</div> : null}
    </article>
  );
}
