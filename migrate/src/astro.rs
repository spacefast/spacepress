mod templates;

use crate::config::{Entry, Failure, entry, fail};
use crate::project;
use oxc_allocator::Allocator;
use oxc_ast::ast::{
    Expression, JSXAttributeItem, JSXAttributeName, JSXAttributeValue, JSXChild, JSXElement, JSXElementName, Statement,
};
use oxc_parser::Parser;
use oxc_span::{GetSpan, SourceType};
use serde::Serialize;
use serde_json::Value;
use spacepress::{astro_content, diag, loader::Disk, sync::front_matter};
use std::collections::{BTreeMap, BTreeSet};
use std::fs;
use std::path::{Path, PathBuf};
use std::process::ExitCode;

const USAGE: &str = "usage: spacepress-migrate --from astro app <project> --out <new-dir> [--dry-run]";
const CONFIG: &str = "import { defineConfig } from \"spacepress\";\nexport default defineConfig({});\n";

#[derive(Serialize)]
struct Report {
    version: u32,
    source: &'static str,
    status: &'static str,
    entries: Vec<Entry>,
    errors: Vec<Failure>,
}

pub fn cli(args: &[String]) -> ExitCode {
    let (input, output, dry_run) = match args {
        [input, flag, output] if flag == "--out" => (input, output, false),
        [input, flag, output, dry_run] if flag == "--out" && dry_run == "--dry-run" => (input, output, true),
        _ => {
            eprintln!("{USAGE}");
            return ExitCode::from(2);
        }
    };
    let root = Path::new(input);
    let out = Path::new(output);
    let mut report = Report {
        version: 1,
        source: "astro",
        status: "refused",
        entries: Vec::new(),
        errors: Vec::new(),
    };
    let result = project::unused_output(out).and_then(|()| candidate(root, &mut report.entries));
    match result.and_then(|files| if dry_run { Ok(()) } else { project::write(out, &files) }) {
        Ok(()) => report.status = if dry_run { "dry-run" } else { "written" },
        Err(error) => report.errors.push(error),
    }
    println!(
        "{}",
        serde_json::to_string_pretty(&report).expect("serializable report")
    );
    if report.errors.is_empty() {
        ExitCode::SUCCESS
    } else {
        ExitCode::from(1)
    }
}

