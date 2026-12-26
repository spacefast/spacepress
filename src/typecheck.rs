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
//! With `reactApp` in the config, React code outside the app folder, which islands import, came with settings
//! of its own: its files are checked as strictly as the project's `tsconfig.json` asks, with its `paths` and `baseUrl`
//! ([`own_options`]). The app folder never reads that file.

use std::collections::{BTreeMap, BTreeSet};
use std::path::Path;
use std::sync::{Arc, Mutex};
use std::time::SystemTime;

use serde_json::json;
use tsrs_compiler::diagnosticwriter::{diagnostic_file, diagnostic_loc, write_flattened_diagnostic_message};
use tsrs_core::{P, RESOLUTION_MODE_ESM, RESOLUTION_MODE_NONE, tspath};
use tsrs_scanner::get_ecma_line_and_utf16_character_of_position;
use tsrs_tsoptions::ParseConfigHost;
use tsrs_vfs::{Entries, FS, FileInfo, FileMode};

use crate::pipeline::Built;

mod jsx;
mod react_tree;
pub use jsx::BrowserRuntime;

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
    check_with(project, built, &[], None).expect("a check without a limit")
}

/// The same with other texts for files of the project, which stay as they are on disk. None when it takes
/// longer than `limit`. It then goes on in its thread until it is done or the process ends.
pub fn check_with(
    project: &Path,
    built: &Built,
    changed: &[(&Path, &str)],
    limit: Option<std::time::Duration>,
) -> Option<Report> {
    let project = normalize_fs_path(project);
    let mut overlay = Overlay::new(&project, built);
    for (file, text) in changed {
        let key = overlay.key(&normalize_fs_path(file));
        overlay.files.insert(key, (*text).to_owned().into());
    }
    let roots = root_files(&project, &built.layout, &overlay);
    let mut names = BTreeMap::new();
    let browser_files: BTreeMap<_, _> = built
        .browser_files
        .iter()
        .map(|(file, runtime)| {
            let path = tspath::combine_paths(&project, &[&normalize_fs_path(file)]);
            let key = overlay.key(&path);
            names.insert(key.clone(), path);
            (key, *runtime)
        })
        .collect();
    let has_react = browser_files
        .values()
        .any(|runtime| matches!(runtime, BrowserRuntime::React | BrowserRuntime::PageEntry));
    let config = config(&built.layout, &roots, has_react);
    let browser_files = has_react.then_some(browser_files);
    // Compiling the project already refused a value that isn't one of the two.
    let react_app =
        crate::layout::ReactApp::from_fs(&crate::loader::Disk, &Path::new(&project).join(crate::layout::CONFIG))
            .unwrap_or_default();
    let images = react_app == Some(crate::layout::ReactApp::Next);
    let app = (react_app.is_some() && !built.layout.is_root())
        .then(|| overlay.key(&tspath::combine_paths(&project, &[built.layout.root()])) + "/");
    // Type checking recurses deeply (tsrs's own command line runs on a 512 MB stack).
    let (done, report) = std::sync::mpsc::channel();
    std::thread::Builder::new()
        .name("typecheck".into())
        .stack_size(512 << 20)
        .spawn(move || {
            // Nobody waits any more once the time is up.
            let earlier = overlay.with_earlier_types();
            let mut report = run(project.clone(), overlay, &config, browser_files.clone(), names.clone(), app.clone(), images);
            let unused = |d: &TypeDiagnostic| d.code == "TS2578";
            if browser_files.is_some() && report.diagnostics.iter().any(unused) {
                let before = run(project, earlier, &config, browser_files, names, app, images).diagnostics;
                let place = |d: &TypeDiagnostic| (d.file.clone(), d.line, d.column);
                let before: BTreeSet<_> = before.iter().filter(|d| unused(d)).map(place).collect();
                let new = |d: &&mut TypeDiagnostic| unused(d) && !before.contains(&place(d));
                for d in report.diagnostics.iter_mut().filter(new) {
                    d.severity = "warning";
                    d.message += " Delete this comment: `check` accepts the code below it now. A later release reports this as an error.";
                    report.errors -= 1;
                }
            }
            let _ = done.send(report);
        })
        .expect("spawn the type checker");
    let late = std::sync::mpsc::RecvTimeoutError::Timeout;
    match limit {
        Some(limit) => match report.recv_timeout(limit) {
            Err(error) if error == late => None,
            report => Some(report.expect("the type checker panicked")),
        },
        None => Some(report.recv().expect("the type checker panicked")),
    }
}

