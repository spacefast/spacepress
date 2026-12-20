import { Link, type LayoutProps } from "spacepress/app";
import { get_option } from "spacepress/server/wp";
import "./site.css";

// Use a blank WordPress block template so this layout owns the header and footer.
// WordPress reads the site title from meta.title in spacepress.config.ts.
export const metadata = () => {
  const title = String(get_option("blogname"));
  return { title: { default: title, template: `%s · ${title}` } };
};

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="site">
      <header className="masthead">
        <Link className="brand" href="/">{String(get_option("blogname"))}</Link>
        <nav aria-label="Site">
          <Link href="/notes">Notes</Link>
          <Link href="/account">Account</Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer>Built with <a href="https://spacepress.dev">SpacePress</a></footer>
    </div>
  );
}
