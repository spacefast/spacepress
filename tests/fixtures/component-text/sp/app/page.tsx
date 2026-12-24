import type { PageProps } from "spacepress/app";
import { ClosingBanner } from "../components/closing-banner";
import { Counter } from "../components/counter";
import { Fixed } from "../components/fixed";
import { Hero } from "../components/hero.view";
export const editable = true;
export default function Home({ user }: PageProps<"">) {
  return <main><Hero staff={user?.role === "admin"} /><Fixed /><Counter /><ClosingBanner /></main>;
}
