//! Native Atomic / WP Cloud Edge Rules and Nginx Static Serving manifests.
//!
//! Encodes the live-verified capabilities and hard limits of Atomic / WP Cloud Nginx & Edge:
//! - `managed.rewrite` paths MUST be literal (placeholders `{{http.path}}` / `{{http.host}}`
//!   pass validation but are NOT expanded at runtime by the edge) and restricted to `GET`/`HEAD`
//!   so POST/PUT/DELETE handlers never hit static Nginx 405s.
//! - Root `/` ALWAYS prefers `index.php` over `index.html` in docroot; an edge `managed.rewrite`
//!   from `/` to `/wp-content/uploads/c/index.html` is the only way `/` bypasses PHP completely.
//! - Bare directories (`/about` without trailing slash) cause Atomic Nginx to emit `301 http://...`
//!   (downgrading to `http://`); `uploadsMirror.bareDirPaths` records every bare path so the
//!   control plane or custom Nginx config can canonicalize them cleanly.
//! - Direct `.html` files served by Atomic Nginx omit `Cache-Control` and emit `Content-Type: text/html`
//!   (no charset), so emitted HTML always places `<meta charset="utf-8">` first in `<head>`.
//! - Every emitted rule conforms strictly to WP Cloud's `edge-rule-catalog.json` schema (`rule_key`,
//!   `definition: { version: 1, input: { condition_logic, conditions, ... } }`, `op`, `values`).
//! - WP Cloud edge only bypasses cache automatically for WordPress cookies (`wordpress_*`,
//!   `comment_author_*`, `wp-postpass_*`) and ignores `Vary` beyond `Accept-Encoding`; custom
//!   cookies (`zi_session`, `__Host-zi_session`, `pll_language`), `Accept: text/markdown`, and
//!   private/API paths require an explicit `managed.cache_bypass` rule (`condition_logic: "any"`).
//! - All 18 `PROVIDER_ASSET_EXTENSIONS` receive 10-year `max-age=315360000` + `ACAO: *` based on
//!   the client URL extension. Keep private assets off these URLs. Atomic forbids `X-Accel-Redirect`.
//! - Hard WP Cloud quotas: 50 comparisons per rule, 1000 values per `in`, 20 rules per site,
//!   1 MiB `opcache.max_file_size`.

use crate::schema::{CacheClass, Schema};
use serde_json::{Value, json};
use std::collections::BTreeSet;
use std::fmt::Write;

/// Exact 18 file extensions rewritten by Atomic/WP Cloud Nginx to 10-year public cache + `ACAO: *`.
pub const PROVIDER_ASSET_EXTENSIONS: &[&str] = &[
    "avif", "css", "eot", "gif", "jpeg", "jpg", "js", "mp3", "mp4", "otf", "pdf", "png", "svg", "ttf", "webm", "webp",
    "woff", "woff2",
];

/// Hard WP Cloud edge-rule site quota & comparison limits.
const WP_CLOUD_MAX_RULES_PER_SITE: usize = 20;
const WP_CLOUD_MAX_CONDITIONS_PER_RULE: usize = 50;
const WP_CLOUD_MAX_IN_VALUES: usize = 1000;
const WP_CLOUD_OPCACHE_MAX_FILE_BYTES: usize = 1_048_576;

/// Non-WordPress session and locale cookies: a request carrying one is never served cached HTML.
const SESSION_COOKIES: &[&str] = &["zi_session", "__Host-zi_session", "pll_language"];
/// WordPress cookie name prefixes (and `wp_lang`) that mark a logged-in, previewing or localized
/// visitor. WP Cloud's edge already bypasses its cache for all but `wp_lang`.
const WP_COOKIE_MARKERS: &[&str] = &[
    "wordpress_logged_in_",
    "wordpress_sec_",
    "wp-postpass_",
    "comment_author_",
    "wp_lang",
];
/// Request headers whose presence means the response is personal or a prerender.
const BYPASS_HEADERS: &[&str] = &["authorization", "x-spacepress-prerender"];

