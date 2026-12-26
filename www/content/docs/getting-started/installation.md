---
uid: zr_7920cac7a56f3e471e53
title: Installation & Setup
description: Requirements, creating a new app, and starting the local WordPress development environment.
order: 1
status: published
publishedAt: 2026-11-21T09:01:00.000Z
---
Build a notes site with a working form and a private account page. The starter includes sample notes that you can edit in WordPress.

## Requirements

Use Node.js 22 or later and npm on macOS or Linux, on x64 or arm64. Linux needs glibc for local development. npm installs the prebuilt compiler for your platform. Where `npx` is missing, `spacepress dev`, `wp` and `export` run the local site with Bun 1.4.4 or later instead. Building browser code still needs Node.js and npm. You can leave Docker and Rust uninstalled.

## Create and run an app

<Steps>
<Step title="Create the project">
Choose a new directory name. Run these commands in the parent directory.

```bash
npm create spacepress@latest my-app
cd my-app
npx spacepress check
```

Look for an `ok` summary. The starter also runs `spacepress init` to prepare [instructions and tools for your coding agent](/docs/operations/mcp-and-agents).

For a specific release, use the [versioned create command](/quick-start). To put your source files in `cms/`, append `-- --dir cms` to the create command. If you choose `-- --no-install`, run `npm install` and `npx spacepress init` before the check.
</Step>

<Step title="Start local WordPress">
```bash
npm run dev
```

