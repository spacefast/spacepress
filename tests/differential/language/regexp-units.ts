// Regular expressions without the u flag on text with emoji: `.` and classes take one UTF-16 unit, as in
// JavaScript, and String.prototype.normalize. Every action runs under Node and as compiled PHP; the JSON
// results must be byte-identical, in typed TypeScript and in imported JavaScript.
import { defineConfig, mutation } from "spacepress";
import { units } from "./regexp-units-helpers.mjs";

const pairs = /(\w+)=(\w+)/g;

function typedImpl(text: string): string[] {
  const found: string[] = [];
  let match: RegExpExecArray | null;
  while ((match = pairs.exec(text)) !== null) found.push(match[1] ?? "");
  // A test that assigns, and a loop's own test, tell the body what the variable holds.
  let part: string | null = "a-b-c";
  while (part) {
    found.push(part.slice(0, 1));
    const at: number = part.indexOf("-");
    part = at < 0 ? null : part.slice(at + 1);
  }
  const first: RegExpMatchArray | null = text.match(/([^a-z])b/);
  return [...found, first ? "yes" : "no", text.replace(/[^a-z]/g, ""), text.replace(/🙂/g, "x"), text.replace(/[^a-z]/g, (unit) => unit), "Crème".normalize("NFD").replace(/[\u0300-\u036f]/g, "")];
}

export const untyped = mutation({}, () => units());
export const typed = mutation({}, () => typedImpl("a=1 🙂b=2"));

export default defineConfig({ name: "language-regexp-units" });
