//! The SpacePress compiler: `spacepress.config.ts` in, WordPress plugins out.
//!
//! The core (parse, lower, evaluate, extract, compile, migrate, client, schema.php) does no I/O of
//! its own: sources arrive through [`loader::Fs`] and the previous snapshot is a value
//! ([`pipeline`]). The `cli` feature adds the commands, which read and write the project, download
//! plugin dependencies and fetch the separately distributed PHP runtime archive on demand. [`wasm`]
//! exports the core to a browser.

pub mod admin_dashboard;
pub mod admin_screen;
pub mod app;
mod app_plugin;
pub mod assets;
pub mod astro_content;
pub mod builtins;
pub mod chunks;
pub mod client;
pub mod client_component;
pub mod commerce;
pub mod compile;
pub mod content_blocks;
pub mod content_page;
pub mod css;
pub mod diag;
pub mod edge_rules;
pub mod editable_tsx;
pub mod eval;
pub mod extract;
pub mod file_list;
pub mod fonts;
pub mod ir;
pub mod json_schema;
pub mod kind_url;
pub mod layout;
pub mod loader;
pub mod lower;
pub mod markdown_site;
pub mod meta;
pub mod migrate;
mod minify;
pub mod num;
#[cfg(feature = "og")]
pub mod og;
pub mod openapi;
mod php_layout;
pub mod pipeline;
pub mod platform;
pub mod plugins;
pub mod project_root;
pub mod request_rules;
pub mod runtime_schema;
pub mod schema;
pub mod schema_php;
pub mod sort;
pub mod storage;
pub mod style;
#[cfg(feature = "typecheck")]
pub mod typecheck;
pub mod types;
pub mod uri;
pub mod value;
pub mod wasm;
pub mod wordpress;
pub mod wp_plugins;
pub mod wpml_config;

#[cfg(feature = "cli")]
pub mod cli;
#[cfg(feature = "cli")]
mod commands;
#[cfg(feature = "host")]
mod emit;
#[cfg(feature = "cli")]
mod frontend;
#[cfg(feature = "host")]
pub mod host;
pub mod host_contract;
#[cfg(feature = "host")]
pub mod runtime_assets;
#[cfg(feature = "host")]
pub mod store;
// The front matter reader is part of the core: `page.md` routes parse with it in every build.
pub mod sync;
pub mod theme;
#[cfg(target_arch = "wasm32")]
mod wasm_host_fs;

#[cfg(any(feature = "cli", feature = "typecheck"))]
pub(crate) mod embedded_table;

#[cfg(feature = "cli")]
mod docs_files {
    include!(concat!(env!("OUT_DIR"), "/docs_files.rs"));
    include!(concat!(env!("OUT_DIR"), "/skills_files.rs"));
}

/// Run independent jobs on a bounded number of threads. Workers claim the next job as
/// soon as they finish, and each writes its own output slot to preserve input order.
#[cfg(any(feature = "cli", all(feature = "responsive-images", not(target_arch = "wasm32"))))]
fn parallel_map<T: Sync, R: Send>(items: &[T], workers: usize, run: impl Fn(&T) -> R + Sync) -> Vec<R> {
    if workers <= 1 || items.len() <= 1 {
        return items.iter().map(run).collect();
    }
    let mut results: Vec<_> = items.iter().map(|_| None).collect();
    let jobs = std::sync::Mutex::new(items.iter().zip(&mut results));
    std::thread::scope(|scope| {
        for _ in 0..workers.min(items.len()) {
            scope.spawn(|| {
                loop {
                    let Some((item, slot)) = jobs.lock().expect("job iterator").next() else {
                        break;
                    };
                    *slot = Some(run(item));
                }
            });
        }
    });
    results.into_iter().map(|slot| slot.expect("worker finished")).collect()
}

/// The first six bytes of `bytes`' SHA-256, as hex: the content hash in built file names and versions.
pub(crate) fn short_hash(bytes: impl AsRef<[u8]>) -> String {
    use sha2::{Digest, Sha256};
    hex(&Sha256::digest(bytes.as_ref())[..6])
}

/// Lowercase hexadecimal of `bytes`.
pub fn hex(bytes: impl AsRef<[u8]>) -> String {
    const DIGITS: &[u8; 16] = b"0123456789abcdef";
    let bytes = bytes.as_ref();
    let mut out = String::with_capacity(bytes.len() * 2);
    for b in bytes {
        out.push(DIGITS[usize::from(b >> 4)] as char);
        out.push(DIGITS[usize::from(b & 15)] as char);
    }
    out
}

/// Lowercase hexadecimal SHA-256 of `bytes`.
pub(crate) fn sha256_hex(bytes: impl AsRef<[u8]>) -> String {
    use sha2::{Digest, Sha256};
    hex(Sha256::digest(bytes.as_ref()))
}

/// Whether `url` names this machine: the only place plain http may carry a credential.
pub(crate) fn is_loopback(url: &url::Url) -> bool {
    matches!(url.host_str(), Some("127.0.0.1" | "localhost" | "[::1]"))
}

/// Whether `s` is a kebab-case slug: lowercase ASCII letters and digits joined by single hyphens.
pub(crate) fn is_kebab_slug(s: &str) -> bool {
    s.split('-')
        .all(|part| !part.is_empty() && part.bytes().all(|b| b.is_ascii_lowercase() || b.is_ascii_digit()))
}

/// One JSON Pointer segment for `segment` (RFC 6901).
pub(crate) fn escape_pointer(segment: &str) -> String {
    segment.replace('~', "~0").replace('/', "~1")
}

/// The reference token a JSON Pointer segment names (RFC 6901).
#[cfg(feature = "cli")]
pub(crate) fn unescape_pointer(segment: &str) -> String {
    segment.replace("~1", "/").replace("~0", "~")
}

/// Whether `s` is made only of digits and lowercase `a`-`f`.
pub(crate) fn is_lower_hex(s: &str) -> bool {
    s.bytes().all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b))
}

#[cfg(test)]
#[test]
fn hex_is_lowercase_two_digits_a_byte() {
    assert_eq!(hex([0x00, 0x0f, 0xa0, 0xff]), "000fa0ff");
    assert_eq!(hex(b""), "");
}

pub mod bundle;
