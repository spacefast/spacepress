import type { PageProps } from "spacepress/app";
import { ClosingBanner } from "../../components/closing-banner";
import { Story } from "../../components/story";
export const editable = true;
export default function Page({ user }: PageProps<"story">) { return <main><Story staff={user?.role === "admin"} /><ClosingBanner /></main>; }
