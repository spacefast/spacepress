//! Compile-time OXC AST lint checks with deterministic auto-fix support.
//!
//! Warnings are non-fatal: they are reported during `spacepress check`, `spacepress build`,
//! and in the browser WASM compiler (`Output.lintWarnings`), and can be auto-fixed via
//! `spacepress check --fix` or the one-click Auto-fix button in browser sandboxes.

use oxc_allocator::Allocator;
use oxc_ast::ast::{
    ArrayExpressionElement, ArrowFunctionBody, AssignmentTarget, AssignmentTargetMaybeDefault, AssignmentTargetPattern,
    AssignmentTargetProperty, BindingPattern, Class, ClassElement, Declaration, ExportDefaultDeclarationKind,
    Expression, ForStatementInit, ForStatementLeft, FormalParameters, Function, FunctionBody, JSXAttributeItem,
    JSXAttributeName, JSXAttributeValue, JSXChild, JSXElement, JSXExpression, ObjectPropertyKind, Program, PropertyKey,
    SimpleAssignmentTarget, Statement, SwitchCase, TSNamespaceDeclaration, TSNamespaceDeclarationBody,
    VariableDeclaration,
};
use oxc_parser::Parser;
use oxc_span::SourceType;
use serde::Serialize;
use std::collections::{BTreeMap, HashSet};
use std::path::{Path, PathBuf};

pub const CAPITAL_P_DANGIT: &str = "capital_P_dangit";

const TARGETS: &[(&str, &str)] = &[("Wordpress", "WordPress"), ("Spacepress", "SpacePress")];

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Warning {
    pub rule: &'static str,
    pub file: String,
    #[serde(skip_serializing)]
    pub path: PathBuf,
    pub line: usize,
    pub column: usize,
    pub start: usize,
    pub end: usize,
    pub utf16_start: usize,
    pub utf16_end: usize,
    pub found: String,
    pub replacement: &'static str,
    pub message: String,
}

/// Runs all compile-time lint rules over every project source file registered in this run.
pub fn check_project(root: &Path) -> Vec<Warning> {
    check_project_with_layout(root, &crate::layout::Layout::default())
}

pub fn check_project_with_layout(root: &Path, layout: &crate::layout::Layout) -> Vec<Warning> {
    let mut warnings = Vec::new();
    let mut seen = HashSet::new();
    for (path, source) in crate::diag::registered_files() {
        if !seen.insert(path.clone()) {
            continue;
        }
        let Ok(rel) = path.strip_prefix(root) else {
            continue;
        };
        if !should_lint(rel, layout) {
            continue;
        }
        let rel_str = rel.to_string_lossy().replace('\\', "/");
        check_source_unsorted(&path, &rel_str, &source, &mut warnings);
    }
    warnings.sort_by(|a, b| a.file.cmp(&b.file).then_with(|| a.start.cmp(&b.start)));
    warnings
}

fn should_lint(rel: &Path, layout: &crate::layout::Layout) -> bool {
    let Some(ext) = rel.extension().and_then(|e| e.to_str()) else {
        return false;
    };
    if !matches!(ext, "ts" | "tsx" | "js" | "jsx" | "mts" | "cts") {
        return false;
    }
    let normalized = rel.to_string_lossy().replace('\\', "/");
    !(normalized.starts_with("node_modules/")
        || normalized.contains("/node_modules/")
        || layout.is_under_generated(&normalized))
}

/// Lints one TypeScript/TSX source file using the OXC AST parser and visitor.
pub fn check_source(path: &Path, display_file: &str, source: &str, out: &mut Vec<Warning>) {
    let before = out.len();
    check_source_unsorted(path, display_file, source, out);
    if out.len() > before + 1 {
        out[before..].sort_by(|a, b| a.file.cmp(&b.file).then_with(|| a.start.cmp(&b.start)));
    }
}

fn check_source_unsorted(path: &Path, display_file: &str, source: &str, out: &mut Vec<Warning>) {
    if !source.contains("Wordpress") && !source.contains("Spacepress") {
        return;
    }
    let allocator = Allocator::default();
    let source_type = SourceType::from_path(path).unwrap_or_else(|_| SourceType::tsx());
    let parsed = Parser::new(&allocator, source, source_type).parse();
    let mut visitor = CapitalPDangitVisitor {
        path,
        display_file,
        source,
        warnings: out,
    };
    visitor.visit_program(&parsed.program);
}

