//! Text of the component files a page renders. The file owns its text, so a literal shown on two
//! pages has one value. Unlike a page, a component's conditional branches are read too: which text
//! an editor may see is decided by rendering the page as that editor, never here. That goes for the
//! text of a `page.tsx` that is not one of its own fields too, such as markup in a component's prop.

use super::*;
use indexmap::{IndexMap, IndexSet};
use std::collections::BTreeSet;
use std::path::{Path, PathBuf};

mod uses;

/// How compiled code names a file as the owner of a field. A route id never holds a colon.
const OWNER: &str = "file:";

#[derive(Debug, Clone, Default)]
pub struct Components {
    pub files: IndexMap<String, ComponentFile>,
    /// By file id, the reads that can show text of an object. Any file can read the text of one that
    /// opts in, so a page shows an edit whether or not its own text can be edited.
    pub reads: HashMap<u32, Vec<Read>>,
    /// The names of those texts in their objects.
    pub names: HashSet<String>,
    modules: HashMap<usize, Module>,
    types: uses::Types,
    constants: uses::Constants,
    /// Texts that a type may not let anyone change.
    fixed: HashSet<FieldRef>,
    /// By page or layout, the texts its code uses where a render does not tell.
    used: HashMap<String, BTreeSet<FieldRef>>,
}

/// A module of the app, as far as its use of texts goes.
#[derive(Debug, Clone)]
struct Module {
    file: Option<String>,
    imports: Vec<usize>,
    /// None for JavaScript.
    reads: Option<uses::Reads>,
}

#[derive(Debug, Clone)]
pub struct ComponentFile {
    pub file_id: u32,
    /// [`OWNER`] and the path below the app's source root.
    pub owner: String,
    pub source_hash: String,
    pub fields: Vec<EditableField>,
    /// More than one page, layout or other view can show text of this file.
    shared: bool,
    /// The fixed paths that can show each field: open pages, then guarded ones.
    shown_on: Vec<(BTreeSet<String>, BTreeSet<String>)>,
    /// Fields that pages without one fixed address can show too.
    elsewhere: BTreeSet<usize>,
    /// The fixed paths whose code uses a field where a render does not tell.
    used_on: HashMap<usize, BTreeSet<String>>,
    /// The name of each field that is a property of an object, by key.
    names: HashMap<String, String>,
}

impl ComponentFile {
    fn new(file_id: u32, file: &str, extracted: ExtractedSource, names: HashMap<String, String>) -> Option<Self> {
        (!extracted.fields.is_empty()).then(|| Self {
            file_id,
            owner: format!("{OWNER}{file}"),
            source_hash: extracted.source_hash,
            shown_on: vec![Default::default(); extracted.fields.len()],
            fields: extracted.fields,
            shared: false,
            elsewhere: BTreeSet::new(),
            used_on: HashMap::new(),
            names,
        })
    }
}

impl Components {
    /// Adds a module of the app. `file`: its path below the source root, for one that runs on the server.
    /// `listed`: an open page imports it, so its text can be edited.
    pub fn add(
        &mut self,
        (id, file_id): (usize, u32),
        path: &str,
        file: Option<&str>,
        source: &str,
        imports: Vec<usize>,
        listed: bool,
    ) {
        let alloc = Allocator::default();
        let parsed = Parser::new(&alloc, source, source_type(path)).parse();
        self.types.read(&parsed.program);
        let reads = if let Some(file) = file {
            let (extracted, found) = extract(file, source);
            let reads = uses::Reads::of(&parsed.program, &found.reads);
            if !found.reads.is_empty() {
                self.reads.insert(file_id, found.reads);
            }
            if listed
                && is_component_path(file)
                && let Some(component) = ComponentFile::new(file_id, file, extracted, found.names)
            {
                self.names.extend(component.names.values().cloned());
                self.constants.texts.extend(found.constants.texts);
                self.constants.tables.extend(found.constants.tables);
                self.files.insert(file.to_owned(), component);
            }
            reads
        } else {
            // One that runs in the browser shows the text of its props from the code.
            uses::Reads::of(&parsed.program, &[])
        };
        let module = Module {
            file: file.map(str::to_owned),
            imports,
            reads: Some(reads),
        };
        self.modules.insert(id, module);
    }

