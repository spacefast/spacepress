import { f } from "spacepress";

export const search = { any: f.text().optional(), kind: f.text().optional(), z: f.text().optional() };

export default function Page({ params, search }: { params: { slug: string }; search: { any: string | null; kind: string | null; z: string | null } }) {
  return <p>{`blog ${params.slug} any=${search.any} kind=${search.kind} z=${search.z}`}</p>;
}
