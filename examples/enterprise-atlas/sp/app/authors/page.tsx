import { Link, type PageProps } from "spacepress/app";

export const metadata = { title: "Authors" };

export default async function AuthorsPage({ db }: PageProps) {
  const list = await db.authors.list({ orderBy: { name: "asc" }, limit: 40 });
  return (
    <section>
      <h1>Engineering Authors</h1>
      <div className="atlas-grid">
        {list.map((a) => (
          <article className="atlas-card">
            <h3><Link href={`/authors/${a.slug}`}>{a.name}</Link></h3>
            <div className="atlas-meta">{a.role} · {a.team}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
