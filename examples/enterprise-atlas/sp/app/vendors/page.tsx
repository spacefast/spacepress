import { Link, type PageProps } from "spacepress/app";

export const metadata = { title: "Vendors" };

export default async function VendorsPage({ db }: PageProps) {
  const list = await db.vendors.list({ orderBy: { name: "asc" }, limit: 40 });
  return (
    <section>
      <h1>Marketplace Vendors</h1>
      <div className="atlas-grid">
        {list.map((v) => (
          <article className="atlas-card">
            <span className="atlas-badge">{v.tier}</span>
            <h3><Link href={`/vendors/${v.slug}`}>{v.name}</Link></h3>
            {v.bio ? <p className="atlas-meta">{v.bio}</p> : null}
          </article>
        ))}
      </div>
    </section>
  );
}
