"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [{ href: "/", label: "Home" }, { href: "/about", label: "About" }];

export function Nav() {
  const path = usePathname();
  return <nav>
    {links.map((link) => <Link key={link.href} href={link.href} className={path === link.href ? "font-bold" : ""}>{link.label}</Link>)}
    {path.startsWith("/blog/") && <span>Reading</span>}
  </nav>;
}
