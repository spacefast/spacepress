#!/usr/bin/env bash
# Disposable WordPress 7.2 + MariaDB 11.8 + pinned platform plugins for SpacePress's WP target (design §9.2).
#
#   harness.sh up --wp-content <dir> boot and activate the declared split plugins,
#                                    create admin/editor/author/subscriber with application passwords;
#                                    prints ONE JSON line (url, versions, users, container)
#   harness.sh up ... --env          print shell exports instead of JSON
#   harness.sh up --wp-content <dir> --path blog
#                                    install WordPress below the origin root (http://host/blog/),
#                                    the layout a shared host gives it; the receipt's url includes the path
#   harness.sh up --wp-content <dir> --bare
#                                    a fresh WordPress with users only: no plugin is installed or
#                                    activated, so the caller installs an artifact as a site owner would
#   harness.sh up --wp-content <dir> --platform
#                                    install and activate only the manifest's platform dependencies; SpacePress
#                                    itself arrives another way (the build store's must-use loader)
#   harness.sh wp <args...>          WP-CLI inside the stack
#   harness.sh fetch-plugin <slug> <version> <sha256>
#                                    download a pinned wordpress.org plugin ZIP into ./cache (the
#                                    stack's /spacepress-cache), checked against its SHA-256
#   harness.sh sql "<query>"         run SQL in MariaDB; tab-separated rows with a header line
#   harness.sh down                  remove containers and volumes
#
# SP_WP_PORT (default 8790) picks the host port and SP_WP_PROJECT (default spacepress-wp-test) the
# compose project, so several worktrees can each run their own stack at once. Credentials here are
# throwaway values for this local container only and are tracked intentionally.
set -euo pipefail
caller="$PWD"   # relative --wp-content paths are the caller's, not this directory's
cd "$(dirname "$0")"
export SP_WP_PORT="${SP_WP_PORT:-8790}"
export SP_WP_PROJECT="${SP_WP_PROJECT:-spacepress-wp-test}"
# Compose lowercases and strips other characters, so distinct inputs could share one stack.
[[ $SP_WP_PROJECT =~ ^[a-z0-9][a-z0-9_-]*$ ]] || { echo "SP_WP_PROJECT must match ^[a-z0-9][a-z0-9_-]*\$" >&2; exit 2; }
export SP_WP_UID="$(id -u)" SP_WP_GID="$(id -g)"
STATE=.harness-state
[[ -f $STATE ]] && source "$STATE"
export SP_WP_CONTENT="${SP_WP_CONTENT:-$PWD/empty-wp-content}"

# -p wins over an inherited COMPOSE_PROJECT_NAME, which would otherwise merge stacks.
compose() {
  local -a files=(-f compose.yml)
  [[ ${SP_WP_S3:-0} != 1 ]] || files+=(-f compose.s3.yml)
  docker compose -p "$SP_WP_PROJECT" "${files[@]}" "$@"
}
# WP-CLI 3 runs `wp plugin` and `wp theme` in WordPress's admin context by default. There Polylang's
# activation wizard redirects and ends the process part way, so scripted plugin and theme commands
# run in the CLI context, as every other command does.
wp() {
  case ${1:-} in
    plugin|theme) compose exec -T cli wp --context=cli "$@" ;;
    *) compose exec -T cli wp "$@" ;;
  esac
}
sql() { compose exec -T db mariadb -uwordpress -pspacepress-test-db wordpress --batch -e "$1"; }

# Provider provisioning is separate from installing/activating the WordPress artifact.
# Only the named disposable resources are owned here; a repeated setup retains their bytes.
s3_setup() {
  [[ ${SP_WP_S3:-0} == 1 ]] || { echo 's3-setup requires SP_WP_S3=1' >&2; exit 2; }
  local node layout_version
  layout_version=$(compose exec -T garage /garage json-api GetClusterLayout | python3 -c 'import json,sys; print(json.load(sys.stdin)["version"])')
  if [[ $layout_version == 0 ]]; then
    node=$(compose exec -T garage /garage node id | cut -d@ -f1)
    compose exec -T garage /garage layout assign -z test -c 1G "$node" >/dev/null
    compose exec -T garage /garage layout apply --version 1 >/dev/null
  fi
  if ! compose exec -T garage /garage bucket info spacepress-uploads >/dev/null 2>&1; then
    compose exec -T garage /garage bucket create spacepress-uploads >/dev/null
  fi
  if ! compose exec -T garage /garage key info GK111111111111111111111111 >/dev/null 2>&1; then
    compose exec -T garage /garage key import --yes -n spacepress-test GK111111111111111111111111 1111111111111111111111111111111111111111111111111111111111111111 >/dev/null
  fi
  compose exec -T garage /garage bucket allow --read --write --owner spacepress-uploads --key GK111111111111111111111111 >/dev/null
}

