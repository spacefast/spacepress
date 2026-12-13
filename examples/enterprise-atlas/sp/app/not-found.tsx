import { Link } from "spacepress/app";

export const metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <section className="atlas-card">
      <h1>404 — Page not found</h1>
      <p>The requested Enterprise Atlas resource does not exist.</p>
      <p><Link href="/">Return to overview</Link></p>
    </section>
  );
}