struct CapitalPDangitVisitor<'a> {
    path: &'a Path,
    display_file: &'a str,
    source: &'a str,
    warnings: &'a mut Vec<Warning>,
}

impl<'a> CapitalPDangitVisitor<'a> {
    fn scan_span(&mut self, start: usize, end: usize, skip_url_like: bool) {
        if start >= end || end > self.source.len() {
            return;
        }
        let Some(slice) = self.source.get(start..end) else {
            return;
        };
        if skip_url_like && is_url_or_path(slice) {
            return;
        }
        for &(needle, replacement) in TARGETS {
            let mut cursor = 0;
            while let Some(pos) = slice[cursor..].find(needle) {
                let rel_start = cursor + pos;
                let rel_end = rel_start + needle.len();
                cursor = rel_end;
                if !has_clean_boundaries(slice, rel_start, rel_end) {
                    continue;
                }
                let abs_start = start + rel_start;
                let abs_end = start + rel_end;
                let (line, column) = line_col_utf16(self.source, abs_start);
                let utf16_start = self.source[..abs_start].encode_utf16().count();
                let utf16_end = utf16_start + needle.encode_utf16().count();
                self.warnings.push(Warning {
                    rule: CAPITAL_P_DANGIT,
                    file: self.display_file.to_string(),
                    path: self.path.to_path_buf(),
                    line,
                    column,
                    start: abs_start,
                    end: abs_end,
                    utf16_start,
                    utf16_end,
                    found: needle.to_string(),
                    replacement,
                    message: format!(
                        "{replacement} should be spelled with a capital P, dangit (`{needle}` -> `{replacement}`)."
                    ),
                });
            }
        }
    }
}

impl<'a> CapitalPDangitVisitor<'a> {
    fn visit_program(&mut self, program: &Program<'_>) {
        for stmt in &program.body {
            self.visit_statement(stmt);
        }
    }

    fn visit_statement(&mut self, stmt: &Statement<'_>) {
        match stmt {
            Statement::BlockStatement(block) => {
                for s in &block.body {
                    self.visit_statement(s);
                }
            }
            Statement::ExpressionStatement(expr) => self.visit_expression(&expr.expression),
            Statement::IfStatement(s) => {
                self.visit_expression(&s.test);
                self.visit_statement(&s.consequent);
                if let Some(alt) = &s.alternate {
                    self.visit_statement(alt);
                }
            }
            Statement::ReturnStatement(s) => {
                if let Some(arg) = &s.argument {
                    self.visit_expression(arg);
                }
            }
            Statement::ThrowStatement(s) => self.visit_expression(&s.argument),
            Statement::WhileStatement(s) => {
                self.visit_expression(&s.test);
                self.visit_statement(&s.body);
            }
            Statement::DoWhileStatement(s) => {
                self.visit_statement(&s.body);
                self.visit_expression(&s.test);
            }
            Statement::ForStatement(s) => {
                if let Some(init) = &s.init {
                    match init {
                        ForStatementInit::VariableDeclaration(decl) => self.visit_var_decl(decl),
                        other => {
                            if let Some(expr) = other.as_expression() {
                                self.visit_expression(expr);
                            }
                        }
                    }
                }
                if let Some(test) = &s.test {
                    self.visit_expression(test);
                }
                if let Some(update) = &s.update {
                    self.visit_expression(update);
                }
                self.visit_statement(&s.body);
            }
            Statement::ForInStatement(s) => {
                self.visit_for_left(&s.left);
                self.visit_expression(&s.right);
                self.visit_statement(&s.body);
            }
            Statement::ForOfStatement(s) => {
                self.visit_for_left(&s.left);
                self.visit_expression(&s.right);
                self.visit_statement(&s.body);
            }
            Statement::SwitchStatement(s) => {
                self.visit_expression(&s.discriminant);
                for SwitchCase { test, consequent, .. } in &s.cases {
                    if let Some(t) = test {
                        self.visit_expression(t);
                    }
                    for c in consequent {
                        self.visit_statement(c);
                    }
                }
            }
            Statement::TryStatement(s) => {
                for st in &s.block.body {
                    self.visit_statement(st);
                }
                if let Some(handler) = &s.handler {
                    if let Some(param) = &handler.param {
                        self.visit_binding_pattern(&param.pattern);
                    }
                    for st in &handler.body.body {
                        self.visit_statement(st);
                    }
                }
                if let Some(finalizer) = &s.finalizer {
                    for st in &finalizer.body {
                        self.visit_statement(st);
                    }
                }
            }
            Statement::LabeledStatement(s) => self.visit_statement(&s.body),
            Statement::WithStatement(s) => {
                self.visit_expression(&s.object);
                self.visit_statement(&s.body);
            }
            Statement::VariableDeclaration(decl) => self.visit_var_decl(decl),
            Statement::FunctionDeclaration(func) => self.visit_function(func),
            Statement::ClassDeclaration(class) => self.visit_class(class),
            Statement::ExportDefaultDeclaration(export) => match &export.declaration {
                ExportDefaultDeclarationKind::FunctionDeclaration(func) => self.visit_function(func),
                ExportDefaultDeclarationKind::ClassDeclaration(class) => self.visit_class(class),
                other => {
                    if let Some(expr) = other.as_expression() {
                        self.visit_expression(expr);
                    }
                }
            },
            Statement::ExportDeclaration(export) => self.visit_declaration(&export.declaration),
            Statement::TSEnumDeclaration(en) => {
                for member in &en.body.members {
                    if let Some(init) = &member.initializer {
                        self.visit_expression(init);
                    }
                }
            }
            Statement::TSNamespaceDeclaration(m) => self.visit_ts_namespace(m),
            // Skip ImportDeclaration, ExportAllDeclaration, type-only declarations, and empty/jump statements.
            _ => {}
        }
    }

