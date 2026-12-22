import { Link, Outlet, createFileRoute } from "@tanstack/react-router";
import { fetchPosts } from "../utils/posts";

export const Route = createFileRoute("/posts")({
  loader: async () => fetchPosts(),
  component: PostsComponent,
});

function PostsComponent() {
  const posts = Route.useLoaderData();
  return (
    <div id="posts">
      <ul>{[...posts, { id: "missing", title: "Missing post" }].map((post) => <li key={post.id}><Link to="/posts/$postId" params={{ postId: String(post.id) }}>{post.title}</Link></li>)}</ul>
      <Outlet />
    </div>
  );
}
