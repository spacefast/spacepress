//! Direct editing of static `sp/app/**/page.tsx` files in Gutenberg with AST-preserving TSX
//! writeback (`spacepress sync`).
//!
//! At compile time, [`extract_source`] parses a static `page.tsx` with `oxc_parser` and extracts
//! literal JSX text nodes, common link/image/copy attributes, and homogeneous literal arrays
//! referenced by the page component. Each extracted field carries:
//! - a deterministic key and human-readable label for the Gutenberg inspector & inline preview;
//! - `expr_span`: the exact `oxc` byte span matching the lowered IR expression (`src/lower.rs`),
//!   so `src/compile.rs` emits `\SpacePress\Wp\EditableTsx::*` runtime lookups at those exact nodes;
//! - `replace_span`: the exact byte span in `page.tsx` that [`apply_overrides`] patches back into
//!   source during `spacepress sync`, preserving surrounding indentation, Tailwind classes,
//!   imports, hooks, and TypeScript types.

use oxc_allocator::Allocator;
use oxc_ast::ast as a;
use oxc_ast_visit::{Visit, walk};
use oxc_parser::Parser;
use oxc_span::SourceType;
use serde_json::{Map, Value};
use sha2::{Digest, Sha256};
use std::collections::{HashMap, HashSet};

pub mod components;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum EditableScalarKind {
    Text,
    Url,
    Media,
}

impl EditableScalarKind {
    fn accepts(&self, value: &str) -> bool {
        matches!(self, Self::Text) || crate::compile::safe_url(value)
    }

