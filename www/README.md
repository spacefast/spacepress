# spacepress.dev

The site runs on SpacePress. The homepage, handbook and examples live in `sp/app/`.
The interactive feature demos live in `sp/components/`. The RSVP form and its
client button both call `previewRsvp` in `sp/rsvp.ts`. It validates the request
and returns a preview without storing a booking.

## Updating the site

| Change | Source |
|---|---|
| Reference pages and blog posts | `content/docs/` and `content/posts/` |
| Handbook chapters | `sp/components/guide/` and the chapter list in `scripts/generate-ai-assets.mjs` |
| Quick Start form handler | `../packages/create-spacepress/template/sp/server.ts` |
| Playground projects | `lib/site-examples.ts` and each project's `playground.json` |
| Browser editor and WordPress Playground runner | `browser/` and `lib/` |

Run `bun run bundle` in `www/` after changing source listings, content or
browser code. The build includes published Markdown in search, the agent
index and the full reference. It serves the index at `/docs-index.txt` because
WordPress handles `/llms.txt` in Studio. The build also writes the standard
`public/llms.txt` for static hosting.

On an existing site, review `spacepress sync status` before syncing. WordPress
keeps existing editable content during a build. Resolve conflicting editor
changes before publishing the corresponding search and Markdown files.
The example seeder preserves custom titles and descriptions.

## Build and run locally

Install the Node.js version in `../.node-version`, Bun 1.3.14, and the Rust
toolchain in `../rust-toolchain` with the `wasm32-unknown-unknown` target. From
the repository root, run:

```bash
PLUGINS_URL=http://localhost:8960 npm run build --prefix www
```

The command installs the locked dependencies, builds the native compiler and
WASM from this checkout, builds the featured examples and shared plugin ZIPs,
then bundles, checks, and compiles the website. WordPress is only needed to run
the compiled site. Set `WWW_FETCH_GITHUB_STARS=1` if you want the build to query
GitHub for the header badge.

```bash
cd www
../target/debug/spacepress dev --port 8960 --detach
../target/debug/spacepress sync --no-commit
SP_APP_PASSWORD="admin:<app-password>" npm run seed
```

Stop the local server with `../target/debug/spacepress dev stop`. The dev site and
its content remain on disk.

## Test a fresh WordPress install

Run these commands from the repository root after building with the local
`PLUGINS_URL` above. Keep port 8960 free for the suite.

```bash
(cd www && bun x --no-install playwright-core install chromium-headless-shell)
npm exec --yes --package=typescript@5.9.3 -- tsc --project www/tsconfig.json
node scripts/check-www-examples.mjs
npm test --prefix www
```

CI installs Chromium with `--with-deps` on Linux. The suite copies the site into
a temporary project, starts WordPress on SQLite, syncs Markdown, and seeds the
examples before running Chromium. It stops and removes its own site afterward.
To use another port, set `SP_WWW_PORT` for the tests and use the same port in
`PLUGINS_URL` when building.

## Serve the Playground ZIPs

Publish both catalogs together. The current Playground loads `play-data-v2.json`
with the original artwork. Tabs opened before the update still request
`play-data.json`, which embeds images in the source text.

**Run in WordPress** fetches ZIPs from `/playground-plugins/` at the origin
recorded in `public/play-data-v2.json`. Set `PLUGINS_URL` to the destination's
origin when building. The default is `https://spacepress.dev`. The destination
must send CORS headers that allow `https://playground.wordpress.net` to fetch
the ZIPs. The browser suite checks cross-origin fetches against the local build.
Chrome may prompt for local network access when you open WordPress Playground
with ZIPs hosted on localhost or a private network.
