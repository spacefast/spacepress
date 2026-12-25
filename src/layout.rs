//! Where a project's files live (docs/spec/spec.md §1). Paths are relative to the directory that
//! holds `spacepress.config.ts`; every reader and writer takes them from here.
//!
//! By default the SpacePress app directory is `sp/`, and projects can customize it via
//! `defineConfig({ dir: "..." })` in `spacepress.config.ts` so SpacePress coexists cleanly in repos
//! that already host another app at the root.
//!
//! - `<dir>/_generated/` holds committed migrations and locks alongside local outputs that
//!   `spacepress generate` recreates from a checkout.
//! - `<dir>/dist/` is written by `spacepress build` and ignored by git: the deployable output.

use crate::diag::{self, Code, Diag, Result, Span};
use oxc_allocator::Allocator;
use oxc_ast::ast::{
    BindingPattern, ExportDefaultDeclarationKind, Expression, ObjectExpression, ObjectPropertyKind, PropertyKey,
    Statement,
};
use oxc_parser::{ParseOptions, Parser};
use oxc_span::{GetSpan, SourceType};
use std::path::{Path, PathBuf};

/// The config at the project root: the entry every module is reached from.
pub const CONFIG: &str = "spacepress.config.ts";
/// Default SpacePress app root directory.
pub const ROOT: &str = "sp";
/// Default generated directory (`sp/_generated`).
pub const GENERATED: &str = "sp/_generated";
/// Default typed client output directory.
pub const CLIENT: &str = "sp/_generated/client";

/// Resolved project directory layout for a SpacePress app, parameterized by `defineConfig({ dir })`
/// (default `"sp"`).
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Layout {
    /// Relative path of the SpacePress app directory (e.g. `"sp"`, `"cms"`, `"src/sp"`, or `"."`
    /// for project root).
    pub root: String,
}

impl Default for Layout {
    fn default() -> Self {
        Self { root: ROOT.to_string() }
    }
}

impl Layout {
    pub fn new(dir: impl Into<String>) -> Result<Self> {
        validate_dir(&dir.into(), Span::NONE).map(|root| Self { root })
    }

    /// Reads `defineConfig({ dir })` from `spacepress.config.ts` on disk (defaults to `"sp"` if
    /// unset or if the file does not exist).
    pub fn from_project(project: &Path) -> Result<Self> {
        let entry = project.join(CONFIG);
        let disk = crate::loader::Disk;
        let root = match crate::project_root::ProjectRoot::new(&disk, project) {
            Ok(root) => root,
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => return Ok(Self::default()),
            Err(e) => return Err(Diag::new(Span::NONE, e.to_string()).code(Code::Import)),
        };
        Self::from_fs(&root.scoped(&disk), &entry)
    }

    /// Reads `defineConfig({ dir })` from a `spacepress.config.ts` source string through the given
    /// [`crate::loader::Fs`].
    pub fn from_fs(fs: &dyn crate::loader::Fs, entry: &Path) -> Result<Self> {
        match read_config(fs, entry)? {
            Some(source) => Self::from_config_source(entry, &source),
            None => Ok(Self::default()),
        }
    }

    /// Extracts a static `dir` option from `spacepress.config.ts` before module discovery runs.
    pub fn from_config_source(path: &Path, source: &str) -> Result<Self> {
        with_config_object(path, source, |obj, span_of| Self::from_config_object(obj, span_of))
            .map(Option::unwrap_or_default)
    }

