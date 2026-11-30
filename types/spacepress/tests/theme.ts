// `defineConfig({ theme })`: what the build reads into the site's theme.
import { defineConfig } from "spacepress";
import type { ThemeConfig } from "spacepress";

defineConfig({
  theme: {
    preset: "indigo",
    primary: "#4f46e5",
    accent: "oklch(0.97 0 0)",
    radius: "md",
    dark: "auto",
    fonts: { sans: "Inter, sans-serif", heading: "Fraunces, serif", mono: "JetBrains Mono, monospace" },
    tokens: { sidebar: "#fafafa" },
  },
});
defineConfig({ theme: { radius: "6px", dark: true } });
defineConfig({ theme: {} });
defineConfig({});

const minimal: ThemeConfig = { preset: "zinc" };
defineConfig({ theme: minimal });

// @ts-expect-error `purple` is not a preset
defineConfig({ theme: { preset: "purple" } });
// @ts-expect-error `dim` is not a dark mode
defineConfig({ theme: { dark: "dim" } });
// @ts-expect-error `serif` is not a font slot
defineConfig({ theme: { fonts: { serif: "Georgia" } } });
// @ts-expect-error token values are CSS strings
defineConfig({ theme: { tokens: { sidebar: 1 } } });