On the first run, stay online while npm downloads the [WordPress Studio](https://wordpress.studio/) CLI and Studio sets up WordPress and PHP 8.5. SpacePress activates the compiled plugins on a local SQLite site.
</Step>

<Step title="Try the form and edit a page">
Open the **Website** URL in the terminal. Enter your name and select **Say hello**. The server returns a greeting, even with JavaScript disabled.

Change the heading "Make this site yours." in `sp/app/page.tsx` and save. SpacePress rebuilds the page. Open `/notes` to browse the sample content or `/wp-admin/new/` to edit it in [SpacePress Admin](/docs/operations/admin).
</Step>

<Step title="Stop the site">
Run `npm run status` in the project directory to check the site. Run `npm run stop` to stop it. Studio keeps the local data for your next session.
</Step>
</Steps>

## Import an Astro project

Run `npx create-spacepress@latest --import --dry-run --json` in a trusted
project. Check `pages` for routes and `canvas` for editable fields. Static
Astro pages, literal paths from `getStaticPaths()` and simple Markdown
become WordPress Pages. Fixed and named-parameter pages with
`prerender = false` and self-contained public GET and POST endpoints
with the same setting run as PHP. Edit these routes in code. Check custom
middleware, integrations and access controls before applying the import.

For EmDash, use the [content and theme importers](https://github.com/spacefast/spacepress/blob/main/migrate/docs/emdash-content.md)
to keep the original Astro theme and edit marked fields in Space Canvas.

## Import a Next.js or TanStack Start app

Run one command in the app's own folder. Start from a clean Git tree with its dependencies installed.

```bash
npx create-spacepress@latest --import
npm run dev
```

The importer moves App Router and TanStack pages, layouts, loaders and API routes to `sp/`, where they compile to PHP. Pages Router pages stay React. Components that use React hooks or event handlers become [islands](/docs/core/pages-and-islands#react-islands-with-npm-packages). The importer compiles the result and bundles its browser code in a temporary copy first. If something can't be converted, it lists each file and reason and leaves your project as it was.

Every file the import replaces or removes is copied to `.spacepress-import-backup/` first, including files Git ignores. If a write fails or you stop the import, your files are put back. To undo a finished import, run `npx create-spacepress@latest --undo-import`. It stops if you've edited the converted files since. Files a build or a later install wrote move to `.spacepress-import-kept/`, in case some are yours. The last step runs your package manager's normal install, which can run package scripts. Pass `--no-install` to skip it.

**The importer checks your app's code and its `package.json` scripts, not your hosting.** Logins, address rules, headers and redirects in Docker, Kubernetes, nginx, a shell script, a folder above the app or your host's dashboard don't come along. Set them up again with [`export const access`](/docs/core/pages-and-islands) or on the new host. If nginx, your host or a proxy asks visitors to log in, those pages are public after the import until you add that login again. Start scripts are checked in the forms people normally write, not against every way a shell or tool can run something else. Every import and dry run gives this reminder and names the files that look like hosting settings. A few well-known ones, such as a root `nginx.conf`, `Caddyfile` or `vercel.json` with rules, are refused.

Add `--dry-run` to see the report without changing your project. A dry run isn't free of side effects: like an import, it runs your app's own Sass and MDX packages to compile those files, and the functions that read your content files, so use it on code you trust. WordPress serves its own `robots.txt`, so an app whose file keeps search engines out of some pages is refused. Set `robots` in those pages' `metadata` instead.

| In your app | In SpacePress |
|---|---|
| Next.js `page`, `layout`, `route`, `not-found`, `error` | The same files under `sp/app/` |
| Next.js `pages/`, with `_app` and `_document` | A React island for each page under `src/pages/`, and its route under `sp/app/` |
| `getStaticProps`, `getStaticPaths` | Node code in `data/`, run before each build. With `revalidate` or `fallback`, also PHP on the site |
| `getServerSideProps`, `pages/api` | PHP, run for each request |
| Functions that read content files with `node:fs` | Their answers as data. `data/content.mjs` runs them in Node before each build, and in `npm run dev` when a file changes |
| `route` with `force-static`, `dynamicParams = false` and `generateStaticParams` | The answers it gives before each build, with their headers and status. Any other address is 404 |
| Values made when a file loads | Worked out in the build. A value that depends on a variable, the time or chance becomes `perRequest(() => …)`, made once per request |
| Private Next.js server helpers called only with `await` | Server code for simple expressions over arguments. A single unguarded form that only redirects to a fixed local page becomes a POST handler with a 303 response. |
| Self-contained `createServerFn` calls in interactive TanStack routes | Public queries and mutations in `sp/server.ts`. Check access before publishing. POST needs an input. Only typed string, number or boolean identity validators qualify. |
| Next.js `dynamic = "force-dynamic"` | Request-time rendering for supported pages and layouts. Check header, cookie and cache behavior on the converted route. |
| TanStack `--native-router` or `--client-router` | Supported leaf pages under a plain root outlet keep server rendering, data-only or browser rendering. The first page carries its loader data. Later navigation reads the destination page. |
| TanStack file routes, `loader`, `head`, server routes | Pages, layouts, `metadata` and `route.ts` under `sp/app/` |
| `export const revalidate` in `app/` | The same line, which limits how long [shared caches](/docs/core/pages-and-islands#page-caching-on-wordpress) keep the page |
| `metadata`, `generateMetadata` | `metadata` |
| `next/link`, `next/image`, `<Link to>` | `Link` and `Image` from `spacepress/app` |
| `next/font` | Bundled fonts in `spacepress.config.ts` |
| Fixed `redirects` and `rewrites` between your own pages | Pages under `sp/app/` |
| TanStack's `ScriptOnce` in `<head>` | An inline script in `metadata`. TanStack's developer panels are left out, except the `InProd` ones, which are refused |
| Tailwind, CSS, CSS modules and Sass | Stylesheets. Tailwind 3 becomes Tailwind 4 and keeps your config. Sass that server code imports becomes the CSS it compiles to |

These need your changes before the import can run:

- **Start scripts the importer can't fully read.** What runs before Next.js may check visitors. So `dev`, `start` and any other `package.json` script that starts the site, also through another script, may only hold plain commands: Next.js's or TanStack's own command, your other scripts, tools from your dependencies such as `prisma generate`, and a few harmless ones such as `rm -rf .next`. Your own files, other shell commands and Node options that load code are refused. So is a root `server.js` without a `start` script, because npm runs it. Move other steps into a script that doesn't start the site.
- **Imported MDX that uses components or plugins.** A plain `.mdx` file that a server component imports becomes a component. It can't use components, remark or rehype plugins, or an `mdx-components` file that replaces elements, runs code when it loads or imports anything but types.
- **Request guards.** `middleware.ts`, `proxy.ts`, checks in a layout or its loader, server function middleware and components such as Clerk's `Protect`. Use [`export const access`](/docs/core/pages-and-islands) instead.
- **Server functions that use a session, storage, network calls or custom validation.** Port each one as a [query or mutation](/docs/core/actions-jobs-routes#server-functions) with an access rule.
- **Cookies, sessions, database clients and Node APIs that PHP doesn't have.** Move data into [collections or tables](/docs/core/schema-and-storage).
- **Checks that run when a file loads.** Code such as `if (!process.env.KEY) throw …`, or `process.env.KEY.length`, stops the whole site when the variable isn't set. Move it into the function that needs it.
- **Content functions with more than a name.** A function that reads files may take only text that becomes part of the file's path. It can't use the network, the time or your environment variables, because its answer comes from the machine that builds the site. Do that in the function that calls it.
- **Values kept between requests.** Counters, caches and a client made on first use, such as `client ??= new Client()`. PHP starts fresh for each request. Make the client in the function that uses it, and keep counters in a table.
- **Rules in config files.** Headers, `i18n`, webpack settings, and redirects or rewrites with conditions or other sites in `next.config`. Rules in `vercel.json`, `vite.config` or Nitro. Move them to pages, `route.ts` files or your host.
- **Build plugins.** Babel plugins that write code, such as Relay's or Linaria's, and Turbopack loaders. SpacePress runs neither. Babel steps that only remove types are fine, and so is a Turbopack alias that gives one package another's name.
- **Parallel routes, `getInitialProps` and React 17 or older.** Change these in your app first.

React components reach the first HTML in two ways:

- **Known at build time.** The build renders an island to HTML when its props are fixed. That includes every page with `getStaticProps`. It finds the addresses of a page such as `app/blog/[slug]` in `generateStaticParams`, in the links on other pages and in the app's sitemap.
- **Known at request time.** A component that uses only `useState`, `useEffect` and `useRef` compiles to PHP, so its HTML has the request's data. Other components with request data appear once their JavaScript runs. The build prints a line for each page where some do, with the reason. A page with such a component gets no HTML for its other React components either, since one can change what another shows. The build runs and draws the app's pages for up to five minutes. Set `SP_DRAW_SECONDS` for a site that needs longer.

Links and the router show the next page without loading a new document, as in Next.js, so what a component in the App Router's root layout holds stays. Each `pages/` page is its own island and starts `_app` again, so state kept there is lost when a visitor opens another page. An address that isn't one of the app's pages loads in full. A link with a query loads a new document, unless a page declares each of its names in `search`.

### Static data after the build

`getStaticProps` runs before each build, and its answer is in the page's HTML. With `revalidate`, or a `getStaticPaths` whose `fallback` isn't `false`, it also compiles to PHP and runs on the site:

- A visit starts each refresh, and nothing runs on a timer. The first visit to reach WordPress after `revalidate` seconds gets the saved page at once and schedules one refresh of that page only, as a [WP-Cron](https://developer.wordpress.org/plugins/cron/) event. Later visits get the new answer. A page nobody visits is never refreshed. `notFound` and `redirect` work in a refresh too.
- When loading fails, the last good answer stays, and a visit at most 30 seconds later tries again. The same goes for a page whose `access` rule keeps signed-out visitors away, because a refresh runs as one.
- With `fallback: true` or `"blocking"`, an address the build didn't list loads on its first visit. Both wait for the data, so `router.isFallback` is always `false`. With `fallback: false` it answers 404.
- WordPress keeps each answer in an option that isn't autoloaded. Unlisted addresses share 1,000 of them, and an answer over 128 KB for such an address is loaded on every visit instead. An address the loader says is not found is remembered for up to a minute, and one whose loader failed for ten seconds.
- A new build drops the answers kept for the one before it, also when only the data changed. A build is new when `npm run build` has run the loaders.

The page exports the loader as `kept`, which SpacePress runs before the page. Everyone gets the same answer, so it receives the address's `params` and nothing else. The compiler refuses `db`, private files, WordPress functions and abilities in it, and in any function it calls. A layout you edit to turn visitors away in its own code doesn't stop the loader. Use [`access`](/docs/core/pages-and-islands) for that.

Set the environment variables the loader reads on the site as well as for the build. On the site, `fetch()` reaches public HTTPS addresses only, and dates and numbers use the server's language and time zone unless the loader names them. On a host that sets `DISABLE_WP_CRON`, a scheduled refresh waits for the host's own cron run.

Data that has changed since the build appears once the page's JavaScript runs, because PHP can't render React. The next build puts it back in the HTML.

A loader that uses an npm package or Node API PHP can't run stays as at the last build. `revalidate` doesn't refresh it, and unlisted addresses answer 404. The import report names each such page and the reason. `res.revalidate()`, `revalidatePath()` and `revalidateTag()` aren't converted.

## What the starter contains

<FileTree>
<File name="spacepress.config.ts" />

<Folder name="sp">
<File name="server.ts" />

<Folder name="app">
<File name="layout.tsx" />

<File name="page.tsx" highlight />

<File name="site.css" />

<File name="not-found.tsx" />

<Folder name="notes">
<File name="page.tsx" />

<Folder name="[slug]">
<File name="page.tsx" />
</Folder>
</Folder>

<Folder name="account">
<File name="page.tsx" />
</Folder>
</Folder>
</Folder>

<Folder name="content">
<Folder name="notes">
<File name="first-walk.md" />

<File name="what-to-pack.md" />
</Folder>
</Folder>

<File name="AGENTS.md" />

<File name=".mcp.json" />
</FileTree>

- `spacepress.config.ts` defines a synced `notes` collection and the site title in `meta.title`.
- `sp/server.ts` exports the [`greet` mutation](/docs/core/actions-jobs-routes#server-functions). The [home page form](/docs/core/pages-and-islands#forms-that-post-to-an-action) submits to it.
- `sp/app/notes/[slug]/page.tsx` renders one note. `sp/app/account/page.tsx` requires a signed-in visitor.
- `content/notes/` holds the [Markdown files that sync with WordPress](/docs/integrations/markdown-sync).
- `AGENTS.md`, `.mcp.json` and the agent skills describe the project to coding agents.

## Upgrade an existing app

SpacePress 1.0.1 supports WordPress 7.1 and PHP 8.2. Newer app plugins and standalone SpacePress Identity [require WordPress 7.2 and PHP 8.5 or later](/docs/operations/deploy-self-hosted#server-requirements). If your site runs an older version of either, upgrade it before replacing the plugins or pushing the new build. For self-hosted SQLite sites, check that PHP is 64-bit and upgrade SQLite Database Integration to 3.2.1 or later first.

Start from a clean branch. In a project created with npm, update the local CLI and regenerate the files your editor and agents use.

```bash
npm install --save-dev spacepress@latest
npm ls spacepress
npx spacepress generate
npx spacepress init
npx spacepress check
npx spacepress build
```

Compare the installed version with the [release notes](/changelog). If your CLI has no `generate` command, check which version npm installed. Review the package lock, agent instructions, [migration files and plugin locks](/docs/getting-started/project-structure#what-to-commit) before committing. A build writes files locally. It leaves the running site unchanged.

- If the app has pages in `sp/app/`, move your theme's header, footer and styles into [`layout.tsx`](/docs/core/pages-and-islands#share-a-layout-with-gutenberg) and CSS before you deploy. From 1.1.0, the WordPress theme, its templates, the Site Editor and `sp/theme.json` no longer apply to such a site. The build stops if a page or layout exports a `template` other than `"blank"`, or imports `<TemplatePart>`. It doesn't stop for a page that used the theme's header and footer by default. `spacepress push` prints a warning first, but doesn't wait for an answer.
- Move public site identity from a legacy global into [`meta`](/docs/core/schema-and-storage#site-settings).
- Check for [missing related records](/docs/integrations/astro-and-clients#filtered-relations) before using their fields in a browser client.
- If editors changed a page in WordPress, [review those edits](/docs/integrations/markdown-sync#pull-page-edits) before publishing.

Run `npm run dev` and check a public page, a signed-in page and a form submission. Then [preview the deployment](/docs/operations/cli-and-deploy#preview-a-deployment).

## Add modules

`spacepress add` copies a module into the project as files you own. It never overwrites a file.

```bash
npx spacepress add shop           # WooCommerce products, native checkout, cart and storefront pages
npx spacepress add db             # SQL tables beside your WordPress content
npx spacepress add api-reference  # pages at /api that document the HTTP API from its OpenAPI document
```
