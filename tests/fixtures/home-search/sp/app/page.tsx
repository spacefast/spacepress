import { f } from "spacepress";
import { Link } from "spacepress/app";

export const access = "authenticated";
export const search = {
  tag: f.text().optional(),
  page: f.text().optional(),
  p: f.text().optional(),
  book: f.text().optional(),
  rest_route: f.text().optional(),
};

type Search = { tag: string | null; page: string | null; p: string | null; book: string | null };

export default function Home({ search }: { search: Search }) {
  return (
    <p>
      home tag={search.tag ?? "none"} page={search.page ?? "none"} p={search.p ?? "none"} book={search.book ?? "none"}{" "}
      <Link href="/?tag=a">Tag</Link>
    </p>
  );
}
