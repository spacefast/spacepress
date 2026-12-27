# `create-spacepress`

Scaffold a ready-to-run **SpacePress** (`spacepress.dev`) project with TypeScript schemas, sample Markdown content, server-rendered TSX pages, a form backed by a mutation, and coding-agent setup — running on local WordPress with zero Docker or Rust setup.

## Requirements

- **Node.js 22+** and npm

## Usage

```bash
npm create spacepress@latest my-app
cd my-app
npm run dev
```

Pass `-- --no-install` to create the directory without running `npm install`:

```bash
npm create spacepress@latest my-app -- --no-install
```

Existing destination directories are never overwritten.

## Import an Astro, Next.js or TanStack Start app

In the app's own folder, with a clean Git tree and its dependencies installed:

```bash
npx create-spacepress@latest --import
```

It converts the app in place, compiles the result before writing it, and lists what to check. An app it can't convert is left as it was, with the file and reason for each problem. Every file it replaces or removes is copied to `.spacepress-import-backup/`, and `--undo-import` puts them back. The last step runs your package manager's normal install, package scripts included. `--no-install` skips it. Options: `--dry-run`, `--no-install`, `--allow-dirty`, `--json`. `--dry-run` changes nothing in your project, but like an import it runs the app's own Sass and MDX packages, so use it on code you trust.

### Import an Astro project

Run `create-spacepress --import --dry-run --json` in the project. Check
`pages` for the routes and `canvas` for the editable fields. Remove
`--dry-run` to apply the import, or run `create-spacepress --undo-import`
afterward to restore the original files. In a nested pnpm workspace, add
`--no-install` and install from the workspace root after reviewing the diff.

Each static `src/pages/**/*.astro` route becomes a WordPress Page with a
`page.md` file and one typed SpacePress block. Edit copy, links and image
fields in Space Canvas without passing `--canvas`. The importer expands
local Astro components with literal props and default slots separately for
each page. Changes to one page leave the others alone. The result runs
without an Astro build.

For dynamic filenames such as `[slug].astro` or `[...path].astro`, return a
literal array from `getStaticPaths()`. Each entry needs string params and
may supply string or numeric props. SpacePress creates independent editable
pages for those paths. Later changes to the generator do not add pages.

Fixed `.md` routes can live alongside Astro pages. Give them a title or a
leading heading. The importer keeps plain Markdown and supports `title`,
`description` and boolean `draft` front matter. These are native WordPress
Pages, so their content is separate from the block fields in `canvas[]`.

With `export const prerender = false`, a fixed or named-parameter page
becomes a PHP-rendered route that you edit in code. The same opt-out
on a self-contained JavaScript or TypeScript endpoint maps public GET
and POST handlers to SpacePress routes. Port other request context,
access rules and external services before importing.

Keep assets in `public/`. Local SVG path artwork referenced by `.src`,
simple inline SVG icons and plain scoped CSS are supported. Check the
generated styles and WordPress typography. Port data-driven generators,
other endpoints, middleware, content collections, client islands, scripts, CSS
dependencies and integrations first. For sites with bundled islands,
`spacepress-migrate --from astro dist <dist> --out <new-dir>` can preserve
the built output without turning it into editable blocks.

For an EmDash project, [import the content and theme separately](../../migrate/docs/emdash-content.md).

### Render a Next.js page on request

For a supported App Router page or layout with `dynamic = "force-dynamic"`,
SpacePress renders the page for each request. Request-dependent pages stay
in code. The importer maps route parameters, search parameters and supported
header and cookie reads. Test your own cache controls and authorization
with a signed-out request before switching traffic.

### Move server functions

The default import keeps simple Next.js `"use server"` helpers private when
server code awaits every call and the helper only computes a result from
its arguments. A single unguarded form whose only action redirects to a
fixed local page becomes a POST handler returning a 303 redirect.

In an interactive TanStack file route, direct calls to a self-contained
`createServerFn` can become a SpacePress query (GET) or mutation (POST).
An input must use an identity validator typed as a string, number or
boolean. POST requires an input. Inspect the reported actions in
`sp/server.ts` before publishing. They are public and have agent access
disabled. Handlers that depend on network calls, application state,
guards, custom validation or middleware need an explicit port with an
access rule. In the browser modes below, a server function used only by
a page loader can stay on the server.

