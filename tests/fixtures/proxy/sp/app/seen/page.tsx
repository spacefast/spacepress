import { f } from "spacepress";
import { cookies, headers } from "spacepress/server";

export const search = { from: f.text().optional() };
export const metadata = () => ({ title: "Seen", themeColor: headers().get("x-theme") === "light" ? "#fff" : "#000" });

export default function Page({ search }: { search: { from: string | null } }) {
  const jar = cookies();
  return <p>{`theme=${headers().get("x-theme")} a=${jar.get("a")?.value} c=${jar.get("c")?.value} d=${jar.has("d")} n=${jar.getAll().length} from=${search.from}`}</p>;
}
