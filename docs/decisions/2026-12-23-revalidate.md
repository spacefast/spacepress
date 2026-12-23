# Refresh imported static data with WP-Cron

An imported `getStaticProps` ran in Node before each build and never again. `revalidate` did nothing, and an
address `getStaticPaths` didn't list answered 404 whatever `fallback` said. Now such a loader also compiles to
PHP, as `getServerSideProps` already did, and WordPress keeps its answers.

## How a page gets its answer

`data/build.mjs` still writes the page with the build's answer, which the build renders to HTML. A page that needs
more first calls `revalidated()` from `"spacepress/server"` (`SpacePress\Render\Revalidate`). It returns null while
the build's answer is the latest one, and the kept answer otherwise. It never makes a visitor wait for a refresh.

A visit starts each refresh, and it is for that page only. The first visit to reach WordPress after the window gets
the saved page and schedules one `wp_schedule_single_event`. Its arguments name the option, so WordPress itself drops
duplicates. Nothing runs on a timer, and a page nobody visits is never refreshed. On a host that sets
`DISABLE_WP_CRON`, the event waits for the host's own cron run.

The event renders the page as a signed-out visitor. That runs the page's own code with its own
parameters, so there is no second list of loaders to keep in step with the pages. A named lock allows one refresh
of an answer at a time. At most 100 refreshes wait at once, because WordPress reads all of its events on every
request. A later visit schedules the rest.

We used WP-Cron rather than Action Scheduler or `job()`. A job leaves a row and an action for each run, which a page
with `revalidate: 1` would pile up, and an importer that declared jobs and tables would give each app migrations.

## What is kept

One option per address, not autoloaded. Transients can vanish at any time, and "the last good answer stays" can't
rest on one. An answer names its build, and another build's counts as missing. Options are named by address, so a
new build replaces them and nothing has to be deleted.

Anyone can ask for an address the build didn't list, so those share 1,000 slots chosen by a hash of the address.
Two addresses in one slot take turns. Answers over 128 KB and `notFound` are not kept for them, so made-up
addresses store nothing.

## Shared caches

A page's `s-maxage` is at most the time its answer has left, and one second for an old answer. A changed answer
purges the address through the same path as an edited page. `export const revalidate` on a page sets the window in
the route plan. The importer writes it for App Router pages, taking the shortest of the page and its layouts. Those
pages already load their data on every render, so there is nothing to keep.

## Limits

- PHP can't render React. Until the next build, changed data and unlisted addresses appear when JavaScript runs.
- The loader needs its environment variables on the site, and `fetch()` there reaches public HTTPS addresses only.
- `fallback: true` waits for the data, as `"blocking"` does.
- When the compiler or the importer refuses a loader, the import goes on without it: that page stays as at the last
  build, and the report says why. Otherwise an app that imported before could stop importing.
- `res.revalidate()`, `revalidatePath()` and `revalidateTag()` are not converted. They need a map from Next.js's paths
  and tags to addresses, and the first is called from code that decides who may call it.
