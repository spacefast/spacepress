import { Link, type PageProps } from "spacepress/app";
import { f } from "spacepress";
import { ArticleCard } from "../../components/Cards";

export const metadata = { title: "Engineering Articles" };
export const search = { topic: f.text().optional() };

export default async function ArticlesPage({ db, search: q }: PageProps) {
  const allTopics = await db.topics.list({ orderBy: { sortOrder: "asc" }, limit: 20 });
  const rows = await db.articles.list({ orderBy: { id: "desc" }, limit: 30 });
  return (
    <section>
      <h1>Engineering Articles {q.topic ? `· ${q.topic}` : ""}</h1>
      <div className="atlas-nav">
        {allTopics.map((t) => <Link href={`/topics/${t.slug}`}>{t.name}</Link>)}
      </div>
      <div className="atlas-grid">
        {rows.map((a) => <ArticleCard article={a} />)}
      </div>
    </section>
  );
}
