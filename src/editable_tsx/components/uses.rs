//! What the code of an app says about its texts beyond showing them: which strings its types name, and
//! which properties it reads in a way that a render of the page does not reveal.

use super::*;
use oxc_syntax::scope::ScopeFlags;

/// Strings that a type names. A text that is one of them may have to stay one, wherever it goes.
#[derive(Debug, Clone, Default)]
pub struct Types {
    named: HashSet<String>,
    /// The fixed start and end of types such as `/${string}`.
    templates: Vec<(String, String)>,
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
            || self.templates.iter().any(|(start, end)| {
                text.len() >= start.len() + end.len() && text.starts_with(start) && text.ends_with(end)
            })
    }

    fn template(&mut self, parts: &[a::TemplateElement<'_>]) {
        let text =
            |part: Option<&a::TemplateElement<'_>>| part.map(|part| part.value.raw.to_string()).unwrap_or_default();
        let (start, end) = (text(parts.first()), text(parts.last()));
        if parts.len() == 1 {
            self.named.insert(start);
        } else if parts.iter().any(|part| !part.value.raw.is_empty()) {
            self.templates.push((start, end));
        }
    }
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
            a::TSLiteral::TemplateLiteral(template) => self.template(&template.quasis),
            _ => {}
        }
    }

    fn visit_ts_template_literal_type(&mut self, it: &a::TSTemplateLiteralType<'a>) {
        self.template(&it.quasis);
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

    /// The options of a `select()` field are the type of its values.
    fn visit_call_expression(&mut self, it: &a::CallExpression<'a>) {
        let outer = self.in_options;
        self.in_options |= matches!(&it.callee, a::Expression::Identifier(id) if id.name == "select");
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
    /// Reads whose property can be any.
    any: bool,
    /// The props a component takes. What they hold is read where the component is used.
    props: HashSet<u32>,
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

    pub(super) fn names(&self) -> impl Iterator<Item = &str> {
        self.names.iter().map(|(_, name)| name.as_str())
    }

    /// `tables`: constants whose properties are objects. Reading one of those shows no text yet.
    pub(super) fn any(&self, tables: &HashSet<String>) -> bool {
        self.any || self.indexed.iter().any(|name| !tables.contains(name))
    }

    fn component(&mut self, params: &a::FormalParameters<'_>) {
        if let Some(a::BindingPattern::ObjectPattern(props)) = params.items.first().map(|param| &param.pattern) {
            self.props.insert(props.span.start);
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
        walk::walk_static_member_expression(self, it);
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
        if !self.props.contains(&it.span.start) {
            self.any |= it.rest.is_some();
            for property in &it.properties {
                match property.key.static_name() {
                    Some(name) => {
                        let name = name.as_str().map(str::to_owned);
                        self.names.extend(name.map(|name| ((it.span.start, it.span.end), name)));
                    }
                    None => self.any = true,
                }
            }
        }
        walk::walk_object_pattern(self, it);
    }

    fn visit_function(&mut self, it: &a::Function<'a>, flags: ScopeFlags) {
        if it.id.as_ref().is_none_or(|id| is_component(&id.name)) {
            self.component(&it.params);
        }
        walk::walk_function(self, it, flags);
    }

    fn visit_variable_declarator(&mut self, it: &a::VariableDeclarator<'a>) {
        if let (a::BindingPattern::BindingIdentifier(id), Some(a::Expression::ArrowFunctionExpression(function))) =
            (&it.id, &it.init)
            && is_component(&id.name)
        {
            self.component(&function.params);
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

    /// `Object.values(TEXTS)`, `JSON.stringify(TEXTS)`.
    fn visit_call_expression(&mut self, it: &a::CallExpression<'a>) {
        if let a::Expression::StaticMemberExpression(method) = &it.callee
            && let a::Expression::Identifier(object) = &method.object
        {
            self.any |= matches!(object.name.as_str(), "Object" | "JSON");
        }
        walk::walk_call_expression(self, it);
    }
}
