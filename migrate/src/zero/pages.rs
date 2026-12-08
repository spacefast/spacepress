use crate::config::{Failure, fail, pointer};
use oxc_allocator::Allocator;
use oxc_ast::ast::{Declaration, ImportDeclarationSpecifier, ImportOrExportKind, Statement};
use oxc_parser::Parser;
use oxc_span::SourceType;
use std::path::Path;

pub(super) struct Page {
    pub file: String,
    pub source: String,
    pub imports: Vec<String>,
}

pub(super) fn page(relative: &Path, text: &str, at: &str) -> Result<Page, Failure> {
    let name = relative.to_string_lossy().replace('\\', "/");
    let Some(stem) = name.strip_prefix("pages/").and_then(|n| n.strip_suffix(".tsx")) else {
        return Err(fail(at, reason(text, "a 0.8 page file")));
    };
    let mut segments: Vec<&str> = stem.split('/').collect();
    if segments.last() == Some(&"index") {
        segments.pop();
    }
    if segments
        .iter()
        .any(|s| s.starts_with('[') || s.starts_with('_') || s.starts_with('('))
    {
        return Err(fail(
            at,
            "a parameterized 0.8 page route needs a manual port: a first/app/<path>/[param]/page.tsx that reads its row (docs/pages.md)",
        ));
    }
    let imports = static_markup(text, at)?;
    let base = relative.parent().unwrap_or(Path::new(""));
    let imports = imports
        .iter()
        .map(|i| normalize(&base.join(i)))
        .collect::<Option<Vec<_>>>()
        .ok_or_else(|| fail(at, "a page import leaves the capsule"))?;
    let dir = if segments.is_empty() {
        APP.to_string()
    } else {
        format!("{APP}/{}", segments.join("/"))
    };
    let moved = usize::from(relative.file_stem().is_some_and(|s| s != "index"));
    Ok(Page {
        file: format!("{dir}/page.tsx"),
        source: relocate(&strip_directive(text), moved),
        imports,
    })
}

pub(super) const APP: &str = "sp/app";

pub(super) fn layout(text: &str, at: &str) -> Result<Option<String>, Failure> {
    let arena = Allocator::default();
    let parsed = Parser::new(&arena, text, SourceType::tsx()).parse();
    if parsed.diagnostics.errors().next().is_some() {
        return Err(fail(at, "invalid TSX"));
    }
    let is_layout = |s: &Statement| {
        matches!(s, Statement::ExportDeclaration(e)
            if matches!(&e.declaration, Declaration::FunctionDeclaration(f) if f.id.as_ref().is_some_and(|id| id.name == "Layout")))
    };
    if !parsed.program.body.iter().any(is_layout) {
        return Ok(None);
    }
    if parsed.program.body.iter().any(|s| {
        (matches!(s, Statement::ExportDeclaration(_)) && !is_layout(s))
            || matches!(
                s,
                Statement::ExportNamedDeclaration(_)
                    | Statement::ExportDefaultDeclaration(_)
                    | Statement::ExportAllDeclaration(_)
            )
    }) {
        return Err(fail(at, reason(text, "a 0.8 client entry with more than a Layout")));
    }
    if !static_markup(text, at)?.is_empty() {
        return Err(fail(at, "a layout that imports app modules needs a manual port"));
    }
    let body = strip_directive(text)
        .replace("export function Layout(", "export default function Layout(")
        .replace(
            "import type { ComponentChildren } from \"preact\";",
            "import type { LayoutProps } from \"spacepress/app\";",
        )
        .replace(
            "{ children }: { children: ComponentChildren }",
            "{ children }: LayoutProps",
        );
    if body.contains("ComponentChildren") || body.contains("preact") {
        return Err(fail(at, reason(text, "a 0.8 layout with Preact types")));
    }
    let body = format!(
        "{}\n// The 0.8 layout draws the whole page: no theme header or footer around it.\nexport const template = \"blank\";\n",
        body.trim_end()
    );
    Ok(Some(relocate(&body, 0)))
}

fn normalize(path: &Path) -> Option<String> {
    let mut out: Vec<String> = vec![];
    for c in path.components() {
        match c {
            std::path::Component::ParentDir => {
                out.pop()?;
            }
            std::path::Component::Normal(p) => out.push(p.to_string_lossy().into_owned()),
            std::path::Component::CurDir => {}
            _ => return None,
        }
    }
    let joined = out.join("/");
    Some(if joined.ends_with(".ts") {
        joined
    } else {
        format!("{joined}.ts")
    })
}

