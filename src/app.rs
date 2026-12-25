//! `sp/app/`: pages, layouts and HTTP routes by file convention (docs/spec/rendering.md §1–§3).
//!
//! Discovery turns the folder tree into a route table. Each route is a URL pattern plus the files
//! that render it: `page.tsx` with the `layout.tsx` files above it, or `route.ts` for an HTTP
//! handler with no page. `not-found.tsx` and `error.tsx` render the 404 and the render-error page;
//! `login.tsx` renders wp-login.php's sign-in view (docs/decisions/2026-11-15-one-sign-in-page.md).
//! `page.md` is a page too, with the same layouts; [`crate::content_page`] reads it.
//! The pipeline compiles the exports these files name (`default`, `metadata`, `guard`, `search`,
//! HTTP method handlers) through the same compiler as every other root; the runtime router
//! (`runtime/SpacePress/Wp/AppRouter.php`) matches requests against the table in `schema.php`.
//!
//! Folder names:
//! - `about` is a literal segment;
//! - `[slug]` binds one segment, `[...rest]` one or more, `[[...rest]]` zero or more (last only);
//! - `(group)` groups files without adding a segment;
//! - `_private` and dot folders are never routed: they hold colocated modules.

use crate::diag::{Code, Diag, Span};
use crate::loader::Fs;
use std::collections::HashMap;
use std::path::{Path, PathBuf};

/// The routing folder, under the SpacePress root.
pub const APP_DIR: &str = "app";

const ROOT_IMAGE: &str = "app/opengraph-image.tsx";

/// One URL segment of a route pattern.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Segment {
    Literal(String),
    /// `[name]`
    Param(String),
    /// `[...name]`: one or more segments.
    CatchAll(String),
    /// `[[...name]]`: zero or more segments.
    OptionalCatchAll(String),
}

/// What a route serves.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum RouteKind {
    /// `page.tsx`, optionally with HTTP handlers exported beside its default component.
    Page,
    /// `route.ts`: HTTP handlers only.
    Handler,
}

/// One discovered route.
#[derive(Debug, Clone)]
pub struct Route {
    pub segments: Vec<Segment>,
    pub kind: RouteKind,
    /// The route file, relative to `sp/` (`app/blog/[slug]/page.tsx`).
    pub file: String,
    /// Layouts from the root down, relative to `sp/`.
    pub layouts: Vec<String>,
    /// The nearest `error.tsx` at or above this route, relative to `sp/`.
    pub error: Option<String>,
}

impl Route {
    /// The pattern in the route grammar the runtime and the host read: `/blog/:slug`,
    /// `/docs/*rest` (one or more), `/docs/**rest` (zero or more). `/` for the root.
    pub fn pattern(&self) -> String {
        pattern(&self.segments)
    }

    /// A stable id from the file path: `blog/[slug]` for `app/blog/[slug]/page.tsx`. It names the
    /// route in diagnostics, typed links and `spacepress check --json`.
    pub fn id(&self) -> String {
        let dir = Path::new(&self.file)
            .parent()
            .and_then(|p| p.strip_prefix(APP_DIR).ok())
            .map(|p| p.to_string_lossy().replace('\\', "/"))
            .unwrap_or_default();
        if dir.is_empty() { "/".into() } else { dir }
    }
}

pub fn pattern(segments: &[Segment]) -> String {
    if segments.is_empty() {
        return "/".into();
    }
    let mut out = String::new();
    for s in segments {
        out.push('/');
        match s {
            Segment::Literal(l) => out.push_str(l),
            Segment::Param(n) => {
                out.push(':');
                out.push_str(n);
            }
            Segment::CatchAll(n) => {
                out.push('*');
                out.push_str(n);
            }
            Segment::OptionalCatchAll(n) => {
                out.push_str("**");
                out.push_str(n);
            }
        }
    }
    out
}

/// The route table of one app.
#[derive(Debug, Clone, Default)]
pub struct Table {
    pub routes: Vec<Route>,
    /// `app/not-found.tsx`, with the root layout(s) that wrap it.
    pub not_found: Option<Route>,
    /// `app/login.tsx`, with the root layout(s) that wrap it: wp-login.php's sign-in view.
    pub login: Option<Route>,
    /// Every `.tsx`/`.ts` route file the pipeline compiles (pages, layouts, not-found, error,
    /// handlers), relative to `sp/`, sorted.
    pub files: Vec<String>,
    /// Folders at addresses WordPress answers itself, unless the config says `wordpressUrls: false`.
    pub shadows: Vec<Diag>,
}

