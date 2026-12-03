import { defineConfig, f, table } from "spacepress";
export const agents = table({ body: f.richText().optional() }, { content: "body", sync: "AGENTS.md" });
export const notes = table({ body: f.richText().optional() }, { content: "body", sync: "./*.md" });
export default defineConfig({});
