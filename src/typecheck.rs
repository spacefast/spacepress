//! `spacepress check`'s type check: tsrs (a Rust port of TypeScript 7) over the project, with no
//! tsconfig.json on disk. The compiler supplies everything a tsconfig would:
//!
//! - the compiler options ([`config`]), parsed from memory as if they were `.sp/tsconfig.json`;
//! - the root files ([`root_files`]): the config, `*.client.ts`, `emails/` and the app directory,
//!   without `_generated/client` (reached through imports) or `dist`;
//! - the public declarations (`types/spacepress`, `packages/client/src`) and the Node declarations
//!   (`types/node`, `types/undici-types`), embedded in the binary and served at
//!   `.sp/types/` and `.sp/node_modules/` by a file system overlay, and the generated declarations
//!   (`<dir>/_generated/`) from the build that just ran, so a stale or missing `_generated/` on disk
//!   does not change the result.
//!
//! A tsconfig.json the author keeps is not read.

use std::collections::{BTreeMap, BTreeSet};
use std::path::Path;
use std::sync::Arc;
use std::time::SystemTime;

use serde_json::json;
use tsrs_compiler::diagnosticwriter::{diagnostic_file, diagnostic_loc, write_flattened_diagnostic_message};
use tsrs_core::P;
use tsrs_core::tspath;
use tsrs_scanner::get_ecma_line_and_utf16_character_of_position;
use tsrs_tsoptions::ParseConfigHost;
use tsrs_vfs::{Entries, FS, FileInfo, FileMode};

use crate::pipeline::Built;

include!(concat!(env!("OUT_DIR"), "/editor_types.rs"));

/// The checker's diagnostics, sorted, and how many are errors.
pub struct Report {
    pub diagnostics: Vec<TypeDiagnostic>,
    pub errors: usize,
}

/// One diagnostic: where (a path relative to the project, one-based line and UTF-16 column), its
/// `TSxxxx` code, `error` or `warning`, and the message with its elaboration lines.
#[derive(serde::Serialize)]
pub struct TypeDiagnostic {
    #[serde(skip_serializing_if = "Option::is_none")]
    pub file: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub line: Option<usize>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub column: Option<usize>,
    pub code: String,
    pub severity: &'static str,
    pub message: String,
}

impl std::fmt::Display for TypeDiagnostic {
    /// `file(line,col): error TSxxxx: message`, as `tsc` prints it.
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        if let (Some(file), Some(line), Some(column)) = (&self.file, self.line, self.column) {
            write!(f, "{file}({line},{column}): ")?;
        }
        write!(f, "{} {}: {}", self.severity, self.code, self.message)
    }
}

/// Type-checks `project` as `built` compiled it.
pub fn check(project: &Path, built: &Built) -> Report {
    let project = tspath::normalize_path(&project.to_string_lossy());
    let overlay = Overlay::new(&project, built);
    let roots = root_files(&project, &built.layout, &overlay);
    let config = config(built.layout.root(), &roots);
    // Type checking recurses deeply (tsrs's own command line runs on a 512 MB stack).
    std::thread::Builder::new()
        .name("typecheck".into())
        .stack_size(512 << 20)
        .spawn(move || run(project, overlay, &config))
        .expect("spawn the type checker")
        .join()
        .expect("the type checker panicked")
}