/// SpacePress URL segments WordPress or SpacePress own: the same list kind `url` patterns can't start
/// with (spec §5: wp-admin, login, REST and media keep working in every mode).
pub use crate::kind_url::RESERVED_SP_SEGMENTS as RESERVED_SP;

/// Names that look like a route file but aren't one, with the fix.
const MISNAMED: &[(&str, &str)] = &[
    ("page.ts", "a page renders JSX: name it page.tsx"),
    ("page.jsx", "SpacePress compiles TypeScript: name it page.tsx"),
    ("page.mdx", "SpacePress reads Markdown: name it page.md"),
    ("page.js", "SpacePress compiles TypeScript: name it page.tsx"),
    ("layout.ts", "a layout renders JSX: name it layout.tsx"),
    ("layout.jsx", "SpacePress compiles TypeScript: name it layout.tsx"),
    (
        "route.tsx",
        "an HTTP route returns a Response, not JSX: name it route.ts",
    ),
    ("route.js", "SpacePress compiles TypeScript: name it route.ts"),
    ("template.tsx", "put shared structure in layout.tsx"),
    (
        "loading.tsx",
        "SpacePress renders on the server and has no Suspense; the page arrives when its data is in",
    ),
    (
        "default.tsx",
        "parallel routes aren't supported; render both parts from one page",
    ),
    (
        "middleware.ts",
        "name it proxy.ts, at the root of sp/app/. To protect one section, write `export const access` in its layout.tsx",
    ),
    ("not-found.ts", "name it not-found.tsx"),
    ("error.ts", "name it error.tsx"),
];

fn located(fs: &dyn Fs, path: &Path, message: impl Into<String>, help: impl Into<String>) -> Diag {
    let source = fs.read_to_string(path).unwrap_or_default();
    let file = crate::diag::register_file(path, &source);
    Diag::new(Span { file, start: 0, end: 0 }, message)
        .help(help)
        .code(Code::Import)
}

/// Reads `sp/app/` (absolute `dir`) into a route table. `first` is the SpacePress root, which the
/// relative paths are taken against.
pub fn discover(fs: &dyn Fs, first: &Path) -> std::result::Result<Table, Vec<Diag>> {
    let dir = first.join(APP_DIR);
    let mut table = Table::default();
    if !fs.is_dir(&dir) {
        return Ok(table);
    }
    let mut diags = Vec::new();
    walk(
        fs,
        first,
        &dir,
        &mut Vec::new(),
        &mut Vec::new(),
        None,
        true,
        &mut table,
        &mut diags,
    );
    let root = first.join(ROOT_IMAGE);
    let per_page = fs.is_file(&root)
        && match fs.read_to_string(&root) {
            Ok(source) => uses_image_props(&source),
            Err(error) => {
                diags.push(Diag::new(Span::NONE, format!("can't read {ROOT_IMAGE}: {error}")));
                false
            }
        };
    // A card belongs to its nearest enclosing folder, including pathless route groups. Sibling
    // pages share folders, so each candidate is looked up once.
    let found = std::cell::RefCell::new(HashMap::<String, bool>::new());
    for page in table.routes.iter().filter(|r| r.kind == RouteKind::Page) {
        if let Some(template) = image_template(&page.file, |file| {
            if file == ROOT_IMAGE {
                return per_page;
            }
            if let Some(&exists) = found.borrow().get(file) {
                return exists;
            }
            let exists = fs.is_file(&first.join(file));
            found.borrow_mut().insert(file.to_string(), exists);
            exists
        }) {
            table.files.push(template);
        }
    }
    table.files.sort();
    table.files.dedup();
    // Two files claiming one URL: `(a)/x/page.tsx` and `(b)/x/page.tsx`, or a page and a handler.
    // Param names don't matter for matching, so `/blog/[id]` and `/blog/[slug]` collide too. Neither
    // do capitals: `(staff)/Reports` and `(members)/reports` would share one stored Page.
    // Each URL shape's first route in table order.
    let mut shapes: HashMap<String, &Route> = HashMap::new();
    for route in &table.routes {
        match shapes.entry(shape(&route.segments)) {
            std::collections::hash_map::Entry::Occupied(other) => {
                let literals = |route: &Route| {
                    route
                        .segments
                        .iter()
                        .filter(|s| matches!(s, Segment::Literal(_)))
                        .cloned()
                        .collect::<Vec<_>>()
                };
                let (message, help) = if literals(route) == literals(other.get()) {
                    (
                        format!("{} and {} both serve {}", route.file, other.get().file, route.pattern()),
                        "give each URL one page.tsx or route.ts; route groups `(name)` don't add a segment",
                    )
                } else {
                    (
                        format!(
                            "the addresses of {} and {} differ only in capital letters",
                            route.file,
                            other.get().file
                        ),
                        "rename one: WordPress finds pages without regard to capitals, so one could show the other",
                    )
                };
                diags.push(located(fs, &first.join(&route.file), message, help));
            }
            std::collections::hash_map::Entry::Vacant(slot) => {
                slot.insert(route);
            }
        }
    }
    // `[[...x]]` at /docs also matches /docs itself, which a sibling page would claim.
    for route in &table.routes {
        if let Some(Segment::OptionalCatchAll(_)) = route.segments.last() {
            let parent = &route.segments[..route.segments.len() - 1];
            if let Some(other) = shapes.get(&shape(parent)) {
                diags.push(located(
                    fs,
                    &first.join(&route.file),
                    format!(
                        "{} also matches {}, which {} serves",
                        route.file,
                        pattern(parent),
                        other.file
                    ),
                    "use `[...name]` (one or more segments), or remove the other page",
                ));
            }
        }
    }
    table.routes.sort_by(|a, b| {
        specificity(&a.segments)
            .cmp(&specificity(&b.segments))
            .then(a.file.cmp(&b.file))
    });
    if diags.is_empty() { Ok(table) } else { Err(diags) }
}