    /// Adds a JavaScript module.
    pub fn add_script(&mut self, id: usize, imports: Vec<usize>) {
        let module = Module {
            file: None,
            imports,
            reads: None,
        };
        self.modules.insert(id, module);
    }

    /// Once every module is there: which texts have to stay as they are, and which of them the code of
    /// each of these pages and layouts uses.
    pub fn finish(&mut self, views: impl Iterator<Item = (String, usize)>) {
        self.files.sort_keys();
        for (index, file) in self.files.values().enumerate() {
            let fixed = file
                .fields
                .iter()
                .enumerate()
                .filter(|(_, field)| self.types.fix(field));
            self.fixed.extend(fixed.map(|(at, _)| (index, at)));
        }
        self.used = views.map(|(view, id)| (view, self.used_by(id))).collect();
    }

    fn tree(&self, id: usize) -> HashSet<usize> {
        let (mut seen, mut pending) = (HashSet::new(), vec![id]);
        while let Some(id) = pending.pop() {
            if seen.insert(id) {
                pending.extend(self.modules.get(&id).into_iter().flat_map(|module| &module.imports));
            }
        }
        seen
    }

    fn text_file(&self, id: usize) -> Option<(usize, &ComponentFile)> {
        let (index, _, file) = self.files.get_full(self.modules.get(&id)?.file.as_ref()?)?;
        Some((index, file))
    }

    fn used_by(&self, id: usize) -> BTreeSet<FieldRef> {
        let tree = self.tree(id);
        let mut names = HashSet::new();
        // One file can hand an object to another, so a read of any property can be one of any object.
        let mut any = false;
        let mut used = BTreeSet::new();
        let modules = || tree.iter().filter_map(|id| Some((id, self.modules.get(id)?)));
        let called = modules().filter_map(|(_, module)| module.reads.as_ref());
        let called: HashSet<&str> = called.flat_map(uses::Reads::called).collect();
        for (id, module) in modules() {
            if let Some(reads) = &module.reads {
                names.extend(reads.names(&called));
                any |= reads.any(&self.constants, &called);
            }
            // Browser code and JavaScript have the texts of the code they import.
            if module.file.is_none() {
                for (index, file) in self.tree(*id).into_iter().filter_map(|id| self.text_file(id)) {
                    used.extend((0..file.fields.len()).map(|at| (index, at)));
                }
            }
        }
        for (index, file) in tree.iter().filter_map(|id| self.text_file(*id)) {
            for (at, field) in file.fields.iter().enumerate() {
                let name = file.names.get(&field.key);
                if name.is_some_and(|name| any || names.contains(name.as_str())) {
                    used.insert((index, at));
                }
            }
        }
        used
    }
}

/// The field a compiled function can show: positions in [`Components::files`] and its fields.
pub type FieldRef = (usize, usize);

fn source_type(file: &str) -> SourceType {
    if file.ends_with(".tsx") {
        SourceType::tsx()
    } else {
        SourceType::ts()
    }
}

/// Whether text in this file, named below the app's source root, may be edited this way.
pub fn is_component_path(file: &str) -> bool {
    (file.ends_with(".tsx") || file.ends_with(".ts"))
        && !file.ends_with(".d.ts")
        && !file.split('/').any(|part| {
            part.is_empty()
                || part.starts_with('.')
                || matches!(part, "node_modules" | "_generated" | "dist")
                || part.contains(['\\', ':'])
                || part.chars().any(char::is_control)
        })
        && !is_route_file(file)
}

/// Layouts and error views are never part of a page's editor.
fn is_route_file(file: &str) -> bool {
    file.starts_with("app/")
        && matches!(
            file.rsplit('/').next(),
            Some("layout.tsx" | "route.ts" | "not-found.tsx" | "error.tsx" | "login.tsx" | "opengraph-image.tsx")
        )
}

