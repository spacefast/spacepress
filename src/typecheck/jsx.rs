//! Select the JSX declaration and React hooks for the compiler target of the importing file.
//! Delegate all package, project reference, and declaration resolution to TypeScript.
use oxc_allocator::Allocator;
use oxc_ast::ast::Expression;
use oxc_parser::Parser;
use oxc_span::SourceType;
use std::collections::{BTreeMap, btree_map::Entry};
use std::sync::{Arc, Mutex};
use tsrs_core::{CompilerOptions, P, RESOLUTION_MODE_ESM, ResolutionMode, tspath};
use tsrs_module::{
    DefaultResolver, DiagAndArgs, ResolutionData, ResolvedModule, ResolvedProjectReference,
    ResolvedTypeReferenceDirective, Resolver, ResolverOptions,
};

#[derive(Clone, Copy, PartialEq, Eq)]
pub enum BrowserRuntime {
    PageEntry,
    IslandChild,
    React,
    Interactivity,
}

/// The project's code outside the app folder, which reads names by its own `tsconfig.json`.
#[derive(Clone)]
pub(super) struct Outside {
    /// The canonical app folder, ending in `/`.
    pub app: String,
    pub options: P<CompilerOptions>,
    /// Its `jsxImportSource`.
    pub jsx: String,
    /// It imports an image as `{ src, width, height }` (`reactApp: "next"`).
    pub images: bool,
}

impl Outside {
    fn holds(&self, file: &str) -> bool {
        !file.starts_with(&self.app) && !file.contains("/node_modules/") && !file.contains("/.sp/")
    }
}

/// `files` and `names` are the browser components the loader found, by canonical path. `classified` gets the
/// browser files outside the app folder, each with its path as written.
pub(super) fn configure(
    options: &mut tsrs_compiler::ProgramOptions,
    files: BTreeMap<String, BrowserRuntime>,
    names: BTreeMap<String, String>,
    outside: Option<Outside>,
    classified: Arc<Mutex<BTreeMap<String, String>>>,
    case_sensitive: bool,
) {
    options.create_module_resolver = Some(Arc::new(move |opts| {
        let fs = opts.host.fs();
        let own = outside.clone().map(|outside| {
            let mut own = ResolverOptions::new(opts.host, outside.options);
            own.typings_location.clone_from(&opts.typings_location);
            own.project_name.clone_from(&opts.project_name);
            (tsrs_module::new_resolver(own), outside)
        });
        let mut resolver = JsxResolver {
            base: tsrs_module::new_resolver(opts),
            own,
            files: files.clone(),
            case_sensitive,
        };
        let (found, mut names) = classify_dependencies(&resolver, fs, names.clone());
        names.retain(|key, _| resolver.outside(key).is_some());
        *classified.lock().expect("the resolver never panics") = names;
        resolver.files = found;
        Box::new(resolver)
    }));
}

// Files inside the app are also independent TypeScript roots. Classify them
// before parallel resolution can request their JSX runtime ahead of their importer.
// An island can import a component that a PHP page also renders. Keep its native JSX
// contract and supply React's DOM event and ref types for browser use.
fn classify_dependencies(
    resolver: &JsxResolver,
    fs: &dyn tsrs_vfs::FS,
    mut names: BTreeMap<String, String>,
) -> (BTreeMap<String, BrowserRuntime>, BTreeMap<String, String>) {
    let mut files = resolver.files.clone();
    let mut pending: Vec<_> = files
        .iter()
        .filter(|(_, target)| matches!(target, BrowserRuntime::PageEntry | BrowserRuntime::React))
        // Resolving from a folded key changes the casing of relative imports. The
        // second pass would then see two spellings of the same project directory.
        .map(|(path, target)| (names[path].clone(), *target == BrowserRuntime::PageEntry))
        .collect();
    // Visit page entries first so their existing React dependencies keep priority.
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
            let Ok((target, _)) = resolver.resolve_module_name(name, &file, RESOLUTION_MODE_ESM, None) else {
                continue;
            };
            let path = target.resolved_file_name;
            // Linked workspace packages resolve to their real source path even though
            // TypeScript marks the import through node_modules as external.
            if !target.is_resolved() || path.contains("/node_modules/") || tspath::is_declaration_file_name(path) {
                continue;
            }
            let key = super::overlay_key(path, resolver.case_sensitive);
            // Keep explicit component runtimes and visit each dependency only once, including cycles.
            if let Entry::Vacant(vacant) = files.entry(key) {
                pending.push((path.to_string(), entry));
                names.insert(vacant.key().clone(), path.to_string());
                let runtime = if entry || resolver.outside(vacant.key()).is_some() {
                    BrowserRuntime::React
                } else {
                    BrowserRuntime::IslandChild
                };
                vacant.insert(runtime);
            }
        }
    }
    (files, names)
}

struct JsxResolver {
    base: DefaultResolver<'static>,
    /// Resolves what files outside the app folder import, when the project has its own settings for them.
    own: Option<(DefaultResolver<'static>, Outside)>,
    files: BTreeMap<String, BrowserRuntime>,
    case_sensitive: bool,
}

fn is_image(name: &str) -> bool {
    let name = name.to_ascii_lowercase();
    ["png", "jpg", "jpeg", "gif", "webp", "avif", "svg", "ico", "bmp"]
        .iter()
        .any(|ext| name.strip_suffix(ext).is_some_and(|stem| stem.ends_with('.')))
}

impl JsxResolver {
    fn outside(&self, file: &str) -> Option<(&DefaultResolver<'static>, &Outside)> {
        let (resolver, outside) = self.own.as_ref()?;
        outside
            .holds(&super::overlay_key(file, self.case_sensitive))
            .then_some((resolver, outside))
    }
}

impl Resolver for JsxResolver {
    fn resolve_module_name(
        &self,
        name: &str,
        file: &str,
        mode: ResolutionMode,
        reference: Option<&dyn ResolvedProjectReference>,
    ) -> Result<(P<ResolvedModule>, Vec<DiagAndArgs>), String> {
        let outside = self.outside(file);
        let resolver = outside.map_or(&self.base, |(resolver, _)| resolver);
        let source;
        let runtime = || self.files.get(&super::overlay_key(file, self.case_sensitive));
        // Only the checker's implicit JSX import is dispatched. Explicit imports of
        // either public JSX runtime retain their declared meaning.
        let name = match name {
            "#sp/check/jsx-runtime" if matches!(runtime(), Some(BrowserRuntime::React | BrowserRuntime::PageEntry)) => {
                source = format!("{}/jsx-runtime", outside.map_or("react", |(_, own)| own.jsx.as_str()));
                &source
            }
            "#sp/check/jsx-runtime" if runtime() == Some(&BrowserRuntime::IslandChild) => "#sp/check/island-child",
            "#sp/check/jsx-runtime" => "spacepress/jsx-runtime",
            _ if outside.is_some_and(|(_, own)| own.images) && is_image(name) => "spacepress/image-object",
            "react" if runtime() == Some(&BrowserRuntime::Interactivity) => "spacepress/react-shim",
            _ => name,
        };
        resolver.resolve_module_name(name, file, mode, reference)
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
