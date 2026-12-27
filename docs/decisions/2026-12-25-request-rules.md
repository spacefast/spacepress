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

## One address

Three reviews found the same kind of fault. The proxy decided about one address, and another was shown. `Host: x?` turned
the path into a part of the query, for the proxy alone. `/members//notes` was another page to the rules than to the
router when a live region was asked for. Each fix closed one form of it.

`SpacePress\Wp\Address` is now the only place that reads a path, a query or a host. Rules, the matcher, the proxy, the
router, closed files, live regions, Markdown copies, prebuilt files, caches and lists take this object and not text, so
new code can't bring a reading of its own. PHP stops with a type error where it tries.

- An address that two readers could take for different ones isn't `clear`: one with `//`, `.` or `..` as a folder, a
  backslash, `#`, a control character, a `%` without two digits after it, `%00`, or bytes that aren't UTF-8. An app with
  rules answers 400 there. Repeated slashes and backslashes in a request still get Next.js's redirect first. Next.js
  answers 404 or 308 for some of the others.
- The host has to be a name or an IP address with an optional port. Anything else is 400 in an app with rules, also two
  `Host` headers, an empty one, and a name with letters outside ASCII, which browsers send as `xn--…`.
- Before the proxy runs, the URL made for it is parsed as its own code will parse it. Path, query and host must be
  exactly those that will be shown, or the answer is 400. An address that a rewrite makes is checked in the same way.

An app without rules keeps the addresses it had.

The proxy gets the real query, because it is the app's own code: `?token=` used to reach it as `[redacted]`, so sign-in
links broke. One name is left out, `__`, the secret of a Spacefast share link, as in `req.query`. It goes along with a
rewrite or a redirect to the same site. `route.ts` handlers still get the redacted `req.url`.

What someone writes in WordPress has more addresses than its own. `/PLAN/`, `/?pagename=plan`, a search, a feed, core's
REST API and an oEmbed answer all showed a page whose address the proxy keeps closed. They now ask the rules for the
page's own address. Lists leave out what a visitor without cookies may not open, also for one who may. Whoever may edit
the page still finds it. SpacePress's own data API and core's comments follow their access rules and not the proxy, and
the number of results that REST counts can include a page it leaves out.

5,000 generated requests at every way into a closed page found none open, on PHP's own server and behind nginx 1.24 and
1.29. The code before had 99 answers with closed content among 900. An earlier run of the sweep found one more way, a
`PUT` to `/open/?pagename=plan`, which is closed too. Against Next.js 16.4.5, only requests that met the proxy's own
check got more here, such as `/m%65mbers` with the cookie, where Next.js answers 404.

## Public files behind a proxy

A web server sends a file in `public/` by itself, at its own address and at one under `/wp-content/`, where no rule
runs. The import used to read the proxy's code and matcher to tell whether it could keep a visitor from a file, and
refused such files. Two reviews found proxies it misread: an answer kept in a variable, a matcher with a space or an
umlaut, a proxy that fails when a cookie is missing. So nothing judges the proxy any more.

When an app has `sp/app/proxy.ts`, any redirect or any `beforeFiles` rewrite, only the files that pages load stay in
`public/`: styles, scripts, source maps, pictures,
fonts and web manifests. The compiler writes every other file to `sp/app/files/<sha256>.php`, behind
`<?php __halt_compiler();`, so opening that address prints nothing. PHP sends the file at its own address, after the
rules ran, for exactly the path they let through. It answers `HEAD`, ranges and conditional requests, and reads the file
in pieces. A request that the rules leave to WordPress, such as one with `?rest_route=`, gets no such file.

For a while only rules with a condition on a header, cookie or query counted. A redirect from `/internal/:path*` for
every host but one closes files as well, and so does one without any condition. No example, page of the docs site or
test app but the ones about these rules has such a rule beside a file that pages don't load, so nothing is told from a
rule's pattern or conditions any more. `trailingSlash`, `afterFiles`, `fallback` and `headers` don't count: none of
them answers at a file's address before the file does.

Such a file has one address, its own name. `/docs/` doesn't open `docs/index.html`, and neither do an address under
`/wp-content/`, one behind `/index.php` or one with `?rest_route=`. A rule sees the address, so a second one is a way
around it. Apps without such rules keep these addresses.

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

### On a host that publishes files by itself

Spacefast publishes every file that the capture lists in `publicFiles`, and serves it before SpacePress runs. The list
now has only the files that stay with the web server, by the function that splits `public/` in a normal build. The
others travel inside `app.spacepress.json`, which a host keeps, and the compiled site names their addresses in
`pagePaths`, so the host passes them on to the app.

The capture says `guarded: true`. A compiler from before these rules stops there ("unknown field `guarded`") instead of
building a site without them, and this compiler refuses a capture that has such rules and doesn't say so, or that has a
closed file beside it. An app without such rules has the capture it always had.

### A build after one without such rules

- The document root's links to such files go on the first request that reaches PHP, before a rule answers it. Until then
  the web server follows them. Only links that SpacePress recorded and that still lead into a build's `public/` go.
- A site that takes builds over HTTP removes the copies earlier builds have under `spacepress-assets/`, when the store
  still has the same file, and puts them back when such a build goes live again. A network shares that folder, so there
  it only writes to the log.
- A plugin folder that was copied over the old one still has the old files. Nobody can tell them from files the owner
  added, so they stay. The build and the deploy guide say to replace the folder, `public/.htaccess` closes them on
  Apache, and Site Health and the log name them.

