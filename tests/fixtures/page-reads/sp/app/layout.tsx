import { db } from "spacepress/server";
import type { LayoutProps } from "spacepress/app";

export default async function Root({ children }: LayoutProps) {
  const count = (await db.notes.list()).length;
  return (
    <div>
      <p className="layout-count">layout {count}</p>
      {children}
    </div>
  );
}
