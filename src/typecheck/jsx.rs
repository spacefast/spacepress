//! Select the JSX declaration and React hooks for the compiler target of the importing file.
//! Delegate all package, project reference, and declaration resolution to TypeScript.
use std::collections::BTreeMap;
use std::sync::Arc;
use tsrs_core::{P, ResolutionMode};
use tsrs_module::{
    DefaultResolver, DiagAndArgs, ResolutionData, ResolvedModule, ResolvedProjectReference,
    ResolvedTypeReferenceDirective, Resolver,
};

#[derive(Clone, Copy, PartialEq, Eq)]
pub enum BrowserRuntime {
    React,
    Interactivity,
}

pub(super) fn configure(
    options: &mut tsrs_compiler::ProgramOptions,
    files: BTreeMap<String, BrowserRuntime>,
    case_sensitive: bool,
) {
    let files = Arc::new(files);
    options.create_module_resolver = Some(Arc::new(move |opts| {
        Box::new(JsxResolver {
            base: tsrs_module::new_resolver(opts),
            files: Arc::clone(&files),
            case_sensitive,
        })
    }));
}

struct JsxResolver {
    base: DefaultResolver<'static>,
    files: Arc<BTreeMap<String, BrowserRuntime>>,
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
            "#sp/check/jsx-runtime" if runtime() == Some(&BrowserRuntime::React) => "react/jsx-runtime",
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
