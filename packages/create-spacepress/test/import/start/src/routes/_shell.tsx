import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_shell")({ component: Shell });

function Shell() {
  return <div id="shell"><Outlet /></div>;
}
