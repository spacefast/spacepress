import { Link } from "spacepress/app";
import type { PageProps } from "./$types";

export default async function HomePage({ db }: PageProps) {
  const items = await db.articles.list({ orderBy: { updatedAt: "desc" } });
  return (
    <section>
      <h1>Articles</h1>
      <ul>
        {items.map((article) => (
          <li key={article.id}>
            {article.slug ? <Link href={`/articles/${article.slug}`}>{article.title}</Link> : article.title}
          </li>
        ))}
      </ul>
    </section>
  );
}
