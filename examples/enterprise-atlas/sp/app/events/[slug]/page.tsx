import { Link, notFound, type PageProps } from "spacepress/app";

export async function metadata({ db, params }: PageProps<"/events/[slug]">) {
  const row = await db.events.get({ slug: String(params.slug) });
  return { title: row ? row.title : "Not found" };
}

export default async function ItemPage({ db, params }: PageProps<"/events/[slug]">) {
  const row = await db.events.get({ slug: String(params.slug) });
  if (!row) notFound();
  return (
    <article className="atlas-card">
      <p className="atlas-meta"><Link href="/events">← Back to events</Link></p>
      <h1>{row.title}</h1>
      {row.location ? <p className="atlas-meta">{row.location}</p> : null}
      {row.body ? <div className="atlas-body">{row.body}</div> : null}
    </article>
  );
}
