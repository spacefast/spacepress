import type { PageProps } from "spacepress/app";
import { EventCard } from "../../components/Cards";

export const metadata = { title: "Events" };

export default async function EventsPage({ db }: PageProps) {
  const list = await db.events.list({ orderBy: { startsOn: "asc" }, limit: 30 });
  return (
    <section>
      <h1>Live Events & Workshops</h1>
      <div className="atlas-grid">
        {list.map((ev) => <EventCard event={ev} />)}
      </div>
    </section>
  );
}
