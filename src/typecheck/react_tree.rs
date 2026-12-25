//! What React can't render in a browser, found where an island renders it: an async component, and `<Link
//! requireAuth>`, which needs the WordPress request. PHP renders both, so the file itself is right.
//! It follows the elements that an island's exports render, and says nothing where a name could mean something else.
use oxc_allocator::Allocator;
use oxc_ast::ast::*;
use oxc_ast_visit::{Visit, walk};
use oxc_parser::Parser;
use oxc_span::SourceType;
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

fn expression(name: &str, value: &Expression) -> Part {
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
    if let Some(Expression::Identifier(of)) = wrapped
        && component(name)
    {
        part.tags.push((of.name.to_string(), of.span.start));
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
                    self.parts.insert(name.clone(), expression(&name, var.init.as_ref()?));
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
        let mut file = File::default();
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
                            Some(value) => (None, Some(expression("default", value))),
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

/// The code of islands that React can't render. `resolve` answers a specifier's project file, `read` its text.
/// `php` says whether a file has PHP's JSX: React's own types refuse `requireAuth` in the others.
pub(super) fn refusals(
    islands: Vec<String>,
    resolve: impl Fn(&str, &str) -> Option<String>,
    read: impl Fn(&str) -> Option<String>,
    php: impl Fn(&str) -> bool,
) -> BTreeSet<Refusal> {
    let mut files: HashMap<String, Option<File>> = HashMap::new();
    let load = |files: &mut HashMap<String, Option<File>>, path: &str| {
        if !files.contains_key(path) {
            files.insert(
                path.to_string(),
                read(path).and_then(|source| File::read(path, &source)),
            );
        }
    };
    // The file and local name that a name imported from `from` stands for.
    let mut found: HashMap<(String, String, String), Option<(String, String)>> = HashMap::new();
    let mut seen = BTreeSet::new();
    let mut out = BTreeSet::new();
    let mut pending = Vec::new();
    for island in islands {
        load(&mut files, &island);
        if let Some(Some(file)) = files.get(&island) {
            let rendered = file.exports.iter().filter(|(name, _)| component(name));
            pending.extend(rendered.map(|(_, local)| (island.clone(), local.clone())));
        }
    }
    while let Some((path, name)) = pending.pop() {
        if !seen.insert((path.clone(), name.clone())) {
            continue;
        }
        let Some(Some(file)) = files.get(&path) else { continue };
        let Some(part) = file.parts.get(&name) else { continue };
        for (tag, at) in part
            .auth
            .iter()
            .filter(|(tag, _)| !part.own.contains(tag) && php(&path))
        {
            if file
                .imports
                .get(tag)
                .is_some_and(|(from, name)| from == "spacepress/app" && name == "Link")
            {
                out.insert(Refusal {
                    file: path.clone(),
                    at: *at,
                    message: format!(
                        "a React island renders `{name}`, and `<{tag} requireAuth>` needs the WordPress request, so the island would stay empty. Leave out `requireAuth`, or pass this part to the island as `children`"
                    ),
                });
            }
        }
        let tags = part.tags.iter().filter(|(tag, _)| !part.own.contains(tag));
        let imports: Vec<_> = tags
            .map(|(tag, at)| (file.imports.get(tag).cloned(), tag.clone(), *at))
            .collect();
        for (import, local, at) in imports {
            let target = match import {
                None => Some((path.clone(), local.clone())),
                Some((from, name)) => found
                    .entry((path.clone(), from.clone(), name.clone()))
                    .or_insert_with(|| {
                        let mut open = vec![(path.clone(), from, name)];
                        let mut tried = BTreeSet::new();
                        while let Some((at, from, name)) = open.pop() {
                            if name == "*" || !tried.insert((at.clone(), from.clone(), name.clone())) {
                                continue;
                            }
                            let Some(next) = resolve(&from, &at) else { continue };
                            load(&mut files, &next);
                            let Some(Some(file)) = files.get(&next) else { continue };
                            if let Some(local) = file.exports.get(&name) {
                                match file.imports.get(local) {
                                    Some((from, name)) => open.push((next, from.clone(), name.clone())),
                                    None => return Some((next, local.clone())),
                                }
                            } else if let Some((from, name)) = file.passed.get(&name) {
                                open.push((next, from.clone(), name.clone()));
                            } else {
                                open.extend(file.stars.iter().map(|from| (next.clone(), from.clone(), name.clone())));
                            }
                        }
                        None
                    })
                    .clone(),
            };
            let Some(target) = target else { continue };
            let is_async = matches!(files.get(&target.0), Some(Some(file)) if file.parts.get(&target.1).is_some_and(|part| part.is_async));
            if is_async {
                out.insert(Refusal {
                    file: path.clone(),
                    at,
                    message: format!(
                        "`{local}` is async, and React can't render an async component in the browser, so the island would stay empty. Load the data in the page and pass it as a prop, or pass `<{local} />` to the island as `children`"
                    ),
                });
            }
            pending.push(target);
        }
    }
    out
}