### Import a TanStack Start app with browser navigation

Run the app's route generator first. Choose one command.

- `npx create-spacepress@latest --import --native-router` replaces Start and
  TanStack Router. SpacePress generates a React navigation module for nested
  layouts, links, search parameters, guards, loaders, errors and browser history.
  The importer checks the browser build for remaining Start and Router packages.
  Check separately built assets such as embedded apps independently.
- `npx create-spacepress@latest --import --client-router` removes Start and
  keeps TanStack Router for browser navigation. Use this for applications that
  rely on router plugins, automatic route splitting or advanced router options.

Both commands use the destinations in `FileRoutesByTo`. WordPress handles
direct visits and redirects. The browser tree is a snapshot. When adding a
URL, update both the tree and the corresponding SpacePress page or handler.
Try `--dry-run` before applying the import and exercise navigation in a browser.
The native module supports a subset of TanStack Router's API. With an explicit
`["component"]` split group, a view imported on its own and used only as the
route component loads before navigation completes. Other imports keep their original
loading behavior. Link preloading and the router cache are unavailable.

Under a plain root `Outlet`, a leaf page can use a fixed `ssr` value and an
inline loader that reads URL params and returns JSON data. With `true`,
WordPress sends HTML and loader data. With `"data-only"`, it sends the data
and React renders the view. With `false`, the browser runs both. Start defaults
to server rendering. SPA mode keeps client routing for pages without an
explicit server setting. Navigation reads fresh data from the same WordPress
page, so keep private values out of the loader result.

A dedicated file route with inline `server.handlers` becomes a SpacePress
`route.ts`. Check its public access rule and any checks inside the handler.
Move middleware, parent guards and custom document behavior into SpacePress
before importing. Browser guards only control navigation. Space Canvas is
unavailable in both modes.

The importer copies simple Vite aliases, deduplication rules, public
`import.meta.env.VITE_*` defines and supported browser plugins into
`spacepress.vite.ts`. An existing file takes precedence. Port custom plugins and
server policies yourself, including redirects that select a host for cookies.
A Bun script in the nearest pnpm workspace can launch Vite from the same
app directory. The importer keeps its port and refuses unknown setup commands.

SpacePress loads `spacepress.vite.ts` during development and builds, including an import dry run.
Only import projects you trust. Browser code can read `VITE_` variables, so
keep secrets out of those settings. The old Vite config is no longer the entry
point for builds. In a pnpm workspace, add `--no-install` and install from the
workspace root after review. Undo covers the app, excluding shared lockfiles.

### Edit imported copy in Space Canvas

Choose a fixed route and the React file or folder containing its public copy. Use one `--canvas` option per route.

```sh
npx create-spacepress@latest --import --dry-run --canvas=/:views/Home --canvas=/about:views/About --json
```

Read `canvas[]` for the fields and `editing[]` for each page's owner. Remove `--dry-run` to apply the import. Open **Space Pages → Open Space Canvas**, edit the text, then choose **Save Version**. Visitors see the change after **Review & publish**. Run `spacepress sync` to bring the published copy back into `page.md`. Use **Data** for individual posts and collection records.

Each selected page must return a single React island. Its server layout keeps the original request data. The editor renders the island with empty input, so select components that can render without server data. Literal JSX text in supported HTML elements becomes string fields on one page block. Repeated uses of the same text node in a loop share a field. Other routes keep the original copy unless selected separately. Only select files whose copy may all be edited together. Leave guarded pages, private data, expressions, links, media and per-record values in their existing owners.

Check the result in your own styles. The editable fields use inline spans, and WordPress renders a Page title. If the component already draws its own heading, style `.wp-block-post-title` accordingly. A host-specific image loader or an embedding restriction may also need attention in the preview.

What converts, and what needs your changes first: [Import a Next.js or TanStack Start app](https://spacepress.dev/docs/getting-started/installation#import-a-nextjs-or-tanstack-start-app).

## Documentation & License

- [Quick Start](https://spacepress.dev/quick-start) · [Installation & Setup](https://spacepress.dev/docs/getting-started/installation)
- License: MIT
