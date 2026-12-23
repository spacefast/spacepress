//! Embeds the MIT-licensed documentation `spacepress mcp` searches and reads (`docs_files.rs`:
//! the pages under `www/content/docs/`, so an answer matches the binary that gave it) and the
//! agent skills under `skills/` (`skills_files.rs`), which `spacepress init` writes into a project.
//! Also turns the typed client's TypeScript (`runtime/client/`) into the module and the declarations
//! `src/client.rs` returns, so a build, in WebAssembly too, needs no TypeScript compiler for it.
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

/// The declarations of `source`, as `tsc --declaration` writes them, without what is marked `@internal`.
fn declarations(source: &str, filename: &str) -> String {
    use oxc_allocator::Allocator;
    use oxc_codegen::Codegen;
    use oxc_isolated_declarations::{IsolatedDeclarations, IsolatedDeclarationsOptions};
    use oxc_parser::Parser;
    use oxc_span::SourceType;

    let allocator = Allocator::default();
    let parsed = Parser::new(&allocator, source, SourceType::ts()).parse();
    assert!(
        parsed.diagnostics.is_empty(),
        "invalid {filename}: {:?}",
        parsed.diagnostics
    );
    let declared = IsolatedDeclarations::new(&allocator, IsolatedDeclarationsOptions { strip_internal: true })
        .build(&parsed.program);
    assert!(
        declared.diagnostics.is_empty(),
        "invalid {filename} declarations: {:?}",
        declared.diagnostics
    );
    Codegen::new().build(&declared.program).code
}

/// Joins the modules of `runtime/client/` into the one the compiler writes, as `<name>_runtime.js` and
/// `<name>_runtime.d.ts`. `<name>_types.txt` lists the types it exports, one to a line: the declarations
/// don't export them themselves, because an app's own type of the same name goes first
/// (`client::client_d_ts`). Nothing here depends on the app, so a build only copies the result.
fn embed_client_module(manifest: &Path, out_dir: &Path, name: &str, modules: &[&str]) {
    let mut source = String::new();
    for module in modules {
        let path = manifest.join("runtime/client").join(module);
        println!("cargo:rerun-if-changed={}", path.display());
        let text = std::fs::read_to_string(&path).unwrap_or_else(|e| panic!("read {}: {e}", path.display()));
        for line in text.lines() {
            // What one module imports from another is its own once they are joined.
            let joined = line.starts_with("import ")
                && !["./schema.ts", "./types.ts", "./react.ts"]
                    .iter()
                    .any(|own| line.contains(own));
            if !joined {
                source.push_str(line);
                source.push('\n');
            }
        }
    }
    let mut types = String::new();
    let mut declared = String::new();
    for line in declarations(&source, name).lines() {
        let exported = line.strip_prefix("export ").filter(|rest| {
            rest.strip_prefix("interface ")
                .or_else(|| rest.strip_prefix("type "))
                .and_then(|rest| rest.split(|c: char| !c.is_ascii_alphanumeric()).next())
                .filter(|name| !name.is_empty())
                .inspect(|name| types.extend([*name, "\n"]))
                .is_some()
        });
        declared.extend([exported.unwrap_or(line), "\n"]);
    }
    std::fs::write(out_dir.join(format!("{name}_types.txt")), types).expect("write client type names");
    std::fs::write(out_dir.join(format!("{name}_runtime.d.ts")), declared).expect("write client declarations");
    // The compiler puts the app's `SCHEMA` before the module.
    let js: String = strip_ts_to_js(&source, name)
        .lines()
        .filter(|line| !line.starts_with("import ") && *line != "export { SCHEMA };")
        .flat_map(|line| [line, "\n"])
        .collect();
    std::fs::write(out_dir.join(format!("{name}_runtime.js")), js).expect("write client module");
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
    embed_client_module(manifest, out_dir, "client", &["uploads.ts", "session.ts", "index.ts"]);
    embed_client_module(
        manifest,
        out_dir,
        "commerce",
        &["commerce.ts", "cart-store.ts", "cart-react.ts"],
    );
}