fn is_page(file: &str) -> bool {
    file.starts_with("app/") && file.ends_with("/page.tsx")
}

pub fn apply_overrides(file: &str, source: &str, overrides: &Map<String, Value>) -> Result<WritebackResult, String> {
    patch(source, overrides, &|source| extract(file, source).0)
}

/// Brings a site's edits of `file`, named below the app's source `root`, into its `source`.
pub fn write_back(
    fs: &dyn crate::loader::Fs,
    root: &Path,
    file: &str,
    source: &str,
    overrides: &Map<String, Value>,
) -> Result<WritebackResult, String> {
    if !is_component_path(file) {
        return Err("invalid component path in content page export".into());
    }
    if !imported_by_page(fs, root, file) {
        return Ok(WritebackResult::Conflict(
            "no page of this checkout imports the file".into(),
        ));
    }
    apply_overrides(file, source, overrides)
}

/// A read's place, and whether its value goes straight into the markup.
type Read = ((u32, u32), bool);

/// What a file says about the texts of objects, its own and those of other files.
#[derive(Default)]
struct Copy {
    reads: Vec<Read>,
    /// The name of each text by the key of its field.
    names: HashMap<String, String>,
    constants: uses::Constants,
}

fn extract(file: &str, source: &str) -> (ExtractedSource, Copy) {
    let alloc = Allocator::default();
    let parsed = Parser::new(&alloc, source, source_type(file)).parse();
    let program = &parsed.program;
    let closed = !parsed.diagnostics.is_empty()
        || program
            .directives
            .iter()
            .any(|d| matches!(d.directive.as_str(), "use client" | "use interactive"))
        // Each file opts in for itself with `export const editable = true`.
        || !program
            .body
            .iter()
            .any(|stmt| matches!(stmt, a::Statement::ExportDeclaration(export) if editable_export(export) == Some(true)));
    let mut walk = Walk::default();
    walk.fields.checked = true;
    if is_page(file) {
        walk.fields.owned = extract_source(source)
            .fields
            .iter()
            .map(|field| field.expr_span)
            .collect();
    }
    if closed {
        walk.visit_program(program);
        walk.fields.fields.clear();
    } else {
        walk.fields.uses.visit_program(program);
        // Another file can read an exported list, and would show the one in the code.
        for stmt in &program.body {
            if let a::Statement::ExportDeclaration(export) = stmt
                && let a::Declaration::VariableDeclaration(decl) = &export.declaration
            {
                for d in &decl.declarations {
                    if let a::BindingPattern::BindingIdentifier(id) = &d.id {
                        *walk.fields.uses.reads.entry(id.name.to_string()).or_default() += 1;
                    }
                }
            }
        }
        let constants = || {
            program.body.iter().filter_map(|stmt| match stmt {
                a::Statement::VariableDeclaration(decl) => Some(&**decl),
                a::Statement::ExportDeclaration(export) => match &export.declaration {
                    a::Declaration::VariableDeclaration(decl) => Some(&**decl),
                    _ => None,
                },
                _ => None,
            })
        };
        for decl in constants() {
            walk.fields.collect_arrays(decl);
        }
        walk.visit_program(program);
        for decl in constants().filter(|decl| decl.kind == a::VariableDeclarationKind::Const) {
            for d in &decl.declarations {
                if let a::BindingPattern::BindingIdentifier(id) = &d.id
                    && id.name != "metadata"
                    && let Some(init) = &d.init
                    && let a::Expression::ObjectExpression(object) = init.get_inner_expression()
                {
                    walk.copy_object(object);
                    walk.copy.constants.texts.insert(id.name.to_string());
                    if object.properties.iter().all(|property| {
                        matches!(property, a::ObjectPropertyKind::ObjectProperty(p)
                            if matches!(p.value.get_inner_expression(), a::Expression::ObjectExpression(_)))
                    }) {
                        walk.copy.constants.tables.insert(id.name.to_string());
                    }
                }
            }
        }
    }
    (
        ExtractedSource {
            source_hash: source_hash(source),
            fields: walk.fields.fields,
            comments: program.comments.iter().map(|comment| comment.span).collect(),
        },
        walk.copy,
    )
}

