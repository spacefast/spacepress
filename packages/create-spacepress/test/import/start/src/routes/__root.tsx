/// <reference types="vite/client" />
import { HeadContent, Link, Scripts, createRootRoute } from "@tanstack/react-router";
import * as React from "react";
import { NotFound } from "~/components/NotFound";
import appCss from "~/styles/app.css?url";
import { seo } from "~/utils/seo";

export const Route = createRootRoute({
  head: () => ({
    meta: [{ charSet: "utf-8" }, { name: "viewport", content: "width=device-width, initial-scale=1" }, ...seo({ title: "Start notes", description: "Notes" })],
    links: [{ rel: "stylesheet", href: appCss }, { rel: "icon", href: "/favicon.svg" }],
  }),
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body className="p-2">
        <nav>
          <Link to="/" activeProps={{ className: "font-bold" }} activeOptions={{ exact: true }}>Home</Link>{" "}
          <Link to="/posts" className="underline" activeProps={{ className: "underline font-bold" }}>Posts</Link>
        </nav>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
