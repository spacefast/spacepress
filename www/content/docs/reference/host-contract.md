---
uid: zr_9d24b40254b01bf6ed82
title: Host Contract
description: Everything a hosting platform may rely on when compiling and mounting SpacePress apps into WordPress.
order: 1
status: published
publishedAt: 2026-11-21T09:21:00.000Z
---
A host such as Spacefast compiles an app and mounts the result in WordPress.
Use the manifest, paths, and hooks on this page to integrate a host.
Generated file layouts and other runtime classes can change between releases.

## Versioning

Read `hostContract` in the compiled tree's `manifest.json` before selecting a
build. Refuse a version your host does not recognize. The integer changes
when a host must change its behavior. Additive changes keep the same version.

Version 2 requires managed commerce hosts to check shipping compatibility
before selecting a build. This check also applies to rollbacks and recovery
after a failed initialization.

## Uploads

`compile-sources <sources> <new-output> <assets> [previous-output]` consumes a
`spacepress.source-bundle.v1` bundle containing `app.spacepress.json`,
`vendor.spacepress.json`, and `manifest.json`. On an update, pass the previous
compiled tree as `previous-output`. Its snapshot supplies the migration baseline.

Publish only the files of `public/` that the capture puts beside the bundle (`publicFiles`), and only those go into
`<assets>`. When the app has `sp/app/proxy.ts`, a redirect or a `beforeFiles` rewrite, the other files are inside
`app.spacepress.json`, which says `guarded: true`. Visitors may get them only from the app, so keep the bundle private
and send requests for the paths in `pagePaths` to WordPress. `compile-sources` refuses such an app when one of these
files lies in `<assets>`, and when the capture was made before SpacePress had these rules.

