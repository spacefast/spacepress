import { Link, type PageProps } from "spacepress/app";

export const metadata = { title: "Topics" };

export default async function TopicsPage({ db }: PageProps) {
  const list = await db.topics.list({ orderBy: { sortOrder: "asc" }, limit: 40 });
  return (
    <section>
      <h1>Topics</h1>
      <div className="atlas-grid">
        {list.map((t) => (
          <article className="atlas-card">
            <h3><Link href={`/topics/${t.slug}`}>{t.name}</Link></h3>
            {t.description ? <p className="atlas-meta">{t.description}</p> : null}
          </article>
        ))}
      </div>
    </section>
  );
}
