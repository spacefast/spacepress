export const editable = true;
const MARKS: Record<string, { mark: string }> = { Star: { mark: "*" } };
function Badge({ badgeLabel, note }: { badgeLabel: string; note: string }) {
  return <i title={note}>{MARKS[badgeLabel]!.mark}</i>;
}
function Card({ title, href }: { title: string; href: string }) {
  return <a href={href}><b>{title}</b></a>;
}
export function ClosingBanner() {
  return (
    <aside>
      <h2>Closing words</h2>
      <p>{", "}<b>Bold words</b>{"."}</p>
      <Card title="Card words" href="/story" />
      <Badge badgeLabel="Star" note="n" />
    </aside>
  );
}