/// Normalizes a project or module path for tsrs, stripping the Windows verbatim prefix (`\\?\`) that
/// `std::fs::canonicalize` adds so tsrs does not mistake `\\?\C:\...` for a `//` network path
/// (`TS5116`).
fn normalize_fs_path(path: &Path) -> String {
    let raw = path.to_string_lossy();
    let stripped = if let Some(rest) = raw.strip_prefix(r"\\?\UNC\") {
        std::borrow::Cow::Owned(format!(r"\\{rest}"))
    } else if let Some(rest) = raw.strip_prefix(r"\\?\") {
        std::borrow::Cow::Borrowed(rest)
    } else {
        raw
    };
    normalize_path_no_trailing(&stripped)
}

fn normalize_path_no_trailing(path: &str) -> String {
    let normalized = tspath::normalize_path(path);
    let root_len = tspath::get_root_length(&normalized);
    if normalized.len() > root_len {
        tspath::remove_trailing_directory_separator(&normalized).to_string()
    } else {
        normalized
    }
}

fn overlay_key(path: &str, case_sensitive: bool) -> String {
    let normalized = normalize_path_no_trailing(path);
    tspath::get_canonical_file_name(&normalized, case_sensitive)
}

/// The compiler options, with paths relative to `.sp/`:
/// strict ES2022 modules, bundler resolution, Node's host globals and `node:` modules, SpacePress JSX,
/// the public modules (and `react-email`
/// for `emails/`) mapped to the declarations under `.sp/types/`, local JavaScript modules resolved
/// but not checked, and `./$types` beside each route through `rootDirs`.
fn config(layout: &crate::layout::Layout, files: &[String], has_react: bool) -> serde_json::Value {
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
    if !has_react {
        paths.insert("react".into(), json!(["./types/spacepress/react-shim.d.ts"]));
    }
    paths.insert("#sp/check/island-child".into(), json!(["./types/island-child.d.ts"]));
    paths.insert("react-email".into(), json!(["./types/spacepress/react-email.d.ts"]));
    let api_types = layout.api_types();
    let client_types = format!("{}/client.d.ts", layout.client());
    for prefix in ["#sp", "#spacefast"] {
        paths.insert(format!("{prefix}/api"), json!([format!("../{api_types}")]));
        paths.insert(format!("{prefix}/client"), json!([format!("../{client_types}")]));
    }
    json!({
        "compilerOptions": {
            "target": "ES2022", "module": "ESNext", "moduleResolution": "bundler",
            "strict": true, "noEmit": true, "allowJs": true, "allowImportingTsExtensions": true, "types": ["node"],
            "jsx": "react-jsx", "jsxImportSource": if has_react { "#sp/check" } else { "spacepress" },
            "rootDirs": ["..", format!("../{}", layout.route_types_dir())], "paths": paths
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
    let client = layout.client();
    let mut skip_dirs = vec![client.clone(), layout.dist()];
    let mut skip_files = Vec::new();
    if layout.is_root() {
        for dir in ["public", "target", "browser", "migrations"] {
            skip_dirs.push(dir.to_string());
        }
        skip_files.push(crate::astro_content::CONFIG.to_string());
        let disk = crate::loader::Disk;
        if let Ok(project_root) = crate::project_root::ProjectRoot::new(&disk, root)
            && let Ok(browser) =
                crate::layout::Browser::from_fs(&project_root.scoped(&disk), &root.join(crate::layout::CONFIG))
        {
            skip_files.extend(browser.excluded_root_files());
        }
        walk(
            root,
            Path::new(""),
            &skip_dirs,
            &skip_files,
            &generated,
            true,
            &mut files,
        );
    } else {
        for dir in [layout.root(), "emails"] {
            walk(
                root,
                Path::new(dir),
                &skip_dirs,
                &skip_files,
                &generated,
                false,
                &mut files,
            );
        }
    }
    for rel in &overlay.generated_files {
        if rel.starts_with(&generated) && !rel.starts_with(&client) {
            files.insert(rel.clone());
        }
    }
    files.insert(".sp/types/spacepress/assets.d.ts".into());
    files.into_iter().collect()
}

fn walk(
    root: &Path,
    rel: &Path,
    skip_dirs: &[String],
    skip_files: &[String],
    generated: &str,
    is_root_layout: bool,
    out: &mut BTreeSet<String>,
) {
    let Ok(entries) = std::fs::read_dir(root.join(rel)) else {
        return;
    };
    let at_project_root = is_root_layout && rel.as_os_str().is_empty();
    for entry in entries.filter_map(Result::ok) {
        let name = entry.file_name().to_string_lossy().into_owned();
        let path = rel.join(&name);
        let key = path.to_string_lossy().replace('\\', "/");
        if name.starts_with('.') || name == "node_modules" || skip_dirs.contains(&key) || key == generated {
            continue;
        }
        let Ok(kind) = entry.file_type() else { continue };
        if kind.is_dir() {
            walk(root, &path, skip_dirs, skip_files, generated, is_root_layout, out);
        } else if [".ts", ".tsx", ".mts", ".cts"].iter().any(|ext| name.ends_with(ext)) {
            if skip_files.contains(&key) {
                continue;
            }
            if at_project_root
                && !matches!(name.as_str(), "spacepress.config.ts" | "spacefast.config.ts")
                && [".config.ts", ".config.mts", ".config.cts"]
                    .iter()
                    .any(|suffix| name.ends_with(suffix))
            {
                continue;
            }
            out.insert(key);
        }
    }
}

fn run(
    project: String,
    overlay: Overlay,
    config: &serde_json::Value,
    browser_files: Option<BTreeMap<String, BrowserRuntime>>,
    names: BTreeMap<String, String>,
    app: Option<String>,
    images: bool,
) -> Report {
    tsrs_compiler::worker_pool();
    let fs: Arc<dyn FS> = Arc::new(tsrs_vfs::bundled::wrap_fs(overlay));
    let host = Host {
        fs: Arc::clone(&fs),
        cwd: project.clone(),
    };
    let config_dir = tspath::combine_paths(&project, &[".sp"]);
    let config_file = tspath::combine_paths(&config_dir, &["tsconfig.json"]);
    let path = tspath::to_path(&config_file, &project, fs.use_case_sensitive_file_names());
    let (json, mut errors) = tsrs_tsoptions::parse_config_file_text_to_json(&config_file, path, &config.to_string());
    let parsed =
        tsrs_tsoptions::parse_json_config_file_content(json, &host, &config_dir, None, &config_file, &[], None);
    let case_sensitive = fs.use_case_sensitive_file_names();
    let outside = browser_files.is_some().then_some(app).flatten().and_then(|app| {
        let (options, ambient) = own_options(&project, &host, &parsed)?;
        let jsx = if options.jsx_import_source.is_empty() {
            "react".to_string()
        } else {
            options.jsx_import_source.clone()
        };
        let options = P::new(tsrs_core::CompilerOptions {
            jsx_import_source: parsed.compiler_options()?.jsx_import_source.clone(),
            ..options
        });
        Some((
            jsx::Outside {
                app,
                options,
                jsx,
                images,
            },
            ambient,
        ))
    });
    let own = Arc::new(Mutex::new(BTreeMap::new()));
    let mut programs = Vec::new();
    let mut pass = |config, outside: Option<jsx::Outside>, found: &Arc<Mutex<BTreeMap<String, String>>>| {
        let compiler_host = tsrs_compiler::new_cached_fs_compiler_host(
            &project,
            Arc::clone(&fs),
            &tsrs_vfs::bundled::lib_path(),
            None,
            None,
            None,
        );
        let mut options = tsrs_compiler::ProgramOptions::new(P::new(config), compiler_host);
        if let Some(files) = &browser_files {
            jsx::configure(
                &mut options,
                files.clone(),
                names.clone(),
                outside,
                Arc::clone(found),
                case_sensitive,
            );
        }
        let ctx = tsrs_compiler::Context::default();
        let program = tsrs_compiler::new_program(&ctx, options).expect("the default context cannot be cancelled");
        programs.push(program);
        tsrs_compiler::get_diagnostics_of_any_program(
            &ctx,
            program,
            None,
            false,
            &mut |ctx, file| program.get_bind_diagnostics(ctx, file),
            &mut |ctx, file| program.get_semantic_diagnostics(ctx, file),
        )
    };
    // The first pass names what the islands import from outside; the second checks those files.
    let (own_options, ambient) = outside.unzip();
    let skip_declarations = own_options
        .as_ref()
        .is_some_and(|own| own.options.skip_lib_check.is_true());
    let app_files = parsed.file_names().to_vec();
    errors.extend(pass(parsed, own_options.clone(), &own));
    let own = std::mem::take(&mut *own.lock().expect("the resolver never panics"));
    if let (Some(outside), Some(ambient)) = (own_options, ambient)
        && !own.is_empty()
    {
        let of_own = |d: &P<tsrs_ast::Diagnostic>| {
            diagnostic_file(*d).is_some_and(|source| own.contains_key(&overlay_key(source.file_name(), case_sensitive)))
        };
        errors.retain(|d| !of_own(d));
        // Sass is for this code only: SpacePress compiles none, and an app's own declaration would clash with it.
        let sass = tspath::combine_paths(&config_dir, &["types/spacepress/sass.d.ts"]);
        let declared = app_files
            .into_iter()
            .filter(|file| file.ends_with(".d.ts"))
            .chain([sass]);
        let config = tsrs_tsoptions::new_parsed_command_line(
            outside.options,
            own.values().cloned().chain(ambient).chain(declared).collect(),
            Vec::new(),
            tspath::ComparePathsOptions {
                use_case_sensitive_file_names: case_sensitive,
                current_directory: project.clone(),
            },
        );
        errors.extend(pass(config, Some(outside), &Arc::default()).into_iter().filter(of_own));
    }
    // An imported app that doesn't check its packages' declarations didn't start to by moving here.
    if skip_declarations {
        errors.retain(|d| !diagnostic_file(*d).is_some_and(|source| source.file_name().ends_with(".d.ts")));
    }
    // Values without a type are what `"use javascript"` is for.
    let implicit = |d: &P<tsrs_ast::Diagnostic>| {
        matches!(
            d.code(),
            7005 | 7006 | 7016 | 7018 | 7019 | 7022 | 7023 | 7024 | 7031 | 7034 | 7053
        ) && diagnostic_file(*d).is_some_and(|source| uses_javascript(tsrs_ast::SourceFileLike::text(&source)))
    };
    errors.retain(|d| !implicit(d));
    let diagnostics = tsrs_compiler::sort_and_deduplicate_diagnostics(&errors);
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
        // Type-only imports bypass evaluation. Give them the same migration advice.
        let message = if matches!(d.code(), 2305 | 2724)
            && let [module, name, ..] = d.message_args()
            && module == "\"spacepress/admin\""
            && let Some(help) = crate::eval::admin_rename_help(name)
        {
            format!("{module} has no export named `{name}`. {help}")
        } else {
            let mut message = Vec::new();
            write_flattened_diagnostic_message(&mut message, d, "\n");
            String::from_utf8_lossy(&message).trim_end().to_string()
        };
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
            message,
        });
    }
    let program = programs[0];
    let mut react = BTreeSet::new();
    let mut islands = Vec::new();
    if let Some(files) = &browser_files {
        for (key, runtime) in files {
            if *runtime == BrowserRuntime::React {
                react.insert(key.clone());
                islands.push(names[key].clone());
            }
        }
    }
    let refusals = react_tree::refusals(
        islands,
        |name, file| {
            let file = program.get_source_file(file)?;
            let modes = [RESOLUTION_MODE_ESM, RESOLUTION_MODE_NONE];
            let target = modes
                .iter()
                .find_map(|mode| program.get_resolved_module(file, name, *mode))?;
            // A linked workspace package resolves to its own folder, and is the project's code.
            let path = target.resolved_file_name;
            let own =
                target.is_resolved() && !path.contains("/node_modules/") && !tspath::is_declaration_file_name(path);
            own.then(|| path.to_string())
        },
        |path| {
            let file = program.get_source_file(path)?;
            let unchecked = file.check_js_directive().is_some_and(|directive| !directive.enabled);
            Some((file.text().to_string(), unchecked))
        },
        |path| !react.contains(&overlay_key(path, case_sensitive)),
    );
    for refusal in refusals {
        let Some(source) = program.get_source_file(&refusal.file) else {
            continue;
        };
        if ignored(&source, refusal.at) {
            continue;
        }
        let (line, column) = get_ecma_line_and_utf16_character_of_position(&*source, refusal.at);
        report.diagnostics.push(TypeDiagnostic {
            file: Some(
                tspath::relative_path_from_path(&project, source.file_name(), case_sensitive)
                    .unwrap_or_else(|| refusal.file.clone()),
            ),
            line: Some(line + 1),
            column: Some(column as usize + 1),
            code: "SP1001".into(),
            // It can be right code, and an app that worked before must still pass.
            severity: "warning",
            message: refusal.message,
        });
    }
    // One command can check the project many times, and a program stays in memory until it is freed.
    drop(errors);
    for program in programs {
        // SAFETY: `new_program` made each program with a host of its own, so they share nothing, and the report
        // holds copies.
        unsafe { tsrs_compiler::free_unshared_program(program) };
    }
    report
}

