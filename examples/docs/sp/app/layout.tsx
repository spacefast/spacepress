import { Link, type LayoutProps } from "spacepress/app";
import "./site.css";

export const metadata = { title: { default: "SpacePress docs", template: "%s · SpacePress docs" }, description: "A documentation site on SpacePress." };

export default function Root({ children }: LayoutProps) {
  return (
    <div className="site">
      <header className="masthead">
        <Link href="/">SpacePress docs</Link>
        <nav><Link href="/docs/introduction">Docs</Link> <Link href="/about">About</Link></nav>
      </header>
      {children}
    </div>
  );
}
