//! A side-effect import on a page or layout names a browser entry. Keep it
//! out of the server evaluator, including when compiling a captured project
//! which contains the browser output but no JavaScript dependencies.
use super::{Diag, Result, Span, Stmt, normalize_path};
use crate::layout::Browser;
use std::collections::{BTreeMap, HashMap};
use std::path::Path;

#[derive(Default)]
pub(crate) struct BrowserImports {
    /// Entry names in import order, scoped to the declaring route module.
    pub routes: HashMap<usize, Vec<String>>,
    pub(crate) entries: BTreeMap<String, String>,
    pub metadata: Option<usize>,
}

fn error(span: Span, message: impl Into<String>) -> Diag {
    Diag::new(span, message).code(crate::diag::Code::Import)
}

fn entry_name(file: &str) -> String {
    let stem = file
        .rsplit('/')
        .next()
        .unwrap_or_default()
        .split('.')
        .next()
        .unwrap_or_default();
    let mut name = stem.to_ascii_lowercase();
    name.retain(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == '-' || c == '_');
    if !name.starts_with(|c: char| c.is_ascii_lowercase()) {
        name.insert_str(0, "entry-");
    }
    format!("{}-{}", name, crate::short_hash(file))
}

impl BrowserImports {
    pub(super) fn take(
        &mut self,
        root: &Path,
        path: &Path,
        module: usize,
        body: &mut Vec<Stmt>,
        configured: &Browser,
    ) -> Result<()> {
        let mut removed = Vec::new();
        for (index, stmt) in body.iter().enumerate() {
            let Stmt::Import {
                source,
                specs,
                type_only: false,
                span,
            } = stmt
            else {
                continue;
            };
            if !specs.is_empty()
                || !(source.starts_with("./") || source.starts_with("../"))
                || !(source.ends_with(".client.ts") || source.ends_with(".client.tsx"))
            {
                continue;
            }
            let target = normalize_path(&path.with_file_name(source));
            let relative = target
                .strip_prefix(root)
                .map_err(|_| error(*span, format!("browser import {source} leaves the project")))?;
            let file = relative.to_string_lossy().replace('\\', "/");
            if file.split('/').any(|s| s.starts_with('.') || s == "node_modules") || source.contains('\\') {
                return Err(error(*span, "a browser entry must be a project source file"));
            }
            let declared = match configured {
                Browser::Entries(entries) => entries
                    .iter()
                    .find(|(_, value)| normalize_path(Path::new(value)) == relative),
                Browser::Off => None,
            };
            let name = declared.map_or_else(|| entry_name(&file), |(name, _)| name.clone());
            if let Some(other) = self.entries.insert(name.clone(), file.clone())
                && other != file
            {
                return Err(error(*span, format!("browser entry {name} has conflicting sources")));
            }
            let route = self.routes.entry(module).or_default();
            if !route.contains(&name) {
                route.push(name);
            }
            removed.push(index);
        }
        // `removed` is ascending, so one pass keeps every other statement in order.
        let mut index = 0;
        let mut removed = removed.into_iter().peekable();
        body.retain(|_| {
            let drop = removed.next_if_eq(&index).is_some();
            index += 1;
            !drop
        });
        Ok(())
    }

    pub(super) fn inputs(self) -> Vec<(String, String)> {
        self.entries.into_iter().collect()
    }
}

#[cfg(feature = "cli")]
pub(crate) fn browser_imports(project: &Path) -> std::result::Result<Vec<(String, String)>, Vec<Diag>> {
    super::load_project(project, super::Frontend::Discover).map(|program| program.browser_imports.inputs())
}

pub(crate) fn merge_browser_entries(browser: &mut Browser, imports: &[(String, String)]) -> Result<()> {
    for (name, file) in imports {
        match browser {
            Browser::Off => *browser = Browser::Entries(vec![(name.clone(), file.clone())]),
            Browser::Entries(entries) => {
                if let Some((_, other)) = entries.iter().find(|(key, _)| key == name) {
                    if normalize_path(Path::new(other)) != Path::new(file) {
                        return Err(error(
                            Span::NONE,
                            format!("browser entry {name} has conflicting sources"),
                        ));
                    }
                } else {
                    entries.push((name.clone(), file.clone()));
                }
            }
        }
    }
    Ok(())
}

/// Hosts without a native executable use the same inputs as the CLI. Keep
/// source discovery separate from capture: no generated files exist yet.
pub(crate) fn frontend_plan(
    fs: std::rc::Rc<dyn super::Fs>,
    root: &Path,
) -> std::result::Result<serde_json::Value, Vec<Diag>> {
    let mut program =
        super::load_with_styles(fs.clone(), &root.join(crate::layout::CONFIG), super::Frontend::Discover)?;
    if program.browser_imports.entries.is_empty() {
        return Ok(serde_json::json!({}));
    }
    let enabled = program.browser.on()
        || super::package_names_frontend(&program.project.scoped(&*fs), &program.root).map_err(|d| vec![d])?;
    let islands = super::island_inputs(&program, &program.root)?;
    let react_app = program.react_app.map(crate::layout::ReactApp::name);
    let mut browser = std::mem::take(&mut program.browser);
    let configured = browser.on();
    let imports = std::mem::take(&mut program.browser_imports).inputs();
    merge_browser_entries(&mut browser, &imports).map_err(|d| vec![d])?;
    let Browser::Entries(entries) = browser else {
        unreachable!()
    };
    let entries: BTreeMap<_, _> = entries.into_iter().collect();
    let styles = if enabled {
        super::authored_styles(program)
    } else {
        Vec::new()
    };
    Ok(serde_json::json!({"pageImports":{
        "configured":configured, "entries":entries, "islands":islands, "styles":styles, "reactApp":react_app
    }}))
}
