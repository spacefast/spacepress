---
name: spacepress-deploy
description: "Use when deploying a SpacePress project to Spacefast, WP Cloud (Pressable or WordPress.com), or self-hosted WordPress: publishing a Spacefast preview, planning a WordPress plugin push, syncing Markdown and verifying the result."
compatibility: "Targets SpacePress 1.0 (WordPress 7.2+, PHP 8.2+). Requires the `spacepress` CLI and Node.js 22+."
---

# Deploy a SpacePress project

## When to use

- Shipping a project to production or staging on Spacefast, Pressable, WordPress.com, or self-hosted WordPress.
- Packaging `spacepress.zip` for first-time installation in `wp-admin`.

## Inputs required

- The intended Space ID or URL, or the WordPress site URL. Confirm the environment and permission to upload.
- Explicit approval from the site owner before running a live production push or creating credentials.
- Which host stack runs the site: Spacefast, WP Cloud (Pressable / WordPress.com), or self-hosted WordPress.

## Procedure

Run `spacepress check` and `spacepress init --check` from the directory with `spacepress.config.ts`. Review migrations, locks and pending editor changes. Follow only the section for the selected host.

### Spacefast

1. Check that the project lists `spacefast` as a dev dependency. If it’s missing, install it with the project’s package manager first (for npm, `npm install --save-dev spacefast`). Check the account and team with `npx sf whoami`. Hosted stores are in private beta. Confirm the team has access before publishing a store. For React islands or configured browser entries, run `npx spacepress frontend` after installing dependencies and after each browser code change.
2. Run `npx sf check` from the same directory. Resolve diagnostics before uploading.
3. For an authorized preview of an existing Space, replace `my-space` with its ID or URL:

   ```bash
   npx sf publish --space my-space --target preview --wait
   ```

4. Verify the preview below. Record the version ID and leave promotion to the owner. A preview keeps the current live version in place.

### WordPress with the host plugin

1. Run `spacepress build`. For a new site, run `spacepress plugin --out spacepress.zip` so the owner can install and activate the plugin in `wp-admin`.
2. Replace `https://example.com` with the target. Authenticate once (or use `SP_APP_PASSWORD` in CI). On an existing site, check for editor changes with `sync status`. A dry run skips that check and can upload a private build.

   ```bash
   spacepress login https://example.com
   spacepress sync status --site https://example.com
   spacepress push --site https://example.com --dry-run
   ```

3. Report the target and migration plan. If the dry run lists missing plugins, say that it stopped before planning migrations. A live push installs the plugins and activates the build in one operation. Get explicit owner approval for both before proceeding. If the owner installs the plugins separately, repeat the dry run. Wait for approval before any production push.

   ```bash
   spacepress push --site https://example.com
   ```

4. On WP Cloud, nginx serves top-level `.js`, `.wasm` and `.txt` files before PHP. A plugin push leaves those files unchanged. Include the changed root files from `public/` in the approved release plan. Have the site operator update `/srv/htdocs/`, purge the edge cache and verify the bytes at each URL.
5. For Markdown-backed collections, review and resolve sync conflicts before running `spacepress sync --site https://example.com`. Even `sync --no-commit` can write records and files.

## Verification

- Spacefast: open the returned preview URL, follow an internal link and confirm it stays on that host. Check a data-backed route. Exercise an interactive control again after navigating away and back.
- WordPress plugin: run `spacepress doctor --site https://example.com --links` to verify plugins, routes and internal links.

## Failure modes / debugging

- **Missing browser assets on Spacefast:** Rebuild browser entries, rerun the check and publish from that directory.
- **401 / Application Password rejected:** Ensure HTTPS is enabled and the user has the Administrator role; re-run `spacepress login https://example.com`.
- **Migration refusal:** Use `.column("old_name")` to retain a renamed field’s existing SQL column.
- **Static assets 404 on WP Cloud:** Copy `public/` root static files into `/srv/htdocs/` and purge edge cache.

## Escalation

Read [CLI & Deployment](https://spacepress.dev/md/docs/operations/cli-and-deploy.md), [Deploy on Spacefast](https://spacepress.dev/md/docs/operations/deploy-spacefast.md), [Deploy on Pressable & WordPress.com (WP Cloud)](https://spacepress.dev/md/docs/operations/deploy-wp-cloud.md), or [Deploy on Self-hosted WordPress](https://spacepress.dev/md/docs/operations/deploy-self-hosted.md). With the local SpacePress MCP server, use `docs_search` and pass a result’s path to `docs_read`. Stop and ask the user before running any destructive migration or overwriting production data.
