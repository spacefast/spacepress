//! Calls of JavaScript's built-in methods that SpacePress doesn't have. PHP throws at such a call, so the
//! build says so first: it refuses one in a `"use javascript"` file and warns about the rest.
use super::*;
use crate::ir::{ClassFieldKey, StmtChild};

impl Compiler<'_, '_> {
    /// The installed package whose code is compiling.
    fn package(&self) -> Option<String> {
        let program = self.ev_program();
        let path = &program.modules[self.fx.as_ref().expect("fn").module].path;
        if !crate::loader::installed_source(&program.root, path) {
            return None;
        }
        let parts: Vec<_> = path.iter().map(|part| part.to_string_lossy()).collect();
        let at = parts.iter().rposition(|part| part == "node_modules")? + 1;
        let scoped = parts.get(at)?.starts_with('@');
        Some(parts[at..parts.len().min(at + 1 + usize::from(scoped))].join("/"))
    }

    fn warn_package(&mut self, package: String, called: &str, span: Span) {
        if self.warned_packages.insert(package.clone()) {
            let text = format!(
                "the package `{package}` calls {called}, which SpacePress doesn't have. A page that gets there answers 500"
            );
            self.warnings.push((span, text));
        }
    }

    /// Whether package code calls `surface.name`, which SpacePress doesn't have. A package can hold code the
    /// app never reaches, so the call stays and is only warned about.
    pub(super) fn missing_in_package(&mut self, surface: &str, name: &str, span: Span) -> bool {
        if matches!(surface, "global" | "constructor")
            || crate::builtins::contract(surface, name).is_none_or(|c| c.runtime.is_some())
        {
            return false;
        }
        let Some(package) = self.package() else { return false };
        self.warn_package(package, &format!("`{surface}.{name}`"), span);
        true
    }

    /// `Reflect.construct(...)` and the like, on a global itself.
    pub(super) fn missing_static_call(&mut self, owner: &str, name: &str, span: Span) -> Result<()> {
        if !self.in_javascript() || !crate::builtins::missing_static(owner, name) {
            return Ok(());
        }
        let called = format!("`{owner}.{name}`");
        if let Some(package) = self.package() {
            self.warn_package(package, &called, span);
            return Ok(());
        }
        self.missing_call(&called, None, span)
    }

    /// `receiver.name(...)` where the build doesn't know what the receiver is.
    pub(super) fn missing_method_call(&mut self, name: &str, span: Span, optional: bool) -> Result<()> {
        if !self.in_javascript() {
            return Ok(());
        }
        let Some(surface) = crate::builtins::missing_method(name) else {
            return Ok(());
        };
        let own = self.names_its_own(name);
        let called = format!("`{surface}.{name}`");
        if let Some(package) = self.package() {
            // A package with a method of that name most likely calls its own.
            if !own {
                self.warn_package(package, &called, span);
            }
            return Ok(());
        }
        if own || optional {
            self.warn(
                span,
                format!(
                    "`{name}()` works here only on an object of your own. JavaScript's {called} isn't supported, and calling it throws when the page runs"
                ),
            );
            return Ok(());
        }
        self.missing_call(&called, crate::builtins::instead(surface, name), span)
    }

    fn missing_call(&mut self, called: &str, instead: Option<&str>, span: Span) -> Result<()> {
        let program = self.ev_program();
        let message = format!("{called} isn't supported, so this call would throw when the page runs");
        if program.modules[self.fx.as_ref().expect("fn").module].use_javascript {
            return err_help(span, message, instead.unwrap_or("write it with supported methods"));
        }
        self.warn(span, message);
        Ok(())
    }

    fn warn(&mut self, span: Span, text: String) {
        let warning = (span, text);
        if !self.warnings.contains(&warning) {
            self.warnings.push(warning);
        }
    }

    /// Whether any code of the program could give an object a function called `name`.
    fn names_its_own(&mut self, name: &str) -> bool {
        if self.own_names.is_none() {
            let mut names = HashSet::new();
            for module in &self.ev_program().modules {
                statements(&module.body, &mut names);
            }
            self.own_names = Some(names);
        }
        self.own_names.as_ref().expect("made above").contains(name)
    }
}

/// The property names some code writes: keys, class members, assigned properties, and any text, which
/// can become a key.
fn statements(body: &[Stmt], names: &mut HashSet<String>) {
    for stmt in body {
        match stmt {
            Stmt::Func(func) => function(func, names),
            // `import * as text from "./text"` and its exports: `text.bold()`.
            Stmt::Exported(inner) => match &**inner {
                Stmt::Func(func) => names.extend(func.name.clone()),
                Stmt::Decl { pat, .. } => {
                    let mut bound = Vec::new();
                    pat.bindings(&mut bound);
                    names.extend(bound.into_iter().map(|(name, _)| name.to_string()));
                }
                _ => {}
            },
            Stmt::ExportNames { names: exported, .. } => names.extend(exported.iter().map(|(_, name)| name.clone())),
            _ => {}
        }
        for child in stmt.children() {
            match child {
                StmtChild::Expr(e) => expression(e, names),
                StmtChild::Body(body) => statements(body, names),
            }
        }
    }
}

fn function(func: &Func, names: &mut HashSet<String>) {
    for param in &func.params {
        let mut defaults: Vec<&Expr> = param.default.iter().collect();
        param.pat.defaults(&mut defaults);
        defaults.into_iter().for_each(|e| expression(e, names));
    }
    match &func.body {
        FnBody::Expr(e) => expression(e, names),
        FnBody::Block(body) => statements(body, names),
    }
}

fn assigned(target: &Expr, names: &mut HashSet<String>) {
    if let ExprKind::Member { prop, .. } = &target.kind {
        names.insert(prop.clone());
    }
}

fn expression(e: &Expr, names: &mut HashSet<String>) {
    match &e.kind {
        ExprKind::Str(text) => {
            names.insert(text.clone());
        }
        ExprKind::Object(props) => {
            for prop in props {
                if let Prop::KV(PropKey::Static(key), _) = prop {
                    names.insert(key.clone());
                }
            }
        }
        ExprKind::Assign { target, .. } => assigned(target, names),
        ExprKind::AssignPattern(pattern, _) => pattern.targets().into_iter().for_each(|t| assigned(t, names)),
        ExprKind::Func(func) => function(func, names),
        ExprKind::Class(class) => {
            for field in &class.fields {
                match &field.key {
                    ClassFieldKey::Named(name) => {
                        names.insert(name.clone());
                    }
                    ClassFieldKey::Symbol(key) => expression(key, names),
                }
                field.init.iter().for_each(|e| expression(e, names));
            }
            for (name, _, func) in &class.methods {
                names.insert(name.clone());
                function(func, names);
            }
            for accessor in &class.accessors {
                names.insert(accessor.name.clone());
                function(&accessor.func, names);
            }
            for method in &class.symbol_methods {
                expression(&method.key, names);
                function(&method.func, names);
            }
            class.constructor.iter().for_each(|func| function(func, names));
        }
        _ => {}
    }
    e.children().into_iter().for_each(|child| expression(child, names));
}
