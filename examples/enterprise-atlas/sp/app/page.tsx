import { Link, type PageProps } from "spacepress/app";
import { ArticleCard, CaseStudyCard, ChangelogCard, EventCard, MetricCard, ProductCard } from "../components/Cards";

export const prerender = true;

export async function metadata({ db }: PageProps) {
  const s = await db.site.get();
  return { title: s.brandName, description: s.tagline };
}

export default async function HomePage({ db }: PageProps) {
  const s = await db.site.get();
  const nav = await db.navigation.get();
  const kpis = await db.metrics.list({ orderBy: { sortOrder: "asc" }, limit: 6 });
  const latestArticles = await db.articles.list({ where: { featured: true }, orderBy: { id: "desc" }, limit: 6 });
  const topProducts = await db.products.list({ where: { featured: true }, orderBy: { downloads: "desc" }, limit: 6 });
  const stories = await db.caseStudies.list({ where: { featured: true }, orderBy: { id: "desc" }, limit: 4 });
  const upcoming = await db.events.list({ orderBy: { startsOn: "asc" }, limit: 4 });
  const releases = await db.changelogs.list({ orderBy: { id: "desc" }, limit: 4 });
  const banners = await db.announcements.list({ where: { active: true }, orderBy: { sortOrder: "asc" }, limit: 2 });
  const articleCount = await db.articles.count({});
  const productCount = await db.products.count({});

  return (
    <div>
      {nav.showAnnouncement ? (
        <div className="atlas-card"><strong>Announcement:</strong> {nav.announcementText}</div>
      ) : null}
      <section className="atlas-card">
        <h1>{s.brandName}</h1>
        <p className="atlas-meta">{s.tagline}</p>
        <p className="atlas-meta">{s.statusBanner} · {articleCount} articles · {productCount} marketplace apps</p>
        <p><Link href="/portal">{nav.ctaLabel}</Link></p>
      </section>
      {banners.length > 0 ? (
        <section>
          <h2>Live Operational Notices</h2>
          <div className="atlas-grid">
            {banners.map((b) => (
              <div className="atlas-card"><span className="atlas-badge">{b.severity}</span><p>{b.title}</p></div>
            ))}
          </div>
        </section>
      ) : null}
      <section>
        <h2>Platform Telemetry</h2>
        <div className="atlas-grid">
          {kpis.map((m) => <MetricCard label={m.label} valueText={m.valueText} delta={m.delta} />)}
        </div>
      </section>
      <section>
        <h2>Featured Engineering Articles</h2>
        <div className="atlas-grid">
          {latestArticles.map((a) => <ArticleCard article={a} />)}
        </div>
      </section>
      <section>
        <h2>Top Marketplace Apps</h2>
        <div className="atlas-grid">
          {topProducts.map((p) => <ProductCard product={p} />)}
        </div>
      </section>
      <section>
        <h2>Customer Outcomes</h2>
        <div className="atlas-grid">
          {stories.map((st) => <CaseStudyCard study={st} />)}
        </div>
      </section>
      <section>
        <h2>Upcoming Events</h2>
        <div className="atlas-grid">
          {upcoming.map((ev) => <EventCard event={ev} />)}
        </div>
      </section>
      <section>
        <h2>Latest Releases</h2>
        <div className="atlas-grid">
          {releases.map((rel) => <ChangelogCard entry={rel} />)}
        </div>
      </section>
    </div>
  );
}
