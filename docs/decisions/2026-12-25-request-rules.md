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
from a visitor. An answer that read a header or a cookie is never stored in a page cache.

The router decodes an address before it compares it. Next.js answers 404 at `/%6Dembers` when `/members` has a check;
SpacePress runs the check there. That is the stricter of the two.

## Public files behind a proxy

A web server sends a file in `public/` by itself, at its own address and at one under `/wp-content/`, where no rule
runs. The import used to read the proxy's code and matcher to tell whether it could keep a visitor from a file, and
refused such files. Two reviews found proxies it misread: an answer kept in a variable, a matcher with a space or an
umlaut, a proxy that fails when a cookie is missing. So nothing judges the proxy any more.

When an app has `sp/app/proxy.ts`, or a redirect or `beforeFiles` rewrite with a `has` or `missing` condition on a
header, cookie or query, only the files that pages load stay in `public/`: styles, scripts, source maps, pictures,
fonts and web manifests. The compiler writes every other file to `sp/app/files/<sha256>.php`, behind
`<?php __halt_compiler();`, so opening that address prints nothing. PHP sends the file at its own address, after the
rules ran, for exactly the path they let through. It answers `HEAD`, ranges and conditional requests, and reads the file
in pieces. A request that the rules leave to WordPress, such as one with `?rest_route=`, gets no such file.

This holds for apps written by hand as well as imported ones. What changes for them:

- A PDF, video, `robots.txt` or `.well-known` file goes through PHP, which costs more than nginx does. It is
  `private, no-store` when the proxy ran for it, and has no `Access-Control-Allow-Origin`.
- An import that gives such a file an asset address (`./file.pdf?url`) fails the build. Put the file in `public/` and
  write its address.
- The app plugin's ZIP leaves these files out, because it lies beside the plugin's folder in `wp-content/plugins/`.
  Copy the folder, as the deploy guide says. On a site made from the ZIP they answer 404, and the log says why.
- `sp/app/edge-rules.json` tells WP Cloud's edge not to cache addresses with these files' extensions.

Pictures, scripts and the other files for pages keep their address under `/wp-content/`, because every page would wait
for PHP otherwise. The import says how many there are, whatever the matcher says. Private pictures don't belong there.

## A proxy's cookies

`response.cookies` and the `set-cookie` headers of a response are one thing in Next.js, and a proxy may decide by either.
The import's stand-in for `next/server` is a port of Next.js's own code for them, and `Headers` in PHP keeps each
`set-cookie` value apart, as Node does. A list of 900 orders of calls is compared with what Next.js 16.4.5 answered.

## Content read before the build

Functions that read content files run in Node before the build, and the site keeps their answers. An answer that depends
on the build machine can publish a draft. Watching for `process.env.NAME` and `new Date()` missed
`schema.parse(process.env)` and a dozen other ways to ask. So the getters now run in a process of their own, with an
empty environment but for `NODE_ENV` and with Node's permission lock on. Every built-in module and every global is in one of
three groups: a list of those that answer the same everywhere, a stand-in that does, or a refusal that stops the build
and names the file. Something new in Node lands in the third group.

- The app's own code gets `process.cwd()` and `process.env.NODE_ENV`, and nothing else of `process`, also when it passes
  the object on.
- Nobody may go through all of `process.env`. A package that asks for a variable this machine or an `.env` file sets
  stops the build. One it asks for that is set nowhere is undefined, as packages do that for settings of their own.
  The original site could have set it elsewhere, and the build can't know that.
- The clock, chance, timers, file times, other programs, threads, `os` and the network stop the build, also while a package
  loads.
- Text without a named locale is formatted as `en-US` in UTC, as on a server.
- Each getter runs twice, with other seeds for hashes and chance inside Node. Answers that differ stop the build.

A package that reads the clock when it loads can't be used by a getter, even when the answer doesn't depend on it. Giving it a
false time was tried: two fixed times can agree on an answer, such as whether a day is in the past, that today's
wouldn't.

This needs Node 22.15. Handlers with `force-static` still run with the build's own variables, as in `next build`.

## Built-in methods PHP lacks

The build refuses a call of a missing JavaScript method only when it surely runs, on a value that is surely JavaScript's
own. A test in front of a call can take any form, and an unknown value can be an object of the app's, so every other
call gets a warning with its line. The import repeats these in its report.

Reading a missing method without calling it throws too, so that a test for it never quietly takes the other way. The
exception is what Node 22 lacks as well: `Map.getOrInsert`, `Map.getOrInsertComputed`, `Date.toTemporalInstant` and
`Math.f16round` read as `undefined`. Node 26 has them, so an app that asks first takes its fallback here and not there.

`i` without `u` compares single UTF-16 units by their capital, and PCRE's `i` doesn't. The pattern and a copy of the
text are now put in capitals and compared exactly, by a list made from Node (`RegExpCase`). A test asks Node about
every unit. It costs one more pass over the text for such patterns.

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
