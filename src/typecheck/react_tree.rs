//! What React can't render in a browser, found where an island renders it: an async component, and `<Link
//! requireAuth>`, which needs the WordPress request. PHP renders both, so the file itself is right.
//! It follows the elements that an island's exports render, and says nothing where a name could mean something else.
use oxc_allocator::Allocator;
use oxc_ast::ast::*;
use oxc_ast_visit::{Visit, walk};
use oxc_parser::Parser;
use oxc_span::{GetSpan, SourceType};
use std::collections::{BTreeSet, HashMap, HashSet};

/// One thing React can't render: the file as written, the byte offset in it, and why.
#[derive(Clone, PartialEq, Eq, PartialOrd, Ord)]
pub(super) struct Refusal {
    pub file: String,
    pub at: u32,
    pub message: String,
}

#[derive(Default)]
struct Part {
    is_async: bool,
    /// The components it renders as an element.
    tags: Vec<(String, u32)>,
    /// Elements with `requireAuth`.
    auth: Vec<(String, u32)>,
    /// The component it only gives another name: `const Fast = Card` or `memo(Card)`.
    alias: Option<String>,
    /// Names it declares itself: a parameter or variable that hides the file's own.
    own: HashSet<String>,
}

#[derive(Default)]
struct File {
    /// Local name → specifier and the name there (`default`, or `*` for a namespace).
    imports: HashMap<String, (String, String)>,
    parts: HashMap<String, Part>,
    /// Exported name → local name.
    exports: HashMap<String, String>,
    /// Exported name → specifier and the name there.
    passed: HashMap<String, (String, String)>,
    stars: Vec<String>,
    /// `// @ts-nocheck` stands before its code.
    unchecked: bool,
}

impl<'a> Visit<'a> for Part {
    fn visit_binding_identifier(&mut self, it: &BindingIdentifier<'a>) {
        self.own.insert(it.name.to_string());
    }
    fn visit_jsx_opening_element(&mut self, it: &JSXOpeningElement<'a>) {
        if let JSXElementName::IdentifierReference(name) = &it.name {
            self.tags.push((name.name.to_string(), it.span.start));
            let auth = it.attributes.iter().any(|item| {
                let JSXAttributeItem::Attribute(item) = item else {
                    return false;
                };
                let on = match &item.value {
                    None => true,
                    Some(JSXAttributeValue::ExpressionContainer(value)) => {
                        matches!(&value.expression, JSXExpression::BooleanLiteral(value) if value.value)
                    }
                    Some(_) => false,
                };
                on && matches!(&item.name, JSXAttributeName::Identifier(name) if name.name == "requireAuth")
            });
            if auth {
                self.auth.push((name.name.to_string(), it.span.start));
            }
        }
        walk::walk_jsx_opening_element(self, it);
    }
}

fn function(func: &Function) -> Part {
    let mut part = Part {
        is_async: func.r#async,
        ..Part::default()
    };
    walk::walk_function(&mut part, func, oxc_syntax::scope::ScopeFlags::empty());
    if let Some(id) = &func.id {
        part.own.remove(id.name.as_str());
    }
    part
}

/// Whether JSX can render this name: `<card />` is an HTML element.
fn component(name: &str) -> bool {
    name == "default" || name.starts_with(|first: char| first.is_ascii_uppercase())
}

fn expression(value: &Expression) -> Part {
    let mut part = Part {
        is_async: match value.get_inner_expression() {
            Expression::ArrowFunctionExpression(arrow) => arrow.r#async,
            Expression::FunctionExpression(func) => func.r#async,
            _ => false,
        },
        ..Part::default()
    };
    part.visit_expression(value);
    // `const Fast = Card` and `memo(Card)` render Card.
    let wrapped = match value.get_inner_expression() {
        Expression::CallExpression(call) => {
            let name = match &call.callee {
                Expression::Identifier(name) => name.name.as_str(),
                Expression::StaticMemberExpression(member) => member.property.name.as_str(),
                _ => "",
            };
            let first = call.arguments.first().and_then(|first| first.as_expression());
            first.filter(|_| matches!(name, "memo" | "forwardRef"))
        }
        value => Some(value),
    };
    if let Some(Expression::Identifier(of)) = wrapped {
        part.alias = Some(of.name.to_string());
    }
    part
}