    fn from_config_object(obj: &ObjectExpression<'_>, span_of: &dyn Fn(oxc_span::Span) -> Span) -> Result<Self> {
        let shape = |span| {
            Diag::new(
                span_of(span),
                "`dir` in defineConfig() must be a static string literal (e.g. \"sp\", \"cms\", or \".\")",
            )
            .help("set `dir` directly to a relative path string so SpacePress knows which folder to scan")
            .code(Code::Schema)
        };
        let Some(prop) = obj.properties.iter().find(|prop| has_config_key(prop, "dir")) else {
            return Ok(Self::default());
        };
        let property = prop.as_property().ok_or_else(|| shape(prop.span()))?;
        let (raw, span) = match unwrap_expr(&property.value) {
            Expression::Identifier(id) if id.name == "undefined" => return Ok(Self::default()),
            Expression::StringLiteral(lit) => (lit.value.as_str().unwrap_or(""), lit.span()),
            Expression::TemplateLiteral(tpl) if tpl.expressions.is_empty() => {
                let raw = tpl
                    .quasis
                    .first()
                    .and_then(|q| q.value.cooked.as_ref().and_then(|s| s.as_str()))
                    .unwrap_or("");
                (raw, tpl.span())
            }
            other => return Err(shape(other.span())),
        };
        validate_dir(raw, Span::NONE)
            .map(|root| Self { root })
            .map_err(|d| Diag {
                span: span_of(span),
                ..d
            })
    }

    pub fn root(&self) -> &str {
        &self.root
    }

    pub fn is_default(&self) -> bool {
        self.root == ROOT
    }

    pub fn is_root(&self) -> bool {
        self.root == "."
    }

    pub fn rel(&self, sub: &str) -> String {
        if sub.is_empty() {
            self.root.clone()
        } else if self.is_root() {
            sub.to_string()
        } else {
            format!("{}/{sub}", self.root)
        }
    }

    pub fn generated(&self) -> String {
        self.rel("_generated")
    }

    pub fn migrations(&self) -> String {
        self.rel("_generated/migrations")
    }

    pub fn old_ledger(&self) -> String {
        self.rel("migrations")
    }

    pub fn db_types(&self) -> String {
        self.rel("_generated/db.d.ts")
    }

    pub fn routes_types(&self) -> String {
        self.rel("_generated/routes.d.ts")
    }

    pub fn route_types_dir(&self) -> String {
        self.rel("_generated/types")
    }

    pub fn api_js(&self) -> String {
        self.rel("_generated/api.js")
    }

    pub fn api_types(&self) -> String {
        self.rel("_generated/api.d.ts")
    }

    pub fn client(&self) -> String {
        self.rel("_generated/client")
    }

    pub fn openapi(&self) -> String {
        self.rel("_generated/openapi.json")
    }

    pub fn wp_plugins_lock(&self) -> String {
        self.rel("_generated/wp-plugins.lock.json")
    }

    pub fn plugins_lock(&self) -> String {
        self.rel("_generated/plugins.lock.json")
    }

    pub fn abilities_lock(&self) -> String {
        self.rel("_generated/abilities.json")
    }

    pub fn runtime_schema_lock(&self) -> String {
        self.rel("_generated/runtime-schema.json")
    }

    pub fn theme_tokens(&self) -> String {
        self.rel("_generated/theme.css")
    }

    /// `defineConfig({ style })`'s host token sheet (`crate::theme::host_css`).
    pub fn theme_host_tokens(&self) -> String {
        self.rel("_generated/theme-tokens.css")
    }

    pub fn frontend_styles(&self) -> String {
        self.rel("_generated/frontend-styles.json")
    }

    pub fn react_islands(&self) -> String {
        self.rel("_generated/react-islands.json")
    }

    pub fn wp_hooks(&self) -> String {
        self.rel("wp-hooks")
    }

    pub fn components(&self) -> String {
        self.rel("components")
    }

    pub fn app(&self) -> String {
        self.rel("app")
    }

    pub fn dist(&self) -> String {
        self.rel("dist")
    }

    pub fn wp_content(&self) -> String {
        self.rel("dist/wp-content")
    }

    pub fn static_out(&self) -> String {
        self.rel("dist/static")
    }

    pub fn astro_content_module(&self) -> String {
        self.rel("_astro_content.ts")
    }

    pub fn root_path(&self, project: &Path) -> PathBuf {
        if self.is_root() {
            project.to_path_buf()
        } else {
            project.join(&self.root)
        }
    }

