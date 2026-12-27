// TypeScript as an app that was never compiled by its types writes it.
"use javascript";
interface Seed { name: string; tags: string[]; order?: number; note?: { text: string } }

const text = (value: any): string => String(value).trim();
const total = (seeds: any[]) => seeds.reduce((sum, seed) => sum + seed.order, 0);
const first = (seeds, fallback?: Seed): Seed | undefined => seeds[0] ?? fallback;
const byName = new Map<string, Seed>([["bean", { name: "bean", tags: ["a"] }]]);
const kinds = [{ id: "n", test: /^\d+$/, read: (raw: string) => Number(raw) }, { id: "t", test: /./, read: text }];
const known = new Map([["all", kinds], ["none", []]]);
let calls = 0;
let assign = function (...args) {
  assign = Object.assign as any;
  calls++;
  return assign.apply(this, args);
};

function tidy(seed: Seed): Seed {
  const out = {} as Seed;
  for (const key of Object.keys(seed)) out[key] = seed[key];
  return { ...out, name: text(out.name) };
}
function Basket(size) {
  const self = this;
  this.items = [];
  this.add = function (item) { return self.items.push(item); };
  this.full = () => this.items.length >= size;
}
class Node {
  parts: string[];
  constructor(...parts: string[]) {
    this.parts = parts;
    Object.defineProperty(this, "owner", { value: parts[0], enumerable: false, writable: true, configurable: true });
  }
  copy() { return Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this)); }
  toString() { return this.parts.join("/"); }
  valueOf() { return this.parts.length; }
}
(Node as any).defaults = { sep: "/" };

export function values() {
  const seed = { name: " bean ", tags: ["x"], order: 2, note: { text: "a b" } };
  const { missing, name } = seed as any;
  const parsed = JSON.parse('{"previous":{"count":3},"list":[{"a":1}]}');
  return [
    tidy(seed), total([seed, { order: 3 }]), first([], seed)?.name, first([]) === undefined, byName.get("bean")?.tags, missing ?? "none", name.length,
    parsed.previous.count + 1, parsed.list.map(({ a }) => a), (seed as any).note?.text.split(" ").length, (seed as any).other?.text.split(" ").length ?? "short",
  ];
}
export function objects() {
  const basket = new Basket(2);
  basket.add("a"); basket.add("b");
  const node = new Node("a", "b");
  const copy = node.copy();
  copy.parts = ["c"];
  copy.owner = "z";
  return [
    basket.items, basket.full(), Object.keys(basket).length, `${node}`, "" + copy, node + 1, [node.owner, copy.owner], Object.keys(copy), copy instanceof Node, JSON.stringify(copy), (Node as any).defaults.sep,
    assign({ a: 1 }, { b: 2 }), assign({}, { c: 3 }), calls, known.get("all").find((kind) => kind.test.test("12")).read("12"), known.get("none").length,
  ];
}
export function builtins() {
  const rows = [];
  for (let i = 0, list = ["a", "b"], end = list.length; i < end; i++) rows.push(() => `${i}${list[i]}`);
  return [
    rows.map((row) => row()), ["a b", "c&d"].map(encodeURIComponent), ["1", "x"].map(Number).map(String), Array(4).join("-"), [...Array(2)].map((_, i) => i), new Array(3).fill(0), Array(1, 2),
    "abcdef".substr(-3, 2), "abc".substr(1), Object.is(-0, 0), Object.is(NaN, NaN), Symbol.iterator in Object([1]), Symbol.iterator in Object({}), [1] instanceof Array, {} instanceof Object, "a" instanceof String,
    Number.POSITIVE_INFINITY > 1, typeof Array.isArray, { a: 1 }.hasOwnProperty("a"), Object.prototype.hasOwnProperty.call([1], 1), ((list) => { Array.prototype.push.apply(list, [2, 3]); return list; })([1]),
  ];
}
export function patterns() {
  return [
    "a1b22".replace(/([a-z])(\d)+/g, "$1<$2>"), "x[1][2]. y".replaceAll(/((\[\d+\])+)(\.)/g, (match) => `.${match.slice(0, -1)}`), "# a\n#\n b".replace(/^(?!$)(?: $)?/gm, "#"),
    "ab  \n".match(/[ \t]*(.*?)(?:(?<![ \t])[ \t]*)?\r?\n/)[1], /[\x00-\x08\u{D800}-\u{DFFF}]/u.test("a🌱"),
  ];
}
export function errors() {
  const said = (run) => { try { return String(run()); } catch (error) { return `${error.name}: ${error instanceof TypeError}`; } };
  return [said(() => (undefined as any).name), said(() => (null as any)[0]), said(() => ({} as any).run()), said(() => { throw new ReferenceError("x"); }), said(() => { const { a } = null as any; return a; })];
}
