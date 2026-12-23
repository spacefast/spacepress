import type { LayoutProps } from "spacepress/app";

export const access = "editor";

export default function Turn({ children }: LayoutProps) {
  return <section>{children}</section>;
}
