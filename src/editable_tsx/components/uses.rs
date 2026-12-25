//! What the code of an app says about its texts beyond showing them: which strings its types name, and
//! which properties it reads in a way that a render of the page does not reveal.

use super::*;
use oxc_syntax::scope::ScopeFlags;

/// Strings that a type names. A text that is one of them may have to stay one, wherever it goes.
#[derive(Debug, Clone, Default)]
pub struct Types {
    named: HashSet<String>,
    /// The parts of types such as `/${string}`.
    templates: Vec<Vec<Part>>,
    /// The fewest and most items of each tuple.
    tuples: Vec<(usize, Option<usize>)>,
    /// Property names, which `keyof` turns into strings.
    keys: HashSet<String>,
    keyof: bool,
    /// Strings of constants, which `typeof` turns into types. Editing one that is written once changes both.
    constants: HashSet<String>,
    query: bool,
    written: HashMap<String, usize>,
    in_constant: bool,
    in_options: bool,
}

impl Types {
    pub(super) fn read(&mut self, program: &a::Program<'_>) {
        self.visit_program(program);
    }

    /// Whether a type somewhere may not take another text here, or another number of items.
    pub(super) fn fix(&self, field: &EditableField) -> bool {
        match &field.default_value {
            Value::Array(items) => {
                let mut texts = items.iter().flat_map(|item| match item {
                    Value::Object(item) => item.values().collect(),
                    item => vec![item],
                });
                texts.any(|text| text.as_str().is_some_and(|text| self.names(text)))
                    || self.tuples.iter().any(|&(least, most)| {
                        (least > 1 || most.is_some())
                            && items.len() >= least
                            && most.is_none_or(|most| items.len() <= most)
                    })
            }
            text => text.as_str().is_some_and(|text| self.names(text)),
        }
    }

    fn names(&self, text: &str) -> bool {
        self.named.contains(text)
            || self.keyof && self.keys.contains(text)
            || self.query && self.constants.contains(text) && self.written.get(text).is_some_and(|n| *n > 1)
            || self.templates.iter().any(|parts| fits(parts, text))
    }

    fn template(&mut self, texts: &[a::TemplateElement<'_>], types: &[a::TSType<'_>]) {
        let mut parts = Vec::new();
        for (at, text) in texts.iter().enumerate() {
            let fixed = text.value.cooked.as_ref().and_then(|text| text.as_str());
            parts.extend(
                fixed
                    .filter(|text| !text.is_empty())
                    .map(|text| Part::Fixed(text.to_owned())),
            );
            parts.extend(types.get(at).map(|ty| match ty {
                a::TSType::TSNumberKeyword(_) | a::TSType::TSBigIntKeyword(_) => Part::Number,
                _ => Part::Any,
            }));
        }
        // `${string}` and `${Size}${Color}` say nothing here. `spacepress sync` checks every edit.
        if parts.iter().any(|part| !matches!(part, Part::Any)) {
            self.templates.push(parts);
        }
    }
}

#[derive(Debug, Clone)]
enum Part {
    Fixed(String),
    Number,
    Any,
}

/// Follows every place in `text` that the parts so far can end at, so a long text takes no longer for
/// each way to split it.
fn fits(parts: &[Part], text: &str) -> bool {
    let all: Vec<usize> = text.char_indices().map(|(at, _)| at).chain([text.len()]).collect();
    let mut ends = BTreeSet::from([0]);
    for part in parts {
        ends = match part {
            Part::Fixed(fixed) => {
                let next = ends.iter().filter(|at| text[**at..].starts_with(fixed.as_str()));
                next.map(|at| at + fixed.len()).collect()
            }
            Part::Number => numbers(text, &ends),
            Part::Any => {
                let first = ends.first().copied().unwrap_or(usize::MAX);
                all.iter().copied().filter(|at| *at >= first).collect()
            }
        };
    }
    ends.contains(&text.len())
}

