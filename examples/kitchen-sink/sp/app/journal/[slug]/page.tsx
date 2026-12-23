import { Comments, Content, footnotes, notFound } from "spacepress/app";
import type { PageProps } from "./$types";

export default async function Journal({ params, db }: PageProps) {
  const item = await db.posts.get({ slug: params.slug });
  if (!item) notFound();
  const notes = footnotes(item);
  return (
    <article>
      <h1>{item.title}</h1>
      {notes.length > 0 && <p>With {notes.length} footnote(s).</p>}
      <Content value={item.content} />
      <Comments for={item} />
    </article>
  );
}
