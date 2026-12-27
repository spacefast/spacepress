// Untyped JavaScript for tests/differential/language/native-methods.ts.
const said = (run) => {
  try {
    const value = run();
    return value === undefined ? "undefined" : Object.is(value, -0) ? "-0" : value;
  } catch (error) {
    return error.name;
  }
};
const found = (list) => [...list].map((match) => [match.index, [...match].map((part) => part ?? null), match.groups ? { ...match.groups } : null, match.input.length]);

export function matches() {
  const sticky = /a/gy;
  const from = /a/g;
  from.lastIndex = 2;
  const late = "aXaXa".matchAll(from);
  from.lastIndex = 0;
  const lateFound = found(late);
  const names = "k1=v1;k2=".matchAll(/(?<key>\w+)=(?<value>\w+)?/g);
  const steps = "ab".matchAll(/./g);
  const seen = [steps.next().value[0], steps.next().done, steps.next().done, steps.next().value === undefined];
  const loop = [];
  for (const match of "🌱a🌱b".matchAll(/[ab]/g)) loop.push(match.index);
  return [
    found("a1b22".matchAll(/[a-z](\d)(\d)?/g)), found("aab".matchAll(sticky)), sticky.lastIndex, lateFound, from.lastIndex, found(names), seen, loop,
    found("🌱x🌱".matchAll(/🌱/gu)), found("🌱x".matchAll(/(?:)/gu)), found("ab".matchAll(/(?:)/g)), found("xax".matchAll(/a|$/g)), found("".matchAll(/(?:)/g)), found("none".matchAll(/z/g)),
    found("a.b".matchAll(".")), found("xundefined".matchAll()).length, found("1null".matchAll(null)), found("a1".matchAll(1)),
    said(() => "a".matchAll(/a/)), said(() => "a".matchAll("(")), Object.prototype.toString.call("a".matchAll(/a/g)),
    Array.from("a-b".matchAll(/\w/g), (match) => match[0]), Object.fromEntries([..."x=1,y=2".matchAll(/(\w)=(\d)/g)].map(([, key, value]) => [key, value])),
  ];
}

export function searches() {
  const global = /b/g;
  global.lastIndex = 3;
  const sticky = /b/y;
  sticky.lastIndex = 1;
  return [
    "abcb".search(global), global.lastIndex, "abc".search(sticky), "bc".search(/b/y), sticky.lastIndex, "🌱b".search(/b/), "🌱b".search(/b/u), "🌱🌱".search("🌱"), "abc".search("c"), "a.c".search("."), "abc".search(/z/),
    "abc".search(), "xnull".search(null), "a1".search(1), "abc".search(/$/), said(() => "a".search("(")),
  ];
}

export function positions() {
  const at = (pattern, value, index) => {
    pattern.lastIndex = index;
    const match = pattern.exec(value);
    return [match?.index ?? null, pattern.lastIndex];
  };
  const rows = [];
  for (const value of ["x🌱🌱y", "🌱🌱", "x🌱y"]) {
    for (let index = 0; index <= value.length + 1; index++) {
      rows.push([/🌱/gu, /🌱/yu, /🌱/g, /🌱/y, /🌱/giu, /\u{1F331}/gu, /\ud83c\udf31/gu, /🌱y/gu, /(🌱)/gu, /[🌱]/gu, /./gu, /./yu].map((pattern) => at(pattern, value, index)));
    }
  }
  const inside = /🌱/gu;
  inside.lastIndex = 2;
  return [rows, [..."x🌱🌱y".matchAll(inside)].map((match) => match.index), inside.lastIndex, [-1, NaN, 1.9, "1", 1e9].map((index) => at(/a/g, "aaa", index))];
}

export function text() {
  const halves = [];
  const mended = [];
  "a🌱".replace(/[^a]/g, (half) => { halves.push(half.isWellFormed()); mended.push(half.toWellFormed()); return ""; });
  return [
    [0, 1, 2, 3, 4, -1, NaN, 1.9, "1", Infinity, -Infinity, undefined, null].map((index) => "a🌱b".codePointAt(index) ?? null), "".codePointAt() ?? null, "é".codePointAt(0), "abc".codePointAt(2), "abc".codePointAt(3) ?? null,
    "\u00a0 a \ufeff".trimLeft(), "\u00a0 a \ufeff\n".trimRight(), "a🌱".isWellFormed(), "a🌱".toWellFormed(), "".isWellFormed(), halves, mended,
  ];
}