/// Emit `sp/app/edge-rules.json`: validator-compliant WP Cloud `managed.*` edge rule set
/// and Atomic Nginx static-serving inventory derived statically from the compiled `Schema`.
/// `private` are the public files that PHP sends after the app's rules ran, by path below `public/`.
pub(crate) fn render_edge_rules_json(schema: &Schema, private: &[(String, Vec<u8>)]) -> String {
    let mut rules: Vec<Value> = Vec::new();
    let mut static_literal_routes: Vec<String> = Vec::new();
    // Pages the compiler chose take the rules that pages asking for it leave.
    let mut chosen_routes: BTreeSet<String> = BTreeSet::new();
    let mut private_prefixes: BTreeSet<String> = BTreeSet::new();
    let mut parameter_first_private_routes: Vec<String> = Vec::new();
    let mut bare_dir_redirects: BTreeSet<String> = BTreeSet::new();

    if let Some(app) = &schema.app {
        for route in &app.routes {
            let is_literal = route.is_literal();
            let class = route.plan.as_ref().map(|p| p.class);
            // The web server would answer these pages without the rules in the config.
            if route.page.is_some()
                && schema.requests.is_none()
                && is_literal
                && route.prerender
                && !matches!(class, Some(CacheClass::RequestPrivate))
            {
                static_literal_routes.push(route.pattern.clone());
                if route.chosen {
                    chosen_routes.insert(route.pattern.clone());
                }
                if route.pattern != "/" {
                    let trimmed = route.pattern.trim_end_matches('/');
                    if !trimmed.is_empty() {
                        bare_dir_redirects.insert(trimmed.to_string());
                    }
                }
            }
            if matches!(class, Some(CacheClass::RequestPrivate)) {
                let prefix = private_prefix(&route.pattern);
                if !prefix.is_empty() {
                    private_prefixes.insert(prefix);
                } else {
                    parameter_first_private_routes.push(route.pattern.clone());
                }
            }
        }
    }

    // 1. Cache bypass rule (always 1 rule, `condition_logic: "any"`, safely within 50 conditions):
    //    Matches WP Cloud's `edge-rule-catalog.json` schema (`op`, `values`, `exists` without `value`).
    //    Bypasses WP Cloud edge cache for custom non-WP session/locale cookies, Markdown content
    //    negotiation, SpacePress REST/live APIs, and private route prefixes.
    let mut bypass_conditions: Vec<Value> = SESSION_COOKIES
        .iter()
        .chain(&["wp_lang"])
        .map(|cookie| json!({ "field": "http.cookie", "key": cookie, "op": "exists" }))
        .chain(
            BYPASS_HEADERS
                .iter()
                .map(|header| json!({ "field": "http.header", "key": header, "op": "exists" })),
        )
        .chain([
            json!({ "field": "http.header", "key": "accept", "op": "contains", "value": "text/markdown" }),
            json!({ "field": "http.path", "op": "starts_with", "value": "/wp-json/" }),
            json!({ "field": "http.path", "op": "starts_with", "value": "/identity/" }),
        ])
        .collect();
    // The edge goes by the extension in the address, and would keep one visitor's answer for the next.
    let extensions: BTreeSet<&str> = private
        .iter()
        .filter_map(|(path, _)| path.rsplit_once('.').map(|(_, ext)| ext))
        .filter_map(|ext| {
            PROVIDER_ASSET_EXTENSIONS
                .iter()
                .copied()
                .find(|one| one.eq_ignore_ascii_case(ext))
        })
        .collect();
    if !extensions.is_empty() {
        bypass_conditions.push(json!({ "field": "http.path.extension", "op": "in", "values": extensions }));
    }
    // Deduplicate redundant child prefixes (e.g. `/portal/` already covers `/portal/tickets/`)
    // to conserve WP Cloud's 50-condition rule budget.
    let mut minimal_private_prefixes: Vec<String> = Vec::new();
    // Reserve the managed route before the quota fills. Hosts consume the
    // coverage list as well as the generated bypass rule.
    if schema.app.as_ref().is_some_and(|app| app.image_revision.is_some()) {
        minimal_private_prefixes.push("/__sp/og/".into());
    }
    for prefix in &private_prefixes {
        if !minimal_private_prefixes
            .iter()
            .any(|parent| prefix.starts_with(parent.as_str()))
        {
            minimal_private_prefixes.push(prefix.clone());
        }
    }
    let mut covered_private_prefixes: Vec<String> = Vec::new();
    let mut omitted_private_prefixes: Vec<String> = Vec::new();
    for prefix in &minimal_private_prefixes {
        if bypass_conditions.len() >= WP_CLOUD_MAX_CONDITIONS_PER_RULE {
            omitted_private_prefixes.push(prefix.clone());
            continue;
        }
        covered_private_prefixes.push(prefix.clone());
        bypass_conditions.push(json!({
            "field": "http.path",
            "op": "starts_with",
            "value": prefix,
        }));
    }
    rules.push(json!({
        "name": format!("sp-{}-cache-bypass", schema.name),
        "rule_key": "managed.cache_bypass",
        "rule_order": 10,
        "definition": {
            "version": 1,
            "input": {
                "condition_logic": "any",
                "conditions": bypass_conditions,
            },
        },
    }));

    let bare_paths: Vec<String> = bare_dir_redirects.into_iter().take(WP_CLOUD_MAX_IN_VALUES).collect();

    // 2. Literal `managed.rewrite` rules for static/prebuilt pages (starting with `/`, since
    //    `index.php` always wins over `index.html` in Atomic docroot!). Strictly literal canonical
    //    paths, restricted to anonymous query-free GET/HEAD requests (never matching logged-in WP
    //    users, previews, searches, `?rest_route=`, `Authorization`, `pll_language`, or Markdown
    //    negotiation), and never exceeding WP Cloud's 20-rule site quota.
    //    Reserve 2 slots for host/platform rules.
    let reserved_platform_slots = 2usize;
    let max_rewrite_budget = WP_CLOUD_MAX_RULES_PER_SITE.saturating_sub(reserved_platform_slots);
    static_literal_routes
        .sort_by_cached_key(|p| (chosen_routes.contains(p), p != "/", p.matches('/').count(), p.clone()));
    static_literal_routes.dedup();
    let mut covered_static_routes: Vec<String> = Vec::new();
    let mut omitted_static_routes: Vec<String> = Vec::new();
    for (idx, pattern) in static_literal_routes.iter().enumerate() {
        if rules.len() >= max_rewrite_budget {
            omitted_static_routes.push(pattern.clone());
            continue;
        }
        covered_static_routes.push(pattern.clone());
        let target = if pattern == "/" {
            "/wp-content/uploads/c/index.html".to_string()
        } else {
            format!("/wp-content/uploads/c/{}/index.html", pattern.trim_matches('/'))
        };
        let canonical_path = if pattern == "/" {
            "/".to_string()
        } else {
            format!("{}/", pattern.trim_end_matches('/'))
        };
        let mut conditions = vec![
            json!({ "field": "http.method", "op": "in", "values": ["GET", "HEAD"] }),
            json!({ "field": "http.path", "op": "eq", "value": canonical_path }),
            json!({ "field": "http.query", "op": "eq", "value": "" }),
        ];
        conditions.extend(
            BYPASS_HEADERS
                .iter()
                .map(|header| json!({ "field": "http.header", "key": header, "op": "exists", "negate": true })),
        );
        conditions.push(
            json!({ "field": "http.header", "key": "accept", "op": "contains", "value": "text/markdown", "negate": true }),
        );
        conditions.extend(
            SESSION_COOKIES
                .iter()
                .map(|cookie| json!({ "field": "http.cookie", "key": cookie, "op": "exists", "negate": true })),
        );
        conditions.extend(WP_COOKIE_MARKERS.iter().map(
            |marker| json!({ "field": "http.header", "key": "cookie", "op": "contains", "value": marker, "negate": true }),
        ));
        rules.push(json!({
            "name": format!("sp-{}-static-{idx}", schema.name),
            "rule_key": "managed.rewrite",
            "rule_order": 100 + idx,
            "definition": {
                "version": 1,
                "input": {
                    "path": target,
                    "condition_logic": "all",
                    "conditions": conditions,
                },
            },
        }));
    }

    let rules_used = rules.len();
    let doc = json!({
        "format": "spacepress.edge-rules.v1",
        "app": schema.name,
        "uploadsMirror": {
            "assetsPrefix": "/wp-content/uploads/a/sp/",
            "currentLink": "/wp-content/uploads/c",
            "versionsPrefix": "/wp-content/uploads/v/",
            "ownershipMarker": ".spacepress-managed",
            "staticLiteralRoutes": static_literal_routes,
            "bareDirPaths": bare_paths,
        },
        "coverage": {
            "coveredStaticRoutes": covered_static_routes,
            "omittedStaticRoutes": omitted_static_routes,
            "coveredPrivatePrefixes": covered_private_prefixes,
            "omittedPrivatePrefixes": omitted_private_prefixes,
            "parameterFirstPrivateRoutes": parameter_first_private_routes,
            "rulesUsed": rules_used,
            "rulesBudget": WP_CLOUD_MAX_RULES_PER_SITE,
            "reservedPlatformSlots": reserved_platform_slots,
        },
        "limits": {
            "maxRulesPerSite": WP_CLOUD_MAX_RULES_PER_SITE,
            "maxConditionsPerRule": WP_CLOUD_MAX_CONDITIONS_PER_RULE,
            "maxInValues": WP_CLOUD_MAX_IN_VALUES,
            "opcacheMaxFileBytes": WP_CLOUD_OPCACHE_MAX_FILE_BYTES,
            "rewritePlaceholdersExpanded": false,
            "providerAssetExtensions": PROVIDER_ASSET_EXTENSIONS,
        },
        "rules": rules,
    });
    serde_json::to_string_pretty(&doc).expect("edge-rules JSON serializes") + "\n"
}

