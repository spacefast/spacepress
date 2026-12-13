//! OPcache-safe PHP function chunking for large SpacePress apps.
//!
//! WP Cloud runs PHP-FPM with `opcache.max_file_size = 1M`. When a large app's generated
//! `sp/app/functions.php` crosses 1 MiB, OPcache refuses to cache the file and PHP re-parses
//! and re-compiles every route, action, hook, and helper on every single request.
//!
//! When `functions.php` exceeds [`SPLIT_THRESHOLD_BYTES`] (64 KiB), this module partitions
//! top-level PHP definitions in `namespace SpacePressApp;` into small OPcache-safe chunks:
//! - `sp/app/chunks/shared-<n>.php` (shared helpers, hooks, actions, layouts, classes; <= 200 KiB each)
//! - `sp/app/chunks/route-<n>.php` (route-exclusive page/metadata/handler functions; <= 48 KiB each)
//! - `sp/app/chunks/index.php` (OPcache-resident PHP map `['shared' => [...], 'functions' => [...], 'all' => [...]]`)
//! - `sp/app/functions.php` (tiny fallback loader requiring every chunk for direct `require_once` callers)

use crate::compile::php_str;
use crate::schema::{Access, Schema};
use std::collections::{BTreeMap, HashMap, HashSet};
use std::fmt::Write;

/// Split compiled functions into OPcache-safe chunks once `functions.php` exceeds 64 KiB.
pub const SPLIT_THRESHOLD_BYTES: usize = 65_536;
/// Maximum byte target for shared chunks (safely 5x below WP Cloud's 1 MiB `opcache.max_file_size`).
const MAX_SHARED_CHUNK_BYTES: usize = 200_000;
/// Maximum byte target for per-route lazy chunks (keeps per-request PHP parse/load tiny).
const MAX_ROUTE_CHUNK_BYTES: usize = 48_000;

pub(crate) struct ChunkedFunctions {
    /// Replacement `sp/app/functions.php` loader content.
    pub loader_php: String,
    /// Relative paths under `sp/app/` (e.g. `chunks/index.php`, `chunks/shared-0.php`, ...) and contents.
    pub files: Vec<(String, String)>,
}

struct TopItem {
    name: Option<String>,
    is_function: bool,
    code: String,
}