/// Only the app root also accepts the original build-time (meta, style) signature.
/// Require an imported ImageProps type here. A legacy site card can ignore a destructured argument.
pub(crate) fn uses_image_props(source: &str) -> bool {
    use oxc_ast::ast as a;
    let allocator = oxc_allocator::Allocator::default();
    let parsed = oxc_parser::Parser::new(&allocator, source, oxc_span::SourceType::tsx()).parse();
    parsed.program.body.iter().any(|statement| {
        let a::Statement::ExportDefaultDeclaration(export) = statement else {
            return false;
        };
        let params = match &export.declaration {
            a::ExportDefaultDeclarationKind::FunctionDeclaration(f) => &f.params,
            a::ExportDefaultDeclarationKind::ArrowFunctionExpression(f) => &f.params,
            _ => return false,
        };
        let [props] = params.items.as_slice() else { return false };
        let Some(annotation) = &props.type_annotation else {
            return false;
        };
        let a::TSType::TSTypeReference(reference) = &annotation.type_annotation else {
            return false;
        };
        let a::TSTypeName::IdentifierReference(id) = &reference.type_name else {
            return false;
        };
        parsed.program.body.iter().any(|statement| {
            let a::Statement::ImportDeclaration(import) = statement else {
                return false;
            };
            let Some(source) = import.source.value.as_str() else {
                return false;
            };
            (source == crate::loader::APP_MODULE || crate::loader::is_route_types_import(source))
                && import.specifiers.as_ref().is_some_and(|specs| {
                    specs.iter().any(|spec| {
                        matches!(spec, a::ImportDeclarationSpecifier::ImportSpecifier(named)
                        if named.local.name == id.name && named.imported.name() == "ImageProps")
                    })
                })
        })
    })
}

pub fn is_image_template(file: &str) -> bool {
    file.ends_with("/opengraph-image.tsx")
}

pub fn image_template(page: &str, exists: impl Fn(&str) -> bool) -> Option<String> {
    let (mut dir, _) = page.rsplit_once('/')?;
    loop {
        let file = format!("{dir}/opengraph-image.tsx");
        if exists(&file) {
            return Some(file);
        }
        if dir == APP_DIR {
            return None;
        }
        (dir, _) = dir.rsplit_once('/')?;
    }
}

fn shape(segments: &[Segment]) -> String {
    segments
        .iter()
        .map(|s| match s {
            Segment::Literal(l) => format!("/{}", l.to_ascii_lowercase()),
            Segment::Param(_) => "/:".into(),
            Segment::CatchAll(_) => "/*".into(),
            Segment::OptionalCatchAll(_) => "/**".into(),
        })
        .collect()
}

/// Left to right, literal before param before catch-all; the runtime walks routes in this order and
/// takes the first match, so `/notes/featured` wins over `/notes/[slug]`.
fn specificity(segments: &[Segment]) -> Vec<u8> {
    let mut out: Vec<u8> = segments
        .iter()
        .map(|s| match s {
            Segment::Literal(_) => 0,
            Segment::Param(_) => 1,
            Segment::CatchAll(_) => 2,
            Segment::OptionalCatchAll(_) => 3,
        })
        .collect();
    // A route ends after its last segment: shorter routes sort after longer ones that share
    // their prefix, which only matters between a catch-all and its siblings.
    out.push(4);
    out
}

