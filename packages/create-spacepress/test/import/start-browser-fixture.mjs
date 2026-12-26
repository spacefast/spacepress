// The same source runs under Start's dev server and both SpacePress browser routers.
export const files = {
  'package.json': JSON.stringify({
    name: 'start-browser', private: true, type: 'module',
    dependencies: { '@tanstack/react-router': '1.171.0', '@tanstack/react-start': '1.170.1', react: '19.3.1', 'react-dom': '19.3.1' },
    devDependencies: { '@types/react': '19.2.7', '@types/react-dom': '19.2.3', typescript: '5.9.3', vite: '8.4.4', '@vitejs/plugin-react': '6.0.1' },
  }),
  'vite.config.ts': `import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
export default { plugins: [tanstackStart(), react()] };`,
  'src/start.ts': `import { createStart } from "@tanstack/react-start";
export const startInstance = createStart(() => ({ defaultSsr: true }));`,
  'src/router.tsx': `import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
export function getRouter() { return createRouter({ routeTree }); }`,
  'src/routes/__root.tsx': `import { createRootRoute, Outlet, HeadContent, Scripts } from "@tanstack/react-router";
export const Route = createRootRoute({ component: Outlet, shellComponent: Document });
function Document({ children }: { children: React.ReactNode }) {
  return <html><head><HeadContent /></head><body>{children}<Scripts /></body></html>;
}`,
  'src/routes/items.$id.tsx': `import { createFileRoute, Link } from "@tanstack/react-router";
import { lookup } from "../lookup";
export const Route = createFileRoute("/items/$id")({
  ssr: true,
  loader: ({ params }) => lookup({ data: params.id }),
  component: Item,
});
function Item() {
  const loaderData = Route.useLoaderData();
  const params = Route.useParams();
  return <main><h1 data-id={params.id}>{loaderData.label}</h1><Link to="/data">Data</Link></main>;
}`,
  'src/routes/data.tsx': `import { createFileRoute, Link } from "@tanstack/react-router";
export const Route = createFileRoute("/data")({
  ssr: "data-only",
  loader: () => ({ value: "Three <four> & five" }),
  component: Data,
});
function Data() {
  const data = Route.useLoaderData();
  return <main><h1>{data.value}</h1><Link to="/client">Client</Link></main>;
}`,
  'src/routes/about.tsx': `import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/about")({ component: () => <h1>About this catalog</h1> });`,
  'src/routes/client.tsx': `import { createFileRoute, Link } from "@tanstack/react-router";
export const Route = createFileRoute("/client")({
  ssr: false,
  loader: () => ({ value: "Browser only" }),
  component: Client,
});
function Client() {
  const data = Route.useLoaderData();
  return <main><h1>{data.value}</h1><Link to="/items/$id" params={{ id: "42" }}>Next item</Link></main>;
}`,
  'src/routes/api.health.ts': `import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/api/health")({
  server: { handlers: { GET: () => new Response("Ready") } }
});`,
  'src/routes/api.items.$id.ts': `import { createFileRoute } from "@tanstack/react-router";
import { label } from "../catalog.server";
export const Route = createFileRoute("/api/items/$id")({
  server: { handlers: {
    GET: async ({ params, request }) => {
      if (request.headers.get("x-demo-role") !== "reader") return new Response("Denied", { status: 403 });
      return Response.json({ id: params.id, label: label(params.id) }, { status: 200, headers: { "x-demo": "read" } });
    },
    POST: async ({ params: route, request: req }) => {
      const body = await req.text();
      return new Response(route.id + ":" + body, { status: 201, headers: { "x-demo": "created" } });
    }
  } }
});`,
  'src/lookup.ts': `import { createServerFn } from "@tanstack/react-start";
import { label } from "./catalog.server";
export const lookup = createServerFn({ method: "GET" }).validator((id: string) => id)
  .handler(async ({ data }) => ({ label: label(data) + " #" + data }));`,
  'src/catalog.server.ts': 'export function label(id: string) { const entries = [{ id: "7", title: "Lime" }, { id: "42", title: "Fig" }]; return entries.find(entry => entry.id === id)?.title ?? "Unknown"; }',
};