/// Where a value is used.
#[derive(Clone, Copy)]
enum Spot<'t> {
    /// Straight into the markup of this element.
    Shown(Option<&'t str>),
    /// A prop of this component.
    Prop { tag: &'t str, name: &'t str },
}

#[derive(Default)]
struct Walk {
    fields: Extractor,
    copy: Copy,
    /// What an editor calls each property read above, from where it is shown first.
    labels: HashMap<String, String>,
}

impl Walk {
    fn push(&mut self, key: &str, label: String, literal: &a::StringLiteral<'_>, prop: bool) {
        let Some(value) = literal.value.as_str() else { return };
        let span = (literal.span.start, literal.span.end);
        if self.fields.owned.contains(&span) {
            return;
        }
        let key = self.fields.alloc_key(key);
        let place = self.fields.place.clone();
        self.fields.fields.push(EditableField {
            key,
            label,
            kind: EditableKind::Text,
            syntax: if prop {
                EditableSyntax::StringLiteral
            } else {
                EditableSyntax::JsxString
            },
            expr_span: span,
            replace_span: span,
            leading_ws: String::new(),
            trailing_ws: String::new(),
            literals: Vec::new(),
            default_value: Value::String(value.to_owned()),
            added: false,
            prop,
            place,
        });
    }

    /// Every string of an object of texts. Only one that a page shows can be edited.
    fn copy_object(&mut self, object: &a::ObjectExpression<'_>) {
        for property in &object.properties {
            let a::ObjectPropertyKind::ObjectProperty(p) = property else {
                continue;
            };
            if p.key.is_computed() || p.shorthand {
                continue;
            }
            match &p.value {
                a::Expression::StringLiteral(literal) => {
                    let name = p.key.static_name().and_then(|name| name.as_str().map(str::to_owned));
                    let label = name.as_ref().and_then(|name| self.labels.get(name).cloned());
                    // The compiler gives the object the literal's span, not a JSX expression.
                    self.push("copy", label.unwrap_or_else(|| "Text".into()), literal, true);
                    if let Some(field) = self.fields.fields.last_mut() {
                        field.prop = false;
                        self.copy.names.extend(name.map(|name| (field.key.clone(), name)));
                    }
                }
                value => {
                    if let a::Expression::ObjectExpression(inner) = value.get_inner_expression() {
                        self.copy_object(inner);
                    }
                }
            }
        }
    }

    /// The strings of a value that a component takes as a prop: `steps={[{ title: "Connect" }]}`. The
    /// walk has read its markup before.
    fn data(&mut self, prefix: &str, name: &str, expr: &a::Expression<'_>) {
        match expr.get_inner_expression() {
            a::Expression::ArrayExpression(array) => {
                if let Some(mut list) = extract_literal_array(name, expr, |key| data_kind(key).is_some())
                    && list.assign_data_kinds()
                {
                    let key = self.fields.alloc_key(prefix);
                    let place = self.fields.place.clone();
                    self.fields.fields.push(EditableField {
                        key,
                        label: humanize_label(name),
                        kind: EditableKind::List(list.item_kind),
                        syntax: EditableSyntax::ArrayLiteral,
                        expr_span: list.span,
                        replace_span: list.span,
                        leading_ws: String::new(),
                        trailing_ws: String::new(),
                        literals: list.literals,
                        default_value: list.default_value,
                        added: false,
                        prop: true,
                        place,
                    });
                    return;
                }
                for item in array.elements.iter().filter_map(|item| item.as_expression()) {
                    self.data(prefix, name, item);
                }
            }
            a::Expression::ObjectExpression(object) => {
                for property in &object.properties {
                    let a::ObjectPropertyKind::ObjectProperty(p) = property else {
                        continue;
                    };
                    let key = p.key.static_name().and_then(|key| key.as_str().map(str::to_owned));
                    let Some(key) = key.filter(|_| !p.shorthand && !p.key.is_computed()) else {
                        continue;
                    };
                    let prefix = format!("{prefix}__{}", sanitize_key(&key));
                    if let a::Expression::StringLiteral(literal) = p.value.get_inner_expression() {
                        let value = literal.value.as_str();
                        if let Some(kind) = data_kind(&key)
                            && value.is_some_and(|value| kind.accepts(value))
                        {
                            self.push(&prefix, value_label(&key), literal, true);
                            if let Some(field) = self.fields.fields.last_mut() {
                                field.kind = kind.into();
                            }
                        }
                    } else {
                        self.data(&prefix, &key, &p.value);
                    }
                }
            }
            _ => {}
        }
    }