Before capturing a project with React islands, [generate the browser bundle](/docs/core/pages-and-islands#publish-a-react-island-from-source) and include its manifest, scripts and styles in the same upload. Serve browser assets for the selected build through the loader. On WP Cloud, the optional [public nginx mirror](/docs/operations/deploy-wp-cloud#serve-prebuilt-pages-with-nginx) is separate from the private prebuild directory described below.

## Manifest

A compiled manifest has the format `spacepress.hosted.v1`. It includes
`hostContract`, `compiler`, the platform versions (`wordpress`, `php`, and
`requires`), and the following fields.

| Field | Use |
|---|---|
| `meta` | Optional public title, description, logo, favicon and ogImage. Each image has a `url` and a `kind` of `url` (HTTPS), `public` (site file), `route` (site handler) or `asset` (resolve its `asset` filename in the build). |
| `summary` | Display the app name, collections, tables, actions, identity, and admin settings. |
| `routes` | Match HTTP routes outside `/wp-json` using each entry's `method` and `path`. |
| `pagePaths` | Match page requests for `GET` and `HEAD`. |
| `ownsFrontend` | Check whether SpacePress owns the public frontend. Pages, `not-found.tsx`, or content permalinks can enable it. An external or disabled frontend leaves it false. |
| `host` | Read the integration names below as data. |

For routing, trim one trailing slash and treat `HEAD` as `GET`. In a path
pattern, `:name` matches one segment and a final `*name` matches the remaining
segments. Forward requests for matching paths to WordPress even when the
app has no handler for that method.

Host contract version: **2** (`hostContract` in the manifest).

### Reserved paths

| Path | What |
|---|---|
| `/wp-json/spacepress/v1/*` | SpacePress's HTTP API: kinds, actions, files, `/me`, one route on WordPress's REST server. Every answer is `Cache-Control: private, no-store` with `Vary: Origin, Cookie, Authorization`, except file streams and `/openapi.json` |
| `/identity/*` | SpacePress Identity's issuer and pages, when the app mounts identity |
| `/wp-json/spacepress-identity/v1/*` | SpacePress Identity's REST API |
| `/wp-admin/new/*` | SpacePress Admin, unless the app sets `admin: false`: served by wp-admin's `admin.php?page=spacepress-admin`. Every server (nginx/Pressable/Spacefast and Apache) sends a path that is not a file to WordPress's `index.php`, where SpacePress Admin redirects anonymous visitors to `wp-login.php` and signed-in visitors to `admin.php?page=spacepress-admin&p=<route>` without mutating `.htaccess`. `?embed=1` renders any route without the admin's sidebar for a page that frames it, `&theme=light\|dark` sets its theme, and the framing page changes it with `postMessage({type: 'spacepress:theme', theme: 'light'\|'dark'})`; the admin answers `{type: 'spacepress:ready', route}`, `{type: 'spacepress:route', route}` on each navigation, `{type: 'spacepress:title', title}` on title changes, and `{type: 'spacepress:dirty', dirty}` on unsaved state changes. The Users route is `/wp-admin/new/users` (tabs `/users/list/app` and `/users/list/members` once a member exists) |

The app API is `/wp-json/spacepress/v1`; actions are `POST /wp-json/spacepress/v1/actions/<name>`. The generated client runs each kind operation and action as the app's WordPress Ability at core's run route, `/wp-json/wp-abilities/v1/abilities/<app>/<name>/run`, and uses the app API for media, revisions, `me`, uploads, file streams, live subscriptions and sign-in: route `/wp-json/*` to WordPress and never cache it. The client is a file of the compiled tree (`client/client.js`); the host chooses the URL it serves it at.

### Mount and lifecycle

| Call | When |
|---|---|
| `SpacePress\Loader\Loader::load($root, $build, $options)` | before WordPress initializes, with the build the host selected for this request. `preview: true` marks a preview binding, one that runs on a database of its own and seeds it again for each version: the seed's writes queue no webhook deliveries and no `mail.send` mail (`mail.send` checks the message and resolves to `{ id: "" }`); after the seed a preview sends webhooks and mail like any site. Off by default, which is production |
| `SpacePress\Loader\Loader::initialize($root, $build, $options)` | once per build per site, before the host exposes it: storage upgrades, migrations, identity maintenance, the content seed. A host that can put an earlier version back passes `editsInCode`: the list of that name in the receipt (`ready/<build>.json`) of the live version, or of the version that the new one restores, and `[]` when that has none. The new receipt then says which of the editors' changes this version has in its code, so a version that fails or is rolled back takes its answer along. Without the option, the site's database says it for every version at once |
| `SpacePress\Loader\Loader::restore($root, $build, $options)` | for a build that was initialized before and goes live again, twice: with `phase: 'close'` before the switch, which only takes from visitors the `page.md` pages the build keeps from them (don't switch while a returned step has `closes`), and without options right after it, for the other pages, titles and texts. The site's own edits stay. If the switch fails after `close`, restore the build that stays live |
| `SpacePress\Loader\Loader::inspect($root, $build)` | after mounting with load(..., ['inspect' => true]) and WordPress init, without initialization: returns steps and refusals; a steps entry with id commerce-shipping means the build's declared shipping policy does not match the site's recorded source and current shipping rows |
| `SpacePress\Loader\Loader::sealed($root, $build)` | a sealed build's plugin allow-list, or null; with `Loader::allowedPlugins` and `Loader::keepUnlisted` in the host's own early code, before WordPress reads its active plugins |
| `SpacePress\Loader\Store::gc($root, $keep)` | after the host deletes a version: keeps exactly the builds it still serves |

### Browser assets

Pass `url` to `Loader::load` for the store's browser files. A host that publishes shorter paths can use
`Loader::asset_paths($manifest)` to map store directories to compact directories. The runtime and app
take separate URL-safe prefixes from the first 12 bytes of their SHA-256 digests. Preserve the paths
beneath each directory for imports and stylesheets. Publish only browser files allowed by the host.

A stored build includes `app/<app hash>/browser-assets.json` in the hashed app tree. Its format is
`spacepress.browser-assets.v1`. The `runtime` field identifies the matching runtime revision. Each
entry in `files` has a store path (`path`), a full byte digest (`sha256`), `mime`, `immutable` and an
`alias`. Insert the selected app hash after `app/` or the runtime revision after `runtime/` to resolve
a path. Verify the digest and apply the host's access and file policy before publishing anything.
The inventory grants no access. Keep previews and restricted files behind the host's access checks.

The `mounts` map describes directory aliases. Pass it as the optional second argument to
`Loader::asset_paths`. In aliases, replace `{app}` and `{runtime}` with the respective 12-byte
prefixes encoded as unpadded base64url. An imported file named by its contents can use
`assets/<filename>` across builds. A generated gzip sibling carries its own digest and the
same alias with `.gz` appended. Immutability applies to a versioned alias only. A file under
`public/` can still change at its original root URL. Retained builds without the inventory
keep their existing directory mappings and host checks.

The optional `assetUrl` callback receives the compact path and the original store path, both relative.
Return a URL only when the host can serve it for this request. Return `null` to use the ordinary
`url` plus the store path. WordPress may ask for a directory before a plugin appends a filename.
Only select a static directory after publishing all its browser files. Keep restricted assets behind
the host's access checks. Supplying `assetUrl` makes the host responsible for publishing
and withdrawing the asset pool, so the prebuild skips its own asset copy.

### Hooks a host implements or listens to

| Hook | Kind | What |
|---|---|---|
| `sp_image_allowed` | filter | veto a managed card with `false` when the source page or image is restricted. Receives the current decision and the page and image paths, including any home subdirectory |
| `sp_image_cache_dir` | filter | a dedicated private directory for revocable generated images, isolated by site and preview. It must never be directly web-accessible |
| `sp_mail_transport` | filter | Receives the current result and a normalized `mail.send` message. Optional `attachments` contain `{ filename, contentType, contentBase64 }` with standard padded base64. Return `true` after sending the entire message including attachments, `false` or throw to retry, or return `null` to let WordPress send it through `wp_mail()`. |
| `sp_purge_urls` | action | the root-relative URLs a committed content write changed, for a host's page cache, each with the query string a page was cached under (only parameters the page declares as `search`; a request with any other parameter is answered `private, no-store` and never named here); `/*` after a new build goes live, when every page may have changed, and in place of more than 200 paths. A second argument has the paths that changed when `/*` only stands for too many of them |
| `sp_private_probe_url` | filter | the URL the private-files probe fetches, when the public URL is not reachable from the server |
| `sp_private_dir` | filter | optional: the directory private files (`files()` buckets with local uploads) are kept in, outside anything the web server serves. Returning one replaces `wp-content/uploads/spacepress-private`, its `.htaccess` and the probe: the host vouches that the directory is never served directly. Set it before a site stores any private file; files already under the default directory are not moved |
| `sp_prebuild_url` | filter | the URL a prebuilt page is rendered from, when the site cannot reach its own address (`output: "server"` with `prerender`) |
| `sp_identity_providers` | filter | OpenID Connect sign-in providers SpacePress Identity offers, after the app's own (`SP_IDENTITY_GOOGLE_*`, `SP_IDENTITY_OIDC_*` variables): add an entry keyed by provider name, keep the others |
| `sp_identity_provider_account` | filter | the WordPress user an external identity signs in to the first time, with `($userId, $issuer, $subject, $provider)`: return a user the host already keeps for that person (a Space member), or `0` to let SpacePress Identity create an app user; never matched by email |
| `sp_member_role` | filter | a Space member's role as the host names it, with `($role, $userId)`, shown read-only on the Users screen; members are the `wp_users` rows with `_spacefast_principal_kind` user meta (`_spacefast_principal_avatar_url` is their avatar) |
| `sp_host_label` | filter | optional: the host's name as the Users screen and its refusals show it ("Managed by %s", "Space members are managed in %s."), as plain text; defaults to the `SP_HOST_LABEL` constant, and without either the screen says "the host" and `sp_account.managed_by` is `null` |
| `sp_sync_command` | filter | the command that pulls edits to pages and their text into the project, as SpacePress names it when such edits stop a sync or a push. Defaults to `spacepress sync`; a host with a CLI of its own returns that CLI's command as plain text |
| `sp_members_url` | filter | where the host manages the Space's members, with `($url, $userId)`, linked from a member's row |
| `sp_admin_frame_ancestors` | filter | the `frame-ancestors` sources SpacePress Admin sends (default `'self'`; none on a managed build, where the host's own policy applies); the admin never sends `X-Frame-Options` |
| `sp_identity_rest_cookie_auth` | filter | lets the identity session cookie authenticate the app's REST API (a host serving its own frontend) |
| `sp_fetch_allow_address` | filter | allows an outgoing request to an address SpacePress denies by default: `fetch`, webhook delivery, the git dispatch and the S3 uploads backend share this policy |
| `sp_runtime_loaded` | action | the runtime has booted; register commands and seams after it |
| `sp_connectors_call` | filter | invokes a host-managed connector with `(null, $role, $tool, $args, $context)`: now for `connectors.call(role, tool, args?)` (`$context['mode']` is `call`), or after commit from the built-in `spacepress.connector` job for `connectors.enqueue(role, tool, args?, { key?, delay? })` (`mode` is `queued`, with `jobId` and `attempt`; a `WP_Error`, a throw or `null` retries with backoff; a queued call runs at least once and may repeat, so de-duplicate by `jobId`); register with 5 accepted args to receive `$context`; credentials remain owned by the host |
| `sp_identity_callback_url` | filter | the redirect URI an OpenID provider is sent back to, with `($url, $provider, $pathUrl)`: the default `<prefix>/provider/callback?provider=<name>`, or `$pathUrl`, `<prefix>/callback/<name>`; both are served |
| `sp_auth_prefix` | filter | overrides the OIDC issuer and callback route prefix (default `/identity`, or `SP_AUTH_PREFIX` constant); browser sign-in stays on `wp-login.php` |
| `sp_api_namespace` | filter | overrides the app REST API namespace under `/wp-json/` (default `spacepress/v1`, or `SP_API_NAMESPACE` constant) |
| `sp_inline_stylesheet_limit` | filter | maximum stylesheet size in bytes to inline on a route. Defaults to 4096. Return the integer 0 to serve every imported stylesheet as a separately cacheable file |
| `sp_identity_api_namespace` | filter | overrides the identity REST API namespace under `/wp-json/` (default `spacepress-identity/v1`, or `SP_IDENTITY_API_NAMESPACE` constant) |

### Live updates

| Name | What |
|---|---|
| `sp_realtime_changes` | WordPress action fired once per committed transaction with its change notice `{id, at, changes: [{collection, ops, ids}]}` |
| `SpacePress\Realtime\Publisher` | PHP interface a host implements to send each notice to its realtime transport (`SpacePress\Realtime\Module::publish`) |
| `SpacePress\Realtime\Module::shared($notice)` | the notice with the ids of collections not every visitor can list set to null, for a room every visitor shares |
| `__spRealtime` | the page-wide registry on `globalThis` that every generated client on a page shares; a host script calls `registerRealtimeTransport` from the client to set it |

### Background work

`wp spacepress jobs tick [--limit=<1..100>] [--budget-ms=<ms>]`

### Frontend ownership

Every hosted manifest carries a boolean `ownsFrontend`. It is `true` when the build owns the public frontend (no external or disabled `frontend` mode, and `sp/app/` defines at least one page or `not-found.tsx`, or any collection defines a frontend `url` pattern), so a host can route pages, 404s and WordPress paths to WordPress. It is `false` for headless builds (no pages, no `not-found.tsx`, no kind frontend URLs, or `frontend: false` / an external `frontend` URL) that serve only APIs, actions or `route.ts` handlers alongside an external frontend.

### Sealed mode

When the app sets `sealed: true`, the hosted manifest and the build manifest carry `sealed`: the plugin directory names that may load (SpacePress's own, the platform pins, and the plugins the config declares). The key is absent when the app isn't sealed. SpacePress itself only refuses new activations and reports what else is loaded, because WordPress loads drop-ins, must-use plugins and active plugins before SpacePress's app plugin. A host that wants the list enforced does it in its own early code (a must-use plugin of the host's, or `sunrise.php`): it filters `option_active_plugins` with `SpacePress\Loader\Loader::allowedPlugins($active, $sealed)`, keeps the hidden entries stored with `SpacePress\Loader\Loader::keepUnlisted($new, $stored, $sealed)` on `pre_update_option_active_plugins`, ships no must-use plugin or drop-in beyond its own, and defines `SP_SEALED_ENFORCED` so the app reports `enforced: "host"`. `allowedPlugins` never passes `vip-block-data-api` or `vip-decoupled-bundle`, whatever list it is given: each serves stored content around the app's read rules. Nothing changes for sites that don't serve a SpacePress app. See [CLI & Deployment](/docs/operations/cli-and-deploy#sealed-mode--plugin-lockfile) for the example.

### Prebuilt pages

A build with prebuilt pages writes their HTML and Markdown below `wp-content/cache/spacepress-prebuilt/` (moved by the `sp_prebuilt_dir` filter), and PHP serves them: `SpacePress\Render\Prebuilt::serve()` answers at `plugins_loaded` when the request, its cookies, the site's visibility and the file's age allow it, and lets WordPress render otherwise. A host must not serve these files directly, from its web server or any cache of its own, and must not expose the folder over HTTP: deny requests to it as it does for other private paths. Whether a file may be served is decided per request, and only `serve()` decides it. A host's page cache stores and purges these answers as it does any other page. The rebuild runs as the `sp_prebuild` Action Scheduler action, on the host's jobs worker like any other.

### Table prefix

SpacePress puts every table under WordPress's `$wpdb->prefix` and never changes it. App tables are `{prefix}sp_<table>`, system tables `{prefix}sp__<name>`, identity tables `{prefix}sp_identity_<name>`. The host owns the prefix and sets it before WordPress loads. An app's `existingTable` must be under that prefix, and not WordPress's, SpacePress's, Action Scheduler's, identity's or WooCommerce's own table, nor under another site's longer prefix, which need not end in `_`. The longest name SpacePress adds after it is 29 characters, so a prefix may be at most 35 characters.

### Manifest `host` object

For a build with `store()`, both the hosted manifest's `maxTablePrefix` and
`host.maxTablePrefix` are **20**, because Woo's longest table suffix is 44 characters.
The loader's early commerce policy enforces this before Woo initializes. Other builds use
the ordinary 35-character limit shown below.

```json
{
  "reservedPaths": [
    "/wp-json/spacepress/v1/*",
    "/identity/*",
    "/wp-json/spacepress-identity/v1/*",
    "/wp-admin/new/*"
  ],
  "apiPrefix": "/wp-json/spacepress/v1",
  "actionPrefix": "/wp-json/spacepress/v1/actions/",
  "liveUpdates": {
    "action": "sp_realtime_changes",
    "publisher": "SpacePress\\Realtime\\Publisher",
    "registry": "__spRealtime"
  },
  "hooks": [
    "sp_image_allowed",
    "sp_image_cache_dir",
    "sp_mail_transport",
    "sp_purge_urls",
    "sp_private_probe_url",
    "sp_private_dir",
    "sp_prebuild_url",
    "sp_identity_providers",
    "sp_identity_provider_account",
    "sp_member_role",
    "sp_host_label",
    "sp_sync_command",
    "sp_members_url",
    "sp_admin_frame_ancestors",
    "sp_identity_rest_cookie_auth",
    "sp_fetch_allow_address",
    "sp_runtime_loaded",
    "sp_connectors_call",
    "sp_identity_callback_url",
    "sp_auth_prefix",
    "sp_api_namespace",
    "sp_inline_stylesheet_limit",
    "sp_identity_api_namespace"
  ],
  "mount": "SpacePress\\Loader\\Loader::load",
  "jobsCommand": "wp spacepress jobs tick",
  "maxTablePrefix": 35
}
```
