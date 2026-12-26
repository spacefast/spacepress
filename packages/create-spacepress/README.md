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

### Import a static Astro project

Run `create-spacepress --import --dry-run --json` in the project. Check
`pages` for the routes and `canvas` for the editable fields. Remove
`--dry-run` to apply the import, or run `create-spacepress --undo-import`
afterward to restore the original files. In a nested pnpm workspace, add
`--no-install` and install from the workspace root after reviewing the diff.

Each fixed `src/pages/**/*.astro` route becomes a WordPress Page with a
`page.md` file and one typed SpacePress block. Edit copy, links and image
fields in Space Canvas without passing `--canvas`. The importer expands
local Astro components with literal props and default slots separately for
each page. Changes to one page leave the others alone. The result runs
without an Astro build.

Keep assets in `public/`. Plain HTML, simple inline styles, fixed strings
and numbers, document language, title, description and viewport are supported.
Imported blocks hide the extra WordPress Page heading so the original headings
remain visible. Check punctuation in WordPress, which applies its usual
typography filters to page text. Port whitespace-sensitive content,
dynamic routes, endpoints, middleware, content collections,
client islands, scripts, stylesheets and integrations first. The importer
reports unsupported behavior before writing the project.

For EmDash, export your seed and run
`spacepress-migrate --from emdash content <seed.json> --out <new-dir>`.
That command imports content. Port the theme separately.

### Import a TanStack Start SPA

With `spa.enabled: true`, run the app's route generator first. Choose one command.

- `npx create-spacepress@latest --import --native-router` replaces Start and
  TanStack Router. SpacePress generates a React navigation module for nested
  layouts, links, search parameters, guards, loaders, errors and browser history.
  The importer checks the browser build for remaining Start and Router packages.
  Check separately built assets such as embedded apps independently.
- `npx create-spacepress@latest --import --client-router` removes Start and
  keeps TanStack Router for browser navigation. Use this for applications that
  rely on router plugins, automatic route splitting or advanced router options.

Both commands create a SpacePress page for each destination in `FileRoutesByTo`.
WordPress handles direct visits and redirects. The browser tree is a snapshot.
When adding a URL, update both the tree and its corresponding SpacePress page.
Try `--dry-run` before applying the import and exercise navigation in a browser.
The native module supports a subset of TanStack Router's API. With an explicit
`["component"]` split group, a view imported on its own and used only as the
route component loads before navigation completes. Other imports keep their original
loading behavior. Link preloading and the router cache are unavailable.

Use these modes when content can wait for JavaScript. Move document-only markup,
initial metadata and scripts into SpacePress layouts. Protect private data at the
API. Browser guards only control navigation. Move server handlers and middleware
into SpacePress before importing. Space Canvas is unavailable in both modes.

Put any required client plugins and aliases in `spacepress.vite.ts`. SpacePress
loads this file during development and builds, including an import dry run.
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
