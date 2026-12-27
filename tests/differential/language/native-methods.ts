// Built-in methods of text, numbers, arrays, sets and iterators, and static functions, that checked JavaScript
// calls through SpacePress's dispatch. Every action runs under Node and as compiled PHP; the JSON results must
// be byte-identical, errors included.
import { defineConfig, mutation } from "spacepress";
import { arrays, asyncLists, casing, changes, functions, iterators, json, matches, numbers, objects, positions, radixes, searches, sets, setLikes, text } from "./native-methods-helpers.mjs";

export const matchesAll = mutation({}, () => matches());
export const searchesText = mutation({}, () => searches());
export const startsInsidePairs = mutation({}, () => positions());
export const readsText = mutation({}, () => text());
export const changesCase = mutation({}, () => casing());
export const writesNumbers = mutation({}, () => numbers());
export const writesRadixes = mutation({}, () => radixes());
export const changesArrays = mutation({}, () => arrays());
export const combinesSets = mutation({}, () => sets());
export const combinesSetLikes = mutation({}, () => setLikes());
export const stepsIterators = mutation({}, () => iterators());
export const readsObjects = mutation({}, () => objects());
export const readsFunctions = mutation({}, () => functions());
export const writesJson = mutation({}, () => json());
export const waitsForLists = mutation({}, () => asyncLists());
export const changesWhatItReads = mutation({}, () => changes());
export const typed = mutation({}, () => {
  const word = "  a🌱İ ";
  return [word.trimLeft(), word.trimRight(), "TITLE".toLocaleLowerCase("tr"), "title".toLocaleUpperCase(), word.codePointAt(3) ?? -1, word.codePointAt(99) ?? -1, (1.255).toPrecision(3), (0).toExponential(), (12345.678).toExponential(2)];
});

export default defineConfig({ name: "language-native-methods" });