fn candidate(root: &Path, entries: &mut Vec<Entry>) -> Result<BTreeMap<String, Vec<u8>>, Failure> {
    let root = root.canonicalize().map_err(|e| fail("", e.to_string()))?;
    if !root.is_dir() {
        return Err(fail("", "input must be an Astro project directory"));
    }
    let mut source = BTreeMap::from([(PathBuf::from("spacepress.config.ts"), CONFIG.to_owned())]);
    let mut assets = BTreeMap::new();
    let mut page_directories = BTreeSet::new();
    if let Some((_, schema)) = astro_content::module(&Disk, &root, &spacepress::layout::Layout::default())
        .map_err(|d| fail("/src/content.config.ts", diag::render(&d, &root)).spanned(d.span, &root))?
    {
        source.insert(PathBuf::from("sp/schema.ts"), schema);
        entries.push(entry(
            "/src/content.config.ts",
            "mapped",
            "collection schemas become sp/schema.ts",
        ));
    }
    let mut templates = Vec::new();
    let middleware: Vec<_> = [
        "src/middleware.ts",
        "src/middleware.js",
        "src/middleware/index.ts",
        "src/middleware/index.js",
    ]
    .into_iter()
    .filter(|name| root.join(name).is_file())
    .collect();
    for dirname in ["src/pages", "src/layouts", "src/components", "src/content", "public"] {
        for relative in files_under(&root, Path::new(dirname))? {
            let file = relative.to_str().ok_or_else(|| fail("", "file paths must be UTF-8"))?;
            let at = format!("/{file}");
            let read = |error: std::io::Error| fail(&at, error.to_string());
            match dirname {
                "public" | "src/content" => {
                    assets.insert(file.to_owned(), fs::read(root.join(&relative)).map_err(read)?);
                    entries.push(entry(&at, "copied", "copied at its original path"));
                }
                "src/pages" if matches!(relative.extension().and_then(|e| e.to_str()), Some("md" | "astro")) => {
                    if !middleware.is_empty() {
                        entries.push(entry(&at, "review", "port Astro middleware before exposing this route"));
                        continue;
                    }
                    let route = relative.strip_prefix("src/pages").expect("page prefix");
                    let text = fs::read_to_string(root.join(&relative)).map_err(read)?;
                    let directory = page_directory(route);
                    if !page_directories.insert(directory.clone()) {
                        return Err(fail(&at, "two source files map to the same page"));
                    }
                    let dir = Path::new("sp/app").join(&directory);
                    let (destination, page, label) = if route.extension().is_some_and(|ext| ext == "md") {
                        if file.contains(['[', ']']) {
                            entries.push(entry(&at, "review", "review dynamic Markdown paths"));
                            continue;
                        }
                        (dir.join("page.md"), markdown_page(&text, &at)?, "Markdown")
                    } else if native_route(&directory, false) && static_astro(&text) {
                        // Preserve entities and inter-element whitespace in author literals.
                        let literal = serde_json::to_string(&text).expect("serializable markup");
                        (
                            dir.join("page.tsx"),
                            format!(
                                "import {{ Html }} from \"spacepress/app\";\n\nexport default function Page() {{\n  return <Html value={{{literal}}} />;\n}}\n"
                            ),
                            "static Astro",
                        )
                    } else {
                        if !native_route(&directory, true) {
                            entries.push(entry(&at, "review", "this path requires an Astro router feature"));
                            continue;
                        }
                        let destination = dir.join("page.tsx");
                        match templates::page(&root, &relative, &text, &directory, &destination) {
                            Ok(converted) => {
                                templates.push((entries.len(), destination.clone(), converted));
                                entries.push(entry(
                                    &at,
                                    "mapped",
                                    format!("Astro template becomes {}", destination.display()),
                                ));
                            }
                            Err(reason) => entries.push(entry(&at, "review", reason)),
                        }
                        continue;
                    };
                    entries.push(entry(
                        &at,
                        "mapped",
                        format!("{label} page becomes {}", destination.display()),
                    ));
                    source.insert(destination, page);
                }
                _ => entries.push(entry(
                    &at,
                    "review",
                    "port this source file to a SpacePress route, layout or component",
                )),
            }
        }
    }
    for config in ["astro.config.mjs", "astro.config.ts", "astro.config.js"] {
        if root.join(config).is_file() {
            entries.push(entry(
                &format!("/{config}"),
                "review",
                "review integrations and site settings before publishing",
            ));
        }
    }
    for file in middleware {
        entries.push(entry(
            &format!("/{file}"),
            "review",
            "port request handling before serving these pages",
        ));
    }
    templates::check(&mut source, templates, entries)?;
    assets.extend(source.into_iter().map(|(path, text)| {
        (
            path.into_os_string().into_string().expect("UTF-8 candidate path"),
            text.into_bytes(),
        )
    }));
    Ok(assets)
}

fn page_directory(route: &Path) -> PathBuf {
    let stem = route.file_stem().expect("page file stem");
    let parent = route.parent().expect("page parent");
    if stem == "index" {
        parent.to_owned()
    } else {
        parent.join(stem)
    }
}

/// A literal Astro URL that WordPress and SpacePress don't reserve, hide or reinterpret.
fn native_route(directory: &Path, allow_parameter: bool) -> bool {
    let mut segments = directory.iter().map(|s| s.to_str().expect("UTF-8 page path"));
    if segments
        .clone()
        .next()
        .is_some_and(|name| spacepress::app::RESERVED_SP.contains(&name))
        || matches!(directory.to_str(), Some("404" | "500"))
    {
        return false;
    }
    segments.all(|name| {
        !name.starts_with(['.', '_'])
            && name != "node_modules"
            && match spacepress::app::parse_segment(name) {
                Ok(Some(spacepress::app::Segment::Literal(_))) => true,
                Ok(Some(spacepress::app::Segment::Param(_))) => allow_parameter,
                _ => false,
            }
    })
}

/// Astro's static content subset also parses as JSX. Inspect every node before emitting a
/// literal. Unrecognized Astro syntax, components and document-level behavior stay for review.
fn static_astro(text: &str) -> bool {
    if text.trim_start_matches('\u{feff}').trim_start().starts_with("---") || text.contains(['{', '}']) {
        return false;
    }
    let wrapped = format!("<>{text}</>");
    let arena = Allocator::default();
    let parsed = Parser::new(&arena, &wrapped, SourceType::tsx()).parse();
    if !parsed.diagnostics.is_empty() || !parsed.program.comments.is_empty() {
        return false;
    }
    let [Statement::ExpressionStatement(statement)] = parsed.program.body.as_slice() else {
        return false;
    };
    let Expression::JSXFragment(fragment) = &statement.expression else {
        return false;
    };
    fragment.span().end as usize == wrapped.len()
        && fragment.children.iter().any(|c| matches!(c, JSXChild::Element(_)))
        && fragment.children.iter().all(static_child)
}