    pub fn is_under_root(&self, normalized_rel: &str) -> bool {
        if self.is_root() {
            let trimmed = normalized_rel.trim_start_matches("./");
            if trimmed.is_empty()
                || trimmed.starts_with('/')
                || trimmed.contains('\\')
                || trimmed.as_bytes().get(1) == Some(&b':')
            {
                return false;
            }
            let mut parts = trimmed.split('/');
            let Some(first) = parts.next() else {
                return false;
            };
            if first.is_empty()
                || first.starts_with('.')
                || matches!(first, "public" | "emails" | "node_modules" | "dist")
            {
                return false;
            }
            !parts.any(|part| part.is_empty() || part == "." || part == "..")
        } else {
            normalized_rel
                .strip_prefix(&self.root)
                .is_some_and(|rest| rest.starts_with('/'))
        }
    }

    pub fn is_under_generated(&self, normalized_rel: &str) -> bool {
        let gen_prefix = format!("{}/", self.generated());
        normalized_rel.starts_with(&gen_prefix)
    }
}

/// `defineConfig({ browser })`, read before module discovery like `dir`: whether the bundled
/// frontend build (Vite and Tailwind, shipped with the compiler) builds this project's browser
/// entries and authored stylesheets. `true` builds `browser/index.ts`; an object names entries
/// (`{ site: "browser/site.tsx" }`). Absent or `false`: off, unless an older project still names
/// `@spacepress/frontend` in its package.json.
#[derive(Debug, Clone, PartialEq, Eq, Default)]
pub enum Browser {
    #[default]
    Off,
    /// The entries to build, by name, in source order.
    Entries(Vec<(String, String)>),
}

/// The default browser entry, `browser: true`.
pub const BROWSER_ENTRY: &str = "browser/index.ts";

impl Browser {
    pub fn on(&self) -> bool {
        matches!(self, Browser::Entries(_))
    }

    /// Project-relative entry files configured under `defineConfig({ browser })` so root-dir
    /// (`dir: "."`) server discovery and typechecking skip those exact browser entrypoints without
    /// hiding sibling server modules in the same folder.
    pub fn excluded_root_files(&self) -> Vec<String> {
        let Self::Entries(entries) = self else {
            return Vec::new();
        };
        let mut files = Vec::new();
        for (_, raw) in entries {
            let norm = raw.replace('\\', "/");
            let norm = norm.trim_start_matches("./");
            if !norm.is_empty() {
                files.push(norm.to_string());
            }
        }
        files
    }

    pub fn from_fs(fs: &dyn crate::loader::Fs, entry: &Path) -> Result<Self> {
        match read_config(fs, entry)? {
            Some(source) => Self::from_config_source(entry, &source),
            None => Ok(Self::Off),
        }
    }

    pub fn from_config_source(path: &Path, source: &str) -> Result<Self> {
        with_config_object(path, source, |obj, span_of| Self::from_config_object(obj, span_of))
            .map(Option::unwrap_or_default)
    }

