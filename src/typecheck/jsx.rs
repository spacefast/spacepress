//! Select the JSX declaration and React hooks for the compiler target of the importing file.
//! Delegate all package, project reference, and declaration resolution to TypeScript.
use oxc_allocator::Allocator;
use oxc_ast::ast::Expression;
use oxc_parser::Parser;
use oxc_span::SourceType;
use std::collections::{BTreeMap, BTreeSet, btree_map::Entry};
use std::sync::{Arc, Mutex};

use super::react_tree::{Refusal, refusals};
use tsrs_core::{P, RESOLUTION_MODE_ESM, ResolutionMode, tspath};
use tsrs_module::{
    DefaultResolver, DiagAndArgs, ResolutionData, ResolvedModule, ResolvedProjectReference,
    ResolvedTypeReferenceDirective, Resolver,
};

#[derive(Clone, Copy, PartialEq, Eq)]
pub enum BrowserRuntime {
    PageEntry,
    React,
    Interactivity,
    /// PHP renders it. A React island can render it too.
    Php,
}

pub(super) fn configure(
    options: &mut tsrs_compiler::ProgramOptions,
    files: BTreeMap<String, BrowserRuntime>,
    islands: Vec<String>,
    refused: Arc<Mutex<BTreeSet<Refusal>>>,
    case_sensitive: bool,
) {
    options.create_module_resolver = Some(Arc::new(move |opts| {
        let fs = opts.host.fs();
        let base = tsrs_module::new_resolver(opts);
        let mut files = files.clone();
        *refused.lock().expect("the resolver never panics") = refusals(
            islands.clone(),
            |name, file| project_file(&base, name, file),
            |path| fs.read_file(path),
            |path| files.get(&super::overlay_key(path, case_sensitive)) == Some(&BrowserRuntime::Php),
        );
        classify_dependencies(&mut files, &base, fs, case_sensitive);
        Box::new(JsxResolver {
            base,
            files,
            case_sensitive,
        })
    }));
}

/// The file of the project's own code that `name` means in `file`. A linked workspace package resolves to its own
/// folder, and is the project's code.
fn project_file(resolver: &dyn Resolver, name: &str, file: &str) -> Option<String> {
    let (target, _) = resolver
        .resolve_module_name(name, file, RESOLUTION_MODE_ESM, None)
        .ok()?;
    let path = target.resolved_file_name;
    let own = target.is_resolved() && !path.contains("/node_modules/") && !tspath::is_declaration_file_name(path);
    own.then(|| path.to_string())
}

// Files inside the app are also independent TypeScript roots. Classify them
// before parallel resolution can request their JSX runtime ahead of their importer.
// What a React component imports is React too, unless PHP compiles that file: it then
// keeps PHP's JSX, whose elements React accepts.
fn classify_dependencies(
    files: &mut BTreeMap<String, BrowserRuntime>,
    resolver: &dyn Resolver,
    fs: &dyn tsrs_vfs::FS,
    case_sensitive: bool,
) {
    let mut pending: Vec<_> = files
        .iter()
        .filter(|(_, target)| matches!(target, BrowserRuntime::PageEntry | BrowserRuntime::React))
        .map(|(path, target)| (path.clone(), *target == BrowserRuntime::PageEntry))
        .collect();
    // Page entries first: what they import is React wherever it is.
    pending.sort_by_key(|(_, entry)| *entry);
    while let Some((file, entry)) = pending.pop() {
        let Ok(kind) = SourceType::from_path(&file) else {
            continue;
        };
        let Some(source) = fs.read_file(&file) else { continue };
        let arena = Allocator::default();
        let record = Parser::new(&arena, &source, kind).parse().module_record;
        let imports = record
            .requested_modules
            .iter()
            .filter(|(_, requests)| requests.iter().any(|request| !request.is_type))
            .map(|(name, _)| name.as_str());
        let lazy = record.dynamic_imports.iter().filter_map(|import| {
            let argument = import.module_request.source_text(&source);
            match Parser::new(&arena, argument, kind)
                .parse_expression()
                .ok()?
                .get_inner_expression()
            {
                Expression::StringLiteral(literal) => literal.value.as_str(),
                Expression::TemplateLiteral(template) => template.single_quasi()?.as_str(),
                _ => None,
            }
        });
        for name in imports.chain(lazy) {
            let Some(path) = project_file(resolver, name, &file) else {
                continue;
            };
            let key = super::overlay_key(&path, case_sensitive);
            // Keep the compiler's choice and visit each dependency only once, including cycles.
            match files.entry(key) {
                Entry::Vacant(vacant) => {
                    vacant.insert(BrowserRuntime::React);
                }
                Entry::Occupied(mut found) if entry && *found.get() == BrowserRuntime::Php => {
                    found.insert(BrowserRuntime::React);
                }
                Entry::Occupied(_) => continue,
            }
            pending.push((path, entry));
        }
    }
}

struct JsxResolver {
    base: DefaultResolver<'static>,
    files: BTreeMap<String, BrowserRuntime>,
    case_sensitive: bool,
}

impl Resolver for JsxResolver {
    fn resolve_module_name(
        &self,
        name: &str,
        file: &str,
        mode: ResolutionMode,
        reference: Option<&dyn ResolvedProjectReference>,
    ) -> Result<(P<ResolvedModule>, Vec<DiagAndArgs>), String> {
        let runtime = || self.files.get(&super::overlay_key(file, self.case_sensitive));
        // Only the checker's implicit JSX import is dispatched. Explicit imports of
        // either public JSX runtime retain their declared meaning.
        let name = match name {
            "#sp/check/jsx-runtime" if matches!(runtime(), Some(BrowserRuntime::React | BrowserRuntime::PageEntry)) => {
                "react/jsx-runtime"
            }
            "#sp/check/jsx-runtime" => "spacepress/jsx-runtime",
            "react" if runtime() == Some(&BrowserRuntime::Interactivity) => "spacepress/react-shim",
            _ => name,
        };
        self.base.resolve_module_name(name, file, mode, reference)
    }
    fn resolve_module_name_from_directory(
        &self,
        name: &str,
        directory: &str,
        mode: ResolutionMode,
    ) -> Result<(P<ResolvedModule>, Vec<DiagAndArgs>), String> {
        self.base.resolve_module_name_from_directory(name, directory, mode)
    }
    fn resolve_type_reference_directive(
        &self,
        name: &str,
        file: &str,
        mode: ResolutionMode,
        reference: Option<&dyn ResolvedProjectReference>,
    ) -> (P<ResolvedTypeReferenceDirective>, Vec<DiagAndArgs>) {
        self.base.resolve_type_reference_directive(name, file, mode, reference)
    }
    fn get_resolution_data(&self) -> P<ResolutionData> {
        self.base.get_resolution_data()
    }
}