    fn value(&mut self, expr: &a::Expression<'_>, spot: Spot<'_>) {
        match expr.get_inner_expression() {
            // `{" "}` only separates.
            a::Expression::StringLiteral(s)
                if s.value.as_str().is_none_or(|v| !v.is_empty() && v.trim().is_empty()) => {}
            a::Expression::StringLiteral(s) => match spot {
                Spot::Shown(tag) => {
                    let label = self.fields.place.label();
                    self.push(text_key(tag), label, s, false);
                }
                Spot::Prop { tag, name } => {
                    let key = format!("{}__{}", sanitize_key(tag), sanitize_key(name));
                    self.push(&key, value_label(name), s, true);
                }
            },
            a::Expression::StaticMemberExpression(member) => self.read(member, spot),
            a::Expression::TemplateLiteral(template) => {
                for expr in &template.expressions {
                    match expr.get_inner_expression() {
                        a::Expression::StaticMemberExpression(member) => self.read(member, spot),
                        _ => self.visit_expression(expr),
                    }
                }
            }
            a::Expression::ConditionalExpression(choice) => {
                self.visit_expression(&choice.test);
                self.value(&choice.consequent, spot);
                self.value(&choice.alternate, spot);
            }
            a::Expression::LogicalExpression(logical) => {
                if logical.operator.is_and() {
                    self.visit_expression(&logical.left);
                } else {
                    self.value(&logical.left, spot);
                }
                self.value(&logical.right, spot);
            }
            a::Expression::CallExpression(call) => {
                if matches!(spot, Spot::Shown(_)) {
                    self.fields.mapped_list(call);
                }
                walk::walk_call_expression(self, call);
            }
            _ => self.visit_expression(expr),
        }
    }

    fn read(&mut self, member: &a::StaticMemberExpression<'_>, spot: Spot<'_>) {
        let mut object = &member.object;
        while let a::Expression::StaticMemberExpression(inner) = object {
            object = &inner.object;
        }
        if member.optional || !matches!(object, a::Expression::Identifier(_)) {
            return self.visit_expression(&member.object);
        }
        let label = match spot {
            Spot::Shown(_) => self.fields.place.label(),
            Spot::Prop { name, .. } => value_label(name),
        };
        self.labels.entry(member.property.name.to_string()).or_insert(label);
        self.copy
            .reads
            .push(((member.span.start, member.span.end), matches!(spot, Spot::Shown(_))));
    }
}

impl<'a> Visit<'a> for Walk {
    fn visit_variable_declaration(&mut self, decl: &a::VariableDeclaration<'a>) {
        self.fields.collect_arrays(decl);
        walk::walk_variable_declaration(self, decl);
    }

