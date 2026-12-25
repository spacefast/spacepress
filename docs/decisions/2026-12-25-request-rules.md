# Run headers, redirects, rewrites and a proxy before every page

An imported Next.js site often decides a request before a page is chosen: `headers()`, `redirects()` and `rewrites()`
in `next.config`, and `middleware.ts` or `proxy.ts`. The import used to refuse most of them, and a site needed a
must-use plugin written by hand. SpacePress now has the same settings (`headers`, `redirects`, `rewrites` and
`trailingSlash` in `spacepress.config.ts`) and `sp/app/proxy.ts`.

## One place, first

`SpacePress\Wp\RequestRules` runs before SpacePress looks at a prebuilt file, a route or a Markdown copy, in Next.js's
order: repeated slashes, headers, redirects, the proxy, `beforeFiles`, the app's files and exact pages, `afterFiles`,
pages with parameters, `fallback`. Patterns match as Next.js's do, which leaves capitals out of account for the config
and not for a proxy's `matcher`. wp-admin, sign-in, REST and cron are not pages, so no rule runs there.

A proxy can be an access check, so everything that shows a page's content has to pass it. Lists that render pages by
themselves (the sitemap, `/llms.txt`, stored route Pages) leave out an address that a redirect or the proxy may keep
from a visitor. Public files are served without PHP, so the import stops at a file that the proxy could have blocked. Pictures, scripts
and other files that pages load are the exception, and the import names how many there are.
An answer that read a header or a cookie is never stored in a page cache.

The router decodes an address before it compares it. Next.js answers 404 at `/%6Dembers` when `/members` has a check;
SpacePress runs the check there. That is the stricter of the two.

## Addresses WordPress owns

`wordpressUrls: false` turns off feeds, archives, search, embeds, `?p=1` and the other query names, core's sitemap and
robots.txt, and SpacePress's `/llms.txt` and Markdown copies. The app's own files can then answer there. wp-admin, REST
and an editor's previews stay. An import always sets it, because the original site never had these addresses and a
proxy written for that site doesn't know them.

An app that owns its addresses also gets a slash inside one part of an address, written as `%2F`, as in Next.js:
`params.slug` is `a/b` at `/blog/a%2Fb`. Other apps answer 404 there, as they always did, because a page may put the
value in a path.

Links and head files written as paths are printed as paths in every app. A Markdown copy is read away from the page, so
its links have the site's address in them.

## What was left out

- A must-use plugin folder. The rules above cover what such a plugin did for a real site, and code that runs before
  every request without the compiler's checks would be a way around them.
- A rewrite to another site. SpacePress would have to fetch and pass on a page while a visitor waits.
- `basePath: false`, `generateSitemaps` and a `robots.ts` that takes its function from another file. The import stops
  and says so.