export function casing() {
  const words = ["iIıİ", "I\u0307I\u0323\u0307i\u0307", "ÌÍĨ J\u0300 Į\u0301 i\u0307\u0300", "Straße ŉ ﬁ", "ΌΣΟΣ όσος Ά. Σ", "ΐ ΰ ϊ ϋ άι έυ ήι", "ή Ή ὖ ᾳ ᾼ ήλιος", "άυλος Μαΐου ταΐζω πρωί", "α\u0301ι ε\u0308\u0301 η\u0301", "և ǆ 🌱", ""];
  const locales = [undefined, "en", "tr", "tr-TR", "az", "lt", "el", "hy", ["tr", "en"], [], ["en", "tr"]];
  return [
    locales.map((locale) => words.map((word) => [word.toLocaleLowerCase(locale), word.toLocaleUpperCase(locale)])),
    [null, "x", "en_US", 5, {}, [5]].map((locale) => said(() => "I".toLocaleLowerCase(locale))),
  ];
}

export function numbers() {
  const values = [0, -0, 1, -1.5, 25, 1.25, 1.45, 0.000001, 0.0000001, 123.456, 1e21, 1.7976931348623157e308, 5e-324, 99.99, -99.95, 0.1, 1 / 3, 9007199254740993, NaN, Infinity, -Infinity];
  const digits = [undefined, 0, 1, 2, 3, 7, 17, 21, 22, 100, 101, -1, NaN, null, "2", 1.9, Infinity];
  return values.map((value) => digits.map((count) => [said(() => value.toPrecision(count)), said(() => value.toExponential(count))]));
}

export function radixes() {
  const values = [0.1, -255.5, 1e21, 2 ** 60, 123.456, 1 / 3, 0.5, 255, 1e-7, NaN, -Infinity, 9007199254740993, 5e-324, 0.9999999999999999, -0];
  return [values.map((value) => [2, 3, 7, 8, 16, 36, 10, undefined].map((radix) => value.toString(radix))), [1, 37, NaN, null].map((radix) => said(() => (0.5).toString(radix)))];
}

export function arrays() {
  const list = [1, 2, 3, 4, 5];
  const copied = (...args) => list.slice().copyWithin(...args);
  const right = [];
  const total = [1, 2, 3].reduceRight((sum, value, index, all) => { right.push([sum, value, index, all.length]); return sum + value; });
  const shrinking = [1, 2, 3, 4];
  const visited = shrinking.reduceRight((sum, value, index) => { if (index === 3) shrinking.length = 1; return [...sum, index]; }, []);
  const self = { by: 3 };
  const same = list.slice();
  return [
    total, right, visited, [].reduceRight((a, b) => a + b, "seed"), ["a", "b"].reduceRight((a, b) => a + b), [7].reduceRight(() => 0), said(() => [].reduceRight((a) => a)), said(() => [1].reduceRight(undefined)), [1].reduceRight((a, b) => [a, b], undefined).length,
    list.toSpliced(), list.toSpliced(1), list.toSpliced(1, 2, "a", "b", "c"), list.toSpliced(-2, 1), list.toSpliced(-99, NaN, 0), list.toSpliced(99, 1, 6), list.toSpliced(undefined), list.toSpliced(1, undefined, 9), list.toSpliced(1, -1), list,
    list.with(0, 9), list.with(-1, 9), list.with(1.9, 9), list.with(NaN, 9), list.with("2", 9), said(() => list.with(5, 1)), said(() => list.with(-6, 1)), said(() => list.with(Infinity, 1)), [1].with(0).length,
    copied(0, 3), copied(1, 0, 3), copied(-2, 0), copied(0, -2, -1), copied(2, NaN), copied(9, 1), copied(1, 3, 2), copied(NaN, "1", Infinity), same.copyWithin(0, 3) === same, said(() => Object.freeze([1, 2]).copyWithin(0, 1)),
    list.map(function (value) { return value * this.by; }, self), list.filter(function (value) { return value > this.by; }, self), list.find(function (value) { return value > this.by; }, self), list.findLastIndex(function (value) { return value < this.by; }, self), list.map((value) => value, self).length,
    "reduceRight" in [], Array.prototype.with.call([1, 2], 0, 3), Array.prototype.reduceRight.call(["x", "y"], (a, b) => a + b),
  ];
}

