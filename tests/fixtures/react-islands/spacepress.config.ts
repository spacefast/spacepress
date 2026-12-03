// A React island on a server-rendered page (tests/app_router.rs `react_islands_hydrate_server_rendered_views`):
// the page prints a pure view in PHP, the browser entry imports the same view and hydrates that markup.
// `browser` builds the entry with the Vite the compiler ships: no @spacepress/frontend install.
import { defineConfig } from "spacepress";

export default defineConfig({ name: "islands", browser: { counter: "browser/counter.tsx", oracle: "browser/oracle.tsx" } });
