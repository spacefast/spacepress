import { Link, type LayoutProps } from "spacepress/app";
import "./site.css";

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="site">
      <header className="top">
        <Link href="/" className="brand">Tern Island Field Days</Link>
        <nav><Link href="/programme">Programme</Link> <Link href="/guides">Guides</Link> <Link href="/getting-here">Getting here</Link></nav>
      </header>
      <main>{children}</main>
      <footer>Tern Island, 5 and 6 June 2027</footer>
    </div>
  );
}