/// Where a number that starts at one of `starts` can end. A longer one than anybody writes is not read:
/// it counts as a number wherever it ends, so its text stays in code.
fn numbers(text: &str, starts: &BTreeSet<usize>) -> BTreeSet<usize> {
    const READ: usize = 32;
    let mut ends = BTreeSet::new();
    let (mut run, mut long) = (0, 0);
    for &at in starts {
        if at >= run {
            let rest = text[at..].bytes();
            run = at
                + rest
                    .take_while(|c| c.is_ascii_digit() || matches!(c, b'+' | b'-' | b'.' | b'e' | b'E'))
                    .count();
        }
        ends.extend((at + 1..=run.min(at + READ)).filter(|end| text[at..*end].parse::<f64>().is_ok()));
        ends.extend((at + READ + 1).max(long)..=run);
        long = long.max(run + 1);
    }
    ends
}

impl<'a> Visit<'a> for Types {
    fn visit_string_literal(&mut self, it: &a::StringLiteral<'a>) {
        let Some(text) = it.value.as_str() else { return };
        *self.written.entry(text.to_owned()).or_default() += 1;
        if self.in_constant {
            self.constants.insert(text.to_owned());
        }
        if self.in_options {
            self.named.insert(text.to_owned());
        }
    }

    fn visit_ts_literal_type(&mut self, it: &a::TSLiteralType<'a>) {
        match &it.literal {
            a::TSLiteral::StringLiteral(text) => self.named.extend(text.value.as_str().map(str::to_owned)),
            a::TSLiteral::TemplateLiteral(template) => self.template(&template.quasis, &[]),
            _ => {}
        }
    }

    fn visit_ts_template_literal_type(&mut self, it: &a::TSTemplateLiteralType<'a>) {
        self.template(&it.quasis, &it.types);
        walk::walk_ts_template_literal_type(self, it);
    }

    fn visit_ts_tuple_type(&mut self, it: &a::TSTupleType<'a>) {
        let optional = |item: &a::TSTupleElement<'_>| match item {
            a::TSTupleElement::TSOptionalType(_) => true,
            a::TSTupleElement::TSNamedTupleMember(member) => member.optional,
            _ => false,
        };
        let rest = |item: &a::TSTupleElement<'_>| matches!(item, a::TSTupleElement::TSRestType(_));
        let most = it.element_types.len();
        let least = it
            .element_types
            .iter()
            .filter(|item| !optional(item) && !rest(item))
            .count();
        self.tuples
            .push((least, (!it.element_types.iter().any(rest)).then_some(most)));
        walk::walk_ts_tuple_type(self, it);
    }

    fn visit_ts_type_operator(&mut self, it: &a::TSTypeOperator<'a>) {
        self.keyof |= it.operator == a::TSTypeOperatorOperator::Keyof;
        walk::walk_ts_type_operator(self, it);
    }

    fn visit_ts_type_query(&mut self, _: &a::TSTypeQuery<'a>) {
        self.query = true;
    }

    fn visit_property_key(&mut self, it: &a::PropertyKey<'a>) {
        if let Some(name) = it.static_name() {
            self.keys.extend(name.as_str().map(str::to_owned));
        }
        walk::walk_property_key(self, it);
    }

    fn visit_ts_as_expression(&mut self, it: &a::TSAsExpression<'a>) {
        let outer = self.in_constant;
        self.in_constant |= it.type_annotation.is_const_type_reference();
        walk::walk_ts_as_expression(self, it);
        self.in_constant = outer;
    }

    fn visit_variable_declarator(&mut self, it: &a::VariableDeclarator<'a>) {
        if let Some(a::Expression::StringLiteral(text)) = &it.init {
            self.constants.extend(text.value.as_str().map(str::to_owned));
        }
        walk::walk_variable_declarator(self, it);
    }

    /// The options of an `f.select()` field are the type of its values.
    fn visit_call_expression(&mut self, it: &a::CallExpression<'a>) {
        let outer = self.in_options;
        self.in_options |=
            matches!(&it.callee, a::Expression::StaticMemberExpression(method) if method.property.name == "select");
        walk::walk_call_expression(self, it);
        self.in_options = outer;
    }
}

/// The properties a file reads, apart from those it shows as they are.
#[derive(Debug, Clone, Default)]
pub(super) struct Reads {
    names: Vec<((u32, u32), String)>,
    /// Constants read by a computed name.
    indexed: HashSet<String>,
    /// Constants given to a function as they are.
    given: HashSet<String>,
    /// Reads whose property can be any.
    any: bool,
    /// The components of the file by the start of their props, and what those take.
    components: HashMap<u32, Props>,
    /// Functions used in another way than as a tag, by name. A default export is `default`.
    called: HashSet<String>,
    /// Local names of imports that have another name in their file.
    imports: HashMap<String, String>,
}

