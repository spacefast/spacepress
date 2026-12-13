import type { PageProps } from "spacepress/app";
import { CaseStudyCard } from "../../components/Cards";

export const metadata = { title: "Customer Stories" };

export default async function CustomersPage({ db }: PageProps) {
  const list = await db.caseStudies.list({ orderBy: { id: "desc" }, limit: 30 });
  return (
    <section>
      <h1>Customer Case Studies</h1>
      <div className="atlas-grid">
        {list.map((st) => <CaseStudyCard study={st} />)}
      </div>
    </section>
  );
}
