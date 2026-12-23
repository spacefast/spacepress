import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_shell/route-a")({ component: () => <div>Route A</div> });