#[derive(Debug, Clone, Default)]
struct Props {
    component: String,
    names: Vec<String>,
    any: bool,
}

/// What the constants of the files with editable text hold, by name.
#[derive(Debug, Clone, Default)]
pub(super) struct Constants {
    /// Those with texts, at any depth.
    pub texts: HashSet<String>,
    /// Those whose properties are all objects. Reading one of those shows no text yet.
    pub tables: HashSet<String>,
}

impl Reads {
    pub(super) fn of(program: &a::Program<'_>, shown: &[Read]) -> Self {
        let mut reads = Self::default();
        reads.visit_program(program);
        reads
            .names
            .retain(|(at, _)| !shown.iter().any(|(shown, _)| shown == at));
        reads
    }

    pub(super) fn called(&self) -> impl Iterator<Item = &str> {
        self.called.iter().map(|name| self.original(name))
    }

    /// `called`: by this file or another one of the page. A component used as a tag takes its props from
    /// there, and that place is read by itself. One that is called can be given an object of texts.
    pub(super) fn names<'s>(&'s self, called: &HashSet<&str>) -> impl Iterator<Item = &'s str> {
        let props = self.components.values();
        let props = props.filter(|props| called.contains(props.component.as_str()));
        let names = self.names.iter().map(|(_, name)| name);
        names.chain(props.flat_map(|props| &props.names)).map(String::as_str)
    }

    pub(super) fn any(&self, constants: &Constants, called: &HashSet<&str>) -> bool {
        self.any
            || self
                .given
                .iter()
                .any(|name| constants.texts.contains(self.original(name)))
            || self
                .indexed
                .iter()
                .any(|name| !constants.tables.contains(self.original(name)))
            || self
                .components
                .values()
                .any(|props| props.any && called.contains(props.component.as_str()))
    }

    fn original<'s>(&'s self, name: &'s str) -> &'s str {
        self.imports.get(name).map_or(name, String::as_str)
    }

    fn component(&mut self, name: &str, params: &a::FormalParameters<'_>) {
        if let Some(a::BindingPattern::ObjectPattern(props)) = params.items.first().map(|param| &param.pattern) {
            let component = name.to_owned();
            self.components.entry(props.span.start).or_insert(Props {
                component,
                ..Default::default()
            });
        }
    }
}

fn is_component(name: &str) -> bool {
    name.starts_with(|c: char| c.is_ascii_uppercase())
}

