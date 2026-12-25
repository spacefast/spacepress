import { f } from "spacepress";
import type { PageProps } from "./$types";
import { Search, SearchResults } from "spacepress/app";

export const search = { q: f.text().optional(), page: f.integer().min(1).default(1) };
export const metadata = { title: "Search workshops" };
// Editors may change this page's text in WordPress.
export const editable = true;

export default function Find({ search: params }: PageProps<typeof search>) {
  return <section><h1>Search workshops</h1><Search /><SearchResults kind="events" q={params.q} page={params.page} /></section>;
}
