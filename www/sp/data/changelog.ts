import type { Href } from "spacepress/app";

type Release = {
  id: string;
  title: string;
  date: string;
  dateLabel: string;
  compare: string;
  changes: { topic: string; href: Href; text: string }[];
};

export const releases: Release[] = [
  {
    id: "v1-1-0",
    title: "1.1.0",
    date: "2026-12-24",
    dateLabel: "December 24, 2026",
    compare: "v1.0.1...v1.1.0",
    changes: [
      {
        topic: "Upgrade",
        href: "/docs/getting-started/installation#upgrade-an-existing-app",
        text: "App plugins and standalone Identity now require WordPress 7.2 and PHP 8.5 or later. Upgrade a server on an older version of either before replacing the plugins or pushing the new build. Until then, `spacepress push` stops before it changes the site. SQLite sites need 64-bit PHP and SQLite Database Integration 3.2.1 or later. Update the project CLI, then run `spacepress generate` to recreate local types, the client, OpenAPI and theme CSS. Commit migrations and locks alongside the source. If you pull a project whose `wp-plugins.lock.json` was updated, delete its output folder before you build. If you copy plugins by hand, copy `spacepress-runtime` before the app. To go back to an older release, copy the app first.",
      },
      {
        topic: "Themes",
        href: "/docs/core/pages-and-islands#share-a-layout-with-gutenberg",
        text: "Before you upgrade an app with `sp/app/`, move your theme’s header, footer and styles into `layout.tsx` and CSS. The WordPress theme, its templates, the Site Editor and `sp/theme.json` no longer apply. Single pages and posts made in WordPress use your React layout. Archives, search results and the posts page don’t. Add your own route for each archive and the posts page, and a search page with `<Search>` instead of `/?s=`. WordPress’s unedited Sample Page answers 404.",
      },
      {
        topic: "Next.js and TanStack Start",
        href: "/docs/getting-started/installation#import-a-nextjs-or-tanstack-start-app",
        text: "Run `npx create-spacepress@latest --import` in an app’s folder to convert it in place. The command checks the result in a temporary copy first, and lists each file it can’t convert without changing your project. A login or address rule in nginx or at your host doesn’t come along, so set it up again before you publish.",
      },
      {
        topic: "Pages behind a layout",
        href: "/docs/core/pages-and-islands#protect-a-private-page",
        text: "Upgrade and rebuild if a layout checks `user` to redirect or leave out `children`. Markdown copies, `<Live>` regions and `/llms.txt` now follow the layout too, and a `page.md` below it is stored as a private WordPress page.",
      },
      {
        topic: "Read rules",
        href: "/docs/core/queries-and-access#declarative-access-rules",
        text: "Upgrade if a collection has a `read` rule. The rule now also covers the pages, lists, search and feeds WordPress makes itself, and its REST API for pages, so visitors may find fewer records there. WooCommerce’s own product lists don’t follow it.",
      },
      {
        topic: "Writing posts and pages",
        href: "/docs/core/queries-and-access#declarative-access-rules",
        text: "Upgrade if an app extends `posts` or `pages`. A user who creates, publishes, changes, deletes, restores or purges one through the app now needs WordPress’s own capability as well as the app’s rule. An author, for example, can’t create pages, even if the app’s rule allows it.",
      },
      {
        topic: "Requests to other services",
        href: "/docs/core/actions-jobs-routes#background-jobs",
        text: "Upgrade if server code puts a visitor’s text in a `fetch()` address. `fetch()` now refuses a path with `.` or `..` between slashes, including one your own code writes. Pass values through `encodeURIComponent()`, and refuse a value that is only `.` or `..` yourself, above all before `new URL()`.",
      },
      {
        topic: "Refreshing imported pages",
        href: "/docs/getting-started/installation#static-data-after-the-build",
        text: "Imported Next.js pages with `getStaticProps` keep `revalidate` and `fallback` when PHP can run their loader. The import report names those it can’t. The first visit after the time is up gets the saved data and starts one refresh of that page. Nothing runs on a timer.",
      },
      {
        topic: "Page caching",
        href: "/docs/core/pages-and-islands#page-caching-on-wordpress",
        text: "Shared caches can keep public WordPress pages and posts, also on a site with a store, unless the layout or a `read` rule depends on the visitor. Saving one purges it. A block in it that lists other content can be up to five minutes behind by default. If a shortcode shows each visitor something different, define `DONOTCACHEPAGE` in it.",
      },
      {
        topic: "Dates",
        href: "/docs/reference/language-support#locale-collation",
        text: "Dates now follow Node in two places, so check code that parses or shows them. Text without a date, such as `new Date(\"10:30\")`, is an invalid date instead of today at that time, so add the date yourself. `toLocaleDateString()` now includes the date and `toLocaleTimeString()` the time even if you only pass options for the other, such as `hour` or `year`.",
      },
      {
        topic: "Crypto",
        href: "/docs/reference/language-support#node-crypto-keys",
        text: "`node:crypto` and Web Crypto now follow Node in four more places. `createHmac()` uses its `encoding` option. If your app passes a text key with an encoding such as `hex`, HMACs it stored earlier no longer match, so compute them again. Hex text with an odd number of digits is an error in a hash, HMAC or signature. `crypto.subtle.importKey()` refuses a JSON Web Key with `alg`, `use` or `key_ops` set to null, or with `ext` set to null for an extractable key; leave the field out instead. A private key can now be exported encrypted, with a `cipher` such as `aes-256-cbc` and a `passphrase`. A `passphrase` without a `cipher` is an error. Before, the key came out unencrypted. Everything else you encrypted or signed before still opens and verifies.",
      },
      {
        topic: "Search",
        href: "/docs/core/queries-and-access#search",
        text: "Most searches in a collection with thousands of records are much faster on MariaDB and MySQL. Without an `orderBy`, SpacePress’s own lists now show matches by ID, lowest first. Set one if your site relies on another order. Records you restore from deletion are found again. After the upgrade, each site rebuilds its search entries once in the background, which also brings back records restored earlier.",
      },
      {
        topic: "Back and Forward",
        href: "/docs/core/pages-and-islands#navigate-with-link",
        text: "React islands keep working after Back and Forward. In a tab left open during the upgrade, new islands start only after a reload.",
      },
      {
        topic: "Browser entries",
        href: "https://github.com/spacefast/spacepress/tree/main/packages/frontend#mix-ui-frameworks-in-browser-entries",
        text: "The frontend build no longer compiles Solid JSX. Migrate those entries to React, Preact or Vue, remove `frameworks.solid` and rerun `buildFrontend()` to refresh the saved build settings.",
      },
      {
        topic: "Action inputs",
        href: "/docs/core/actions-jobs-routes#server-functions",
        text: "Define query and mutation inputs with field builders or reuse a column’s constraints. SpacePress validates each call and uses the same fields for the typed client and OpenAPI.",
      },
      {
        topic: "Editable imports",
        href: "/docs/operations/admin#import-an-editable-page",
        text: "Install the blocks archive from this version’s GitHub release, then preview an HTML or React page with `npx spacepress-blocks editable` and `--dry-run`. The package isn’t on npm. Generate a project to let editors change text, images and links in Gutenberg.",
      },
      {
        topic: "In-place editing",
        href: "/docs/operations/admin#edit-the-page-you-are-viewing",
        text: "Choose Edit on the page, then focus on one section in the site layout. Use Content to change fields, Design to move blocks and Interact to try a React component.",
      },
      {
        topic: "Page history",
        href: "/docs/integrations/markdown-sync#pull-page-edits",
        text: "Compare saved revisions, then run `spacepress sync status --site <url>` to see which edits need to come back to Git. A push can stop for pending edits even after a successful dry run.",
      },
      {
        topic: "Scheduled updates",
        href: "/docs/operations/admin#work-with-collection-records",
        text: "Changing a scheduled update now cancels its schedule. Review it, then schedule it again.",
      },
      {
        topic: "Collection forms",
        href: "/docs/operations/admin#work-with-collection-records",
        text: "Choose a slug, check the saved author in Publishing and open the saved page. Collection forms and the block editor share controls for editing fields.",
      },
      {
        topic: "People",
        href: "/docs/operations/admin#manage-identity-and-access",
        text: "Use the shared People directory to find an account. Identity shows the account actions available to the signed-in user.",
      },
      {
        topic: "Site identity",
        href: "/docs/core/schema-and-storage#site-settings",
        text: "Set a public title, description and images in `meta` for WordPress and hosted builds. Move public defaults out of deprecated `global()` records. Page metadata can still override the defaults. The title and description in `meta` now replace the Site Title and Tagline saved in WordPress. Leave them out to keep WordPress’s.",
      },
      {
        topic: "Client writes",
        href: "/docs/integrations/astro-and-clients",
        text: "The typed client (`spacepress/client` and the generated one) now refuses `ifUnmodifiedSince`, which it used to ignore. Send the row’s `_rev` as `ifMatch` instead.",
      },
      {
        topic: "Changing feeds",
        href: "/docs/core/queries-and-access#page-a-changing-feed-by-id",
        text: "Use `keyset: \"desc\"` and pass the returned cursor to fetch older records by ID. Newer inserts won’t shift items across pages.",
      },
      {
        topic: "Related records",
        href: "/docs/integrations/astro-and-clients#filtered-relations",
        text: "Generated clients now type filtered relations as nullable. Guard unfiltered relations too if access rules can hide the target.",
      },
      {
        topic: "Live queries",
        href: "/docs/integrations/astro-and-clients#live-subscriptions",
        text: "Subscriptions defer follow-up reads while a tab is hidden. Call the function returned by `subscribe()` when a view closes.",
      },
      {
        topic: "Signed uploads",
        href: "/docs/core/actions-jobs-routes#delegate-one-upload",
        text: "Request a short-lived URL for one file and send the bytes with PUT. Retrying the same upload can recover its receipt. Local storage can reuse identical bytes across revisions.",
      },
      {
        topic: "Resuming downloads",
        href: "/docs/core/actions-jobs-routes#resume-a-verified-download",
        text: "Send `Range` and `If-Range` with the original strong ETag. Append bytes only after checking the partial response and its starting offset.",
      },
      {
        topic: "React islands",
        href: "/docs/core/pages-and-islands#publish-a-react-island-from-source",
        text: "Run `spacepress frontend` before a host captures source. The compiler flags missing bundles. Navigation and browser history reuse a mounted island without duplicating its server-rendered children. The build and `spacepress check` now recognize React islands and their imported components without a JSX comment. The checker infers DOM event and ref types in local and linked components.",
      },
      {
        topic: "Rendering",
        href: "/docs/operations/deploy-self-hosted#deploy-compiled-plugins-directly",
        text: "Rebuild to pick up smaller PHP chunks for OPcache, direct HTML output for more JSX and fewer waits in async code. Deploy the complete plugin tree so each route can load its chunks.",
      },
      {
        topic: "Database reads",
        href: "/docs/core/queries-and-access#read-one-record-or-a-page-of-results",
        text: "The compiler can omit unused columns across server helpers and branches. The runtime reuses prepared statements within a database session and invalidates them when the session changes.",
      },
      {
        topic: "References in tables",
        href: "/docs/reference/storage-migrations-revisions#migration-files",
        text: "If a `table()` references a post, page, user or term, your next build adds one migration with an index for that field. Commit it. A site with `SP_DISABLE_AUTO_MIGRATE` needs `wp spacepress migrate` after this update. Loading the records of one post, and deleting a post, no longer reads the whole table.",
      },
      {
        topic: "Browser caching",
        href: "/docs/core/pages-and-islands#check-a-public-response",
        text: "Unchanged builds keep the same asset URLs. Test a public page with `If-None-Match` to check whether the browser can reuse its copy.",
      },
      {
        topic: "Automatic prebuilding",
        href: "/docs/core/pages-and-islands#page-caching-on-wordpress",
        text: "Fixed pages that use components, props or `metadata()` are now prebuilt by themselves when every visitor gets the same output. Visitors can get a saved copy for up to an hour. If a plugin prints something that changes on such a page, add `export const prerender = false`.",
      },
      {
        topic: "Prebuilt pages",
        href: "/docs/operations/deploy-wp-cloud#serve-prebuilt-pages-with-nginx",
        text: "Hosts can opt into a separate public mirror for nginx. Keep the private prebuild directory behind WordPress and check how the page cache handles updates.",
      },
      {
        topic: "Collection lists",
        href: "/docs/core/pages-and-islands#list-a-collection",
        text: "Use `CollectionLoop` to render typed items with the WordPress Query Loop. It handles pagination and automatically filters category and tag archives.",
      },
      {
        topic: "RSS and Atom",
        href: "/docs/core/pages-and-islands#feeds",
        text: "Collections with permalinks and their taxonomy terms get feeds automatically. Feeds only include content a signed-out visitor can read.",
      },
      {
        topic: "React links",
        href: "/docs/core/pages-and-islands#navigate-with-link",
        text: "Import `Link` from `spacepress/app` in React islands. Root-relative links stay on the preview host. On native pages, use `reloadDocument` for a full page load.",
      },
      {
        topic: "Document trees",
        href: "/docs/core/pages-and-islands#render-a-nested-document",
        text: "Server components can render nested blocks with recursive TypeScript aliases. A `switch` on a field like `block.kind` narrows the available properties in each case.",
      },
      {
        topic: "Block editing",
        href: "/docs/core/pages-and-islands#components-as-blocks",
        text: "Standalone and embedded editors load React blocks before opening saved content. Imported HTML stays in a Custom HTML block when conversion would change the markup.",
      },
      {
        topic: "Admin dashboard",
        href: "/docs/operations/admin#gutenberg-experiment-defaults",
        text: "The standalone dashboard shows shortcuts to your collections. Spacefast keeps its own dashboard and navigation on hosted sites.",
      },
      {
        topic: "Editor discovery",
        href: "/docs/operations/admin#find-the-editor-for-a-page",
        text: "Hosts can pass a local path to `<app>/editing-describe` to find the record behind a page and the editors available to the signed-in user.",
      },
      {
        topic: "Download tiles",
        href: "/docs/core/pages-and-islands#list-public-files",
        text: "The `FileList` component displays downloads as tiles. Ordinary lists of links keep their existing styles.",
      },
      {
        topic: "Image sizes",
        href: "/docs/operations/deploy-wp-cloud#wp-cloud-hosting-notes",
        text: "Public WP Cloud sites can serve named sizes and focal-point crops from the upload domain without storing extra image files.",
      },
      {
        topic: "WordPress REST API",
        href: "https://github.com/spacefast/spacepress/pull/746",
        text: "WordPress now handles requests that pass `rest_route` in the query string or a form submission, even when a SpacePress page matches the path.",
      },
      {
        topic: "React page editing",
        href: "/docs/operations/admin#edit-a-react-page",
        text: "Find a section by its own words in the sidebar, then edit only its fields. If someone else saved the page first, the editor stops your save instead of overwriting theirs. Add `export const editable = true` to a page or component file to let editors and administrators change its text. Files without it stay in code.",
      },
      {
        topic: "Interrupted uploads",
        href: "/docs/core/actions-jobs-routes#continue-an-interrupted-upload",
        text: "Uploads from the generated client continue after a dropped connection and store each file once. A bucket’s `maxBytes` is now the real limit, so check buckets that relied on PHP’s lower one.",
      },
      {
        topic: "Social cards",
        href: "/docs/core/pages-and-islands#render-a-social-card-per-page",
        text: "Put `opengraph-image.tsx` next to a page to draw its card. SpacePress caches the image and draws it again when its content changes.",
      },
      {
        topic: "Sitemap",
        href: "/docs/core/pages-and-islands#sitemap",
        text: "The sitemap lists the home page and the URLs a dynamic page returns from `staticParams()`. Set `metadata.modified` to give a page its date.",
      },
      {
        topic: "Page language",
        href: "/docs/core/pages-and-islands#head-tags-with-metadata",
        text: "Set `metadata.lang` on a page or layout. A right-to-left language also sets the text direction.",
      },
      {
        topic: "Playground",
        href: "/play",
        text: "Choose Run in WordPress to try an async page in Playground. Async rendering works without PHP Fibers. Successful builds separate compiler hints and migration warnings from errors.",
      },
    ],
  },
  {
    id: "v1-0-1",
    title: "1.0.1",
    date: "2026-12-11",
    dateLabel: "December 11, 2026",
    compare: "v1.0.0...v1.0.1",
    changes: [
      {
        topic: "Type checking",
        href: "/docs/operations/cli-and-deploy#build-commands",
        text: "Run `spacepress check` without a `tsconfig.json`. Use `--json` to read TypeScript errors in `typeDiagnostics`.",
      },
      {
        topic: "Project layout",
        href: "/docs/getting-started/project-structure",
        text: 'Set `dir: "."` in `defineConfig` to keep application files at the project root instead of inside `sp/`.',
      },
      {
        topic: "Public downloads",
        href: "/docs/core/pages-and-islands#list-public-files",
        text: "Pass root-relative paths to `FileList` to link files in `public/`. Use the original filenames, including spaces.",
      },
      {
        topic: "Interactive lists",
        href: "/docs/core/pages-and-islands#use-client-interactive-islands",
        text: "List templates can filter a row’s children with `row.items.filter(item => item.done)` without reading an empty row during server rendering.",
      },
      {
        topic: "Markdown imports",
        href: "/docs/integrations/markdown-sync#references-and-terms",
        text: "With `seed: true`, `spacepress check` and `spacepress build` validate fields and resolve local references by slug. If a seed fails, all collections roll back together. Two-way sync still requires UIDs.",
      },
      {
        topic: "Private uploads",
        href: "/docs/reference/host-contract#hooks-a-host-implements-or-listens-to",
        text: "Hosts can set `sp_private_dir` to store private uploads outside the web root. Changing the directory leaves existing files in place.",
      },
      {
        topic: "Outgoing requests",
        href: "/docs/reference/host-contract#hooks-a-host-implements-or-listens-to",
        text: "Webhooks, Git dispatches and S3 uploads now follow the same network address restrictions as `fetch`.",
      },
      {
        topic: "Revision history",
        href: "/docs/reference/storage-migrations-revisions#revision-history",
        text: "Schema migrations keep the revisions table and restore it if a previous migration marked it as retired.",
      },
    ],
  },
  {
    id: "v1-0-0",
    title: "1.0.0",
    date: "2026-12-04",
    dateLabel: "December 4, 2026",
    compare: "v0.3.2...v1.0.0",
    changes: [
      {
        topic: "Upgrading from 0.3",
        href: "/docs/core/schema-and-storage#field-builders",
        text: "Use `f` for field builders, such as `f.text()`. Query and mutation handlers take context first and input second.",
      },
      {
        topic: "React islands",
        href: "/docs/core/pages-and-islands#react-islands-with-npm-packages",
        text: "Use React 19 and npm packages in interactive components. SpacePress can prerender islands with static props at build time and hydrate them in the browser.",
      },
      {
        topic: "Live updates",
        href: "/docs/integrations/astro-and-clients#react-hooks",
        text: "The `optimistic` callback in `useMutation` can read and update cached queries with `store.getQuery` and `store.setQuery`. Failed writes roll back those changes.",
      },
    ],
  },
];
