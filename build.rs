//! Embeds the MIT-licensed documentation `spacepress mcp` searches and reads (`docs_files.rs`:
//! the pages under `www/content/docs/`, so an answer matches the binary that gave it) and the
//! agent skills under `skills/` (`skills_files.rs`), which `spacepress init` writes into a project.
//! Also pre-strips the static TypeScript client runtime (`runtime/client/`) into JS once at build
//! time so builds never re-run `oxc_transformer` on static runtime code.
//!
//! GPL-2.0-or-later PHP runtime plugins under `runtime/` are intentionally NOT embedded in the
//! compiled binary. They are packaged as a separate versioned, SHA-256-pinned archive
//! (`spacepress-runtime-v<version>.tar.gz`) and loaded on demand by `src/runtime_assets.rs`.

use flate2::{Compression, write::ZlibEncoder};
use std::io::Write as _;
use std::path::Path;

/// The files below `dir` that `keep` accepts, sorted by name, as paths relative to `root`. With
/// `recurse`, the folders `keep` accepts are walked too.
fn walk(dir: &Path, root: &Path, recurse: bool, keep: &dyn Fn(&Path) -> bool, out: &mut Vec<String>) {
    println!("cargo:rerun-if-changed={}", dir.display());
    let Ok(entries) = std::fs::read_dir(dir) else { return };
    let mut entries: Vec<_> = entries.filter_map(Result::ok).collect();
    entries.sort_by_key(|e| e.file_name());
    for e in entries {
        let path = e.path();
        if !keep(&path) {
            continue;
        }
        if path.is_dir() {
            if recurse {
                walk(&path, root, recurse, keep, out);
            }
        } else {
            let rel = path.strip_prefix(root).expect("under the walked root");
            out.push(rel.to_string_lossy().replace('\\', "/"));
        }
    }
}

/// A folder, or a file with one of `extensions`.
fn with_extension<'e>(extensions: &'e [&str]) -> impl Fn(&Path) -> bool + 'e {
    |path| {
        path.is_dir()
            || path
                .extension()
                .is_some_and(|x| extensions.iter().any(|want| x == *want))
    }
}

/// Each of `files` (relative to `base`) as `(<prefix><file>, its text)`.
fn read_entries(base: &Path, files: &[String], prefix: &str) -> Vec<(String, String)> {
    files
        .iter()
        .map(|f| {
            let abs = base.join(f);
            println!("cargo:rerun-if-changed={}", abs.display());
            let text = std::fs::read_to_string(&abs).unwrap_or_else(|e| panic!("read {}: {e}", abs.display()));
            (format!("{prefix}{f}"), text)
        })
        .collect()
}

/// Encodes `(path, text)` entries into a single zlib-compressed binary blob:
/// `[count: u32 LE][for each: path_len u32 LE, text_len u32 LE][concatenated UTF-8 path+text bytes]`.
fn write_compressed_table(
    out_dir: &Path,
    bin_name: &str,
    rs_name: &str,
    vis_and_name: &str,
    entries: &[(String, String)],
) {
    let mut raw = Vec::new();
    raw.extend_from_slice(&(entries.len() as u32).to_le_bytes());
    for (path, text) in entries {
        raw.extend_from_slice(&(path.len() as u32).to_le_bytes());
        raw.extend_from_slice(&(text.len() as u32).to_le_bytes());
    }
    for (path, text) in entries {
        raw.extend_from_slice(path.as_bytes());
        raw.extend_from_slice(text.as_bytes());
    }
    let mut encoder = ZlibEncoder::new(Vec::new(), Compression::best());
    encoder.write_all(&raw).expect("compress embedded table");
    let compressed = encoder.finish().expect("finish compressed embedded table");
    std::fs::write(out_dir.join(bin_name), compressed).expect("write compressed table");
    let rs = format!(
        "{vis_and_name}: crate::embedded_table::EmbeddedTable = crate::embedded_table::EmbeddedTable::new(include_bytes!(concat!(env!(\"OUT_DIR\"), \"/{bin_name}\")));\n"
    );
    std::fs::write(out_dir.join(rs_name), rs).expect("write table rs");
}

