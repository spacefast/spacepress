import { defineConfig } from "astro/config";

const out = process.env.ASTRO_TEST_OUT;
export default defineConfig({
  output: "static",
  ...(out ? { outDir: `${out}/dist`, cacheDir: `${out}/cache` } : {}),
  vite: { cacheDir: out ? `${out}/vite` : undefined },
});
