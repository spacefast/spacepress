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
use std::collections::{BTreeMap, BTreeSet, HashMap, HashSet};
use std::fmt::Write;

/// Split compiled functions into OPcache-safe chunks once `functions.php` exceeds 64 KiB.
pub const SPLIT_THRESHOLD_BYTES: usize = 65_536;
/// Maximum byte target for shared chunks (safely 5x below WP Cloud's 1 MiB `opcache.max_file_size`).
const MAX_SHARED_CHUNK_BYTES: usize = 200_000;
/// Maximum byte target for per-route lazy chunks (keeps per-request PHP parse/load tiny).
const MAX_ROUTE_CHUNK_BYTES: usize = 48_000;
/// Single top-level functions larger than this are split internally into OPcache-safe part files
/// so even a multi-megabyte generated page or helper stays far below WP Cloud's 1 MiB OPcache cap.
const MAX_SINGLE_ITEM_BYTES: usize = 180_000;
/// Minimum single-quoted literal byte size to outline into a part helper.
const MIN_OUTLINE_STRING_BYTES: usize = 16_000;
/// Maximum byte size of each outlined single-quoted string piece.
const MAX_STRING_PART_BYTES: usize = 96_000;
/// Minimum list array or variadic `Html::*` call byte size to outline into part helpers.
const MIN_OUTLINE_COLLECTION_BYTES: usize = 32_000;
/// Maximum byte target per outlined batch helper function.
const MAX_BATCH_HELPER_BYTES: usize = 48_000;
/// Maximum byte size of each emitted `chunks/part-<n>.php` file (multiple helpers packed per file).
const MAX_PART_FILE_BYTES: usize = 160_000;
/// Threshold above which a chunk is flagged in `chunks/index.php` (`'oversized'`) as close to the
/// 1 MiB OPcache ceiling.
const OPCACHE_WARN_BYTES: usize = 900_000;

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
    /// Part files (`part-<k>.php`) required lazily when this item's chunk loads.
    part_requires: Vec<String>,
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
            if layout_files.contains(file_path.as_str()) || crate::app::is_image_template(file_path) {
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
                .map(|n| {
                    n.strip_suffix("__body")
                        .or_else(|| n.strip_suffix("__sync"))
                        .unwrap_or(n)
                })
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
    let mut part_files: Vec<(String, String)> = Vec::new();
    let mut next_helper_id: usize = 0;
    let mut next_part_file_id: usize = 0;

    for mut item in items {
        if item.is_function && item.code.len() > MAX_SINGLE_ITEM_BYTES {
            let extra = split_oversized_item(&mut item, &mut next_helper_id, &mut next_part_file_id);
            part_files.extend(extra);
        }
        if item.is_function
            && let Some(name) = &item.name
        {
            let base = name
                .strip_suffix("__body")
                .or_else(|| name.strip_suffix("__sync"))
                .unwrap_or(name.as_str());
            if let Some(route_id) = exclusive_owner.get(base) {
                route_buckets.entry(route_id.clone()).or_default().push(item);
                continue;
            }
        }
        shared_items.push(item);
    }

    // If a single route's bucket still exceeds MAX_SHARED_CHUNK_BYTES (e.g. many large functions),
    // move its items into `shared_items` (eagerly loaded in <= 200 KiB chunks) so paired
    // `foo`/`foo__body` functions can never split across separately lazy-loaded route chunks.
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
    let mut oversized_chunks: Vec<(String, usize)> = Vec::new();

    // Emit outlined intra-function part files first in `all_paths` (so direct `functions.php`
    // loaders define every helper before any caller), while keeping them OFF `shared_paths` so
    // route-exclusive parts stay lazy via `require_once __DIR__ . '/part-<k>.php'` in their parent chunk.
    for (rel, content) in part_files {
        if content.len() > OPCACHE_WARN_BYTES {
            oversized_chunks.push((rel.clone(), content.len()));
        }
        all_paths.push(rel.clone());
        files.push((rel, content));
    }

    // Pack shared items into chunks <= MAX_SHARED_CHUNK_BYTES.
    let shared_chunks = pack_chunks(shared_items, MAX_SHARED_CHUNK_BYTES);
    for (idx, chunk) in shared_chunks.into_iter().enumerate() {
        let rel = format!("chunks/shared-{idx}.php");
        let content = render_chunk(&chunk);
        if content.len() > OPCACHE_WARN_BYTES {
            oversized_chunks.push((rel.clone(), content.len()));
        }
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
                             fn_map: &mut BTreeMap<String, String>,
                             oversized_chunks: &mut Vec<(String, usize)>| {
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
        if content.len() > OPCACHE_WARN_BYTES {
            oversized_chunks.push((rel.clone(), content.len()));
        }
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
                &mut oversized_chunks,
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
                if content.len() > OPCACHE_WARN_BYTES {
                    oversized_chunks.push((rel.clone(), content.len()));
                }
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
        &mut oversized_chunks,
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
    index.push_str("    ],\n");
    if !oversized_chunks.is_empty() {
        index.push_str("    'oversized' => [\n");
        for (rel, bytes) in &oversized_chunks {
            let _ = writeln!(index, "        {} => {},", php_str(rel), bytes);
        }
        index.push_str("    ],\n");
    }
    index.push_str("];\n");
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
    let mut seen_parts: HashSet<&str> = HashSet::new();
    let mut wrote_req = false;
    for item in items {
        for part in &item.part_requires {
            if seen_parts.insert(part.as_str()) {
                let _ = writeln!(out, "require_once __DIR__ . '/{part}';");
                wrote_req = true;
            }
        }
    }
    if wrote_req {
        out.push('\n');
    }
    for item in items {
        out.push_str(item.code.trim_start_matches('\n'));
        if !out.ends_with('\n') {
            out.push('\n');
        }
        out.push('\n');
    }
    out
}

/// Split a single oversized top-level function (`> MAX_SINGLE_ITEM_BYTES`) into OPcache-safe
/// `chunks/part-<n>.php` helper files using three semantics-preserving passes:
/// 1. Large single-quoted string literals (`>= 16 KiB`, e.g. `Html::raw('...')`) -> `<= 96 KiB` pieces.
/// 2. Large list arrays (`>= 32 KiB`, e.g. `Html::template([...], ...)` literal tables or big lists)
///    -> `<= 48 KiB` batched helpers unpacked with `...\SpacePressApp\__sp_chunk_part_<k>(...)`.
/// 3. Large variadic `\SpacePress\Html::{template,children,element}(...)` argument lists (`>= 32 KiB`)
///    -> `<= 48 KiB` batched helpers unpacked with `...\SpacePressApp\__sp_chunk_part_<k>(...)`.
///
/// Helpers are packed into `chunks/part-<n>.php` files (`<= 160 KiB` each) and referenced via
/// `require_once __DIR__ . '/part-<n>.php';` at the top of the parent chunk so route-exclusive
/// parts remain lazily loaded.
fn split_oversized_item(
    item: &mut TopItem,
    next_helper_id: &mut usize,
    next_part_file_id: &mut usize,
) -> Vec<(String, String)> {
    let mut helpers: Vec<String> = Vec::new();

    // Pass 1: outline large single-quoted string literals.
    outline_large_strings(&mut item.code, next_helper_id, &mut helpers);

    // Pass 2: if still oversized, outline large pure list arrays (`[ ... ]`).
    if item.code.len() > MAX_SINGLE_ITEM_BYTES {
        outline_large_list_arrays(&mut item.code, next_helper_id, &mut helpers);
    }

    // Pass 3: if still oversized, outline large variadic `Html::{template,children,element}` calls.
    if item.code.len() > MAX_SINGLE_ITEM_BYTES {
        outline_large_variadic_html_calls(&mut item.code, next_helper_id, &mut helpers);
    }

    if helpers.is_empty() {
        return Vec::new();
    }

    // Pack generated helper functions into OPcache-safe `chunks/part-<k>.php` files (<= 160 KiB).
    let mut out_files: Vec<(String, String)> = Vec::new();
    let mut current: Vec<String> = Vec::new();
    let mut current_bytes: usize = 0;

    let flush_part = |cur: &mut Vec<String>,
                      cur_bytes: &mut usize,
                      part_id: &mut usize,
                      out_files: &mut Vec<(String, String)>,
                      part_requires: &mut Vec<String>| {
        if cur.is_empty() {
            return;
        }
        let file_name = format!("part-{}.php", *part_id);
        *part_id += 1;
        let mut php = String::from(
            "<?php\n/**\n * Compiled SpacePress function part (OPcache-safe).\n *\n * Generated by `spacepress build`. Do not edit.\n *\n * @package SpacePress\n */\n\ndeclare(strict_types=1);\n\nnamespace SpacePressApp;\n\n",
        );
        for helper in cur.iter() {
            php.push_str(helper);
            if !php.ends_with('\n') {
                php.push('\n');
            }
            php.push('\n');
        }
        part_requires.push(file_name.clone());
        out_files.push((format!("chunks/{file_name}"), php));
        cur.clear();
        *cur_bytes = 0;
    };

    for helper in helpers {
        let len = helper.len() + 2;
        if !current.is_empty() && current_bytes + len > MAX_PART_FILE_BYTES {
            flush_part(
                &mut current,
                &mut current_bytes,
                next_part_file_id,
                &mut out_files,
                &mut item.part_requires,
            );
        }
        current_bytes += len;
        current.push(helper);
    }
    flush_part(
        &mut current,
        &mut current_bytes,
        next_part_file_id,
        &mut out_files,
        &mut item.part_requires,
    );

    out_files
}

/// Advance past a PHP single-quoted string starting at `i` (where `bytes[i] == b'\''`).
/// Returns the byte index just after the closing `'`, or `bytes.len()`.
fn skip_single_quoted(bytes: &[u8], mut i: usize) -> usize {
    let n = bytes.len();
    i += 1;
    while i < n {
        if bytes[i] == b'\\' {
            i = (i + 2).min(n);
        } else if bytes[i] == b'\'' {
            return i + 1;
        } else {
            i += 1;
        }
    }
    n
}

/// Advance past a PHP double-quoted string starting at `i` (where `bytes[i] == b'"'`).
fn skip_double_quoted(bytes: &[u8], mut i: usize) -> usize {
    let n = bytes.len();
    i += 1;
    while i < n {
        if bytes[i] == b'\\' {
            i = (i + 2).min(n);
        } else if bytes[i] == b'"' {
            return i + 1;
        } else {
            i += 1;
        }
    }
    n
}

/// Advance past a PHP line or block comment starting at `i`. Returns `Some(next_i)` if a comment started.
fn skip_comment(bytes: &[u8], i: usize) -> Option<usize> {
    let n = bytes.len();
    let b = bytes[i];
    if (b == b'/' && i + 1 < n && bytes[i + 1] == b'/') || (b == b'#' && !(i + 1 < n && bytes[i + 1] == b'[')) {
        let mut j = i + if b == b'#' { 1 } else { 2 };
        while j < n && bytes[j] != b'\n' {
            j += 1;
        }
        return Some(j);
    }
    if b == b'/' && i + 1 < n && bytes[i + 1] == b'*' {
        let mut j = i + 2;
        while j + 1 < n && !(bytes[j] == b'*' && bytes[j + 1] == b'/') {
            j += 1;
        }
        return Some((j + 2).min(n));
    }
    None
}

fn is_ident_byte(b: u8) -> bool {
    b.is_ascii_alphanumeric() || b == b'_' || b >= 0x80
}

fn is_ident_start(b: u8) -> bool {
    b.is_ascii_alphabetic() || b == b'_' || b >= 0x80
}

/// Split raw inner contents of a PHP single-quoted string into UTF-8-safe, escape-safe pieces
/// each `<= max_bytes`.
fn split_php_single_quoted_inner(inner: &str, max_bytes: usize) -> Vec<&str> {
    let mut pieces = Vec::new();
    let bytes = inner.as_bytes();
    let mut start = 0;
    while start < inner.len() {
        let remaining = inner.len() - start;
        if remaining <= max_bytes {
            pieces.push(&inner[start..]);
            break;
        }
        let mut end = start + max_bytes;
        // Back up to a valid UTF-8 char boundary.
        while end > start && !inner.is_char_boundary(end) {
            end -= 1;
        }
        // Never split right after an odd run of backslashes (which would detach `\\` or `\'`).
        let mut backslashes = 0usize;
        let mut k = end;
        while k > start && bytes[k - 1] == b'\\' {
            backslashes += 1;
            k -= 1;
        }
        if backslashes % 2 == 1 && end > start + 1 {
            end -= 1;
            while end > start && !inner.is_char_boundary(end) {
                end -= 1;
            }
        }
        if end == start {
            // Degenerate fallback: take at least one full UTF-8 char (or escape sequence).
            end = start + 1;
            while end < inner.len() && !inner.is_char_boundary(end) {
                end += 1;
            }
            if bytes[start] == b'\\' && end < inner.len() {
                end += 1;
                while end < inner.len() && !inner.is_char_boundary(end) {
                    end += 1;
                }
            }
        }
        pieces.push(&inner[start..end]);
        start = end;
    }
    pieces
}

/// Pass 1: Replace single-quoted string literals `>= MIN_OUTLINE_STRING_BYTES` inside the function
/// body with calls to `\SpacePressApp\__sp_chunk_str_<id>()` helpers.
fn outline_large_strings(code: &mut String, next_helper_id: &mut usize, helpers: &mut Vec<String>) {
    let bytes = code.as_bytes();
    let n = bytes.len();
    let mut brace_depth: i32 = 0;
    let mut attr_depth: i32 = 0;
    let mut in_const_or_static_decl = false;
    let mut i = 0;
    let mut edits: Vec<(usize, usize, String)> = Vec::new();

    while i < n {
        if let Some(next_i) = skip_comment(bytes, i) {
            i = next_i;
            continue;
        }
        let b = bytes[i];
        // Bail out safely on heredoc/nowdoc.
        if b == b'<' && i + 2 < n && bytes[i + 1] == b'<' && bytes[i + 2] == b'<' {
            return;
        }
        if b == b'#' && i + 1 < n && bytes[i + 1] == b'[' {
            attr_depth += 1;
            i += 2;
            continue;
        }
        if b == b'"' {
            i = skip_double_quoted(bytes, i);
            continue;
        }
        if b == b'\'' {
            let end = skip_single_quoted(bytes, i);
            let raw_len = end.saturating_sub(i);
            if brace_depth >= 1
                && attr_depth == 0
                && !in_const_or_static_decl
                && raw_len >= MIN_OUTLINE_STRING_BYTES
                && end >= i + 2
                && bytes[end - 1] == b'\''
            {
                let inner = &code[i + 1..end - 1];
                let pieces = split_php_single_quoted_inner(inner, MAX_STRING_PART_BYTES);
                let mut calls = Vec::with_capacity(pieces.len());
                for piece in pieces {
                    let id = *next_helper_id;
                    *next_helper_id += 1;
                    helpers.push(format!(
                        "function __sp_chunk_str_{id}(): string {{\n\treturn '{piece}';\n}}"
                    ));
                    calls.push(format!("\\SpacePressApp\\__sp_chunk_str_{id}()"));
                }
                let replacement = if calls.len() == 1 {
                    calls.into_iter().next().unwrap()
                } else {
                    format!("({})", calls.join(" . "))
                };
                edits.push((i, end, replacement));
            }
            i = end;
            continue;
        }
        if attr_depth > 0 {
            if b == b'[' {
                attr_depth += 1;
            } else if b == b']' {
                attr_depth -= 1;
            }
            i += 1;
            continue;
        }
        if b == b'{' {
            brace_depth += 1;
            in_const_or_static_decl = false;
            i += 1;
            continue;
        }
        if b == b'}' {
            brace_depth -= 1;
            in_const_or_static_decl = false;
            i += 1;
            continue;
        }
        if b == b';' {
            in_const_or_static_decl = false;
            i += 1;
            continue;
        }
        // Skip constant-expression contexts: `const ...;`, `static $x = ...;`, and nested
        // closure/arrow-function parameter default lists `function (...)` / `fn (...)`.
        if brace_depth >= 1 && is_ident_start(b) {
            let start = i;
            while i < n && is_ident_byte(bytes[i]) {
                i += 1;
            }
            let word = &bytes[start..i];
            let prev = prev_non_ws_byte(bytes, start);
            let is_member = matches!(prev, Some(b'>' | b':'));
            if !is_member {
                if word.eq_ignore_ascii_case(b"const") {
                    in_const_or_static_decl = true;
                } else if word.eq_ignore_ascii_case(b"static") {
                    let mut k = i;
                    while k < n && bytes[k].is_ascii_whitespace() {
                        k += 1;
                    }
                    if k < n && bytes[k] == b'$' {
                        in_const_or_static_decl = true;
                    }
                } else if word.eq_ignore_ascii_case(b"function") || word.eq_ignore_ascii_case(b"fn") {
                    let mut k = i;
                    while k < n && bytes[k].is_ascii_whitespace() {
                        k += 1;
                    }
                    if k < n && bytes[k] == b'&' {
                        k += 1;
                        while k < n && bytes[k].is_ascii_whitespace() {
                            k += 1;
                        }
                    }
                    if k < n
                        && bytes[k] == b'('
                        && let Some(close_p) = find_matching_delim(bytes, k, b'(', b')')
                    {
                        i = close_p + 1;
                        continue;
                    }
                }
            }
            continue;
        }
        i += 1;
    }

    apply_edits(code, edits);
}

fn apply_edits(code: &mut String, edits: Vec<(usize, usize, String)>) {
    if edits.is_empty() {
        return;
    }
    let mut out = String::with_capacity(code.len());
    let mut cursor = 0usize;
    for (start, end, rep) in edits {
        if start < cursor {
            continue;
        }
        out.push_str(&code[cursor..start]);
        out.push_str(&rep);
        cursor = end;
    }
    out.push_str(&code[cursor..]);
    *code = out;
}

/// Extract the parameter names of a top-level `function name($a, $b = ...) { ... }` declaration,
/// plus the byte index of the opening `{` of its body.
fn parse_function_header(src: &str) -> Option<(HashSet<String>, usize)> {
    let bytes = src.as_bytes();
    let n = bytes.len();
    let mut i = 0;
    let mut found_fn = false;
    while i < n {
        if let Some(next_i) = skip_comment(bytes, i) {
            i = next_i;
            continue;
        }
        if bytes[i] == b'\'' {
            i = skip_single_quoted(bytes, i);
            continue;
        }
        if bytes[i] == b'"' {
            i = skip_double_quoted(bytes, i);
            continue;
        }
        if is_ident_start(bytes[i]) {
            let start = i;
            while i < n && is_ident_byte(bytes[i]) {
                i += 1;
            }
            if bytes[start..i].eq_ignore_ascii_case(b"function") {
                found_fn = true;
                break;
            }
            continue;
        }
        i += 1;
    }
    if !found_fn {
        return None;
    }
    // Find `(` of parameter list.
    while i < n && bytes[i] != b'(' {
        if let Some(next_i) = skip_comment(bytes, i) {
            i = next_i;
            continue;
        }
        i += 1;
    }
    if i >= n {
        return None;
    }
    let mut params = HashSet::new();
    let mut paren_depth = 0i32;
    while i < n {
        if let Some(next_i) = skip_comment(bytes, i) {
            i = next_i;
            continue;
        }
        let b = bytes[i];
        if b == b'\'' {
            i = skip_single_quoted(bytes, i);
            continue;
        }
        if b == b'"' {
            i = skip_double_quoted(bytes, i);
            continue;
        }
        if b == b'(' {
            paren_depth += 1;
            i += 1;
            continue;
        }
        if b == b')' {
            paren_depth -= 1;
            i += 1;
            if paren_depth == 0 {
                break;
            }
            continue;
        }
        if paren_depth == 1 && b == b'$' {
            let mut j = i + 1;
            while j < n && is_ident_byte(bytes[j]) {
                j += 1;
            }
            if j > i + 1
                && let Ok(name) = std::str::from_utf8(&bytes[i + 1..j])
            {
                params.insert(name.to_string());
            }
            i = j;
            continue;
        }
        i += 1;
    }
    // Advance to the opening `{` of the function body.
    while i < n && bytes[i] != b'{' {
        if let Some(next_i) = skip_comment(bytes, i) {
            i = next_i;
            continue;
        }
        i += 1;
    }
    (i < n).then_some((params, i))
}

/// Find the matching closing delimiter (`]` or `)`) for an opening delimiter at `open_idx`.
fn find_matching_delim(bytes: &[u8], open_idx: usize, open: u8, close: u8) -> Option<usize> {
    let n = bytes.len();
    let mut depth = 0i32;
    let mut i = open_idx;
    while i < n {
        if let Some(next_i) = skip_comment(bytes, i) {
            i = next_i;
            continue;
        }
        let b = bytes[i];
        if b == b'\'' {
            i = skip_single_quoted(bytes, i);
            continue;
        }
        if b == b'"' {
            i = skip_double_quoted(bytes, i);
            continue;
        }
        if b == b'<' && i + 2 < n && bytes[i + 1] == b'<' && bytes[i + 2] == b'<' {
            return None;
        }
        if b == open {
            depth += 1;
        } else if b == close {
            depth -= 1;
            if depth == 0 {
                return Some(i);
            }
        }
        i += 1;
    }
    None
}

/// Split the interior of `[ ... ]` or `( ... )` into top-level comma-separated ranges `(start, end)`
/// relative to `src`. Returns `None` if heredoc/nowdoc or unbalanced delimiters appear.
fn split_top_level_items(src: &str, inner_start: usize, inner_end: usize) -> Option<Vec<(usize, usize)>> {
    let bytes = src.as_bytes();
    let mut out = Vec::new();
    let mut i = inner_start;
    let mut seg_start = inner_start;
    let mut paren = 0i32;
    let mut bracket = 0i32;
    let mut brace = 0i32;

    while i < inner_end {
        if let Some(next_i) = skip_comment(bytes, i) {
            i = next_i.min(inner_end);
            continue;
        }
        let b = bytes[i];
        if b == b'\'' {
            i = skip_single_quoted(bytes, i).min(inner_end);
            continue;
        }
        if b == b'"' {
            i = skip_double_quoted(bytes, i).min(inner_end);
            continue;
        }
        if b == b'<' && i + 2 < inner_end && bytes[i + 1] == b'<' && bytes[i + 2] == b'<' {
            return None;
        }
        match b {
            b'(' => paren += 1,
            b')' => paren -= 1,
            b'[' => bracket += 1,
            b']' => bracket -= 1,
            b'{' => brace += 1,
            b'}' => brace -= 1,
            b',' if paren == 0 && bracket == 0 && brace == 0 => {
                out.push((seg_start, i));
                seg_start = i + 1;
            }
            _ => {}
        }
        if paren < 0 || bracket < 0 || brace < 0 {
            return None;
        }
        i += 1;
    }
    if paren != 0 || bracket != 0 || brace != 0 {
        return None;
    }
    if !src[seg_start..inner_end].trim().is_empty() {
        out.push((seg_start, inner_end));
    }
    Some(out)
}

fn is_superglobal(name: &str) -> bool {
    matches!(
        name,
        "GLOBALS" | "_SERVER" | "_GET" | "_POST" | "_FILES" | "_COOKIE" | "_SESSION" | "_REQUEST" | "_ENV"
    )
}

/// Analyze whether a single PHP expression element can be safely moved into a pure helper function
/// `function __sp_chunk_part_<id>(mixed $v1, ...): array`.
/// Returns `Some(free_vars)` (sorted, deduplicated subset of `known_locals`) if safe, or `None`.
fn analyze_outlineable_expr(expr: &str, known_locals: &HashSet<String>, allow_key_value: bool) -> Option<Vec<String>> {
    let trimmed = expr.trim();
    if trimmed.is_empty() || trimmed.starts_with("...") {
        return None;
    }
    let bytes = trimmed.as_bytes();
    let n = bytes.len();

    // Reject PHP 8 named arguments (`foo: expr`) when outlining call arguments.
    if !allow_key_value && is_ident_start(bytes[0]) {
        let mut k = 0;
        while k < n && is_ident_byte(bytes[k]) {
            k += 1;
        }
        while k < n && bytes[k].is_ascii_whitespace() {
            k += 1;
        }
        if k < n && bytes[k] == b':' && bytes.get(k + 1) != Some(&b':') {
            return None;
        }
    }

    let mut free_vars: BTreeSet<String> = BTreeSet::new();
    let mut local_bound: HashSet<String> = HashSet::new();
    let mut paren = 0i32;
    let mut bracket = 0i32;
    let mut brace = 0i32;
    let mut i = 0;

    while i < n {
        if let Some(next_i) = skip_comment(bytes, i) {
            i = next_i;
            continue;
        }
        let b = bytes[i];
        if b == b'\'' {
            i = skip_single_quoted(bytes, i);
            continue;
        }
        if b == b'"' {
            // Double-quoted strings can interpolate `$var` or `{$var}` — scan inner for `$`.
            let end = skip_double_quoted(bytes, i);
            let inner = &bytes[i + 1..end.saturating_sub(1)];
            if inner.contains(&b'$') {
                return None;
            }
            i = end;
            continue;
        }
        if b == b'<' && i + 2 < n && bytes[i + 1] == b'<' && bytes[i + 2] == b'<' {
            return None;
        }
        // Reject top-level `=>` (associative array key => value).
        if b == b'=' && i + 1 < n && bytes[i + 1] == b'>' && paren == 0 && bracket == 0 && brace == 0 {
            return None;
        }
        // Reject variable-variables (`$$x`, `${x}`) and by-ref variables (`&$x`).
        if b == b'$' && i + 1 < n && (bytes[i + 1] == b'$' || bytes[i + 1] == b'{') {
            return None;
        }
        if b == b'&' {
            let mut k = i + 1;
            while k < n && bytes[k].is_ascii_whitespace() {
                k += 1;
            }
            if k < n && bytes[k] == b'$' {
                return None;
            }
        }
        // Reject inline destructuring `[...] = ...` inside an expression.
        if b == b'['
            && let Some(close_b) = find_matching_delim(bytes, i, b'[', b']')
        {
            let mut k = close_b + 1;
            while k < n && bytes[k].is_ascii_whitespace() {
                k += 1;
            }
            if k < n && bytes[k] == b'=' && !matches!(bytes.get(k + 1), Some(b'=' | b'>')) {
                return None;
            }
        }
        match b {
            b'(' => {
                paren += 1;
                i += 1;
                continue;
            }
            b')' => {
                paren -= 1;
                i += 1;
                continue;
            }
            b'[' => {
                bracket += 1;
                i += 1;
                continue;
            }
            b']' => {
                bracket -= 1;
                i += 1;
                continue;
            }
            b'{' => {
                brace += 1;
                i += 1;
                continue;
            }
            b'}' => {
                brace -= 1;
                i += 1;
                continue;
            }
            _ => {}
        }

        // Handle arrow functions `fn ($p1, $p2) => ...` and closures `function ($p1) use ($u1) { ... }`.
        if is_ident_start(b) {
            let start = i;
            while i < n && is_ident_byte(bytes[i]) {
                i += 1;
            }
            let word = std::str::from_utf8(&bytes[start..i]).ok()?;
            let lower = word.to_ascii_lowercase();
            // Check previous token to avoid treating method/property names (`->return`, `::static`) as keywords.
            let prev = prev_non_ws_byte(bytes, start);
            let is_member = matches!(prev, Some(b'>' | b':'));
            if !is_member {
                match lower.as_str() {
                    // Reject control-flow, dynamic scope, magic constants, destructuring, and
                    // by-ref mutating PHP built-ins that would lose mutations on copy-on-write arrays.
                    "goto" | "yield" | "eval" | "include" | "require" | "include_once" | "require_once" | "unset"
                    | "compact" | "extract" | "get_defined_vars" | "func_get_arg" | "func_get_args"
                    | "func_num_args" | "global" | "parent" | "self" | "declare" | "list" | "__function__"
                    | "__file__" | "__line__" | "__method__" | "__class__" | "__trait__" | "__dir__"
                    | "__namespace__" | "array_push" | "array_pop" | "array_shift" | "array_unshift"
                    | "array_splice" | "sort" | "rsort" | "asort" | "arsort" | "ksort" | "krsort" | "usort"
                    | "uasort" | "uksort" | "shuffle" | "preg_match" | "preg_match_all" | "preg_replace"
                    | "parse_str" | "next" | "prev" | "reset" | "end" => return None,
                    "return" | "break" | "continue" if brace == 0 => return None,
                    "static" => {
                        let mut k = i;
                        while k < n && bytes[k].is_ascii_whitespace() {
                            k += 1;
                        }
                        // Allow `static fn` and `static function`; reject `static::` and `static $x`.
                        if !(bytes[k..].starts_with(b"fn") && bytes.get(k + 2).is_some_and(|c| !is_ident_byte(*c))
                            || bytes[k..].starts_with(b"function")
                                && bytes.get(k + 8).is_some_and(|c| !is_ident_byte(*c)))
                        {
                            return None;
                        }
                    }
                    "fn" | "function" => {
                        let mut k = i;
                        while k < n && bytes[k].is_ascii_whitespace() {
                            k += 1;
                        }
                        if k < n && bytes[k] == b'&' {
                            k += 1;
                            while k < n && bytes[k].is_ascii_whitespace() {
                                k += 1;
                            }
                        }
                        if k < n && bytes[k] == b'(' {
                            let close_p = find_matching_delim(bytes, k, b'(', b')')?;
                            if lower == "fn" {
                                // Arrow functions inherit outer scope; record parameter names as
                                // locally bound so arrow-only params aren't mistaken for unknown
                                // outer vars. Outer vars in `known_locals` are STILL captured below.
                                let mut p = k + 1;
                                while p < close_p {
                                    if bytes[p] == b'$' {
                                        let mut q = p + 1;
                                        while q < close_p && is_ident_byte(bytes[q]) {
                                            q += 1;
                                        }
                                        if q > p + 1 {
                                            local_bound.insert(trimmed[p + 1..q].to_string());
                                        }
                                        p = q;
                                    } else {
                                        p += 1;
                                    }
                                }
                                i = close_p + 1;
                                continue;
                            }
                            // For `function (...) use ($a, $b) { ... }`, do NOT add params to
                            // `local_bound` (its body is skipped); only `use(...)` vars come from outer scope.
                            let mut u = close_p + 1;
                            while u < n && bytes[u].is_ascii_whitespace() {
                                u += 1;
                            }
                            if bytes[u..].starts_with(b"use") && bytes.get(u + 3).is_some_and(|c| !is_ident_byte(*c)) {
                                u += 3;
                                while u < n && bytes[u].is_ascii_whitespace() {
                                    u += 1;
                                }
                                if u < n && bytes[u] == b'(' {
                                    let close_u = find_matching_delim(bytes, u, b'(', b')')?;
                                    let use_slice = &trimmed[u + 1..close_u];
                                    if use_slice.contains('&') {
                                        return None;
                                    }
                                    let mut q = u + 1;
                                    while q < close_u {
                                        if bytes[q] == b'$' {
                                            let mut r = q + 1;
                                            while r < close_u && is_ident_byte(bytes[r]) {
                                                r += 1;
                                            }
                                            let var = &trimmed[q + 1..r];
                                            if var == "this" || !known_locals.contains(var) {
                                                return None;
                                            }
                                            free_vars.insert(var.to_string());
                                            q = r;
                                        } else {
                                            q += 1;
                                        }
                                    }
                                    u = close_u + 1;
                                }
                            }
                            // Skip ahead to body `{ ... }` and skip its interior (cannot reference outer vars).
                            while u < n && bytes[u] != b'{' {
                                u += 1;
                            }
                            if u >= n {
                                return None;
                            }
                            let close_b = find_matching_delim(bytes, u, b'{', b'}')?;
                            i = close_b + 1;
                            continue;
                        }
                    }
                    _ => {}
                }
            }
            continue;
        }

        // Variable reference `$name`.
        if b == b'$' {
            // Check for prefix `++`/`--` mutation before `$var`.
            if has_inc_dec_before(bytes, i) {
                return None;
            }
            let var_start = i + 1;
            let mut j = var_start;
            while j < n && is_ident_byte(bytes[j]) {
                j += 1;
            }
            if j == var_start {
                return None;
            }
            let var = std::str::from_utf8(&bytes[var_start..j]).ok()?;
            if var == "this" {
                return None;
            }
            // Reject any direct or indexed assignment or postfix `++`/`--` on `$var`.
            if is_mutated_after(bytes, j) {
                return None;
            }
            if !is_superglobal(var) {
                if known_locals.contains(var) {
                    // Always capture outer `known_locals` even if an earlier arrow function used
                    // the same param name; inner arrow params shadow safely in PHP while later
                    // outer references retain the real variable.
                    free_vars.insert(var.to_string());
                } else if !local_bound.contains(var) {
                    return None;
                }
            }
            i = j;
            continue;
        }

        i += 1;
    }

    Some(free_vars.into_iter().collect())
}

fn prev_non_ws_byte(bytes: &[u8], mut idx: usize) -> Option<u8> {
    while idx > 0 {
        idx -= 1;
        if !bytes[idx].is_ascii_whitespace() {
            return Some(bytes[idx]);
        }
    }
    None
}

fn has_inc_dec_before(bytes: &[u8], mut idx: usize) -> bool {
    while idx > 0 && bytes[idx - 1].is_ascii_whitespace() {
        idx -= 1;
    }
    idx >= 2
        && ((bytes[idx - 1] == b'+' && bytes[idx - 2] == b'+') || (bytes[idx - 1] == b'-' && bytes[idx - 2] == b'-'))
}

fn is_mutated_after(bytes: &[u8], mut idx: usize) -> bool {
    let n = bytes.len();
    loop {
        while idx < n && bytes[idx].is_ascii_whitespace() {
            idx += 1;
        }
        // Walk past chained array subscripts (`$arr[$k] = ...`, `$arr[] = ...`, `$arr[$k]++`).
        if idx < n
            && bytes[idx] == b'['
            && let Some(close) = find_matching_delim(bytes, idx, b'[', b']')
        {
            idx = close + 1;
            continue;
        }
        break;
    }
    if idx >= n {
        return false;
    }
    let b = bytes[idx];
    // Postfix ++ / --
    if (b == b'+' && idx + 1 < n && bytes[idx + 1] == b'+') || (b == b'-' && idx + 1 < n && bytes[idx + 1] == b'-') {
        return true;
    }
    // Plain `=` (not `==`, `===`, `=>`)
    if b == b'=' {
        let next = bytes.get(idx + 1).copied();
        return !matches!(next, Some(b'=' | b'>'));
    }
    // Compound assignments: `+=`, `-=`, `*=`, `/=`, `%=`, `.=`, `&=`, `|=`, `^=`
    if matches!(b, b'+' | b'-' | b'*' | b'/' | b'%' | b'.' | b'&' | b'|' | b'^') && bytes.get(idx + 1) == Some(&b'=') {
        return true;
    }
    // `??=`, `**=`, `<<=`, `>>=`
    if idx + 2 < n
        && ((b == b'?' && bytes[idx + 1] == b'?' && bytes[idx + 2] == b'=')
            || (b == b'*' && bytes[idx + 1] == b'*' && bytes[idx + 2] == b'=')
            || (b == b'<' && bytes[idx + 1] == b'<' && bytes[idx + 2] == b'=')
            || (b == b'>' && bytes[idx + 1] == b'>' && bytes[idx + 2] == b'='))
    {
        return true;
    }
    false
}

fn is_named_call_arg(slice: &str) -> bool {
    let bytes = slice.as_bytes();
    let n = bytes.len();
    if n == 0 || !is_ident_start(bytes[0]) {
        return false;
    }
    let mut k = 0;
    while k < n && is_ident_byte(bytes[k]) {
        k += 1;
    }
    while k < n && bytes[k].is_ascii_whitespace() {
        k += 1;
    }
    k < n && bytes[k] == b':' && bytes.get(k + 1) != Some(&b':')
}

/// Group contiguous outlineable elements in `items` into `<= MAX_BATCH_HELPER_BYTES` helper calls,
/// returning replacement PHP for the interior (keeping non-outlineable items inline).
///
/// When `!allow_key_value` (PHP 8 function call argument list), no bare positional argument may
/// follow an unpacked `...helper(...)` call (`Cannot use positional argument after argument
/// unpacking`): any trailing small batch after an unpack is outlined too, and any bare positional
/// non-outlineable argument after an unpack is wrapped as `...[expr]`.
fn outline_contiguous_items(
    src: &str,
    items: &[(usize, usize)],
    known_locals: &HashSet<String>,
    allow_key_value: bool,
    next_helper_id: &mut usize,
    helpers: &mut Vec<String>,
) -> Option<String> {
    let mut out_parts: Vec<String> = Vec::new();
    let mut batch_exprs: Vec<&str> = Vec::new();
    let mut batch_vars: BTreeSet<String> = BTreeSet::new();
    let mut batch_bytes: usize = 0;
    let mut outlined_any = false;

    let flush_batch = |exprs: &mut Vec<&str>,
                       vars: &mut BTreeSet<String>,
                       bytes: &mut usize,
                       out_parts: &mut Vec<String>,
                       next_helper_id: &mut usize,
                       helpers: &mut Vec<String>,
                       outlined_any: &mut bool| {
        if exprs.is_empty() {
            return;
        }
        // Only emit a helper if the batch is large enough to meaningfully shrink the parent
        // function, OR if we are in a call argument list where a prior unpack forces all
        // subsequent positional arguments to be unpacked as well (PHP 8 grammar rule).
        let must_unpack = !allow_key_value && *outlined_any;
        if !must_unpack && *bytes < 4_096 && exprs.len() < 8 {
            for e in exprs.iter() {
                out_parts.push((*e).to_string());
            }
        } else {
            let id = *next_helper_id;
            *next_helper_id += 1;
            let param_decl: Vec<String> = vars.iter().map(|v| format!("mixed ${v}")).collect();
            let call_args: Vec<String> = vars.iter().map(|v| format!("${v}")).collect();
            let body = exprs.join(",\n\t\t");
            helpers.push(format!(
                "function __sp_chunk_part_{id}({}): array {{\n\treturn [\n\t\t{body}\n\t];\n}}",
                param_decl.join(", ")
            ));
            out_parts.push(format!(
                "...\\SpacePressApp\\__sp_chunk_part_{id}({})",
                call_args.join(", ")
            ));
            *outlined_any = true;
        }
        exprs.clear();
        vars.clear();
        *bytes = 0;
    };

    for &(s, e) in items {
        let slice = src[s..e].trim();
        if slice.is_empty() {
            continue;
        }
        if let Some(vars) = analyze_outlineable_expr(slice, known_locals, allow_key_value) {
            let add_len = slice.len() + 4;
            if !batch_exprs.is_empty() && batch_bytes + add_len > MAX_BATCH_HELPER_BYTES {
                flush_batch(
                    &mut batch_exprs,
                    &mut batch_vars,
                    &mut batch_bytes,
                    &mut out_parts,
                    next_helper_id,
                    helpers,
                    &mut outlined_any,
                );
            }
            batch_bytes += add_len;
            batch_exprs.push(slice);
            batch_vars.extend(vars);
        } else {
            flush_batch(
                &mut batch_exprs,
                &mut batch_vars,
                &mut batch_bytes,
                &mut out_parts,
                next_helper_id,
                helpers,
                &mut outlined_any,
            );
            if !allow_key_value && outlined_any && !slice.starts_with("...") && !is_named_call_arg(slice) {
                out_parts.push(format!("...[{slice}]"));
            } else {
                out_parts.push(slice.to_string());
            }
        }
    }
    flush_batch(
        &mut batch_exprs,
        &mut batch_vars,
        &mut batch_bytes,
        &mut out_parts,
        next_helper_id,
        helpers,
        &mut outlined_any,
    );

    outlined_any.then(|| out_parts.join(", "))
}

/// Detect an unconditional statement-start assignment `$x = ...` at `brace == 1`.
/// Returns `Some(var_name)` to be committed to `known_locals` ONLY after the statement's `;`
/// completes, so `$x = [...]` never captures `$x` inside its own RHS and braceless `if ($c) $x = 1;`
/// is never mistaken for an unconditional local.
fn detect_stmt_start_assignment(bytes: &[u8], i: usize) -> Option<String> {
    let n = bytes.len();
    if i >= n || bytes[i] != b'$' {
        return None;
    }
    let start = i + 1;
    let mut j = start;
    while j < n && is_ident_byte(bytes[j]) {
        j += 1;
    }
    if j == start {
        return None;
    }
    let mut k = j;
    while k < n && bytes[k].is_ascii_whitespace() {
        k += 1;
    }
    if k < n
        && bytes[k] == b'='
        && !matches!(bytes.get(k + 1), Some(b'=' | b'>'))
        && let Ok(name) = std::str::from_utf8(&bytes[start..j])
        && !is_superglobal(name)
        && name != "this"
    {
        return Some(name.to_string());
    }
    None
}

/// Check if the identifier immediately preceding byte `pos` (ignoring whitespace) is a keyword
/// after which `[` begins an array literal rather than array subscripting (`return [...]`, etc.).
fn prev_ident_is_array_prefix_keyword(bytes: &[u8], mut pos: usize) -> bool {
    while pos > 0 && bytes[pos - 1].is_ascii_whitespace() {
        pos -= 1;
    }
    let end = pos;
    while pos > 0 && is_ident_byte(bytes[pos - 1]) {
        pos -= 1;
    }
    if pos == end {
        return false;
    }
    let word = &bytes[pos..end];
    word.eq_ignore_ascii_case(b"return")
        || word.eq_ignore_ascii_case(b"yield")
        || word.eq_ignore_ascii_case(b"echo")
        || word.eq_ignore_ascii_case(b"print")
        || word.eq_ignore_ascii_case(b"throw")
        || word.eq_ignore_ascii_case(b"match")
        || word.eq_ignore_ascii_case(b"case")
        || word.eq_ignore_ascii_case(b"and")
        || word.eq_ignore_ascii_case(b"or")
        || word.eq_ignore_ascii_case(b"xor")
}

fn next_is_single_equals(bytes: &[u8], mut idx: usize) -> bool {
    let n = bytes.len();
    while idx < n && bytes[idx].is_ascii_whitespace() {
        idx += 1;
    }
    idx < n && bytes[idx] == b'=' && !matches!(bytes.get(idx + 1), Some(b'=' | b'>'))
}

fn double_quoted_has_complex_interp(bytes: &[u8], start: usize, end: usize) -> bool {
    let inner = &bytes[start + 1..end.saturating_sub(1)];
    inner.windows(2).any(|w| w == b"{$" || w == b"${")
}

/// Pass 2: Outline large list array literals (`>= MIN_OUTLINE_COLLECTION_BYTES`, no top-level `=>`)
/// at the function's own top-level body (`brace == 1`, outside constant expressions and closures).
fn outline_large_list_arrays(code: &mut String, next_helper_id: &mut usize, helpers: &mut Vec<String>) {
    let Some((mut known_locals, body_open)) = parse_function_header(code) else {
        return;
    };
    let bytes = code.as_bytes();
    let n = bytes.len();
    let mut brace = 1i32;
    let mut paren = 0i32;
    let mut bracket = 0i32;
    let mut attr_depth = 0i32;
    let mut at_stmt_start = true;
    let mut in_const_or_static_decl = false;
    let mut pending_local: Option<String> = None;
    let mut i = body_open + 1;
    let mut edits: Vec<(usize, usize, String)> = Vec::new();

    while i < n {
        if let Some(next_i) = skip_comment(bytes, i) {
            i = next_i;
            continue;
        }
        let b = bytes[i];
        if b.is_ascii_whitespace() {
            i += 1;
            continue;
        }
        if b == b'#' && i + 1 < n && bytes[i + 1] == b'[' {
            attr_depth += 1;
            at_stmt_start = false;
            i += 2;
            continue;
        }
        if b == b'\'' {
            at_stmt_start = false;
            i = skip_single_quoted(bytes, i);
            continue;
        }
        if b == b'"' {
            let end = skip_double_quoted(bytes, i);
            if double_quoted_has_complex_interp(bytes, i, end) {
                return;
            }
            at_stmt_start = false;
            i = end;
            continue;
        }
        if b == b'<' && i + 2 < n && bytes[i + 1] == b'<' && bytes[i + 2] == b'<' {
            return;
        }
        if attr_depth > 0 {
            if b == b'[' {
                attr_depth += 1;
            } else if b == b']' {
                attr_depth -= 1;
            }
            i += 1;
            continue;
        }
        if brace == 1 && paren == 0 && bracket == 0 && at_stmt_start && b == b'$' {
            pending_local = detect_stmt_start_assignment(bytes, i);
        }
        if brace == 1 && is_ident_start(b) {
            let start = i;
            while i < n && is_ident_byte(bytes[i]) {
                i += 1;
            }
            let word = &bytes[start..i];
            let prev = prev_non_ws_byte(bytes, start);
            let is_member = matches!(prev, Some(b'>' | b':'));
            if !is_member {
                if word.eq_ignore_ascii_case(b"const") {
                    in_const_or_static_decl = true;
                } else if word.eq_ignore_ascii_case(b"static") {
                    let mut k = i;
                    while k < n && bytes[k].is_ascii_whitespace() {
                        k += 1;
                    }
                    if k < n && bytes[k] == b'$' {
                        in_const_or_static_decl = true;
                    }
                } else if word.eq_ignore_ascii_case(b"function") || word.eq_ignore_ascii_case(b"fn") {
                    // Skip parameter list defaults (`function ($a = [...])`).
                    let mut k = i;
                    while k < n && bytes[k].is_ascii_whitespace() {
                        k += 1;
                    }
                    if k < n && bytes[k] == b'&' {
                        k += 1;
                        while k < n && bytes[k].is_ascii_whitespace() {
                            k += 1;
                        }
                    }
                    if k < n
                        && bytes[k] == b'('
                        && let Some(close_p) = find_matching_delim(bytes, k, b'(', b')')
                    {
                        at_stmt_start = false;
                        i = close_p + 1;
                        continue;
                    }
                }
            }
            at_stmt_start = false;
            continue;
        }
        if b == b'[' && brace == 1 && !in_const_or_static_decl {
            let prev = prev_non_ws_byte(bytes, i);
            let is_indexing_or_attr = matches!(prev, Some(b')' | b']' | b'}' | b'#' | b'\'' | b'"'))
                || (prev.is_some_and(is_ident_byte) && !prev_ident_is_array_prefix_keyword(bytes, i));
            if !is_indexing_or_attr && let Some(close) = find_matching_delim(bytes, i, b'[', b']') {
                let is_destructuring_lhs = next_is_single_equals(bytes, close + 1);
                let span_len = close + 1 - i;
                if !is_destructuring_lhs
                    && span_len >= MIN_OUTLINE_COLLECTION_BYTES
                    && let Some(items) = split_top_level_items(code, i + 1, close)
                    && items.len() >= 2
                    && !items.iter().any(|&(s, e)| has_top_level_fat_arrow(&code[s..e]))
                    && let Some(replaced_inner) =
                        outline_contiguous_items(code, &items, &known_locals, true, next_helper_id, helpers)
                {
                    edits.push((i + 1, close, replaced_inner));
                    at_stmt_start = false;
                    i = close + 1;
                    continue;
                }
            }
            bracket += 1;
            at_stmt_start = false;
            i += 1;
            continue;
        }
        match b {
            b';' if brace == 1 && paren == 0 && bracket == 0 => {
                if let Some(name) = pending_local.take() {
                    known_locals.insert(name);
                }
                in_const_or_static_decl = false;
                at_stmt_start = true;
            }
            b'(' => {
                paren += 1;
                at_stmt_start = false;
            }
            b')' => {
                paren -= 1;
                at_stmt_start = false;
            }
            b'[' => {
                bracket += 1;
                at_stmt_start = false;
            }
            b']' => {
                bracket -= 1;
                at_stmt_start = false;
            }
            b'{' => {
                brace += 1;
                pending_local = None;
                at_stmt_start = false;
            }
            b'}' => {
                brace -= 1;
                if brace == 1 && paren == 0 && bracket == 0 {
                    at_stmt_start = true;
                    in_const_or_static_decl = false;
                } else {
                    at_stmt_start = false;
                }
            }
            _ => {
                at_stmt_start = false;
            }
        }
        i += 1;
    }

    apply_edits(code, edits);
}

fn has_top_level_fat_arrow(slice: &str) -> bool {
    let bytes = slice.as_bytes();
    let n = bytes.len();
    let mut paren = 0i32;
    let mut bracket = 0i32;
    let mut brace = 0i32;
    let mut i = 0;
    while i < n {
        if let Some(next_i) = skip_comment(bytes, i) {
            i = next_i;
            continue;
        }
        let b = bytes[i];
        if b == b'\'' {
            i = skip_single_quoted(bytes, i);
            continue;
        }
        if b == b'"' {
            i = skip_double_quoted(bytes, i);
            continue;
        }
        match b {
            b'(' => paren += 1,
            b')' => paren -= 1,
            b'[' => bracket += 1,
            b']' => bracket -= 1,
            b'{' => brace += 1,
            b'}' => brace -= 1,
            b'=' if i + 1 < n && bytes[i + 1] == b'>' && paren == 0 && bracket == 0 && brace == 0 => return true,
            _ => {}
        }
        i += 1;
    }
    false
}

/// Pass 3: Outline large variadic argument lists in `\SpacePress\Html::template(...)`,
/// `\SpacePress\Html::children(...)`, and `\SpacePress\Html::element(...)` at `brace == 1`.
fn outline_large_variadic_html_calls(code: &mut String, next_helper_id: &mut usize, helpers: &mut Vec<String>) {
    let Some((mut known_locals, body_open)) = parse_function_header(code) else {
        return;
    };
    let bytes = code.as_bytes();
    let n = bytes.len();
    let mut brace = 1i32;
    let mut paren = 0i32;
    let mut bracket = 0i32;
    let mut at_stmt_start = true;
    let mut pending_local: Option<String> = None;
    let mut i = body_open + 1;
    let mut edits: Vec<(usize, usize, String)> = Vec::new();

    const TARGETS: &[(&[u8], usize)] = &[
        (b"\\SpacePress\\Html::template(", 1),
        (b"\\SpacePress\\Html::tpl(", 0),
        (b"\\SpacePress\\Html::children(", 0),
        (b"\\SpacePress\\Html::element(", 2),
    ];

    while i < n {
        if let Some(next_i) = skip_comment(bytes, i) {
            i = next_i;
            continue;
        }
        let b = bytes[i];
        if b.is_ascii_whitespace() {
            i += 1;
            continue;
        }
        if b == b'\'' {
            at_stmt_start = false;
            i = skip_single_quoted(bytes, i);
            continue;
        }
        if b == b'"' {
            let end = skip_double_quoted(bytes, i);
            if double_quoted_has_complex_interp(bytes, i, end) {
                return;
            }
            at_stmt_start = false;
            i = end;
            continue;
        }
        if b == b'<' && i + 2 < n && bytes[i + 1] == b'<' && bytes[i + 2] == b'<' {
            return;
        }
        if brace == 1 && paren == 0 && bracket == 0 && at_stmt_start && b == b'$' {
            pending_local = detect_stmt_start_assignment(bytes, i);
        }
        if b == b'\\' && brace == 1 {
            let matched = TARGETS.iter().find(|(pat, _)| bytes[i..].starts_with(pat));
            if let Some(&(pat, variadic_start)) = matched {
                let open_paren = i + pat.len() - 1;
                if let Some(close_paren) = find_matching_delim(bytes, open_paren, b'(', b')') {
                    let span_len = close_paren + 1 - open_paren;
                    if span_len >= MIN_OUTLINE_COLLECTION_BYTES
                        && let Some(args) = split_top_level_items(code, open_paren + 1, close_paren)
                        && args.len() > variadic_start + 1
                    {
                        let fixed = &args[..variadic_start];
                        let variadic = &args[variadic_start..];
                        if let Some(replaced_var) =
                            outline_contiguous_items(code, variadic, &known_locals, false, next_helper_id, helpers)
                        {
                            let mut combined = Vec::with_capacity(fixed.len() + 1);
                            for &(s, e) in fixed {
                                combined.push(code[s..e].trim().to_string());
                            }
                            combined.push(replaced_var);
                            edits.push((open_paren + 1, close_paren, combined.join(", ")));
                            at_stmt_start = false;
                            i = close_paren + 1;
                            continue;
                        }
                    }
                }
            }
        }
        match b {
            b';' if brace == 1 && paren == 0 && bracket == 0 => {
                if let Some(name) = pending_local.take() {
                    known_locals.insert(name);
                }
                at_stmt_start = true;
            }
            b'(' => {
                paren += 1;
                at_stmt_start = false;
            }
            b')' => {
                paren -= 1;
                at_stmt_start = false;
            }
            b'[' => {
                bracket += 1;
                at_stmt_start = false;
            }
            b']' => {
                bracket -= 1;
                at_stmt_start = false;
            }
            b'{' => {
                brace += 1;
                pending_local = None;
                at_stmt_start = false;
            }
            b'}' => {
                brace -= 1;
                at_stmt_start = brace == 1 && paren == 0 && bracket == 0;
            }
            _ => {
                at_stmt_start = false;
            }
        }
        i += 1;
    }

    apply_edits(code, edits);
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
                i = skip_single_quoted(bytes, i);
                continue;
            }
            // Double-quoted string
            if b == b'"' {
                i = skip_double_quoted(bytes, i);
                continue;
            }
            // Line or block comment
            if let Some(next_i) = skip_comment(bytes, i) {
                i = next_i;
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
            part_requires: Vec::new(),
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
            editable_tsx: false,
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
            editable_tsx: false,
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

    #[test]
    fn splits_single_giant_static_string_function_below_opcache_limit() {
        let mut schema = Schema::default();
        let mut app = App::default();
        app.routes.push(AppRoute {
            id: "mega".into(),
            explicit_id: None,
            pattern: "/mega".into(),
            page: Some("mega/page.tsx".into()),
            handler: None,
            layouts: vec![],
            error: None,
            styles: vec![],
            preloads: vec![],
            prerender: false,
            plan: None,
            kind: None,
            editable_tsx: false,
        });
        app.files.insert(
            "mega/page.tsx".into(),
            AppFile {
                component: Some("page_mega".into()),
                ..Default::default()
            },
        );
        schema.app = Some(app);

        // Build a single 1.3 MiB function containing UTF-8, escaped quotes, and backslashes.
        let unit = "<p>SpacePress\\'s UTF-8 café \\\\ block</p>";
        let huge = unit.repeat(32_000);
        assert!(huge.len() > 1_200_000);
        let php = format!(
            "<?php\n\ndeclare(strict_types=1);\n\nnamespace SpacePressApp;\n\nfunction page_mega(): string {{\n\treturn '{huge}';\n}}\n"
        );

        let chunked = split(&schema, &php, false).expect("giant single fn splits");
        for (rel, content) in &chunked.files {
            assert!(
                content.len() < 250_000,
                "chunk {rel} is {} bytes, must stay well below 1 MiB OPcache limit",
                content.len()
            );
        }
        let index = chunked
            .files
            .iter()
            .find(|(p, _)| p == "chunks/index.php")
            .map(|(_, c)| c.as_str())
            .expect("index.php");
        // Route-exclusive giant page shrinks and stays lazy in chunks/route-0.php (NOT eager shared)!
        assert!(index.contains("'page_mega' => 'chunks/route-0.php'"), "{index}");
        assert!(!index.contains("'oversized'"), "{index}");

        // Verify with real PHP + OPcache max_file_size=1M when php CLI is available.
        if let Ok(ver) = std::process::Command::new("php").arg("-v").output()
            && ver.status.success()
        {
            let tmp = std::env::temp_dir().join(format!("sp_chunk_str_{}", std::process::id()));
            let _ = std::fs::remove_dir_all(&tmp);
            std::fs::create_dir_all(tmp.join("chunks")).unwrap();
            std::fs::write(tmp.join("functions.php"), &chunked.loader_php).unwrap();
            for (rel, content) in &chunked.files {
                std::fs::write(tmp.join(rel), content).unwrap();
            }
            let expected_hash_script = format!(
                "require '{}'; echo sha1(\\SpacePressApp\\page_mega());",
                tmp.join("functions.php").display()
            );
            let out = std::process::Command::new("php")
                .args([
                    "-d",
                    "opcache.enable_cli=1",
                    "-d",
                    "opcache.max_file_size=1048576",
                    "-r",
                    &expected_hash_script,
                ])
                .output()
                .expect("run php");
            assert!(
                out.status.success(),
                "php failed: {}",
                String::from_utf8_lossy(&out.stderr)
            );
            // Compare against unsplit PHP file output.
            let unsplit_path = tmp.join("unsplit.php");
            std::fs::write(&unsplit_path, &php).unwrap();
            let orig_out = std::process::Command::new("php")
                .args([
                    "-r",
                    &format!(
                        "require '{}'; echo sha1(\\SpacePressApp\\page_mega());",
                        unsplit_path.display()
                    ),
                ])
                .output()
                .expect("run unsplit php");
            assert!(orig_out.status.success());
            assert_eq!(
                out.stdout, orig_out.stdout,
                "chunked output must match unsplit output byte-for-byte"
            );
            let _ = std::fs::remove_dir_all(&tmp);
        }
    }

    #[test]
    fn splits_single_giant_dynamic_array_and_html_template_function() {
        let mut schema = Schema::default();
        let mut app = App::default();
        app.routes.push(AppRoute {
            id: "catalog".into(),
            explicit_id: None,
            pattern: "/catalog".into(),
            page: Some("catalog/page.tsx".into()),
            handler: None,
            layouts: vec![],
            error: None,
            styles: vec![],
            preloads: vec![],
            prerender: false,
            plan: None,
            kind: None,
            editable_tsx: false,
        });
        app.files.insert(
            "catalog/page.tsx".into(),
            AppFile {
                component: Some("page_catalog".into()),
                ..Default::default()
            },
        );
        schema.app = Some(app);

        // Build a single 1.2 MiB dynamic function using both a huge list array AND a huge
        // variadic `\SpacePress\Html::template([...], ...$slots)` referencing params + locals + closures.
        let mut lits = Vec::new();
        let mut slots = Vec::new();
        lits.push("'<div>'".to_string());
        for i in 0..3_500 {
            let pad = "x".repeat(120);
            lits.push(format!("'<span>{pad}-{i}</span>'"));
            slots.push(format!(
                "implode(',', array_map(static fn ($x) => $prefix . ':' . $x . ':{i}:{pad}', $items))"
            ));
        }
        let php = format!(
            "<?php\n\ndeclare(strict_types=1);\n\nnamespace SpacePressApp;\n\nfunction page_catalog(string $prefix, array $items): string {{\n\t$tag = strtoupper($prefix);\n\t$list = [{}];\n\treturn $tag . '|' . \\SpacePress\\Html::template($list, {});\n}}\n",
            lits.join(", "),
            slots.join(", ")
        );
        assert!(php.len() > 1_100_000, "test input must exceed 1 MiB, got {}", php.len());

        let chunked = split(&schema, &php, false).expect("giant dynamic fn splits");
        for (rel, content) in &chunked.files {
            assert!(
                content.len() < 250_000,
                "chunk {rel} is {} bytes, must stay well below 1 MiB OPcache limit",
                content.len()
            );
        }
        let index = chunked
            .files
            .iter()
            .find(|(p, _)| p == "chunks/index.php")
            .map(|(_, c)| c.as_str())
            .expect("index.php");
        assert!(index.contains("'page_catalog' => 'chunks/route-0.php'"), "{index}");
        assert!(!index.contains("'oversized'"), "{index}");

        // Verify byte-for-byte parity in real PHP with a minimal Html::template stub.
        if let Ok(ver) = std::process::Command::new("php").arg("-v").output()
            && ver.status.success()
        {
            let tmp = std::env::temp_dir().join(format!("sp_chunk_dyn_{}", std::process::id()));
            let _ = std::fs::remove_dir_all(&tmp);
            std::fs::create_dir_all(tmp.join("chunks")).unwrap();
            std::fs::write(tmp.join("functions.php"), &chunked.loader_php).unwrap();
            for (rel, content) in &chunked.files {
                std::fs::write(tmp.join(rel), content).unwrap();
            }
            let stub = r#"<?php
namespace SpacePress;
final class Html {
    public static function template(array $lits, mixed ...$slots): string {
        $out = '';
        foreach ($lits as $idx => $lit) {
            $out .= $lit;
            if (array_key_exists($idx, $slots)) {
                $out .= (string) $slots[$idx];
            }
        }
        return $out;
    }
}
"#;
            std::fs::write(tmp.join("stub.php"), stub).unwrap();
            let run_route_lazy = format!(
                "require '{}'; require '{}'; echo sha1(\\SpacePressApp\\page_catalog('ok', ['a', 'b']));",
                tmp.join("stub.php").display(),
                tmp.join("chunks/route-0.php").display()
            );
            let out_lazy = std::process::Command::new("php")
                .args([
                    "-d",
                    "opcache.enable_cli=1",
                    "-d",
                    "opcache.max_file_size=1048576",
                    "-r",
                    &run_route_lazy,
                ])
                .output()
                .expect("run lazy php");
            assert!(
                out_lazy.status.success(),
                "lazy php failed: {}",
                String::from_utf8_lossy(&out_lazy.stderr)
            );
            let unsplit_path = tmp.join("unsplit.php");
            std::fs::write(&unsplit_path, &php).unwrap();
            let out_orig = std::process::Command::new("php")
                .args([
                    "-r",
                    &format!(
                        "require '{}'; require '{}'; echo sha1(\\SpacePressApp\\page_catalog('ok', ['a', 'b']));",
                        tmp.join("stub.php").display(),
                        unsplit_path.display()
                    ),
                ])
                .output()
                .expect("run orig php");
            assert!(out_orig.status.success());
            assert_eq!(
                out_lazy.stdout, out_orig.stdout,
                "lazy-loaded route chunk + part files must match unsplit output byte-for-byte"
            );
            let _ = std::fs::remove_dir_all(&tmp);
        }
    }

    #[test]
    fn pass3_handles_non_outlineable_args_shadowing_and_trailing_small_batch_in_php8() {
        let mut schema = Schema::default();
        let mut app = App::default();
        app.routes.push(AppRoute {
            id: "edge".into(),
            explicit_id: None,
            pattern: "/edge".into(),
            page: Some("edge/page.tsx".into()),
            handler: None,
            layouts: vec![],
            error: None,
            styles: vec![],
            preloads: vec![],
            prerender: false,
            plan: None,
            kind: None,
            editable_tsx: false,
        });
        app.files.insert(
            "edge/page.tsx".into(),
            AppFile {
                component: Some("page_edge".into()),
                ..Default::default()
            },
        );
        schema.app = Some(app);

        // Large batch + non-outlineable mutation ($arr[0] = 'hit', $side++) + shadowed fn($prefix) +
        // 2-element trailing small batch: must compile and match unsplit PHP 8 byte-for-byte.
        let mut slots = Vec::new();
        let pad = "p".repeat(140);
        for i in 0..1_800 {
            slots.push(format!(
                "implode('', array_map(static fn ($prefix) => $prefix . ':{i}:{pad}', $items)) . ':' . $prefix"
            ));
        }
        slots.push("($arr[0] = 'hit')".to_string());
        slots.push("(string) (++$side)".to_string());
        slots.push("$prefix . ':tail1'".to_string());
        slots.push("$prefix . ':tail2'".to_string());
        let php = format!(
            "<?php\n\ndeclare(strict_types=1);\n\nnamespace SpacePressApp;\n\nfunction page_edge(string $prefix, array $items): string {{\n\t$side = 0;\n\t$arr = ['init'];\n\t$out = \\SpacePress\\Html::children({});\n\treturn $out . '|' . $arr[0] . '|' . $side;\n}}\n",
            slots.join(", ")
        );
        assert!(php.len() > 250_000);

        let chunked = split(&schema, &php, true).expect("edge case splits");
        if let Ok(ver) = std::process::Command::new("php").arg("-v").output()
            && ver.status.success()
        {
            let tmp = std::env::temp_dir().join(format!("sp_chunk_edge_{}", std::process::id()));
            let _ = std::fs::remove_dir_all(&tmp);
            std::fs::create_dir_all(tmp.join("chunks")).unwrap();
            std::fs::write(tmp.join("functions.php"), &chunked.loader_php).unwrap();
            for (rel, content) in &chunked.files {
                std::fs::write(tmp.join(rel), content).unwrap();
            }
            let stub = r#"<?php
namespace SpacePress;
final class Html {
    public static function children(mixed ...$vals): string {
        return implode('|', array_map('strval', $vals));
    }
}
"#;
            std::fs::write(tmp.join("stub.php"), stub).unwrap();
            let out_split = std::process::Command::new("php")
                .args([
                    "-r",
                    &format!(
                        "require '{}'; require '{}'; echo sha1(\\SpacePressApp\\page_edge('outer', ['a', 'b']));",
                        tmp.join("stub.php").display(),
                        tmp.join("chunks/route-0.php").display()
                    ),
                ])
                .output()
                .expect("run split php");
            assert!(
                out_split.status.success(),
                "split php failed: {}",
                String::from_utf8_lossy(&out_split.stderr)
            );
            let unsplit_path = tmp.join("unsplit.php");
            std::fs::write(&unsplit_path, &php).unwrap();
            let out_orig = std::process::Command::new("php")
                .args([
                    "-r",
                    &format!(
                        "require '{}'; require '{}'; echo sha1(\\SpacePressApp\\page_edge('outer', ['a', 'b']));",
                        tmp.join("stub.php").display(),
                        unsplit_path.display()
                    ),
                ])
                .output()
                .expect("run orig php");
            assert!(out_orig.status.success());
            assert_eq!(out_split.stdout, out_orig.stdout);
            let _ = std::fs::remove_dir_all(&tmp);
        }
    }
}