const methods = ["union", "intersection", "difference", "symmetricDifference", "isSubsetOf", "isSupersetOf", "isDisjointFrom"];
const shown = (value) => value instanceof Set ? [...value].map((item) => Number.isNaN(item) ? "NaN" : Object.is(item, -0) ? "-0" : item) : value;
export function sets() {
  const others = [new Set(), new Set([3, 1]), new Set([1, 2, 3]), new Set([4, 3, 2, 1, 0]), new Set([8, 9]), new Map([[2, "b"], [9, "z"]]), new Set([NaN, -0, "1"])];
  const key = {};
  const base = new Set([1, 2, 3]);
  return [
    others.map((other) => methods.map((name) => shown(base[name](other)))), others.map((other) => methods.map((name) => shown(new Set([NaN, 0])[name](other)))), [...base], base.union(base) === base,
    new Set([key]).isSubsetOf(new Set([key])), new Set([key]).isSubsetOf(new Set([{}])), new Set(["a"]).union(new Set(["b"])).union(new Set(["a", "c"])).size,
  ];
}

export function setLikes() {
  const made = (values, log, stop) => Object.defineProperty({
    has(value) { log.push(`has ${value}`); return values.includes(value); },
    keys() {
      log.push("keys");
      let at = 0;
      return { next() { log.push("next"); return at < values.length ? { value: values[at++], done: false } : { value: undefined, done: true }; }, return() { log.push(stop); return {}; } };
    },
  }, "size", { get: () => { log.push("size"); return values.length; } });
  const rows = [[2, 5], [1, 2, 3, 4], [], [2, 2, 6, 6]].map((values) => methods.map((name) => { const log = []; return [shown(new Set([1, 2, 3])[name](made(values, log, "return"))), log]; }));
  const bad = [undefined, null, 1, "ab", [1], {}, { size: NaN }, { size: -1, has() {}, keys() {} }, { size: 1 }, { size: 1, has() { return true; } }, { size: "2", has: () => true, keys: () => [1].values() }, { size: Infinity, has: () => false, keys: () => 5 }];
  const infinite = { size: Infinity, has: (value) => value > 1, keys: () => { throw new RangeError("endless"); } };
  return [rows, bad.map((other) => methods.map((name) => said(() => shown(new Set([1, 2])[name](other))))), shown(new Set([1, 2]).intersection(infinite)), said(() => new Set([1]).union(infinite))];
}

export function iterators() {
  const log = [];
  const counted = () => [1, 2, 3, 4].values().map((value, index) => { log.push(value); return value * 10 + index; });
  const lazy = counted();
  const taken = lazy.take(2).toArray();
  const early = [1, 2, 3].values();
  for (const value of early.filter((item) => item > 1)) { log.push(`loop ${value}`); break; }
  const plain = [1, 2, 3].values();
  for (const value of plain) if (value === 1) break;
  const found = [1, 2, 3].values();
  return [
    taken, [...lazy], counted().drop(3).toArray(), ["a", "b"].values().flatMap((value, index) => [value, index]).toArray(), "a1b2".matchAll(/\d/g).map((match) => match[0]).toArray(), new Map([["a", 1]]).entries().map(([key, value]) => key + value).toArray(), new Set([1, 2]).values().reduce((sum, value) => sum + value), [1].values().reduce((sum, value) => sum + value, "s"),
    [1, 2].values().some((value) => value > 1), [1, 2].values().every((value) => value > 1), found.find((value) => value === 2), found.next().value, said(() => [1].values().find((value) => value > 5)), said(() => [1].values().forEach(() => 1)),
    [...early], [...plain], [NaN, -1, "x", undefined].map((limit) => said(() => [1].values().take(limit))), [1.9, "1", null, Infinity].map((limit) => [1, 2, 3].values().take(limit).toArray()), said(() => [1].values().flatMap(() => "ab").toArray()), said(() => [1].values().map(1)), said(() => [].values().reduce((a) => a)), Object.prototype.toString.call([1].values().map((value) => value)), log,
  ];
}

