//! Calls of JavaScript's built-in methods that SpacePress doesn't have. PHP throws at such a call, so the
//! build says so first. In a `"use javascript"` file it refuses one that surely runs, on a value that is surely
//! JavaScript's own. A check may stand before any other, or the value be an object of the app's, so it warns there.
use super::*;
use crate::ir::{ClassFieldKey, JsxKind, StmtChild};
use crate::value::Scope;

/// Whether JavaScript's values of the type `surface` have a method `name` that SpacePress doesn't.
fn lacks(surface: &str, name: &str) -> bool {
    !matches!(surface, "global" | "constructor")
        && crate::builtins::contract(surface, name).is_some_and(|c| c.runtime.is_none())
}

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
        if !lacks(surface, name) {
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

    /// `"text".bold()`: a method of a value whose type the build knows, in the app's own code. True when
    /// SpacePress lacks it and the call stays.
    pub(super) fn missing_known_call(&mut self, surface: &str, name: &str, span: Span) -> Result<bool> {
        if !lacks(surface, name) {
            return Ok(false);
        }
        self.missing_call(
            &format!("`{surface}.{name}`"),
            crate::builtins::instead(surface, name),
            span,
        )?;
        Ok(true)
    }

    /// `receiver.name(...)` where the build doesn't know what the receiver is.
    pub(super) fn missing_method_call(&mut self, name: &str, span: Span) {
        if !self.in_javascript() {
            return;
        }
        let Some(surface) = crate::builtins::missing_method(name) else {
            return;
        };
        let called = format!("`{surface}.{name}`");
        if let Some(package) = self.package() {
            // A package with a method of that name most likely calls its own.
            if !self.names_its_own(name) {
                self.warn_package(package, &called, span);
            }
            return;
        }
        self.warn(
            span,
            format!(
                "`{name}()` works here only on an object of your own. JavaScript's {called} isn't supported, and calling it throws when the page runs"
            ),
        );
    }

    fn missing_call(&mut self, called: &str, instead: Option<&str>, span: Span) -> Result<()> {
        let program = self.ev_program();
        if program.modules[self.fx.as_ref().expect("fn").module].use_javascript && self.sure_calls.contains(&span) {
            let message = format!("{called} isn't supported, so this call would throw when the page runs");
            return err_help(span, message, instead.unwrap_or("write it with supported methods"));
        }
        self.warn(
            span,
            format!("{called} isn't supported, so this call throws when the page runs it"),
        );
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

/// The calls that run whenever one of these functions does. What stands behind a condition, in a loop or a
/// `try`, or after a call that may not come back, is left out.
pub(super) fn sure_calls(roots: &[Root]) -> HashSet<Span> {
    let mut sure = Sure::default();
    for root in roots {
        sure.function(&root.closure, true);
    }
    sure.calls
}

#[derive(Default)]
struct Sure {
    calls: HashSet<Span>,
    inside: Vec<*const Func>,
}

/// What a function's names stand for.
struct Names<'a> {
    env: &'a Scope,
    own: HashSet<String>,
}

impl Sure {
    fn function(&mut self, closure: &crate::value::Closure, root: bool) {
        let func = &closure.func;
        let here = std::rc::Rc::as_ptr(func);
        // An async function's error is its promise's, which the caller may catch.
        if self.inside.contains(&here) || func.is_generator || (func.is_async && !root) {
            return;
        }
        let mut own = Vec::new();
        for param in &func.params {
            let mut defaults: Vec<&Expr> = param.default.iter().collect();
            param.pat.defaults(&mut defaults);
            if !defaults.is_empty() {
                return;
            }
            param.pat.bindings(&mut own);
        }
        let mut names = Names {
            env: &closure.env,
            own: own.into_iter().map(|(name, _)| name.to_string()).collect(),
        };
        if let FnBody::Block(body) = &func.body {
            locals(body, &mut names.own);
        }
        self.inside.push(here);
        match &func.body {
            FnBody::Expr(e) => self.expression(e, &names),
            FnBody::Block(body) => self.statements(body, &names),
        };
        self.inside.pop();
    }

    /// Whether what follows still surely runs, here and below.
    fn statements(&mut self, body: &[Stmt], names: &Names) -> bool {
        body.iter().all(|stmt| match stmt {
            Stmt::Expr(e) => self.expression(e, names),
            Stmt::Decl { pat, init, .. } => {
                init.as_ref().is_none_or(|e| self.expression(e, names)) && matches!(pat, Pat::Id(..))
            }
            Stmt::Return(Some(e), _) | Stmt::Throw(e) | Stmt::If(e, ..) | Stmt::Switch { disc: e, .. } => {
                self.expression(e, names);
                false
            }
            Stmt::Block(body) => self.statements(body, names),
            Stmt::Func(_) | Stmt::TypeAlias { .. } => true,
            _ => false,
        })
    }

    /// Reading a property can throw too, but then the page fails there.
    fn expression(&mut self, e: &Expr, names: &Names) -> bool {
        match &e.kind {
            ExprKind::Call {
                callee, args, optional, ..
            } => {
                let reached = !matches!(callee.kind, ExprKind::Func(_))
                    && self.expression(callee, names)
                    && !optional
                    && args
                        .iter()
                        .all(|arg| self.expression(arg.expr(), names) && matches!(arg, ArrEl::Item(_)));
                if reached {
                    self.calls.insert(e.span);
                    if let ExprKind::Ident(name) = &callee.kind
                        && !names.own.contains(name)
                        && let Some(binding) = names.env.lookup(name)
                        && binding.initialized
                        && !binding.mutable
                        && let Value::Closure(called) = &binding.value
                    {
                        self.function(called, false);
                    }
                }
                false
            }
            ExprKind::Member {
                obj, optional: true, ..
            }
            | ExprKind::Index {
                obj, optional: true, ..
            }
            | ExprKind::Logical(_, obj, _)
            | ExprKind::Cond(obj, ..)
            | ExprKind::Await(obj) => {
                self.expression(obj, names);
                false
            }
            ExprKind::New { args, .. } => {
                for arg in args {
                    if !self.expression(arg.expr(), names) {
                        break;
                    }
                }
                false
            }
            ExprKind::Assign {
                op: Some(AssignOp::Log(_)),
                ..
            }
            | ExprKind::AssignPattern(..)
            | ExprKind::Class(_)
            | ExprKind::Yield { .. } => false,
            ExprKind::Array(items) => items
                .iter()
                .all(|item| self.expression(item.expr(), names) && matches!(item, ArrEl::Item(_))),
            ExprKind::Jsx(jsx) if matches!(jsx.kind, JsxKind::Component(_)) => false,
            _ => e.children().into_iter().all(|child| self.expression(child, names)),
        }
    }
}

/// Every name a function's own statements bind, wherever they do.
fn locals(body: &[Stmt], names: &mut HashSet<String>) {
    for stmt in body {
        match stmt {
            Stmt::Decl { pat, .. } | Stmt::ForOf { pat, .. } => {
                let mut bound = Vec::new();
                pat.bindings(&mut bound);
                names.extend(bound.into_iter().map(|(name, _)| name.to_string()));
            }
            Stmt::Func(func) => names.extend(func.name.clone()),
            _ => {}
        }
        stmt.bodies().for_each(|body| locals(body, names));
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
