import { CollectionLoop, Link } from "spacepress/app";

export const metadata = { title: "Journal" };

export default function Journal() {
  // WordPress's own loop over the journal's posts, as the visitor may read them. Its feed is
  // /journal/feed/, linked from this page's head.
  return (
    <section>
      <h1>Journal</h1>
      <CollectionLoop kind="posts" orderBy={{ publishedAt: "desc" }} perPage={10}>
        {(post) => <h2><Link href={`/journal/${post.slug}`}>{post.title}</Link></h2>}
      </CollectionLoop>
    </section>
  );
}