#[allow(clippy::too_many_arguments)]
fn walk(
    fs: &dyn Fs,
    first: &Path,
    dir: &Path,
    segments: &mut Vec<Segment>,
    layouts: &mut Vec<String>,
    error: Option<String>,
    root: bool,
    table: &mut Table,
    diags: &mut Vec<Diag>,
) {
    let mut entries = match fs.read_dir(dir) {
        Ok(e) => e,
        Err(e) => {
            diags.push(Diag::new(Span::NONE, format!("can't read {}: {e}", dir.display())));
            return;
        }
    };
    entries.sort();
    let rel = |p: &Path| p.strip_prefix(first).unwrap_or(p).to_string_lossy().replace('\\', "/");
    let names: Vec<String> = entries
        .iter()
        .filter(|p| fs.is_file(p))
        .map(|p| p.file_name().unwrap_or_default().to_string_lossy().into_owned())
        .collect();
    for (bad, help) in MISNAMED {
        if names.iter().any(|n| n == bad) {
            diags.push(located(fs, &dir.join(bad), format!("{bad} isn't a route file"), *help));
        }
    }
    let has = |n: &str| names.iter().any(|x| x == n);
    let pushed_layout = has("layout.tsx");
    if pushed_layout {
        layouts.push(rel(&dir.join("layout.tsx")));
        table.files.push(rel(&dir.join("layout.tsx")));
    }
    let error = if has("error.tsx") {
        let e = rel(&dir.join("error.tsx"));
        table.files.push(e.clone());
        Some(e)
    } else {
        error
    };
    // `app/proxy.ts` runs before every address, so there is one, at the root.
    if has(PROXY) {
        if root {
            table.files.push(rel(&dir.join(PROXY)));
        } else {
            diags.push(located(
                fs,
                &dir.join(PROXY),
                format!("{PROXY} works only at the root of sp/app/"),
                "move it to sp/app/proxy.ts and choose its addresses with `export const matcher`",
            ));
        }
    }
    // Pages only the root may hold, each with one URL of its own.
    for (name, help) in [
        (
            "not-found.tsx",
            "move it to sp/app/not-found.tsx; call notFound() in a page to show it",
        ),
        (
            "login.tsx",
            "move it to sp/app/login.tsx: it renders wp-login.php's sign-in page, which has one URL",
        ),
    ] {
        if !has(name) {
            continue;
        }
        if !root {
            diags.push(located(
                fs,
                &dir.join(name),
                format!("{name} works only at the root of sp/app/"),
                help,
            ));
            continue;
        }
        let file = rel(&dir.join(name));
        table.files.push(file.clone());
        let route = Some(Route {
            segments: vec![],
            kind: RouteKind::Page,
            file,
            layouts: layouts.clone(),
            error: error.clone(),
        });
        if name == "login.tsx" {
            table.login = route;
        } else {
            table.not_found = route;
        }
    }
    match (has("page.tsx"), has("route.ts")) {
        (true, true) => diags.push(located(
            fs,
            &dir.join("route.ts"),
            format!("{} has both page.tsx and route.ts", rel(dir)),
            "export the HTTP handlers (`export async function POST`) from page.tsx instead",
        )),
        (true, false) | (false, true) => {
            let (name, kind) = if has("page.tsx") {
                ("page.tsx", RouteKind::Page)
            } else {
                ("route.ts", RouteKind::Handler)
            };
            let file = rel(&dir.join(name));
            table.files.push(file.clone());
            table.routes.push(Route {
                segments: segments.clone(),
                kind,
                file,
                layouts: layouts.clone(),
                error: error.clone(),
            });
        }
        (false, false) => {}
    }
    // `page.md`: a page whose content a WordPress Page holds. No module is loaded for it, so it
    // is a route without an entry in `table.files`.
    if has(crate::content_page::FILE) {
        let file = dir.join(crate::content_page::FILE);
        match ["page.tsx", "route.ts"].into_iter().find(|n| has(n)) {
            Some(other) => diags.push(located(
                fs,
                &file,
                format!("{} has both {other} and page.md", rel(dir)),
                "a URL has one owner: keep one of the two files",
            )),
            None => table.routes.push(Route {
                segments: segments.clone(),
                kind: RouteKind::Page,
                file: rel(&file),
                layouts: layouts.clone(),
                error: error.clone(),
            }),
        }
    }
    let mut names: HashMap<String, String> = HashMap::new();
    for path in entries {
        if !fs.is_dir(&path) || fs.is_symlink(&path) {
            continue;
        }
        let name = path.file_name().unwrap_or_default().to_string_lossy().into_owned();
        if name.starts_with('.') || name.starts_with('_') || name == "node_modules" {
            continue;
        }
        let segment = match parse_segment(&name) {
            Ok(s) => s,
            Err((message, help)) => {
                diags.push(located(fs, &path, message, help));
                continue;
            }
        };
        // Route groups and parameters aren't part of the address, so their capitals never matter.
        if matches!(segment, Some(Segment::Literal(_)))
            && let Some(other) = names.insert(name.to_ascii_lowercase(), name.clone())
        {
            diags.push(located(
                fs,
                &path,
                format!("{other}/ and {name}/ differ only in capital letters"),
                "rename one: macOS and Windows treat them as the same folder",
            ));
            continue;
        }
        // Behind a route group a lowercase name is allowed: sites already use some, such as `(site)/category`.
        if segments.is_empty()
            && let Some(Segment::Literal(l)) = &segment
            && (root || l.contains(|c: char| c.is_ascii_uppercase()))
            && crate::kind_url::is_app_reserved(l, false)
        {
            let optional = crate::kind_url::is_optional(l);
            let shadow = located(
                fs,
                &path,
                format!(
                    "sp/{}/ would shadow /{name}, which WordPress or SpacePress serves",
                    rel(&path)
                ),
                if optional {
                    "rename the folder, or set `wordpressUrls: false` in spacepress.config.ts to answer these addresses yourself"
                } else {
                    "rename the folder; wp-admin, login, REST and SpacePress's own paths stay reachable in every mode"
                },
            );
            if !optional {
                diags.push(shadow);
                continue;
            }
            table.shadows.push(shadow);
        }
        if matches!(
            segments.last(),
            Some(Segment::CatchAll(_) | Segment::OptionalCatchAll(_))
        ) {
            diags.push(located(
                fs,
                &path,
                format!("{name}/ is below a catch-all segment, which takes every remaining segment"),
                "make the catch-all folder the last one in its path",
            ));
            continue;
        }
        let pushed = segment.is_some();
        if let Some(s) = segment {
            if let Some(name) = param_name(&s)
                && segments.iter().filter_map(param_name).any(|n| n == name)
            {
                diags.push(located(
                    fs,
                    &path,
                    format!("the parameter `{name}` appears twice in this path"),
                    "give each dynamic segment its own name",
                ));
                continue;
            }
            segments.push(s);
        }
        walk(fs, first, &path, segments, layouts, error.clone(), false, table, diags);
        if pushed {
            segments.pop();
        }
    }
    if pushed_layout {
        layouts.pop();
    }
}

