//! Native Atomic / WP Cloud Edge Rules and Nginx Static Serving manifests.
//!
//! Encodes the live-verified capabilities and hard limits of Atomic / WP Cloud Nginx & Edge:
//! - `managed.rewrite` paths MUST be literal (placeholders `{{http.path}}` / `{{http.host}}`
//!   pass validation but are NOT expanded at runtime by the edge) and restricted to `GET`/`HEAD`
//!   so POST/PUT/DELETE handlers never hit static Nginx 405s.
//! - Root `/` ALWAYS prefers `index.php` over `index.html` in docroot; an edge `managed.rewrite`
//!   from `/` to `/wp-content/uploads/c/index.html` is the only way `/` bypasses PHP completely.
//! - Bare directories (`/about` without trailing slash) cause Atomic Nginx to emit `301 http://...`
//!   (downgrading to `http://`); a folded `managed.redirect` (`308`, `preserve_query: true`,
//!   up to 1000 paths in one `http.path in [...]` rule) fixes it before Nginx.
//! - Direct `.html` files served by Atomic Nginx have NO `Cache-Control` and `Content-Type: text/html`
//!   (no charset); a `managed.response_header` rule on `http.path.extension in ["html"]` restores
//!   `Cache-Control`, while emitted HTML always places `<meta charset="utf-8">` first in `<head>`.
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