impl File {
    fn declare(&mut self, declaration: &Declaration) -> Vec<String> {
        match declaration {
            Declaration::FunctionDeclaration(func) => {
                let Some(id) = &func.id else { return Vec::new() };
                self.parts.insert(id.name.to_string(), function(func));
                vec![id.name.to_string()]
            }
            Declaration::VariableDeclaration(vars) => vars
                .declarations
                .iter()
                .filter_map(|var| {
                    let name = var.id.get_identifier_name()?.to_string();
                    self.parts.insert(name.clone(), expression(var.init.as_ref()?));
                    Some(name)
                })
                .collect(),
            Declaration::ClassDeclaration(class) => {
                let Some(id) = &class.id else { return Vec::new() };
                let mut part = Part::default();
                part.visit_class(class);
                part.own.remove(id.name.as_str());
                self.parts.insert(id.name.to_string(), part);
                vec![id.name.to_string()]
            }
            _ => Vec::new(),
        }
    }

    fn read(path: &str, source: &str) -> Option<File> {
        let kind = SourceType::from_path(path).ok()?;
        let arena = Allocator::default();
        let program = Parser::new(&arena, source, kind).parse().program;
        let code = program.directives.first().map(|first| first.span.start);
        let code = code
            .or(program.body.first().map(|first| first.span().start))
            .unwrap_or(0);
        let mut comments = program.comments.iter().take_while(|comment| comment.span.start < code);
        let mut file = File {
            unchecked: comments.any(|comment| {
                let text = comment.content_span().source_text(source);
                text.trim_start_matches(['/', '*', ' ', '\t'])
                    .starts_with("@ts-nocheck")
            }),
            ..File::default()
        };
        for statement in &program.body {
            match statement {
                Statement::ImportDeclaration(import) if !import.import_kind.is_type() => {
                    let Some(from) = import.source.value.as_str() else {
                        continue;
                    };
                    for item in import.specifiers.iter().flatten() {
                        let (local, name) = match item {
                            ImportDeclarationSpecifier::ImportSpecifier(item) => {
                                (&item.local, item.imported.name().to_string())
                            }
                            ImportDeclarationSpecifier::ImportDefaultSpecifier(item) => (&item.local, "default".into()),
                            ImportDeclarationSpecifier::ImportNamespaceSpecifier(item) => (&item.local, "*".into()),
                        };
                        file.imports.insert(local.name.to_string(), (from.to_string(), name));
                    }
                }
                Statement::ExportDeclaration(export) => {
                    for name in file.declare(&export.declaration) {
                        file.exports.insert(name.clone(), name);
                    }
                }
                Statement::ExportNamedDeclaration(export) => {
                    for item in &export.specifiers {
                        file.exports
                            .insert(item.exported.name().to_string(), item.local.name().to_string());
                    }
                }
                Statement::ExportFromDeclaration(export) => {
                    let Some(from) = export.source.value.as_str() else {
                        continue;
                    };
                    for item in &export.specifiers {
                        let there = (from.to_string(), item.local.name().to_string());
                        file.passed.insert(item.exported.name().to_string(), there);
                    }
                }
                Statement::ExportDefaultDeclaration(export) => {
                    let (name, part) = match &export.declaration {
                        ExportDefaultDeclarationKind::FunctionDeclaration(func) => {
                            (func.id.as_ref().map(|id| id.name.to_string()), Some(function(func)))
                        }
                        kind => match kind.as_expression() {
                            Some(Expression::Identifier(id)) => (Some(id.name.to_string()), None),
                            Some(value) => (None, Some(expression(value))),
                            None => (None, None),
                        },
                    };
                    let name = name.unwrap_or_else(|| "default".into());
                    if let Some(part) = part {
                        file.parts.insert(name.clone(), part);
                    }
                    file.exports.insert("default".into(), name);
                }
                Statement::ExportAllDeclaration(export) if export.exported.is_none() => {
                    file.stars.extend(export.source.value.as_str().map(str::to_string));
                }
                statement => {
                    if let Some(declaration) = statement.as_declaration() {
                        file.declare(declaration);
                    }
                }
            }
        }
        Some(file)
    }
}

/// A file and a name declared in it.
type Place = (String, String);

struct Tree<Resolve, Read> {
    resolve: Resolve,
    read: Read,
    files: HashMap<String, Option<File>>,
    found: HashMap<Place, Option<Place>>,
}

impl<Resolve: Fn(&str, &str) -> Option<String>, Read: Fn(&str) -> Option<String>> Tree<Resolve, Read> {
    fn file(&mut self, path: &str) -> Option<&File> {
        if !self.files.contains_key(path) {
            let file = (self.read)(path).and_then(|source| File::read(path, &source));
            self.files.insert(path.to_string(), file);
        }
        self.files[path].as_ref()
    }

