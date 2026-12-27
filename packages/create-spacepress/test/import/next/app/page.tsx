import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import Like from "@/components/like";
import { getPosts } from "@/lib/posts";

export const revalidate = 60;

export default async function Home() {
  const posts = await getPosts();
  return (
    <section>
      <Image src="/logo.svg" alt="Logo" width={10} height={10} priority />
      <h1 className="text-3xl">Latest</h1>
      <Suspense fallback={<p>Loading</p>}>
        <ul>{posts.map((post) => <li key={post.slug}><Link href={`/blog/${post.slug}`} prefetch={false}>{post.title}</Link></li>)}</ul>
      </Suspense>
      <Like start={3}><em>from the server</em></Like>
      <Link id="search-link" href={{ pathname: "/search-notes", query: { q: "birch & beech" }, hash: "q" }}>Search notes</Link>
    </section>
  );
}