    fn visit_ts_namespace(&mut self, m: &TSNamespaceDeclaration<'_>) {
        match &m.body {
            TSNamespaceDeclarationBody::TSModuleBlock(block) => {
                for stmt in &block.body {
                    self.visit_statement(stmt);
                }
            }
            TSNamespaceDeclarationBody::TSNamespaceDeclaration(inner) => self.visit_ts_namespace(inner),
        }
    }

    fn visit_declaration(&mut self, decl: &Declaration<'_>) {
        match decl {
            Declaration::VariableDeclaration(v) => self.visit_var_decl(v),
            Declaration::FunctionDeclaration(f) => self.visit_function(f),
            Declaration::ClassDeclaration(c) => self.visit_class(c),
            Declaration::TSEnumDeclaration(en) => {
                for member in &en.body.members {
                    if let Some(init) = &member.initializer {
                        self.visit_expression(init);
                    }
                }
            }
            Declaration::TSNamespaceDeclaration(m) => self.visit_ts_namespace(m),
            _ => {}
        }
    }

    fn visit_var_decl(&mut self, decl: &VariableDeclaration<'_>) {
        for d in &decl.declarations {
            self.visit_binding_pattern(&d.id);
            if let Some(init) = &d.init {
                self.visit_expression(init);
            }
        }
    }

    fn visit_for_left(&mut self, left: &ForStatementLeft<'_>) {
        match left {
            ForStatementLeft::VariableDeclaration(decl) => self.visit_var_decl(decl),
            other => {
                if let Some(target) = other.as_assignment_target() {
                    self.visit_assignment_target(target);
                }
            }
        }
    }

    fn visit_assignment_target(&mut self, target: &AssignmentTarget<'_>) {
        if let Some(simple) = target.as_simple_assignment_target() {
            self.visit_simple_assignment_target(simple);
            return;
        }
        if let Some(pattern) = target.as_assignment_target_pattern() {
            match pattern {
                AssignmentTargetPattern::ArrayAssignmentTarget(arr) => {
                    for elem in arr
                        .elements
                        .iter()
                        .filter_map(|elem| elem.as_assignment_target_maybe_default())
                    {
                        self.visit_assignment_target_maybe_default(elem);
                    }
                    if let Some(rest) = &arr.rest {
                        self.visit_assignment_target(&rest.target);
                    }
                }
                AssignmentTargetPattern::ObjectAssignmentTarget(obj) => {
                    for prop in &obj.properties {
                        match prop {
                            AssignmentTargetProperty::AssignmentTargetPropertyIdentifier(id) => {
                                if let Some(init) = &id.init {
                                    self.visit_expression(init);
                                }
                            }
                            AssignmentTargetProperty::AssignmentTargetPropertyProperty(pp) => {
                                if pp.name.is_computed() {
                                    self.visit_property_key(&pp.name);
                                }
                                self.visit_assignment_target_maybe_default(&pp.binding);
                            }
                        }
                    }
                    if let Some(rest) = &obj.rest {
                        self.visit_assignment_target(&rest.target);
                    }
                }
            }
        }
    }

