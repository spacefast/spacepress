# `spacepress` (SpacePress CLI)

The official npm launcher for the **SpacePress** (`spacepress.dev`) compiler and local WordPress development environment — no Rust toolchain or Docker required.

## Requirements

- **Node.js 22+** (`engines.node >= 22`)

## Installation

Install as a dev dependency in your SpacePress project (or scaffold a new project with `npm create spacepress@1.0.1 my-app`):

```bash
npm install -D spacepress
```

npm installs the prebuilt native compiler for your OS and CPU as an optional dependency (`@spacepress/cli-<platform>`: macOS and Linux, arm64 and x64; the Linux build is static, so it runs on any glibc and on musl/Alpine); there is no install script. If that package is missing (for example after `--omit=optional`), the launcher downloads the same compiler from the GitHub release on first run. To use a locally compiled binary instead, set `SP_BIN=/absolute/path/to/spacepress`.

## Common Commands

```bash
# Start local WordPress + SQLite dev server with watch rebuilds
npx spacepress dev

# Recreate editor types and the client after cloning a project
npx spacepress generate

# Validate TypeScript schemas, hooks, actions, pages, and locks
npx spacepress check

# Compile WordPress plugins to sp/dist/wp-content/plugins/
npx spacepress build

# Export a static site when output: "static" is configured
npx spacepress export

# Two-way sync between content/ Markdown/JSON and WordPress
npx spacepress sync

# Add optional starter modules (shop, db, api-reference)
npx spacepress add shop

# Generate AGENTS.md, .mcp.json, and agent skills
npx spacepress init

# Serve the project MCP server on stdio
npx spacepress mcp

# Package spacepress.zip or push directly to a remote WordPress site
npx spacepress plugin
npx spacepress login https://example.com
npx spacepress push

# Run any WP-CLI command against local dev or a remote --site target
npx spacepress wp plugin list
```

Run `npx spacepress --help` or `npx spacepress help <command>` for complete options.

## Documentation & License

- Documentation: [spacepress.dev/docs](https://spacepress.dev/docs) · [Interactive Guide](https://spacepress.dev/guide)
- License: MIT (both `spacepress` and `@spacepress/cli-<platform>` are pure MIT; the GPL-2.0-or-later WordPress PHP runtime plugins are downloaded separately on demand into `$SP_RUNTIME_CACHE_DIR` when set, otherwise `$XDG_CACHE_HOME/sp/runtime` when `XDG_CACHE_HOME` is set, falling back to `~/.cache/sp/runtime` (`%LOCALAPPDATA%\sp\runtime` on Windows). See [`LICENSING.md`](../../LICENSING.md)).

## Links in React and native pages

Use the same import in a SpacePress page, a React island, or a separately bundled React app.

```tsx
import { Link } from "spacepress/app";

export function DocsLink() {
  return <Link href="/docs/" reloadDocument>Docs</Link>;
}
```

A root-relative href follows the origin serving the React document, including a preview inside an iframe. An absolute URL names its destination explicitly. React renders an anchor on the server and hydrates it with the application's React instance. In a SpacePress project, put `"use client"` at the top of a component file that attaches React event handlers to the link.

In a native page, `reloadDocument` loads a fresh document for pages that initialize scripts on load. Omit it to use the WordPress router and its optional prefetch. WordPress resolves protected routes on the server. An explicit `requireAuth` link belongs in a native page where WordPress can build the sign-in URL for the visitor.