    pub fn as_str(&self) -> &'static str {
        match self {
            Self::Text => "text",
            Self::Url => "url",
            Self::Media => "media",
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum EditableListItem {
    Str(EditableScalarKind),
    Obj(Vec<(String, EditableScalarKind)>),
}

impl EditableListItem {
    fn accepts(&self, item: &Value) -> bool {
        match self {
            EditableListItem::Str(kind) => item.as_str().is_some_and(|s| kind.accepts(s)),
            EditableListItem::Obj(props) => item.as_object().is_some_and(|obj| {
                obj.len() == props.len()
                    && props
                        .iter()
                        .all(|(name, kind)| obj.get(name).and_then(Value::as_str).is_some_and(|s| kind.accepts(s)))
            }),
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum EditableKind {
    Text,
    Url,
    Media,
    List(EditableListItem),
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum EditableSyntax {
    JsxText,
    JsxAttribute,
    /// `<p>{"text"}</p>`
    JsxString,
    StringLiteral,
    ArrayLiteral,
}

#[derive(Debug, Clone, PartialEq)]
pub struct EditableField {
    pub key: String,
    pub label: String,
    pub kind: EditableKind,
    pub syntax: EditableSyntax,
    /// Exact byte span of the IR expression node in the file (`start..end`).
    pub expr_span: (u32, u32),
    /// Exact byte span in the source file to replace on sync writeback.
    pub replace_span: (u32, u32),
    /// Preserved leading whitespace for `JSXText` (e.g. `" world"`).
    pub leading_ws: String,
    /// Preserved trailing whitespace for `JSXText` (e.g. `"Hello "`).
    pub trailing_ws: String,
    literals: Vec<ListRow>,
    pub default_value: Value,
    /// Recognized after documents without it were stored. It has a key no earlier field can have,
    /// and a document stores it only once an editor changes it.
    pub added: bool,
    /// A component's prop: its code can test the value instead of showing it.
    pub prop: bool,
    /// Where the field sits on the page. Editor metadata only: never stored, never part of a key.
    place: Place,
}

/// The JSX around a field, as source offsets of the elements that hold it.
#[derive(Debug, Clone, Default, PartialEq)]
struct Place {
    /// Enclosing page sections, outermost first.
    sections: Vec<u32>,
    /// The paragraph, heading or item whose text this is part of.
    line: Option<u32>,
    /// Text of an `h1` or `h2`, which names a section or starts one.
    heading: bool,
    /// What an editor calls text here: the nearest paragraph, heading, link and so on.
    label: Option<String>,
}

impl Place {
    /// Moves into an element.
    fn enter(&mut self, tag: &str, start: u32) {
        let component = tag.starts_with(|c: char| c.is_ascii_uppercase());
        if matches!(tag, "section" | "article" | "header" | "footer" | "aside" | "nav")
            // Inside a sentence, a component only formats a part of it.
            || component && self.line.is_none() && !matches!(tag, "Fragment" | "Link" | "Image")
        {
            self.sections.push(start);
        }
        if matches!(
            tag,
            "p" | "h1"
                | "h2"
                | "h3"
                | "h4"
                | "h5"
                | "h6"
                | "li"
                | "blockquote"
                | "figcaption"
                | "button"
                | "td"
                | "th"
                | "dt"
                | "dd"
        ) {
            self.line = Some(start);
            self.heading = matches!(tag, "h1" | "h2");
        } else if self.line.is_none() && matches!(tag, "a" | "Link" | "img" | "Image") {
            // A link's text and address, or an image and its alt text.
            self.line = Some(start);
        }
        if let Some(label) = text_label(tag) {
            self.label = Some(label.to_owned());
        }
    }

    /// Moves into the value of a component's prop. Its texts are one sentence when the prop is for text.
    fn enter_prop(&mut self, tag: &str, name: &str, start: u32) {
        let text = classify_jsx_attr(tag, &tag.to_ascii_lowercase(), true, name) == Some(EditableScalarKind::Text);
        self.line = text.then_some(start);
        self.heading = false;
        self.label = text.then(|| value_label(name));
    }

    fn label(&self) -> String {
        self.label.clone().unwrap_or_else(|| "Text".into())
    }
}

#[derive(Debug, Clone, PartialEq)]
pub struct EditableTsxPage {
    pub file_id: u32,
    pub route: String,
    pub file: String,
    pub path: String,
    pub source_hash: String,
    pub fields: Vec<EditableField>,
    /// Component files whose text this page can show, with the fields. Set by [`components::settle`].
    pub components: indexmap::IndexMap<String, Vec<String>>,
}

#[derive(Debug, Clone, PartialEq)]
pub struct ExtractedSource {
    pub source_hash: String,
    pub fields: Vec<EditableField>,
    comments: Vec<oxc_span::Span>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum WritebackResult {
    Unchanged,
    Updated(String),
    Conflict(String),
}

/// Canonical LF-normalized SHA-256 hex digest of a `page.tsx` file.
pub fn source_hash(source: &str) -> String {
    crate::hex(Sha256::digest(source.replace("\r\n", "\n").as_bytes()))
}

/// Discover only the exported page's JSX. A page module can also contain a
/// request handler, metadata, access rules, and other non-editor data.
pub fn extract_source(source: &str) -> ExtractedSource {
    let alloc = Allocator::default();
    let parsed = Parser::new(&alloc, source, SourceType::tsx()).parse();
    let mut extractor = Extractor::default();
    if parsed.diagnostics.is_empty() {
        let program = &parsed.program;
        extractor.uses.visit_program(program);
        // Declarations may follow the default export.
        for stmt in &program.body {
            if let a::Statement::VariableDeclaration(decl) = stmt {
                extractor.collect_arrays(decl);
            }
        }
        let mut named = None;
        for stmt in &program.body {
            match stmt {
                a::Statement::ExportDeclaration(export) => {
                    if opts_out(export) {
                        return ExtractedSource {
                            source_hash: source_hash(source),
                            fields: vec![],
                            comments: vec![],
                        };
                    }
                }
                a::Statement::ExportDefaultDeclaration(export) => match &export.declaration {
                    a::ExportDefaultDeclarationKind::FunctionDeclaration(f) => extractor.function(f),
                    a::ExportDefaultDeclarationKind::ArrowFunctionExpression(f) => extractor.arrow(f),
                    a::ExportDefaultDeclarationKind::Identifier(id) => named = Some(id.name.as_str()),
                    _ => {}
                },
                _ => {}
            }
        }
        if let Some(name) = named {
            for stmt in &program.body {
                match stmt {
                    a::Statement::FunctionDeclaration(f) if f.id.as_ref().is_some_and(|id| id.name == name) => {
                        extractor.function(f)
                    }
                    a::Statement::VariableDeclaration(decl) => {
                        for d in &decl.declarations {
                            if d.id.get_binding_identifier().is_some_and(|id| id.name == name)
                                && let Some(expr) = &d.init
                            {
                                match expr.get_inner_expression() {
                                    a::Expression::ArrowFunctionExpression(f) => extractor.arrow(f),
                                    a::Expression::FunctionExpression(f) => extractor.function(f),
                                    _ => {}
                                }
                            }
                        }
                    }
                    _ => {}
                }
            }
        }
    }
    ExtractedSource {
        source_hash: source_hash(source),
        fields: extractor.fields,
        comments: parsed.program.comments.iter().map(|comment| comment.span).collect(),
    }
}

/// `export const editable = false`
fn opts_out(export: &a::ExportDeclaration<'_>) -> bool {
    matches!(&export.declaration, a::Declaration::VariableDeclaration(decl) if decl.declarations.iter().any(|d| {
        d.id.get_binding_identifier().is_some_and(|id| id.name == "editable")
            && matches!(&d.init, Some(a::Expression::BooleanLiteral(b)) if !b.value)
    }))
}

/// Short hashes of every text a module holds as a literal. The editor tells someone who clicks text
/// it has no field for whether that text is written in the code or worked out by it.
pub fn literals(source: &str, tsx: bool) -> std::collections::BTreeSet<String> {
    #[derive(Default)]
    struct Literals(std::collections::BTreeSet<String>);
    impl Literals {
        fn add(&mut self, text: &str) {
            if editable_text(text) {
                self.0
                    .insert(crate::hex(Sha256::digest(text.trim().as_bytes()))[..LITERAL].to_owned());
            }
        }
    }
    impl<'a> Visit<'a> for Literals {
        fn visit_jsx_text(&mut self, text: &a::JSXText<'a>) {
            if let Some(text) = crate::lower::jsx_text(text.value.as_str()) {
                self.add(&text);
            }
        }
        fn visit_string_literal(&mut self, literal: &a::StringLiteral<'a>) {
            if let Some(text) = literal.value.as_str() {
                self.add(text);
            }
        }
    }
    let alloc = Allocator::default();
    let source_type = if tsx { SourceType::tsx() } else { SourceType::ts() };
    let mut found = Literals::default();
    found.visit_program(&Parser::new(&alloc, source, source_type).parse().program);
    found.0
}

/// Hex digits of each hash. `EditableTsx::LITERAL` in the runtime is the same.
const LITERAL: usize = 10;

/// Require a unique binding and a single reference. In particular a list used
/// both for rendering and to check permissions cannot become editable.
#[derive(Default)]
struct Uses {
    bindings: HashMap<String, usize>,
    reads: HashMap<String, usize>,
}
impl<'a> Visit<'a> for Uses {
    fn visit_binding_identifier(&mut self, id: &a::BindingIdentifier<'a>) {
        *self.bindings.entry(id.name.to_string()).or_default() += 1;
    }
    fn visit_identifier_reference(&mut self, id: &a::IdentifierReference<'a>) {
        *self.reads.entry(id.name.to_string()).or_default() += 1;
    }
}

#[derive(Default)]
struct Extractor {
    fields: Vec<EditableField>,
    counts: HashMap<String, usize>,
    used_keys: HashSet<String>,
    arrays: HashMap<String, ArrayCandidate>,
    uses: Uses,
    place: Place,
    /// The prop of a component that holds what is being read, on a page. Earlier compilers left these
    /// texts out, so their keys start with it and the numbers of the other fields stay as they are.
    scope: Option<String>,
}

#[derive(Debug, Clone, PartialEq)]
struct ListRow {
    span: oxc_span::Span,
    values: Vec<(String, oxc_span::Span)>,
}

struct ArrayCandidate {
    name: String,
    span: (u32, u32),
    item_kind: EditableListItem,
    default_value: Value,
    literals: Vec<ListRow>,
}

impl Extractor {
    fn alloc_key(&mut self, prefix: &str) -> String {
        let prefix = match &self.scope {
            Some(scope) => format!("{scope}__{prefix}"),
            None => prefix.to_owned(),
        };
        let n = self.counts.entry(prefix.clone()).or_default();
        loop {
            *n += 1;
            let candidate = format!("{prefix}_{n}");
            if self.used_keys.insert(candidate.clone()) {
                return candidate;
            }
        }
    }

    fn collect_arrays(&mut self, decl: &a::VariableDeclaration<'_>) {
        if decl.kind != a::VariableDeclarationKind::Const {
            return;
        }
        for d in &decl.declarations {
            if let a::BindingPattern::BindingIdentifier(id) = &d.id
                && self.uses.bindings.get(id.name.as_str()) == Some(&1)
                && self.uses.reads.get(id.name.as_str()) == Some(&1)
                && let Some(init) = &d.init
                && let Some(arr) = extract_literal_array(id.name.as_str(), init)
            {
                self.arrays.insert(id.name.to_string(), arr);
            }
        }
    }

    fn function(&mut self, f: &a::Function<'_>) {
        if let Some(body) = &f.body {
            self.visit_function_body(body);
        }
    }

    fn arrow(&mut self, f: &a::ArrowFunctionExpression<'_>) {
        self.visit_arrow_function_body(&f.body);
    }

    fn mapped_list(&mut self, call: &a::CallExpression<'_>) {
        let Some((arr, span)) = mapped_array(&mut self.arrays, call) else {
            return;
        };
        let mut key = sanitize_key(&arr.name);
        if self.scope.is_some() || !self.used_keys.insert(key.clone()) {
            key = self.alloc_key(&key);
        }
        self.list(key, arr, span, false);
    }

    fn list(&mut self, key: String, arr: ArrayCandidate, span: oxc_span::Span, prop: bool) {
        self.fields.push(EditableField {
            key,
            label: humanize_label(&arr.name),
            kind: EditableKind::List(arr.item_kind),
            syntax: EditableSyntax::ArrayLiteral,
            expr_span: (span.start, span.end),
            replace_span: arr.span,
            leading_ws: String::new(),
            trailing_ws: String::new(),
            literals: arr.literals,
            default_value: arr.default_value,
            added: self.scope.is_some(),
            prop,
            place: self.place.clone(),
        });
    }

    fn attribute(&mut self, tag: &str, attr: &a::JSXAttribute<'_>) {
        let a::JSXAttributeName::Identifier(id) = &attr.name else {
            return;
        };
        let name = id.name.as_str();
        let lower = tag.to_ascii_lowercase();
        let component = tag.starts_with(|c: char| c.is_ascii_uppercase());
        let Some(scalar) = classify_jsx_attr(tag, &lower, component, name) else {
            return;
        };
        let (span, value, syntax) = match attr.value.as_ref() {
            Some(a::JSXAttributeValue::StringLiteral(lit)) => {
                let Some(raw) = lit.value.as_str() else { return };
                (
                    lit.span,
                    crate::lower::decode_jsx_entities(raw.to_owned()),
                    EditableSyntax::JsxAttribute,
                )
            }
            Some(a::JSXAttributeValue::ExpressionContainer(c)) => {
                let a::JSXExpression::StringLiteral(lit) = &c.expression else {
                    return;
                };
                let Some(raw) = lit.value.as_str() else { return };
                (lit.span, raw.to_owned(), EditableSyntax::StringLiteral)
            }
            _ => return,
        };
        if !scalar.accepts(&value) {
            return;
        }
        let (prefix, label) = attr_key_and_label(tag, &lower, component, name, &scalar);
        let key = self.alloc_key(&prefix);
        self.fields.push(EditableField {
            key,
            label,
            kind: match scalar {
                EditableScalarKind::Text => EditableKind::Text,
                EditableScalarKind::Url => EditableKind::Url,
                EditableScalarKind::Media => EditableKind::Media,
            },
            syntax,
            expr_span: (span.start, span.end),
            replace_span: (span.start, span.end),
            leading_ws: String::new(),
            trailing_ws: String::new(),
            literals: Vec::new(),
            default_value: Value::String(value),
            added: self.scope.is_some() || component && added_jsx_attr(name),
            prop: component && !matches!(tag, "Link" | "Image"),
            place: self.place.clone(),
        });
    }

    fn child(&mut self, child: &a::JSXChild<'_>, parent: Option<&str>) {
        let (span, replace_span, leading_ws, trailing_ws, value, syntax) = match child {
            a::JSXChild::Text(t) => {
                let raw = t.value.as_str();
                let Some(cleaned) = crate::lower::jsx_text(raw) else {
                    return;
                };
                let Some(value) = crate::lower::jsx_text(raw.trim()) else {
                    return;
                };
                if !editable_text(&value) {
                    return;
                }
                let Some(at) = cleaned.find(&value) else { return };
                let start = t.span.start + (raw.len() - raw.trim_start().len()) as u32;
                let end = t.span.end - (raw.len() - raw.trim_end().len()) as u32;
                (
                    t.span,
                    (start, end),
                    cleaned[..at].to_owned(),
                    cleaned[at + value.len()..].to_owned(),
                    value,
                    EditableSyntax::JsxText,
                )
            }
            a::JSXChild::ExpressionContainer(c) if matches!(c.expression, a::JSXExpression::StringLiteral(_)) => {
                let a::JSXExpression::StringLiteral(lit) = &c.expression else {
                    return;
                };
                let Some(value) = lit.value.as_str() else { return };
                // `{" "}` only separates. Outside a prop it has always had a key.
                if self.scope.is_some() && !value.is_empty() && value.trim().is_empty() {
                    return;
                }
                (
                    lit.span,
                    (lit.span.start, lit.span.end),
                    String::new(),
                    String::new(),
                    value.to_owned(),
                    EditableSyntax::JsxString,
                )
            }
            a::JSXChild::ExpressionContainer(c) => {
                if let a::JSXExpression::CallExpression(call) = &c.expression {
                    self.mapped_list(call);
                }
                return;
            }
            _ => {
                walk::walk_jsx_child(self, child);
                return;
            }
        };
        let key = self.alloc_key(text_key(parent));
        self.fields.push(EditableField {
            key,
            label: self.place.label(),
            kind: EditableKind::Text,
            syntax,
            expr_span: (span.start, span.end),
            replace_span,
            leading_ws,
            trailing_ws,
            default_value: Value::String(value),
            added: self.scope.is_some(),
            prop: false,
            literals: Vec::new(),
            place: self.place.clone(),
        });
    }
}

/// Reads the texts in a value that a component takes as a prop: `steps={[{ title: "Connect" }]}`.
trait PropData {
    fn extractor(&mut self) -> &mut Extractor;
    /// Markup, or an expression that is no plain data.
    fn other(&mut self, expr: &a::Expression<'_>);

    fn data(&mut self, name: &str, expr: &a::Expression<'_>) {
        match expr.get_inner_expression() {
            a::Expression::ArrayExpression(arr) => {
                let fields = self.extractor();
                if let Some(mut list) = extract_literal_array(name, expr)
                    && list.assign_prop_kinds()
                {
                    let key = fields.alloc_key(&sanitize_key(name));
                    return fields.list(key, list, arr.span, true);
                }
                for item in arr.elements.iter().filter_map(|item| item.as_expression()) {
                    self.data(name, item);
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
                    match &p.value {
                        a::Expression::StringLiteral(literal) => self.extractor().data_text(&key, literal),
                        value => {
                            let fields = self.extractor();
                            let outer = fields.place.clone();
                            if data_kind(&key) == Some(EditableScalarKind::Text) {
                                fields.place.line = Some(p.span.start);
                                fields.place.label = Some(value_label(&key));
                            }
                            self.data(&key, value);
                            self.extractor().place = outer;
                        }
                    }
                }
            }
            _ => self.other(expr),
        }
    }
}

impl PropData for Extractor {
    fn extractor(&mut self) -> &mut Extractor {
        self
    }

    fn other(&mut self, expr: &a::Expression<'_>) {
        // Only markup. A condition can hide a private value.
        match expr.get_inner_expression() {
            a::Expression::JSXElement(el) => self.visit_jsx_element(el),
            a::Expression::JSXFragment(fragment) => self.visit_jsx_fragment(fragment),
            _ => {}
        }
    }
}

impl Extractor {
    fn data_text(&mut self, name: &str, literal: &a::StringLiteral<'_>) {
        let (Some(scalar), Some(value)) = (data_kind(name), literal.value.as_str()) else {
            return;
        };
        if !scalar.accepts(value) {
            return;
        }
        let key = self.alloc_key(&sanitize_key(name));
        let span = (literal.span.start, literal.span.end);
        self.fields.push(EditableField {
            key,
            label: value_label(name),
            kind: match scalar {
                EditableScalarKind::Text => EditableKind::Text,
                EditableScalarKind::Url => EditableKind::Url,
                EditableScalarKind::Media => EditableKind::Media,
            },
            syntax: EditableSyntax::StringLiteral,
            expr_span: span,
            replace_span: span,
            leading_ws: String::new(),
            trailing_ws: String::new(),
            literals: Vec::new(),
            default_value: Value::String(value.to_owned()),
            added: self.scope.is_some(),
            prop: true,
            place: self.place.clone(),
        });
    }

    /// Markup or data in a prop of a component on a page.
    fn prop(&mut self, tag: &str, attr: &a::JSXAttribute<'_>) {
        let a::JSXAttributeName::Identifier(name) = &attr.name else {
            return;
        };
        let name = name.name.as_str();
        let outer = (self.place.clone(), self.scope.clone());
        self.place.enter_prop(tag, name, attr.span.start);
        self.scope = Some(format!("{}__{}", sanitize_key(tag), sanitize_key(name)));
        match &attr.value {
            Some(a::JSXAttributeValue::Element(el)) => self.visit_jsx_element(el),
            Some(a::JSXAttributeValue::Fragment(fragment)) => self.visit_jsx_fragment(fragment),
            Some(a::JSXAttributeValue::ExpressionContainer(c))
                if !matches!(c.expression, a::JSXExpression::EmptyExpression(_)) =>
            {
                self.data(name, c.expression.to_expression());
            }
            _ => {}
        }
        (self.place, self.scope) = outer;
    }
}

/// What a value of an object passed to a component is, by its name. The component can do anything
/// with it, so only names that are for text people read count, and those of links and images.
fn data_kind(name: &str) -> Option<EditableScalarKind> {
    Some(match name {
        "title" | "headline" | "heading" | "subtitle" | "subhead" | "subheading" | "label" | "description" | "body"
        | "text" | "caption" | "summary" | "question" | "answer" | "quote" | "eyebrow" | "tagline" | "lede"
        | "intro" | "alt" => EditableScalarKind::Text,
        "href" | "url" => EditableScalarKind::Url,
        "src" | "image" => EditableScalarKind::Media,
        _ => return None,
    })
}

impl ArrayCandidate {
    /// Whether every value of these items is for a reader. Sets what each one is.
    fn assign_prop_kinds(&mut self) -> bool {
        let EditableListItem::Obj(props) = &mut self.item_kind else {
            return false;
        };
        for (name, kind) in props.iter_mut() {
            match data_kind(name) {
                Some(found) => *kind = found,
                None => return false,
            }
        }
        let items = self.default_value.as_array().map_or(&[][..], Vec::as_slice);
        items.iter().all(|item| self.item_kind.accepts(item))
    }
}

/// The literal array a `.map()` shows, when every value goes straight into the markup.
fn mapped_array(
    arrays: &mut HashMap<String, ArrayCandidate>,
    call: &a::CallExpression<'_>,
) -> Option<(ArrayCandidate, oxc_span::Span)> {
    let a::Expression::StaticMemberExpression(method) = &call.callee else {
        return None;
    };
    if method.property.name != "map" {
        return None;
    }
    let [a::Argument::ArrowFunctionExpression(callback)] = call.arguments.as_slice() else {
        return None;
    };
    let Some(a::BindingPattern::BindingIdentifier(param)) = callback.params.items.first().map(|p| &p.pattern) else {
        return None;
    };
    let (candidate, span) = match &method.object {
        a::Expression::Identifier(id) => (arrays.remove(id.name.as_str()), id.span),
        a::Expression::ArrayExpression(arr) => (extract_literal_array("items", &method.object), arr.span),
        _ => return None,
    };
    let mut arr = candidate?;
    if callback.params.items.len() > 2 || callback.params.rest.is_some() {
        return None;
    }
    let rendered = callback.get_expression().or_else(|| {
        let [a::Statement::ReturnStatement(ret)] = callback.get_function_body()?.statements.as_slice() else {
            return None;
        };
        ret.argument.as_ref()
    })?;
    let mut usage = Displayed::new(param.name.as_str());
    usage.visit_expression(rendered);
    if !usage.assign_kinds(&mut arr.item_kind)
        || !arr
            .default_value
            .as_array()
            .is_some_and(|items| items.iter().all(|item| arr.item_kind.accepts(item)))
    {
        return None;
    }
    Some((arr, span))
}

fn editable_tag<'a>(el: &'a a::JSXElement<'_>) -> Option<&'a str> {
    let name = match &el.opening_element.name {
        a::JSXElementName::Identifier(id) => id.name.as_str(),
        a::JSXElementName::IdentifierReference(id) => id.name.as_str(),
        _ => return None,
    };
    (!matches!(name, "script" | "style" | "code" | "pre" | "svg" | "textarea" | "Html")).then_some(name)
}

impl<'a> Visit<'a> for Extractor {
    // Only JSX in the returned tree is eligible. Local functions, arbitrary
    // calls, conditional branches and unused JSX can contain private values.
    fn visit_statement(&mut self, stmt: &a::Statement<'a>) {
        match stmt {
            a::Statement::VariableDeclaration(decl) => self.collect_arrays(decl),
            a::Statement::ReturnStatement(ret) => self.visit_return_statement(ret),
            _ => {}
        }
    }

    fn visit_expression(&mut self, expr: &a::Expression<'a>) {
        match expr.get_inner_expression() {
            a::Expression::JSXElement(el) => self.visit_jsx_element(el),
            a::Expression::JSXFragment(fragment) => self.visit_jsx_fragment(fragment),
            _ => {}
        }
    }

    fn visit_jsx_element(&mut self, el: &a::JSXElement<'a>) {
        let Some(tag) = editable_tag(el) else { return };
        let outer = self.place.clone();
        self.place.enter(tag, el.span.start);
        if !matches!(
            tag,
            "Fragment" | "Content" | "Live" | "Form" | "Pagination" | "Search" | "Comments" | "LoginForm"
        ) {
            for item in &el.opening_element.attributes {
                if let a::JSXAttributeItem::Attribute(attr) = item {
                    self.attribute(tag, attr);
                    if tag.starts_with(|c: char| c.is_ascii_uppercase()) {
                        self.prop(tag, attr);
                    }
                }
            }
        }
        for child in &el.children {
            self.child(child, Some(tag));
        }
        self.place = outer;
    }

    fn visit_jsx_child(&mut self, child: &a::JSXChild<'a>) {
        self.child(child, None);
    }
}

/// A mapped value must go directly into visible JSX. A second use in an
/// expression, hidden attribute, callback, or permission check disqualifies it.
struct Displayed<'a> {
    param: &'a str,
    fields: HashMap<String, EditableScalarKind>,
    other_use: bool,
}
impl<'a> Displayed<'a> {
    fn new(param: &'a str) -> Self {
        Self {
            param,
            fields: HashMap::new(),
            other_use: false,
        }
    }
    fn record(&mut self, expr: &a::JSXExpression<'_>, kind: Option<EditableScalarKind>) -> bool {
        let key = match expr {
            a::JSXExpression::Identifier(id) if id.name == self.param => "",
            a::JSXExpression::StaticMemberExpression(m) if matches!(&m.object, a::Expression::Identifier(id) if id.name == self.param) => {
                m.property.name.as_str()
            }
            _ => return false,
        };
        if let Some(kind) = kind {
            if self.fields.get(key).is_some_and(|prior| prior != &kind) {
                self.other_use = true;
            }
            self.fields.insert(key.to_owned(), kind);
        }
        true
    }
    // Classify URLs and media by how the value renders, not by the variable name.
    fn assign_kinds(&self, item: &mut EditableListItem) -> bool {
        if self.other_use {
            return false;
        }
        let assign = |key: &str, kind: &mut EditableScalarKind| {
            let Some(found) = self.fields.get(key) else {
                return false;
            };
            *kind = found.clone();
            true
        };
        match item {
            EditableListItem::Str(kind) => assign("", kind),
            EditableListItem::Obj(props) => props.iter_mut().all(|(k, kind)| assign(k, kind)),
        }
    }
}
impl<'a> Visit<'a> for Displayed<'_> {
    fn visit_jsx_element(&mut self, el: &a::JSXElement<'a>) {
        if editable_tag(el).is_none() {
            self.other_use = true;
            return;
        }
        walk::walk_jsx_element(self, el);
    }

    fn visit_identifier_reference(&mut self, id: &a::IdentifierReference<'a>) {
        self.other_use |= id.name == self.param;
    }
    fn visit_jsx_child(&mut self, child: &a::JSXChild<'a>) {
        if let a::JSXChild::ExpressionContainer(c) = child
            && self.record(&c.expression, Some(EditableScalarKind::Text))
        {
            return;
        }
        walk::walk_jsx_child(self, child);
    }
    fn visit_jsx_attribute(&mut self, attr: &a::JSXAttribute<'a>) {
        if let a::JSXAttributeName::Identifier(id) = &attr.name
            && let Some(a::JSXAttributeValue::ExpressionContainer(c)) = &attr.value
        {
            let kind = match id.name.as_str() {
                "key" => None,
                "href" => Some(EditableScalarKind::Url),
                "src" => Some(EditableScalarKind::Media),
                "alt" | "title" | "label" => Some(EditableScalarKind::Text),
                _ => return walk::walk_jsx_attribute(self, attr),
            };
            if self.record(&c.expression, kind) {
                return;
            }
        }
        walk::walk_jsx_attribute(self, attr);
    }
}

fn extract_literal_array(name: &str, expr: &a::Expression<'_>) -> Option<ArrayCandidate> {
    let a::Expression::ArrayExpression(arr) = expr.get_inner_expression() else {
        return None;
    };
    let mut literals = Vec::new();
    let mut items = Vec::new();
    for el in &arr.elements {
        match el.as_expression()? {
            a::Expression::StringLiteral(s) => {
                literals.push(ListRow {
                    span: s.span,
                    values: vec![(String::new(), s.span)],
                });
                items.push(Value::String(s.value.as_str()?.to_owned()));
            }
            a::Expression::ObjectExpression(obj) if !obj.properties.is_empty() => {
                let mut values = Vec::new();
                let mut record = Map::new();
                for prop in &obj.properties {
                    let a::ObjectPropertyKind::ObjectProperty(p) = prop else {
                        return None;
                    };
                    let a::Expression::StringLiteral(v) = &p.value else {
                        return None;
                    };
                    if p.shorthand || p.key.is_computed() {
                        return None;
                    }
                    let name = p.key.static_name()?;
                    let key = name.as_str()?;
                    if !is_editable_object_prop(key) || record.contains_key(key) {
                        return None;
                    }
                    values.push((key.to_owned(), v.span));
                    record.insert(key.to_owned(), Value::String(v.value.as_str()?.to_owned()));
                }
                literals.push(ListRow { span: obj.span, values });
                items.push(Value::Object(record));
            }
            _ => return None,
        }
    }
    let item_kind = match items.first()? {
        Value::String(_) => EditableListItem::Str(EditableScalarKind::Text),
        Value::Object(props) => {
            EditableListItem::Obj(props.keys().map(|k| (k.clone(), EditableScalarKind::Text)).collect())
        }
        _ => return None,
    };
    Some(ArrayCandidate {
        name: name.to_string(),
        span: (arr.span.start, arr.span.end),
        literals,
        item_kind,
        default_value: Value::Array(items),
    })
}

fn is_editable_object_prop(key: &str) -> bool {
    matches!(
        key.to_ascii_lowercase().as_str(),
        "title"
            | "headline"
            | "heading"
            | "subtitle"
            | "subhead"
            | "label"
            | "description"
            | "body"
            | "text"
            | "src"
            | "href"
            | "alt"
            | "image"
            | "avatar"
            | "caption"
            | "url"
            | "name"
            | "price"
            | "quote"
            | "author"
            | "role"
            | "company"
            | "badge"
            | "eyebrow"
            | "cta"
            | "ctalabel"
            | "summary"
            | "question"
            | "answer"
            | "value"
            | "metric"
            | "unit"
    )
}

fn classify_jsx_attr(tag: &str, lower_tag: &str, is_component: bool, attr: &str) -> Option<EditableScalarKind> {
    if lower_tag == "a" || tag == "Link" {
        return (attr == "href").then_some(EditableScalarKind::Url);
    }
    if lower_tag == "img" || tag == "Image" {
        return match attr {
            "src" => Some(EditableScalarKind::Media),
            "alt" => Some(EditableScalarKind::Text),
            _ => None,
        };
    }
    if matches!(lower_tag, "input" | "textarea") {
        return (attr == "placeholder").then_some(EditableScalarKind::Text);
    }
    if !is_component {
        return None;
    }
    match attr {
        "href" | "url" | "to" => Some(EditableScalarKind::Url),
        "src" | "image" | "avatar" | "poster" | "cover" => Some(EditableScalarKind::Media),
        "title" | "headline" | "heading" | "subtitle" | "subhead" | "description" | "body" | "text" | "label"
        | "caption" | "eyebrow" | "badge" | "cta" | "ctaLabel" | "buttonText" | "placeholder" | "alt" | "quote"
        | "author" | "name" | "price" => Some(EditableScalarKind::Text),
        _ if added_jsx_attr(attr) && attr.ends_with("Href") => Some(EditableScalarKind::Url),
        _ if added_jsx_attr(attr) => Some(EditableScalarKind::Text),
        _ => None,
    }
}

/// `ctaHref`, `secondaryLabel`, `imageAlt`: component props recognized by how they end, and other
/// names for text that earlier compilers did not know.
fn added_jsx_attr(attr: &str) -> bool {
    matches!(attr, "lede" | "intro" | "subheading" | "tagline")
        || !matches!(attr, "ctaLabel" | "buttonText")
            && ["Href", "Text", "Label", "Title", "Heading", "Description", "Alt"]
                .iter()
                .any(|end| attr.ends_with(end))
}

fn text_key(parent_tag: Option<&str>) -> &'static str {
    match parent_tag.map(str::to_ascii_lowercase).as_deref() {
        Some("h1" | "h2" | "h3" | "h4" | "h5" | "h6") => "heading",
        Some("a" | "link") => "link_text",
        Some("button") => "button",
        Some("li") => "item",
        Some("figcaption") => "caption",
        Some("blockquote") => "quote",
        _ => "text",
    }
}

/// What an editor calls the text of an element. Elements that only format text have no name.
fn text_label(tag: &str) -> Option<&'static str> {
    Some(match tag {
        "h1" | "h2" | "h3" | "h4" | "h5" | "h6" => "Heading",
        "a" | "Link" => "Link text",
        "button" => "Button text",
        "li" => "List item",
        "figcaption" => "Caption",
        "blockquote" => "Quote",
        "p" => "Paragraph",
        "td" | "th" => "Table cell",
        "dt" => "Term",
        "dd" => "Description",
        "label" => "Field label",
        "summary" => "Summary",
        _ => return None,
    })
}

/// What an editor calls a prop or a list item's value, from the name the code gives it.
fn value_label(name: &str) -> String {
    let lower = name.to_ascii_lowercase();
    let ends = |end: &str| lower.ends_with(end);
    match lower.as_str() {
        "subtitle" | "subhead" | "subheading" => "Subheading",
        "body" | "text" | "summary" => "Text",
        "lede" | "intro" => "Introduction",
        "cta" | "ctalabel" | "ctatext" | "buttontext" | "buttonlabel" => "Button text",
        "eyebrow" => "Tagline",
        "url" | "to" => "Link address",
        "src" | "image" | "avatar" | "poster" | "cover" => "Image",
        "author" | "name" => "Name",
        _ if ends("href") || ends("url") => "Link address",
        _ if ends("alt") => "Image alt",
        _ if ends("title") || ends("heading") || ends("headline") => "Heading",
        _ if ends("description") => "Description",
        _ if ends("label") => "Label",
        _ if ends("text") => "Text",
        _ => return humanize_label(name),
    }
    .to_owned()
}

fn attr_key_and_label(
    tag: &str,
    lower_tag: &str,
    is_component: bool,
    attr: &str,
    scalar: &EditableScalarKind,
) -> (String, String) {
    if lower_tag == "a" || tag == "Link" {
        return ("link_url".into(), "Link address".into());
    }
    if lower_tag == "img" || tag == "Image" {
        return match scalar {
            EditableScalarKind::Media => ("image".into(), "Image".into()),
            _ => ("image_alt".into(), "Image alt".into()),
        };
    }
    if is_component {
        // `sanitize_key` never doubles a separator, so `Card imageAlt` cannot take the key that
        // `CardImage alt` already has in stored documents.
        let separator = if added_jsx_attr(attr) { "__" } else { "_" };
        let prefix = format!("{}{separator}{}", sanitize_key(tag), sanitize_key(attr));
        return (prefix, value_label(attr));
    }
    (sanitize_key(attr), humanize_label(attr))
}

fn sanitize_key(raw: &str) -> String {
    let mut out = String::new();
    for (i, ch) in raw.chars().enumerate() {
        if ch.is_ascii_uppercase() && i > 0 && !out.ends_with('_') {
            out.push('_');
        }
        if ch.is_ascii_alphanumeric() {
            out.push(ch.to_ascii_lowercase());
        } else if !out.ends_with('_') && !out.is_empty() {
            out.push('_');
        }
    }
    let trimmed = out.trim_matches('_');
    if trimmed.is_empty() {
        "field".into()
    } else {
        trimmed.to_string()
    }
}

fn humanize_label(raw: &str) -> String {
    let mut words = String::new();
    // `OPENING_HOURS` has no words to split at its capitals.
    let constant = raw.to_ascii_lowercase();
    let raw = if raw.chars().any(|c| c.is_ascii_lowercase()) {
        raw
    } else {
        constant.as_str()
    };
    for (i, ch) in raw.chars().enumerate() {
        if ch == '_' || ch == '-' {
            words.push(' ');
        } else if ch.is_ascii_uppercase() && i > 0 && !words.ends_with(' ') {
            words.push(' ');
            words.push(ch.to_ascii_lowercase());
        } else if i == 0 {
            words.push(ch.to_ascii_uppercase());
        } else {
            words.push(ch);
        }
    }
    words
}

/// Apply edits in descending byte order. The caller verifies the deployed
/// source hash or last-pull receipt before writing a changed file.
pub fn apply_overrides(source: &str, overrides: &Map<String, Value>) -> Result<WritebackResult, String> {
    patch(source, overrides, &extract_source)
}

fn patch(
    source: &str,
    overrides: &Map<String, Value>,
    extract: &dyn Fn(&str) -> ExtractedSource,
) -> Result<WritebackResult, String> {
    let extracted = extract(source);
    let mut edits = Vec::new();
    for (key, value) in overrides {
        let Some(field) = extracted.fields.iter().find(|f| f.key == *key) else {
            return Ok(WritebackResult::Conflict(format!(
                "editable field `{key}` no longer exists in the local TSX file"
            )));
        };
        if field.default_value == *value {
            continue;
        }
        let (start, end) = field.replace_span;
        if let EditableKind::List(ref kind) = field.kind {
            list_edits(source, field, kind, value, &mut edits)?;
            continue;
        }
        let text = value
            .as_str()
            .ok_or_else(|| format!("field `{key}` expects a string"))?;
        if matches!(field.kind, EditableKind::Url | EditableKind::Media) && !crate::compile::safe_url(text) {
            return Err(format!("field `{key}` rejected an unsafe URL"));
        }
        let quote = source.as_bytes()[start as usize] as char;
        let replacement = match field.syntax {
            // A bare empty or punctuation-only JSX child would lose its field on the next pull.
            EditableSyntax::JsxText if !editable_text(text) => format!("{{{}}}", format_js_string(text, '"')),
            EditableSyntax::JsxText => escape_jsx(text, None),
            EditableSyntax::JsxAttribute => format!("{quote}{}{quote}", escape_jsx(text, Some(quote))),
            EditableSyntax::JsxString | EditableSyntax::StringLiteral => format_js_string(text, quote),
            EditableSyntax::ArrayLiteral => unreachable!("lists handled above"),
        };
        edits.push((start, end, replacement));
    }
    if edits.is_empty() {
        return Ok(WritebackResult::Unchanged);
    }
    edits.sort_unstable_by_key(|edit| std::cmp::Reverse(edit.0));
    let mut out = source.to_string();
    let mut limit = source.len() as u32;
    for (start, end, replacement) in edits {
        if end > limit || source.get(start as usize..end as usize).is_none() {
            return Err("invalid or overlapping byte spans while patching TSX".into());
        }
        if extracted.comments.iter().any(|c| start < c.end && c.start < end) {
            return Err("removing list items would discard comments; left the file unchanged".into());
        }
        out.replace_range(start as usize..end as usize, &replacement);
        limit = start;
    }
    // Parsing alone cannot detect a lost field or a subtly different entity/escape.
    let patched = extract(&out);
    if patched.fields.len() != extracted.fields.len()
        || patched.fields.iter().zip(&extracted.fields).any(|(new, old)| {
            new.key != old.key || new.default_value != *overrides.get(&old.key).unwrap_or(&old.default_value)
        })
    {
        return Err("edited values do not round-trip through TSX; left the file unchanged".into());
    }
    Ok(WritebackResult::Updated(out))
}

fn editable_text(value: &str) -> bool {
    value.chars().any(|c| !c.is_ascii_punctuation() && !c.is_whitespace())
}

/// JSX quotes are delimited by HTML syntax, not JavaScript backslashes.
fn escape_jsx(text: &str, quote: Option<char>) -> String {
    use std::fmt::Write as _;
    let mut out = String::new();
    for (i, ch) in text.char_indices() {
        match ch {
            '&' => out.push_str("&amp;"),
            '<' => out.push_str("&lt;"),
            '>' => out.push_str("&gt;"),
            c if Some(c) == quote
                || matches!(c, '{' | '}')
                || c.is_control()
                || c.is_whitespace() && (i == 0 || i + c.len_utf8() == text.len() || c != ' ') =>
            {
                let _ = write!(out, "&#{};", c as u32);
            }
            _ => out.push(ch),
        }
    }
    out
}

fn format_js_string(text: &str, quote: char) -> String {
    let json = serde_json::to_string(text).expect("strings serialize");
    if quote == '"' {
        return json;
    }
    format!(
        "'{}'",
        json[1..json.len() - 1].replace("\\\"", "\"").replace('\'', "\\'")
    )
}

/// Keep the original object's keys, indentation, quote style, and comments.
/// Only the tail needs a structural edit when the number of items changes.
fn list_edits(
    source: &str,
    field: &EditableField,
    kind: &EditableListItem,
    value: &Value,
    edits: &mut Vec<(u32, u32, String)>,
) -> Result<(), String> {
    let key = &field.key;
    let items = value
        .as_array()
        .filter(|v| !v.is_empty())
        .ok_or_else(|| format!("field `{key}` needs at least one list item"))?;
    let invalid = || format!("invalid list item for `{key}`");
    for item in items {
        if !kind.accepts(item) {
            return Err(invalid());
        }
    }
    let old = &field.literals;
    for (i, (row, item)) in old.iter().zip(items).enumerate() {
        for (name, span) in &row.values {
            let old = &field.default_value[i];
            let (before, after) = if name.is_empty() {
                (old, item)
            } else {
                (&old[name], &item[name])
            };
            if before != after {
                let text = after.as_str().ok_or_else(invalid)?;
                let quote = source.as_bytes()[span.start as usize] as char;
                edits.push((span.start, span.end, format_js_string(text, quote)));
            }
        }
    }
    let last = old.last().ok_or_else(invalid)?;
    if items.len() < old.len() {
        let start = old[items.len() - 1].span.end;
        let end = last.span.end;
        edits.push((start, end, String::new()));
    } else if items.len() > old.len() {
        let before = &source[..last.span.start as usize];
        let line = before.rsplit_once('\n').map(|(_, line)| line).unwrap_or(before);
        let sep = if line.trim().is_empty() {
            format!(
                ",{}{}",
                if before.ends_with(&format!("\r\n{line}")) {
                    "\r\n"
                } else {
                    "\n"
                },
                line
            )
        } else {
            ", ".to_owned()
        };
        let mut tail = String::new();
        for item in &items[old.len()..] {
            tail.push_str(&sep);
            let mut props = Vec::new();
            for (name, span) in &last.values {
                let quote = source.as_bytes()[span.start as usize] as char;
                let text = if name.is_empty() { item } else { &item[name] }
                    .as_str()
                    .ok_or_else(invalid)?;
                let literal = format_js_string(text, quote);
                if name.is_empty() {
                    tail.push_str(&literal);
                } else {
                    props.push(format!("{name}: {literal}"));
                }
            }
            if !props.is_empty() {
                tail.push_str(&format!("{{ {} }}", props.join(", ")));
            }
        }
        edits.push((last.span.end, last.span.end, tail));
    }
    Ok(())
}

/// Route IDs can differ only by punctuation or a path separator.
pub fn block_name(route: &str) -> String {
    format!("sp-tsx/page-{}", &source_hash(route)[..20])
}

/// JSON field schema matching `Blocks::attributes()` / `inline.js` / `blocks.js`.
pub fn field_spec_json(field: &EditableField) -> Value {
    match &field.kind {
        EditableKind::Text => serde_json::json!({
            "kind": "text",
            "label": field.label,
            "default": field.default_value,
        }),
        EditableKind::Url => serde_json::json!({
            "kind": "url",
            "label": field.label,
            "default": field.default_value,
        }),
        EditableKind::Media => serde_json::json!({
            "kind": "media",
            "label": field.label,
            "default": field.default_value,
        }),
        EditableKind::List(EditableListItem::Str(scalar)) => serde_json::json!({
            "kind": "list",
            "label": field.label,
            "item": { "kind": scalar.as_str() },
            "default": field.default_value,
        }),
        EditableKind::List(EditableListItem::Obj(props)) => {
            let mut fields = Map::new();
            let mut required = Vec::with_capacity(props.len());
            for (k, scalar) in props {
                fields.insert(
                    k.clone(),
                    serde_json::json!({
                        "kind": scalar.as_str(),
                        "label": value_label(k),
                    }),
                );
                required.push(Value::String(k.clone()));
            }
            serde_json::json!({
                "kind": "list",
                "label": field.label,
                "item": {
                    "kind": "object",
                    "fields": fields,
                    "required": required,
                },
                "default": field.default_value,
            })
        }
    }
}

/// The fields of each page section in reading order. Within a section, neighbouring pieces of one
/// sentence (`Start <strong>free</strong> today`) share a list so the editor can show them together.
///
/// A section is the outermost sectioning element or component that doesn't hold the whole page.
/// Markup without one is split at its `h1` and `h2` headings.
fn sections(fields: &[EditableField]) -> Vec<Vec<Vec<String>>> {
    group(&fields.iter().map(|f| (f.key.as_str(), &f.place)).collect::<Vec<_>>())
}

/// [`sections`] of fields that sit in one file.
fn group(fields: &[(&str, &Place)]) -> Vec<Vec<Vec<String>>> {
    let shared = fields.first().map_or(0, |(_, first)| {
        (0..first.sections.len())
            .take_while(|&i| fields.iter().all(|(_, p)| p.sections.get(i) == first.sections.get(i)))
            .count()
    });
    let mut out: Vec<Vec<Vec<String>>> = Vec::new();
    let mut last: Option<&Place> = None;
    for (key, place) in fields {
        let owner = |p: &Place| p.sections.get(shared).copied();
        let same_line = last.is_some_and(|l| place.line.is_some() && l.line == place.line && owner(l) == owner(place));
        let opens =
            last.is_none_or(|l| owner(l) != owner(place) || owner(place).is_none() && place.heading && !same_line);
        if opens {
            out.push(Vec::new());
        }
        let section = out.last_mut().expect("a section was just opened");
        match section.last_mut() {
            Some(line) if same_line => line.push((*key).to_owned()),
            _ => section.push(vec![(*key).to_owned()]),
        }
        last = Some(place);
    }
    out
}

/// PHP `schema.php` entries for `$schema['app']['editableTsx']` and the component files they show.
pub fn schema_php(pages: &indexmap::IndexMap<String, EditableTsxPage>, components: &components::Components) -> String {
    use std::fmt::Write as _;
    let mut out = String::from("        'editableTsx' => [\n");
    for (route, page) in pages {
        let mut fields = Map::new();
        for f in &page.fields {
            let mut spec = field_spec_json(f);
            if f.added {
                spec["added"] = Value::Bool(true);
            }
            fields.insert(f.key.clone(), spec);
        }
        let spec = serde_json::json!({
            "route": page.route,
            "file": page.file,
            "path": page.path,
            "block": block_name(&page.route),
            "sourceHash": page.source_hash,
            "fields": fields,
            "components": page.components.iter().map(|(file, keys)| (file.clone(), Value::from(keys.clone()))).collect::<Map<_, _>>(),
            "sections": sections(&page.fields),
        });
        let _ = writeln!(
            out,
            "            {} => {},",
            crate::compile::php_str(route),
            crate::compile::php_json(&spec)
        );
    }
    out.push_str("        ],\n");
    let files = components.php();
    if !files.is_empty() {
        let _ = writeln!(
            out,
            "        'editableTsxFiles' => {},",
            crate::compile::php_json_map(&files)
        );
    }
    if !components.literals.is_empty() {
        let hashes: String = components.literals.iter().map(String::as_str).collect();
        let _ = writeln!(out, "        'editableTsxLiterals' => '{hashes}',");
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn extracts_jsx_text_attrs_component_props_and_literal_arrays() {
        let src = r#"import { Link } from "spacepress/app";
import { Hero } from "../../components/Hero";

const features = [
  { title: "Fast", description: "Compiled to PHP" },
  { title: "Typed", description: "End to end" },
];

export default function Pricing() {
  return (
    <main className="px-6 py-12">
      <Hero title="Simple pricing" ctaHref="/signup" image="/hero.png" />
      <h1>
        Build with SpacePress
      </h1>
      <p>Start free and <strong>scale</strong> anytime.</p>
      <Link href="/docs">Read the docs</Link>
      <img src="/diagram.png" alt="Architecture" />
      <ul>
        {features.map((f) => (
          <li>{f.title}: {f.description}</li>
        ))}
      </ul>
    </main>
  );
}
"#;
        let extracted = extract_source(src);
        let keys: Vec<(&str, &EditableKind)> = extracted.fields.iter().map(|f| (f.key.as_str(), &f.kind)).collect();
        assert_eq!(
            keys,
            vec![
                ("hero_title_1", &EditableKind::Text),
                ("hero__cta_href_1", &EditableKind::Url),
                ("hero_image_1", &EditableKind::Media),
                ("heading_1", &EditableKind::Text),
                ("text_1", &EditableKind::Text),
                ("text_2", &EditableKind::Text),
                ("text_3", &EditableKind::Text),
                ("link_url_1", &EditableKind::Url),
                ("link_text_1", &EditableKind::Text),
                ("image_1", &EditableKind::Media),
                ("image_alt_1", &EditableKind::Text),
                (
                    "features",
                    &EditableKind::List(EditableListItem::Obj(vec![
                        ("title".into(), EditableScalarKind::Text),
                        ("description".into(), EditableScalarKind::Text),
                    ]))
                ),
            ]
        );
        // Preserves single trailing/leading spaces on mixed inline JSX text.
        let text_1 = extracted.fields.iter().find(|f| f.key == "text_1").unwrap();
        assert_eq!(text_1.default_value, Value::String("Start free and".into()));
        assert_eq!(text_1.leading_ws, "");
        assert_eq!(text_1.trailing_ws, " ");
    }

    #[test]
    fn writeback_preserves_formatting_escapes_jsx_and_repeats_cleanly() {
        let src = r#"const features = [
  { title: "Fast", description: "Compiled to PHP" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl">
      <h1>
        Original Heading
      </h1>
      <a href='/start'>Get started</a>
      <ul>{features.map((f) => <li>{f.title}: {f.description}</li>)}</ul>
    </main>
  );
}
"#;
        let mut overrides = Map::new();
        overrides.insert("heading_1".into(), Value::String("Ship <fast> & {now}".into()));
        overrides.insert("link_url_1".into(), Value::String("/docs/start".into()));
        overrides.insert(
            "features".into(),
            serde_json::json!([
                { "title": "Instant", "description": "Zero themes" },
                { "title": "Editable", "description": "Syncs to TSX" }
            ]),
        );
        let res = apply_overrides(src, &overrides).unwrap();
        let WritebackResult::Updated(updated) = res else {
            panic!("expected Updated, got {res:?}");
        };
        assert!(updated.contains("className=\"mx-auto max-w-3xl\""), "{updated}");
        assert!(
            updated.contains("        Ship &lt;fast&gt; &amp; &#123;now&#125;\n"),
            "{updated}"
        );
        assert!(updated.contains("href='/docs/start'"), "keeps single quotes: {updated}");
        assert!(
            updated.contains(r#"{ title: "Editable", description: "Syncs to TSX" },"#),
            "{updated}"
        );

        // Round-trip re-extraction matches the updated values cleanly.
        let re = extract_source(&updated);
        assert_eq!(
            re.fields.iter().find(|f| f.key == "heading_1").unwrap().default_value,
            Value::String("Ship <fast> & {now}".into())
        );

        assert_eq!(
            apply_overrides(&updated, &overrides).unwrap(),
            WritebackResult::Unchanged
        );
    }

    #[test]
    fn newly_recognized_props_never_take_a_stored_key() {
        let fields = extract_source(
            r#"export default () => <><Card imageAlt="New" /><CardImage alt="Stored" /><Hero ctaHref="/new" /><HeroCta href="/stored" /></>"#,
        )
        .fields;
        let keys: Vec<_> = fields.iter().map(|f| (f.key.as_str(), f.added)).collect();
        assert_eq!(
            keys,
            [
                ("card__image_alt_1", true),
                ("card_image_alt_1", false),
                ("hero__cta_href_1", true),
                ("hero_cta_href_1", false)
            ]
        );
    }

    #[test]
    fn markup_and_data_in_a_prop_are_fields_and_leave_stored_keys_alone() {
        let source = r#"export default () => <>
          <Hero id="hero" className="wide"
            title={<>{"Publish from the AI "}<Accent>{"you already use"}</Accent>{" "}</>}
            lede="Connect once." graph={schema("Not shown")} tone={{ name: "dark" }}
            beneath={ok && <p>Private</p>} />
          <Steps steps={[
            { title: "Connect", body: "It takes a minute." },
            { title: 'Publish', body: "A link comes back." },
          ]} />
          <Tiles entries={[
            { id: "one", title: <Name name="ChatGPT" />, body: "Install it.", footer: <a href="/a">Guide</a> },
            { id: "two", title: "Two", body: <>{"One "}<Code>{"add"}</Code>{" command"}</>, secret: "Not shown" },
          ]} />
          <h1>Last</h1><p>Text</p>
        </>"#;
        let extracted = extract_source(source);
        let keys: Vec<_> = extracted
            .fields
            .iter()
            .map(|f| (f.key.as_str(), f.label.as_str(), f.added))
            .collect();
        assert_eq!(
            keys,
            [
                ("hero__title__text_1", "Heading", true),
                ("hero__title__text_2", "Heading", true),
                ("hero__lede_1", "Introduction", true),
                ("steps__steps__steps_1", "Steps", true),
                ("tiles__entries__name_name_1", "Name", true),
                ("tiles__entries__body_1", "Text", true),
                ("tiles__entries__link_url_1", "Link address", true),
                ("tiles__entries__link_text_1", "Link text", true),
                ("tiles__entries__title_1", "Heading", true),
                ("tiles__entries__text_1", "Text", true),
                ("tiles__entries__text_2", "Text", true),
                ("tiles__entries__text_3", "Text", true),
                ("heading_1", "Heading", false),
                ("text_1", "Paragraph", false),
            ]
        );
        let sections = serde_json::to_value(sections(&extracted.fields)).unwrap();
        assert_eq!(
            sections[0][0],
            serde_json::json!(["hero__title__text_1", "hero__title__text_2"])
        );

        let next = patched(
            source,
            serde_json::json!({
                "hero__title__text_2": "you like",
                "hero__lede_1": "Connect \"first\".",
                "steps__steps__steps_1": [
                    { "title": "Link", "body": "It takes a minute." },
                    { "title": "Publish", "body": "A link comes back." },
                    { "title": "Share", "body": "Invite people." }
                ],
                "tiles__entries__text_2": "remove",
            }),
        );
        assert!(next.contains(r#"<Accent>{"you like"}</Accent>"#), "{next}");
        assert!(
            next.contains(r#"{ title: "Link", body: "It takes a minute." },"#),
            "{next}"
        );
        assert!(next.contains(r#"{ title: 'Share', body: "Invite people." }"#), "{next}");
        assert!(next.contains(r#"<Code>{"remove"}</Code>"#), "{next}");
    }

    #[test]
    fn literals_are_the_texts_as_a_page_shows_them() {
        let hash = |text: &str| source_hash(text)[..LITERAL].to_owned();
        let found = literals(
            "const a = [\" Two \"]; export default () => <p title={`no ${a}`}>\n  One &amp;\n  more\n</p>;",
            true,
        );
        assert_eq!(found, [hash("One & more"), hash("Two")].into_iter().collect());
    }

    #[test]
    fn fields_are_grouped_by_page_section_and_sentence() {
        let grouped = |source: &str| serde_json::to_value(sections(&extract_source(source).fields)).unwrap();
        // The article holds the whole page, so its sections are the ones an editor sees.
        assert_eq!(
            grouped(
                r#"export default () => <article>
                  <section><h2>One</h2><p>Start <strong>free</strong> today</p><a href="/a">Go</a></section>
                  <Card title="Two"><p>Inside</p></Card>
                </article>"#
            ),
            serde_json::json!([
                [
                    ["heading_1"],
                    ["text_1", "text_2", "text_3"],
                    ["link_url_1", "link_text_1"]
                ],
                [["card_title_1"], ["text_4"]]
            ])
        );
        assert_eq!(
            grouped("export default () => <main><p>Intro</p><h2>A <em>b</em></h2><p>x</p><h2>C</h2><h3>D</h3></main>"),
            serde_json::json!([
                [["text_1"]],
                [["heading_1", "text_2"], ["text_3"]],
                [["heading_2"], ["heading_3"]]
            ])
        );
        assert_eq!(grouped("export default () => <main />"), serde_json::json!([]));
    }

    fn patched(source: &str, values: Value) -> String {
        let overrides = values.as_object().unwrap();
        let WritebackResult::Updated(next) = apply_overrides(source, overrides).unwrap() else {
            panic!("expected edits");
        };
        assert_eq!(apply_overrides(&next, overrides).unwrap(), WritebackResult::Unchanged);
        next
    }

    #[test]
    fn empty_copy_and_jsx_delimiters_round_trip_without_renumbering_fields() {
        let source = r#"export default () => <><h1>One</h1><h1>Two</h1><a href='/docs'>Docs</a><img src={"/a.png"} alt="Text" /></>"#;
        let cleared = patched(
            source,
            serde_json::json!({"heading_1":"", "link_url_1":"", "image_alt_1":""}),
        );
        let copy = "Go <now> & {stay} ' \" \\ 🚀\nend";
        let result = patched(
            &cleared,
            serde_json::json!({
                "heading_1":"{<", "heading_2":copy, "link_url_1":"/?a='x'&b=2", "image_alt_1":copy,
                "image_1":"/a \"b\".png"
            }),
        );
        let fields = extract_source(&result).fields;
        assert_eq!(
            fields.iter().map(|f| f.key.as_str()).collect::<Vec<_>>(),
            [
                "heading_1",
                "heading_2",
                "link_url_1",
                "link_text_1",
                "image_1",
                "image_alt_1"
            ]
        );
        assert_eq!(fields[0].default_value, "{<");
        assert_eq!(fields[1].default_value, copy);
        assert_eq!(fields[5].default_value, copy);
        assert_eq!(fields[2].default_value, "/?a='x'&b=2");
    }

    #[test]
    fn only_dedicated_mapped_display_values_are_editable() {
        let source = r#"const roles = ["admin", "editor"];
        const rights = [{ title: "News", role: "admin" }];
        const hidden = [{ title: "Visible", description: "Private" }];
        export function POST() { return roles.includes("editor"); }
        export default function Home() {
          const unused = ["admin"];
          const scripts = ["code()"];
          const secret = <h1>Private JSX</h1>;
          const sessions = ["Print", "Bind"];
          return <div>
             {isAdmin && <h1>Private heading</h1>}
             {scripts.map(js => <script>{js}</script>)}
             {roles.map(role => <p>{role}</p>)}
             {rights.map(row => <p>{row.role === "admin" && row.title}</p>)}
             {hidden.map(row => <p>{row.title}</p>)}
             {sessions.map(item => <p key={item}>{item}</p>)}
             <script>privateCode()</script>
          </div>;
        }"#;
        let fields = extract_source(source).fields;
        assert_eq!(fields.iter().map(|f| f.key.as_str()).collect::<Vec<_>>(), ["sessions"]);
        let opt_out = format!("export const editable = false;\n{source}");
        assert!(extract_source(&opt_out).fields.is_empty());
        assert_ne!(block_name("/"), block_name("home"));
        assert_ne!(block_name("a/b"), block_name("a-b"));
    }

    #[test]
    fn list_patches_keep_quotes_comments_and_line_endings() {
        let source = r#"const links = [
  { title: 'Docs', /* important */ href: "/docs" },
  { title: 'Help', href: "/help" },
];
export default function Home() { return <nav>{links.map(l => <a href={l.href}>{l.title}</a>)}</nav>; }
"#
        .replace('\n', "\r\n");
        let first = serde_json::json!({"title":"It's \"good\"","href":"/docs"});
        let second = serde_json::json!({"title":"Help","href":"/help"});
        let result = patched(&source, serde_json::json!({"links":[first, second]}));
        assert_eq!(result, source.replace("'Docs'", r#"'It\'s "good"'"#));
        let short = patched(&result, serde_json::json!({"links":[first]}));
        assert_eq!(patched(&short, serde_json::json!({"links":[first, second]})), result);
        for values in [
            serde_json::json!({"links":[]}),
            serde_json::json!({"links":[{"title":"x"}]}),
            serde_json::json!({"links":[{"title":"x","href":"java\nscript:prompt(1)"}]}),
            serde_json::json!({"links":[{"title":"x","href":"/","admin":"yes"}]}),
        ] {
            assert!(apply_overrides(&source, values.as_object().unwrap()).is_err());
        }
    }
}