    fn visit_assignment_target_maybe_default(&mut self, target: &AssignmentTargetMaybeDefault<'_>) {
        match target {
            AssignmentTargetMaybeDefault::AssignmentTargetWithDefault(d) => {
                self.visit_assignment_target(&d.binding);
                self.visit_expression(&d.init);
            }
            other => self.visit_assignment_target(other.to_assignment_target()),
        }
    }

    fn visit_simple_assignment_target(&mut self, target: &SimpleAssignmentTarget<'_>) {
        match target {
            SimpleAssignmentTarget::ComputedMemberExpression(m) => {
                self.visit_expression(&m.object);
                self.visit_expression(&m.expression);
            }
            SimpleAssignmentTarget::StaticMemberExpression(m) => self.visit_expression(&m.object),
            SimpleAssignmentTarget::PrivateFieldExpression(m) => self.visit_expression(&m.object),
            SimpleAssignmentTarget::TSAsExpression(e) => self.visit_expression(&e.expression),
            SimpleAssignmentTarget::TSSatisfiesExpression(e) => self.visit_expression(&e.expression),
            SimpleAssignmentTarget::TSTypeAssertion(e) => self.visit_expression(&e.expression),
            SimpleAssignmentTarget::TSNonNullExpression(e) => self.visit_expression(&e.expression),
            SimpleAssignmentTarget::AssignmentTargetIdentifier(_) => {}
        }
    }

    fn visit_function(&mut self, func: &Function<'_>) {
        self.visit_formal_params(&func.params);
        if let Some(body) = &func.body {
            self.visit_function_body(body);
        }
    }

    fn visit_formal_params(&mut self, params: &FormalParameters<'_>) {
        for param in &params.items {
            self.visit_binding_pattern(&param.pattern);
            if let Some(init) = &param.initializer {
                self.visit_expression(init);
            }
        }
        if let Some(rest) = &params.rest {
            self.visit_binding_pattern(&rest.rest.argument);
        }
    }

    fn visit_function_body(&mut self, body: &FunctionBody<'_>) {
        for stmt in &body.statements {
            self.visit_statement(stmt);
        }
    }

    fn visit_binding_pattern(&mut self, pattern: &BindingPattern<'_>) {
        match pattern {
            BindingPattern::ObjectPattern(obj) => {
                for prop in &obj.properties {
                    if prop.key.is_computed() {
                        self.visit_property_key(&prop.key);
                    }
                    self.visit_binding_pattern(&prop.value);
                }
                if let Some(rest) = &obj.rest {
                    self.visit_binding_pattern(&rest.argument);
                }
            }
            BindingPattern::ArrayPattern(arr) => {
                for elem in arr.elements.iter().filter_map(|elem| elem.as_binding_pattern()) {
                    self.visit_binding_pattern(elem);
                }
                if let Some(rest) = &arr.rest {
                    self.visit_binding_pattern(&rest.argument);
                }
            }
            BindingPattern::AssignmentPattern(assign) => {
                self.visit_binding_pattern(&assign.left);
                self.visit_expression(&assign.right);
            }
            BindingPattern::BindingIdentifier(_) => {}
        }
    }

    fn visit_class(&mut self, class: &Class<'_>) {
        if let Some(heritage) = &class.heritage {
            self.visit_expression(&heritage.expression);
        }
        for elem in &class.body.body {
            match elem {
                ClassElement::StaticBlock(block) => {
                    for s in &block.body {
                        self.visit_statement(s);
                    }
                }
                ClassElement::MethodDefinition(m) => {
                    if m.key.is_computed() {
                        self.visit_property_key(&m.key);
                    }
                    self.visit_function(&m.value);
                }
                ClassElement::PropertyDefinition(p) => {
                    if p.key.is_computed() {
                        self.visit_property_key(&p.key);
                    }
                    if let Some(val) = &p.value {
                        self.visit_expression(val);
                    }
                }
                ClassElement::AccessorProperty(p) => {
                    if p.key.is_computed() {
                        self.visit_property_key(&p.key);
                    }
                    if let Some(val) = &p.value {
                        self.visit_expression(val);
                    }
                }
                ClassElement::TSIndexSignature(_) => {}
            }
        }
    }

