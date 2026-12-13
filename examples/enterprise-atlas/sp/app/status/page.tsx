import type { PageProps } from "spacepress/app";
import { MetricCard } from "../../components/Cards";

export const metadata = { title: "System Status" };

export default async function StatusPage({ db }: PageProps) {
  const s = await db.site.get();
  const kpis = await db.metrics.list({ orderBy: { sortOrder: "asc" }, limit: 20 });
  const notices = await db.announcements.list({ where: { active: true }, orderBy: { sortOrder: "asc" }, limit: 10 });
  return (
    <section>
      <h1>Platform Status</h1>
      <div className="atlas-card"><strong>{s.statusBanner}</strong></div>
      <div className="atlas-grid">
        {kpis.map((m) => <MetricCard label={m.label} valueText={m.valueText} delta={m.delta} />)}
      </div>
      {notices.map((n) => (
        <div className="atlas-card"><span className="atlas-badge">{n.severity}</span> {n.title}</div>
      ))}
    </section>
  );
}
