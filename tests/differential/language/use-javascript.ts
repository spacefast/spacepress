// `"use javascript"`: a TypeScript file whose types are only notes. Its code runs as JavaScript does: values without
// a type, reads of any property, functions as constructors and what packages do with prototypes. Every action
// runs under Node and as compiled PHP; the JSON results must be byte-identical.
import { defineConfig, mutation } from "spacepress";
import { builtins, errors, objects, patterns, values } from "./use-javascript-helpers.mts";

export const readsValues = mutation({}, () => values());
export const makesObjects = mutation({}, () => objects());
export const callsBuiltins = mutation({}, () => builtins());
export const matchesPatterns = mutation({}, () => patterns());
export const throwsErrors = mutation({}, () => errors());

export default defineConfig({ name: "language-use-javascript" });