    fn visit_property_key(&mut self, key: &PropertyKey<'_>) {
        if let Some(expr) = key.as_expression() {
            self.visit_expression(expr);
        }
    }

    fn visit_jsx_element(&mut self, elem: &JSXElement<'_>) {
        for attr in &elem.opening_element.attributes {
            match attr {
                JSXAttributeItem::Attribute(it) => {
                    if let JSXAttributeName::Identifier(ident) = &it.name
                        && is_technical_jsx_attr(ident.name.as_str())
                    {
                        continue;
                    }
                    if let Some(val) = &it.value {
                        match val {
                            JSXAttributeValue::StringLiteral(s) => {
                                let start = s.span.start as usize;
                                let end = s.span.end as usize;
                                if end >= start + 2 {
                                    self.scan_span(start + 1, end - 1, true);
                                }
                            }
                            JSXAttributeValue::ExpressionContainer(c) => self.visit_jsx_expr(&c.expression),
                            JSXAttributeValue::Element(e) => self.visit_jsx_element(e),
                            JSXAttributeValue::Fragment(f) => {
                                for child in &f.children {
                                    self.visit_jsx_child(child);
                                }
                            }
                        }
                    }
                }
                JSXAttributeItem::SpreadAttribute(s) => self.visit_expression(&s.argument),
            }
        }
        for child in &elem.children {
            self.visit_jsx_child(child);
        }
    }

    fn visit_jsx_child(&mut self, child: &JSXChild<'_>) {
        match child {
            JSXChild::Text(t) => self.scan_span(t.span.start as usize, t.span.end as usize, false),
            JSXChild::ExpressionContainer(c) => self.visit_jsx_expr(&c.expression),
            JSXChild::Element(e) => self.visit_jsx_element(e),
            JSXChild::Fragment(f) => {
                for ch in &f.children {
                    self.visit_jsx_child(ch);
                }
            }
            JSXChild::Spread(s) => self.visit_expression(&s.expression),
        }
    }

    fn visit_jsx_expr(&mut self, expr: &JSXExpression<'_>) {
        if let Some(e) = expr.as_expression() {
            self.visit_expression(e);
        }
    }