export function objects() {
  const mark = Symbol("mark");
  const grouped = Object.groupBy([1, 2, 3, "4"], (value, index) => typeof value === "string" ? mark : index % 2 ? "odd" : 2);
  const byKey = {};
  const map = Map.groupBy([1, 2, -0], (value) => value > 1 ? byKey : 0);
  const target = Object.defineProperties({ a: 1 }, { b: { value: 2, writable: true, enumerable: true, configurable: true } });
  const frozen = Object.freeze({ a: 1 });
  const reads = { value: 4, read(extra) { return this.value + extra; } };
  return [
    Object.keys(grouped), grouped.odd, grouped[mark], "toString" in grouped, [...map.keys()].length, map.get(byKey), map.get(0).length, Object.groupBy("aba", (letter) => letter), Object.groupBy([], (value) => value), Object.groupBy(new Set([1, 2]), (value) => value % 2 === 0),
    [null, undefined, 5, {}].map((items) => said(() => Object.groupBy(items, (value) => value))), said(() => Object.groupBy([1], 1)), said(() => Map.groupBy([1], undefined)),
    target, Object.getOwnPropertyNames(target), Object.getOwnPropertyNames("ab"), Object.getOwnPropertyNames([1]), Object.getOwnPropertyNames(5), said(() => Object.getOwnPropertyNames(null)), Object.getOwnPropertySymbols({ [mark]: 1, a: 2 }).length, Object.getOwnPropertySymbols("a"),
    Object.isFrozen(frozen), Object.isFrozen({ a: 1 }), Object.isFrozen("a"), Reflect.has(target, "a"), Reflect.has(target, "z"), said(() => Reflect.has(1, "a")), Reflect.apply(reads.read, { value: 1 }, [2]), Reflect.apply(Math.max, undefined, [1, 3, 2]), said(() => Reflect.apply(Math.max, undefined, null)),
    [5, 5.5, 2 ** 53, 2 ** 53 - 1, "5", NaN, -0].map((value) => Number.isSafeInteger(value)), [5.05, 1e40, -0, NaN, 0.5, "1.1", undefined].map((value) => String(Math.fround(value))),
  ];
}

class Shape { constructor(name, sides) { this.name = name; this.sides = sides; } }
class Plain {}
class Child extends Shape {}
class Known { static length = 5; }
export function functions() {
  function Point(x, y) { this.x = x; this.y = y; }
  const First = Point.bind({ x: 9 }, 1);
  const Named = Shape.bind(null, "box");
  const Twice = First.bind(null, 2);
  const point = new First(2);
  const shape = new Named(4);
  const add = (a, b) => a + b;
  const size = (run) => run.length;
  return [
    [(a, b) => a, (a, b = 1, c) => a, (...rest) => rest, ({ a }, [b]) => a + b, function () { return arguments.length; }, async (a) => a, async function (a, b = 2) { await a; return b; }, function* (a, b) { yield a; }, Point, Shape, Plain, Child, Known, add].map(size),
    add.length, add.bind(null, 1).length, add.bind(null, 1, 2, 3).length, First.length, Named.length, add.bind(null, 1)(2), add.bind(null).call(5, 1, 2),
    point, shape, shape instanceof Shape, shape instanceof Named, new Twice(), said(() => new (add.bind(null))()), said(() => new Named().sides), shape.constructor === Shape,
  ];
}