fn param_name(s: &Segment) -> Option<&str> {
    match s {
        Segment::Param(n) | Segment::CatchAll(n) | Segment::OptionalCatchAll(n) => Some(n),
        Segment::Literal(_) => None,
    }
}

type Refusal = (String, &'static str);

/// One folder name: a segment, or `None` for a route group.
pub fn parse_segment(name: &str) -> std::result::Result<Option<Segment>, Refusal> {
    let ident = |s: &str| {
        let mut chars = s.chars();
        chars.next().is_some_and(|c| c.is_ascii_alphabetic() || c == '_')
            && chars.all(|c| c.is_ascii_alphanumeric() || c == '_')
    };
    if let Some(inner) = name.strip_prefix('(').and_then(|s| s.strip_suffix(')')) {
        if inner.is_empty() || inner.starts_with('.') {
            return Err((
                format!("`{name}` isn't a route group"),
                "a group is `(name)`; intercepting routes `(.)x` aren't supported",
            ));
        }
        return Ok(None);
    }
    if name.starts_with('@') {
        return Err((
            format!("`{name}` is a parallel route slot, which SpacePress doesn't support"),
            "render both parts from one page, as components",
        ));
    }
    if let Some(inner) = name.strip_prefix("[[...").and_then(|s| s.strip_suffix("]]")) {
        return if ident(inner) {
            Ok(Some(Segment::OptionalCatchAll(inner.into())))
        } else {
            Err((
                format!("`{name}` needs a name like `[[...slug]]`"),
                "use letters, digits and `_`",
            ))
        };
    }
    if let Some(inner) = name.strip_prefix("[...").and_then(|s| s.strip_suffix(']')) {
        return if ident(inner) {
            Ok(Some(Segment::CatchAll(inner.into())))
        } else {
            Err((
                format!("`{name}` needs a name like `[...slug]`"),
                "use letters, digits and `_`",
            ))
        };
    }
    if let Some(inner) = name.strip_prefix('[').and_then(|s| s.strip_suffix(']')) {
        return if ident(inner) {
            Ok(Some(Segment::Param(inner.into())))
        } else {
            Err((
                format!("`{name}` needs a name like `[slug]`"),
                "use letters, digits and `_`",
            ))
        };
    }
    if name.contains(['[', ']']) {
        return Err((
            format!("`{name}` mixes text and a parameter"),
            "a dynamic segment is a whole folder name: `[slug]`, not `post-[slug]`",
        ));
    }
    let literal = !name.is_empty()
        && name
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || matches!(c, '-' | '.' | '_' | '~'))
        && !name.ends_with('.');
    if !literal {
        return Err((
            format!("`{name}` isn't a URL segment SpacePress routes"),
            "use the letters a to z, digits, `-`, `.`, `_` and `~` in folder names",
        ));
    }
    Ok(Some(Segment::Literal(name.into())))
}

