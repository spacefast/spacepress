import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";

export type Post = { id: number; title: string };
const posts: Post[] = [{ id: 1, title: "First light" }, { id: 2, title: "Second dusk" }];

export const fetchPosts = createServerFn().handler(async () => posts);
export const fetchPost = createServerFn({ method: "POST" })
  .validator((id: string) => id)
  .handler(async ({ data }) => {
    const post = posts.find((item) => String(item.id) === data);
    if (!post) throw notFound();
    return post;
  });