/// Emit `sp/app/nginx.conf`: ready-to-include Nginx static-serving configuration snippet
/// for self-hosted or custom Nginx deployments supporting SpacePress natively.
pub(crate) fn render_nginx_conf(schema: &Schema) -> String {
    let mut out = String::new();
    let _ = writeln!(
        out,
        "# Generated by `spacepress build` for `{}`.\n# Include inside your Nginx `server {{ ... }}` block.",
        schema.name
    );
    out.push_str(
        r#"
# 1. Never expose private uploads, versioned mirror backing trees, build stores, or dotfiles (except .well-known).
location ~* ^/wp-content/uploads/(?:sp-priv|spacepress-private|typedpress-private|v)(?:/|$) {
    deny all;
    return 403;
}
location ~ /\.(?!well-known/) {
    deny all;
    return 404;
}

# 2. Content-hashed immutable assets: serve directly with pre-compressed gzip and 1-year immutable cache.
location ~* ^/wp-content/(?:plugins/spacepress-app-[^/]+/sp/app/(?:assets|client)/|uploads/a/sp/) {
    gzip_static on;
    expires 1y;
    add_header Cache-Control "public, max-age=31536000, immutable" always;
    add_header X-Content-Type-Options "nosniff" always;
    try_files $uri =404;
}

# 3. Direct Nginx static HTML lane for public anonymous GET/HEAD requests with no query string
#    and no WordPress / SpacePress Identity session cookies (zero PHP-FPM work!).
set $sp_bypass 0;
if ($request_method !~ ^(GET|HEAD)$) { set $sp_bypass 1; }
if ($query_string != "") { set $sp_bypass 1; }
"#,
    );
    let cookies: Vec<&str> = WP_COOKIE_MARKERS.iter().chain(SESSION_COOKIES).copied().collect();
    let _ = writeln!(
        out,
        "if ($http_cookie ~* \"({})\") {{ set $sp_bypass 1; }}",
        cookies.join("|")
    );
    for header in BYPASS_HEADERS {
        let _ = writeln!(
            out,
            "if ($http_{} != \"\") {{ set $sp_bypass 1; }}",
            header.replace('-', "_")
        );
    }
    out.push_str("if ($http_accept ~* \"text/markdown\") { set $sp_bypass 1; }\n");
    if schema.requests.is_some() {
        out.push_str("# The app's own request rules run in PHP, so every page goes there.\nset $sp_bypass 1;\n");
    }
    let _ = writeln!(
        out,
        r#"location / {{
    gzip_static on;
    set $sp_static "/__sp_bypass__";
    if ($sp_bypass = 0) {{
        set $sp_static "/wp-content/uploads/c${{uri}}/index.html";
    }}
    if ($uri = "/") {{
        set $sp_static "/wp-content/uploads/c/index.html";
    }}
    if ($sp_bypass = 1) {{
        set $sp_static "/__sp_bypass__";
    }}
    try_files $sp_static $uri $uri/ /index.php?$args;
}}"#
    );
    out
}