/// The compiler options, with paths relative to `.sp/`:
/// strict ES2022 modules, bundler resolution, Node's host globals and `node:` modules, SpacePress JSX,
/// the public modules (and `react-email`
/// for `emails/`) mapped to the declarations under `.sp/types/`, local JavaScript modules resolved
/// but not checked, and `./$types` beside each route through `rootDirs`.
fn config(dir: &str, files: &[String]) -> serde_json::Value {
    let mut paths = serde_json::Map::new();
    for brand in ["spacepress", "spacefast"] {
        for (subpath, target) in [
            ("", "spacepress/index"),
            ("/*", "spacepress/*"),
            ("/server/wp", "spacepress/server-wp"),
            ("/react", "client/react"),
            ("/client", "client/index"),
        ] {
            paths.insert(format!("{brand}{subpath}"), json!([format!("./types/{target}.d.ts")]));
        }
    }
    paths.insert("react".into(), json!(["./types/spacepress/react-shim.d.ts"]));
    paths.insert("react-email".into(), json!(["./types/spacepress/react-email.d.ts"]));
    for prefix in ["#sp", "#spacefast"] {
        paths.insert(
            format!("{prefix}/api"),
            json!([format!("../{dir}/_generated/api.d.ts")]),
        );
        paths.insert(
            format!("{prefix}/client"),
            json!([format!("../{dir}/_generated/client/client.d.ts")]),
        );
    }
    json!({
        "compilerOptions": {
            "target": "ES2022", "module": "ESNext", "moduleResolution": "bundler",
            "strict": true, "noEmit": true, "allowJs": true, "allowImportingTsExtensions": true, "types": ["node"],
            "jsx": "react-jsx", "jsxImportSource": "spacepress",
            "rootDirs": ["..", format!("../{dir}/_generated/types")], "paths": paths
        },
        "files": files.iter().map(|f| format!("../{f}")).collect::<Vec<_>>(),
    })
}

/// The project's TypeScript, relative to the project: `spacepress.config.ts` (or
/// `spacefast.config.ts`), root `*.client.ts`, everything under `emails/` and the app directory
/// except `_generated/client` and `dist`, the generated declarations, and the asset module types.
fn root_files(project: &str, layout: &crate::layout::Layout, overlay: &Overlay) -> Vec<String> {
    let root = Path::new(project);
    let mut files = BTreeSet::new();
    if let Ok(entries) = std::fs::read_dir(root) {
        for entry in entries.filter_map(Result::ok) {
            let name = entry.file_name().to_string_lossy().into_owned();
            if matches!(name.as_str(), "spacepress.config.ts" | "spacefast.config.ts") || name.ends_with(".client.ts") {
                files.insert(name);
            }
        }
    }
    let generated = layout.generated();
    let skip = [layout.client(), layout.dist()];
    for dir in [layout.root(), "emails"] {
        walk(root, Path::new(dir), &skip, &generated, &mut files);
    }
    let prefix = format!("{project}/");
    for path in overlay.files.keys() {
        let rel = &path[prefix.len()..];
        if rel.starts_with(&generated) && !rel.starts_with(&skip[0]) {
            files.insert(rel.to_string());
        }
    }
    files.insert(".sp/types/spacepress/assets.d.ts".into());
    files.into_iter().collect()
}

fn walk(root: &Path, rel: &Path, skip: &[String], generated: &str, out: &mut BTreeSet<String>) {
    let Ok(entries) = std::fs::read_dir(root.join(rel)) else {
        return;
    };
    for entry in entries.filter_map(Result::ok) {
        let name = entry.file_name().to_string_lossy().into_owned();
        let path = rel.join(&name);
        let key = path.to_string_lossy().replace('\\', "/");
        if name.starts_with('.') || name == "node_modules" || skip.contains(&key) || key == generated {
            continue;
        }
        let Ok(kind) = entry.file_type() else { continue };
        if kind.is_dir() {
            walk(root, &path, skip, generated, out);
        } else if [".ts", ".tsx", ".mts", ".cts"].iter().any(|ext| name.ends_with(ext)) {
            out.insert(key);
        }
    }
}