fn embed_docs(manifest: &Path, out_dir: &Path) {
    let mut files = Vec::new();
    walk(
        &manifest.join("www/content/docs"),
        manifest,
        true,
        &with_extension(&["md", "mdx"]),
        &mut files,
    );
    let entries = read_entries(manifest, &files, "");
    write_compressed_table(out_dir, "docs_files.zlib", "docs_files.rs", "pub static DOCS", &entries);

    // `skills/<name>/…`: every file of every skill, as paths relative to `skills/`.
    let root = manifest.join("skills");
    let mut files = Vec::new();
    let not_hidden = |path: &Path| {
        !path
            .file_name()
            .is_some_and(|name| name.to_string_lossy().starts_with('.'))
    };
    walk(&root, &root, true, &not_hidden, &mut files);
    let entries = read_entries(&root, &files, "");
    write_compressed_table(
        out_dir,
        "skills_files.zlib",
        "skills_files.rs",
        "pub static SKILLS",
        &entries,
    );
}

/// Public TypeScript declarations for projects that use the native binary without npm: the type
/// checker (`spacepress check`, src/typecheck.rs) serves them from memory.
fn embed_editor_types(manifest: &Path, out_dir: &Path) {
    let mut entries = Vec::new();
    // The Node declarations type the host globals and `node:` modules handlers use (docs/reference/
    // language-support.md, "Host globals"); `@types/node` reaches `undici-types` as a package.
    for (source, target, recurse) in [
        ("types/spacepress", "types/spacepress", false),
        ("packages/client/src", "types/client", false),
        ("types/node", "node_modules/@types/node", true),
        ("types/undici-types", "node_modules/undici-types", true),
    ] {
        let dir = manifest.join(source);
        let mut files = Vec::new();
        walk(&dir, &dir, recurse, &with_extension(&["ts", "json"]), &mut files);
        files.retain(|name| name.ends_with(".d.ts") || (recurse && name.as_str() == "package.json"));
        entries.extend(read_entries(&dir, &files, &format!("{target}/")));
    }
    write_compressed_table(
        out_dir,
        "editor_types.zlib",
        "editor_types.rs",
        "static EDITOR_TYPES",
        &entries,
    );
}

fn strip_ts_to_js(source: &str, filename: &str) -> String {
    use oxc_allocator::Allocator;
    use oxc_codegen::Codegen;
    use oxc_parser::Parser;
    use oxc_semantic::SemanticBuilder;
    use oxc_span::SourceType;
    use oxc_transformer::{TransformOptions, Transformer};

    let allocator = Allocator::default();
    let parsed = Parser::new(&allocator, source, SourceType::ts()).parse();
    assert!(
        parsed.diagnostics.is_empty(),
        "invalid {filename}: {:?}",
        parsed.diagnostics
    );
    let mut program = parsed.program;
    let semantic = SemanticBuilder::new().with_excess_capacity(2.0).build(&program);
    assert!(
        semantic.diagnostics.is_empty(),
        "invalid {filename} semantics: {:?}",
        semantic.diagnostics
    );
    let transformed = Transformer::new(&allocator, Path::new(filename), &TransformOptions::default())
        .build_with_scoping(semantic.semantic.into_scoping(), &mut program);
    assert!(
        transformed.diagnostics.is_empty(),
        "invalid transformed {filename}: {:?}",
        transformed.diagnostics
    );
    Codegen::new().build(&program).code
}