    fn visit_expression(&mut self, expr: &Expression<'_>) {
        match expr {
            Expression::StringLiteral(s) => {
                let start = s.span.start as usize;
                let end = s.span.end as usize;
                if end >= start + 2 {
                    self.scan_span(start + 1, end - 1, true);
                }
            }
            Expression::TemplateLiteral(t) => {
                for (i, q) in t.quasis.iter().enumerate() {
                    self.scan_span(q.span.start as usize, q.span.end as usize, false);
                    if let Some(e) = t.expressions.get(i) {
                        self.visit_expression(e);
                    }
                }
            }
            Expression::TaggedTemplateExpression(t) => {
                self.visit_expression(&t.tag);
                for (i, q) in t.quasi.quasis.iter().enumerate() {
                    self.scan_span(q.span.start as usize, q.span.end as usize, false);
                    if let Some(e) = t.quasi.expressions.get(i) {
                        self.visit_expression(e);
                    }
                }
            }
            Expression::JSXElement(e) => self.visit_jsx_element(e),
            Expression::JSXFragment(f) => {
                for child in &f.children {
                    self.visit_jsx_child(child);
                }
            }
            Expression::ArrayExpression(arr) => {
                for elem in &arr.elements {
                    match elem {
                        ArrayExpressionElement::SpreadElement(s) => self.visit_expression(&s.argument),
                        ArrayExpressionElement::Elision(_) => {}
                        other => {
                            if let Some(e) = other.as_expression() {
                                self.visit_expression(e);
                            }
                        }
                    }
                }
            }
            Expression::ObjectExpression(obj) => {
                for prop in &obj.properties {
                    match prop {
                        ObjectPropertyKind::MethodProperty(m) => {
                            if m.key.is_computed() {
                                self.visit_property_key(&m.key);
                            }
                            self.visit_function(&m.value);
                        }
                        ObjectPropertyKind::ObjectProperty(p) => {
                            if p.key.is_computed() {
                                self.visit_property_key(&p.key);
                            }
                            self.visit_expression(&p.value);
                        }
                        ObjectPropertyKind::SpreadProperty(s) => self.visit_expression(&s.argument),
                    }
                }
            }
            Expression::CallExpression(c) => {
                self.visit_expression(&c.callee);
                for arg in &c.arguments {
                    if let Some(e) = arg.as_expression() {
                        self.visit_expression(e);
                    } else if let oxc_ast::ast::Argument::SpreadElement(s) = arg {
                        self.visit_expression(&s.argument);
                    }
                }
            }
            Expression::NewExpression(n) => {
                self.visit_expression(&n.callee);
                for arg in &n.arguments {
                    if let Some(e) = arg.as_expression() {
                        self.visit_expression(e);
                    } else if let oxc_ast::ast::Argument::SpreadElement(s) = arg {
                        self.visit_expression(&s.argument);
                    }
                }
            }
            Expression::ComputedMemberExpression(m) => {
                self.visit_expression(&m.object);
                self.visit_expression(&m.expression);
            }
            Expression::StaticMemberExpression(m) => self.visit_expression(&m.object),
            Expression::PrivateFieldExpression(m) => self.visit_expression(&m.object),
            Expression::BinaryExpression(b) => {
                self.visit_expression(&b.left);
                self.visit_expression(&b.right);
            }
            Expression::LogicalExpression(l) => {
                self.visit_expression(&l.left);
                self.visit_expression(&l.right);
            }
            Expression::ConditionalExpression(c) => {
                self.visit_expression(&c.test);
                self.visit_expression(&c.consequent);
                self.visit_expression(&c.alternate);
            }
            Expression::AssignmentExpression(a) => {
                self.visit_assignment_target(&a.left);
                self.visit_expression(&a.right);
            }
            Expression::UpdateExpression(u) => self.visit_simple_assignment_target(&u.argument),
            Expression::SequenceExpression(s) => {
                for e in &s.expressions {
                    self.visit_expression(e);
                }
            }
            Expression::UnaryExpression(u) => self.visit_expression(&u.argument),
            Expression::AwaitExpression(a) => self.visit_expression(&a.argument),
            Expression::YieldExpression(y) => {
                if let Some(arg) = &y.argument {
                    self.visit_expression(arg);
                }
            }
            Expression::ParenthesizedExpression(p) => self.visit_expression(&p.expression),
            Expression::ArrowFunctionExpression(f) => {
                self.visit_formal_params(&f.params);
                match &f.body {
                    ArrowFunctionBody::FunctionBody(body) => self.visit_function_body(body),
                    other => {
                        if let Some(expr) = other.as_expression() {
                            self.visit_expression(expr);
                        }
                    }
                }
            }
            Expression::FunctionExpression(f) => self.visit_function(f),
            Expression::ClassExpression(c) => self.visit_class(c),
            Expression::ChainExpression(c) => match &c.expression {
                oxc_ast::ast::ChainElement::CallExpression(call) => {
                    self.visit_expression(&call.callee);
                    for arg in &call.arguments {
                        if let Some(e) = arg.as_expression() {
                            self.visit_expression(e);
                        } else if let oxc_ast::ast::Argument::SpreadElement(s) = arg {
                            self.visit_expression(&s.argument);
                        }
                    }
                }
                oxc_ast::ast::ChainElement::ComputedMemberExpression(m) => {
                    self.visit_expression(&m.object);
                    self.visit_expression(&m.expression);
                }
                oxc_ast::ast::ChainElement::StaticMemberExpression(m) => self.visit_expression(&m.object),
                oxc_ast::ast::ChainElement::PrivateFieldExpression(m) => self.visit_expression(&m.object),
                oxc_ast::ast::ChainElement::TSNonNullExpression(n) => self.visit_expression(&n.expression),
            },
            Expression::TSAsExpression(e) => self.visit_expression(&e.expression),
            Expression::TSSatisfiesExpression(e) => self.visit_expression(&e.expression),
            Expression::TSTypeAssertion(e) => self.visit_expression(&e.expression),
            Expression::TSNonNullExpression(e) => self.visit_expression(&e.expression),
            Expression::TSInstantiationExpression(e) => self.visit_expression(&e.expression),
            _ => {}
        }
    }
}

