import type { ReactNode } from "spacepress/app";
import { Store } from "../../components/Store";

export default function Layout({ children }: { children: ReactNode }) {
  return <Store>{children}</Store>;
}
