import type { PageProps } from "spacepress/app";
import { DocCard } from "../../components/Cards";

export const prerender = true;
export const metadata = { title: "Documentation" };

export default async function DocsPage({ db }: PageProps) {
  const list = await db.docs.list({ orderBy: { sortOrder: "asc" }, limit: 50 });
  return (
    <section>
      <h1>Documentation</h1>
      <div className="atlas-grid">
        {list.map((d) => <DocCard doc={d} />)}
      </div>
    </section>
  );
}