impl<'a> Visit<'a> for Reads {
    fn visit_ts_type(&mut self, _: &a::TSType<'a>) {}

    fn visit_static_member_expression(&mut self, it: &a::StaticMemberExpression<'a>) {
        self.names
            .push(((it.span.start, it.span.end), it.property.name.to_string()));
        self.called.insert(it.property.name.to_string());
        walk::walk_static_member_expression(self, it);
    }

    fn visit_identifier_reference(&mut self, it: &a::IdentifierReference<'a>) {
        self.called.insert(it.name.to_string());
    }

    /// `<Heading />` is no other use of `Heading`.
    fn visit_jsx_element_name(&mut self, _: &a::JSXElementName<'a>) {}

    fn visit_import_specifier(&mut self, it: &a::ImportSpecifier<'a>) {
        let (name, local) = (it.imported.name(), it.local.name.as_str());
        if name != local {
            self.imports.insert(local.to_owned(), name.to_string());
        }
    }

    fn visit_import_default_specifier(&mut self, it: &a::ImportDefaultSpecifier<'a>) {
        self.imports.insert(it.local.name.to_string(), "default".into());
    }

    /// Another name can be called anywhere.
    fn visit_export_specifier(&mut self, it: &a::ExportSpecifier<'a>) {
        let (name, exported) = (it.local.name(), it.exported.name());
        if name != exported {
            self.called.insert(name.to_string());
        }
    }

    fn visit_export_default_declaration(&mut self, it: &a::ExportDefaultDeclaration<'a>) {
        match &it.declaration {
            a::ExportDefaultDeclarationKind::FunctionDeclaration(function) => {
                self.component("default", &function.params);
            }
            a::ExportDefaultDeclarationKind::ArrowFunctionExpression(function) => {
                self.component("default", &function.params);
            }
            _ => {}
        }
        walk::walk_export_default_declaration(self, it);
    }

    fn visit_computed_member_expression(&mut self, it: &a::ComputedMemberExpression<'a>) {
        match (&it.expression, it.object.get_inner_expression()) {
            (a::Expression::StringLiteral(name), _) => {
                let name = name.value.as_str().map(str::to_owned);
                self.names.extend(name.map(|name| ((it.span.start, it.span.end), name)));
            }
            (a::Expression::NumericLiteral(_), _) => {}
            (_, a::Expression::Identifier(id)) => {
                self.indexed.insert(id.name.to_string());
            }
            _ => self.any = true,
        }
        walk::walk_computed_member_expression(self, it);
    }

    fn visit_object_pattern(&mut self, it: &a::ObjectPattern<'a>) {
        let mut names = Vec::new();
        let mut any = it.rest.is_some();
        for property in &it.properties {
            match property.key.static_name() {
                Some(name) => names.extend(name.as_str().map(str::to_owned)),
                None => any = true,
            }
        }
        if let Some(props) = self.components.get_mut(&it.span.start) {
            (props.names, props.any) = (names, any);
        } else {
            self.any |= any;
            let at = (it.span.start, it.span.end);
            self.names.extend(names.into_iter().map(|name| (at, name)));
        }
        walk::walk_object_pattern(self, it);
    }

    /// `({ title } = TEXTS)`
    fn visit_object_assignment_target(&mut self, it: &a::ObjectAssignmentTarget<'a>) {
        self.any |= it.rest.is_some();
        let at = (it.span.start, it.span.end);
        for property in &it.properties {
            let name = match property {
                a::AssignmentTargetProperty::AssignmentTargetPropertyIdentifier(p) => Some(p.binding.name.to_string()),
                a::AssignmentTargetProperty::AssignmentTargetPropertyProperty(p) => {
                    let name = p.name.static_name();
                    name.and_then(|name| name.as_str().map(str::to_owned))
                }
            };
            self.any |= name.is_none();
            self.names.extend(name.map(|name| (at, name)));
        }
        walk::walk_object_assignment_target(self, it);
    }

    fn visit_function(&mut self, it: &a::Function<'a>, flags: ScopeFlags) {
        if let Some(id) = it.id.as_ref().filter(|id| is_component(&id.name)) {
            self.component(&id.name, &it.params);
        }
        walk::walk_function(self, it, flags);
    }

    fn visit_variable_declarator(&mut self, it: &a::VariableDeclarator<'a>) {
        if let (a::BindingPattern::BindingIdentifier(id), Some(a::Expression::ArrowFunctionExpression(function))) =
            (&it.id, &it.init)
            && is_component(&id.name)
        {
            self.component(&id.name, &function.params);
        }
        walk::walk_variable_declarator(self, it);
    }

    fn visit_object_expression(&mut self, it: &a::ObjectExpression<'a>) {
        self.any |= it
            .properties
            .iter()
            .any(|property| matches!(property, a::ObjectPropertyKind::SpreadProperty(_)));
        walk::walk_object_expression(self, it);
    }

    fn visit_jsx_spread_attribute(&mut self, it: &a::JSXSpreadAttribute<'a>) {
        self.any = true;
        walk::walk_jsx_spread_attribute(self, it);
    }

    fn visit_for_in_statement(&mut self, it: &a::ForInStatement<'a>) {
        self.any = true;
        walk::walk_for_in_statement(self, it);
    }

    /// `Object.values(TEXTS)`, `JSON.stringify(TEXTS)`, `format(TEXTS)`.
    fn visit_call_expression(&mut self, it: &a::CallExpression<'a>) {
        if let a::Expression::StaticMemberExpression(method) = &it.callee
            && let a::Expression::Identifier(object) = &method.object
        {
            self.any |= matches!(object.name.as_str(), "Object" | "JSON");
        }
        for argument in it.arguments.iter().filter_map(|argument| argument.as_expression()) {
            if let a::Expression::Identifier(id) = argument.get_inner_expression() {
                self.given.insert(id.name.to_string());
            }
        }
        walk::walk_call_expression(self, it);
    }
}