/// Partition `functions_php` into OPcache-safe chunks when it exceeds [`SPLIT_THRESHOLD_BYTES`]
/// (or when `force` is true). Returns `None` for small apps that stay in a single `functions.php`.
pub(crate) fn split(schema: &Schema, functions_php: &str, force: bool) -> Option<ChunkedFunctions> {
    if !force && functions_php.len() <= SPLIT_THRESHOLD_BYTES {
        return None;
    }
    let ns_marker = "namespace SpacePressApp;";
    let ns_pos = functions_php.find(ns_marker)?;
    let body_start = ns_pos + ns_marker.len();
    let body = &functions_php[body_start..];
    let items = parse_top_items(body)?;
    if items.is_empty() {
        return None;
    }

    // Collect route-exclusive function names (page component, page metadata fn, route handlers,
    // page staticParams, page guard) that are not shared across multiple routes or referenced
    // by hooks/actions/jobs/collections/globals.
    let mut fn_route_refs: HashMap<String, HashSet<String>> = HashMap::new();
    let mut shared_pins: HashSet<String> = HashSet::new();

    if let Some(app) = &schema.app {
        // Every layout file is potentially shared across routes; pin its functions in shared chunks.
        let mut layout_files: HashSet<&str> = HashSet::new();
        for route in app.routes.iter().chain(app.not_found.iter()).chain(app.login.iter()) {
            for l in &route.layouts {
                layout_files.insert(l.as_str());
            }
            if let Some(err) = &route.error {
                layout_files.insert(err.as_str());
            }
        }
        for (file_path, file) in &app.files {
            if layout_files.contains(file_path.as_str()) {
                collect_file_fns(file, &mut |name| {
                    shared_pins.insert(name.to_string());
                });
            }
        }
        for route in &app.routes {
            for file_key in route.page.iter().chain(route.handler.iter()) {
                if let Some(file) = app.files.get(file_key) {
                    collect_file_fns(file, &mut |name| {
                        fn_route_refs
                            .entry(name.to_string())
                            .or_default()
                            .insert(route.id.clone());
                    });
                }
            }
        }
        // Special routes (notFound, login) stay in shared chunks so error/auth paths need no extra lookup.
        for special in app.not_found.iter().chain(app.login.iter()) {
            for file_key in special.page.iter().chain(special.handler.iter()) {
                if let Some(file) = app.files.get(file_key) {
                    collect_file_fns(file, &mut |name| {
                        shared_pins.insert(name.to_string());
                    });
                }
            }
        }
    }

    // Also pin any function used by collections, globals, actions, jobs, routes, or wp_hooks in shared chunks.
    for col in schema.collections.values() {
        for hook in col.hooks.values() {
            shared_pins.insert(hook.clone());
        }
        for rule in col.access.values() {
            if let Access::Fn(name) = rule {
                shared_pins.insert(name.clone());
            }
        }
        for field in col.columns.values() {
            for rule in field.access.values() {
                if let Access::Fn(name) = rule {
                    shared_pins.insert(name.clone());
                }
            }
        }
    }
    for global in schema.globals.values() {
        for rule in global.access.values() {
            if let Access::Fn(name) = rule {
                shared_pins.insert(name.clone());
            }
        }
    }
    for action in schema.actions.values() {
        shared_pins.insert(action.handler.clone());
        if let Access::Fn(name) = &action.access {
            shared_pins.insert(name.clone());
        }
    }
    for job in schema.jobs.values() {
        shared_pins.insert(job.handler.clone());
    }
    for hook in &schema.wp_hooks {
        shared_pins.insert(hook.handler.clone());
    }
    for fn_name in schema.components.values() {
        shared_pins.insert(fn_name.clone());
    }
    for col in schema.collections.values() {
        for field in col.columns.values() {
            if let Some(crate::schema::DefaultKind::Fn(name)) = &field.default {
                shared_pins.insert(name.clone());
            }
            if let Some(crate::schema::DefaultKind::Fn(name)) = &field.on_update {
                shared_pins.insert(name.clone());
            }
        }
    }

    // Map single-route-exclusive functions to their owning route ID.
    let mut exclusive_owner: HashMap<String, String> = HashMap::new();
    for (fn_name, routes) in fn_route_refs {
        if routes.len() == 1
            && !shared_pins.contains(&fn_name)
            && let Some(route_id) = routes.into_iter().next()
        {
            exclusive_owner.insert(fn_name, route_id);
        }
    }

    // Fixed-point safety pass: any route-exclusive function directly referenced in the PHP body of
    // a shared item or a *different* route's item must be promoted to `shared_pins` so it can never
    // trigger an undefined-function fatal when that caller runs without loading the target route chunk.
    let mut changed = true;
    while changed && !exclusive_owner.is_empty() {
        changed = false;
        let candidates: Vec<String> = exclusive_owner.keys().cloned().collect();
        for item in &items {
            let item_owner = item
                .name
                .as_deref()
                .map(|n| n.strip_suffix("__body").unwrap_or(n))
                .and_then(|base| exclusive_owner.get(base))
                .cloned();
            for cand in &candidates {
                let Some(cand_owner) = exclusive_owner.get(cand) else {
                    continue;
                };
                if item_owner.as_deref() == Some(cand_owner.as_str()) {
                    continue;
                }
                if item.code.contains(cand.as_str()) {
                    exclusive_owner.remove(cand);
                    changed = true;
                }
            }
        }
    }

    let mut shared_items: Vec<TopItem> = Vec::new();
    let mut route_buckets: BTreeMap<String, Vec<TopItem>> = BTreeMap::new();

    for item in items {
        if item.is_function
            && let Some(name) = &item.name
        {
            let base = name.strip_suffix("__body").unwrap_or(name.as_str());
            if let Some(route_id) = exclusive_owner.get(base) {
                route_buckets.entry(route_id.clone()).or_default().push(item);
                continue;
            }
        }
        shared_items.push(item);
    }

    // If a single route's bucket exceeds MAX_SHARED_CHUNK_BYTES, move its items into `shared_items`
    // (which are all eagerly loaded in <= 200 KiB chunks) so paired `foo`/`foo__body` functions can
    // never split across separately lazy-loaded route chunks.
    let oversized: Vec<String> = route_buckets
        .iter()
        .filter(|(_, bucket)| bucket.iter().map(|i| i.code.len() + 2).sum::<usize>() > MAX_SHARED_CHUNK_BYTES)
        .map(|(k, _)| k.clone())
        .collect();
    for k in oversized {
        if let Some(bucket) = route_buckets.remove(&k) {
            shared_items.extend(bucket);
        }
    }

    let mut files: Vec<(String, String)> = Vec::new();
    let mut shared_paths: Vec<String> = Vec::new();
    let mut all_paths: Vec<String> = Vec::new();
    let mut fn_map: BTreeMap<String, String> = BTreeMap::new();

    // Pack shared items into chunks <= MAX_SHARED_CHUNK_BYTES.
    let shared_chunks = pack_chunks(shared_items, MAX_SHARED_CHUNK_BYTES);
    for (idx, chunk) in shared_chunks.into_iter().enumerate() {
        let rel = format!("chunks/shared-{idx}.php");
        let content = render_chunk(&chunk);
        shared_paths.push(rel.clone());
        all_paths.push(rel.clone());
        files.push((rel, content));
    }

    // Pack route buckets into chunks <= MAX_ROUTE_CHUNK_BYTES, keeping each route's functions together.
    let mut current_items: Vec<TopItem> = Vec::new();
    let mut current_bytes: usize = 0;
    let mut route_chunk_idx: usize = 0;

    let flush_route_chunk = |items: &mut Vec<TopItem>,
                             bytes: &mut usize,
                             idx: &mut usize,
                             files: &mut Vec<(String, String)>,
                             all_paths: &mut Vec<String>,
                             fn_map: &mut BTreeMap<String, String>| {
        if items.is_empty() {
            return;
        }
        let rel = format!("chunks/route-{}.php", *idx);
        *idx += 1;
        for item in items.iter() {
            if let Some(name) = &item.name {
                fn_map.insert(name.clone(), rel.clone());
            }
        }
        let content = render_chunk(items);
        all_paths.push(rel.clone());
        files.push((rel, content));
        items.clear();
        *bytes = 0;
    };

    for (_route_id, bucket) in route_buckets {
        let bucket_bytes: usize = bucket.iter().map(|i| i.code.len() + 2).sum();
        if !current_items.is_empty() && current_bytes + bucket_bytes > MAX_ROUTE_CHUNK_BYTES {
            flush_route_chunk(
                &mut current_items,
                &mut current_bytes,
                &mut route_chunk_idx,
                &mut files,
                &mut all_paths,
                &mut fn_map,
            );
        }
        if bucket_bytes > MAX_SHARED_CHUNK_BYTES {
            // Very large single route: sub-split safely below OPcache limit.
            for sub in pack_chunks(bucket, MAX_SHARED_CHUNK_BYTES) {
                let rel = format!("chunks/route-{route_chunk_idx}.php");
                route_chunk_idx += 1;
                for item in &sub {
                    if let Some(name) = &item.name {
                        fn_map.insert(name.clone(), rel.clone());
                    }
                }
                let content = render_chunk(&sub);
                all_paths.push(rel.clone());
                files.push((rel, content));
            }
        } else {
            current_bytes += bucket_bytes;
            current_items.extend(bucket);
        }
    }
    flush_route_chunk(
        &mut current_items,
        &mut current_bytes,
        &mut route_chunk_idx,
        &mut files,
        &mut all_paths,
        &mut fn_map,
    );

    // Emit OPcache-resident chunks/index.php.
    let mut index = String::from(
        "<?php\n\n// Generated by `spacepress build`. Do not edit.\n\ndeclare(strict_types=1);\n\nreturn [\n",
    );
    index.push_str("    'shared' => [");
    for (i, path) in shared_paths.iter().enumerate() {
        if i > 0 {
            index.push_str(", ");
        }
        index.push_str(&php_str(path));
    }
    index.push_str("],\n    'all' => [");
    for (i, path) in all_paths.iter().enumerate() {
        if i > 0 {
            index.push_str(", ");
        }
        index.push_str(&php_str(path));
    }
    index.push_str("],\n    'functions' => [\n");
    for (fn_name, rel) in &fn_map {
        let _ = writeln!(index, "        {} => {},", php_str(fn_name), php_str(rel));
    }
    index.push_str("    ],\n];\n");
    files.push(("chunks/index.php".to_string(), index));

    let loader_php = concat!(
        "<?php\n",
        "/**\n",
        " * Backend functions loader (OPcache-safe chunked layout).\n",
        " *\n",
        " * Generated by `spacepress build`. Do not edit.\n",
        " *\n",
        " * @package SpacePress\n",
        " */\n\n",
        "declare(strict_types=1);\n\n",
        "$__sp_chunk_index = require __DIR__ . '/chunks/index.php';\n",
        "foreach ( $__sp_chunk_index['all'] as $__sp_chunk_file ) {\n",
        "\trequire_once __DIR__ . '/' . $__sp_chunk_file;\n",
        "}\n",
        "unset( $__sp_chunk_index, $__sp_chunk_file );\n",
    )
    .to_string();

    Some(ChunkedFunctions { loader_php, files })
}

