#!/usr/bin/env bash
# In-place adoption on disposable WordPress/MariaDB. No production connections.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
repo="$(cd "$here/../../../.." && pwd)"
wp="$repo/tests/wp"
source "$repo/migrate/tests/wp/helpers.sh"
cd "$repo"
export SP_WP_PROJECT="${SP_WP_PROJECT:-spacepress-wp-app-migrate}"
export SP_WP_PORT="${SP_WP_PORT:-8798}"
export SP_WP_PLUGIN_CACHE="${SP_WP_PLUGIN_CACHE:-$wp/cache}"
work="$(mktemp -d "$here/.run.XXXXXX")"
cleanup() {
  "$wp/harness.sh" down >/dev/null
  rm -rf -- "$work"
}
trap cleanup EXIT
cargo build --locked --workspace -q
# Convert a fixture into $work/<fixture> (extra migrator flags after the seed), build it, seed a bare
# WordPress the way 0.8 left it (<seed>'s output in $work/<fixture>-seed.json), adopt the tables,
# and boot the app; the harness receipt is $work/<fixture>-harness.json.
seeded_lane() {
  local name="$1" seed="$2"
  shift 2
  "$migrator" --from zero app "migrate/tests/app-migrate/$name" --out "$work/$name" --space spc_migrate_test "$@" > "$work/$name-report.json"
  "$first" build "$work/$name" --quiet >/dev/null
  "$wp/harness.sh" down >/dev/null
  "$wp/harness.sh" up --wp-content "$work/$name/sp/dist/wp-content" --bare > "$work/$name-bare.json"
  compose cp "$here/$seed" "cli:/tmp/spacepress-app-migrate-$seed" >/dev/null 2>&1
  "$wp/harness.sh" wp eval-file "/tmp/spacepress-app-migrate-$seed" > "$work/$name-seed.json"
  import_tables "$work/$name" >/dev/null
  "$wp/harness.sh" up --wp-content "$work/$name/sp/dist/wp-content" > "$work/$name-harness.json"
}
seeded_lane board seed.php
SP_WP_HARNESS="$work/board-harness.json" SP_APP_ADOPTION_BEFORE="$work/board-seed.json" \
  node --test "$here/adoption.test.ts"
"$wp/harness.sh" compose cp "$here/storage.php" cli:/tmp/spacepress-app-migrate-storage.php >/dev/null 2>&1
"$wp/harness.sh" wp eval-file /tmp/spacepress-app-migrate-storage.php
# Keep the original adoption requirements while building a later unique-index removal.
mkdir "$work/indexes"
cp "$here/indexes.config.ts" "$work/indexes/spacepress.config.ts"
"$first" build "$work/indexes" --quiet >/dev/null
sed 's/\.unique()//' "$here/indexes.config.ts" > "$work/indexes/spacepress.config.ts"
"$first" build "$work/indexes" --quiet >/dev/null
"$wp/harness.sh" compose cp "$work/indexes/sp/dist/wp-content/plugins/spacepress-app-adoption-indexes" cli:/tmp/spacepress-app-migrate-indexes >/dev/null 2>&1
"$wp/harness.sh" compose cp "$here/indexes.php" cli:/tmp/spacepress-app-migrate-indexes.php >/dev/null 2>&1
"$wp/harness.sh" compose exec -T db mariadb -uroot -pspacepress-test-root -e \
  "CREATE DATABASE sp_adopt_other; GRANT ALL ON sp_adopt_other.* TO 'wordpress'@'%';"
"$wp/harness.sh" wp eval-file /tmp/spacepress-app-migrate-indexes.php
# A separate source candidate proves the portable spacepress-identity gate on a fresh site. Its connector
# roles travel in the candidate's sf.jsonc, which WordPress never reads.
"$migrator" --from zero app migrate/tests/app-migrate/content --out "$work/content" > "$work/content-report.json"
"$first" build "$work/content" --quiet >/dev/null
"$wp/harness.sh" down >/dev/null
"$wp/harness.sh" up --wp-content "$work/content/sp/dist/wp-content" > "$work/content-harness.json"
SP_WP_HARNESS="$work/content-harness.json" node --test "$here/identity.test.ts"
# Paginated reads over retained rows, walked page by page through the migrated actions.
seeded_lane feed feed-seed.php
SP_WP_HARNESS="$work/feed-harness.json" node --test "$here/feed.test.ts"
# 0.8 endpoints served as v2 routes at their original paths, over retained rows.
seeded_lane endpoints endpoints-seed.php --users
"$wp/harness.sh" wp config set LEGACY_BANNER "from wp-config" >/dev/null
SP_WP_HARNESS="$work/endpoints-harness.json" node --test "$here/endpoints.test.ts"
# Converted static pages, published through the hosted path: capture with `spacepress sources`, delete
# the project, and install only `spacepress compile-sources` output, whose app plugin renders sp/app/.
"$migrator" --from zero app migrate/tests/app-migrate/site --out "$work/site" --space spc_migrate_test > "$work/site-report.json"
"$first" build "$work/site" --quiet >/dev/null
"$first" sources "$work/site" --out "$work/site-source"
mkdir -p "$work/site-content/plugins"
cp "$work/site/sp/dist/wp-content/spacepress-manifest.json" "$work/site-content/"
"$first" compile-sources "$work/site-source" "$work/site-compiled" "$work/site-source"
rsync -a "$work/site-compiled/plugins/" "$work/site-content/plugins/"
"$wp/harness.sh" down >/dev/null
"$wp/harness.sh" up --wp-content "$work/site-content" --bare > "$work/site-bare.json"
"$wp/harness.sh" compose cp "$here/site-seed.php" cli:/tmp/spacepress-app-migrate-site-seed.php >/dev/null 2>&1
"$wp/harness.sh" wp eval-file /tmp/spacepress-app-migrate-site-seed.php >/dev/null
import_tables "$work/site" >/dev/null
"$wp/harness.sh" up --wp-content "$work/site-content" > "$work/site-harness.json"
"$wp/harness.sh" wp spacepress migrate >/dev/null
SP_WP_HARNESS="$work/site-harness.json" node --test "$here/site.test.ts"
# ctx.crypto through the migrated app, with the secret as a padded wp-config constant.
"$migrator" --from zero app migrate/tests/app-migrate/crypto --out "$work/crypto" > "$work/crypto-report.json"
"$first" build "$work/crypto" --quiet >/dev/null
"$wp/harness.sh" down >/dev/null
"$wp/harness.sh" up --wp-content "$work/crypto/sp/dist/wp-content" > "$work/crypto-harness.json"
"$wp/harness.sh" wp config set WEBHOOK_SECRET "  lane-secret  " --type=constant >/dev/null
SP_WP_HARNESS="$work/crypto-harness.json" node --test "$here/crypto.test.ts"
# ctx.email.send through the migrated app: queued with the write, sent after commit.
seeded_lane email email-seed.php
SP_WP_HARNESS="$work/email-harness.json" SP_SIGNUPS_HASH="$(python3 -c 'import hashlib; print(hashlib.sha256(b"spc_migrate_test\0signups").hexdigest()[:20])')" \
  node --test "$here/email.test.ts"
