import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/posts/")({ component: () => <p id="pick">Pick a post.</p> });
