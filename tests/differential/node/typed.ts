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

// RFC 6238: the counter is a 64-bit big-endian BigInt.
export const typedOneTimeCode = mutation({}, () => {
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(Math.floor(1111111109 / 30)));
  const mac = createHmac("sha1", "12345678901234567890").update(counter).digest();
  const at = (mac.readUInt8(19) as number) & 0xf;
  return ((mac.readUInt32BE(at) as number) & 0x7fffffff) % 100000000;
});

// UUIDv7: a 48-bit millisecond timestamp.
export const typedTimestampId = mutation({}, () => {
  const id = Buffer.alloc(16, 1);
  const end = id.writeUIntBE(1766518000000, 0, 6) as number;
  return [end, id.toString("hex") as string, id.readUIntBE(0, 6) as number];
});

export const typedWebCrypto = mutation({}, async () => {
  const data: Uint8Array = new TextEncoder().encode("payload");
  const digest: ArrayBuffer = await crypto.subtle.digest("SHA-256", data);
  const view: Uint8Array = new Uint8Array(8);
  const same = crypto.getRandomValues(view) === view;
  return [Buffer.from(digest).toString("hex") as string, same, typeof crypto];
});

export const typedTypePredicates = mutation({}, () => {
  const bytes: Uint8Array = new Uint8Array(2);
  const text: unknown = JSON.parse("{}");
  return [
    types.isUint8Array(bytes), util.types.isInt8Array(bytes), types.isAnyArrayBuffer(new ArrayBuffer(1)), types.isWeakMap(text),
    // SpacePress has no isAsyncFunction, so a guarded call must build and take the other branch.
    typeof types.isAsyncFunction === "function" ? types.isAsyncFunction(() => 1) : false,
  ];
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

// A literal algorithm that can't work is a build warning: these paths handle it themselves.
export const typedUnavailableDigests = mutation({}, () => {
  const digest = (legacy: boolean): string => {
    if (legacy) return createHash("sha265").update("a").update("b").digest("hex") as string;
    return createHash("sha256").update("a").digest("hex");
  };
  const caught = (run: () => string): string => {
    try { return run(); } catch { return "fallback"; }
  };
  return [
    digest(process.env.SPACEPRESS_LEGACY_DIGEST === "1"), caught(() => digest(true)),
    caught(() => createHash("sha265").update("a").digest("hex")),
    caught(() => String(nodeCrypto.createHmac("sha265", "key"))),
  ];
});
