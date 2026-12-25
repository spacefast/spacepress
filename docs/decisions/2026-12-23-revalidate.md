# Refresh imported static data with WP-Cron

An imported `getStaticProps` ran in Node before each build and never again. `revalidate` did nothing, and an
address `getStaticPaths` didn't list answered 404 whatever `fallback` said. Now such a loader also compiles to
PHP, as `getServerSideProps` already did, and WordPress keeps its answers.

## How a page gets its answer

`data/build.mjs` still writes the page with the build's answer, which the build renders to HTML. A page that needs
more also exports `kept`: `until` says when the build's answer is out of date, and `load` gives the next one.
SpacePress (`SpacePress\Render\Revalidate`) gets the kept answer before the page renders and passes it as a prop, or
null while the build's own is the latest. It never makes a visitor wait for a refresh.

A visit starts each refresh, and it is for that page only. The first visit to reach WordPress after the window gets
the saved page and schedules one `wp_schedule_single_event`. Nothing runs on a timer, and a page nobody visits is never
refreshed. `/llms.txt` and other lists that render pages are not visits. On a host that sets `DISABLE_WP_CRON`, the
event waits for the host's own cron run.

The event names the build and the address, so WordPress itself drops duplicates. It does nothing when either no longer
fits, before `load` or any code of the page runs. Otherwise it calls `load`, and never renders the page. A named lock allows one refresh of an
answer at a time, and has simultaneous first visits to one unlisted address wait up to five seconds for one request.
At most 100 refreshes wait at once, because WordPress reads all of its events on every request.

We used WP-Cron rather than Action Scheduler or `job()`. A job leaves a row and an action for each run, which a page
with `revalidate: 1` would pile up, and an importer that declared jobs and tables would give each app migrations.

## One answer for everyone

What `load` returns is shown to every visitor, so it must not be able to depend on one. An earlier version was a
function, `revalidated(page, load)`, that a page called while it rendered. Its closure could keep the page's `user` or
`search`, and one visitor's data was stored for all. Refusing closures in that call would still have left the loader
running in the middle of the page.

As an export of the module, `load` has nothing to capture. It gets the address's `params`. The compiler refuses `db`,
WordPress functions, abilities, private files, jobs, markup and form state in it and in every function it calls. Its helpers and module
values are compiled apart from the rest of the app's, so a page can't leave something in a shared `let` for it. It runs
signed out, without a post's password cookie, and to its end before the page starts. So nothing of the page runs signed
out meanwhile.

This is for pages the importer writes. It isn't documented as something to write by hand: a hand-written page that
reads an outside service can use `export const revalidate`.

## What is kept

One option per address, not autoloaded. Transients can vanish at any time, and "the last good answer stays" can't
rest on one. Each answer names a hash of the build, and another build's counts as missing. Options are named by address, so a new build replaces them and nothing has to be deleted.

Anyone can ask for an address the build didn't list, so those share 1,000 slots chosen by a hash of the address.
Two addresses in one slot take turns. Answers over 128 KB are not kept for them. An address the loader says is not found
is remembered for up to a minute, so that repeated visits don't each ask the outside service. Those have 1,000 slots of
their own and can't push an answer out.

A refresh that fails, or that a signed-out visitor's `access` stops, moves the answer's deadline by its own window,
between 3 and 30 seconds.

A loader that fails at an address the build didn't list leaves a mark in those slots too, for ten seconds. Visitors get
the error meanwhile, and the outside service isn't asked for each of them. An answer that is already kept is not touched.

## What a new build is

A build may exist only because the data changed, so one with the same source has to drop the answers too. The compiled
code alone doesn't tell the two apart: an answer without `revalidate` stayed when only an unlisted address had changed.

The compiler gives the same output for the same files, and `spacepress push` relies on that to say that there is nothing
to deploy. So the compiler adds no time or random number of its own. `data/build.mjs`, which `npm run build` starts, writes
when it ran into `kept.built` of each page that keeps answers, and the hash covers those and the compiled code. The rest of
the page, its compiled code and pages that keep nothing come out the same. The cost: an app with such pages is a new
deployment after each `npm run build`. `spacepress build` by itself doesn't run the loaders, so it isn't a new build here.

## Addresses the loader asks for

`fetch()` sends an address as written, except that a space, a control character, a `\` and letters outside ASCII are
percent-encoded, as Node writes them (`%C3%A9`). cURL encodes such letters in a path too, but some versions write
`%c3%a9`, which a service that compares the text can miss, and in a query it sends them raw. The rest is handed to cURL
byte for byte; newer versions of it write the escapes in a path in capitals. A host with such letters is converted by
itself. A redirect is followed the same way.

An address whose path holds `.` or `..` as a segment, written out or encoded, is refused. Some services resolve those and
some don't, so an app can't know what it asks for. This also refuses a `../` an app's author wrote, which has to be
written out. A redirect from the service may still hold one. A `URL` object resolves them before `fetch()` gets it, as the
standard says, so there the app has to encode its values first.

This differs from Node on purpose. Node parses an address and writes it anew. An app's address says what it means to ask
for, and nothing between the app and the service should change that.

## Shared caches

A page's `s-maxage` is at most the time its answer has left, and one second for an old answer. `stale-while-revalidate`
only gets what is left after that, and the Markdown copy is sent with the same limit. A changed answer
purges the address through the same path as an edited page. `export const revalidate` on a page sets the window in
the route plan. The importer writes it for App Router pages, taking the shortest of the page and its layouts. Those
pages already load their data on every render, so there is nothing to keep.

## Limits

- PHP can't render React. Until the next build, changed data and unlisted addresses appear when JavaScript runs.
- The loader needs its environment variables on the site, and `fetch()` there reaches public HTTPS addresses only.
- Visits to many different made-up addresses still each ask the outside service once a minute. Spellings of one address
  that the service treats alike, such as `b%23x`, each take a slot too.
- A layout that turns visitors away in its own code, and not with `access`, doesn't stop the loader. They don't see the
  answer. The importer refuses such layouts.
- Two builds that answer at the same time share one kept answer per address, so each switch between them loads it again.
- A loader that formats dates or numbers without naming a locale or time zone uses the server's.
- `output: "static"` refuses `kept` and `revalidate`, because nothing changes a written file.
- `fallback: true` waits for the data, as `"blocking"` does.
- When the compiler or the importer refuses a loader, the import goes on without it: that page stays as at the last
  build, and the report says why. Otherwise an app that imported before could stop importing.
- `res.revalidate()`, `revalidatePath()` and `revalidateTag()` are not converted. They need a map from Next.js's paths
  and tags to addresses, and the first is called from code that decides who may call it.
