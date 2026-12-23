import { createFileRoute } from "@tanstack/react-router";
import { Counter } from "../components/Counter";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <div className="p-4"><h3>Welcome home</h3><Counter start={2} /></div>;
}