    fn visit_jsx_element(&mut self, el: &a::JSXElement<'a>) {
        let Some(tag) = editable_tag(el) else { return };
        let outer = self.fields.place.clone();
        self.fields.place.enter(tag, el.span.start);
        let component = tag.starts_with(|c: char| c.is_ascii_uppercase());
        let text = !matches!(
            tag,
            "Fragment" | "Content" | "Live" | "Form" | "Pagination" | "Search" | "Comments" | "LoginForm"
        );
        for item in &el.opening_element.attributes {
            let a::JSXAttributeItem::Attribute(attr) = item else {
                walk::walk_jsx_attribute_item(self, item);
                continue;
            };
            let a::JSXAttributeName::Identifier(name) = &attr.name else {
                continue;
            };
            let name = name.name.as_str();
            // A handler runs in the browser or on another request.
            if name
                .strip_prefix("on")
                .is_some_and(|rest| rest.starts_with(|c: char| c.is_ascii_uppercase()))
            {
                continue;
            }
            match &attr.value {
                Some(a::JSXAttributeValue::ExpressionContainer(c))
                    if !matches!(
                        c.expression,
                        a::JSXExpression::StringLiteral(_) | a::JSXExpression::EmptyExpression(_)
                    ) =>
                {
                    let expr = c.expression.to_expression();
                    if !(text && component) {
                        self.visit_expression(expr);
                        continue;
                    }
                    let shown = self.fields.attr_kind(tag, name) == Some(EditableScalarKind::Text);
                    let place = self.fields.place.clone();
                    self.fields.place.enter_value(name, shown, attr.span.start);
                    if shown {
                        self.value(expr, Spot::Prop { tag, name });
                    } else {
                        self.visit_expression(expr);
                        self.data(&format!("{}__{}", sanitize_key(tag), sanitize_key(name)), name, expr);
                    }
                    self.fields.place = place;
                }
                Some(a::JSXAttributeValue::Element(el)) => self.visit_jsx_element(el),
                Some(a::JSXAttributeValue::Fragment(fragment)) => self.visit_jsx_fragment(fragment),
                _ if text => self.fields.attribute(tag, attr),
                _ => {}
            }
        }
        self.children(&el.children, Some(tag));
        self.fields.place = outer;
    }

    fn visit_jsx_fragment(&mut self, fragment: &a::JSXFragment<'a>) {
        self.children(&fragment.children, None);
    }

    fn visit_object_property(&mut self, property: &a::ObjectProperty<'a>) {
        let place = self.fields.place.clone();
        if let Some(name) = property.key.static_name()
            && let Some(name) = name.as_str()
            && data_kind(name) == Some(EditableScalarKind::Text)
        {
            self.fields.place.enter_value(name, true, property.span.start);
        }
        walk::walk_object_property(self, property);
        self.fields.place = place;
    }
}