/// The exports a route file may have, and what each is for. Any other export is an error, so a
/// typo (`export const metdata`) never silently does nothing. Helpers belong in `_private` folders
/// or `sp/components/`.
pub fn allowed_exports(file: &str) -> &'static [&'static str] {
    let name = Path::new(file).file_name().and_then(|n| n.to_str()).unwrap_or_default();
    match name {
        "page.tsx" => &[
            "default",
            "route",
            "metadata",
            "search",
            "prerender",
            "revalidate",
            "kept",
            "staticParams",
            "canonical",
            "editable",
            "access",
            "signature",
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
        ],
        PROXY => &["default", "matcher"],
        "opengraph-image.tsx" => &["default", "maxAge"],
        "layout.tsx" => &["default", "metadata", "access", "pageLayout"],
        "not-found.tsx" | "error.tsx" | "login.tsx" => &["default", "metadata"],
        "route.ts" => &[
            "access",
            "signature",
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
            "OPTIONS",
        ],
        _ => &[],
    }
}

/// `app/proxy.ts`: a function that runs before every request its `matcher` fits.
pub const PROXY: &str = "proxy.ts";

/// The methods a route file may answer. `OPTIONS` is `route.ts`'s alone ([`allowed_exports`]): a browser's
/// preflight asks it before another site's script may send JSON.
pub const METHODS: &[&str] = &["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"];

/// Values `"spacepress/app"` exports (docs/spec/rendering.md §3).
pub const EXPORTS: &[&str] = &[
    "notFound",
    "redirect",
    "perRequest",
    "useFormState",
    "headings",
    "blocks",
    "footnotes",
    "apiReference",
    "CollectionLoop",
    "Comments",
    "Content",
    "FileList",
    "Html",
    "Image",
    "Link",
    "Live",
    "LoginForm",
    "Pagination",
    "Search",
    "SearchResults",
];
/// Type-only exports of `"spacepress/app"`: importable, erased.
pub const TYPES: &[&str] = &[
    "PageProps",
    "LayoutProps",
    "Metadata",
    "Viewport",
    "MetadataLink",
    "MetadataScript",
    "JsonLd",
    "RouteRequest",
    "RouteResponse",
    "ProxyResult",
    "Access",
    "Guard",
    "SearchParams",
    "FormState",
    "StaticParams",
    "LoginProps",
    "NavItem",
    "PagerLink",
    "Heading",
    "Footnote",
    "AccordionItem",
    "AccordionBlock",
    "CodeBlock",
    "ParsedBlock",
    "CodeComponentProps",
    "FootnotesComponentProps",
    "AccordionComponentProps",
    "QuoteComponentProps",
    "TableComponentProps",
    "BlockComponentProps",
    "ApiReference",
    "ApiTag",
    "ApiOperation",
    "ApiField",
    "ApiResponse",
];

pub fn export(name: &str) -> Option<&'static str> {
    EXPORTS.iter().copied().find(|e| *e == name)
}

