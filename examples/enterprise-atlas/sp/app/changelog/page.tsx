import type { PageProps } from "spacepress/app";
import { ChangelogCard } from "../../components/Cards";

export const prerender = true;
export const metadata = { title: "Changelog" };

export default async function ChangelogPage({ db }: PageProps) {
  const list = await db.changelogs.list({ orderBy: { id: "desc" }, limit: 30 });
  return (
    <section>
      <h1>Release Changelog</h1>
      <div className="atlas-grid">
        {list.map((entry) => <ChangelogCard entry={entry} />)}
      </div>
    </section>
  );
}
