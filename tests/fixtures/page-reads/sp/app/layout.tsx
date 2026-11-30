import type { LayoutProps } from "spacepress/app";
import { listNotes } from "../actions";

// Draws its own header and footer: the blank block template, so the theme's parts don't double them
// (docs/pages.md "Block templates").
export const template = "blank";

export default async function Root({ children }: LayoutProps) {
  const count = (await listNotes({ limit: 50 })).titles.length;
  return (
    <div>
      <p className="layout-count">layout {count}</p>
      {children}
    </div>
  );
}
