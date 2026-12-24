import { get } from "../lib/cms";

export default function Home({ title }) {
  return <h1>{title}</h1>;
}

export async function getStaticProps() {
  const { title } = await get("/home");
  return { props: { title }, revalidate: 1 };
}