    fn from_config_object(obj: &ObjectExpression<'_>, span_of: &dyn Fn(oxc_span::Span) -> Span) -> Result<Self> {
        let shape = |span: oxc_span::Span| {
            Diag::new(
                span_of(span),
                "`browser` in defineConfig() must be `true`, `false`, or an object of entry names to project-relative files, written out literally",
            )
            .help("write `browser: true` for browser/index.ts, or `browser: { site: \"browser/site.tsx\" }`")
            .code(Code::Schema)
        };
        for prop in &obj.properties {
            if !has_config_key(prop, "browser") {
                continue;
            }
            let property = prop.as_property().ok_or_else(|| shape(prop.span()))?;
            return match unwrap_expr(&property.value) {
                Expression::BooleanLiteral(b) if b.value => {
                    Ok(Self::Entries(vec![("main".into(), BROWSER_ENTRY.into())]))
                }
                Expression::BooleanLiteral(_) => Ok(Self::Off),
                Expression::Identifier(id) if id.name == "undefined" => Ok(Self::Off),
                Expression::ObjectExpression(entries) => {
                    let mut out = Vec::new();
                    for entry in &entries.properties {
                        let ObjectPropertyKind::ObjectProperty(entry) = entry else {
                            return Err(shape(entry.span()));
                        };
                        let name = match &entry.key {
                            PropertyKey::StaticIdentifier(id) => id.name.to_string(),
                            PropertyKey::StaticStringLiteral(s) | PropertyKey::StringLiteral(s) => {
                                s.value.as_str().unwrap_or("").to_string()
                            }
                            _ => return Err(shape(entry.span())),
                        };
                        let Expression::StringLiteral(file) = unwrap_expr(&entry.value) else {
                            return Err(shape(entry.value.span()));
                        };
                        let valid = name.starts_with(|c: char| c.is_ascii_lowercase())
                            && name
                                .chars()
                                .all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == '_' || c == '-');
                        let file = file.value.as_str().unwrap_or("").to_string();
                        let bad_file = file.is_empty()
                            || file.starts_with('/')
                            || file.starts_with('\\')
                            || file.as_bytes().get(1) == Some(&b':')
                            || file.split(['/', '\\']).any(|part| part == "..");
                        if !valid || bad_file {
                            return Err(Diag::new(
                                span_of(entry.span()),
                                format!("browser entry `{name}`: \"{file}\" must be a lowercase name and a file inside the project"),
                            )
                            .help("e.g. `browser: { site: \"browser/site.tsx\" }`")
                            .code(Code::Schema));
                        }
                        if out.iter().any(|(existing, _)| existing == &name) {
                            return Err(Diag::new(
                                span_of(entry.span()),
                                format!("duplicate browser entry `{name}` in defineConfig()"),
                            )
                            .help("give each browser entry a unique name")
                            .code(Code::Schema));
                        }
                        out.push((name, file));
                    }
                    if out.is_empty() {
                        return Err(shape(entries.span()));
                    }
                    Ok(Self::Entries(out))
                }
                other => Err(shape(other.span())),
            };
        }
        Ok(Self::Off)
    }
}

/// `defineConfig({ reactApp })`: the React code outside the app folder was written for another framework.
/// `create-spacepress --import` sets it. That code then keeps the names and the strictness of the project's
/// own `tsconfig.json`, and what an imported image is. Without it nothing outside is read differently.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ReactApp {
    /// An imported image is `{ src, width, height }`.
    Next,
    /// An imported image is its address.
    Vite,
}

impl ReactApp {
    /// How the config and [`ReactApp::ENV`] write it.
    pub fn name(self) -> &'static str {
        match self {
            Self::Next => "next",
            Self::Vite => "vite",
        }
    }

    /// Tells the browser build (packages/frontend/src/project-names.mjs), which never reads the config itself.
    pub const ENV: &str = "SP_FRONTEND_REACT_APP";

    pub fn from_fs(fs: &dyn crate::loader::Fs, entry: &Path) -> Result<Option<Self>> {
        match read_config(fs, entry)? {
            Some(source) => with_config_object(entry, &source, Self::from_config_object).map(Option::flatten),
            None => Ok(None),
        }
    }

    fn from_config_object(
        obj: &ObjectExpression<'_>,
        span_of: &dyn Fn(oxc_span::Span) -> Span,
    ) -> Result<Option<Self>> {
        let Some(prop) = obj.properties.iter().find(|prop| has_config_key(prop, "reactApp")) else {
            return Ok(None);
        };
        match prop.as_property().map(|property| unwrap_expr(&property.value)) {
            Some(Expression::Identifier(id)) if id.name == "undefined" => return Ok(None),
            Some(Expression::StringLiteral(text)) => match text.value.as_str() {
                Some("next") => return Ok(Some(Self::Next)),
                Some("vite") => return Ok(Some(Self::Vite)),
                _ => {}
            },
            _ => {}
        }
        Err(Self::refused(span_of(prop.span())))
    }

    pub fn refused(span: Span) -> Diag {
        Diag::new(
            span,
            "`reactApp` in defineConfig() must be \"next\" or \"vite\", written out literally",
        )
        .help("remove it unless this app was imported from one of them")
        .code(Code::Schema)
    }
}