/// `sp/_generated/routes.d.ts`: every page and handler route, so `<Link href>` and `PageProps<…>`
/// are checked against the app's own URLs. Each route's `path` is a template literal type: a
/// `[slug]` folder is any segment, a catch-all any rest of the path.
pub fn routes_d_ts(table: &Table, _kinds: &[(String, String)]) -> Option<String> {
    if table.routes.is_empty() {
        return None;
    }
    let mut out = String::from(
        "// Generated by `spacepress build` from app routes. Do not edit.\n\nexport {};\n\ndeclare module \"spacepress/app\" {\n  interface Routes {\n",
    );
    for route in &table.routes {
        let mut path = String::new();
        let mut params = Vec::new();
        for s in &route.segments {
            match s {
                Segment::Literal(l) => {
                    path.push('/');
                    path.push_str(l);
                }
                Segment::Param(n) => {
                    path.push_str("/${string}");
                    params.push(format!("{n}: string"));
                }
                Segment::CatchAll(n) => {
                    path.push_str("/${string}");
                    params.push(format!("{n}: string[]"));
                }
                Segment::OptionalCatchAll(n) => {
                    path.push_str("${\"\" | `/${string}`}");
                    params.push(format!("{n}: string[]"));
                }
            }
        }
        if path.is_empty() {
            path.push('/');
        }
        let id = serde_json::to_string(&route.id()).expect("JSON string");
        out.push_str(&format!(
            "    {id}: {{ path: `{path}`; params: {{ {} }} }};\n",
            params.join("; ")
        ));
    }
    out.push_str("  }\n}\n");
    Some(out)
}

/// Per-route `./$types.d.ts` files emitted under `<dir>/_generated/types/<dir>/app/.../$types.d.ts`
/// so pages and layouts can `import type { PageProps, LayoutProps, StaticParams } from "./$types"`
/// via `tsconfig.json` `"rootDirs": [".", "./<dir>/_generated/types"]` without repeating route strings.
pub fn route_type_files(table: &Table, layout: &crate::layout::Layout) -> Vec<(String, String)> {
    use std::collections::{BTreeMap, BTreeSet};
    let mut route_by_dir: BTreeMap<String, String> = BTreeMap::new();
    for route in &table.routes {
        let dir = Path::new(&route.file)
            .parent()
            .map(|p| p.to_string_lossy().replace('\\', "/"))
            .unwrap_or_else(|| APP_DIR.to_string());
        route_by_dir.entry(dir).or_insert_with(|| route.id());
    }
    let mut dirs: BTreeSet<String> = route_by_dir.keys().cloned().collect();
    for file in &table.files {
        if let Some(parent) = Path::new(file).parent() {
            dirs.insert(parent.to_string_lossy().replace('\\', "/"));
        }
    }
    let mut out = Vec::new();
    for dir in dirs {
        let rel_dir = layout.rel(&dir);
        let rel_path = layout.rel(&format!("{dir}/$types.d.ts"));
        let content = if let Some(route_id) = route_by_dir.get(&dir) {
            let id = serde_json::to_string(route_id).expect("JSON string");
            format!(
                "// Generated by `spacepress build` for {rel_dir}. Do not edit.\nimport type {{\n  LayoutProps as BaseLayoutProps,\n  PageProps as BasePageProps,\n  StaticParams as BaseStaticParams,\n}} from \"spacepress/app\";\n\nexport type PageProps<S = Record<string, any>> = BasePageProps<{id}, S>;\nexport type LayoutProps = BaseLayoutProps<{id}>;\nexport type StaticParams = BaseStaticParams<{id}>;\n"
            )
        } else {
            let params: Vec<String> = params_of(&format!("{dir}/layout.tsx"))
                .into_iter()
                .map(|(name, catch_all)| format!("{name}: {}", if catch_all { "string[]" } else { "string" }))
                .collect();
            let params_ty = if params.is_empty() {
                "Record<string, never>".to_string()
            } else {
                format!("{{ {} }}", params.join("; "))
            };
            format!(
                "// Generated by `spacepress build` for {rel_dir}. Do not edit.\nimport type {{ ReactNode }} from \"spacepress/app\";\nimport type {{ ReadOnlyDb, User }} from \"spacepress/server\";\n\nexport type Params = {params_ty};\nexport type PageProps<S = Record<string, any>> = {{ params: Params; search: S; user: User | null; db: ReadOnlyDb }};\nexport type LayoutProps = {{ params: Params; children: ReactNode; user: User | null; db: ReadOnlyDb }};\nexport type StaticParams = Params[];\n"
            )
        };
        out.push((
            rel_path,
            content + "export type { ImageProps } from \"spacepress/app\";\n",
        ));
    }
    out
}

