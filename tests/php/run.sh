#!/usr/bin/env bash
# Runs the PHP runtime suites. Usage: tests/php/run.sh [js|db|schema|sql|blog|auth|images|files ...]
#
# Pure suites (js, env, query, schema, sql, images, vendor) need PHP alone. The WordPress suites (db, blog, guard, search, searchable,
# auth, identity_callback, connectors, jobs, webhooks, realtime, live, files, media, locales, sync, sync_notrash, markdown, spam, harness, staged, taxonomy) boot a real WordPress on SQLite in-process (tests/php/wp.php):
# WordPress core and the pinned plugins are downloaded once into tests/wp/cache (SP_WP_CACHE
# overrides); the site itself lives in a temp dir per suite. SP_WP_KEEP=1 keeps it afterwards.
#
# Multiple suites run in parallel across SP_PHP_JOBS workers (default: available CPU cores,
# capped at 8). Pass SP_PHP_JOBS=1 for serial execution.
set -euo pipefail
cd "$(dirname "$0")"
PHP="${PHP:-php}"

run_suite() {
  local s=$1
  local status=0
  case "$s" in
    js) "$PHP" -d zend.assertions=1 js_parity.php || status=1
        "$PHP" -d zend.assertions=1 wasm_async_test.php || status=1 ;;
    env) "$PHP" -d zend.assertions=1 bootstrap_test.php || status=1
         "$PHP" -d zend.assertions=1 env_test.php || status=1
         "$PHP" -d zend.assertions=1 host_test.php || status=1 ;;
    fetch|crypto|query|schema|field_validation|sql|images|boundary|bigint|brand_upgrade_cron|content_blocks|three_tier_frontend) "$PHP" -d zend.assertions=1 "${s}_test.php" || status=1 ;;
    runtimeschema) "$PHP" -d zend.assertions=1 runtimeschema_corpus.php || status=1
                   "$PHP" -d zend.assertions=1 -d memory_limit=512M runtimeschema_test.php || status=1 ;;
    realtime) "$PHP" -d zend.assertions=1 -d memory_limit=512M realtime_test.php || status=1
              "$PHP" -d zend.assertions=1 -d memory_limit=512M realtime_comments_test.php || status=1 ;;
    deployments|db|destructive_migrations|blog|auth|jobs|mail|abilities|search|searchable|webhooks|live|files|identity_callback|connectors|media|locales|sync|sync_notrash|markdown|spam|harness|staged|coediting|core_shape|guard|taxonomy|trash|git_dispatch|install_marker|brand_upgrade|brand_upgrade_identity|storage_engine|storage_hardening|postmeta_shadow|page_reads|image_cache|columns|mcp_boot|admin_boot|contributor_editor|admin_home|admin_home_fallback|admin_screens|users_admin|theme_styles|security_hardening|ultra_perf|document_blocks|wpvip_core_query|wpvip_surface_query|wpvip_identity_admin) "$PHP" -d zend.assertions=1 -d memory_limit=512M "${s}_test.php" || status=1 ;;
    admin_hosted)
      "$PHP" -d zend.assertions=1 -d memory_limit=512M admin_hosted_test.php || status=1
      "$PHP" -d zend.assertions=1 -d memory_limit=512M admin_hosted_test.php embedded || status=1 ;;
    vendor)
      "$PHP" -d zend.assertions=1 vendor_drift.php || status=1
      "$PHP" runtime_lint.php || status=1
      "$PHP" -d zend.assertions=1 autoload_test.php || status=1
      ;;
    *) echo "unknown suite: $s" >&2; return 2 ;;
  esac
  return "$status"
}

if [[ ${1:-} == --single ]]; then
  run_suite "$2"
  exit $?
fi

suites=("$@")
# Slowest suites first so parallel workers stay balanced without a tail straggler.
if [ ${#suites[@]} -eq 0 ]; then
  suites=(auth staged db runtimeschema vendor install_marker sync fetch taxonomy blog markdown security_hardening locales search files harness realtime brand_upgrade_identity brand_upgrade coediting js bigint env crypto query content_blocks document_blocks three_tier_frontend deployments destructive_migrations schema field_validation sql jobs mail abilities searchable webhooks live images identity_callback connectors media sync_notrash boundary spam core_shape guard trash git_dispatch brand_upgrade_cron storage_engine storage_hardening postmeta_shadow page_reads image_cache columns mcp_boot admin_boot contributor_editor admin_home admin_hosted admin_home_fallback admin_screens users_admin theme_styles ultra_perf wpvip_core_query wpvip_surface_query wpvip_identity_admin)
fi

jobs="${SP_PHP_JOBS:-}"
if [ -z "$jobs" ]; then
  jobs=$(nproc 2>/dev/null || getconf _NPROCESSORS_ONLN 2>/dev/null || echo 4)
  if [ "$jobs" -gt 8 ]; then
    jobs=8
  fi
fi

if [ ${#suites[@]} -le 1 ] || [ "$jobs" -le 1 ]; then
  status=0
  for s in "${suites[@]}"; do
    run_suite "$s" || status=1
  done
  exit "$status"
fi

# Warm the shared WordPress core and SQLite plugin cache once before fanning out
# so parallel workers never race to download the same ZIPs on a cold cache.
"$PHP" -r 'require "wp.php"; wpCore(); wpPlugin("sqlite-database-integration", WP_SQLITE_VERSION, WP_SQLITE_SHA256);'

logdir=$(mktemp -d)
trap 'rm -rf "$logdir"' EXIT

declare -A pids=()
status=0

reap_one() {
  local finished_pid=""
  wait -n -p finished_pid 2>/dev/null && local rc=0 || local rc=$?
  if [ -n "$finished_pid" ] && [ -n "${pids[$finished_pid]+x}" ]; then
    local name="${pids[$finished_pid]}"
    unset 'pids[$finished_pid]'
    cat "$logdir/$name.log"
    if [ "$rc" -ne 0 ]; then
      echo "FAILED suite: $name (exit $rc)" >&2
      status=1
    fi
  fi
}

for s in "${suites[@]}"; do
  while [ "${#pids[@]}" -ge "$jobs" ]; do
    reap_one
  done
  run_suite "$s" >"$logdir/$s.log" 2>&1 &
  pids[$!]="$s"
done

for pid in "${!pids[@]}"; do
  name="${pids[$pid]}"
  if wait "$pid"; then
    cat "$logdir/$name.log"
  else
    rc=$?
    cat "$logdir/$name.log"
    echo "FAILED suite: $name (exit $rc)" >&2
    status=1
  fi
done

exit "$status"