fn is_technical_jsx_attr(name: &str) -> bool {
    matches!(
        name,
        "href"
            | "src"
            | "action"
            | "id"
            | "name"
            | "className"
            | "class"
            | "key"
            | "rel"
            | "target"
            | "type"
            | "role"
            | "htmlFor"
            | "for"
            | "method"
            | "lang"
            | "file"
            | "output"
            | "example"
            | "playExample"
            | "defaultTab"
            | "aria-controls"
            | "aria-labelledby"
            | "aria-describedby"
    ) || name.starts_with("data-")
}

fn is_url_or_path(text: &str) -> bool {
    let trimmed = text.trim();
    trimmed.starts_with("http://")
        || trimmed.starts_with("https://")
        || trimmed.starts_with("mailto:")
        || trimmed.starts_with("ftp://")
        || trimmed.starts_with('/')
        || trimmed.starts_with("./")
        || trimmed.starts_with("../")
}

fn has_clean_boundaries(slice: &str, start: usize, end: usize) -> bool {
    if let Some(prev) = slice[..start].chars().next_back()
        && (prev.is_alphanumeric() || matches!(prev, '_' | '-' | '/' | '.' | '@' | '$'))
    {
        return false;
    }
    let after = &slice[end..];
    if let Some(next) = after.chars().next() {
        if next.is_alphanumeric() || matches!(next, '_' | '-' | '/') {
            return false;
        }
        // Skip domain/member access like `Wordpress.org` or `Wordpress.com`,
        // while still catching sentence-ending punctuation like `Built on Wordpress.`
        if next == '.'
            && after[next.len_utf8()..]
                .chars()
                .next()
                .is_some_and(|c| c.is_ascii_alphanumeric())
        {
            return false;
        }
    }
    true
}

fn line_col_utf16(src: &str, offset: usize) -> (usize, usize) {
    let before = &src[..offset.min(src.len())];
    let line = before.bytes().filter(|b| *b == b'\n').count() + 1;
    let line_start = before.rfind('\n').map_or(0, |at| at + 1);
    let col = src[line_start..offset].encode_utf16().count() + 1;
    (line, col)
}

