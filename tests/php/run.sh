#!/usr/bin/env bash
# Runs the PHP runtime suites. Usage: tests/php/run.sh [js|db|schema|sql|blog|auth|images|files ...]
#
# Pure suites (js, env, query, schema, sql, images, vendor) need PHP alone. The WordPress suites (db, blog, guard, search, searchable,
# auth, identity_callback, connectors, jobs, webhooks, realtime, live, files, files_resumable, media, locales, sync, sync_notrash, markdown, spam, harness, staged, taxonomy) boot a real WordPress on SQLite in-process (tests/php/wp.php):
# WordPress core and the pinned plugins are downloaded once into tests/wp/cache (SP_WP_CACHE
# overrides); the site itself lives in a temp dir per suite. SP_WP_KEEP=1 keeps it afterwards.
#
# Multiple suites run in parallel across SP_PHP_JOBS workers (default: available CPU cores,
# capped at 8). Pass SP_PHP_JOBS=1 for serial execution.
set -euo pipefail
cd "$(dirname "$0")"
PHP="${PHP:-php}"
# Suites that need PHP alone (no WordPress, so no base snapshot); each runs <suite>_test.php unless run_suite says otherwise.
pure_suites=(js address env fetch crypto query url schema field_validation sql images boundary bigint brand_upgrade_cron content_blocks three_tier_frontend)
is_pure() {
  [[ " ${pure_suites[*]} " == *" $1 "* ]]
}

# The CLI OPcache file cache in <dir>, shared by every worker.
opcache_args() {
  PHP_ARGS=(-d opcache.enable_cli=1 -d opcache.validate_timestamps=1 -d opcache.revalidate_freq=0 -d "opcache.file_cache=$1")
}
PHP_ARGS=()
if [ -n "${SP_PHP_OPCACHE_DIR:-}" ] && [ -d "${SP_PHP_OPCACHE_DIR:-}" ]; then
  opcache_args "$SP_PHP_OPCACHE_DIR"
fi

run_php() {
  "$PHP" "${PHP_ARGS[@]}" "$@"
}

run_suite() {
  local s=$1
  local status=0
  case "$s" in
    js) run_php -d zend.assertions=1 js_parity.php || status=1
        run_php regexp_case.php || status=1
        run_php -d zend.assertions=1 wasm_async_test.php || status=1 ;;
    env) run_php -d zend.assertions=1 bootstrap_test.php || status=1
         run_php -d zend.assertions=1 env_test.php || status=1
         run_php -d zend.assertions=1 host_test.php || status=1 ;;
    runtimeschema) run_php -d zend.assertions=1 runtimeschema_corpus.php || status=1
                   run_php -d zend.assertions=1 -d memory_limit=512M runtimeschema_test.php || status=1 ;;
    realtime) run_php -d zend.assertions=1 -d memory_limit=512M realtime_test.php || status=1
              run_php -d zend.assertions=1 -d memory_limit=512M realtime_comments_test.php || status=1 ;;
    theme_styles)
      run_php -d zend.assertions=1 -d memory_limit=512M theme_styles_test.php || status=1
      run_php -d zend.assertions=1 -d memory_limit=512M global_styles_test.php || status=1 ;;
    admin_hosted)
      run_php -d zend.assertions=1 -d memory_limit=512M admin_hosted_test.php || status=1
      run_php -d zend.assertions=1 -d memory_limit=512M admin_hosted_test.php embedded || status=1 ;;
    vendor)
      run_php -d zend.assertions=1 vendor_drift.php || status=1
      run_php runtime_lint.php || status=1
      run_php -d zend.assertions=1 autoload_test.php || status=1
      ;;
    *)
      if [[ ! $s =~ ^[a-z0-9_]+$ ]] || [ ! -f "${s}_test.php" ]; then
        echo "unknown suite: $s" >&2
        return 2
      fi
      if is_pure "$s"; then
        run_php -d zend.assertions=1 "${s}_test.php" || status=1
      else
        # The WordPress suites boot a real WordPress (tests/php/wp.php).
        run_php -d zend.assertions=1 -d memory_limit=512M "${s}_test.php" || status=1
      fi
      ;;
  esac
  return "$status"
}

if [[ ${1:-} == --single ]]; then
  run_suite "$2"
  exit $?
fi

fast_mode=false
if [[ ${1:-} == --fast ]]; then
  fast_mode=true
  shift
fi

suites=("$@")
# Slowest suites first so parallel workers stay balanced without a tail straggler.
# On pull requests, run the fast high-signal subset (all pure PHP/lint/vendor suites plus core
# WordPress-on-SQLite suites) unless SP_PHP_FULL=1 is set; push-to-main, manual dispatches, and
# local invocations run every suite.
if [ ${#suites[@]} -eq 0 ]; then
  if [ "$fast_mode" = true ] || { [ "${GITHUB_EVENT_NAME:-}" = pull_request ] && [ "${SP_PHP_FULL:-}" != 1 ]; }; then
    suites=(vendor address db security_hardening sync blog content_images wpvip_core_query guard admin_boot files_staged files_resumable js env fetch crypto query url schema field_validation sql images boundary bigint brand_upgrade_cron content_blocks three_tier_frontend)
  else
    suites=(address auth brand_upgrade brand_upgrade_identity staged db runtimeschema wpvip_surface_query wpvip_core_query wpvip_identity_admin vendor install_marker sync fetch taxonomy blog markdown security_hardening locales search files files_staged files_resumable harness realtime coediting js bigint env crypto query url content_blocks document_blocks three_tier_frontend deployments switch_builds destructive_migrations schema field_validation sql jobs mail abilities searchable webhooks live images identity_callback connectors media sync_notrash boundary spam core_shape content_images guard trash git_dispatch brand_upgrade_cron storage_engine storage_hardening postmeta_shadow page_reads request_queries page_edit_purges purges_network no_cache_headers image_cache columns mcp_boot admin_boot contributor_editor admin_home admin_hosted admin_home_fallback admin_screens users_admin theme_styles ultra_perf)
  fi
fi

jobs="${SP_PHP_JOBS:-}"
if [ -z "$jobs" ]; then
  cores=$(nproc 2>/dev/null || getconf _NPROCESSORS_ONLN 2>/dev/null || echo 4)
  jobs=$((cores + 2))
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

# Warm the shared WordPress core, platform plugins, reusable base SQLite snapshot,
# and CLI OPcache file cache once before fanning out so parallel workers never race
# to unzip archives or repeat wp_install() + password hashing.
logdir=$(mktemp -d)
basedir=""
owned_opcachedir=""
if [ -z "${SP_PHP_OPCACHE_DIR:-}" ] && "$PHP" -m 2>/dev/null | grep -qi 'opcache'; then
  owned_opcachedir=$(mktemp -d)
  export SP_PHP_OPCACHE_DIR="$owned_opcachedir"
  opcache_args "$owned_opcachedir"
fi
trap 'rm -rf "$logdir" ${basedir:+"$basedir"} ${owned_opcachedir:+"$owned_opcachedir"}' EXIT

needs_wp=false
for s in "${suites[@]}"; do
  if ! is_pure "$s"; then
    needs_wp=true
    break
  fi
done

if [ "$needs_wp" = true ]; then
  basedir=$(mktemp -d)
  run_php -d memory_limit=512M wp.php make-base "$basedir"
  export SP_WP_BASE_TEMPLATE="$basedir"
fi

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

while [ "${#pids[@]}" -gt 0 ]; do
  reap_one
done

exit "$status"
