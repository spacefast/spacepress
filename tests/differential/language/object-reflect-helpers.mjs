// Untyped JavaScript for tests/differential/language/object-reflect.ts: Object.assign,
// Reflect.ownKeys and Object.prototype.toString.call through SpacePress's checked JavaScript dispatch.

const BRAND = Symbol.for("object-reflect.brand");

export function freeze(value) {
  return Object.freeze(value);
}

export function editNestedFrozen(value) {
  const frozen = Object.freeze(value);
  frozen.inner.count = "changed";
}

function throwsTypeError(write) {
  try {
    write();
    return false;
  } catch (error) {
    return error instanceof TypeError;
  }
}

export function freezes() {
  const object = { count: 1, nested: { value: 2 }, [BRAND]: 3, zero: -0 };
  const frozen = freeze(object);
  const rejected = [
    () => { object.count = 2; },
    () => { object.added = 4; },
    () => { object[BRAND] = 4; },
    () => { object[Symbol("new")] = 4; },
    () => { delete object.count; },
    () => { delete object[BRAND]; },
    () => Object.assign(object, { count: 2 }),
    () => Object.defineProperty(object, "count", { value: 2 }),
    () => Object.defineProperty(object, BRAND, { configurable: true }),
    () => Object.defineProperty(object, "zero", { value: 0 }),
  ].map(throwsTypeError);
  const sameDescriptors = Object.defineProperty(object, "count", { value: 1 }) === object &&
    Object.defineProperty(object, BRAND, { value: 3 }) === object;
  object.nested.value = 4;
  const copy = { ...object };
  copy.count = 5;
  const dictionary = freeze({ __proto__: null, count: 6 });
  return {
    identity: frozen === object && freeze(frozen) === frozen,
    rejected,
    sameDescriptors,
    missing: delete object.missing && delete object[Symbol("missing")],
    values: [object.count, object[BRAND], object.nested.value, copy.count],
    primitives: [freeze(null) === null, freeze(1) === 1, Object.freeze() === undefined],
    dictionary: throwsTypeError(() => { dictionary.count = 7; }),
  };
}

export function assigns() {
  const target = { b: 1, a: 2 };
  const returned = Object.assign(target, { c: 3, a: 9 }, null, undefined, { d: 4 });
  const merged = Object.assign({}, { x: 1 }, { y: 2 }, { x: 3 });
  const numbered = Object.assign({ z: 0 }, { 2: "two", 1: "one", k: "k" });
  const withSymbol = Object.assign({}, { [BRAND]: true, plain: 1 });
  const fromArray = Object.assign({}, ["p", "q"]);
  const intoArray = Object.assign([1, 2], { 1: "b", extra: "e" });
  const copied = { nested: { deep: 1 } };
  const shallow = Object.assign({}, copied);
  shallow.nested.deep = 2;
  let error;
  try {
    Object.assign(null, { a: 1 });
  } catch (e) {
    error = e.name;
  }
  return {
    returnsTarget: returned === target,
    target,
    keyOrder: Object.keys(target),
    merged,
    numbered: Object.keys(numbered),
    withSymbol: [withSymbol[BRAND], withSymbol.plain],
    fromArray,
    intoArray: [intoArray[0], intoArray[1], intoArray.extra, intoArray.length],
    shallowShares: copied.nested.deep,
    nullTarget: error,
  };
}

export function ownKeys() {
  const o = { b: 1, 2: "two", a: 2, 1: "one" };
  o[BRAND] = "brand";
  const plugin = { list: () => 1, get: () => 2 };
  // files-sdk's plugin surface check: every own key of the surface, strings then symbols.
  const seen = [];
  for (const key of Reflect.ownKeys(plugin)) {
    if (key === "then") throw new Error("then");
    seen.push(String(key));
  }
  return {
    object: Reflect.ownKeys(o).map((k) => (typeof k === "symbol" ? k.description : k)),
    array: Reflect.ownKeys(["x", "y"]),
    empty: Reflect.ownKeys({}),
    plugin: seen,
  };
}

var toStringOf = Object.prototype.toString;
const local = (toStringOf) => toStringOf.call("own");

export function tags() {
  const values = [/x/, [], {}, null, undefined, "s", 1, true, new Map(), new Set(), new Date(0), () => 1, new Error("e"), Symbol("t")];
  // safe-regex2's check, exactly: Object.prototype.toString.call(x) === '[object RegExp]'
  const isRegExp = (x) => Object.prototype.toString.call(x) === "[object RegExp]";
  return { tags: values.map((v) => Object.prototype.toString.call(v)), isRegExp: [isRegExp(/a/), isRegExp("a"), isRegExp({})], kept: values.map((v) => toStringOf.call(v)), tagged: [{ [Symbol.toStringTag]: "Zed" }, { [Symbol.toStringTag]: 1 }].map((v) => [toStringOf.call(v), String(v)]), local: local({ call: (v) => v }), encoded: ["é &", 1.5, true, null, undefined, [1, "/"], { toString: () => "a b" }].map((v) => encodeURIComponent(v)), decoded: ["%20", 5].map((v) => decodeURIComponent(v)) };
}