## What a visitor's headers can say

Next.js passes a proxy's decision along in headers such as `x-middleware-next`, and takes those names from every
request first. The import's proxy didn't. One that answers with the request's own headers
(`new Response(null, { status: 401, headers: request.headers })`) then let in any visitor who sent
`x-middleware-next: 1`. SpacePress takes the same eleven names of Next.js 16.4.5 from a request where PHP reads its
headers, and the stand-in for `next/server` does it again. An app may still write them itself, as in Next.js.

PHP also leaves out names that a web server acts on in an answer, such as `X-Accel-Redirect` and `X-Sendfile`, since the
same copying would let a visitor choose a file. Next.js's router headers (`rsc`, `next-router-*`) aren't shown to a proxy
or to `headers()`, and `x-forwarded-*` is filled in when no server in front has set it, both as there.

`request.clone()` returned the request itself, so what a proxy did to the copy showed in the original. It now gives a
copy with its own headers and a body that can be read once per copy. As in Next.js, it is a plain `Request`, without
`cookies` and `nextUrl`.

nginx drops a header whose name has an underscore. PHP gives `x_vip` and `x-vip` one name, so rules and proxies leave out
the first as well. Behind php-fpm the web server has to do that, as nginx does by default.

Hosts such as Vercel, Netlify and Cloudflare add headers that a visitor can't forge there. On another host anyone can
send them. The import refuses a proxy that reads one of a certain host. For `x-real-ip` and `x-forwarded-for`, which a
new host may set as well, and for code outside the proxy, it prints a note with the line.

600 generated proxies were asked with random headers here and in Next.js 16.4.5, and no visitor
got a closed file or page here that Next.js kept from them.

## What a cache may keep

An answer of the proxy, and a page it ran for, is `private, no-store`, also when the proxy itself says `public`. The
same holds for a page or redirect whose rules asked for a header or a cookie. Caches leave tracking parameters such as
`gclid` and `utm_source` out of their key, so a rule that asks for one makes the answer private too, whether the
parameter was there or not.

A prebuilt file is only looked up after the rules have run, and it answers for its own page. When a rule or the proxy
leads a visitor without cookies to another page, the build stores no file for that address. It used to store what that
visitor saw, and show it to those the proxy let through as well.

`nextUrl` writes an address as Next.js does: `127.0.0.1` and `[::1]` are `localhost`, a user name and an empty `?` or
`#` are left out, and another path keeps the slash at the end that the request had or lacked.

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
- The project lies at `/spacepress-app` for the getters, wherever it really is: in `process.cwd()`, `import.meta`,
  `__dirname`, `createRequire`, errors and folder listings. Nothing outside the project can be read by any of these
  ways but installed packages, which get an invented place too.

Many packages ask for the time or chance while they load and never use it in an answer. Two fixed times aren't enough to
prove that, since both can agree that a day is in the past. So a package's code gets a value in the first run that
throws whenever something is done with it, and an ordinary one in the second. If the first run ends, nothing used it. The
message names the package that asked. The app's own code is refused at once, as before.

A package can ask what kind of value it has without using it, and take another way in the first run
(`typeof now === "number" && now > end`). So when a package asked for the time or chance, two more runs follow: one in
the year 9999 and one now, with other random values. The second run is in 2001. An answer that depends on a date
between those differs in one of them.

A few packages do use such a value, without it reaching an answer: lodash's guard against calls in quick succession, the
time limit of vscode-textmate, the marks some packages make of `Math.random()`, the number of threads fast-glob takes,
and debug's list of variables. Each is allowed at exactly that call. This is a list of code that was read, so another
version that asks elsewhere is refused.

This needs Node 22.15. Handlers with `force-static` still run with the build's own variables, as in `next build`.

## A check in a layout

A layout may only become part of the page when it shows its children to everyone, since the import can't carry over one
that doesn't. The rule is that the children are always shown, without a condition. A name in the markup is followed to
what it is in its scope, so a local `Suspense` isn't React's. Refused as well: a loop that may not end, code
that the import sees can throw for some requests, and `hidden`, `popover` or a `style` with a value that isn't constant. A class name made from the
request is allowed. It can hide something on the screen, but the text was sent either way, in Next.js too.

The import can't see every way to throw. A layout that throws all the same keeps its page closed: the answer is 500 and
has none of the page's content.

## Built-in methods PHP lacks

The build refuses a call of a missing JavaScript method only when it surely runs, on a value that is surely JavaScript's
own. A test in front of a call can take any form, and an unknown value can be an object of the app's, so every other
call gets a warning with its line. The import repeats these in its report.

Reading a missing method without calling it throws too, so that a test for it never quietly takes the other way. The
exception is what Node 22 lacks as well: `Map.getOrInsert`, `Map.getOrInsertComputed`, `Date.toTemporalInstant` and
`Math.f16round` read as `undefined`. Node 26 has them, so an app that asks first takes its fallback here and not there.

`i` without `u` compares single UTF-16 units by their capital, and PCRE's `i` doesn't. The pattern and a copy of the
text are now put in capitals and compared exactly, by a list made from Node (`RegExpCase`). A test asks Node about
every unit. It costs one more pass over the text for such patterns. The capitals of recent texts are kept, up to 4 MB, so
that testing the same texts in turn makes that pass once for each.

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
