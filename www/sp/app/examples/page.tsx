import { Link, type PageProps } from "spacepress/app";
import { refreshStars } from "../../server";

export const metadata = {
  title: "Examples",
  description: "Run a task board, store, documentation site or blog in WordPress Playground and browse the source.",
};

const ONE_DAY_MS = 86_400_000;
const FEATURED_EXAMPLES = ["website", "todo", "drive-store", "docs-site", "full-site"];

export default async function ExamplesPage({ db }: PageProps) {
  const rows = await db.examples.list({
    where: { name: { in: FEATURED_EXAMPLES } },
    orderBy: { position: "asc", id: "asc" },
    limit: 100,
  });

  const cutoff = new Date(Date.now() - ONE_DAY_MS).toISOString();
  const stale = rows.some((row) => !row.starsAt || row.starsAt < cutoff);
  if (rows.length > 0 && stale) {
    await refreshStars.enqueue({}, { key: "refresh-stars" });
  }

  return (
    <>
      <section className="sp-page-banner">
        <div className="sp-container">
          <h1>SpacePress Examples</h1>
          <p>
            Edit a project in your browser, inspect the generated PHP and run it in WordPress Playground.
          </p>
        </div>
      </section>

      <div className="sp-container" style={{ paddingTop: "36px", paddingBottom: "80px" }}>
        {rows.length === 0 ? (
          <div className="sp-callout is-info">
            <Link href="/play">Open the task list in Playground →</Link>
          </div>
        ) : (
          <section aria-label="Playground examples" className="sp-card-grid" style={{ marginTop: 0 }}>
            {rows.map((item) => {
              const ghHref = `https://github.com/${item.repo}/tree/main/${item.path}`;
              return (
                <article key={item.id} className="sp-card">
                  <h2>{item.title}</h2>
                  <p style={{ flex: 1 }}>{item.summary}</p>
                  <div style={{ display: "flex", gap: "10px", marginTop: "6px", flexWrap: "wrap" }}>
                    <Link href={`/play?example=${item.name}`} className="sp-btn sp-btn-primary sp-btn-sm">
                      Open in Playground →
                    </Link>
                    <a
                      href={ghHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sp-btn sp-btn-secondary sp-btn-sm"
                    >
                      Source ↗
                    </a>
                  </div>
                </article>
              );
            })}
          </section>
        )}

        <section className="sp-source-examples">
          <h2>More projects on GitHub</h2>
          <ul>
            <li><a href="https://github.com/spacefast/spacepress/tree/main/examples/tauri-notes-with-signin">Space Notes</a> uses a SpacePress backend and a Tauri desktop window with sign-in on macOS.</li>
            <li><a href="https://github.com/spacefast/spacepress/tree/main/examples/astro-garden">Astro Garden</a> loads WordPress content into an Astro frontend.</li>
            <li><a href="https://github.com/spacefast/spacepress/tree/main/examples/kitchen-sink">The Kitchen Sink</a> combines a recipe collection, a shop and a custom plugin in one app.</li>
          </ul>
        </section>
      </div>
    </>
  );
}
