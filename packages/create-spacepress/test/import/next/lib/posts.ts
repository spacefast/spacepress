import "server-only";
import { cache } from "react";

export type Post = { slug: string; title: string; body: string; date: string };
const posts: Post[] = [
  { slug: "first", title: "First light", body: "<p>Hello <strong>sky</strong></p>", date: "2026-01-02" },
  { slug: "second", title: "Second dusk", body: "<p>Night</p>", date: "2026-02-03" },
];
export async function getPosts(): Promise<Post[]> { return posts; }
export const getPost = cache(async (slug: string) => posts.find((post) => post.slug === slug));
