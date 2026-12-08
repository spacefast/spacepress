import type { NavItem } from "spacepress/app";

export interface SearchEntry {
  title: string;
  href: string;
  section: string;
  description: string;
}

export function searchEntries(tree: NavItem[], descriptions: Record<string, string> = {}): SearchEntry[] {
  const out: SearchEntry[] = [];
  const walk = (items: NavItem[], section: string): void => {
    for (const item of items) {
      const own = section === "" ? item.title : section;
      out.push({ title: item.title, href: item.href, section: own, description: descriptions[item.href] ?? "" });
      walk(item.children, own);
    }
  };
  walk(tree, "");
  return out;
}