/// Applies auto-fixes for `warnings` in place on disk. Returns `(fixes_applied, files_modified)`.
pub fn apply_fixes(warnings: &[Warning]) -> std::io::Result<(usize, usize)> {
    let mut by_file: BTreeMap<&Path, Vec<&Warning>> = BTreeMap::new();
    for w in warnings {
        by_file.entry(w.path.as_path()).or_default().push(w);
    }
    let mut total_fixes = 0;
    let mut files_modified = 0;
    for (path, mut list) in by_file {
        let mut source = std::fs::read_to_string(path)?;
        list.sort_by_key(|a| std::cmp::Reverse(a.start));
        let mut last_start = usize::MAX;
        let mut file_fixes = 0;
        for w in list {
            if w.end > source.len() || w.start > w.end || w.end > last_start {
                continue;
            }
            if source.get(w.start..w.end) != Some(w.found.as_str()) {
                continue;
            }
            source.replace_range(w.start..w.end, w.replacement);
            last_start = w.start;
            file_fixes += 1;
        }
        if file_fixes > 0 {
            std::fs::write(path, source)?;
            total_fixes += file_fixes;
            files_modified += 1;
        }
    }
    Ok((total_fixes, files_modified))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn lint_tsx(src: &str) -> Vec<Warning> {
        let mut out = Vec::new();
        check_source(Path::new("/app/sp/app/page.tsx"), "sp/app/page.tsx", src, &mut out);
        out
    }

    #[test]
    fn flags_misspelled_wordpress_and_spacepress_in_strings_jsx_and_templates() {
        let src = r#"
import { x } from "./Wordpress";
export default function Page() {
  const a = "Built on Wordpress.";
  const b = `Powered by Spacepress and Wordpress's engine`;
  return (
    <main className="Wordpress-shell" href="https://Wordpress.org/about">
      <h1>Welcome to Wordpress</h1>
      <p title="Try Spacepress today">Visit Wordpress.org or /Wordpress/docs</p>
    </main>
  );
}
"#;
        let warnings = lint_tsx(src);
        let found: Vec<(&str, &str)> = warnings.iter().map(|w| (w.found.as_str(), w.replacement)).collect();
        assert_eq!(
            found,
            vec![
                ("Wordpress", "WordPress"),
                ("Spacepress", "SpacePress"),
                ("Wordpress", "WordPress"),
                ("Wordpress", "WordPress"),
                ("Spacepress", "SpacePress"),
            ],
            "unexpected warnings: {warnings:#?}"
        );
        for w in &warnings {
            assert_eq!(w.rule, CAPITAL_P_DANGIT);
            assert_eq!(&src[w.start..w.end], w.found);
        }
    }

    #[test]
    fn ignores_urls_imports_property_keys_and_lowercase_slugs() {
        let src = r#"
import { defineConfig } from "spacepress";
export * from "./Wordpress";
const cfg = {
  Wordpress: "https://Wordpress.org",
  slug: "wordpress",
  other: "spacepress",
  pkg: "my-Wordpress-plugin",
  ok: "WordPress and SpacePress",
};
export default defineConfig({ name: "demo" });
"#;
        let warnings = lint_tsx(src);
        assert!(warnings.is_empty(), "expected no warnings, got: {warnings:#?}");
    }

    #[test]
    fn ignores_quoted_method_names_but_checks_computed_keys_and_method_bodies() {
        let warnings = lint_tsx(r#"const obj = { "Wordpress"() { return "Spacepress"; }, ["Wordpress"]() {} };"#);
        assert_eq!(
            warnings.iter().map(|w| w.found.as_str()).collect::<Vec<_>>(),
            ["Spacepress", "Wordpress"]
        );
    }

    #[test]
    fn auto_fix_rewrites_files_in_place() {
        let dir = tempfile::tempdir().unwrap();
        let file = dir.path().join("page.tsx");
        let original = "export const title = \"Hello Wordpress and Spacepress!\";\nexport default function P() { return <p>Built for Wordpress.</p>; }\n";
        std::fs::write(&file, original).unwrap();
        let mut warnings = Vec::new();
        check_source(&file, "page.tsx", original, &mut warnings);
        assert_eq!(warnings.len(), 3);
        let (fixes, files) = apply_fixes(&warnings).unwrap();
        assert_eq!((fixes, files), (3, 1));
        let updated = std::fs::read_to_string(&file).unwrap();
        assert_eq!(
            updated,
            "export const title = \"Hello WordPress and SpacePress!\";\nexport default function P() { return <p>Built for WordPress.</p>; }\n"
        );
        let mut after = Vec::new();
        check_source(&file, "page.tsx", &updated, &mut after);
        assert!(after.is_empty());
    }

    #[test]
    fn walks_assignment_target_lhs_expressions_and_defaults() {
        let src = r#"
let msg = "";
let x = "";
const obj: Record<string, any> = {};
function label(s: string) { return s; }
({ msg = "Built on Wordpress" } = obj);
[x = "Spacepress"] = [];
obj[label("Wordpress")] = 1;
for ([x = "Spacepress"] of [[]]) {}
for (obj[label("Wordpress")] of [1]) {}
obj[label("Spacepress")]++;
try {} catch ({ message = "Built on Wordpress" }: any) {}
namespace Demo { export const note = "Spacepress"; }
"#;
        let warnings = lint_tsx(src);
        let found: Vec<(&str, &str)> = warnings.iter().map(|w| (w.found.as_str(), w.replacement)).collect();
        assert_eq!(
            found,
            vec![
                ("Wordpress", "WordPress"),
                ("Spacepress", "SpacePress"),
                ("Wordpress", "WordPress"),
                ("Spacepress", "SpacePress"),
                ("Wordpress", "WordPress"),
                ("Spacepress", "SpacePress"),
                ("Wordpress", "WordPress"),
                ("Spacepress", "SpacePress"),
            ],
            "unexpected warnings: {warnings:#?}"
        );
    }
}
