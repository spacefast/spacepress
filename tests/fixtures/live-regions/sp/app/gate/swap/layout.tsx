import type { LayoutProps } from "spacepress/app";

// WordPress's own posts get this layout too.
export const pageLayout = true;

export default function Gate({ children, user }: LayoutProps) {
  return <section>{user ? children : <p>Please sign in</p>}</section>;
}
