import { defineConfig, mutation } from "spacepress";

function datePrefix(ms: number) {
  return new Date(ms).toISOString().slice(0, 10);
}

function daysInMonth(year: number, month: number) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function keepDate(ms: number) {
  const d = new Date(ms);
  return [d === d, d === new Date(ms), d.getTime()];
}

function ordinaryIso() {
  const formatter = { toISOString: () => "😀123456789" };
  return formatter.toISOString().slice(0, 10);
}

function fields(row: { name?: string | null }) {
  const { name = "default" } = row;
  let assigned: string | null = "";
  ({ name: assigned = "default" } = row);
  return [name, assigned];
}

function search(text: string, needle: string) {
  return [text.includes(needle), text.startsWith(needle), text.endsWith(needle)];
}

export const dates = mutation({}, () => {
  let calls = 0;
  const next = () => { calls++; return 0; };
  const prefix = new Date(next()).toISOString().slice(0, 10);
  let invalid = false;
  try { datePrefix(NaN); } catch { invalid = true; }
  return {
    prefix, calls, invalid,
    february: [daysInMonth(2024, 2), daysInMonth(2025, 2)],
    limits: [datePrefix(-8640000000000000), datePrefix(8640000000000000)],
    json: new Date(NaN).toJSON(),
    clipped: new Date(3.75).getTime(),
    value: new Date(-12).valueOf(),
    ordinary: ordinaryIso(), kept: keepDate(0),
  };
});

export const properties = mutation({}, () => [fields({ name: "ok" }), fields({ name: null }), fields({})]);
// The row annotation cannot guarantee that a string was actually supplied at runtime.
function searchField(row: { text: string }, needle: string) {
  return row.text.includes(needle);
}

export const searches = mutation({}, () => [
  search("日本😀", "😀"), search("日本😀", "日"), search("日本😀", ""), search("", "あ"),
  searchField({ text: "🦀" }, "🦀"),
  searchField(JSON.parse('{"text":["needle"]}') as { text: string }, "needle"),
]);

// The rewrites that src/builtins.rs suggests for the ES2025 Set methods.
export const setRewrites = mutation({}, () => {
  const a = new Set([1, 2, 3]);
  const b = new Set([3, 4]);
  return [
    [...new Set([...a, ...b])],
    [...new Set([...a].filter((v) => b.has(v)))],
    [...new Set([...a].filter((v) => !b.has(v)))],
    [...new Set([...[...a].filter((v) => !b.has(v)), ...[...b].filter((v) => !a.has(v))])],
    [...a].every((v) => b.has(v)), [...b].every((v) => a.has(v)), ![...a].some((v) => b.has(v)),
  ];
});
export const typedBytes = mutation({}, () => {
  const bytes = new Uint8Array([3, 1, 2]);
  return [[...bytes.sort()], [...bytes.copyWithin(0, 1)], bytes.constructor.name];
});
export default defineConfig({ name: "language-native-projections" });
