import { Image, Link, type LayoutProps } from "spacepress/app";
import { db } from "spacepress/server";
import { get_option } from "spacepress/server/wp";
import logo from "./whisk.svg";
import "./site.css";

export const metadata = () => {
  const title = String(get_option("blogname"));
  return { title: { default: title, template: `%s · ${title}` } };
};

export default async function Layout({ children }: LayoutProps) {
  const kitchen = await db.settings.get();
  return (
    <main className="kitchen">
      <nav aria-label="Kitchen">
        <Link href="/" prefetch><Image src={logo} alt="" width={24} height={24} priority /> {String(get_option("blogname"))}</Link>
        <Link href="/recipes">Recipes</Link>
        <Link href="/handbook">Handbook</Link>
        <Link href="/visits/saturday">Visiting</Link>
        <Link href="/shop">Supplies</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/staff">Staff</Link>
      </nav>
      {kitchen.announcement && <p>{kitchen.announcement}</p>}
      {children}
      {kitchen.links && kitchen.links.length > 0 && (
        <ul className="kitchen-links">{kitchen.links.map((link) => <li><a href={link.href}>{link.label}</a></li>)}</ul>
      )}
    </main>
  );
}
