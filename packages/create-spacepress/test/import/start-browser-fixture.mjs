// The same source runs under Start's dev server and both SpacePress browser routers.
export const files = {
  'package.json': JSON.stringify({
    name: 'start-browser', private: true, type: 'module',
    dependencies: { '@tanstack/react-router': '1.171.0', '@tanstack/react-start': '1.170.1', react: '19.3.1', 'react-dom': '19.3.1' },
    devDependencies: { '@types/react': '19.2.7', '@types/react-dom': '19.2.3', typescript: '5.9.3', vite: '8.4.4', '@vitejs/plugin-react': '6.0.1' },
  }),
  'vite.config.ts': `import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig, mergeConfig } from "vite";
function setup({ alias, plugins }) { return { resolve: { alias }, plugins }; }
export default defineConfig(() => {
  const base = setup({ plugins: [tanstackStart(), react(), {
    name: "catalog",
    transform(code, id) { if (id.endsWith("/summary.ts")) return code.replace("PLACEHOLDER", " "); },
  }], alias: [{ find: "catalog-summary", replacement: path.resolve(import.meta.dirname, "src/summary.ts") }] });
  return mergeConfig(base, { define: { "import.meta.env.VITE_LABEL": JSON.stringify("Reader") }, envDir: false });
});`,
  'src/summary.ts': 'export const summary = (label: string) => import.meta.env.VITE_LABEL + "PLACEHOLDER" + label;',
  'src/routes/member.tsx': `/// <reference path="../summary.d.ts" />
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { createPortal } from "react-dom";
import { summary } from "catalog-summary";
export const Route = createFileRoute("/member")({
  ssr: false,
  beforeLoad: async () => {
    const response = await fetch("/api/items/7");
    if (response.status === 403) throw redirect({ to: "/client" });
    if (!response.ok) throw new Error("Unable to load member view");
    return { item: await response.json() };
  },
  loader: async ({ context }) => {
    const draft = await fetch("/api/draft").then(r => r.json());
    return { title: summary(context.item.label), subtitle: draft.subtitle };
  },
  component: Member,
});
function Member() {
  const { title, subtitle } = Route.useLoaderData();
  const [frame, setFrame] = useState<HTMLElement | null>(null);
  const [saved, setSaved] = useState(false);
  return <main><h1>{title}</h1>
    <iframe title="Edit" srcDoc="<body></body>" onLoad={e => setFrame(e.currentTarget.contentDocument?.body ?? null)} />
    {frame && createPortal(<form onSubmit={async e => {
      e.preventDefault();
      const subtitle = new FormData(e.currentTarget).get("subtitle");
      const response = await fetch("/api/draft", { method: "PUT", body: JSON.stringify({ subtitle }) });
      setSaved(response.ok);
    }}>
      <label>Subtitle<input name="subtitle" defaultValue={subtitle} /></label>
      <button>Save draft</button>{saved && <p>Draft saved</p>}
    </form>, frame)}
    <Link to="/client">Leave editor</Link>
  </main>;
}`,
  'src/summary.d.ts': 'declare module "catalog-summary" { export function summary(label: string): string; }',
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
