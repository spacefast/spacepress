//! The generated app plugin, `spacepress-app-<name>`: every file in it, as (path below the plugins
//! directory, bytes). `spacepress build` (`emit::app_files`) and the browser compiler
//! (`wasm::compile`) both build the plugin through [`package`].
//!
//! User-authored compiled artifacts (`sp/app/schema.php`, `sp/app/functions.php`, migrations,
//! client modules, assets) are never stamped with a forced GPL-2.0-or-later header or `LICENSE`
//! file unless the user explicitly sets a GPL license via `defineConfig({ license })`.
//!
//! CLI vs. browser difference for explicit GPL-2.0 licenses: `emit::app_files` appends the full
//! GPL-2.0 `LICENSE` text from the separately distributed runtime assets when `defineConfig({
//! license })` selects a GPL-2.0 license, whereas `wasm::compile` returns [`package`] output
//! without a `LICENSE` file because the browser build cannot read external runtime assets and the
//! MIT compiler binary intentionally does not embed GNU GPL text.

use crate::{pipeline::Built, platform, schema};

/// The app plugin's seed files: one PHP file per shipped collection and the `seed-version.php`
/// manifest of their hashes. Shared by `spacepress build` and the browser compiler.
pub(crate) fn seed_files(
    fs: &dyn crate::loader::Fs,
    project: &std::path::Path,
    schema: &schema::Schema,
) -> Result<Vec<(String, Vec<u8>)>, crate::diag::Diag> {
    if !schema.ships_seed() {
        return Ok(Vec::new());
    }
    let slug = app_slug(&schema.name);
    let seeds = crate::bundle::shipped_seed_records(fs, project, schema, true)?;
    let mut hashes = serde_json::Map::new();
    let mut files = Vec::new();
    // Seed records may contain paid download URLs. Only ship them as PHP.
    for (name, records) in seeds {
        let php = format!("<?php\nreturn {};\n", crate::compile::php_json(&records));
        hashes.insert(format!("{name}.php"), crate::sha256_hex(&php).into());
        files.push((format!("{slug}/sp/app/seed/{name}.php"), php.into_bytes()));
    }
    let manifest = crate::compile::php_json(&serde_json::Value::Object(hashes));
    files.push((
        format!("{slug}/sp/app/seed-version.php"),
        format!("<?php return {manifest};\n").into_bytes(),
    ));
    Ok(files)
}

