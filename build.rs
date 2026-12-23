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
    let semantic = SemanticBuilder::new()
        .with_check_syntax_error(true)
        .with_excess_capacity(2.0)
        .build(&program);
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

/// The declarations of `source`, as `tsc --declaration` writes them, without what is marked `@internal` and
/// without its imports of the app's types.
fn declarations(source: &str, filename: &str) -> String {
    use oxc_allocator::Allocator;
    use oxc_ast::ast::Statement;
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
    let mut declared = IsolatedDeclarations::new(&allocator, IsolatedDeclarationsOptions { strip_internal: true })
        .build(&parsed.program);
    assert!(
        declared.diagnostics.is_empty(),
        "invalid {filename} declarations: {:?}",
        declared.diagnostics
    );
    // `client::client_d_ts` puts the app's types in the same file.
    declared.program.body.retain(|statement| match statement {
        Statement::ImportDeclaration(import) => import.source.value != "./types.ts",
        Statement::ExportAllDeclaration(export) => export.source.value != "./types.ts",
        _ => true,
    });
    Codegen::new().build(&declared.program).code
}

/// A module of `runtime/client/` as it goes into the joined client.
#[derive(Default)]
struct ClientModule {
    /// Its text without what it imports from the other modules, and with its types declared but not
    /// exported: an app's own type of the same name goes first (`client::exported_types`).
    body: String,
    values: Vec<String>,
    types: Vec<String>,
    /// Every name at its top level that it doesn't import from the other modules.
    declared: Vec<String>,
}

fn client_module(text: &str, name: &str, joined: &[&str]) -> ClientModule {
    use oxc_allocator::Allocator;
    use oxc_ast::ast::{Declaration, ImportDeclarationSpecifier, Statement};
    use oxc_parser::Parser;
    use oxc_semantic::SemanticBuilder;
    use oxc_span::{GetSpan, SourceType, Span};

    let allocator = Allocator::default();
    let parsed = Parser::new(&allocator, text, SourceType::ts()).parse();
    assert!(
        parsed.diagnostics.is_empty(),
        "invalid {name}: {:?}",
        parsed.diagnostics
    );
    let mut module = ClientModule::default();
    let mut cuts: Vec<Span> = Vec::new();
    let mut shared: Vec<&str> = Vec::new();
    for statement in &parsed.program.body {
        match statement {
            Statement::ImportDeclaration(import) if joined.iter().any(|file| import.source.value == **file) => {
                cuts.push(import.span);
                for specifier in import.specifiers.iter().flatten() {
                    let ImportDeclarationSpecifier::ImportSpecifier(one) = specifier else {
                        panic!("{name} imports all of a module");
                    };
                    assert_eq!(one.imported.name(), one.local.name, "{name} renames an import");
                    shared.push(one.local.name.as_str());
                }
            }
            Statement::ExportDeclaration(export) => match &export.declaration {
                Declaration::TSInterfaceDeclaration(_) | Declaration::TSTypeAliasDeclaration(_) => {
                    let id = export.declaration.id().expect("a type has a name");
                    module.types.push(id.name.to_string());
                    cuts.push(Span::new(export.span.start, export.declaration.span().start));
                }
                Declaration::VariableDeclaration(variables) => {
                    for variable in &variables.declarations {
                        let id = variable.id.get_binding_identifier().expect("a variable has a name");
                        module.values.push(id.name.to_string());
                    }
                }
                declaration => {
                    let id = declaration.id().expect("an export has a name");
                    // An overloaded function is declared more than once.
                    if module.values.last().is_none_or(|last| last != id.name.as_str()) {
                        module.values.push(id.name.to_string());
                    }
                }
            },
            // `export { SCHEMA };`: the app's half exports it.
            Statement::ExportNamedDeclaration(export) => {
                assert!(
                    export
                        .specifiers
                        .iter()
                        .all(|one| shared.contains(&one.local.name().as_str())),
                    "{name} exports a list of its own names"
                );
                cuts.push(export.span);
            }
            _ => {}
        }
    }
    let mut from = 0;
    for cut in cuts {
        module.body.push_str(&text[from..cut.start as usize]);
        from = cut.end as usize;
    }
    module.body.push_str(&text[from..]);
    let semantic = SemanticBuilder::new().build(&parsed.program).semantic;
    let scoping = semantic.scoping();
    module.declared = scoping
        .get_bindings(scoping.root_scope_id())
        .keys()
        .map(ToString::to_string)
        .filter(|declared| !shared.contains(&declared.as_str()))
        .collect();
    module
}

/// Joins `runtime/client/` into the client `src/client.rs` returns: its TypeScript, its JavaScript and its
/// declarations, once for every app and once more for the cart that follows in an app with a store. None of
/// it depends on the app, so a build only copies the result.
fn embed_client(manifest: &Path, out_dir: &Path) {
    let parts = [
        ("CLIENT", ["uploads.ts", "session.ts", "index.ts"]),
        ("CART", ["commerce.ts", "cart-store.ts", "cart-react.ts"]),
    ];
    let siblings: Vec<String> = parts
        .iter()
        .flat_map(|(_, files)| files)
        .chain(&["schema.ts"])
        .map(|file| format!("./{file}"))
        .collect();
    let siblings: Vec<&str> = siblings.iter().map(String::as_str).collect();
    let mut rs = String::new();
    let mut cart_modules = String::new();
    let mut whole = String::from("export const SCHEMA = {} as const;\n");
    let mut owners = std::collections::BTreeMap::from([("SCHEMA".to_string(), "schema.ts")]);
    for (part, files) in &parts {
        let mut body = String::new();
        let mut types = Vec::new();
        for file in files {
            let path = manifest.join("runtime/client").join(file);
            println!("cargo:rerun-if-changed={}", path.display());
            let text = std::fs::read_to_string(&path).unwrap_or_else(|e| panic!("read {}: {e}", path.display()));
            let module = client_module(&text, file, &siblings);
            for name in module.declared {
                // TypeScript would silently merge two interfaces.
                if let Some(other) = owners.insert(name.clone(), file) {
                    panic!("{other} and {file} both declare {name}, and they are one module");
                }
            }
            body.push_str(&module.body);
            body.push('\n');
            if *part == "CART" {
                cart_modules.push_str(&format!("({file:?}, &{:?}, &{:?}), ", module.values, module.types));
            }
            types.extend(module.types);
        }
        whole.push_str(&body);
        // Only what is exported, or named by it, is declared.
        let exports = format!("export type {{ {} }};", types.join(", "));
        let declared = declarations(&format!("{body}\n{exports}\n"), part);
        let declared = declared
            .trim_end()
            .strip_suffix(&exports)
            .expect("the list of types comes last");
        for (kind, text) in [("ts", &*body), ("js", &strip_ts_to_js(&body, part)), ("d.ts", declared)] {
            std::fs::write(out_dir.join(format!("{part}.{kind}")), text).expect("write the client");
        }
        rs.push_str(&format!(
            "const {part}: Part = Part {{ ts: include_str!(\"{part}.ts\"), js: include_str!(\"{part}.js\"), d_ts: include_str!(\"{part}.d.ts\"), types: &{types:?} }};\n"
        ));
    }
    // What an app with a store gets, whole: two modules may not declare one name.
    strip_ts_to_js(&whole, "the joined client");
    rs.push_str(&format!(
        "const CART_MODULES: [(&str, &[&str], &[&str]); 3] = [{cart_modules}];\n"
    ));
    std::fs::write(out_dir.join("client_parts.rs"), rs).expect("write client_parts.rs");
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
    embed_client(manifest, out_dir);
}