/// Emit `sp/app/edge-rules.json`: validator-compliant WP Cloud `managed.*` edge rule set
/// and Atomic Nginx static-serving inventory derived statically from the compiled `Schema`.
pub(crate) fn render_edge_rules_json(schema: &Schema) -> String {
    let mut rules: Vec<Value> = Vec::new();
    let mut static_literal_routes: Vec<String> = Vec::new();
    let mut private_prefixes: BTreeSet<String> = BTreeSet::new();
    let mut bare_dir_redirects: Vec<String> = Vec::new();

    if let Some(app) = &schema.app {
        for route in &app.routes {
            let is_literal = !route.pattern.split('/').any(|s| s.starts_with([':', '*']));
            let class = route.plan.as_ref().map(|p| p.class);
            if route.page.is_some() && is_literal && route.prerender {
                static_literal_routes.push(route.pattern.clone());
                if route.pattern != "/" {
                    let trimmed = route.pattern.trim_end_matches('/');
                    if !trimmed.is_empty() {
                        bare_dir_redirects.push(trimmed.to_string());
                    }
                }
            }
            if matches!(class, Some(CacheClass::RequestPrivate)) {
                let prefix = private_prefix(&route.pattern);
                if !prefix.is_empty() {
                    private_prefixes.insert(prefix);
                }
            }
        }
    }

    // 1. Cache bypass rule (always 1 rule, `condition_logic: "any"`, safely within 50 conditions):
    //    Bypasses WP Cloud edge cache for custom non-WP session/locale cookies, Markdown content
    //    negotiation, SpacePress REST/live APIs, and private route prefixes.
    let mut bypass_conditions: Vec<Value> = vec![
        json!({ "field": "http.cookie", "key": "zi_session", "operator": "exists", "value": true }),
        json!({ "field": "http.cookie", "key": "__Host-zi_session", "operator": "exists", "value": true }),
        json!({ "field": "http.cookie", "key": "pll_language", "operator": "exists", "value": true }),
        json!({ "field": "http.cookie", "key": "wp_lang", "operator": "exists", "value": true }),
        json!({ "field": "http.header", "key": "authorization", "operator": "exists", "value": true }),
        json!({ "field": "http.header", "key": "accept", "operator": "contains", "value": "text/markdown" }),
        json!({ "field": "http.path", "operator": "starts_with", "value": "/wp-json/" }),
        json!({ "field": "http.path", "operator": "starts_with", "value": "/identity/" }),
    ];
    // Deduplicate redundant child prefixes (e.g. `/portal/` already covers `/portal/tickets/`)
    // to conserve WP Cloud's 50-condition rule budget.
    let mut minimal_private_prefixes: Vec<String> = Vec::new();
    for prefix in &private_prefixes {
        if !minimal_private_prefixes
            .iter()
            .any(|parent| prefix.starts_with(parent.as_str()))
        {
            minimal_private_prefixes.push(prefix.clone());
        }
    }
    for prefix in &minimal_private_prefixes {
        if bypass_conditions.len() >= WP_CLOUD_MAX_CONDITIONS_PER_RULE {
            break;
        }
        bypass_conditions.push(json!({
            "field": "http.path",
            "operator": "starts_with",
            "value": prefix,
        }));
    }
    rules.push(json!({
        "name": format!("sp-{}-cache-bypass", schema.name),
        "rule_type": "managed.cache_bypass",
        "rule_order": 10,
        "condition_logic": "any",
        "conditions": bypass_conditions,
        "input": {},
    }));

    // 2. Folded 308 trailing-slash redirect for bare directory paths (1 rule, up to 1000 paths):
    //    prevents Atomic Nginx's default `301 http://...` HTTPS downgrade on bare directories.
    let bare_paths: Vec<String> = bare_dir_redirects.into_iter().take(WP_CLOUD_MAX_IN_VALUES).collect();
    if !bare_paths.is_empty() {
        rules.push(json!({
            "name": format!("sp-{}-bare-dir-slash", schema.name),
            "rule_type": "managed.redirect",
            "rule_order": 50,
            "condition_logic": "all",
            "conditions": [
                { "field": "http.method", "operator": "in", "value": ["GET", "HEAD"] },
                { "field": "http.path", "operator": "in", "value": bare_paths },
            ],
            "input": {
                "status_code": 308,
                "append_trailing_slash": true,
                "preserve_query_string": true,
            },
        }));
    }

    // 3. Literal `managed.rewrite` rules for static/prebuilt pages (starting with `/`, since
    //    `index.php` always wins over `index.html` in Atomic docroot!). Strictly literal canonical
    //    paths, restricted to anonymous query-free GET/HEAD requests (never matching logged-in WP
    //    users, previews, searches, `?rest_route=`, `Authorization`, `pll_language`, or Markdown
    //    negotiation), and never exceeding WP Cloud's 20-rule site quota.
    //    Reserve 2 slots for host/platform rules + 1 slot for the HTML Cache-Control header rule.
    let max_rewrite_budget = WP_CLOUD_MAX_RULES_PER_SITE.saturating_sub(3);
    static_literal_routes.sort_by_key(|p| (p != "/", p.matches('/').count(), p.clone()));
    for (idx, pattern) in static_literal_routes.iter().enumerate() {
        if rules.len() >= max_rewrite_budget {
            break;
        }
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
        rules.push(json!({
            "name": format!("sp-{}-static-{idx}", schema.name),
            "rule_type": "managed.rewrite",
            "rule_order": 100 + idx,
            "condition_logic": "all",
            "conditions": [
                { "field": "http.method", "operator": "in", "value": ["GET", "HEAD"] },
                { "field": "http.path", "operator": "in", "value": [canonical_path] },
                { "field": "http.query", "operator": "equals", "value": "" },
                { "field": "http.header", "key": "authorization", "operator": "exists", "value": true, "negate": true },
                { "field": "http.header", "key": "x-spacepress-prerender", "operator": "exists", "value": true, "negate": true },
                { "field": "http.header", "key": "accept", "operator": "contains", "value": "text/markdown", "negate": true },
                { "field": "http.cookie", "key": "zi_session", "operator": "exists", "value": true, "negate": true },
                { "field": "http.cookie", "key": "__Host-zi_session", "operator": "exists", "value": true, "negate": true },
                { "field": "http.cookie", "key": "pll_language", "operator": "exists", "value": true, "negate": true },
                { "field": "http.header", "key": "cookie", "operator": "contains", "value": "wordpress_logged_in_", "negate": true },
                { "field": "http.header", "key": "cookie", "operator": "contains", "value": "wordpress_sec_", "negate": true },
                { "field": "http.header", "key": "cookie", "operator": "contains", "value": "wp-postpass_", "negate": true },
                { "field": "http.header", "key": "cookie", "operator": "contains", "value": "comment_author_", "negate": true },
                { "field": "http.header", "key": "cookie", "operator": "contains", "value": "wp_lang", "negate": true },
            ],
            "input": {
                "path": target,
            },
        }));
    }

    // 4. HTML Cache-Control header rule (1 rule, ordered AFTER rewrites at 200): restores explicit
    //    Cache-Control ONLY on 200 static `.html` responses that omit Cache-Control (Atomic Nginx
    //    direct static hits), never overwriting PHP's `Cache-Control: private, no-store` on a
    //    `static_file_404=wordpress` rewritten miss or error response.
    if !static_literal_routes.is_empty() {
        rules.push(json!({
            "name": format!("sp-{}-html-cache-header", schema.name),
            "rule_type": "managed.response_header",
            "rule_order": 200,
            "condition_logic": "all",
            "conditions": [
                { "field": "http.path", "operator": "starts_with", "value": "/wp-content/uploads/c/" },
                { "field": "http.path.extension", "operator": "in", "value": ["html"] },
                { "field": "http.response.status", "operator": "equals", "value": 200 },
                { "field": "http.response.header", "key": "cache-control", "operator": "exists", "value": true, "negate": true },
            ],
            "input": {
                "operation": "set",
                "name": "Cache-Control",
                "value": "public, max-age=0, s-maxage=3600, must-revalidate",
            },
        }));
    }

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
if ($http_cookie ~* "(wordpress_logged_in_|wordpress_sec_|wp-postpass_|comment_author_|wp_lang|zi_session|__Host-zi_session|pll_language)") { set $sp_bypass 1; }
if ($http_authorization != "") { set $sp_bypass 1; }
if ($http_x_spacepress_prerender != "") { set $sp_bypass 1; }
if ($http_accept ~* "text/markdown") { set $sp_bypass 1; }
"#,
    );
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
            plan: Some(RoutePlan {
                class: CacheClass::Immutable,
                window: 300,
                dependencies: vec![],
                search: vec![],
                fixed_purge: true,
            }),
            kind: None,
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
            plan: Some(RoutePlan {
                class: CacheClass::RequestPrivate,
                window: 0,
                dependencies: vec![],
                search: vec![],
                fixed_purge: false,
            }),
            kind: None,
        });
        schema.app = Some(app);

        let raw = render_edge_rules_json(&schema);
        let doc: Value = serde_json::from_str(&raw).expect("valid json");
        let rules = doc["rules"].as_array().unwrap();
        assert!(rules.len() <= WP_CLOUD_MAX_RULES_PER_SITE);
        // Never emit unexpanded placeholders in managed.rewrite!
        assert!(!raw.contains("{{http.path}}"));
        assert!(!raw.contains("{{http.host}}"));
        assert!(raw.contains("/wp-content/uploads/c/index.html"));
        assert!(raw.contains("zi_session"));
        assert!(raw.contains("/dashboard/"));

        let nginx = render_nginx_conf(&schema);
        assert!(nginx.contains("gzip_static on;"));
        assert!(nginx.contains("zi_session"));
        assert!(nginx.contains("sp-priv|spacepress-private"));
    }
}
