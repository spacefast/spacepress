import type { LayoutProps } from "spacepress/app";

// A metadata function's undefined fields are absent: the root layout's scripts, robots and
// Open Graph stay for the pages below (tests/app_router.rs "computed head").
export const metadata = () => ({ scripts: undefined, robots: undefined, openGraph: undefined, jsonLd: undefined });

export default function Head({ children }: LayoutProps) {
  return <section className="head">{children}</section>;
}