impl Walk {
    fn children(&mut self, children: &[a::JSXChild<'_>], tag: Option<&str>) {
        for child in children {
            match child {
                a::JSXChild::Text(_) => self.fields.child(child, tag),
                a::JSXChild::Element(el) => self.visit_jsx_element(el),
                a::JSXChild::Fragment(fragment) => self.visit_jsx_fragment(fragment),
                a::JSXChild::ExpressionContainer(c) => {
                    if !matches!(c.expression, a::JSXExpression::EmptyExpression(_)) {
                        self.value(c.expression.to_expression(), Spot::Shown(tag));
                    }
                }
                a::JSXChild::Spread(spread) => self.visit_expression(&spread.expression),
            }
        }
    }
}

/// Decides which pages can show which text, from the functions each one calls. Pages without any
/// editable text stop being editable, and files no editor can open a page of are dropped.
pub fn settle(
    app: &mut crate::schema::App,
    texts: &HashMap<String, HashSet<FieldRef>>,
    calls: &HashMap<String, HashSet<String>>,
) {
    let fixed = std::mem::take(&mut app.editable_components.fixed);
    let used = std::mem::take(&mut app.editable_components.used);
    let used_by = |files: Vec<&String>| -> BTreeSet<FieldRef> {
        let used = files.into_iter().filter_map(|file| used.get(file)).flatten();
        used.filter(|text| !fixed.contains(text)).copied().collect()
    };
    let component = |file: &str| app.files.get(file).and_then(|f| f.component.as_deref());
    let reach = |roots: Vec<&str>| -> BTreeSet<FieldRef> {
        let (mut seen, mut pending, mut found) = (HashSet::new(), roots, BTreeSet::new());
        while let Some(name) = pending.pop() {
            if seen.insert(name) {
                found.extend(
                    texts
                        .get(name)
                        .into_iter()
                        .flatten()
                        .filter(|text| !fixed.contains(text)),
                );
                pending.extend(calls.get(name).into_iter().flatten().map(String::as_str));
            }
        }
        found
    };
    let mut files = std::mem::take(&mut app.editable_components.files);
    let mut views: HashMap<usize, usize> = HashMap::new();
    let mut count = |found: &BTreeSet<FieldRef>| {
        for file in found.iter().map(|(file, _)| *file).collect::<BTreeSet<_>>() {
            *views.entry(file).or_default() += 1;
        }
    };
    let mut bodies: HashMap<String, BTreeSet<FieldRef>> = HashMap::new();
    for route in app.routes.iter().chain(&app.not_found).chain(&app.login) {
        let parts = route.layouts.iter().chain(&route.page).chain(&route.error);
        let mut found = reach(parts.clone().filter_map(|file| component(file)).collect());
        found.extend(used_by(parts.collect()));
        count(&found);
        let guarded = route
            .layouts
            .iter()
            .chain(&route.page)
            .any(|file| app.files.get(file).is_some_and(|f| f.guard.is_some()));
        let parts = route.layouts.iter().chain(&route.page);
        let used = used_by(parts.clone().collect());
        let mut found = reach(parts.filter_map(|f| component(f)).collect());
        found.extend(&used);
        for (file, field) in found {
            let unseen = used.contains(&(file, field));
            let file = &mut files[file];
            let (open, closed) = &mut file.shown_on[field];
            // A pattern such as `/team/:id` is no address to name.
            if route.is_literal() && route.page.is_some() {
                if guarded { closed } else { open }.insert(route.pattern.clone());
                if unseen {
                    file.used_on.entry(field).or_default().insert(route.pattern.clone());
                }
            } else {
                file.elsewhere.insert(field);
            }
        }
        let mut found = reach(route.error.iter().filter_map(|f| component(f)).collect());
        found.extend(used_by(route.error.iter().collect()));
        for (file, field) in found {
            files[file].elsewhere.insert(field);
        }
        if app.editable_tsx.get(&route.id).is_some_and(|page| page.open) {
            let body = route.page.iter().filter_map(|file| component(file)).collect();
            bodies.insert(route.id.clone(), reach(body));
        }
    }
    // Every ordinary WordPress page has this layout around it.
    if let Some(layout) = &app.page_layout {
        let parts = layout.layouts.iter().chain(&layout.error);
        let mut found = reach(parts.clone().filter_map(|file| component(file)).collect());
        found.extend(used_by(parts.collect()));
        count(&found);
        for (file, field) in found {
            files[file].elsewhere.insert(field);
        }
    }
    let mut listed = BTreeSet::new();
    for (route, body) in &bodies {
        let page = app.editable_tsx.get_mut(route).expect("an editable page");
        for &(file, field) in body {
            let (name, component) = files.get_index(file).expect("a component file");
            listed.insert(file);
            page.components
                .entry(name.clone())
                .or_default()
                .push(component.fields[field].key.clone());
        }
    }
    app.editable_tsx
        .retain(|_, page| !page.open || !page.fields.is_empty() || !page.components.is_empty());
    for route in &mut app.routes {
        route.editable_tsx = app.editable_tsx.get(&route.id).is_some_and(|page| page.open);
    }
    for (index, file) in files.values_mut().enumerate() {
        file.shared = views.get(&index).is_some_and(|n| *n > 1);
    }
    let mut index = 0;
    files.retain(|_, _| {
        index += 1;
        listed.contains(&(index - 1))
    });
    app.editable_components.files = files;
}

impl Components {
    /// `$schema['app']['editableTsxFiles']`
    pub(super) fn php(&self) -> Map<String, Value> {
        let names = names(self.files.keys());
        let mut out = Map::new();
        for ((path, file), name) in self.files.iter().zip(names) {
            // Fields of one component are shown on the same pages, so list each set once.
            let mut sets: IndexSet<&(BTreeSet<String>, BTreeSet<String>)> = IndexSet::new();
            let mut fields = Map::new();
            for (at, (field, shown_on)) in file.fields.iter().zip(&file.shown_on).enumerate() {
                let mut spec = field_spec_json(field);
                if field.prop {
                    spec["prop"] = Value::Bool(true);
                }
                if file.elsewhere.contains(&at) {
                    spec["more"] = Value::Bool(true);
                }
                if let Some(paths) = file.used_on.get(&at) {
                    spec["usedOn"] = paths.iter().cloned().collect();
                }
                spec["on"] = sets.insert_full(shown_on).0.into();
                fields.insert(field.key.clone(), spec);
            }
            let sets = |guarded: bool| -> Vec<_> {
                sets.iter()
                    .map(|(open, closed)| if guarded { closed } else { open })
                    .collect()
            };
            out.insert(
                path.clone(),
                serde_json::json!({
                    "name": name,
                    "shared": file.shared,
                    "sourceHash": file.source_hash,
                    "fields": fields,
                    "pages": sets(false),
                    "guarded": sets(true),
                }),
            );
        }
        out
    }
}

/// `components/closing-banner.tsx` is "Closing banner". Files with one name add their folder.
fn names<'a>(files: impl Iterator<Item = &'a String>) -> Vec<String> {
    let parts: Vec<(String, String)> = files
        .map(|file| {
            let mut parts: Vec<&str> = file.split('/').collect();
            let mut stem = parts.pop().and_then(|name| name.split('.').next()).unwrap_or_default();
            if matches!(stem, "index" | "page") {
                stem = parts.pop().unwrap_or(stem);
            }
            (
                humanize_label(stem),
                parts.last().map(|dir| humanize_label(dir)).unwrap_or_default(),
            )
        })
        .collect();
    let mut seen: HashMap<&str, usize> = HashMap::new();
    for (name, _) in &parts {
        *seen.entry(name).or_default() += 1;
    }
    parts
        .iter()
        .map(|(name, dir)| {
            if seen[name.as_str()] > 1 && !dir.is_empty() {
                format!("{name} ({dir})")
            } else {
                name.clone()
            }
        })
        .collect()
}