fn static_child(child: &JSXChild<'_>) -> bool {
    match child {
        JSXChild::Element(el) => static_element(el),
        JSXChild::Text(_) => true,
        _ => false,
    }
}

fn static_element(el: &JSXElement<'_>) -> bool {
    let opening = &el.opening_element;
    let JSXElementName::Identifier(tag) = &opening.name else {
        return false;
    };
    let name = tag.name.as_str();
    let void = matches!(name, "br" | "hr" | "img");
    const TAGS: &[&str] = &[
        "a",
        "abbr",
        "article",
        "aside",
        "b",
        "blockquote",
        "caption",
        "code",
        "dd",
        "div",
        "dl",
        "dt",
        "em",
        "figcaption",
        "figure",
        "footer",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "header",
        "i",
        "kbd",
        "li",
        "main",
        "mark",
        "nav",
        "ol",
        "p",
        "pre",
        "section",
        "small",
        "span",
        "strong",
        "sub",
        "sup",
        "table",
        "tbody",
        "td",
        "th",
        "thead",
        "time",
        "tr",
        "ul",
    ];
    if !void && !TAGS.contains(&name) {
        return false;
    }
    if opening.type_arguments.is_some() || el.closing_element.is_none() != void {
        return false;
    }
    opening.attributes.iter().all(|attr| {
        let JSXAttributeItem::Attribute(attr) = attr else {
            return false;
        };
        let JSXAttributeName::Identifier(key) = &attr.name else {
            return false;
        };
        let Some(JSXAttributeValue::StringLiteral(value)) = &attr.value else {
            return false;
        };
        let key = key.name.as_str();
        if matches!((name, key), ("a", "href") | ("img", "src")) {
            let Some(url) = value.value.as_str() else {
                return false;
            };
            return url.starts_with('#')
                || url.starts_with('/')
                || url.starts_with("https://")
                || url.starts_with("http://");
        }
        key.starts_with("aria-")
            || matches!(
                key,
                "class"
                    | "id"
                    | "title"
                    | "lang"
                    | "dir"
                    | "role"
                    | "alt"
                    | "width"
                    | "height"
                    | "datetime"
                    | "colspan"
                    | "rowspan"
                    | "scope"
            )
    }) && el.children.iter().all(static_child)
}

fn files_under(root: &Path, relative: &Path) -> Result<Vec<PathBuf>, Failure> {
    let path = root.join(relative);
    let at = relative.to_string_lossy();
    let report = |e: std::io::Error| fail(&format!("/{at}"), e.to_string());
    let kind = match path.symlink_metadata() {
        Ok(meta) => meta.file_type(),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => return Ok(Vec::new()),
        Err(e) => return Err(report(e)),
    };
    if kind.is_file() {
        return Ok(vec![relative.to_owned()]);
    }
    if !kind.is_dir() {
        return Err(fail(&format!("/{at}"), "copy requires a regular file or directory"));
    }
    let children = fs::read_dir(&path)
        .map_err(report)?
        .map(|entry| entry.map(|entry| relative.join(entry.file_name())).map_err(report))
        .collect::<Result<Vec<_>, _>>()?;
    let mut files = Vec::new();
    for child in children {
        files.extend(files_under(root, &child)?);
    }
    files.sort();
    Ok(files)
}

fn markdown_page(text: &str, at: &str) -> Result<String, Failure> {
    let text = text.replace("\r\n", "\n");
    if !text.starts_with("---\n") {
        return Ok(text);
    }
    let document = front_matter::parse_document(&text)
        .map_err(|error| fail(at, format!("line {}: {}", error.line, error.message)))?;
    let mut page = String::from("---\n");
    for (name, value) in document.front {
        match name.as_str() {
            "layout" => {}
            "draft" if value == Value::Bool(true) => page.push_str("status: draft\n"),
            "draft" if value == Value::Bool(false) => {}
            "title" | "description" => {
                page.push_str(&format!("{name}: {value}\n"));
            }
            _ => {
                return Err(fail(
                    at,
                    format!("review Markdown front matter key {name:?} before converting"),
                ));
            }
        }
    }
    page.push_str("---\n");
    page.push_str(&document.body);
    Ok(page)
}