class Methods {
  async later() { await 1; }
  *each() { yield 1; }
  static async made() { return 1; }
}
async function later() { await 1; }
async function now() { return 1; }
function* each() { yield 1; }
async function* eachLater() { yield 1; }
/** One of every kind of built-in value the runtime makes, by name. */
export function builtInTags() {
  const seen = {};
  const readable = new ReadableStream({ start(controller) { seen.readableController = controller; } });
  const writable = new WritableStream({ start(controller) { seen.writableController = controller; } });
  const transform = new TransformStream({ start(controller) { seen.transformController = controller; } });
  const abort = new AbortController();
  const form = new FormData();
  const url = new URL("https://a.test/?q=1");
  const timer = setTimeout(() => {}, 0);
  clearTimeout(timer);
  let clone;
  try { structuredClone(() => 1); } catch (error) { clone = error; }
  const bytes = new Uint8Array(2);
  Object.assign(seen, {
    readable, writable, transform, transformReadable: transform.readable, tee: readable.tee()[0], reader: new ReadableStream().getReader(), writer: writable.getWriter(), values: new ReadableStream().values(),
    promise: Promise.resolve(1), all: Promise.all([]), bigint: 1n, generator: each(), asyncGenerator: eachLater(), result: each().next(),
    later, now, each, eachLater, arrow: () => 1, asyncArrow: async () => { await 1; }, method: { m() { return 1; } }.m, classMethod: new Methods().later, classGenerator: new Methods().each, staticMethod: Methods.made, class: Methods, instance: new Methods(),
    map: new Map(), set: new Set(), weakMap: new WeakMap(), weakSet: new WeakSet(), mapKeys: new Map().keys(), setValues: new Set().values(), arrayEntries: [].entries(), date: new Date(0), regexp: /x/, symbol: Symbol("s"),
    error: new Error("e"), typeError: new TypeError("e"), clone, reason: AbortSignal.abort().reason,
    abort, signal: abort.signal, abortSignal: AbortSignal, math: Math, number: new Intl.NumberFormat("en"), dates: new Intl.DateTimeFormat("en"), collator: new Intl.Collator("en"),
    url, query: url.searchParams, queryKeys: url.searchParams.keys(), form, formKeys: form.keys(), headers: new Headers(), response: new Response("a"), empty: new Response(null).body,
    buffer: bytes.buffer, bytes, view: new DataView(bytes.buffer), floats: new Float64Array(1), encoder: new TextEncoder(), decoder: new TextDecoder(), blob: new Blob(["a"]), file: new File(["a"], "a.txt"), crypto: globalThis.crypto, timer,
    args: (function (value) { return arguments; })(1),
  });
  const text = ["readable", "writable", "transform", "promise", "generator", "asyncGenerator", "reader", "response", "headers", "blob", "abort"];
  // A stream's parts inherit the tag from their class.
  const parts = [seen.reader, seen.writer, seen.readableController, seen.writableController, seen.transformController];
  const inherited = parts.map((part) => [Object.hasOwn(part, Symbol.toStringTag), Symbol.toStringTag in part, part[Symbol.toStringTag], Object.keys({ ...part }).includes("Symbol(Symbol.toStringTag)")]);
  return { inherited, tags: Object.keys(seen).map((name) => [name, toStringOf.call(seen[name])]), text: text.map((name) => String(seen[name])) };
}

class PrototypeBase {}
class PrototypeChild extends PrototypeBase {}

function isPlainObject(value) {
  if (typeof value !== "object" || value === null || Object.prototype.toString.call(value) !== "[object Object]") {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  if (prototype === null) return true;
  let root = value;
  while (Object.getPrototypeOf(root) !== null) root = Object.getPrototypeOf(root);
  return prototype === root;
}

function prototypeError(value) {
  try {
    Object.getPrototypeOf(value);
  } catch (error) {
    return error.name;
  }
}

export function prototypes() {
  const plain = {};
  const dictionary = { __proto__: null };
  const child = new PrototypeChild();
  const objectPrototype = Object.getPrototypeOf(plain);
  return {
    plain: objectPrototype === Object.getPrototypeOf({ x: 1 }) && objectPrototype === Object.prototype,
    nulls: [Object.getPrototypeOf(objectPrototype) === null, Object.getPrototypeOf(dictionary) === null],
    child: Object.getPrototypeOf(child) === PrototypeChild.prototype,
    parent: Object.getPrototypeOf(PrototypeChild.prototype) === PrototypeBase.prototype,
    root: Object.getPrototypeOf(PrototypeBase.prototype) === objectPrototype,
    classifications: [plain, dictionary, child, [], null].map(isPlainObject),
    nullishErrors: [prototypeError(null), prototypeError(undefined)],
  };
}
