// Node built-ins used from typed TypeScript, run once in Node and once as the generated PHP
// (tests/compiler_contracts.rs `node_modules_typed_use_matches_node`). Module values are checked
// JavaScript values; `as string` and `as number` check and narrow them.
import { defineConfig, mutation } from "spacepress";
import { createHash, createHmac, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import * as nodeCrypto from "node:crypto";
import { isAscii, isUtf8 } from "node:buffer";
import util, { types } from "node:util";

function signature(body: string): string {
  return createHmac("sha256", "key").update(Buffer.from(body)).digest().toString("base64") as string;
}

export const typedHashes = mutation({}, () => {
  const hex = createHash("sha256").update("a").update(Buffer.from("b")).digest("hex") as string;
  const h = createHmac("sha256", "k");
  h.update("x");
  const b64 = h.digest().toString("base64") as string;
  const n = (randomBytes(16) as Uint8Array).length as number;
  const viaNs = nodeCrypto.createHash("md5").update("").digest("base64url") as string;
  const sig: string = signature("payload");
  return [hex, b64, n, viaNs, sig, hex.length + sig.length];
});

export const typedBuffers = mutation({}, () => {
  const body: Buffer = Buffer.from("héllo wörld");
  const copy = Buffer.alloc(body.length as number);
  body.copy(copy);
  const joined = Buffer.concat([body, Buffer.from([0x21])]);
  const bytes: Uint8Array = new TextEncoder().encode("ok");
  const decoded = new TextDecoder().decode(Buffer.from(bytes)) as string;
  return [
    joined.toString("base64") as string,
    copy.equals(body) as boolean,
    Buffer.byteLength("é😀") as number,
    Buffer.isBuffer(joined) as boolean,
    isUtf8(joined), isAscii(joined),
    decoded,
    JSON.stringify({ b: Buffer.from("ab") }),
    String(Buffer.from("x")),
  ];
});

export const typedScalarResults = mutation({}, () => {
  const digest: string = nodeCrypto.createHash("sha256").update("a").update("b").digest("hex");
  const random: string = randomBytes(8).toString("hex");
  const uuid: string = randomUUID();
  const equal: boolean = timingSafeEqual(Buffer.from("a"), Buffer.from("a"));
  const length: number = Buffer.byteLength("é");
  return [digest, random.length, uuid.length, equal, length];
});

export const typedWebCrypto = mutation({}, async () => {
  const data: Uint8Array = new TextEncoder().encode("payload");
  const digest: ArrayBuffer = await crypto.subtle.digest("SHA-256", data);
  const view: Uint8Array = new Uint8Array(8);
  const same = crypto.getRandomValues(view) === view;
  return [Buffer.from(digest).toString("hex") as string, same, typeof crypto];
});

export const typedTypePredicates = mutation({}, () => {
  const seen: number[] = [];
  const next = (): number => seen.push(seen.length);
  const text: unknown = JSON.parse("{}");
  const bytes: Uint8Array = new Uint8Array(2);
  let caught: unknown = null;
  try { throw new TypeError("no"); } catch (error) { caught = error; }
  const yes: boolean[] = [
    types.isDate(new Date(0)), util.types.isMap(new Map<string, number>([["a", 1]])), types.isSet(new Set<number>([1])),
    types.isRegExp(/a/), types.isPromise(Promise.resolve(1)), types.isNativeError(caught),
    types.isUint8Array(bytes), types.isTypedArray(bytes), types.isArrayBufferView(bytes), types.isAnyArrayBuffer(new ArrayBuffer(1)),
  ];
  const no: boolean[] = [
    types.isDate(0), types.isMap(text), types.isWeakMap(text), types.isWeakSet(text), types.isInt8Array(bytes),
    types.isFloat64Array(bytes), types.isAnyArrayBuffer(bytes), types.isProxy(next()), types.isBoxedPrimitive("a"),
  ];
  const some = new Map<string, number>([["a", 1]]);
  const chosen: boolean[] = [
    types.isMap(yes[0] ? some : null), types.isMap(yes[0] ? null : some), types.isMap(yes[0] && text), !types.isMap(some),
  ];
  return { yes, no, chosen, evaluated: seen.length };
});

export const typedConditionalChecks = mutation({}, () => {
  const on = randomBytes(1).length > 0;
  const list = [1];
  const pending = Promise.resolve(1);
  return [
    Array.isArray(on ? list : null), Array.isArray(on ? null : list),
    (on ? pending : null) instanceof Promise, (on ? null : pending) instanceof Promise,
  ];
});

export default defineConfig({ name: "node-typed" });