fn static_markup(text: &str, at: &str) -> Result<Vec<String>, Failure> {
    let arena = Allocator::default();
    let parsed = Parser::new(&arena, text, SourceType::tsx()).parse();
    if parsed.diagnostics.errors().next().is_some() {
        return Err(fail(at, "invalid TSX"));
    }
    let mut imports = vec![];
    for s in &parsed.program.body {
        let (source, type_only) = match s {
            Statement::ImportDeclaration(i) => (
                &i.source,
                i.import_kind == ImportOrExportKind::Type
                    || i.specifiers.as_ref().is_some_and(|ss| {
                        !ss.is_empty()
                            && ss.iter().all(|s| matches!(s, ImportDeclarationSpecifier::ImportSpecifier(x) if x.import_kind == ImportOrExportKind::Type))
                    }),
            ),
            Statement::ExportFromDeclaration(e) => (
                &e.source,
                e.export_kind == ImportOrExportKind::Type
                    || !e.specifiers.is_empty() && e.specifiers.iter().all(|s| s.export_kind == ImportOrExportKind::Type),
            ),
            Statement::ExportAllDeclaration(e) => (&e.source, e.export_kind == ImportOrExportKind::Type),
            _ => continue,
        };
        if type_only {
            continue;
        }
        // A specifier with a lone UTF-16 surrogate names no file, so it isn't local data.
        let Some(source) = source
            .value
            .as_str()
            .filter(|source| source.starts_with("../shared/") || source.starts_with("./") && !source.ends_with(".tsx"))
        else {
            return Err(fail(at, reason(text, "a 0.8 page")));
        };
        imports.push(source.to_string());
    }
    if handler_attribute(text) {
        return Err(fail(at, reason(text, "a 0.8 page")));
    }
    for needle in [
        "use(",
        "useState",
        "useEffect",
        "useQuery",
        "useMutation",
        "useAction",
        "useAuth",
        "usePaginatedQuery",
        "useMemo",
        "useRef",
        "useCallback",
        "onClick",
        "onSubmit",
        "onChange",
        "onInput",
        "window.",
        "document.",
        "localStorage",
        "fetch(",
        "dangerouslySetInnerHTML",
    ] {
        if text.contains(needle) {
            return Err(fail(at, reason(text, "a 0.8 page")));
        }
    }
    Ok(imports)
}

fn handler_attribute(text: &str) -> bool {
    let bytes = text.as_bytes();
    (0..bytes.len().saturating_sub(3)).any(|i| {
        (i == 0 || !bytes[i - 1].is_ascii_alphanumeric())
            && bytes[i] == b'o'
            && bytes[i + 1] == b'n'
            && bytes[i + 2].is_ascii_uppercase()
            && bytes[i + 3..].iter().find(|b| !b.is_ascii_alphanumeric()) == Some(&b'=')
    })
}

fn strip_directive(text: &str) -> String {
    let trimmed = text.trim_start();
    for d in ["\"use client\";", "'use client';", "\"use client\"", "'use client'"] {
        if let Some(rest) = trimmed.strip_prefix(d) {
            return rest.trim_start_matches(['\n', '\r']).to_string();
        }
    }
    text.to_string()
}

fn rewrite_imports(text: &str, map: impl Fn(&str) -> Option<String>) -> String {
    let arena = Allocator::default();
    let parsed = Parser::new(&arena, text, SourceType::tsx()).parse();
    let mut edits: Vec<(usize, usize, String)> = parsed
        .program
        .body
        .iter()
        .filter_map(|s| match s {
            Statement::ImportDeclaration(i) => Some(&i.source),
            Statement::ExportFromDeclaration(e) => Some(&e.source),
            Statement::ExportAllDeclaration(e) => Some(&e.source),
            _ => None,
        })
        .filter_map(|source| {
            let quote = &text[source.span.start as usize..source.span.start as usize + 1];
            // A specifier with a lone UTF-16 surrogate names no file, so it is left as written.
            source.value.as_str().and_then(&map).map(|to| {
                (
                    source.span.start as usize,
                    source.span.end as usize,
                    format!("{quote}{to}{quote}"),
                )
            })
        })
        .collect();
    edits.sort_by_key(|(start, ..)| std::cmp::Reverse(*start));
    let mut out = text.to_string();
    for (start, end, replacement) in edits {
        out.replace_range(start..end, &replacement);
    }
    out
}

fn relocate(text: &str, extra: usize) -> String {
    if extra == 0 {
        return text.to_string();
    }
    let up = "../".repeat(extra);
    rewrite_imports(text, |spec| {
        if let Some(rest) = spec.strip_prefix("./") {
            Some(format!("{up}{rest}"))
        } else {
            spec.starts_with("../").then(|| format!("{up}{spec}"))
        }
    })
}

pub(super) fn reason(text: &str, kind: &str) -> String {
    let client = text.trim_start().starts_with("\"use client\"") || text.trim_start().starts_with("'use client'");
    let mut uses = vec![];
    for (needle, what) in [
        ("useQuery", "live queries (read them in load() or an island action)"),
        ("usePaginatedQuery", "paginated queries"),
        ("useMutation", "mutations (call the action from an island)"),
        ("useAction", "actions (call them from an island)"),
        (
            "useAuth",
            "useAuth (v2 pages render as the visitor; branch with <Show>)",
        ),
        ("useState", "component state (an island's Interactivity store)"),
        ("useEffect", "effects"),
        ("onClick", "event handlers (an island)"),
        ("onSubmit", "event handlers (an island)"),
        ("@spacefast/zero/kit", "the 0.8 kit components (plain markup and CSS)"),
        ("@spacefast/zero/client", "the 0.8 client router and hooks"),
        ("@spacefast/zero/context", "the context editor"),
        ("@spacefast/zero/content", "0.8 content blocks"),
        ("@spacefast/zero/charts", "0.8 charts"),
        ("fetch(", "browser fetch (an island)"),
    ] {
        if text.contains(needle) && !uses.contains(&what) {
            uses.push(what);
        }
    }
    let kind = if client {
        format!("{kind} (\"use client\")")
    } else {
        kind.to_string()
    };
    if uses.is_empty() {
        format!("{kind} imports modules a v2 page cannot render; port it to a TSX page (docs/pages.md)")
    } else {
        format!(
            "{kind} using {}; port it to a TSX page (docs/pages.md)",
            uses.join(", ")
        )
    }
}

pub(super) fn at(relative: &Path) -> String {
    let mut at = String::new();
    for part in relative.iter() {
        at = pointer(&at, &part.to_string_lossy());
    }
    at
}