/// Pre-strips the static TypeScript client runtime into JS once at build time so `client::files`
/// never re-parses or re-transforms 130+ KB of static TypeScript, and WASM needs neither
/// `oxc_transformer` nor `oxc_semantic`.
fn embed_client_js(manifest: &Path, out_dir: &Path) {
    let index_path = manifest.join("runtime/client/index.ts");
    let session_path = manifest.join("runtime/client/session.ts");
    let commerce_path = manifest.join("runtime/client/commerce.ts");
    let cart_store_path = manifest.join("runtime/client/cart-store.ts");
    let uploads_path = manifest.join("runtime/client/uploads.ts");
    println!("cargo:rerun-if-changed={}", index_path.display());
    println!("cargo:rerun-if-changed={}", session_path.display());
    println!("cargo:rerun-if-changed={}", commerce_path.display());
    println!("cargo:rerun-if-changed={}", cart_store_path.display());
    println!("cargo:rerun-if-changed={}", uploads_path.display());

    let client_ts = std::fs::read_to_string(&index_path).expect("read runtime/client/index.ts");
    let session_ts = std::fs::read_to_string(&session_path).expect("read runtime/client/session.ts");
    let index_body = client_ts
        .lines()
        .filter(|line| {
            !line.starts_with("import ") && !line.starts_with("export type *") && *line != "export { SCHEMA };"
        })
        .collect::<Vec<_>>()
        .join("\n");
    // One module: what `index.ts` imports from `session.ts` is its own there. The app's types share it, and
    // none of their names has a `$`, so these types never take one from them.
    // `uploads.ts` joins them in the same way, and keeps its exports.
    let uploads_ts = std::fs::read_to_string(&uploads_path).expect("read runtime/client/uploads.ts");
    let client_body = format!("{uploads_ts}\n{}\n{index_body}", session_ts.replace("\nexport ", "\n"))
        .replace("SpacePressSession", "SpacePress$Session")
        .replace("SpacePressUpload", "SpacePress$Upload");
    // The TypeScript bodies too, which `client::browser_source` puts after the app's types.
    std::fs::write(out_dir.join("client_runtime_body.ts"), &client_body).expect("write client_runtime_body.ts");
    let client_js = strip_ts_to_js(&client_body, "client.ts");
    std::fs::write(out_dir.join("client_runtime.js"), client_js).expect("write client_runtime.js");

    let commerce_ts = std::fs::read_to_string(&commerce_path).expect("read runtime/client/commerce.ts");
    let cart_store_ts = std::fs::read_to_string(&cart_store_path).expect("read runtime/client/cart-store.ts");
    let mut commerce_source = String::with_capacity(commerce_ts.len() + cart_store_ts.len() + 16);
    commerce_source.push_str(&commerce_ts);
    for line in cart_store_ts.lines().filter(|line| !line.starts_with("import ")) {
        commerce_source.push_str(line);
        commerce_source.push('\n');
    }
    std::fs::write(out_dir.join("commerce_runtime_body.ts"), &commerce_source).expect("write commerce_runtime_body.ts");
    let commerce_js = strip_ts_to_js(&commerce_source, "commerce.ts");
    std::fs::write(out_dir.join("commerce_runtime.js"), commerce_js).expect("write commerce_runtime.js");
}

fn main() {
    println!("cargo:rerun-if-env-changed=SP_RUNTIME_SHA256");
    if let Ok(sha) = std::env::var("SP_RUNTIME_SHA256") {
        assert!(
            sha.len() == 64 && sha.bytes().all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b)),
            "SP_RUNTIME_SHA256 must be a 64-character lowercase hexadecimal SHA-256 digest, got {sha:?}"
        );
    }
    let manifest = std::env::var("CARGO_MANIFEST_DIR").expect("manifest dir");
    let out_dir = std::env::var("OUT_DIR").expect("out dir");
    let out_dir = Path::new(&out_dir);
    let manifest = Path::new(&manifest);
    embed_docs(manifest, out_dir);
    embed_editor_types(manifest, out_dir);
    embed_client_js(manifest, out_dir);
}