/// Whether a page's folders serve a kind's `url` pattern (spec §2.7: "an app/ route whose path
/// matches the pattern renders with SpacePress"): the same literals in the same places, a `[x]` folder
/// for each placeholder, and `[...x]` for `:path`. Returns the folder parameter for each pattern
/// placeholder, in order.
pub fn serves_kind_url(route: &Route, pattern: &str) -> Option<Vec<(String, String)>> {
    let parts: Vec<&str> = pattern.trim_matches('/').split('/').collect();
    if parts.len() != route.segments.len() {
        return None;
    }
    let mut bound = Vec::new();
    for (part, segment) in parts.iter().zip(&route.segments) {
        match (part.strip_prefix(':'), segment) {
            (None, Segment::Literal(l)) if l == part => {}
            // `[[...path]]` too: its empty match (`/docs`) finds no item and is a 404, so the
            // landing page stays its own `sp/app/docs/page.tsx`.
            (Some("path"), Segment::CatchAll(p) | Segment::OptionalCatchAll(p)) => {
                bound.push(("path".to_string(), p.clone()))
            }
            (Some(field), Segment::Param(p)) if field != "path" => bound.push((field.to_string(), p.clone())),
            _ => return None,
        }
    }
    Some(bound)
}

/// The parameters a route file's folders bind, outermost first: (name, catch-all).
pub fn params_of(file: &str) -> Vec<(String, bool)> {
    let mut out = Vec::new();
    let dir = Path::new(file).parent().unwrap_or(Path::new(""));
    for part in dir.components().skip(1) {
        match parse_segment(&part.as_os_str().to_string_lossy()) {
            Ok(Some(Segment::Param(n))) => out.push((n, false)),
            Ok(Some(Segment::CatchAll(n) | Segment::OptionalCatchAll(n))) => out.push((n, true)),
            _ => {}
        }
    }
    out
}

/// The pipeline's view of a route file it should load: path below `sp/`, and its absolute path.
pub fn route_paths(first: &Path, table: &Table) -> Vec<(String, PathBuf)> {
    table.files.iter().map(|f| (f.clone(), first.join(f))).collect()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn folder_names_are_segments_groups_or_refusals() {
        assert_eq!(parse_segment("about").unwrap(), Some(Segment::Literal("about".into())));
        assert_eq!(
            parse_segment("feed.xml").unwrap(),
            Some(Segment::Literal("feed.xml".into()))
        );
        assert_eq!(parse_segment("[slug]").unwrap(), Some(Segment::Param("slug".into())));
        assert_eq!(
            parse_segment("[...rest]").unwrap(),
            Some(Segment::CatchAll("rest".into()))
        );
        assert_eq!(
            parse_segment("[[...rest]]").unwrap(),
            Some(Segment::OptionalCatchAll("rest".into()))
        );
        assert_eq!(parse_segment("(marketing)").unwrap(), None);
        assert_eq!(
            parse_segment("uploadToken").unwrap(),
            Some(Segment::Literal("uploadToken".into()))
        );
        for bad in ["post-[slug]", "@modal", "(.)photo", "caf\u{e9}", "[]", "[a-b]", "x."] {
            assert!(parse_segment(bad).is_err(), "{bad} should be refused");
        }
    }

    #[test]
    fn patterns_spell_each_segment_kind() {
        let route = |segments| Route {
            segments,
            kind: RouteKind::Page,
            file: "app/x/page.tsx".into(),
            layouts: vec![],
            error: None,
        };
        assert_eq!(route(vec![]).pattern(), "/");
        assert_eq!(
            route(vec![
                Segment::Literal("blog".into()),
                Segment::Param("year".into()),
                Segment::CatchAll("rest".into())
            ])
            .pattern(),
            "/blog/:year/*rest"
        );
        assert_eq!(route(vec![Segment::OptionalCatchAll("p".into())]).pattern(), "/**p");
    }

    #[test]
    fn literal_routes_sort_before_dynamic_ones() {
        let mut v = [
            vec![Segment::Literal("notes".into()), Segment::Param("slug".into())],
            vec![Segment::Literal("notes".into()), Segment::Literal("featured".into())],
            vec![Segment::Literal("notes".into())],
        ];
        v.sort_by_key(|s| specificity(s));
        let order: Vec<String> = v.iter().map(|s| pattern(s)).collect();
        let at = |p: &str| order.iter().position(|x| x == p).unwrap();
        assert!(at("/notes/featured") < at("/notes/:slug"));
    }
}
