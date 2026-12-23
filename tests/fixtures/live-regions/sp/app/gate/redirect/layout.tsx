import { redirect, type LayoutProps } from "spacepress/app";

// Checks who may read in code, not in an `access` rule.
export default function Gate({ children, user }: LayoutProps) {
  if (!user) redirect("/about");
  return <section>{children}</section>;
}
