import { mutation } from "spacepress";
import { expectType } from "./inference";

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

async function double(n: number): Promise<number> {
  return n * 2;
}

export const promiseCombinators = mutation({}, async () => {
  const pair = await Promise.all([double(2), Promise.resolve("ok")]);
  expectType<Equal<typeof pair, [number, string]>>();

  const mapped = await Promise.all([1, 2, 3].map(async (n) => double(n)));
  expectType<Equal<typeof mapped, number[]>>();

  const settled = await Promise.allSettled([double(1), Promise.reject(new Error("boom"))]);
  expectType<Equal<typeof settled[0], PromiseSettledResult<number>>>();

  const raced = await Promise.race([double(1), Promise.resolve("fast")]);
  expectType<Equal<typeof raced, number | string>>();

  const anyVal = await Promise.any([Promise.reject("a"), double(5)]);
  expectType<Equal<typeof anyVal, number>>();

  const { promise, resolve } = Promise.withResolvers<string>();
  resolve("done");
  const resolved = await promise;
  expectType<Equal<typeof resolved, string>>();

  return { pair, mapped, raced, anyVal, resolved };
});