/// Whether a page of this checkout imports `file`, as the compiler follows imports. A site can only
/// name such a file for `spacepress sync` to change.
fn imported_by_page(fs: &dyn crate::loader::Fs, root: &Path, file: &str) -> bool {
    let Ok(root) = fs.canonicalize(root) else { return false };
    let target = root.join(file);
    let Ok(table) = crate::app::discover(fs, &root) else {
        return false;
    };
    let mut pending: Vec<PathBuf> = table
        .files
        .iter()
        .filter(|file| file.ends_with("/page.tsx"))
        .map(|file| root.join(file))
        .collect();
    let mut seen = HashSet::new();
    while let Some(path) = pending.pop() {
        if path == target {
            return true;
        }
        if !seen.insert(path.clone()) || !path.starts_with(&root) {
            continue;
        }
        let Ok(source) = fs.read_to_string(&path) else {
            continue;
        };
        let alloc = Allocator::default();
        let parsed = Parser::new(&alloc, &source, source_type(&path.to_string_lossy())).parse();
        for stmt in &parsed.program.body {
            let spec = match stmt {
                a::Statement::ImportDeclaration(import) => import.source.value.as_str(),
                a::Statement::ExportFromDeclaration(export) => export.source.value.as_str(),
                a::Statement::ExportAllDeclaration(export) => export.source.value.as_str(),
                _ => None,
            };
            if let Some(spec) = spec.filter(|spec| spec.starts_with('.'))
                && let Ok(next) =
                    crate::loader::resolve_source(fs, &path.with_file_name(spec), spec, crate::diag::Span::NONE)
            {
                pending.push(next);
            }
        }
    }
    false
}

#[cfg(test)]
mod tests;