/// Whether a file starts with `"use javascript"`, after comments and other directives.
fn uses_javascript(source: &str) -> bool {
    let mut rest = source.trim_start();
    loop {
        if let Some(line) = rest.strip_prefix("//") {
            rest = line.split_once('\n').map_or("", |(_, rest)| rest).trim_start();
        } else if let Some(block) = rest.strip_prefix("/*") {
            rest = block.split_once("*/").map_or("", |(_, rest)| rest).trim_start();
        } else if let Some(quote) = rest.chars().next().filter(|c| matches!(c, '"' | '\'')) {
            let Some((directive, after)) = rest[1..].split_once(quote) else {
                return false;
            };
            if directive == "use javascript" {
                return true;
            }
            rest = after.trim_start().trim_start_matches(';').trim_start();
        } else {
            return false;
        }
    }
}

/// How the project's own `tsconfig.json` checks its code, over the options every SpacePress file needs,
/// and the declaration files it names. `None` without one.
fn own_options(
    project: &str,
    host: &Host,
    app: &tsrs_tsoptions::ParsedCommandLine,
) -> Option<(tsrs_core::CompilerOptions, Vec<String>)> {
    let file = ["tsconfig.json", "jsconfig.json"]
        .map(|name| tspath::combine_paths(project, &[name]))
        .into_iter()
        .find(|file| host.fs.file_exists(file))?;
    let (parsed, _) = tsrs_tsoptions::get_parsed_command_line_of_config_file(&file, None, None, host, None);
    let parsed = parsed?;
    let own = parsed.compiler_options()?;
    let base = app.compiler_options()?;
    let absolute = |options: &tsrs_core::CompilerOptions| {
        let from = if options.base_url.is_empty() {
            options.get_paths_base_path(project)
        } else {
            tspath::get_normalized_absolute_path(&options.base_url, project)
        };
        options
            .paths
            .iter()
            .flat_map(|paths| paths.iter())
            .map(|(name, targets)| {
                let targets = targets.as_ref().map(|targets| {
                    targets
                        .iter()
                        .map(|target| tspath::get_normalized_absolute_path(target, &from))
                        .collect::<Vec<_>>()
                });
                (name.clone(), targets)
            })
            .collect::<Vec<_>>()
    };
    // Its own names come first: it can map `spacepress/react` too.
    let mut paths = tsrs_core::collections::OrderedMap::default();
    for (name, targets) in absolute(&own).into_iter().chain(absolute(&base)) {
        paths.entry(name).or_insert(targets);
    }
    // TypeScript 7 has no `baseUrl`. This is what it was short for.
    if !own.base_url.is_empty() {
        let from = tspath::get_normalized_absolute_path(&own.base_url, project);
        paths.entry("*".to_string()).or_insert(Some(vec![format!("{from}/*")]));
    }
    // What changes the meaning of its types. Rules such as `noUnusedLocals` never decided whether it ran.
    let options = tsrs_core::CompilerOptions {
        paths: Some(Arc::new(paths)),
        // Newer language features they name, beside the ones and the DOM every file here has.
        lib: own.lib.as_ref().map(|lib| {
            let newer = lib.iter().filter(|name| name.starts_with("lib.es")).cloned();
            // The parts of the default library. The checker skips the name of the whole, without an error.
            [
                "es2022",
                "dom",
                "dom.iterable",
                "dom.asynciterable",
                "webworker.importscripts",
                "scripthost",
            ]
            .map(|part| format!("lib.{part}.d.ts"))
            .into_iter()
            .chain(newer)
            .collect()
        }),
        jsx_import_source: own.jsx_import_source.clone(),
        experimental_decorators: own.experimental_decorators,
        // What TypeScript before 7 did without the setting, which is what the code was written against.
        strict: own.strict.default_if_unknown(tsrs_core::Tristate::False),
        no_implicit_any: own.no_implicit_any,
        no_implicit_this: own.no_implicit_this,
        strict_bind_call_apply: own.strict_bind_call_apply,
        strict_builtin_iterator_return: own.strict_builtin_iterator_return,
        strict_function_types: own.strict_function_types,
        strict_null_checks: own.strict_null_checks,
        strict_property_initialization: own.strict_property_initialization,
        use_unknown_in_catch_variables: own.use_unknown_in_catch_variables,
        skip_lib_check: own.skip_lib_check,
        ..(*base).clone()
    };
    let ambient = parsed
        .file_names()
        .iter()
        .filter(|file| file.ends_with(".d.ts") && !file.contains("/node_modules/"))
        .cloned()
        .collect();
    Some((options, ambient))
}

