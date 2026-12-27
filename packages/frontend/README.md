# SpacePress frontend builds

This package builds browser modules and Tailwind styles for SpacePress pages
with Vite, Rolldown and Tailwind. SpacePress ships the resulting assets with
the app plugin and WordPress serves them.

The `spacepress` compiler carries this package: there is nothing to install.
The first build on a machine installs its pinned Vite, Rolldown and Tailwind
from this package's lockfile into `~/.cache/sp/frontend/<hash>`
(`SP_FRONTEND_CACHE` picks another directory). That needs Node.js 22.23.4 or
newer (this package's `engines.node`) and npm on the machine that builds. The
install ignores the user's and any enclosing project's npm settings and
workspaces, and takes the registry and proxy from the environment. It is
checked by loading it once, then kept per platform, readable and writable by
your user only. A build refuses a cache entry that belongs to someone else or
that other users can write. Nothing is written into the project's
`node_modules`.
The project installs only what its browser code imports: React, Motion, Radix
and so on.

## Import a browser module from a page or layout

```tsx
// sp/app/page.tsx
import "./home.client.ts";

export default function Page() {
  return <h1>Home</h1>;
}
```

```ts
// sp/app/home.client.ts
import "./home.css";
document.documentElement.dataset.interactive = "ready";
```

Use a relative side-effect import ending in `.client.ts` or `.client.tsx`.
SpacePress discovers the entry from the import and attaches the scripts,
stylesheets and module preloads to the route. An import in a layout applies
to each page it wraps. Vite follows the browser module's imports, including
npm packages and dynamic imports.

If a Node build script calls `buildFrontend`, run it first. SpacePress keeps
the script's entries and framework settings when a page adds or removes an
import. A module named by the script and imported by a page shares one
launcher. When the project declares `browser` in its config, those entries
take precedence over the Node script's recorded settings.

Keep `public/spacepress-assets/` and
`sp/_generated/frontend.ts` out of Git. If you transfer a prebuilt project,
copy both outputs in full, including `.spacepress-immutable.json`. SpacePress
uses this record to check that lazy imports travel with their launchers.

## Configure named entries and Tailwind

For a named entry or page stylesheets that use Tailwind, enable the frontend
build in `spacepress.config.ts`.

```ts
import { defineConfig } from "spacepress";

export default defineConfig({ name: "site", browser: true });
```

`browser: true` builds `browser/index.ts`. Name entries to build several:
`browser: { site: "browser/site.tsx", hero: "browser/hero.tsx" }`. Write the
value out literally: the build reads it before it compiles anything.

`spacepress build`, `dev`, `push` and `export` build the entries and
stylesheets first. `spacepress frontend` runs that step alone, for example so
the editor sees `sp/_generated/frontend.ts` before the first build.

A project from before the compiler shipped this package turned it on by
listing `@spacepress/frontend` in its `package.json`. That still works.

## Import Tailwind from a page or layout

Put a plain stylesheet next to a page or layout.

```css
/* sp/app/site.css */
@import "tailwindcss" source("../");
```

```tsx
// sp/app/page.tsx
import "./site.css";

export default function Page() {
  return <h1 className="text-4xl font-semibold">My site</h1>;
}
```

Tailwind comes with the build unless the project installs its own. The
compiler finds the stylesheets through the page and layout import graph, so
each route links the styles it reaches. CSS modules keep their existing class
names and compiler behavior.

Native `spacepress sources` and `spacepress push` prepare the same assets
before capture. The resulting source capture can compile on a host without
Node.js. Keep `public/spacepress-styles/` and
`sp/_generated/frontend-styles.json` out of Git.

## Build a browser entry

```ts
// browser/index.ts
import "./site.css";
```

```css
/* browser/site.css */
@import "tailwindcss" source(none);
@source "../sp/app";
@source "../sp/components";
```

Add the generated metadata to the page or layout that needs the assets.

```tsx
// sp/app/page.tsx
import { frontend } from "../_generated/frontend";

export const metadata = frontend.main;

export default function Page() {
  return <h1 className="text-4xl font-semibold">My site</h1>;
}
```

Keep `public/spacepress-assets/` and `sp/_generated/frontend.ts` out of Git:
every build writes them again, and a deployment's source capture includes
them. The build only replaces a `public/spacepress-assets/` directory it
generated.

Browser modules can use npm dependencies installed in the project, `@/` imports
rooted at `src/` (or, in an imported app with `reactApp`, at the project's root when
`paths` in `tsconfig.json` says `"@/*": ["./*"]`), and `import.meta.env.PUBLIC_*`. JSX entries use the automatic
JSX transform. Install React and React DOM when an entry uses React.

## Server-render a React island and hydrate it

Split an island into a pure view and the behaviour around it. The view is a
server component inside SpacePress's TSX subset: props in, markup out, no hooks
and no event handlers. The page imports it, so PHP prints the first frame. The
browser entry imports the same file and hydrates that markup with React.

```ts
// spacepress.config.ts
import { defineConfig } from "spacepress";

export default defineConfig({ name: "site", browser: { counter: "browser/counter.tsx" } });
```

```tsx
// sp/components/Counter.view.tsx
export function CounterView({ label, count }: { label: string; count: number }) {
  return (
    <p className="counter">
      {`${label}: `}
      <span>{count}</span>
      <button type="button">Add one</button>
    </p>
  );
}
```

```tsx
// sp/app/page.tsx
import { frontend } from "../_generated/frontend";
import { CounterView } from "../components/Counter.view";

export const metadata = frontend.counter;

export default function Page() {
  return <div id="counter"><CounterView label="Visits" count={1} /></div>;
}
```

```tsx
// browser/counter.tsx
import { useEffect, useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { CounterView } from "../sp/components/Counter.view";

const root = document.getElementById("counter")!;
function Counter() {
  const [count, setCount] = useState(1);
  useEffect(() => {
    const click = (e: Event) => (e.target as Element).closest("button") && setCount((n) => n + 1);
    root.addEventListener("click", click);
    return () => root.removeEventListener("click", click);
  }, []);
  return <CounterView label="Visits" count={count} />;
}
hydrateRoot(root, <Counter />);
```

PHP prints what React's `renderToStaticMarkup` prints, byte for byte, but
without the `<!-- -->` markers React's own server render puts between adjacent
text nodes. So never put two pieces of text side by side in a view: write
`` {`${label}: `} ``, not `{label}: `. Otherwise React reports a hydration
mismatch and renders the island again on the client.
`tests/fixtures/react-islands` is a working example. Its test checks the
markup against React and the hydration in Chromium.

## Build separate entries

Name each entry in `browser` when different pages need different bundles.

```ts
import { defineConfig } from "spacepress";

export default defineConfig({
  name: "site",
  browser: { site: "browser/site.css", search: "browser/search.tsx" },
});
```

A CSS entry emits stylesheet metadata. A JavaScript entry emits a launcher,
module preloads for the hashed entry and its static JavaScript dependencies,
and the styles reachable through static imports. Dynamic imports still load
on demand. Each page can select entries in its
`metadata`. A layout's entries load on every page it wraps.

Native server components compile to PHP. React components run when the
browser entry mounts or hydrates them (see above).

## Edit React browser components

Start `spacepress dev`
and open a WordPress page that uses one of those entries. Saving a React component
updates the open page through Vite Fast Refresh. Compatible edits preserve React
state, such as the value of a counter. Run the frontend build again when you
change the entry list or framework options, then restart `spacepress dev`.

While Vite serves a fixed set of configured entries, `spacepress dev` leaves
`public/spacepress-assets/` untouched. Page imports can change that set during
a session, so development builds refresh their launchers.
`spacepress build`, `spacepress push` and
`spacepress export` build the entries again before they read `public/`, with the
entry list and framework options of the last frontend build
(`.sp/frontend-dev.json`), so they never ship a bundle from before your edits.
An entry whose source file you deleted is left out, and a record with no entry
left is removed. A project with `browser` in its config builds its entries on every build, so a
fresh checkout needs nothing first. `spacepress check`
compiles a fresh checkout before any frontend build; `spacepress build` and
`spacepress export` build the imported stylesheets first.

### Open the dev site from another machine

For direct access, run `spacepress dev --host 10.0.0.24` with this
machine's address on a trusted network. Anyone who can reach that address
can administer the dev site. With HTTP, the browser reaches Vite directly.

For a reverse proxy, pass its public address to WordPress with
`spacepress dev --url https://box.example.ts.net:8443`. Configure the proxy
to send WordPress requests to the local Studio address printed at startup,
including that address in the upstream `Host` header (for example,
`localhost:8787`). Studio 2.7 rejects a forwarded public hostname.
If your proxy preserves the public `Host`, combine `--url` with `--host`
and point the proxy at that listener instead.

For Fast Refresh, route `/__sp_vite/` including WebSocket upgrades to Vite,
preserving the path. Without that route, `spacepress dev` prints Vite's port
and rebuilds the browser bundle on each save. Reload the page to see the
edit. Vite keeps the same port across restarts.

## Mix UI frameworks in browser entries

React JSX works by default. To use Preact or Vue, install this package in
the project (`npm pack ./packages/frontend` from this repository) and call
`buildFrontend` from the project's build script. Set project-relative include
globs for Preact JSX and enable Vue to import `.vue` single-file components.
React and Preact keep their own runtime imports. Vue uses the compiler
from the project's Vue 3 package.

```js
import { buildFrontend } from "@spacepress/frontend";

await buildFrontend({
  frameworks: {
    preact: ["browser/preact/**/*.{jsx,tsx}"],
    vue: true,
  },
});
```

Use the framework runtimes your browser entry imports in the app's dependency
manifest. Mount components from that entry with their framework's browser API.
Vite splits the resulting module graph and the page selects its entry through
the generated metadata. These transforms support browser modules today.
Automatic server rendering and hydration of framework islands are separate
from this entry build.

The mixed-framework check serves the result in WordPress and clicks a
counter from each framework. With the repo's differential browser tools and
Chromium installed, run `npm run test:frameworks --prefix packages/frontend`
from the repo root. Set `SP_BIN` if the local compiler is outside
`target/debug/spacepress`.