/// `defineConfig({ dir })`, `defineConfig({ browser })` and `defineConfig({ reactApp })` from one parse of the
/// config at `entry`. Each is what [`Layout::from_fs`], [`Browser::from_fs`] and [`ReactApp::from_fs`] answer, with
/// a `dir` error reported first.
pub fn config_options(fs: &dyn crate::loader::Fs, entry: &Path) -> Result<(Layout, Browser, Option<ReactApp>)> {
    let Some(source) = read_config(fs, entry)? else {
        return Ok(Default::default());
    };
    with_config_object(entry, &source, |obj, span_of| {
        Ok((
            Layout::from_config_object(obj, span_of)?,
            Browser::from_config_object(obj, span_of)?,
            ReactApp::from_config_object(obj, span_of)?,
        ))
    })
    .map(Option::unwrap_or_default)
}

/// The config's source, or `None` when there is no config.
fn read_config(fs: &dyn crate::loader::Fs, entry: &Path) -> Result<Option<String>> {
    match fs.read_to_string(entry) {
        Ok(source) => Ok(Some(source)),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(None),
        Err(e) => Err(Diag::new(Span::NONE, format!("can't read {}: {e}", entry.display())).code(Code::Import)),
    }
}

/// Parses `source` and hands its `defineConfig({ ... })` object to `read`, with a mapping from oxc
/// spans to diagnostic spans. The source is registered for diagnostics only when a span is asked
/// for. `None` when the config doesn't parse (the main loader reports syntax errors with full
/// diagnostics) or exports no literal config object.
fn with_config_object<T>(
    path: &Path,
    source: &str,
    read: impl FnOnce(&ObjectExpression<'_>, &dyn Fn(oxc_span::Span) -> Span) -> Result<T>,
) -> Result<Option<T>> {
    let allocator = Allocator::default();
    let source_type = SourceType::from_path(path).unwrap_or_else(|_| SourceType::ts());
    let parsed = Parser::new(&allocator, source, source_type)
        .with_options(ParseOptions {
            parse_regular_expression: true,
            ..ParseOptions::default()
        })
        .parse();
    if !parsed.diagnostics.is_empty() {
        return Ok(None);
    }
    let Some(Expression::ObjectExpression(obj)) = find_default_config_object(&parsed.program.body) else {
        return Ok(None);
    };
    let file = std::cell::OnceCell::new();
    let span_of = |s: oxc_span::Span| Span {
        file: *file.get_or_init(|| diag::register_file(path, source)),
        start: s.start,
        end: s.end,
    };
    read(obj, &span_of).map(Some)
}

/// Validates `defineConfig({ dir })`: `"."` (project root) or a clean relative path with forward
/// slashes, no traversal, no dot-directories, and not colliding with reserved root directories
/// (`node_modules`, `public`, `emails`).
pub fn validate_dir(raw: &str, span: Span) -> Result<String> {
    let trimmed = raw.trim();
    if trimmed.is_empty() || trimmed != raw {
        return Err(Diag::new(
            span,
            format!("invalid `dir` {raw:?}: must be a non-empty relative path"),
        )
        .help("use a relative folder name like \"sp\", \"cms\", \"src/sp\", or \".\"")
        .code(Code::Schema));
    }
    if raw == "." {
        return Ok(".".to_string());
    }
    if raw.starts_with('/') || raw.ends_with('/') || raw.contains('\\') || raw.contains('\0') {
        return Err(Diag::new(
            span,
            format!("invalid `dir` \"{raw}\": use a relative path without leading/trailing slashes or backslashes"),
        )
        .help("write `dir: \"cms\"`, `dir: \"src/sp\"`, or `dir: \".\"`")
        .code(Code::Schema));
    }
    let segments: Vec<&str> = raw.split('/').collect();
    if segments.iter().any(|s| s.is_empty() || *s == "." || *s == "..") {
        return Err(Diag::new(
            span,
            format!("invalid `dir` \"{raw}\": cannot contain `.` or `..` or empty segments"),
        )
        .help("write a clean relative path inside the project, e.g. \"sp\", \"src/sp\", or \".\"")
        .code(Code::Schema));
    }
    if segments.iter().any(|s| s.starts_with('.') || *s == "node_modules") {
        return Err(Diag::new(
            span,
            format!("invalid `dir` \"{raw}\": cannot use dot-prefixed folders or node_modules"),
        )
        .help("choose a regular project directory like \"sp\" or \"cms\"")
        .code(Code::Schema));
    }
    if matches!(segments[0], "public" | "emails") {
        return Err(Diag::new(
            span,
            format!(
                "invalid `dir` \"{raw}\": `{}` is reserved by SpacePress at the project root",
                segments[0]
            ),
        )
        .help("choose another folder name like \"sp\" or \"cms\"")
        .code(Code::Schema));
    }
    Ok(raw.to_string())
}

// Match methods too, so a non-literal option gets a diagnostic instead of silently defaulting.
fn has_config_key(prop: &ObjectPropertyKind<'_>, name: &str) -> bool {
    match prop.key() {
        Some(PropertyKey::StaticIdentifier(id)) => id.name == name,
        Some(PropertyKey::StaticStringLiteral(s) | PropertyKey::StringLiteral(s)) => s.value == name,
        _ => false,
    }
}

fn unwrap_expr<'a>(mut expr: &'a Expression<'a>) -> &'a Expression<'a> {
    loop {
        match expr {
            Expression::ParenthesizedExpression(p) => expr = &p.expression,
            Expression::TSAsExpression(e) => expr = &e.expression,
            Expression::TSSatisfiesExpression(e) => expr = &e.expression,
            Expression::TSNonNullExpression(e) => expr = &e.expression,
            _ => return expr,
        }
    }
}

