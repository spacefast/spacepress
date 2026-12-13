import type { PageProps } from "spacepress/app";

export const metadata = { title: "Portal Overview" };

export default async function PortalOverview({ db }: PageProps) {
  const myTickets = await db.tickets.list({ orderBy: { id: "desc" }, limit: 10 });
  const kpis = await db.metrics.list({ orderBy: { sortOrder: "asc" }, limit: 4 });
  return (
    <div className="atlas-grid">
      <div className="atlas-card"><h3>Your Open Tickets</h3><p>{myTickets.length} visible</p></div>
      <div className="atlas-card"><h3>Live Telemetry Feeds</h3><p>{kpis.length} active</p></div>
    </div>
  );
}