fn run(project: String, overlay: Overlay, config: &serde_json::Value) -> Report {
    tsrs_compiler::worker_pool();
    let fs: Arc<dyn FS> = Arc::new(tsrs_vfs::bundled::wrap_fs(overlay));
    let host = Host {
        fs: Arc::clone(&fs),
        cwd: project.clone(),
    };
    let config_file = format!("{project}/.sp/tsconfig.json");
    let path = tspath::to_path(&config_file, &project, fs.use_case_sensitive_file_names());
    let (json, mut errors) = tsrs_tsoptions::parse_config_file_text_to_json(&config_file, path, &config.to_string());
    let parsed = tsrs_tsoptions::parse_json_config_file_content(
        json,
        &host,
        &format!("{project}/.sp"),
        None,
        &config_file,
        &[],
        None,
    );
    let compiler_host = tsrs_compiler::new_cached_fs_compiler_host(
        &project,
        Arc::clone(&fs),
        &tsrs_vfs::bundled::lib_path(),
        None,
        None,
        None,
    );
    let program = tsrs_compiler::new_program(tsrs_compiler::ProgramOptions::new(P::new(parsed), compiler_host));
    let ctx = tsrs_compiler::Context::default();
    errors.extend(tsrs_compiler::get_diagnostics_of_any_program(
        &ctx,
        program,
        None,
        false,
        &mut |ctx, file| program.get_bind_diagnostics(ctx, file),
        &mut |ctx, file| program.get_semantic_diagnostics(ctx, file),
    ));
    let diagnostics = tsrs_compiler::sort_and_deduplicate_diagnostics(&errors);
    let case_sensitive = fs.use_case_sensitive_file_names();
    let mut report = Report {
        diagnostics: Vec::new(),
        errors: 0,
    };
    for d in diagnostics {
        let (mut file, mut line, mut column) = (None, None, None);
        if let Some(source) = diagnostic_file(d) {
            let (l, c) = get_ecma_line_and_utf16_character_of_position(
                &source,
                diagnostic_loc(d)
                    .pos()
                    .expect_source("located diagnostics have source positions"),
            );
            let name = source.file_name();
            file = Some(
                tspath::relative_path_from_path(&project, name, case_sensitive).unwrap_or_else(|| name.to_string()),
            );
            (line, column) = (Some(l + 1), Some(c as usize + 1));
        }
        let mut message = Vec::new();
        write_flattened_diagnostic_message(&mut message, d, "\n");
        let severity = if d.category().name() == "error" {
            "error"
        } else {
            "warning"
        };
        if severity == "error" {
            report.errors += 1;
        }
        report.diagnostics.push(TypeDiagnostic {
            file,
            line,
            column,
            code: format!("{}{}", if d.source().is_empty() { "TS" } else { d.source() }, d.code()),
            severity,
            message: String::from_utf8_lossy(&message).trim_end().to_string(),
        });
    }
    report
}

struct Host {
    fs: Arc<dyn FS>,
    cwd: String,
}

impl ParseConfigHost for Host {
    fn fs(&self) -> &dyn FS {
        &*self.fs
    }

    fn get_current_directory(&self) -> &str {
        &self.cwd
    }
}

/// The OS file system with files laid over it from memory: the embedded declarations under
/// `<project>/.sp/` and the build's generated declarations under `<dir>/_generated/`. An
/// overlaid file wins over one on disk at the same path. Writes are refused: the check emits nothing.
struct Overlay {
    os: &'static dyn FS,
    files: BTreeMap<String, String>,
    /// Each directory above an overlaid file: (files, directories) directly in it.
    dirs: BTreeMap<String, (BTreeSet<String>, BTreeSet<String>)>,
}

