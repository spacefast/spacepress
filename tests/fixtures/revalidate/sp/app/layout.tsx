import type { ReactNode } from "spacepress/app";

export default function Layout({ children }: { children: ReactNode }) {
  return <main>{children}</main>;
}