/// Whether a `// @ts-ignore` that the checker found covers this position. As in TypeScript, only blank lines and
/// line comments can stand between the two.
fn ignored(source: &tsrs_ast::SourceFile, at: u32) -> bool {
    let starts = tsrs_scanner::get_ecma_line_starts(source);
    let line_of = |at| tsrs_scanner::compute_line_of_position(starts, at) as usize;
    let directives: BTreeMap<_, _> = source
        .comment_directives
        .get()
        .iter()
        .map(|directive| {
            let at = directive
                .loc
                .pos()
                .expect_source("comment directives have source positions");
            (line_of(at), directive.kind)
        })
        .collect();
    for line in (0..line_of(at)).rev() {
        if let Some(kind) = directives.get(&line) {
            return *kind == tsrs_ast::CommentDirectiveKind::Ignore;
        }
        let text = source.text()[starts[line] as usize..starts[line + 1] as usize].trim();
        if !text.is_empty() && !text.starts_with("//") {
            return false;
        }
    }
    false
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
#[derive(Clone)]
struct Overlay {
    os: &'static dyn FS,
    case_sensitive: bool,
    /// Relative paths of generated files (under `<dir>/_generated/`) to include as root files.
    generated_files: Vec<String>,
    /// Overlaid file contents, keyed by canonical path (`overlay_key`): the embedded declarations
    /// borrowed, the generated ones owned.
    files: BTreeMap<String, std::borrow::Cow<'static, str>>,
    /// Each directory above an overlaid file: (files, directories) directly in it, keyed by
    /// canonical directory path (`overlay_key`).
    dirs: BTreeMap<String, (BTreeSet<String>, BTreeSet<String>)>,
}

impl Overlay {
    /// Replay the former native JSX types, including untyped handlers, to identify
    /// `@ts-expect-error` directives made redundant by React support.
    fn with_earlier_types(&self) -> Self {
        let mut earlier = self.clone();
        for (path, text) in &mut earlier.files {
            if path.ends_with("/.sp/types/island-child.d.ts") {
                *text = "export { JSX } from 'spacepress/jsx-runtime';".into();
            }
            if !path.ends_with("/.sp/types/spacepress/jsx-runtime.d.ts") {
                continue;
            }
            for part in [
                " extends ElementInReact",
                " | ReactChild /* children */",
                " | ReactStyle",
            ] {
                // Without it, the directives would be errors again.
                debug_assert!(text.contains(part), "jsx-runtime.d.ts has no `{part}`");
                *text = text.replace(part, "").into();
            }
        }
        earlier
    }

    fn new(project: &str, built: &Built) -> Self {
        let os = tsrs_vfs::osvfs::fs();
        let layout = &built.layout;
        let mut generated = vec![
            (layout.db_types(), built.gen_ts.clone()),
            (layout.api_types(), built.api_d_ts.clone()),
        ];
        if let Some(routes) = &built.routes_ts {
            generated.push((layout.routes_types(), routes.clone()));
        }
        if let Some(module) = &built.unbuilt_frontend {
            generated.push(module.clone());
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
        Self::from_parts(os, os.use_case_sensitive_file_names(), project, generated)
    }

    fn from_parts(os: &'static dyn FS, case_sensitive: bool, project: &str, generated: Vec<(String, String)>) -> Self {
        let editor_types = EDITOR_TYPES.entries();
        let mut files = BTreeMap::new();
        let mut original_paths = Vec::with_capacity(editor_types.len() + generated.len());
        let mut generated_files = Vec::with_capacity(generated.len());
        for (name, text) in editor_types {
            let full = normalize_path_no_trailing(&tspath::combine_paths(project, &[".sp", name]));
            // Keep native and Interactivity diagnostics intact. The editor's fallback
            // `any` would hide untyped callbacks from the checker.
            let text = if name.ends_with("spacepress/jsx-runtime.d.ts") {
                text.split_inclusive('\n')
                    .filter(|line| !line.trim_end().ends_with("// editor only"))
                    .collect::<String>()
                    .into()
            } else {
                std::borrow::Cow::Borrowed(*text)
            };
            files.insert(overlay_key(&full, case_sensitive), text);
            original_paths.push(full);
        }
        // This declaration is only reachable through the checker's implicit JSX import.
        let child = tspath::combine_paths(project, &[".sp/types/island-child.d.ts"]);
        files.insert(
            overlay_key(&child, case_sensitive),
            include_str!("typecheck/island-child.d.ts").into(),
        );
        original_paths.push(child);
        for (rel, text) in generated {
            let rel_norm = tspath::normalize_slashes(&rel);
            let full = normalize_path_no_trailing(&tspath::combine_paths(project, &[&rel_norm]));
            files.insert(overlay_key(&full, case_sensitive), std::borrow::Cow::Owned(text));
            original_paths.push(full);
            generated_files.push(rel_norm);
        }
        let project_key = overlay_key(project, case_sensitive);
        let mut dirs: BTreeMap<String, (BTreeSet<String>, BTreeSet<String>)> = BTreeMap::new();
        for path in &original_paths {
            let mut current = path.clone();
            let mut is_file = true;
            loop {
                let parent = tspath::get_directory_path(&current);
                let name = tspath::get_base_file_name(&current);
                if name.is_empty() || parent == current {
                    break;
                }
                let parent_key = overlay_key(&parent, case_sensitive);
                let entry = dirs.entry(parent_key.clone()).or_default();
                if is_file {
                    entry.0.insert(name);
                } else {
                    entry.1.insert(name);
                }
                if parent_key == project_key || parent.len() <= project.len() {
                    break;
                }
                current = parent;
                is_file = false;
            }
        }
        Overlay {
            os,
            case_sensitive,
            generated_files,
            files,
            dirs,
        }
    }

    fn key(&self, path: &str) -> String {
        overlay_key(path, self.case_sensitive)
    }
}

impl FS for Overlay {
    fn use_case_sensitive_file_names(&self) -> bool {
        self.case_sensitive
    }

    fn file_exists(&self, path: &str) -> bool {
        self.files.contains_key(&self.key(path)) || self.os.file_exists(path)
    }

    fn read_file(&self, path: &str) -> Option<String> {
        match self.files.get(&self.key(path)) {
            Some(text) => Some(text.to_string()),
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
        self.dirs.contains_key(&self.key(path)) || self.os.directory_exists(path)
    }

    fn get_accessible_entries(&self, path: &str) -> Entries {
        let mut entries = if self.os.directory_exists(path) {
            self.os.get_accessible_entries(path)
        } else {
            Entries::default()
        };
        if let Some((files, dirs)) = self.dirs.get(&self.key(path)) {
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
        let key = self.key(path);
        let name = tspath::get_base_file_name(path);
        if let Some(text) = self.files.get(&key) {
            return Some(FileInfo {
                name,
                size: text.len() as i64,
                mode: FileMode::from_bits_retain(0o644),
                mod_time: None,
            });
        }
        if self.dirs.contains_key(&key) && !self.os.directory_exists(path) {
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
        let key = self.key(path);
        if self.files.contains_key(&key) || (self.dirs.contains_key(&key) && !self.os.directory_exists(path)) {
            return path.to_string();
        }
        self.os.realpath(path)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn normalize_fs_path_strips_windows_verbatim_prefix() {
        let drive = normalize_fs_path(Path::new(r"\\?\D:\a\spacepress\spacepress\examples\pantry"));
        assert_eq!(drive, "D:/a/spacepress/spacepress/examples/pantry");
        assert!(!tspath::is_network_path(&drive));

        let unc = normalize_fs_path(Path::new(r"\\?\UNC\server\share\app"));
        assert_eq!(unc, "//server/share/app");

        assert_eq!(normalize_fs_path(Path::new("/tmp/my-app/")), "/tmp/my-app");
        assert_eq!(normalize_fs_path(Path::new("/")), "/");
        assert_eq!(normalize_fs_path(Path::new(r"\\?\D:\")), "D:/");
    }

    #[test]
    fn overlay_matches_case_insensitively_when_host_is_case_insensitive() {
        let project = "D:/a/spacepress/examples/pantry";
        let overlay = Overlay::from_parts(
            tsrs_vfs::osvfs::fs(),
            false,
            project,
            vec![("sp/_generated/db.d.ts".into(), "export type DB = {};".into())],
        );
        assert!(overlay.file_exists("d:/a/spacepress/examples/pantry/.sp/types/spacepress/index.d.ts"));
        assert!(overlay.file_exists("D:/A/SPACEPRESS/EXAMPLES/PANTRY/SP/_GENERATED/DB.D.TS"));
        assert_eq!(
            overlay
                .read_file("d:/a/spacepress/examples/pantry/sp/_generated/db.d.ts")
                .as_deref(),
            Some("export type DB = {};")
        );
        assert!(overlay.directory_exists("d:/a/spacepress/examples/pantry/.sp/types"));
        let entries = overlay.get_accessible_entries("d:/a/spacepress/examples/pantry/.sp");
        assert!(entries.directories.contains(&"types".to_string()));
        assert!(entries.directories.contains(&"node_modules".to_string()));
        assert_eq!(overlay.generated_files, vec!["sp/_generated/db.d.ts"]);
    }

    #[test]
    fn root_dir_layout_config_and_root_files_avoid_dot_slash_and_exclude_non_app_dirs() {
        let tmp = tempfile::tempdir().unwrap();
        let project = tmp.path();
        for (rel, body) in [
            (
                "spacepress.config.ts",
                "export default defineConfig({ name: \"t\", dir: \".\", browser: { site: \"src/browser.ts\" } });",
            ),
            ("schema.ts", "export const x = 1;"),
            ("app/page.tsx", "export default function Home() { return null; }"),
            (
                "emails/welcome.tsx",
                "export default function Welcome() { return null; }",
            ),
            (
                "vite.config.ts",
                "import { defineConfig } from 'vite'; export default defineConfig({});",
            ),
            ("vitest.config.mts", "export default {};"),
            (
                "src/content.config.ts",
                "import { defineCollection } from 'astro:content'; export const collections = {};",
            ),
            ("src/browser.ts", "window.alert(1);"),
            ("src/helper.ts", "export const serverHelper = 1;"),
            ("public/ignored.ts", "this is not valid ts ???"),
            ("target/ignored.ts", "this is not valid ts ???"),
            ("browser/index.ts", "window.alert(1);"),
            ("migrations/001.ts", "this is not valid ts ???"),
            ("node_modules/pkg/index.ts", "export const bad = ???;"),
            (".git/hook.ts", "not ts"),
            ("_generated/stale.ts", "not ts"),
            ("dist/out.ts", "not ts"),
        ] {
            let path = project.join(rel);
            std::fs::create_dir_all(path.parent().unwrap()).unwrap();
            std::fs::write(path, body).unwrap();
        }
        let layout = crate::layout::Layout::new(".").unwrap();
        let project_str = normalize_fs_path(project);
        let overlay = Overlay::from_parts(
            tsrs_vfs::osvfs::fs(),
            true,
            &project_str,
            vec![
                ("_generated/db.d.ts".into(), "export type DB = {};".into()),
                ("_generated/api.d.ts".into(), "export const api = {};".into()),
                ("_generated/client/index.ts".into(), "export const c = 1;".into()),
            ],
        );
        let roots = root_files(&project_str, &layout, &overlay);
        assert!(roots.contains(&"spacepress.config.ts".to_string()), "{roots:?}");
        assert!(roots.contains(&"schema.ts".to_string()), "{roots:?}");
        assert!(roots.contains(&"src/helper.ts".to_string()), "{roots:?}");
        assert!(roots.contains(&"app/page.tsx".to_string()), "{roots:?}");
        assert!(roots.contains(&"emails/welcome.tsx".to_string()), "{roots:?}");
        assert!(roots.contains(&"_generated/db.d.ts".to_string()), "{roots:?}");
        assert!(roots.contains(&"_generated/api.d.ts".to_string()), "{roots:?}");
        for forbidden in [
            "vite.config.ts",
            "vitest.config.mts",
            "src/content.config.ts",
            "src/browser.ts",
            "public/ignored.ts",
            "target/ignored.ts",
            "browser/index.ts",
            "migrations/001.ts",
            "node_modules/pkg/index.ts",
            ".git/hook.ts",
            "_generated/stale.ts",
            "_generated/client/index.ts",
            "dist/out.ts",
        ] {
            assert!(
                !roots.contains(&forbidden.to_string()),
                "unexpected {forbidden} in {roots:?}"
            );
        }
        for file in &roots {
            assert!(!file.starts_with("./"), "messy './' prefix in root_files: {file}");
        }
        let cfg = config(&layout, &roots, false);
        assert_eq!(cfg["compilerOptions"]["paths"]["#sp/api"][0], "../_generated/api.d.ts");
        assert_eq!(
            cfg["compilerOptions"]["paths"]["#sp/client"][0],
            "../_generated/client/client.d.ts"
        );
        assert_eq!(cfg["compilerOptions"]["rootDirs"], json!(["..", "../_generated/types"]));
        assert_eq!(cfg["compilerOptions"]["jsxImportSource"], "spacepress");
        let islands = config(&layout, &roots, true);
        assert_eq!(
            islands["compilerOptions"]["rootDirs"],
            cfg["compilerOptions"]["rootDirs"]
        );
        assert_eq!(islands["compilerOptions"]["jsxImportSource"], "#sp/check");
        assert!(islands["compilerOptions"]["paths"].get("react").is_none());
    }
}
