// Request input that a type assertion or a parsed JSON field types as a function: PHP must refuse
// the string, never call the PHP function it names (tests/compiler.rs,
// a_string_from_input_is_never_called_as_a_php_function). `ok` keeps compiled closures working.
import { defineConfig, action, text } from "zero";

type Mapper = (v: string) => string;
const asMapper = (value: string) => value as unknown as Mapper;
function apply(f: Mapper, value: string): string {
  return f(value);
}
const exclaim = (v: string) => `${v}!`;

export default defineConfig({
  actions: {
    map: action({ input: { fn: text().notNull() }, access: "anyone", handler: async (input) => ["abc", "xyz"].map(asMapper(input.fn)) }),
    filter: action({ input: { fn: text().notNull() }, access: "anyone", handler: async (input) => ["abc", ""].filter(input.fn as unknown as (v: string) => boolean) }),
    find: action({ input: { fn: text().notNull() }, access: "anyone", handler: async (input) => ["abc"].find(input.fn as unknown as (v: string) => boolean) ?? null }),
    some: action({ input: { fn: text().notNull() }, access: "anyone", handler: async (input) => ["abc"].some(input.fn as unknown as (v: string) => boolean) }),
    flatMap: action({ input: { fn: text().notNull() }, access: "anyone", handler: async (input) => ["abc"].flatMap(input.fn as unknown as (v: string) => string[]) }),
    reduce: action({ input: { fn: text().notNull() }, access: "anyone", handler: async (input) => ["abc", "xyz"].reduce(input.fn as unknown as (a: string, v: string) => string, "") }),
    replace: action({ input: { fn: text().notNull() }, access: "anyone", handler: async (input) => "abc".replace("b", input.fn as unknown as (m: string) => string) }),
    from: action({ input: { fn: text().notNull() }, access: "anyone", handler: async (input) => Array.from(["1"], input.fn as unknown as (v: string, i: number) => string).join("") }),
    range: action({ input: { fn: text().notNull() }, access: "anyone", handler: async (input) => Array.from({ length: 2 }, input.fn as unknown as (v: undefined, i: number) => string) }),
    passed: action({ input: { fn: text().notNull() }, access: "anyone", handler: async (input) => apply(input.fn as unknown as Mapper, "abc") }),
    call: action({ input: { fn: text().notNull(), arg: text().notNull() }, access: "anyone", handler: async (input) => (input.fn as unknown as Mapper)(input.arg) }),
    field: action({
      input: { body: text().notNull() },
      access: "anyone",
      handler: async (input) => {
        const parsed = JSON.parse(input.body) as { fn: Mapper };
        return parsed.fn("abc");
      },
    }),
    json: action({
      input: { body: text().notNull() },
      access: "anyone",
      handler: async (input) => {
        const parsed = JSON.parse(input.body) as { fn: Mapper };
        return ["abc", "xyz"].map(parsed.fn);
      },
    }),
    ok: action({
      input: {},
      access: "anyone",
      handler: async () => {
        const holder: { fn: Mapper } = { fn: exclaim };
        return [["a"].map(exclaim), apply(exclaim, "b"), holder.fn("c"), "d".replace("d", exclaim), Array.from(["e"], exclaim)];
      },
    }),
  },
});
