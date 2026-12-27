import { f } from "spacepress";

export const search = { s: f.text().optional(), page: f.text().optional() };

export default function Page({ search }: { search: { s: string | null; page: string | null } }) {
  return <p>{`front s=${search.s} page=${search.page}`}</p>;
}