fn unwrap_define_config<'a>(expr: &'a Expression<'a>) -> &'a Expression<'a> {
    let expr = unwrap_expr(expr);
    if let Expression::CallExpression(call) = expr
        && let Expression::Identifier(id) = unwrap_expr(&call.callee)
        && id.name == "defineConfig"
        && let Some(first) = call.arguments.first()
        && let Some(arg_expr) = first.as_expression()
    {
        return unwrap_expr(arg_expr);
    }
    expr
}

fn find_default_config_object<'a>(body: &'a [Statement<'a>]) -> Option<&'a Expression<'a>> {
    for stmt in body {
        let Statement::ExportDefaultDeclaration(decl) = stmt else {
            continue;
        };
        let Some(expr) = (match &decl.declaration {
            ExportDefaultDeclarationKind::FunctionDeclaration(_)
            | ExportDefaultDeclarationKind::ClassDeclaration(_)
            | ExportDefaultDeclarationKind::TSInterfaceDeclaration(_) => None,
            _ => decl.declaration.as_expression(),
        }) else {
            continue;
        };
        let unwrapped = unwrap_define_config(expr);
        if matches!(unwrapped, Expression::ObjectExpression(_)) {
            return Some(unwrapped);
        }
        if let Expression::Identifier(ident) = unwrapped {
            // Look up `const config = defineConfig({ ... }); export default config;`
            for s in body {
                if let Statement::VariableDeclaration(var) = s {
                    for d in &var.declarations {
                        if let BindingPattern::BindingIdentifier(id) = &d.id
                            && id.name == ident.name
                            && let Some(init) = &d.init
                        {
                            let target = unwrap_define_config(init);
                            if matches!(target, Expression::ObjectExpression(_)) {
                                return Some(target);
                            }
                        }
                    }
                }
            }
        }
    }
    None
}

