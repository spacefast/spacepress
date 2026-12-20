# Edit a fixed React page in Gutenberg and keep its source in Git

React layouts own the header, footer, and site styles for apps under `sp/app/`. A root layout or one designated group wraps WordPress Pages in Gutenberg and on the public site. WordPress still needs an active theme, so the runtime selects a minimal internal theme without rewriting the saved theme options. Sites without an app can use their installed theme.

Static routes keep their locked WordPress Page identities for menus, permalinks and SEO plugins. Admin Home links directly to the editable routes. The Pages list is for native WordPress Pages and Markdown documents. A page created in Gutenberg stays in WordPress until a developer supplies a file.

An editor should be able to change a heading without converting a page into blocks or maintaining a second file. The compiler identifies display literals in a server-rendered page with a fixed, unguarded path. It leaves handlers, layout and computed values in the application. An explicit prebuild, a static export or `export const editable = false` keeps a page entirely in code.

An eligible page gives up automatic immutable prerendering. It can still use the public page cache. A save updates a route-specific set of overrides and announces a purge for the page. Gutenberg gets a private, revisionable document with one locked block only when someone opens the editor. The preview runs the compiled component with the editor's values inside the existing layout canvas. Visiting a route or listing editing destinations creates no document.

Source identity is the digest of the page file with line endings normalized. The runtime applies overrides only to their source version. Installing a build with the edits records which save it incorporated so a later copy change cannot revive that save as a conflict. An incompatible build serves its own defaults and preserves pending edits for review.

WordPress exports values and a base digest. The CLI derives byte ranges by parsing the local file, changes just the literals, then parses the result again to verify every field. It writes changes only against the matching base or a previous pull from that base. Even a change to an unrelated class can require review. This conservative rule prevents an edit from silently moving to another heading after a refactor.
