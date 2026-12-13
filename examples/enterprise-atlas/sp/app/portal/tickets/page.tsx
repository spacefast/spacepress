import type { PageProps } from "spacepress/app";

export const metadata = { title: "Support Tickets" };

export default async function PortalTickets({ db }: PageProps) {
  const list = await db.tickets.list({ orderBy: { id: "desc" }, limit: 25 });
  return (
    <div className="atlas-grid">
      {list.map((t) => (
        <div className="atlas-card">
          <span className="atlas-badge">{t.status} · {t.priority}</span>
          <h3>{t.subject}</h3>
          {t.notes ? <p className="atlas-meta">{t.notes}</p> : null}
        </div>
      ))}
    </div>
  );
}
