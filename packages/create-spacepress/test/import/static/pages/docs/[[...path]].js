import { get } from "../../lib/cms";

export default function Docs({ title }) {
  return <h1>{title}</h1>;
}

export const getStaticPaths = () => ({ paths: [{ params: { path: false } }, { params: { path: ["a", "b"] } }], fallback: false });

export async function getStaticProps({ params }) {
  const { title } = await get("/docs");
  return { props: { title: `${title} ${params.path ? params.path.join("/") : "home"}` }, revalidate: 1 };
}
