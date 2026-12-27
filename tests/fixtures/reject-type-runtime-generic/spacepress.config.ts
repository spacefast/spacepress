import { defineConfig, mutation } from "spacepress";
export const example = mutation({}, () => {
  function identity<T>(value: T): T { return value; }
  return identity(1);
});

export default defineConfig({});
