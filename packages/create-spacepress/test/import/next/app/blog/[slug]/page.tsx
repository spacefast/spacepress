import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (slug === "early") notFound();
  if (!post) return { title: "Unknown post", description: "No post at this address" };
  const title = post.title;
  return { title, alternates: { canonical: `/blog/${slug}` }, openGraph: { title, images: ["/cover.png", "/detail.png"] } };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  return <article><h1>{post.title}</h1><time>{post.date}</time><div className="prose" dangerouslySetInnerHTML={{ __html: post.body }} /></article>;
}
