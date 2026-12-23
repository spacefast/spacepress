import { createFileRoute } from "@tanstack/react-router";
import { fetchPost } from "../utils/posts";

export const Route = createFileRoute("/posts/$postId")({
  loader: ({ params: { postId } }) => fetchPost({ data: postId }),
  head: ({ loaderData }) => ({ meta: [{ title: loaderData.title }] }),
  component: PostComponent,
});

function PostComponent() {
  const post = Route.useLoaderData();
  return <h4>{post.title}</h4>;
}