impl Overlay {
    fn new(project: &str, built: &Built) -> Self {
        let mut files = BTreeMap::new();
        for (name, text) in EDITOR_TYPES {
            files.insert(format!("{project}/.sp/{name}"), (*text).to_string());
        }
        let layout = &built.layout;
        let mut generated = vec![
            (layout.db_types(), built.gen_ts.clone()),
            (layout.api_types(), built.api_d_ts.clone()),
        ];
        if let Some(routes) = &built.routes_ts {
            generated.push((layout.routes_types(), routes.clone()));
        }
        for (name, text) in &built.route_type_files {
            generated.push((format!("{}/{name}", layout.route_types_dir()), text.clone()));
        }
        for (name, content) in &built.client_files {
            if name.ends_with(".ts") {
                generated.push((
                    format!("{}/{name}", layout.client()),
                    String::from_utf8_lossy(content).into_owned(),
                ));
            }
        }
        for (rel, text) in generated {
            files.insert(tspath::normalize_path(&format!("{project}/{rel}")), text);
        }
        let mut dirs: BTreeMap<String, (BTreeSet<String>, BTreeSet<String>)> = BTreeMap::new();
        for path in files.keys() {
            let (mut parent, mut name, mut is_file) = split(path);
            loop {
                let entry = dirs.entry(parent.to_string()).or_default();
                if is_file {
                    entry.0.insert(name.to_string())
                } else {
                    entry.1.insert(name.to_string())
                };
                if parent.len() <= project.len() {
                    break;
                }
                (parent, name, is_file) = (split(parent).0, split(parent).1, false);
            }
        }
        Overlay {
            os: tsrs_vfs::osvfs::fs(),
            files,
            dirs,
        }
    }
}

fn split(path: &str) -> (&str, &str, bool) {
    let i = path.rfind('/').unwrap_or(0);
    (&path[..i.max(1)], &path[i + 1..], true)
}

impl FS for Overlay {
    fn use_case_sensitive_file_names(&self) -> bool {
        self.os.use_case_sensitive_file_names()
    }

    fn file_exists(&self, path: &str) -> bool {
        self.files.contains_key(path) || self.os.file_exists(path)
    }

    fn read_file(&self, path: &str) -> Option<String> {
        match self.files.get(path) {
            Some(text) => Some(text.clone()),
            None => self.os.read_file(path),
        }
    }

    fn write_file(&self, path: &str, _: &str) -> Result<(), String> {
        Err(format!("spacepress check writes nothing: {path}"))
    }

    fn append_file(&self, path: &str, _: &str) -> Result<(), String> {
        Err(format!("spacepress check writes nothing: {path}"))
    }

    fn remove(&self, path: &str) -> Result<(), String> {
        Err(format!("spacepress check writes nothing: {path}"))
    }

    fn chtimes(&self, path: &str, _: SystemTime, _: SystemTime) -> Result<(), String> {
        Err(format!("spacepress check writes nothing: {path}"))
    }

    fn directory_exists(&self, path: &str) -> bool {
        self.dirs.contains_key(path) || self.os.directory_exists(path)
    }

    fn get_accessible_entries(&self, path: &str) -> Entries {
        let mut entries = if self.os.directory_exists(path) {
            self.os.get_accessible_entries(path)
        } else {
            Entries::default()
        };
        if let Some((files, dirs)) = self.dirs.get(path) {
            for name in files {
                if !entries.files.contains(name) {
                    entries.files.push(name.clone());
                }
            }
            for name in dirs {
                if !entries.directories.contains(name) {
                    entries.directories.push(name.clone());
                }
            }
        }
        entries
    }

    fn stat(&self, path: &str) -> Option<FileInfo> {
        let name = split(path).1.to_string();
        if let Some(text) = self.files.get(path) {
            return Some(FileInfo {
                name,
                size: text.len() as i64,
                mode: FileMode::from_bits_retain(0o644),
                mod_time: None,
            });
        }
        if self.dirs.contains_key(path) && !self.os.directory_exists(path) {
            return Some(FileInfo {
                name,
                size: 0,
                mode: FileMode::Dir | FileMode::from_bits_retain(0o755),
                mod_time: None,
            });
        }
        self.os.stat(path)
    }

    fn realpath(&self, path: &str) -> String {
        if self.files.contains_key(path) || (self.dirs.contains_key(path) && !self.os.directory_exists(path)) {
            return path.to_string();
        }
        self.os.realpath(path)
    }
}