/// Minimal WordPress plugin bootstrap shim delegating to `SpacePress\Wp\Runtime::app`.
/// Emits a `License:` header only when `schema.license` is explicitly configured.
fn render_bootstrap(vars: &[(&'static str, String)], license: Option<&str>) -> String {
    let license_line = license.map(|lic| format!(" * License: {lic}\n")).unwrap_or_default();
    let template = format!(
        r#"<?php
/**
 * Plugin Name: {{{{label}}}} (SpacePress app)
 * Version: {{{{spVersion}}}}+{{{{schemaHash}}}}
 * Requires at least: {{{{wpVersion}}}}
 * Requires PHP: {{{{phpVersion}}}}
 * Requires Plugins: {{{{requires}}}}
{license_line} */
declare(strict_types=1);
defined( 'ABSPATH' ) || exit;
register_activation_hook(
	__FILE__,
	static function (): void {{
		$plugin = class_exists( \SpacePress\Wp\Runtime::class ) ? \SpacePress\Wp\Runtime::app( __DIR__, __FILE__ ) : null;
		if ( null === $plugin ) {{
			wp_die( esc_html( 'SpacePress: activate a compatible SpacePress Runtime and the required plugins first.' ), 'SpacePress', array( 'back_link' => true ) );
		}}
		$plugin->activate();
	}}
);
register_deactivation_hook(
	__FILE__,
	static function (): void {{
		class_exists( \SpacePress\Wp\Hardening::class ) && \SpacePress\Wp\Hardening::deactivate();
		class_exists( \SpacePress\Wp\InstallMarker::class ) && \SpacePress\Wp\InstallMarker::forget();
		class_exists( \SpacePress\Wp\PublicFiles::class ) && \SpacePress\Wp\PublicFiles::removeSymlinks();
		class_exists( \SpacePress\Wp\NginxStatic::class ) && \SpacePress\Wp\NginxStatic::revoke();
	}}
);
add_action(
	'plugins_loaded',
	static function (): void {{
		if ( ! class_exists( \SpacePress\Wp\Runtime::class ) ) {{
			add_action( 'admin_notices', static fn () => printf( '<div class="notice notice-error"><p>%s</p></div>', esc_html( 'SpacePress: the spacepress-runtime plugin is not active; {{{{name}}}} is not running.' ) ) );
			return;
		}}
		\SpacePress\Wp\Runtime::app( __DIR__, __FILE__ );
	}},
	1
);
"#
    );
    substitute(&template, vars)
}

const APP_UNINSTALL_PHP: &str = r#"<?php
/**
 * Deleting the app plugin in wp-admin (or `wp plugin uninstall`) runs this without loading the plugin.
 *
 * Removed: the app's installation options and every capability WordPress derives from its post types
 * on every role (whatever granted them).
 * Kept: content (posts and their fields, `editor: false` tables, globals, media, private files), the
 * app's migration ledger rows, the site's runtime schema versions and its active one (spec §2.10:
 * they are schema that exists nowhere else until `spacepress pull`), and its queued jobs with their Action Scheduler deliveries, so
 * installing the app again picks everything straight back up and runs the queued work. To drop queued
 * work for good, `wp spacepress jobs cancel <id>` before deleting the plugin; drop content with a database
 * tool. (The jobs tables are shared and record no owning app, so uninstall can't safely pick rows.)
 */
declare(strict_types=1);
defined( 'WP_UNINSTALL_PLUGIN' ) || exit;

$schema = require __DIR__ . '/sp/app/schema.php';
$app    = (string) ( $schema['name'] ?? '' );
if ( '' === $app ) {
	return;
}

delete_option( 'sp_' . $app . '_schema' );
delete_option( 'sp_' . $app . '_post_types' );
delete_option( 'sp_' . $app . '_refused' );
delete_option( 'sp_' . $app . '_seed_refused' );
delete_option( 'sp_' . $app . '_seed_collections' );
delete_option( 'sp_rewrite_rules' );

// Exactly the capability names WordPress derives from this app's `capability_type` ([<type>_item,
// <type>]): the meta caps on the singular and the primitive caps on the plural. Matched whole, so
// another plugin's `edit_acme_sp_posts` is never touched, whoever granted what.
$caps = array();
foreach ( (array) ( $schema['collections'] ?? array() ) as $collection ) {
	if ( ( $collection['editor'] ?? true ) && isset( $collection['wp']['postType'] ) ) {
		$type = (string) $collection['wp']['postType'];
		foreach ( array( 'edit_%s', 'read_%s', 'delete_%s' ) as $meta ) {
			$caps[] = sprintf( $meta, $type . '_item' );
		}
		foreach ( array(
			'edit_%s',
			'edit_others_%s',
			'edit_private_%s',
			'edit_published_%s',
			'publish_%s',
			'read_private_%s',
			'delete_%s',
			'delete_private_%s',
			'delete_published_%s',
			'delete_others_%s',
		) as $primitive ) {
			$caps[] = sprintf( $primitive, $type );
		}
	}
}
foreach ( wp_roles()->role_objects as $role ) {
	foreach ( $caps as $cap ) {
		if ( isset( $role->capabilities[ $cap ] ) ) {
			$role->remove_cap( $cap );
		}
	}
}
"#;

/// Whether a user-configured `license` string explicitly opts into GPL-2.0.
#[cfg(feature = "host")]
pub(crate) fn is_gpl2_license(license: &str) -> bool {
    matches!(
        license.trim().to_ascii_lowercase().as_str(),
        "gpl-2.0" | "gpl-2.0-only" | "gpl-2.0-or-later" | "gpl-2.0+" | "gplv2" | "gplv2 or later"
    )
}

/// Packages the app plugin's files and renders `schema.php`: writes `sp/app/public-files.json`
/// (manifest of safe root-symlinkable `public/` files and their 12-hex content digests) and copies
/// only safe `public/` files (never PHP or dotfiles outside `.well-known/`), plus `public/.htaccess`.
///
/// When the app's rules can keep a visitor from an address, only what pages load stays in `public/`. The other
/// files go to `sp/app/files/` as PHP that prints nothing, which `SpacePress\Wp\PublicFiles` sends at their own
/// address once the rules let a request through. A file that has only an asset's address is refused.
///
/// Note: for explicit GPL-2.0 `defineConfig({ license })` configs, CLI packaging (`emit::app_files`)
/// additionally appends `spacepress-app-<name>/LICENSE` from external runtime assets; `wasm::compile`
/// returns this output directly without embedding GPL text in the browser binary.
pub(crate) fn package(
    built: &Built,
    migrations: impl IntoIterator<Item = (String, Vec<u8>)>,
    public: Files,
) -> Result<(String, Files), String> {
    let (private, public) = if guarded(&built.schema) {
        split_public(public)?
    } else {
        (Vec::new(), public)
    };
    // Literal `sp/app/` page paths win over a `public/` file of the same path.
    let literal_pages: std::collections::HashSet<String> = built
        .schema
        .app
        .as_ref()
        .map(|app| {
            app.routes
                .iter()
                .filter(|r| r.page.is_some() && !r.pattern.contains(':') && !r.pattern.contains('*'))
                .map(|r| r.pattern.trim_matches('/').to_string())
                .collect()
        })
        .unwrap_or_default();

    let mut manifest: std::collections::BTreeMap<String, String> = std::collections::BTreeMap::new();
    for (path, bytes) in &public {
        if !crate::assets::root_public_path(path, built.schema.wordpress_urls) {
            continue;
        }
        let page_key = path.strip_suffix("/index.html").unwrap_or(path).trim_matches('/');
        if literal_pages.contains(page_key) {
            continue;
        }
        manifest.insert(path.clone(), crate::short_hash(bytes));
    }

    let images: Vec<(&str, &[u8], &crate::assets::ImageMeta)> = built
        .schema
        .assets_meta
        .iter()
        .filter_map(|(file, meta)| Some((file.as_str(), built.schema.assets.get(file)?.as_slice(), meta)))
        .collect();
    let variants: crate::assets::responsive::Variants = images
        .iter()
        .zip(crate::assets::responsive::generate_all(&images))
        .filter_map(|((file, _, _), generated)| Some((file.to_string(), generated?)))
        .collect();
    let schema_php = crate::schema_php::render_with_variants(&built.schema, &variants);
    let mut files = build_files(built, &schema_php, migrations, public, &private, &manifest);
    for image in variants.into_values().flatten() {
        files.push((
            format!("{}/{}/{}", app_slug(&built.schema.name), crate::assets::DIR, image.file),
            image.bytes,
        ));
    }
    Ok((schema_php, files))
}

type Files = Vec<(String, Vec<u8>)>;

/// Whether the app has rules that can keep a visitor from an address. Without pages or handlers nothing runs them.
pub(crate) fn guarded(schema: &schema::Schema) -> bool {
    schema.app.is_some() && schema.guarded
}

/// Why an app with such rules can't import `file` for its address.
pub(crate) fn outside_the_rules(file: &str) -> String {
    format!(
        "the build gives {file} an address of its own, where app/proxy.ts and the config's rules don't run. Put the file in public/ and write its address there instead of importing it"
    )
}

/// Whether a file below `public/` stays with the web server in a guarded app. A host's capture goes by it too.
pub(crate) fn stays_open(path: &str) -> bool {
    let made = path
        .split_once('/')
        .is_some_and(|(dir, _)| crate::assets::GENERATED_PUBLIC_DIRS.contains(&dir));
    crate::assets::for_pages(path, made) || (made && path.ends_with(crate::assets::IMMUTABLE_RECORD))
}

/// The files PHP sends and those the web server has, for an app with rules that guard addresses.
fn split_public(public: Files) -> Result<(Files, Files), String> {
    let (open, private): (Files, Files) = public.into_iter().partition(|(path, _)| stays_open(path));
    let shipped: Files = private
        .into_iter()
        .filter(|(path, _)| crate::assets::shippable_public_path(path))
        .collect();
    if let Some((path, _)) = shipped.iter().find(|(path, _)| {
        path.split_once('/')
            .is_some_and(|(dir, _)| crate::assets::GENERATED_PUBLIC_DIRS.contains(&dir))
    }) {
        return Err(outside_the_rules(&format!("public/{path}")));
    }
    Ok((shipped, open))
}

/// Where the app plugin keeps the files only PHP sends, and what each starts with
/// (`SpacePress\Wp\PublicFiles::PRIVATE_HEAD`): opened by its own address, it prints nothing.
pub(crate) const PRIVATE_DIR: &str = "sp/app/files";
/// Their paths below `public/`, which a page's rules can hide as well as the files.
pub(crate) const PRIVATE_MAP: &str = "sp/app/private-files.php";
const PRIVATE_HEAD: &[u8] = b"<?php __halt_compiler();";

/// The app plugin's files. `migrations` are the ledger's files by name (only `.sql` ones go in);
/// `public` holds the project's `public/` files by path below it.
fn build_files(
    built: &Built,
    schema_php: &str,
    migrations: impl IntoIterator<Item = (String, Vec<u8>)>,
    public: Vec<(String, Vec<u8>)>,
    private: &[(String, Vec<u8>)],
    manifest: &std::collections::BTreeMap<String, String>,
) -> Vec<(String, Vec<u8>)> {
    let schema = &built.schema;
    let slug = app_slug(&schema.name);
    let vars = plugin_vars(schema, schema_php);
    let at = |rel: &str| format!("{slug}/{rel}");
    let mut files = vec![
        (
            at(&format!("{slug}.php")),
            render_bootstrap(&vars, schema.license.as_deref()).into_bytes(),
        ),
        (at("uninstall.php"), APP_UNINSTALL_PHP.as_bytes().to_vec()),
        (
            at("readme.txt"),
            app_readme(&slug, schema.license.as_deref()).into_bytes(),
        ),
        (at("sp/app/schema.php"), schema_php.as_bytes().to_vec()),
    ];
    if let Some(wpml) = crate::wpml_config::render(schema) {
        files.push((at("wpml-config.xml"), wpml.into_bytes()));
    }
    let force_split = std::env::var_os("SP_FORCE_CHUNK_SPLIT").is_some();
    if let Some(chunked) = crate::chunks::split(schema, &built.functions_php, &built.functions_map, force_split) {
        files.push((at("sp/app/functions.php"), chunked.loader_php.into_bytes()));
        for (rel, content) in chunked.files {
            files.push((at(&format!("sp/app/{rel}")), content.into_bytes()));
        }
    } else {
        files.push((at("sp/app/functions.php"), built.functions_php.as_bytes().to_vec()));
        files.push((
            at("sp/app/functions.map.php"),
            built.functions_map.render(&built.functions_map.lines).into_bytes(),
        ));
    }
    // Public file manifest: always written (even `{}`) so removing the last `public/` file
    // overwrites any stale manifest on disk and triggers root-symlink cleanup. Also emit an
    // OPcache-resident PHP twin (`public-files.php`) with precomputed hash & well-known flag
    // so managed requests avoid file_get_contents + json_decode + sha256 + is_dir on every hit.
    let public_manifest_json = serde_json::to_vec(manifest).expect("public files manifest serializes");
    let public_manifest_hash = {
        use sha2::{Digest, Sha256};
        crate::hex(Sha256::digest(&public_manifest_json))
    };
    let has_well_known = public.iter().any(|(path, _)| path.starts_with(".well-known/"));
    let public_manifest_php = php_return(&serde_json::json!({
        "hash": public_manifest_hash,
        "hasWellKnown": has_well_known,
        "files": manifest,
    }));
    // Also when it names nothing: a copy of the plugin without this file came from its ZIP.
    if guarded(schema) {
        let mut map = serde_json::Map::new();
        for (path, bytes) in private {
            let hash = crate::sha256_hex(bytes);
            map.insert(path.clone(), serde_json::json!([hash, bytes.len()]));
            files.push((at(&format!("{PRIVATE_DIR}/{hash}.php")), [PRIVATE_HEAD, bytes].concat()));
        }
        files.push((at(PRIVATE_MAP), php_return(&map.into())));
    }
    files.push((at("sp/app/public-files.json"), public_manifest_json));
    files.push((at("sp/app/public-files.php"), public_manifest_php));
    if let Some(references) = &built.references {
        files.push((at("sp/app/references.php"), php_return(references)));
    }
    // The API's description, which the site serves at /wp-json/spacepress/v1/openapi.json with its own
    // address in `servers` (SpacePress\OpenApi). sp/_generated/openapi.json is the same document, indented.
    files.push((at("sp/app/openapi.json"), built.openapi.to_string().into_bytes()));
    // Native Atomic / WP Cloud edge rules and Nginx static-serving configuration.
    files.push((
        at("sp/app/edge-rules.json"),
        crate::edge_rules::render_edge_rules_json(schema, private).into_bytes(),
    ));
    files.push((
        at("sp/app/nginx.conf"),
        crate::edge_rules::render_nginx_conf(schema).into_bytes(),
    ));
    // `defineConfig({ style })`: semantic variables and dark overrides inlined on the site and
    // in the editor canvas, plus the build-time token sheet a host loads for its own UI.
    let mut theme_tokens_for_php: Option<String> = None;
    if let Some(style) = &schema.style {
        let light = built.light_palette();
        let runtime_css = crate::theme::runtime_css(style, &light);
        theme_tokens_for_php = Some(runtime_css.clone());
        files.push((at(crate::theme::RUNTIME_SHIPPED), runtime_css.into_bytes()));
        files.push((
            at(crate::theme::HOST_SHIPPED),
            crate::theme::host_css(style, &light).into_bytes(),
        ));
    }
    // OPcache-resident styles bundle: avoids filesystem reads per request.
    let bundled_fonts: Vec<_> = schema
        .bundled_fonts
        .iter()
        .map(|f| {
            let mut face = serde_json::json!({
                "family": f.family,
                "file": f.file,
                "weight": f.weight,
                "style": f.style,
                "unicodeRange": f.unicode_range,
            });
            if f.preload {
                face["preload"] = true.into();
            }
            face
        })
        .collect();
    let mut theme_styles = serde_json::json!({
        "tokens": theme_tokens_for_php,
        "fonts": bundled_fonts,
    });
    // Each bundled family's metric-matched local fallback (`crate::fonts::metrics`), printed with
    // the faces; the style's stacks name it right after the family.
    let fallbacks: String = crate::fonts::fallback_faces(&schema.bundled_fonts, schema.style.as_ref())
        .into_iter()
        .map(|(_, rule)| rule)
        .collect();
    if !fallbacks.is_empty() {
        theme_styles["fallbacks"] = fallbacks.into();
    }
    files.push((at("sp/app/theme-styles.php"), php_return(&theme_styles)));
    // Each `page.md`'s Markdown, which the site stores as a WordPress Page on its first request.
    if let Some(bodies) = crate::content_page::bodies_php(schema) {
        files.push((at("sp/app/content.php"), bodies.into_bytes()));
    }
    // The typed client as a browser module (`@spacepress/client`): what keeps a page's data live, so it
    // polls and subscribes with the same code every other caller of the API runs.
    if let Some((_, js)) = built.client_files.iter().find(|(name, _)| name == "client.js") {
        // Minified for the browser; sp/_generated/client/client.js keeps the readable source.
        let js = crate::minify::module(&String::from_utf8_lossy(js)).into_bytes();
        // Its name is fixed, so the page loads it with this digest of its bytes as the version
        // (`SpacePress\Islands::registerClient`): a new build's client is never an old cached copy.
        let version = crate::short_hash(&js);
        files.push((at("sp/app/client/spacepress-client.js"), js));
        files.push((
            at("sp/app/client-version.php"),
            format!("<?php\n\n// Generated by `spacepress build`. Do not edit.\n\nreturn '{version}';\n").into_bytes(),
        ));
    }
    // The first HTML of each page's React islands, and long HTML once for all pages. PHP, so its address shows nothing
    // of a page behind a rule.
    let mut drawn = std::collections::BTreeMap::new();
    for (key, drawing) in &schema.drawings {
        let mut page = drawing.clone();
        for html in page.html.iter_mut().flatten() {
            let (text, name) = crate::schema::drawing(html);
            if let Some(name) = name {
                drawn.insert(name, serde_json::Value::String(std::mem::replace(html, text)));
            }
        }
        drawn.insert(
            format!("page-{key}"),
            serde_json::to_value(page).expect("a drawing is JSON"),
        );
    }
    for (name, value) in drawn {
        files.push((at(&format!("sp/app/drawn/{name}.php")), php_return(&value)));
    }
    // Compiled `"use client"` stores, which the page loads as script modules (generator B).
    for island in schema.islands.values() {
        if let Some((file, source)) = &island.entry {
            files.push((at(&format!("sp/app/client/{file}")), source.as_bytes().to_vec()));
        }
        files.push((
            at(&format!("sp/app/client/{}", island.file)),
            island.shipped.as_bytes().to_vec(),
        ));
    }
    // Those are named by their bytes (`stem.<12 hex>.js`): browsers may keep them for good.
    if !schema.islands.is_empty() {
        files.push((at("sp/app/client/.htaccess"), CLIENT_HTACCESS.as_bytes().to_vec()));
    }
    // Imported stylesheets and images, named by their bytes (`crate::assets`).
    if !schema.assets.is_empty() {
        files.push((
            at(&format!("{}/.htaccess", crate::assets::DIR)),
            crate::assets::HTACCESS.as_bytes().to_vec(),
        ));
        let mut inline_styles = serde_json::Map::new();
        for (name, bytes) in &schema.assets {
            files.push((at(&format!("{}/{name}", crate::assets::DIR)), bytes.clone()));
            // Pre-inline small CSS stylesheets (<= 4096 B without @import) into OPcache SHM.
            if name.ends_with(".css")
                && bytes.len() <= 4096
                && let Ok(css) = std::str::from_utf8(bytes)
                && !css.to_ascii_lowercase().contains("@import")
            {
                inline_styles.insert(name.clone(), serde_json::Value::String(css.to_string()));
            }
            // Pre-compress text assets >= 512 bytes for Nginx `gzip_static on`.
            if bytes.len() >= 512
                && (name.ends_with(".css") || name.ends_with(".js") || name.ends_with(".svg"))
                && let Some(gz) = gzip_bytes(bytes)
            {
                files.push((at(&format!("{}/{name}.gz", crate::assets::DIR)), gz));
            }
        }
        if !inline_styles.is_empty() {
            files.push((
                at("sp/app/inline-styles.php"),
                php_return(&serde_json::Value::Object(inline_styles)),
            ));
        }
    }
    for (rel, bytes) in migrations {
        if let Some((id, file)) = rel.split_once('/')
            && !id.is_empty()
            && !id.contains("..")
            && !file.contains('/')
            && matches!(file, "migration.sql" | "ops.json")
        {
            files.push((at(&format!("sp/app/migrations/{id}/{file}")), bytes));
        }
    }
    let mut shippable_public: std::collections::BTreeSet<String> = std::collections::BTreeSet::new();
    let mut raw_immutable_records: Vec<(&str, Vec<u8>)> = Vec::new();
    for (rel, bytes) in public {
        if crate::assets::shippable_public_path(&rel) {
            shippable_public.insert(rel.clone());
            files.push((at(&format!("public/{rel}")), bytes));
            continue;
        }
        for dir in crate::assets::GENERATED_PUBLIC_DIRS {
            if let Some(rest) = rel.strip_prefix(dir).and_then(|s| s.strip_prefix('/'))
                && rest == crate::assets::IMMUTABLE_RECORD
            {
                raw_immutable_records.push((dir, bytes));
                break;
            }
        }
    }

    let mut immutable_public: std::collections::BTreeSet<String> = std::collections::BTreeSet::new();
    // Cache hints are best effort. A malformed item must not discard other
    // valid hints. Publication separately requires a complete browser inventory.
    for (dir, bytes) in raw_immutable_records {
        let Ok(value) = serde_json::from_slice::<serde_json::Value>(&bytes) else {
            continue;
        };
        if value.get("version").and_then(serde_json::Value::as_u64) != Some(1) {
            continue;
        }
        let Some(entries) = value.get("files").and_then(serde_json::Value::as_array) else {
            continue;
        };
        for entry in entries {
            let Some(rel) = entry.as_str() else {
                continue;
            };
            let full = format!("{dir}/{rel}");
            if shippable_public.contains(&full) {
                immutable_public.insert(full);
            }
        }
    }

    // Build-recorded immutable public asset map (always written so stale entries are overwritten).
    let immutable_map: serde_json::Map<String, serde_json::Value> = immutable_public
        .iter()
        .map(|rel| (rel.clone(), serde_json::Value::Bool(true)))
        .collect();
    files.push((
        at("sp/app/public-immutable.php"),
        php_return(&serde_json::Value::Object(immutable_map)),
    ));

    if !shippable_public.is_empty() || guarded(schema) {
        let mut rules = crate::assets::PUBLIC_HTACCESS.to_string();
        if guarded(schema) {
            rules += &crate::assets::guarded_htaccess();
        }
        files.push((at("public/.htaccess"), rules.into_bytes()));
        let mut immutable_by_dir: std::collections::BTreeMap<String, std::collections::BTreeSet<String>> =
            std::collections::BTreeMap::new();
        for rel in &immutable_public {
            if let Some((parent, name)) = rel.rsplit_once('/')
                && !parent.is_empty()
                && !name.is_empty()
            {
                immutable_by_dir
                    .entry(parent.to_string())
                    .or_default()
                    .insert(name.to_string());
            }
        }
        for (dir, names) in immutable_by_dir {
            if let Some(htaccess) = crate::assets::immutable_htaccess(&dir, &names) {
                files.push((at(&format!("public/{dir}/.htaccess")), htaccess.into_bytes()));
            }
        }
    }
    files
}

/// The app plugin's slug (and folder) for the app `name`.
pub(crate) fn app_slug(name: &str) -> String {
    format!("spacepress-app-{name}")
}

/// A generated PHP file that returns `value`, which OPcache keeps resident.
fn php_return(value: &serde_json::Value) -> Vec<u8> {
    format!(
        "<?php\n\n// Generated by `spacepress build`. Do not edit.\n\ndeclare(strict_types=1);\n\nreturn {};\n",
        crate::compile::php_json(value)
    )
    .into_bytes()
}

/// The cache header for the content-hashed store modules in `sp/app/client/`, as
/// `crate::assets::HTACCESS` gives the hashed assets; `spacepress-client.js` has a fixed name and a
/// version instead, so it is left out.
const CLIENT_HTACCESS: &str = "# Generated by `spacepress build`. Each store module here is named by a hash of its bytes.\n<FilesMatch \"\\.[0-9a-f]{12}\\.js$\">\n  <IfModule mod_headers.c>\n    Header set Cache-Control \"public, max-age=31536000, immutable\"\n  </IfModule>\n  <IfModule !mod_headers.c>\n    <IfModule mod_expires.c>\n      ExpiresActive On\n      ExpiresDefault \"access plus 1 year\"\n    </IfModule>\n  </IfModule>\n</FilesMatch>\n";

/// SpacePress's plugins for this app, in the order WordPress must activate them: the runtime, then the
/// plugins that require it.
pub(crate) fn sp_plugins(schema: &schema::Schema) -> Vec<String> {
    let mut slugs = vec![
        "spacepress-runtime".to_string(),
        "spacepress-identity".to_string(),
        app_slug(&schema.name),
    ];
    if schema.admin {
        slugs.push("spacepress-admin".to_string());
    }
    slugs
}

/// `readme.txt` for SpacePress's own GPL-2.0-or-later runtime plugins.
#[cfg(feature = "host")]
pub(crate) fn runtime_readme(slug: &str) -> String {
    app_readme(slug, Some("GPL-2.0-or-later"))
}

/// `readme.txt` for a user-authored app plugin: omits `License:` unless the user configured one.
pub(crate) fn app_readme(slug: &str, license: Option<&str>) -> String {
    match license {
        Some(lic) => format!(
            "=== {slug} ===\nStable tag: {}\nLicense: {lic}\n",
            env!("CARGO_PKG_VERSION")
        ),
        None => format!("=== {slug} ===\nStable tag: {}\n", env!("CARGO_PKG_VERSION")),
    }
}

/// FNV-1a over the built schema's PHP: a stable fingerprint that changes when the plugin must migrate.
pub(crate) fn schema_hash(schema_php: &str) -> String {
    let mut h: u64 = 0xcbf2_9ce4_8422_2325;
    for b in schema_php.bytes() {
        h ^= u64::from(b);
        h = h.wrapping_mul(0x0100_0000_01b3);
    }
    format!("{h:016x}")
}

pub(crate) fn plugin_vars(schema: &schema::Schema, schema_php: &str) -> Vec<(&'static str, String)> {
    let hash = schema_hash(schema_php);
    let label = schema::title_case(&schema.name);
    vec![
        ("name", schema.name.clone()),
        ("slug", app_slug(&schema.name)),
        ("runtimeSeries", platform::SERIES.to_string()),
        ("wpVersion", platform::WORDPRESS.to_string()),
        ("phpVersion", platform::PHP.to_string()),
        (
            "requires",
            platform::app_plugins(schema.locales.is_some(), schema.store.is_some())
                .into_iter()
                .map(|p| p.slug)
                .chain(["spacepress-runtime".to_string()])
                .collect::<Vec<_>>()
                .join(", "),
        ),
        ("label", label.clone()),
        ("Name", label),
        ("version", env!("CARGO_PKG_VERSION").to_string()),
        ("schemaHash", hash),
        ("spVersion", env!("CARGO_PKG_VERSION").to_string()),
    ]
}

#[cfg(feature = "cli")]
fn gzip_bytes(raw: &[u8]) -> Option<Vec<u8>> {
    use flate2::{Compression, write::GzEncoder};
    use std::io::Write;
    let mut enc = GzEncoder::new(Vec::new(), Compression::default());
    enc.write_all(raw).ok()?;
    let out = enc.finish().ok()?;
    (out.len() < raw.len()).then_some(out)
}

#[cfg(not(feature = "cli"))]
fn gzip_bytes(_raw: &[u8]) -> Option<Vec<u8>> {
    None
}

/// `{{key}}` → value. Unknown placeholders are left as they are.
pub(crate) fn substitute(text: &str, vars: &[(&'static str, String)]) -> String {
    let mut out = text.to_string();
    for (k, v) in vars {
        out = out.replace(&format!("{{{{{k}}}}}"), v);
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::{loader, pipeline};
    use std::path::Path;
    use std::rc::Rc;

    fn memory_fs(config: &str) -> Rc<crate::wasm::Memory> {
        let mut map = std::collections::BTreeMap::new();
        map.insert(
            std::path::PathBuf::from("/app/spacepress.config.ts"),
            config.to_string(),
        );
        Rc::new(crate::wasm::Memory::new(map))
    }

    fn build_app(config: &str) -> (String, Vec<(String, Vec<u8>)>) {
        let program = loader::load_from(memory_fs(config), Path::new("/app/spacepress.config.ts")).expect("load");
        let built = pipeline::build(Path::new("/app"), &program, || Ok(pipeline::Previous::none())).expect("build");
        package(&built, Vec::new(), Vec::new()).unwrap()
    }

    #[test]
    fn default_app_plugin_omits_forced_gpl_license_and_headers() {
        let (_, files) =
            build_app(r#"import { defineConfig } from 'spacepress'; export default defineConfig({ name: 'demo' });"#);
        let find = |path: &str| {
            files
                .iter()
                .find(|(p, _)| p == path)
                .map(|(_, b)| String::from_utf8_lossy(b).into_owned())
        };
        assert!(find("spacepress-app-demo/LICENSE").is_none());
        let php = find("spacepress-app-demo/spacepress-app-demo.php").unwrap();
        assert!(
            !php.contains("License:"),
            "default app header must not stamp License: {php}"
        );
        assert!(!php.contains("GPL"), "{php}");
        let readme = find("spacepress-app-demo/readme.txt").unwrap();
        assert!(!readme.contains("License:"), "{readme}");
        let schema_php = find("spacepress-app-demo/sp/app/schema.php").unwrap();
        assert!(!schema_php.contains("GPL"), "{schema_php}");
        let functions_php = find("spacepress-app-demo/sp/app/functions.php").unwrap();
        assert!(!functions_php.contains("GPL"), "{functions_php}");
    }

    #[test]
    fn configured_license_is_stamped_without_forcing_gpl() {
        let (_, files) = build_app(
            r#"import { defineConfig } from 'spacepress'; export default defineConfig({ name: 'demo', license: 'Proprietary' });"#,
        );
        let find = |path: &str| {
            files
                .iter()
                .find(|(p, _)| p == path)
                .map(|(_, b)| String::from_utf8_lossy(b).into_owned())
        };
        assert!(find("spacepress-app-demo/LICENSE").is_none());
        let php = find("spacepress-app-demo/spacepress-app-demo.php").unwrap();
        assert!(php.contains(" * License: Proprietary\n"), "{php}");
        let readme = find("spacepress-app-demo/readme.txt").unwrap();
        assert!(readme.contains("License: Proprietary\n"), "{readme}");
    }

    #[test]
    fn invalid_license_is_rejected() {
        let fs = memory_fs(
            r#"import { defineConfig } from 'spacepress'; export default defineConfig({ name: 'demo', license: "MIT\n */ evil" });"#,
        );
        let program = loader::load_from(fs, Path::new("/app/spacepress.config.ts")).expect("load");
        let errs = pipeline::build(Path::new("/app"), &program, || Ok(pipeline::Previous::none()))
            .err()
            .expect("multiline license should fail");
        assert!(errs.iter().any(|d| d.message.contains("`license`")), "{errs:?}");
    }

    #[test]
    fn generated_public_htaccess_scopes_immutable_cache_to_build_recorded_files() {
        let fs =
            memory_fs(r#"import { defineConfig } from 'spacepress'; export default defineConfig({ name: 'demo' });"#);
        let program = loader::load_from(fs, Path::new("/app/spacepress.config.ts")).expect("load");
        let built = pipeline::build(Path::new("/app"), &program, || Ok(pipeline::Previous::none())).expect("build");
        let (_, files) = package(
            &built,
            Vec::new(),
            vec![
                (
                    "spacepress-styles/.spacepress-immutable.json".to_string(),
                    br#"{"version":1,"files":[7,"assets/app-a1b2c3d4.css","assets/missing.css","../escape.css"]}"#
                        .to_vec(),
                ),
                ("spacepress-styles/assets/app.css".to_string(), b"body{}".to_vec()),
                (
                    "spacepress-styles/assets/app-default2.css".to_string(),
                    b"body{color:blue}".to_vec(),
                ),
                (
                    "spacepress-styles/assets/app-a1b2c3d4.css".to_string(),
                    b"body{color:red}".to_vec(),
                ),
                (
                    "spacepress-styles/assets/child/app-a1b2c3d4.css".to_string(),
                    b"body{color:purple}".to_vec(),
                ),
                (
                    "spacepress-styles/custom/app-a1b2c3d4.css".to_string(),
                    b"body{color:green}".to_vec(),
                ),
                (
                    "spacepress-assets/assets/ui-mobilev2.js".to_string(),
                    b"export const mobile = true;".to_vec(),
                ),
                (
                    "spacepress-islands/.spacepress-immutable.json".to_string(),
                    br#"{"version":1,"files":["assets/counter-Bx7kP9_2.js"]}"#.to_vec(),
                ),
                (
                    "spacepress-islands/assets/counter-Bx7kP9_2.js".to_string(),
                    b"export const count = 1;".to_vec(),
                ),
            ],
        )
        .unwrap();
        let find = |path: &str| {
            files
                .iter()
                .find(|(p, _)| p == path)
                .map(|(_, b)| String::from_utf8_lossy(b).into_owned())
        };
        assert!(
            find("spacepress-app-demo/public/spacepress-styles/.spacepress-immutable.json").is_none(),
            "build-time immutable record dotfile must never be shipped as a public file"
        );
        assert!(
            find("spacepress-app-demo/public/spacepress-styles/.htaccess").is_none(),
            "parent dir without direct immutable files must not emit .htaccess"
        );
        assert!(
            find("spacepress-app-demo/public/spacepress-styles/custom/.htaccess").is_none(),
            "sibling dir with unrecorded same-named file must not emit .htaccess"
        );
        assert!(
            find("spacepress-app-demo/public/spacepress-assets/assets/.htaccess").is_none(),
            "dir without build-recorded immutable files must not emit .htaccess"
        );

        let styles_htaccess =
            find("spacepress-app-demo/public/spacepress-styles/assets/.htaccess").expect("styles assets .htaccess");
        assert!(
            styles_htaccess.contains(
                "<If \"%{REQUEST_FILENAME} =~ m#/public/spacepress-styles/assets/(?:app-a1b2c3d4\\.css)$# && !(%{REQUEST_FILENAME} =~ m#/public/spacepress-styles/assets/.+/#)\">"
            ),
            "expected directory-scoped <If> rule in styles .htaccess: {styles_htaccess}"
        );
        assert!(!styles_htaccess.contains("app.css"), "{styles_htaccess}");
        assert!(!styles_htaccess.contains("app-default2.css"), "{styles_htaccess}");
        assert!(!styles_htaccess.contains("missing.css"), "{styles_htaccess}");

        let islands_htaccess =
            find("spacepress-app-demo/public/spacepress-islands/assets/.htaccess").expect("islands assets .htaccess");
        assert!(
            islands_htaccess.contains(
                "<If \"%{REQUEST_FILENAME} =~ m#/public/spacepress-islands/assets/(?:counter-Bx7kP9_2\\.js)$# && !(%{REQUEST_FILENAME} =~ m#/public/spacepress-islands/assets/.+/#)\">"
            ),
            "expected directory-scoped <If> rule in islands .htaccess: {islands_htaccess}"
        );

        let immutable_php =
            find("spacepress-app-demo/sp/app/public-immutable.php").expect("sp/app/public-immutable.php");
        assert!(
            immutable_php.contains("'spacepress-styles/assets/app-a1b2c3d4.css' => true"),
            "{immutable_php}"
        );
        assert!(
            immutable_php.contains("'spacepress-islands/assets/counter-Bx7kP9_2.js' => true"),
            "{immutable_php}"
        );
        assert!(!immutable_php.contains("app.css"), "{immutable_php}");
        assert!(!immutable_php.contains("app-default2.css"), "{immutable_php}");
        assert!(!immutable_php.contains("ui-mobilev2.js"), "{immutable_php}");
        assert!(!immutable_php.contains("child/app-a1b2c3d4.css"), "{immutable_php}");
        assert!(!immutable_php.contains("custom/app-a1b2c3d4.css"), "{immutable_php}");
        assert!(!immutable_php.contains("missing.css"), "{immutable_php}");
    }

    #[cfg(feature = "host")]
    #[test]
    fn gpl2_license_detection_matches_gpl2_variants_only() {
        assert!(is_gpl2_license("GPL-2.0-or-later"));
        assert!(is_gpl2_license("GPL-2.0-only"));
        assert!(is_gpl2_license("gpl-2.0"));
        assert!(!is_gpl2_license("MIT"));
        assert!(!is_gpl2_license("Proprietary"));
        assert!(!is_gpl2_license("Apache-2.0"));
    }
}
