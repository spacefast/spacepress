import type { LayoutProps } from "spacepress/app";
import { SiteFooter } from "../components/site-footer";
export default function Layout({ children }: LayoutProps) { return <div>{children}<SiteFooter /></div>; }
