import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { fetchPost } from "../utils/posts";

export const Route = createFileRoute("/posts_/$postId/deep")({
  loader: async ({ params: { postId } }) => fetchPost({ data: postId }),
  component: Deep,
});

function Deep() {
  const post = Route.useLoaderData();
  const { postId } = Route.useParams();
  const [open, setOpen] = useState(false);
  return <div id="deep"><h4>{post.title} #{postId}</h4><button id="open" onClick={() => setOpen(true)}>{open ? "Opened" : "Open"}</button></div>;
}