fn private_prefix(pattern: &str) -> String {
    let mut parts = Vec::new();
    for seg in pattern.trim_matches('/').split('/') {
        if seg.is_empty() || seg.starts_with([':', '*']) {
            break;
        }
        parts.push(seg);
    }
    if parts.is_empty() {
        String::new()
    } else {
        format!("/{}/", parts.join("/"))
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::schema::{App, AppRoute, RoutePlan};

    #[test]
    fn managed_card_bypass_reaches_hosts_that_read_only_coverage() {
        let schema = Schema {
            app: Some(App {
                editable_components: Default::default(),
                image_revision: Some("revision".into()),
                ..Default::default()
            }),
            ..Default::default()
        };
        let doc: Value = serde_json::from_str(&render_edge_rules_json(&schema, &[])).unwrap();
        let conditions = doc["rules"][0]["definition"]["input"]["conditions"].as_array().unwrap();
        assert_eq!(doc["coverage"]["coveredPrivatePrefixes"], json!(["/__sp/og/"]));
        assert!(conditions.contains(&json!({"field": "http.path", "op": "starts_with", "value": "/__sp/og/"})));
    }

    #[test]
    fn the_edge_keeps_no_copy_of_a_file_that_php_sends() {
        let private = ["a/plan.PDF", "film.mp4", "notes.txt", "LICENSE"].map(|path| (path.to_string(), Vec::new()));
        let rules = |files: &[(String, Vec<u8>)]| -> Value {
            serde_json::from_str(&render_edge_rules_json(&Schema::default(), files)).unwrap()
        };
        let asks = |doc: &Value| -> Vec<Value> {
            let all = doc["rules"][0]["definition"]["input"]["conditions"].as_array().unwrap();
            all.iter()
                .filter(|one| one["field"] == "http.path.extension")
                .cloned()
                .collect()
        };
        assert_eq!(
            asks(&rules(&private)),
            [json!({ "field": "http.path.extension", "op": "in", "values": ["mp4", "pdf"] })]
        );
        assert!(asks(&rules(&[])).is_empty());
    }

    #[test]
    fn emits_literal_edge_rules_within_wpcloud_quotas() {
        let mut schema = Schema {
            name: "portal".into(),
            ..Default::default()
        };
        let mut app = App::default();
        app.routes.push(AppRoute {
            id: "home".into(),
            explicit_id: None,
            pattern: "/".into(),
            page: Some("page.tsx".into()),
            handler: None,
            layouts: vec![],
            error: None,
            styles: vec![],
            preloads: vec![],
            prerender: true,
            chosen: false,
            plan: Some(RoutePlan {
                class: CacheClass::Immutable,
                window: 300,
                dependencies: vec![],
                search: vec![],
                fixed_purge: true,
            }),
            kind: None,
            editable_tsx: false,
        });
        app.routes.push(AppRoute {
            id: "dashboard".into(),
            explicit_id: None,
            pattern: "/dashboard/:tab".into(),
            page: Some("dashboard/[tab]/page.tsx".into()),
            handler: None,
            layouts: vec![],
            error: None,
            styles: vec![],
            preloads: vec![],
            prerender: false,
            chosen: false,
            plan: Some(RoutePlan {
                class: CacheClass::RequestPrivate,
                window: 0,
                dependencies: vec![],
                search: vec![],
                fixed_purge: false,
            }),
            kind: None,
            editable_tsx: false,
        });
        schema.app = Some(app);

        let raw = render_edge_rules_json(&schema, &[]);
        let doc: Value = serde_json::from_str(&raw).expect("valid json");
        let rules = doc["rules"].as_array().unwrap();
        assert!(rules.len() <= WP_CLOUD_MAX_RULES_PER_SITE);
        // Never emit unexpanded placeholders in managed.rewrite!
        assert!(!raw.contains("{{http.path}}"));
        assert!(!raw.contains("{{http.host}}"));
        assert!(raw.contains("/wp-content/uploads/c/index.html"));
        assert!(raw.contains("zi_session"));
        assert!(raw.contains("/dashboard/"));
        assert!(!raw.contains("\"operator\""));
        assert!(!raw.contains("http.response.status"));
        assert!(!raw.contains("append_trailing_slash"));
        assert_eq!(rules[0]["rule_key"], json!("managed.cache_bypass"));
        assert_eq!(rules[0]["definition"]["version"], json!(1));
        assert_eq!(rules[1]["rule_key"], json!("managed.rewrite"));
        assert_eq!(doc["coverage"]["coveredStaticRoutes"], json!(["/"]));
        assert_eq!(doc["coverage"]["omittedStaticRoutes"], json!([]));
        assert_eq!(doc["coverage"]["coveredPrivatePrefixes"], json!(["/dashboard/"]));
        assert_eq!(doc["coverage"]["rulesBudget"], json!(WP_CLOUD_MAX_RULES_PER_SITE));

        let nginx = render_nginx_conf(&schema);
        assert!(nginx.contains("gzip_static on;"));
        assert!(nginx.contains("zi_session"));
        assert!(nginx.contains("sp-priv|spacepress-private"));
    }

    #[test]
    fn pages_that_ask_for_it_get_the_rules_first() {
        let page = |pattern: String, chosen: bool| AppRoute {
            id: pattern.clone(),
            explicit_id: None,
            page: Some(format!("app{pattern}/page.tsx")),
            pattern,
            handler: None,
            layouts: vec![],
            error: None,
            styles: vec![],
            preloads: vec![],
            prerender: true,
            chosen,
            plan: None,
            kind: None,
            editable_tsx: false,
        };
        let mut app = App::default();
        app.routes.extend((0..30).map(|n| page(format!("/a{n:02}"), true)));
        app.routes.push(page("/zzz".into(), false));
        let schema = Schema {
            name: "many".into(),
            app: Some(app),
            ..Default::default()
        };
        let doc: Value = serde_json::from_str(&render_edge_rules_json(&schema, &[])).unwrap();
        let covered = doc["coverage"]["coveredStaticRoutes"].as_array().unwrap();
        assert_eq!(covered[0], "/zzz");
        assert_eq!(covered[1], "/a00");
    }
}