export function json() {
  const value = { b: 1, a: { a: 2, c: undefined, b: [1, { a: 3, z: 4 }] }, 2: "two", when: new Date(0), own: { toJSON(key) { return { a: key, x: 1 }; } }, map: new Map([[1, 2]]), run() {}, nan: NaN, text: 'q"🌱' };
  const calls = [];
  const revived = JSON.parse('{"b":1,"a":[1,2,{"c":null}],"2":3,"1":4}', function (key, item) { calls.push([key, Array.isArray(this)]); return typeof item === "number" ? item * 2 : item; });
  const loop = {};
  loop.a = loop;
  return [
    [["a", "b"], ["b", "a", 2, "a", {}, null], [], ["when", "own", "map", "run", "nan", "text", "x"], ["c"]].map((names) => JSON.stringify(value, names)), JSON.stringify([1, { a: 1, b: 2 }, undefined], ["b"]), JSON.stringify(value, ["a", "b"], 2), JSON.stringify(value, ["b"], "--"), JSON.stringify([], ["a"], 2), JSON.stringify({ z: 1 }, ["a"], 2),
    JSON.stringify(5, ["a"]), JSON.stringify("a", ["a"]), said(() => JSON.stringify(undefined, ["a"])), said(() => JSON.stringify(loop, ["a"])), JSON.stringify(loop, ["b"]), [{}, "a", 5, true].map((other) => JSON.stringify({ a: 1 }, other)),
    revived, calls, JSON.parse('{"a":1,"b":{"a":2}}', (key, item) => key === "a" ? undefined : item), JSON.parse("5", (key, item) => item + 1), said(() => JSON.parse("1", () => undefined)), JSON.parse('{"a":1}', 5), said(() => JSON.parse("{", (key, item) => item)), JSON.parse('{"d":"2020-01-01T00:00:00.000Z"}', (key, item) => key === "d" ? new Date(item) : item).d.getTime(),
  ];
}

export async function asyncLists() {
  async function* later() { yield 1; yield Promise.resolve(2); }
  const failed = async (run) => { try { return await run(); } catch (error) { return error.name ?? error; } };
  return [
    await Array.fromAsync(later()), await Array.fromAsync([1, Promise.resolve(2)]), await Array.fromAsync(later(), async (value, index) => value * 10 + index), await Array.fromAsync({ length: 2, 0: Promise.resolve("a") }).then((list) => list.length), await Array.fromAsync("ab"), await Array.fromAsync(new Set([Promise.resolve(3)])),
    await failed(() => Array.fromAsync(null)), await failed(() => Array.fromAsync([1], 5)), await failed(() => Array.fromAsync([Promise.reject(new RangeError("x"))])), await failed(() => Array.fromAsync([1], () => { throw new SyntaxError("y"); })),
    (await Promise.allSettled([1, Promise.reject(2)])).map((one) => one.status), await Promise.any([Promise.reject(1), 2]), await Promise.race([3, Promise.resolve(4)]), String.raw`a\n${1}`, String.fromCodePoint(127793), structuredClone(new Map([["a", { b: 1 }]])).get("a"),
  ];
}

