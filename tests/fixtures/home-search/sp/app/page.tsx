import { f } from "spacepress";
import { Link } from "spacepress/app";

export const access = "authenticated";
export const search = { tag: f.text().optional(), page: f.text().optional() };

export default function Home({ search }: { search: { tag: string | null; page: string | null } }) {
  return (
    <p>
      home tag={search.tag ?? "none"} page={search.page ?? "none"} <Link href="/?tag=a">Tag</Link>
    </p>
  );
}