    /// Where the component is declared that `name` means in `path`, through imports, re-exports and aliases.
    fn declared(&mut self, path: &str, name: &str) -> Option<Place> {
        let asked = (path.to_string(), name.to_string());
        if let Some(known) = self.found.get(&asked) {
            return known.clone();
        }
        let mut open = vec![asked.clone()];
        let mut tried = BTreeSet::new();
        let mut answer = None;
        while let Some(place) = open.pop() {
            if !tried.insert(place.clone()) {
                continue;
            }
            let Some(file) = self.file(&place.0) else { continue };
            if let Some((from, name)) = file.imports.get(&place.1).cloned() {
                open.extend(self.exported(&place.0, &from, &name));
            } else if let Some(part) = file.parts.get(&place.1) {
                match &part.alias {
                    Some(of) => open.push((place.0, of.clone())),
                    None => {
                        answer = Some(place);
                        break;
                    }
                }
            }
        }
        self.found.insert(asked, answer.clone());
        answer
    }

    /// The places that `name`, imported from `from` in `path`, can stand for.
    fn exported(&mut self, path: &str, from: &str, name: &str) -> Vec<Place> {
        let mut open = vec![(path.to_string(), from.to_string(), name.to_string())];
        let mut tried = BTreeSet::new();
        while let Some(step) = open.pop() {
            if step.2 == "*" || !tried.insert(step.clone()) {
                continue;
            }
            let Some(next) = (self.resolve)(&step.1, &step.0) else {
                continue;
            };
            let Some(file) = self.file(&next) else { continue };
            if let Some(local) = file.exports.get(&step.2) {
                return vec![(next.clone(), local.clone())];
            }
            let more: Vec<_> = match file.passed.get(&step.2) {
                Some((from, name)) => vec![(next.clone(), from.clone(), name.clone())],
                None => file
                    .stars
                    .iter()
                    .map(|from| (next.clone(), from.clone(), step.2.clone()))
                    .collect(),
            };
            open.extend(more);
        }
        Vec::new()
    }
}

/// The code of islands that React can't render. `resolve` answers a specifier's project file, `read` its text.
/// `php` says whether a file has PHP's JSX: React's own types refuse `requireAuth` in the others. A file with
/// `// @ts-nocheck` is left alone, with what it renders.
pub(super) fn refusals(
    islands: Vec<String>,
    resolve: impl Fn(&str, &str) -> Option<String>,
    read: impl Fn(&str) -> Option<String>,
    php: impl Fn(&str) -> bool,
) -> BTreeSet<Refusal> {
    let mut tree = Tree {
        resolve,
        read,
        files: HashMap::new(),
        found: HashMap::new(),
    };
    let mut pending = Vec::new();
    for island in islands {
        let Some(file) = tree.file(&island) else { continue };
        let exports = file.exports.iter().filter(|(name, _)| component(name));
        let exports: Vec<_> = exports.map(|(_, local)| local.clone()).collect();
        pending.extend(exports.iter().filter_map(|local| tree.declared(&island, local)));
    }
    let mut seen = BTreeSet::new();
    let mut out = BTreeSet::new();
    while let Some((path, name)) = pending.pop() {
        if !seen.insert((path.clone(), name.clone())) {
            continue;
        }
        let Some(file) = tree.file(&path).filter(|file| !file.unchecked) else {
            continue;
        };
        // An async export can be a helper. An async component is refused where an element renders it.
        let Some(part) = file.parts.get(&name).filter(|part| !part.is_async) else {
            continue;
        };
        let link = |tag: &String| {
            let from = file.imports.get(tag);
            !part.own.contains(tag) && from.is_some_and(|(from, name)| from == "spacepress/app" && name == "Link")
        };
        for (tag, at) in part.auth.iter().filter(|(tag, _)| link(tag) && php(&path)) {
            out.insert(Refusal {
                file: path.clone(),
                at: *at,
                message: format!(
                    "a React island renders `{name}`, and `<{tag} requireAuth>` needs the WordPress request, so the island would stay empty. Leave out `requireAuth`, or pass this part to the island as `children`"
                ),
            });
        }
        let tags: Vec<_> = part
            .tags
            .iter()
            .filter(|(tag, _)| !part.own.contains(tag))
            .cloned()
            .collect();
        for (tag, at) in tags {
            let Some(target) = tree.declared(&path, &tag) else {
                continue;
            };
            let part = tree.file(&target.0).and_then(|file| file.parts.get(&target.1));
            if part.is_some_and(|part| part.is_async) {
                out.insert(Refusal {
                    file: path.clone(),
                    at,
                    message: format!(
                        "`{tag}` is async, and React can't render an async component in the browser, so the island would stay empty. Load the data in the page and pass it as a prop, or pass `<{tag} />` to the island as `children`"
                    ),
                });
            }
            pending.push(target);
        }
    }
    out
}