# A pinned plugin ZIP in the shared cache. A fresh download is verified under a private name, then
# published by rename, so a concurrent caller sharing this cache never sees a partial ZIP; one already
# cached is checked again.
fetch_plugin() {
  local slug="$1" version="$2" sha="$3" zip="cache/$1.$2.zip"
  mkdir -p cache
  if [[ -f $zip ]]; then
    printf '%s  %s\n' "$sha" "$zip" | sha256sum -c --quiet
    return
  fi
  curl -sSfL -o "$zip.$$" "https://downloads.wordpress.org/plugin/$slug.$version.zip"
  printf '%s  %s\n' "$sha" "$zip.$$" | sha256sum -c --quiet || { rm -f "$zip.$$"; exit 1; }
  mv -f "$zip.$$" "$zip"
}

up() {
  local content="${SP_WP_CONTENT}" env=0 bare=0 platform=0 subdir=""
  while [[ $# -gt 0 ]]; do
    case "$1" in
      --wp-content) content="$2"; shift 2 ;;
      --env) env=1; shift ;;
      --bare) bare=1; shift ;;
      --platform) platform=1; shift ;;
      --path) subdir="${2#/}"; subdir="${subdir%/}"; shift 2 ;;
      *) echo "unknown argument $1; use --wp-content <dir>" >&2; exit 2 ;;
    esac
  done
  [[ $content == /* ]] || content="$caller/$content"
  SP_WP_CONTENT="$(cd "$content" && pwd)"
  export SP_WP_CONTENT
  [[ $bare == 1 || -f $SP_WP_CONTENT/spacepress-manifest.json ]] || { echo 'build a wp-content artifact first' >&2; exit 1; }
  printf 'export SP_WP_CONTENT=%q\n' "$SP_WP_CONTENT" > "$STATE"
  local slug version sha
  local -a pins=()
  [[ $bare == 1 ]] || mapfile -t pins < <(python3 - "$SP_WP_CONTENT/spacepress-manifest.json" ../fixtures/platform.json <<'PINS'
import json,sys
manifest=json.load(open(sys.argv[1])); platform=json.load(open(sys.argv[2]))
for slug,spec in platform['plugins'].items():
 if slug != 'polylang' or slug in manifest['requires']: print(slug,spec['version'],spec['sha256'])
PINS
  )
  local pin
  for pin in "${pins[@]}"; do
    read -r slug version sha <<< "$pin"
    fetch_plugin "$slug" "$version" "$sha"
  done

  local origin="http://127.0.0.1:${SP_WP_PORT}"
  local url="$origin"
  compose up -d --wait >/dev/null 2>&1 || compose up -d --wait
  if [[ ${SP_WP_S3:-0} == 1 ]]; then
    # Docker creates the parent of the S3 plugin bind mount as root. The CLI installs
    # the remaining test plugins beside it as the host user.
    compose exec -T wordpress chown "$SP_WP_UID:$SP_WP_GID" /var/www/html/wp-content/mu-plugins
    s3_setup
  fi
  if [[ -n $subdir ]]; then
    [[ $subdir =~ ^[a-z0-9-]+$ ]] || { echo '--path must be one lowercase path segment' >&2; exit 2; }
    # A real subdirectory install: the document root is a directory above WordPress holding only
    # the <subdir> link, so the site answers at /<subdir>/ and nothing answers at /. The image's
    # static .htaccess assumes the root; point its rewrite base and front controller at the sub-path.
    compose exec -T wordpress sh -c "mkdir -p /var/www/root && ln -sfn /var/www/html /var/www/root/$subdir \
      && sed -i 's#DocumentRoot /var/www/html#DocumentRoot /var/www/root#' /etc/apache2/sites-enabled/000-default.conf \
      && sed -i 's#^RewriteBase /\$#RewriteBase /$subdir/#; s#^RewriteRule \. /index\.php#RewriteRule . /$subdir/index.php#' /var/www/html/.htaccess \
      && apache2ctl -k graceful" >/dev/null
    url="$url/$subdir"
  fi
  if [[ -n ${SP_WP_CORE_ZIP:-} ]]; then
    # A WordPress build other than the image's (.github/workflows/wordpress-ahead.yml: nightly or a pre-release):
    # its files replace the image's core, wp-content and wp-config stay. The ZIP is under ./cache.
    compose exec -T --user "$SP_WP_UID:$SP_WP_GID" wordpress sh -c "cd /tmp && rm -rf core-swap && mkdir core-swap && cd core-swap \
      && php -r '\$z = new ZipArchive(); exit(\$z->open(\$argv[1]) === true && \$z->extractTo(\".\") ? 0 : 1);' /spacepress-cache/${SP_WP_CORE_ZIP} \
      && rm -rf wordpress/wp-content && cp -a wordpress/. /var/www/html/ && cd / && rm -rf /tmp/core-swap" >/dev/null
  fi
  if ! wp core is-installed >/dev/null 2>&1; then
    wp core install --url="$url" --title="SpacePress Test" --admin_user=admin --admin_password=spacepress-test-admin \
      --admin_email=admin@example.test --skip-email >/dev/null
    wp rewrite structure '/%postname%/' >/dev/null
    for role in editor author subscriber; do
      wp user create "$role" "$role@example.test" --role="$role" --display_name="${role^}" --user_pass="spacepress-test-$role" >/dev/null
    done
  fi
  local installed
  for pin in "${pins[@]}"; do
    read -r slug version sha <<< "$pin"
    wp plugin is-installed "$slug" >/dev/null 2>&1 || wp plugin install "/spacepress-cache/$slug.$version.zip" >/dev/null
    installed=$(wp plugin get "$slug" --field=version)
    php -r 'exit(version_compare($argv[1],$argv[2],">=") ? 0 : 1);' "$installed" "$version" || { echo "$slug $version+ required" >&2; exit 1; }
  done
  local app=null
  [[ $bare == 1 || $platform == 1 ]] || app=$(python3 -c 'import json,sys; print(json.dumps("spacepress-app-"+json.load(open(sys.argv[1]))["app"]))' "$SP_WP_CONTENT/spacepress-manifest.json")
  local -a activation=()
  [[ $bare == 1 ]] || mapfile -t activation < <(python3 - "$SP_WP_CONTENT/spacepress-manifest.json" "$platform" <<'ACTIVATE'
import json,sys,os
manifest=json.load(open(sys.argv[1]))
for dependency in manifest['dependencies']: print(dependency['slug'])
if sys.argv[2] == '1': sys.exit()
print('spacepress-runtime')
if 'spacepress-identity' in manifest['plugins']: print('spacepress-identity')
print('spacepress-app-'+manifest['app'])
# The optional admin registers only once the app has (plugins_loaded order), so it activates last.
if 'spacepress-admin' in manifest['plugins']: print('spacepress-admin')
ACTIVATE
  )
  # Each activation is checked: a command that ends part way must not leave a half-set-up site.
  for slug in "${activation[@]}"; do
    # The suites use WordPress's own posts, as a site the app ran on before does.
    [[ $slug != spacepress-app-* ]] \
      || sql "INSERT IGNORE INTO wp_options (option_name, option_value, autoload) VALUES ('sp_${slug#spacepress-app-}_schema', 'earlier build', 'off')" >/dev/null
    wp plugin activate "$slug" >/dev/null
    [[ $(wp plugin get "$slug" --field=status) == active ]] || { echo "$slug did not activate" >&2; exit 1; }
  done
  # Test-only must-use plugins (outgoing mail kept on disk for sign-in codes).
  wp eval 'wp_mkdir_p(WPMU_PLUGIN_DIR); foreach (glob("/spacepress-mu-plugins/*.php") as $f) { copy($f, WPMU_PLUGIN_DIR . "/spacepress-harness-" . basename($f)); }' >/dev/null

  local identity=null
  if wp plugin is-active spacepress-identity >/dev/null 2>&1; then
    local application client_id
    application=$(wp spacepress identity app add --name='SpacePress development' --redirect="$url/auth/callback" --origin="$origin" --id=app_zero_dev)
    client_id=$(python3 -c 'import json,sys; print(json.load(sys.stdin)["data"]["id"])' <<< "$application")
    identity=$(python3 -c 'import json,sys; print(json.dumps({"clientId":sys.argv[1]}))' "$client_id")
    [[ $env == 0 ]] || printf 'export SP_IDENTITY_CLIENT_ID=%q\n' "$client_id"
  fi

  local users="" sep="" id pass
  for role in admin editor author subscriber; do
    id=$(wp user get "$role" --field=ID)
    pass=$(wp user application-password create "$role" "spacepress-tests-$(date +%s%N)" --porcelain)
    users+="$sep\"$role\":{\"id\":$id,\"appPassword\":\"$pass\"}"
    sep=","
    if [[ $env == 1 ]]; then
      printf 'export SP_WP_%s_ID=%s\nexport SP_WP_%s_APP_PASSWORD=%q\n' "${role^^}" "$id" "${role^^}" "$pass"
    fi
  done
  local version container
  version=$(wp core version)
  container=$(compose ps -q wordpress)
  if [[ $env == 1 ]]; then
    printf 'export SP_WP_URL=%q\nexport SP_WP_VERSION=%q\n' "$url" "$version"
  else
    printf '{"url":"%s","wp":"%s","scf":"6.9.14","plugin":%s,"identity":%s,"users":{%s},"container":"spacepress-wp-%s"}\n' \
      "$url" "$version" "$app" "$identity" "$users" "${container:0:12}"
  fi
}

cmd="${1:-}"
shift || true
case "$cmd" in
  up) up "$@" ;;
  wp) wp "$@" ;;
  fetch-plugin) fetch_plugin "$@" ;;
  sql) sql "$1" ;;
  compose) compose "$@" ;;
  s3-setup) s3_setup ;;
  down)
    if [[ ${SP_WP_S3:-0} == 1 ]]; then
      compose --profile replica down -v --remove-orphans >/dev/null 2>&1
    else
      compose down -v --remove-orphans >/dev/null 2>&1
    fi
    rm -f "$STATE"
    ;;
  *) sed -n '2,18p' "$0" >&2; exit 2 ;;
esac
