import type { PageProps } from "spacepress/app";
import { GuideCard } from "../../components/Cards";

export const prerender = true;
export const metadata = { title: "Architecture Guides" };

export default async function GuidesPage({ db }: PageProps) {
  const list = await db.guides.list({ orderBy: { id: "desc" }, limit: 30 });
  return (
    <section>
      <h1>Architecture Guides</h1>
      <div className="atlas-grid">
        {list.map((g) => <GuideCard guide={g} />)}
      </div>
    </section>
  );
}