/// Committed files a live checkout may still have at their place before `sp/_generated/`: (old,
/// new, what goes wrong if it is left there). Refuse these paths before loading sources so stale generated files cannot be used.
const OLD_IN_CHECKOUT: &[(&str, &str, &str)] = &[
    (
        "sp/plugins.lock.json",
        "sp/_generated/plugins.lock.json",
        "its grants would be ignored and a new lock written that grants everything the plugins use",
    ),
    (
        "sp/wp-plugins.lock.json",
        "sp/_generated/wp-plugins.lock.json",
        "the plugins it pins would be resolved again",
    ),
    (
        "sp/abilities.json",
        "sp/_generated/abilities.json",
        "the abilities it locks would be unknown",
    ),
    (
        "sp/client",
        "sp/_generated/client",
        "its files would load as app code from sp/",
    ),
    (
        "spacepress.gen.ts",
        "sp/_generated/db.d.ts",
        "editors would read the old registration",
    ),
];

/// Every committed file a checkout still keeps at its place from before `sp/_generated/`, in one
/// (message, help): the message names each file and what goes wrong if it stays, and the help is
/// one command that moves them all. Callers refuse to build: see [`OLD_IN_CHECKOUT`].
pub fn old_in_checkout_for(
    exists: impl Fn(&std::path::Path) -> bool,
    project: &std::path::Path,
    layout: &Layout,
) -> Option<(String, String)> {
    let entries: Vec<(String, String, &str)> = if layout.is_default() {
        OLD_IN_CHECKOUT
            .iter()
            .map(|(old, new, why)| ((*old).to_string(), (*new).to_string(), *why))
            .collect()
    } else {
        vec![(
            "spacepress.gen.ts".to_string(),
            layout.db_types(),
            "editors would read the old registration",
        )]
    };
    let found: Vec<_> = entries.iter().filter(|(old, ..)| exists(&project.join(old))).collect();
    if found.is_empty() {
        return None;
    }
    let lines: Vec<String> = found
        .iter()
        .map(|(old, new, why)| format!("{old} moved to {new}; left where it is, {why}"))
        .collect();
    let message = match lines.as_slice() {
        [one] => one.clone(),
        many => format!(
            "{} files are from before {}/:\n  - {}",
            many.len(),
            layout.generated(),
            many.join("\n  - ")
        ),
    };
    let mut parents: Vec<String> = found
        .iter()
        .map(|(_, new, _)| {
            std::path::Path::new(new)
                .parent()
                .expect("under _generated")
                .display()
                .to_string()
        })
        .collect();
    parents.dedup();
    let moves: Vec<String> = found
        .iter()
        .map(|(old, new, _)| format!("git mv {old} {new}"))
        .collect();
    let help = format!(
        "move {} with `mkdir -p {} && {}`, then build again",
        if found.len() == 1 { "it" } else { "them" },
        parents.join(" "),
        moves.join(" && ")
    );
    Some((message, help))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn config_methods_cannot_supply_literal_options() {
        let path = Path::new(CONFIG);
        let source = "export default defineConfig({ dir() { return 'cms'; }, browser() { return true; } });";
        let dir = Layout::from_config_source(path, source).unwrap_err();
        assert!(
            dir.message
                .contains("`dir` in defineConfig() must be a static string literal")
        );
        let browser = Browser::from_config_source(path, source).unwrap_err();
        assert!(browser.message.contains("`browser` in defineConfig() must be"));
    }

    #[test]
    fn validate_dir_accepts_root_and_clean_relative_paths() {
        for valid in [".", "sp", "cms", "src/sp", "apps/blog-cms"] {
            assert_eq!(validate_dir(valid, Span::NONE).unwrap(), valid);
        }
    }

    #[test]
    fn validate_dir_rejects_traversal_slashes_dots_and_reserved_roots() {
        for invalid in [
            "",
            " ",
            " . ",
            "..",
            "../sp",
            "sp/..",
            "./foo",
            "foo/.",
            "./.",
            "./",
            "/.",
            "/sp",
            "sp/",
            "a//b",
            r"a\b",
            ".sp",
            ".hidden",
            "foo/.bar",
            "node_modules",
            "foo/node_modules",
            "public",
            "public/sub",
            "emails",
            "emails/sub",
        ] {
            assert!(
                validate_dir(invalid, Span::NONE).is_err(),
                "expected validate_dir({invalid:?}) to fail"
            );
        }
    }

    #[test]
    fn root_layout_paths_have_no_dot_slash_prefix() {
        let layout = Layout::new(".").unwrap();
        assert!(layout.is_root());
        assert!(!layout.is_default());
        assert_eq!(layout.root(), ".");
        assert_eq!(layout.rel(""), ".");
        assert_eq!(layout.rel("schema.ts"), "schema.ts");
        assert_eq!(layout.generated(), "_generated");
        assert_eq!(layout.migrations(), "_generated/migrations");
        assert_eq!(layout.old_ledger(), "migrations");
        assert_eq!(layout.db_types(), "_generated/db.d.ts");
        assert_eq!(layout.routes_types(), "_generated/routes.d.ts");
        assert_eq!(layout.route_types_dir(), "_generated/types");
        assert_eq!(layout.api_js(), "_generated/api.js");
        assert_eq!(layout.api_types(), "_generated/api.d.ts");
        assert_eq!(layout.client(), "_generated/client");
        assert_eq!(layout.openapi(), "_generated/openapi.json");
        assert_eq!(layout.wp_plugins_lock(), "_generated/wp-plugins.lock.json");
        assert_eq!(layout.plugins_lock(), "_generated/plugins.lock.json");
        assert_eq!(layout.abilities_lock(), "_generated/abilities.json");
        assert_eq!(layout.runtime_schema_lock(), "_generated/runtime-schema.json");
        assert_eq!(layout.theme_tokens(), "_generated/theme.css");
        assert_eq!(layout.theme_host_tokens(), "_generated/theme-tokens.css");
        assert_eq!(layout.frontend_styles(), "_generated/frontend-styles.json");
        assert_eq!(layout.react_islands(), "_generated/react-islands.json");
        assert_eq!(layout.wp_hooks(), "wp-hooks");
        assert_eq!(layout.components(), "components");
        assert_eq!(layout.app(), "app");
        assert_eq!(layout.dist(), "dist");
        assert_eq!(layout.wp_content(), "dist/wp-content");
        assert_eq!(layout.static_out(), "dist/static");
        assert_eq!(layout.astro_content_module(), "_astro_content.ts");
        assert_eq!(layout.root_path(Path::new("/proj")), PathBuf::from("/proj"));

        assert!(layout.is_under_root("app/site.css"));
        assert!(layout.is_under_root("site.css"));
        assert!(layout.is_under_root("components/button.css"));
        assert!(!layout.is_under_root("public/site.css"));
        assert!(!layout.is_under_root("emails/style.css"));
        assert!(!layout.is_under_root("node_modules/pkg/index.css"));
        assert!(!layout.is_under_root("dist/site.css"));
        assert!(!layout.is_under_root(".sp/site.css"));
        assert!(!layout.is_under_root(".hidden/site.css"));
        assert!(!layout.is_under_root("."));
        assert!(!layout.is_under_root(".."));
        assert!(!layout.is_under_root("app\\site.css"));
        assert!(!layout.is_under_root("/abs/site.css"));
        assert!(!layout.is_under_root("../outside.css"));
        assert!(!layout.is_under_root("app/../outside.css"));
        assert!(!layout.is_under_root(""));

        assert!(layout.is_under_generated("_generated/db.d.ts"));
        assert!(!layout.is_under_generated("sub/_generated/db.d.ts"));
        assert!(!layout.is_under_generated("app/page.tsx"));

        let (msg, help) = old_in_checkout_for(
            |p| p == Path::new("/proj/spacepress.gen.ts"),
            Path::new("/proj"),
            &layout,
        )
        .unwrap();
        assert!(
            msg.contains("_generated/db.d.ts") && !msg.contains("./_generated"),
            "{msg}"
        );
        assert!(
            help.contains("mkdir -p _generated") && !help.contains("./_generated"),
            "{help}"
        );
    }
}
