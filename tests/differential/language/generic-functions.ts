// Generic functions at the top of a file: each call compiles for the types it is given, from its own type
// arguments, its arguments or what a callback returns. Every action runs under Node and as compiled PHP; the
// JSON results must be byte-identical.
import { defineConfig, mutation } from "spacepress";

interface Entry<T> {
  key: string;
  data: T;
}

export function firstOf<T>(items: T[], fallback: T): T {
  return items.length > 0 ? (items[0] ?? fallback) : fallback;
}
const wrap = <T>(key: string, data: T): Entry<T> => ({ key, data });
function read<T>(text: string): T {
  return JSON.parse(text) as T;
}
function made<T>(load: () => T): T {
  return load();
}
function mapped<T, U>(items: T[], change: (item: T) => U): U[] {
  return items.map((item) => change(item));
}
function outer<T>(text: string): Entry<T> {
  return wrap(text, read<T>(text));
}
function orNull<T extends { id: number }>(items: T[], id: number): T | null {
  return items.find((item) => item.id === id) ?? null;
}

// What a filter's test proves holds for the elements it keeps.
function kept(texts: string[]): string {
  const rows = texts.map((text) => read<{ n: number } | null>(text)).filter((row) => row !== null).sort((a, b) => a.n - b.n);
  const first = rows.find((row) => row.n > 1);
  return `${rows.map((row) => row.n).join(",")} ${first ? first.n : 0}`;
}

export const run = mutation({}, () => {
  const story = read<{ slug: string; tags: string[] }>('{"slug":"a","tags":["x","y"]}');
  const nested = outer<{ n: number }>('{"n":4}');
  const found = orNull([{ id: 1, name: "a" }, { id: 2, name: "b" }], 2);
  return {
    texts: firstOf(["Bean", "Pea"], "None").toUpperCase(),
    numbers: firstOf([], 3) + firstOf([4], 0),
    tags: story.tags.length,
    entry: wrap("k", 2).data + 1,
    made: made(() => ["a", "b"]).join("-"),
    mapped: mapped([1, 2], (n) => `n${n}`).join(","),
    nested: nested.data.n + 1,
    found: found ? found.name : "none",
    missing: orNull([{ id: 1 }], 9),
    kept: kept(['{"n":2}', "null", '{"n":1}']),
  };
});

export default defineConfig({ name: "language-generic-functions" });
