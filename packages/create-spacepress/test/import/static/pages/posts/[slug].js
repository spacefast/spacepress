import { get } from "../../lib/cms";

export default function Post({ title }) {
  return <h1>{title}</h1>;
}

export const getStaticPaths = () => ({ paths: [{ params: { slug: "first" } }], fallback: "blocking" });

export async function getStaticProps({ params }) {
  const post = await get(`/posts/${params.slug}`);
  if (post.missing) return { notFound: true, revalidate: 1 };
  return { props: { title: post.title }, revalidate: 1 };
}
