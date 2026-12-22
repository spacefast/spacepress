import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/users/$userId")({
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        const { searchParams } = new URL(request.url);
        return Response.json({ id: params.userId, name: searchParams.get("name") ?? "nobody" });
      },
    },
  },
});