class Described {
  writable = true;
  enumerable = true;
  configurable = true;
  get value() { return 8; }
}
export function changes() {
  // An argument that changes the list as it becomes a number.
  const moved = (run, value, change) => { const list = [1, 2, 3, 4, 5]; return [run(list, { valueOf() { change(list); return value; } }), list]; };
  const edits = [(list) => { list.length = 2; }, (list) => { list.push(6, 7); }, (list) => { list[0] = "new"; }, (list) => { list.length = 0; }];
  const runs = [(list, at) => list.toSpliced(at, 1), (list, at) => list.toSpliced(1, at, "x"), (list, at) => list.with(at, "x"), (list, at) => list.at(at), (list, at) => list.includes(3, at), (list, at) => list.indexOf(3, at)];
  // A reviver that changes what holds the value.
  const seen = [];
  const revived = (source, run) => { try { return JSON.stringify(JSON.parse(source, run)); } catch (error) { return error.name; } };
  const revivers = [
    revived('{"a":1,"b":2,"c":3}', function (key, item) { if (key === "a") { this.b = [9, { d: 1 }]; delete this.c; } seen.push([key, item === undefined]); return item; }),
    revived('{"a":1,"b":{"c":2}}', function (key, item) { if (key === "a") this.b = 5; return item; }),
    revived('[1,[2,3],4]', function (key, item) { if (key === "0" && this.length === 3) { this[1] = "x"; this[2] = { y: 1 }; } return typeof item === "number" ? item + 1 : item; }),
    revived('[1,2,3]', function (key, item) { if (key === "0") this.push(9); return item; }),
    revived('{"a":1,"b":2}', function (key, item) { if (key === "a") Object.freeze(this); return key === "b" ? 3 : item; }),
    revived('{"a":1,"b":2}', function (key, item) { if (key === "a") this.b = new Map([[1, 2]]); return item instanceof Map ? item.size : item; }),
    revived('{"a":1}', function (key, item) { this.z = 1; return item; }), revived('{"__proto__":1,"a":2}', (key, item) => item),
  ];
  const kinds = (value) => Object.entries(value);
  const defined = (target, given) => said(() => { const made = Object.defineProperties(target, given); return [made === target, kinds(made)]; });
  const full = { writable: true, enumerable: true, configurable: true };
  const order = [];
  const read = Object.defineProperty(Object.defineProperty({ ...full }, "value", { get() { order.push("value"); return 7; } }), "enumerable", { get() { order.push("enumerable"); return true; } });
  delete read.missing;
  const early = {};
  const late = said(() => Object.defineProperties(early, { a: { value: 1, ...full }, b: 5 }));
  const hidden = Object.defineProperty({ a: { value: 1, ...full } }, "b", { value: { value: 2, ...full }, writable: true, configurable: true });
  const inherited = new Described();
  const definitions = [
    [5, "a", null, undefined, true].map((target) => said(() => Object.defineProperties(target, {}))), defined({}, null), defined({}, { a: { value: 1, ...full }, b: { value: 2, ...full } }), defined({ a: 0 }, { a: read }), order,
    late, kinds(early), defined({}, hidden), defined({}, { a: inherited }), defined({}, { a: null }), defined({}, { a: { get: 5 } }), defined({}, { a: { get: null } }), defined({}, { a: { get() { return 1; }, value: 1 } }),
    said(() => { const made = Object.defineProperties({}, { a: { get() { return 4; }, enumerable: false } }); return [made.a, kinds(made)]; }),
  ];
  const log = [];
  const source = { [Symbol.iterator]() { let at = 0; return { next: () => { log.push("next"); return { value: at++, done: false }; }, return() { log.push("return"); return {}; } }; } };
  const helper = (make) => { const made = make([1, 2, 3].values()); const out = [said(() => made.next()), said(() => made.return()), said(() => made.return(5)), said(() => made.next()), said(() => made.toArray())]; return out; };
  const under = [1, 2, 3].values();
  const outer = under.map((value) => value).filter(() => true);
  const helpers = [
    helper((list) => list.map((value) => value * 2)), helper((list) => list.filter(() => true)), helper((list) => list.take(2)), helper((list) => list.drop(1)), helper((list) => list.flatMap((value) => [value, value])), helper((list) => list.flatMap(() => source)), log,
    said(() => [1].values().map((value) => value).return()), outer.return(), under.next(), outer.next(), typeof [1].values().return, typeof [1].values().take(1).return, typeof new Map().keys().return, said(() => new Set([1]).values().return()),
    said(() => { let self; self = [1, 2].values().map(() => self.next()); return self.next(); }), said(() => { let self; self = [1, 2].values().map(() => self.return()); return self.next(); }),
  ];
  const newer = [[new Map(), "getOrInsert"], [new Map(), "getOrInsertComputed"], [new Date(0), "toTemporalInstant"], [Math, "f16round"]].map(([value, name]) => [typeof value[name], value[name]?.(1) ?? "none", name in value]);
  const own = (value, names) => names.map((name) => value[name].length);
  const lengths = [
    Math.max.length, Math.floor.length, own(Math, ["max", "min", "abs", "atan2", "imul", "random"]), own([], ["push", "slice", "splice", "map", "reduce", "concat", "flat"]), own("", ["slice", "padStart", "concat", "replace", "trim"]),
    own(/a/, ["test", "exec"]), own(new Set(), ["add", "union"]), own(new Map(), ["set", "get"]), own(1.5, ["toFixed"]), own(new Date(0), ["getTime"]), own([].values(), ["map", "take", "next"]),
  ];
  return [edits.map((change) => runs.map((run) => moved(run, 1, change))), revivers, seen, definitions, helpers, lengths, newer, Math.max.bind(null, 1).length];
}