fn collect_file_fns(file: &crate::schema::AppFile, visit: &mut impl FnMut(&str)) {
    if let Some(c) = &file.component {
        visit(c);
    }
    if let Some(meta) = &file.metadata
        && let Some(m) = meta.get("fn").and_then(|v| v.as_str())
    {
        visit(m);
    }
    for handler in file.methods.values() {
        visit(handler);
    }
    if let Some(sp) = &file.static_params {
        visit(sp);
    }
    if let Some(Access::Fn(g)) = &file.guard {
        visit(g);
    }
    if let Some(Access::Fn(g)) = &file.handler_guard {
        visit(g);
    }
}

fn pack_chunks(items: Vec<TopItem>, max_bytes: usize) -> Vec<Vec<TopItem>> {
    let mut chunks = Vec::new();
    let mut current = Vec::new();
    let mut bytes = 0usize;
    for item in items {
        let len = item.code.len() + 2;
        if !current.is_empty() && bytes + len > max_bytes {
            chunks.push(std::mem::take(&mut current));
            bytes = 0;
        }
        bytes += len;
        current.push(item);
    }
    if !current.is_empty() {
        chunks.push(current);
    }
    chunks
}

fn render_chunk(items: &[TopItem]) -> String {
    let mut out = String::from(
        "<?php\n/**\n * Compiled SpacePress chunk (OPcache-safe).\n *\n * Generated by `spacepress build`. Do not edit.\n *\n * @package SpacePress\n */\n\ndeclare(strict_types=1);\n\nnamespace SpacePressApp;\n\n",
    );
    for item in items {
        out.push_str(item.code.trim_start_matches('\n'));
        if !out.ends_with('\n') {
            out.push('\n');
        }
        out.push('\n');
    }
    out
}

