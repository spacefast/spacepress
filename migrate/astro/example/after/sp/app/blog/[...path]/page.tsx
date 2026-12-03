// Was src/pages/blog/[...slug].astro: the post at /blog/<path> is loaded by its path, so there is
// no getStaticPaths(). The <Likes client:load> island is a "use client" component.
import { Content, notFound, type PageProps } from "spacepress/app";
import { Likes } from "../../../components/Likes";

export const metadata = async ({ params, db }: PageProps<"blog/[...path]">) => {
  const item = await db.blog.get({ path: params.path });
  return { title: item ? item.title : "Post not found", description: item?.description ?? undefined };
};

export default async function Post({ params, db }: PageProps<"blog/[...path]">) {
  const item = await db.blog.get({ path: params.path });
  if (!item) notFound();
  return (
    <article>
      <h1>{item.title}</h1>
      {item.heroImage && <img src={item.heroImage} alt="" />}
      <Content value={item.body} />
      <Likes initial={0} />
    </article>
  );
}
