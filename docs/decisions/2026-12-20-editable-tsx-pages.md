# Edit a fixed React page in Gutenberg and keep its source in Git

React layouts own the header, footer, and site styles for apps under `sp/app/`. A root layout or one designated group wraps WordPress Pages in Gutenberg and on the public site. WordPress still needs an active theme, so the runtime selects a minimal internal theme without rewriting the saved theme options. Sites without an app can use their installed theme.

Static routes keep their locked WordPress Page identities for menus, permalinks and SEO plugins. Admin Home links directly to the editable routes. The Pages list is for native WordPress Pages and Markdown documents. A page created in Gutenberg stays in WordPress until a developer supplies a file.

An editor should be able to change a heading without converting a page into blocks or maintaining a second file. The compiler identifies display literals in a server-rendered page with a fixed, unguarded path. It leaves handlers, layout and computed values in the application. An explicit prebuild or a static export keeps a page entirely in code.

Editing is opt-in. A page or component file has editable text only if it says `export const editable = true`, and each file decides for itself. At first every eligible page was editable unless it said `editable = false`. That let people change text on a live site that its developer never meant to hand over. The build still lists the fields of a page that doesn't opt in, marked as closed. Nobody can open it, but edits saved under the earlier rule keep showing for the same source and can still be synced.

An eligible page gives up automatic immutable prerendering. It can still use the public page cache. A save updates a route-specific set of overrides and announces a purge for the page. Gutenberg gets a private, revisionable document with one locked block only when someone opens the editor. The preview runs the compiled component with the editor's values inside the existing layout canvas. Visiting a route or listing editing destinations creates no document.

Source identity is the digest of the page file with line endings normalized. The runtime applies overrides only to their source version. Installing a build with the edits records which save it incorporated so a later copy change cannot revive that save as a conflict. An incompatible build serves its own defaults and preserves pending edits for review.

WordPress exports values and a base digest. The CLI derives byte ranges by parsing the local file, changes just the literals, then parses the result again to verify every field. It writes changes only against the matching base or a previous pull from that base. Even a change to an unrelated class can require review. This conservative rule prevents an edit from silently moving to another heading after a refactor.

## Text in component files

The file owns its text, not the route. The same literal can render on two routes, so an override belongs to the file and has one value everywhere. Each edited file has one autoloaded option, which keeps a public render free of a query per file. Its source digest covers only that file, so a code change holds the edits of that file and leaves the others live.

The compiler reads every branch of a component. It follows an object of texts to its literals through the object itself, because one expression such as `t.title` can show several languages. The function call graph then says which pages can show each field.

That list is not what an editor may see. A branch can hold text for staff. For each request the runtime renders the page as that editor, once plain and once with marks. A field counts only if its mark is in the marked page and its text is in the plain one, which that editor can already read. Text made only of punctuation is left out. Defaults of component fields never enter the block registry, which every editor loads.

A file that several views can show is a private "Shared content" record with its own revisions. Gutenberg saves it as a separate entity, so its save panel names the record and lets an editor leave it out. A record read by ID, in a list, through its revisions or by search returns no text. Only a request that names a page returns text, and only what that page shows the reader. The revision token names the fields the reader received and is bound to them, so a save cannot name another field.

Text of a file that one page uses stays with that page. Its document keeps those values in the post excerpt. The previous runtime does not change the excerpt, so its documents and keys stay valid after a rollback.

The previous runtime can print and search an excerpt, a shared record and their revisions, and it does not know who may read their text. It shows protected post meta only in the WordPress export file. That takes the `export` right, which administrators have and a plugin can give to others. So the document's protected meta holds the copies, and the excerpt, the shared record and their revisions only name one. A copy counts in its own document only. The live value is the file's option, as before.

Core can also keep revisions of post meta itself. It writes, compares and restores that meta apart from the content, so the rules for who may change a text would be needed a second time. With a name in the content, one filter on every post write still covers them all.

If a copy is gone, its revision says nothing about the text, the live text stays and the log says so. This runtime leaves the copies out of a WordPress export, as it does the live text and shared records. A copy of the database has everything.
