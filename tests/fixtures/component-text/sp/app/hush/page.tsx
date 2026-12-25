import { notFound, type PageProps } from "spacepress/app";
import { HOURS } from "../../lib/hours";
export default function Page({ user }: PageProps<"hush">) {
  if (user?.role !== "admin") notFound();
  const title = HOURS.open;
  return <main><h1>{HOURS.open}</h1><p>{title}</p></main>;
}