/// Parse top-level declarations (with leading docblocks/comments) inside `namespace SpacePressApp;`.
/// Returns `None` if an unexpected syntax construct (such as heredoc/nowdoc or unbalanced braces)
/// is encountered so the caller safely falls back to the unsplit `functions.php`.
fn parse_top_items(src: &str) -> Option<Vec<TopItem>> {
    let bytes = src.as_bytes();
    let n = bytes.len();
    let mut items = Vec::new();
    let mut i = 0;

    while i < n {
        while i < n && bytes[i].is_ascii_whitespace() {
            i += 1;
        }
        if i >= n {
            break;
        }
        let item_start = i;
        let mut depth: i32 = 0;
        let mut seen_brace = false;
        let mut decl_name: Option<String> = None;
        let mut is_function = false;

        while i < n {
            let b = bytes[i];
            // Single-quoted string
            if b == b'\'' {
                i += 1;
                while i < n {
                    if bytes[i] == b'\\' {
                        i = (i + 2).min(n);
                    } else if bytes[i] == b'\'' {
                        i += 1;
                        break;
                    } else {
                        i += 1;
                    }
                }
                continue;
            }
            // Double-quoted string
            if b == b'"' {
                i += 1;
                while i < n {
                    if bytes[i] == b'\\' {
                        i = (i + 2).min(n);
                    } else if bytes[i] == b'"' {
                        i += 1;
                        break;
                    } else {
                        i += 1;
                    }
                }
                continue;
            }
            // Line comment // or # (excluding PHP 8 #[...] attributes)
            if (b == b'/' && i + 1 < n && bytes[i + 1] == b'/') || (b == b'#' && !(i + 1 < n && bytes[i + 1] == b'[')) {
                i += if b == b'#' { 1 } else { 2 };
                while i < n && bytes[i] != b'\n' {
                    i += 1;
                }
                continue;
            }
            // Block comment /* ... */
            if b == b'/' && i + 1 < n && bytes[i + 1] == b'*' {
                i += 2;
                while i + 1 < n && !(bytes[i] == b'*' && bytes[i + 1] == b'/') {
                    i += 1;
                }
                i = (i + 2).min(n);
                continue;
            }
            // Bail out cleanly on heredoc/nowdoc (<<<).
            if b == b'<' && i + 2 < n && bytes[i + 1] == b'<' && bytes[i + 2] == b'<' {
                return None;
            }
            // Capture top-level `function <name>` declaration before first `{` using byte slices
            // (never `&str` indexing at an arbitrary byte offset, avoiding UTF-8 boundary panics).
            if depth == 0
                && !seen_brace
                && decl_name.is_none()
                && (i == item_start || !(bytes[i - 1].is_ascii_alphanumeric() || bytes[i - 1] == b'_'))
                && bytes[i..].starts_with(b"function")
                && bytes.get(i + 8).is_some_and(u8::is_ascii_whitespace)
            {
                let mut j = i + 8;
                while j < n && bytes[j].is_ascii_whitespace() {
                    j += 1;
                }
                if j < n && bytes[j] == b'&' {
                    j += 1;
                    while j < n && bytes[j].is_ascii_whitespace() {
                        j += 1;
                    }
                }
                let name_start = j;
                while j < n && (bytes[j].is_ascii_alphanumeric() || bytes[j] == b'_') {
                    j += 1;
                }
                if j > name_start
                    && let Ok(name) = std::str::from_utf8(&bytes[name_start..j])
                {
                    decl_name = Some(name.to_string());
                    is_function = true;
                }
            }
            if b == b'{' {
                depth += 1;
                seen_brace = true;
                i += 1;
                continue;
            }
            if b == b'}' {
                depth -= 1;
                i += 1;
                if depth < 0 {
                    return None;
                }
                if depth == 0 && seen_brace {
                    break;
                }
                continue;
            }
            if depth == 0 && !seen_brace && b == b';' {
                // Top-level statement (e.g., const or use).
                i += 1;
                break;
            }
            i += 1;
        }
        if depth != 0 {
            return None;
        }
        let code = src[item_start..i].to_string();
        items.push(TopItem {
            name: decl_name,
            is_function,
            code,
        });
    }
    Some(items)
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::schema::{App, AppFile, AppRoute, Schema};

    #[test]
    fn splits_large_functions_into_opcache_safe_chunks() {
        let mut schema = Schema::default();
        let mut app = App::default();
        app.routes.push(AppRoute {
            id: "home".into(),
            explicit_id: None,
            pattern: "/".into(),
            page: Some("page.tsx".into()),
            handler: None,
            layouts: vec!["layout.tsx".into()],
            error: None,
            styles: vec![],
            preloads: vec![],
            prerender: false,
            plan: None,
            kind: None,
        });
        app.routes.push(AppRoute {
            id: "about".into(),
            explicit_id: None,
            pattern: "/about".into(),
            page: Some("about/page.tsx".into()),
            handler: None,
            layouts: vec!["layout.tsx".into()],
            error: None,
            styles: vec![],
            preloads: vec![],
            prerender: false,
            plan: None,
            kind: None,
        });
        app.files.insert(
            "layout.tsx".into(),
            AppFile {
                component: Some("layout_root".into()),
                ..Default::default()
            },
        );
        app.files.insert(
            "page.tsx".into(),
            AppFile {
                component: Some("page_home".into()),
                ..Default::default()
            },
        );
        app.files.insert(
            "about/page.tsx".into(),
            AppFile {
                component: Some("page_about".into()),
                ..Default::default()
            },
        );
        schema.app = Some(app);

        let php = concat!(
            "<?php\n\ndeclare(strict_types=1);\n\nnamespace SpacePressApp;\n\n",
            "/** Shared helper. */\nfunction helper_one(): string {\n\treturn 'a{b}';\n}\n\n",
            "function layout_root($p) {\n\treturn $p;\n}\n\n",
            "function page_home($p) {\n\treturn helper_one();\n}\n\n",
            "function page_about($p) {\n\treturn 'about';\n}\n",
        );

        let chunked = split(&schema, php, true).expect("forced split");
        assert!(chunked.loader_php.contains("chunks/index.php"));
        let index = chunked
            .files
            .iter()
            .find(|(p, _)| p == "chunks/index.php")
            .map(|(_, c)| c.as_str())
            .expect("index.php");
        assert!(index.contains("'page_home' => 'chunks/route-0.php'"), "{index}");
        assert!(index.contains("'page_about' => 'chunks/route-0.php'"), "{index}");
        assert!(!index.contains("'layout_root' => 'chunks/route-"), "{index}");
        assert!(!index.contains("'helper_one' => 'chunks/route-"), "{index}");
    }
}
