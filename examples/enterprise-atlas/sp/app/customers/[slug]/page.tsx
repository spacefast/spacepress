import { Link, notFound, type PageProps } from "spacepress/app";

export async function metadata({ db, params }: PageProps<"/customers/[slug]">) {
  const row = await db.caseStudies.get({ slug: String(params.slug) });
  return { title: row ? row.company : "Not found" };
}

export default async function ItemPage({ db, params }: PageProps<"/customers/[slug]">) {
  const row = await db.caseStudies.get({ slug: String(params.slug) });
  if (!row) notFound();
  return (
    <article className="atlas-card">
      <p className="atlas-meta"><Link href="/customers">← Back to customers</Link></p>
      <h1>{row.company}</h1>
      {row.headlineMetric ? <p className="atlas-meta">{row.headlineMetric}</p> : null}
      {row.body ? <div className="atlas-body">{row.body}</div> : null}
    </article>
  );
}
