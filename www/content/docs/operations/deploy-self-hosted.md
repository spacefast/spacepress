---
uid: zr_41c9d0b1a28e7f34c004
title: Deploy on Self-hosted WordPress
description: Deploy a SpacePress app to your own WordPress server with the upload plugin or a compiled plugin bundle.
order: 5
status: published
publishedAt: 2026-11-21T10:03:00.000Z
---
If WordPress can install plugins, use `spacepress push`. If your team deploys plugin directories through Git or a container image, build the plugins in CI. Both methods run PHP on the server.

## Server requirements

- **WordPress 7.2+**
- **PHP 8.5+** with the `zip` (`ZipArchive`), `openssl`, `mbstring`, and `ctype` extensions
- **MySQL 8.0+**, **MariaDB 10.11+**, or **SQLite 3.37.0+** with 64-bit PHP, `pdo_sqlite`, and `sqlite-database-integration` 3.2.1+
- HTTPS enabled (required by WordPress for Application Passwords)
- Pretty permalinks enabled (`/%postname%/`)

If you already run SpacePress on WordPress 7.1 or on PHP older than 8.5, update WordPress and PHP before replacing the plugins or pushing a new build. Until then, `spacepress push` stops before it changes the site, and the live build keeps running.

On MySQL and MariaDB, SpacePress checks for InnoDB and `utf8mb4` before the first write or locking read in each app transaction. If an app table changes to MyISAM, writes return `503 unavailable` even when the recorded schema and install marker still match. Ordinary reads skip the engine check.

## Deploy with `spacepress push`

### 1. Configure a private build store outside the web root

On nginx or any server that does not enforce `.htaccess`, point `SP_STORE_DIR` in `wp-config.php` to a writable directory **outside** your web root:

```php
define('SP_STORE_DIR', '/var/lib/spacepress-store');
```

Give the PHP worker read and write access to this directory.

### 2. Install `spacepress.zip`

```bash
npx spacepress plugin --out spacepress.zip
```

Upload and activate `spacepress.zip` in `wp-admin` (or with `wp plugin install spacepress.zip --activate`), then authenticate and push:

```bash
npx spacepress login https://your-site.example
npx spacepress push --dry-run
```

Review the [dry run](/docs/operations/cli-and-deploy#preview-a-deployment).
If editors work in WordPress, check for [pending page edits](/docs/integrations/markdown-sync)
before pushing. A dry run skips the editor check that can stop a real push.
When you are ready to change the live site, run `npx spacepress push`. Verify
with `npx spacepress doctor --site https://your-site.example --links`.

## Deploy compiled plugins directly

If your host sets `DISALLOW_FILE_MODS` or deploys immutable plugin directories via Git, rsync, or Docker images, compile the full plugin bundle locally or in CI:

```bash
npx spacepress build
```

Deploy every generated plugin from `sp/dist/wp-content/plugins/` into your WordPress `wp-content/plugins/` directory: the platform plugins (`action-scheduler`, `secure-custom-fields`, `two-factor`, `mcp-adapter`), any plugins you pinned, then `spacepress-runtime`, `spacepress-identity`, `spacepress-app-<name>` and `spacepress-admin`. When you upgrade a live site, copy `spacepress-runtime` before the app. When you go back to an older release, copy the app first. An older runtime can't run an app built for a newer release, so the wrong order takes the app offline until both are in place. Activate the app before SpacePress Admin. The example uses an app named `my-app` with the default plugins. Adjust the commands to match the directories in your build.

Replace the app plugin's folder instead of copying over it: remove the old `spacepress-app-<name>/`, then copy the new one. With rules such as `sp/app/proxy.ts`, PHP sends the files of `public/` that pages don't load, such as PDFs, and an old copy in the folder would stay open to everyone. **Tools → Site Health** names such files. The app plugin's ZIP leaves these files out, so deploy the folder.

Copy the entire generated app plugin as a unit. On larger apps the compiler
splits PHP into shared and route-specific files for OPcache. Keep
`sp/app/functions.php`, `sp/app/chunks/` when present, and the browser assets
from the same build together. Deploying only the loader leaves routes without
their PHP functions.

For a [WooCommerce store](/docs/integrations/woocommerce), copy
`sp/dist/wp-content/mu-plugins/spacepress-commerce.php` into `wp-content/mu-plugins/`
before activating WooCommerce. This file must load first. Check that the WordPress
table prefix is at most 20 characters and the store uses legacy order storage with
High-Performance Order Storage (HPOS) synchronization disabled. Complete any pending
order synchronization before changing storage settings.

Pass `--context=cli` when activating. WP-CLI 3 runs `wp plugin` commands in WordPress's admin context by default, and a plugin that redirects on activation (Polylang's setup wizard) then ends the command before the plugins after it activate:

```bash
wp plugin activate action-scheduler secure-custom-fields two-factor mcp-adapter --context=cli
wp plugin activate spacepress-runtime spacepress-identity spacepress-app-my-app spacepress-admin --context=cli
wp plugin list --status=active --field=name
wp spacepress migrate
```

## Web server & cron tips

- Pass unknown paths to `/index.php?$args` so WordPress can serve files from `public/`. Keep the private build store and `wp-content/cache/spacepress-prebuilt/` inaccessible over HTTP. The PHP handler checks the visitor and site visibility before serving a prebuilt file.
- [Check the cache headers](/docs/core/pages-and-islands#check-a-public-response) on a signed-out request. If prebuilt pages never appear, check the `sp_prebuild` action in Action Scheduler and verify that WordPress can reach its own public URLs. Hosts can use the [`sp_prebuild_url` filter](/docs/reference/host-contract) to route these requests internally.
- [Background jobs](/docs/core/actions-jobs-routes#background-jobs) run on Action Scheduler. Check that WordPress cron runs on your host.
- For a [static export](/docs/core/pages-and-islands#static-export), set `output: "static"`, run `npx spacepress export`, and deploy `sp/dist/static/` to a static host.
