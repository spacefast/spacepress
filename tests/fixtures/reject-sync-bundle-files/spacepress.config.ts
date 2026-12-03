import { collection, defineConfig, f } from "spacepress";
export const skills = collection({ title: f.text(), slug: f.slug({ source: "title" }), body: f.richText().optional() },
  { title: "title", content: "body", sync: "skills/*/SKILL.md" });
export default defineConfig({});
