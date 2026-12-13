import { Link, type LayoutProps } from "spacepress/app";
import "./global.css";

export const template = "blank";

export const metadata = {
  title: { default: "Enterprise Atlas", template: "%s · Enterprise Atlas" },
  description: "High-throughput declarative cloud platform on SpacePress.",
};

export default function RootLayout({ children }: LayoutProps) {
  return (
    <div className="atlas-shell">
      <header className="atlas-header">
        <strong><Link href="/">Enterprise Atlas</Link></strong>
        <nav className="atlas-nav">
          <Link href="/articles">Articles</Link>
          <Link href="/docs">Docs</Link>
          <Link href="/marketplace">Marketplace</Link>
          <Link href="/customers">Customers</Link>
          <Link href="/guides">Guides</Link>
          <Link href="/events">Events</Link>
          <Link href="/changelog">Changelog</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/architecture">Architecture</Link>
          <Link href="/status">Status</Link>
          <a href="/portal">Portal</a>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="atlas-footer">
        <p>Enterprise Atlas · Compiled with SpacePress · Native Atomic Nginx + Batcache + WP Cloud CDN.</p>
      </footer>
    </div>
  );
}
