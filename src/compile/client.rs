//! Generator B's server half (docs/decisions/2026-11-08-tsx-to-php.md): the first render of a
//! `"use client"` component is ordinary server HTML from generator A, with the Interactivity
//! directives added.
//!
//! The component's body is rewritten before it compiles: each `useState(x)` becomes `const v = x`,
//! setters, handlers, refs and effects are dropped (they run only in the browser), and derived
//! values stay as they are. The returned element then gets `data-wp-interactive`,
//! `data-wp-context` (state and props as JSON) and, wherever markup reads something the browser
//! can recompute, `data-wp-text` / `data-wp-bind--*` / `data-wp-class--*` / `data-wp-style--*`;
//! event attributes become `data-wp-on--*`. Generator A still prints every value, so the first
//! render matches React byte for byte once the `data-wp-*` attributes are set aside.
use super::*;
use crate::client_component::{Analysis, Binding, Derived, refuse};

/// The name a `useLive` field's server answer is read through: `<prefix><field>` resolves to the
/// seeded `{ data, error, loading }` ([`Compiler::client_live_seed`]).
pub(super) const LIVE_SEED: &str = "__sp_live_";

/// The name a `useMutation` field's initial server state is read through: `{ pending: false, error: undefined }`.
pub(super) const MUTATION_SEED: &str = "__sp_mutation_";

/// A `useUpload` field's initial server state: no uploads yet.
pub(super) const UPLOAD_SEED: &str = "__sp_uploads";

/// The client component being compiled: its analysis, and whether the root element is still to come.
pub(super) struct ClientCtx {
    pub analysis: Analysis,
    pub root_pending: bool,
    /// Inside a `<template>` a reactive list or conditional renders from: values the browser
    /// computes are left out (their directives fill them), and nothing reads a list item in PHP.
    pub template: bool,
    /// Active reactive list item names (`items.map((item) => ...)`), innermost last.
    pub items: Vec<String>,
    /// PHP variable names of enclosing `<template>` list items bound to `null` at render time.
    pub template_nulls: Vec<String>,
    /// PHP variable names of component-level mutable/derived locals (`useState`, `useLive`,
    /// `useMutation`, derived `const`) that cannot be evaluated on the server inside a `<template>`.
    pub template_reactive: Vec<String>,
    /// First read of a `template_nulls` (`is_item = true`) or `template_reactive` (`is_item = false`)
    /// variable in PHP that will actually execute inside `<template>`.
    pub template_read: Option<TemplateRead>,
}

/// A PHP read inside a `<template>`: the source name, where, and whether it is a list item.
pub(super) type TemplateRead = (String, Span, bool);

impl ClientCtx {
    /// Inside a `<template>`, remember the first PHP read of a list item or reactive local.
    pub(super) fn note_template_read(&mut self, name: &str, span: Span, php: &str) {
        if !self.template || self.template_read.is_some() {
            return;
        }
        let is_item = self.template_nulls.iter().any(|p| p == php);
        if is_item || self.template_reactive.iter().any(|p| p == php) {
            self.template_read = Some((name.to_string(), span, is_item));
        }
    }

    pub(super) fn reactive(&self, e: &Expr) -> bool {
        self.analysis.reactive(e, &self.items)
    }

    /// Immutable props can be rendered once. A binding also has to be computable in the browser.
    pub(super) fn needs_binding(&self, e: &Expr) -> bool {
        self.reactive(e) && self.is_dynamic(e)
    }

    pub(super) fn is_dynamic(&self, e: &Expr) -> bool {
        self.analysis.is_dynamic(e, &self.items)
    }
}

/// `fontSize` → `font-size`, `WebkitTransition` → `-webkit-transition`: a directive suffix.
fn dashed(name: &str) -> String {
    let mut out = String::with_capacity(name.len());
    for c in name.chars() {
        if c.is_ascii_uppercase() {
            out.push('-');
            out.push(c.to_ascii_lowercase());
        } else {
            out.push(c);
        }
    }
    out
}

impl Compiler<'_, '_> {
    pub(super) fn client(&self) -> &ClientCtx {
        self.client.as_ref().expect("client component")
    }

    pub(super) fn client_mut(&mut self) -> &mut ClientCtx {
        self.client.as_mut().expect("client component")
    }

    /// Runs `f` with its own [`ClientCtx::template_read`]: returns `f`'s result and the first read
    /// it noted, leaving the enclosing read as it was.
    pub(super) fn own_template_read<T>(&mut self, f: impl FnOnce(&mut Self) -> T) -> (T, Option<TemplateRead>) {
        let outer = self.client.as_mut().and_then(|c| c.template_read.take());
        let out = f(self);
        let read = self
            .client
            .as_mut()
            .and_then(|c| std::mem::replace(&mut c.template_read, outer));
        (out, read)
    }

    /// The server body of a client component: `useState` initial values as consts; everything
    /// that only runs in the browser left out.
    pub(super) fn client_server_body(stmts: &[Stmt], analysis: &Analysis) -> Vec<Stmt> {
        let mut out = Vec::new();
        for s in stmts {
            match s {
                Stmt::Decl {
                    pat: Pat::Arr { elems, .. },
                    init: Some(init),
                    span,
                    ..
                } if matches!(&init.kind, ExprKind::Call { .. })
                    && matches!(elems.first(), Some(Some(Pat::Id(..)))) =>
                {
                    let Some(Some(Pat::Id(name, nspan))) = elems.first() else {
                        unreachable!()
                    };
                    if let Some((_, initial)) = analysis.state.iter().find(|(n, _)| n == name) {
                        out.push(Stmt::Decl {
                            kind: DeclKind::Const,
                            pat: Pat::Id(name.clone(), *nspan),
                            ann: None,
                            init: Some(initial.clone()),
                            span: *span,
                        });
                    }
                }
                // `useQuery` / `useLive`: the server answers the initial read synchronously as the
                // visitor, and the browser hydrates from that answer without flash. `useMutation`:
                // initial reactive `{ pending: false, error: undefined }` state on the server.
                Stmt::Decl {
                    pat: Pat::Id(name, nspan),
                    span,
                    ..
                } if let Some(seed) = if analysis.live.iter().any(|q| q.field == *name) {
                    Some(format!("{LIVE_SEED}{name}"))
                } else if analysis.mutations.iter().any(|m| m.field == *name) {
                    Some(format!("{MUTATION_SEED}{name}"))
                } else if analysis.uploads.iter().any(|u| u.field == *name) {
                    Some(UPLOAD_SEED.to_string())
                } else {
                    None
                } =>
                {
                    out.push(Stmt::Decl {
                        kind: DeclKind::Const,
                        pat: Pat::Id(name.clone(), *nspan),
                        ann: None,
                        init: Some(Expr {
                            kind: ExprKind::Ident(seed),
                            span: *span,
                        }),
                        span: *span,
                    });
                }
                Stmt::Decl {
                    pat: Pat::Id(name, _), ..
                } if matches!(analysis.bindings.get(name), Some(Binding::Action | Binding::Ref)) => {}
                Stmt::Func(_) | Stmt::Expr(_) => {}
                other => out.push(clone_stmt(other)),
            }
        }
        out
    }

    /// Directive attributes for one intrinsic element of a client component: `entries` already
    /// holds the element's PHP attributes; `jsx` is its source. Returns `(is_root, extra)` — when
    /// `is_root` is true, the caller emits `data-wp-context` via [`Compiler::client_root_context`]
    /// after compiling the root element's children so unused props and derived getters are pruned.
    pub(super) fn client_directives(&mut self, jsx: &Jsx) -> Result<(bool, Vec<String>)> {
        let Some(ctx) = self.client.as_mut() else {
            return Ok((false, Vec::new()));
        };
        let mut extra = Vec::new();
        let is_root = std::mem::take(&mut ctx.root_pending);
        if is_root {
            extra.push(format!("'data-wp-interactive' => {}", php_str(&ctx.analysis.namespace)));
            let reactive_names: Vec<String> = (ctx.analysis.reactive_fields().chain(&ctx.analysis.dynamic))
                .cloned()
                .collect();
            let mut template_reactive = Vec::new();
            for name in reactive_names {
                if let Resolved::Local(l) = self.resolve(&name, Span::NONE)? {
                    template_reactive.push(l.php);
                }
            }
            self.client_mut().template_reactive = template_reactive;
            let ctx = self.client();
            if ctx.analysis.deferred() {
                extra.push("'data-wp-init---sp-defer' => 'deferred.schedule'".into());
                if !ctx.analysis.watch.is_empty() || ctx.analysis.live.iter().any(|q| q.reactive) {
                    extra.push("'data-wp-context---sp-defer' => 'spacepress/defer::{\"ready\":false}'".into());
                }
            }
            for (target, event, action) in &ctx.analysis.events {
                extra.push(format!(
                    "{} => {}",
                    php_str(&format!("data-wp-on-{target}--{event}")),
                    php_str(&format!("actions.{action}"))
                ));
            }
            let watch = if ctx.analysis.deferred() {
                "deferred.watch"
            } else {
                "callbacks"
            };
            for effect in &ctx.analysis.watch {
                extra.push(format!(
                    "{} => {}",
                    php_str(&format!("data-wp-watch---{}", effect.name)),
                    php_str(&format!("{watch}.{}", effect.name))
                ));
            }
            for q in &ctx.analysis.live {
                if q.reactive {
                    let field = &q.field;
                    extra.push(format!(
                        "{} => {}",
                        php_str(&format!("data-wp-watch---live-{field}")),
                        php_str(&format!("{watch}.live_{field}"))
                    ));
                }
            }
            if !ctx.analysis.deferred() {
                for (name, _) in &ctx.analysis.init {
                    extra.push(format!(
                        "{} => {}",
                        php_str(&format!("data-wp-init---{name}")),
                        php_str(&format!("callbacks.{name}"))
                    ));
                }
                if ctx.analysis.has_dep_effects() {
                    extra.push("'data-wp-init---sp-cleanup' => 'callbacks.__spCleanup'".into());
                }
                for q in &ctx.analysis.live {
                    if !q.reactive {
                        let field = &q.field;
                        extra.push(format!(
                            "{} => {}",
                            php_str(&format!("data-wp-init---live-{field}")),
                            php_str(&format!("callbacks.live_{field}"))
                        ));
                    }
                }
            }
        }
        for attr in &jsx.attrs {
            let JsxAttr::Named { name, value, span } = attr else {
                if let JsxAttr::Spread(value) = attr
                    && self.client().is_dynamic(value)
                {
                    return Err(refuse(
                        value.span,
                        "spreading reactive attributes isn't supported in client components",
                        "write each reactive attribute out so the browser can update it",
                    ));
                }
                continue;
            };
            let folded = name.to_ascii_lowercase();
            let ctx = self.client_mut();
            if folded.starts_with("on") && folded.len() > 2 {
                let event = folded[2..].to_string();
                let action = ctx.analysis.handler(value, &event, &ctx.items)?;
                let group = if ctx.analysis.deferred() {
                    "deferred.actions"
                } else {
                    "actions"
                };
                extra.push(format!(
                    "{} => {}",
                    php_str(&format!("data-wp-on--{event}")),
                    php_str(&format!("{group}.{action}"))
                ));
                continue;
            }
            // `ref={box}` names the element to its `useRef()`: the store finds it by this
            // attribute, inside the component's own root.
            if name == "ref" {
                let attached = match &value.kind {
                    ExprKind::Ident(n) if ctx.analysis.bindings.get(n) == Some(&Binding::Ref) => n.clone(),
                    _ => {
                        return Err(refuse(
                            *span,
                            "`ref` takes a `useRef()` of this component",
                            "write `const box = useRef()` and `<div ref={box}>`",
                        ));
                    }
                };
                let place = (span.start, span.end);
                if *ctx.analysis.refs.entry(attached.clone()).or_insert(place) != place {
                    return Err(refuse(
                        *span,
                        format!("`{attached}` is already attached to an element"),
                        "give each element its own `useRef()`",
                    ));
                }
                extra.push(format!("'data-sp-ref' => {}", php_str(&attached)));
                continue;
            }
            // `key` keys React's reconciliation and never reaches the HTML; a list's key goes to
            // its template's `data-wp-each-key`.
            if name == "key" {
                continue;
            }
            if !ctx.reactive(value)
                || (!ctx.is_dynamic(value) && !(name == "className" && matches!(value.kind, ExprKind::Object(_))))
            {
                continue;
            }
            match name.as_str() {
                "className" if matches!(value.kind, ExprKind::Object(_)) => {
                    let ExprKind::Object(props) = &value.kind else {
                        unreachable!()
                    };
                    for p in props {
                        match p {
                            Prop::KV(PropKey::Static(class), v) => {
                                let r = self.client_reference(v)?;
                                extra.push(format!(
                                    "{} => {}",
                                    php_str(&format!("data-wp-class--{class}")),
                                    php_str(&r)
                                ));
                            }
                            Prop::Spread(v) => {
                                return Err(refuse(
                                    v.span,
                                    "spreading into an object `className` isn't supported in client components",
                                    "write each class condition out or build a `className` string",
                                ));
                            }
                            Prop::KV(PropKey::Computed(k), _) => {
                                return Err(refuse(
                                    k.span,
                                    "computed keys in an object `className` aren't supported in client components",
                                    "write each class name literally or build a `className` string",
                                ));
                            }
                            Prop::NullPrototype => {}
                        }
                    }
                }
                "style" => {
                    let ExprKind::Object(props) = &value.kind else {
                        if self.client().is_dynamic(value) {
                            return Err(refuse(
                                value.span,
                                "reactive `style` must be an object literal",
                                "write `style={{ color: ... }}` so the browser can bind each CSS property",
                            ));
                        }
                        continue;
                    };
                    for p in props {
                        match p {
                            Prop::KV(PropKey::Static(property), v) if self.client().needs_binding(v) => {
                                let r = self.client_reference(v)?;
                                extra.push(format!(
                                    "{} => {}",
                                    php_str(&format!("data-wp-style--{}", dashed(property))),
                                    php_str(&r)
                                ));
                            }
                            Prop::Spread(v) if self.client().is_dynamic(v) => {
                                return Err(refuse(
                                    v.span,
                                    "spreading reactive styles isn't supported in client components",
                                    "write each reactive style property out, e.g. `style={{ color: ... }}`",
                                ));
                            }
                            Prop::KV(PropKey::Computed(k), v)
                                if self.client().is_dynamic(k) || self.client().is_dynamic(v) =>
                            {
                                return Err(refuse(
                                    k.span,
                                    "computed reactive style keys aren't supported in client components",
                                    "write each reactive style property with a fixed name, e.g. `style={{ color: ... }}`",
                                ));
                            }
                            _ => {}
                        }
                    }
                }
                _ => {
                    let reference = self.client_reference(value)?;
                    let attribute = match name.as_str() {
                        "className" => "class".to_string(),
                        "htmlFor" => "for".to_string(),
                        other => other.to_string(),
                    };
                    extra.push(format!(
                        "{} => {}",
                        php_str(&format!("data-wp-bind--{attribute}")),
                        php_str(&reference)
                    ));
                }
            }
        }
        Ok((is_root, extra))
    }

    /// Prune unused derived getters and emit the root element's `data-wp-context` with only
    /// mutable state, live queries, mutations, and props actually read on the client.
    pub(super) fn client_root_context(&mut self) -> Result<String> {
        let used = self.client_mut().analysis.prune_unused_derived();
        let ctx = self.client();
        let mut fields: Vec<String> = ctx.analysis.reactive_fields().cloned().collect();
        let mut server_props = Vec::new();
        for name in &ctx.analysis.props {
            if fields.contains(name) {
                continue;
            }
            if used.contains(name) {
                fields.push(name.clone());
            } else {
                server_props.push(name.clone());
            }
        }
        let mut args = vec![php_str(&ctx.analysis.namespace)];
        for names in [fields, server_props] {
            if names.is_empty() && args.len() > 1 {
                continue;
            }
            let mut parts = Vec::new();
            for name in names {
                if let Resolved::Local(local) = self.resolve(&name, Span::NONE)? {
                    parts.push(format!("{} => {}", php_str(&name), local.php));
                }
            }
            args.push(format!("[{}]", parts.join(", ")));
        }
        Ok(format!(
            "'data-wp-context' => \\SpacePress\\Islands::context({})",
            args.join(", ")
        ))
    }

    /// A reactive markup expression as one directive reference: a bare state/prop/derived/item
    /// name reads directly; anything else becomes a generated derived getter.
    pub(super) fn client_reference(&mut self, value: &Expr) -> Result<String> {
        let ctx = self.client_mut();
        if let ExprKind::Ident(n) = &value.kind
            && let Some(r) = ctx.analysis.reference(n, &ctx.items)
        {
            if !ctx.items.iter().any(|i| i == n) {
                ctx.analysis.directive_refs.insert(n.clone());
            }
            return Ok(r);
        }
        let name = format!("value{}", ctx.analysis.derived.len() + 1);
        ctx.analysis.derived.push(Derived {
            name: name.clone(),
            expr: value.clone(),
            items: ctx.items.iter().cloned().collect(),
        });
        ctx.analysis.directive_refs.insert(name.clone());
        Ok(format!("state.{name}"))
    }

    /// A reactive child expression of a client element: its text gets `data-wp-text`. When it
    /// shares its parent with other children, it is wrapped in a `<span>` that carries only the
    /// directive (the record's rule), so the browser can replace exactly that text.
    pub(super) fn client_text(&mut self, child: &Expr, php: String, alone: bool) -> Result<(String, Option<String>)> {
        let php = if self.client().template { "''".to_string() } else { php };
        let r = self.client_reference(child)?;
        if alone {
            return Ok((php, Some(r)));
        }
        // `data-sp-text` marks the span as the compiler's, not the author's.
        Ok((
            format!(
                "\\SpacePress\\Html::element('span', ['data-wp-text' => {}, 'data-sp-text' => ''], {php})",
                php_str(&r)
            ),
            None,
        ))
    }
}

fn clone_stmt(s: &Stmt) -> Stmt {
    match s {
        Stmt::Decl {
            kind,
            pat,
            ann,
            init,
            span,
        } => Stmt::Decl {
            kind: *kind,
            pat: pat.clone(),
            ann: ann.clone(),
            init: init.clone(),
            span: *span,
        },
        Stmt::Return(e, span) => Stmt::Return(e.clone(), *span),
        Stmt::TypeAlias { name, params, ty } => Stmt::TypeAlias {
            name: name.clone(),
            params: params.clone(),
            ty: ty.clone(),
        },
        _ => unreachable!("analysis admits only declarations, hooks and the return"),
    }
}

/// A list or conditional child of a client element that the browser re-renders when the state it
/// reads changes (rendering.md §4.1): `items.map((item) => <li>…</li>)`, `cond && <el/>`,
/// `cond ? <a/> : <b/>`.
pub(super) enum Reactive<'e> {
    /// `list.map((name) => <el/>)` or `list?.map((name) => <el/>)`: one `<el>` per item, keyed by
    /// its `key` attribute.
    List {
        list: Expr,
        optional: bool,
        item: &'e str,
        item_span: Span,
        body: &'e Expr,
    },
    /// `cond && <el/>`, `cond ? <a/> : <b/>` (an absent branch renders nothing).
    Cond {
        test: &'e Expr,
        yes: Option<&'e Expr>,
        no: Option<&'e Expr>,
    },
}

/// The element a branch or a list item renders: one intrinsic JSX element, else None.
fn element(e: &Expr) -> Option<&Jsx> {
    match &e.kind {
        ExprKind::Jsx(j) if matches!(j.kind, JsxKind::Intrinsic(_)) => Some(j),
        ExprKind::As(inner, _) | ExprKind::NonNull(inner) => element(inner),
        _ => None,
    }
}

/// Whether an expression holds JSX anywhere, including inside callbacks (e.g. `items.map(...)`).
fn has_jsx(e: &Expr) -> bool {
    let mut found = false;
    crate::client_component::visit_deep(e, &mut |x| found |= matches!(x.kind, ExprKind::Jsx(_)));
    found
}

/// A branch that renders nothing: `null`, `undefined` or `false`.
fn nothing(e: &Expr) -> bool {
    matches!(e.kind, ExprKind::Null | ExprKind::Undefined | ExprKind::Bool(false))
}

impl Compiler<'_, '_> {
    /// Whether a child of a client element is a list or conditional the browser must re-render,
    /// and its parts. Lists and conditionals that read nothing reactive render once, on the server.
    pub(super) fn client_reactive<'e>(&self, child: &'e Expr) -> Result<Option<Reactive<'e>>> {
        let Some(ctx) = self.client.as_ref() else {
            return Ok(None);
        };
        let a = &ctx.analysis;
        let mut expr = child;
        while let ExprKind::As(inner, _) | ExprKind::NonNull(inner) = &expr.kind {
            expr = inner;
        }
        let (expr, chained) = match &expr.kind {
            ExprKind::Chain(inner) => (inner.as_ref(), true),
            _ => (expr, false),
        };
        match &expr.kind {
            ExprKind::Call {
                callee,
                args,
                optional: false,
                ..
            } => {
                let ExprKind::Member {
                    obj,
                    prop,
                    optional: member_optional,
                    ..
                } = &callee.kind
                else {
                    return Ok(None);
                };
                if prop != "map" || (*member_optional && !chained) {
                    return Ok(None);
                }
                // `reactive` looks through `?.`, so test before building the chained list. Inline
                // callbacks that produce no JSX (e.g. `names?.map((n) => n.toUpperCase())`) are
                // plain-text maps, not keyed lists; non-inline callbacks (`rows.map(renderRow)`)
                // still fall through to the refusal below.
                if !ctx.reactive(obj) {
                    return Ok(None);
                }
                if let [ArrEl::Item(arg)] = args.as_slice()
                    && matches!(arg.kind, ExprKind::Func(_))
                    && !has_jsx(arg)
                {
                    return Ok(None);
                }
                let list = if chained {
                    Expr {
                        kind: ExprKind::Chain(obj.clone()),
                        span: obj.span,
                    }
                } else {
                    (**obj).clone()
                };
                let [ArrEl::Item(f)] = args.as_slice() else {
                    return Err(refuse(
                        child.span,
                        "a list's `map` takes one callback",
                        "write `items.map((item) => <li key={item.id}>…</li>)`",
                    ));
                };
                let ExprKind::Func(f) = &f.kind else {
                    return Err(refuse(
                        f.span,
                        "a list's `map` callback is an arrow written in place",
                        "write `items.map((item) => <li key={item.id}>…</li>)`",
                    ));
                };
                let (item, item_span) = match f.params.as_slice() {
                    [p] if matches!(&p.pat, Pat::Id(..)) && p.default.is_none() && !p.rest => {
                        let Pat::Id(n, span) = &p.pat else { unreachable!() };
                        (n.as_str(), *span)
                    }
                    _ => {
                        return Err(refuse(
                            f.span,
                            "a reactive list's callback takes one item",
                            "write `items.map((item) => …)`; the browser re-renders it without the index",
                        ));
                    }
                };
                let FnBody::Expr(body) = &f.body else {
                    return Err(refuse(
                        f.span,
                        "a reactive list's callback returns its element directly",
                        "write `(item) => <li key={item.id}>{item.title}</li>`",
                    ));
                };
                if element(body).is_none() {
                    return Err(refuse(
                        body.span,
                        "each item of a reactive list is one element",
                        "return one element per item, e.g. `<li key={item.id}>…</li>`",
                    ));
                }
                if a.bindings.contains_key(item) {
                    return Err(refuse(
                        f.span,
                        format!("the item `{item}` hides a value of the component"),
                        "name the item differently",
                    ));
                }
                if item == "spShown" {
                    return Err(refuse(
                        item_span,
                        "`spShown` is reserved for conditional templates",
                        "name the list item differently, e.g. `item`",
                    ));
                }
                if item.starts_with(|c: char| c.is_ascii_uppercase()) {
                    return Err(refuse(
                        item_span,
                        format!("the reactive list item `{item}` must start with a lowercase letter"),
                        "HTML directive attributes lowercase the first segment, so write e.g. `item` instead of `Item`",
                    ));
                }
                if !item.chars().all(|c| c.is_ascii_alphanumeric() || c == '_') {
                    return Err(refuse(
                        item_span,
                        format!("the reactive list item `{item}` may only use ASCII letters, digits, and `_`"),
                        "WordPress Interactivity directive suffixes only accept letters, digits, `-`, and `_`",
                    ));
                }
                Ok(Some(Reactive::List {
                    list,
                    optional: chained,
                    item,
                    item_span,
                    body,
                }))
            }
            // Only markup makes a conditional structural; `{on ? "on" : "off"}` is reactive text.
            ExprKind::Logical(LogOp::And, test, yes) if !chained && ctx.needs_binding(test) && has_jsx(yes) => {
                if element(yes).is_none() {
                    return Err(refuse(
                        yes.span,
                        "a reactive `&&` renders one element",
                        "write `{open && <p>…</p>}`, or wrap a list in an element like `{open && <ul>{items.map(…)}</ul>}`",
                    ));
                }
                Ok(Some(Reactive::Cond {
                    test,
                    yes: Some(yes),
                    no: None,
                }))
            }
            ExprKind::Cond(test, yes, no) if !chained && ctx.needs_binding(test) && (has_jsx(yes) || has_jsx(no)) => {
                let branch = |b: &'e Expr| -> Result<Option<&'e Expr>> {
                    if nothing(b) {
                        return Ok(None);
                    }
                    if element(b).is_none() {
                        return Err(refuse(
                            b.span,
                            "each branch of a reactive `?:` is one element or `null`",
                            "write `{open ? <b>open</b> : <i>closed</i>}`",
                        ));
                    }
                    Ok(Some(b))
                };
                Ok(Some(Reactive::Cond {
                    test,
                    yes: branch(yes)?,
                    no: branch(no)?,
                }))
            }
            _ => Ok(None),
        }
    }

    /// The PHP for a reactive list or conditional: what the server renders now, each top-level
    /// element marked `data-wp-each-child`, followed by the `<template>` the browser renders from.
    ///
    /// A conditional is a list of zero or one items: `state.valueN` is `[1]` while it shows and
    /// `[]` while it doesn't, so one directive covers both. A `?:` is two such lists.
    pub(super) fn client_reactive_php(&mut self, child: &Expr, reactive: Reactive<'_>) -> Result<String> {
        match reactive {
            Reactive::List {
                list,
                optional,
                item,
                item_span,
                body,
            } => {
                let jsx = element(body).expect("checked");
                let key = jsx.attrs.iter().find_map(|a| match a {
                    JsxAttr::Named { name, value, .. } if name == "key" => Some(value),
                    _ => None,
                });
                let Some(key) = key else {
                    return Err(refuse(
                        body.span,
                        "each item of a reactive list needs a `key`",
                        "write `<li key={item.id}>`: the browser keeps each item's element by its key",
                    ));
                };
                // The browser maps `list ?? []` when the source wrote `list?.map(...)`.
                let path = if optional {
                    self.client_reference(&Expr {
                        kind: ExprKind::Logical(
                            LogOp::Nullish,
                            Box::new(list.clone()),
                            Box::new(Expr {
                                kind: ExprKind::Array(vec![]),
                                span: list.span,
                            }),
                        ),
                        span: list.span,
                    })?
                } else {
                    self.client_reference(&list)?
                };
                // Scope `item` strictly to this list's key, initial render, and template so it
                // never leaks into sibling markup, derived getters, or component-level handlers.
                self.client_mut().items.push(item.to_string());
                let result = self
                    .client_reference(key)
                    .and_then(|key_ref| self.client_each(child, (&path, &key_ref), (&list, item, item_span, body)));
                self.client_mut().items.pop();
                result
            }
            Reactive::Cond { test, yes, no } => {
                let mut out = Vec::new();
                for (branch, negate) in [(yes, false), (no, true)] {
                    let Some(branch) = branch else { continue };
                    let shown = Expr {
                        kind: ExprKind::Cond(
                            Box::new(if negate {
                                Expr {
                                    kind: ExprKind::Unary(UnOp::Not, Box::new(test.clone())),
                                    span: test.span,
                                }
                            } else {
                                test.clone()
                            }),
                            Box::new(Expr {
                                kind: ExprKind::Array(vec![ArrEl::Item(Expr {
                                    kind: ExprKind::Num(1.0),
                                    span: test.span,
                                })]),
                                span: test.span,
                            }),
                            Box::new(Expr {
                                kind: ExprKind::Array(vec![]),
                                span: test.span,
                            }),
                        ),
                        span: test.span,
                    };
                    let path = self.client_reference(&shown)?;
                    // The server renders the branch the condition picks now, as the expression
                    // would; inside another template the browser picks it.
                    let inner = self.client().template;
                    let php_test = if inner {
                        "false".to_string()
                    } else {
                        let v = self.value(test)?;
                        let t = self.truthy(&v);
                        if negate { format!("!({t})") } else { t }
                    };
                    let rendered = if inner {
                        "null".to_string()
                    } else {
                        let v = self.expr(branch)?;
                        self.finish_value(v, branch.span)?.php
                    };
                    let template = self.client_template(branch, None)?;
                    out.push(format!(
                        "\\SpacePress\\Html::children(({php_test}) ? \\SpacePress\\Islands::eachChild({}, {}) : null, \\SpacePress\\Islands::template({}, {}, {template}, 'context.spShown'))",
                        rendered,
                        php_str(&format!("{}::{}", self.client().analysis.namespace, path)),
                        php_str("data-wp-each--sp-shown"),
                        php_str(&path),
                    ));
                }
                Ok(format!("\\SpacePress\\Html::children({})", out.join(", ")))
            }
        }
    }

    /// The `<template>` content for a list item or a branch: the element compiled with every value
    /// the browser computes left to its directive. `item` is the list item's name, bound to `null`
    /// in PHP; any emitted PHP that actually reads it is refused at compile time.
    fn client_template(&mut self, body: &Expr, item: Option<(&str, Ty, Span)>) -> Result<String> {
        let was = std::mem::replace(&mut self.client_mut().template, true);
        // The item is a PHP local of the list's element type, never read: every value that reads
        // it is the browser's, so the template leaves it empty.
        self.fx().scopes.push(HashMap::new());
        let declared = item
            .as_ref()
            .map(|(name, ty, span)| self.declare_local(name, ty.clone(), false, *span));
        if let Some(php) = &declared {
            self.client_mut().template_nulls.push(php.clone());
        }
        let prelude = match &declared {
            Some(php) => format!("(static fn ({php}) => "),
            None => String::new(),
        };
        let (result, leak) = self.own_template_read(|c| c.expr(body).and_then(|v| c.finish_value(v, body.span)));
        self.fx().scopes.pop();
        let ctx = self.client_mut();
        if declared.is_some() {
            ctx.template_nulls.pop();
        }
        ctx.template = was;
        let body = result?.wrapped();
        if let Some((name, span, is_item)) = leak {
            let message = if is_item {
                format!(
                    "`{name}` is a reactive list item and can't be evaluated on the server inside a reactive template"
                )
            } else {
                format!("`{name}` can't be evaluated on the server inside a reactive template")
            };
            return Err(refuse(
                span,
                message,
                "use intrinsic elements and browser-computable expressions inside reactive lists and conditionals, or move this computation outside",
            ));
        }
        Ok(if prelude.is_empty() {
            body
        } else {
            format!("{prelude}{body})(null)")
        })
    }

    /// A reactive list: the server renders every item now, marked as the template's children,
    /// then the template.
    fn client_each(
        &mut self,
        child: &Expr,
        (path, key): (&str, &str),
        (list, item, item_span, body): (&Expr, &str, Span, &Expr),
    ) -> Result<String> {
        // Inside another template (a list in a list item) the browser renders the items too.
        let inner = self.client().template;
        let rendered = if inner {
            "null".to_string()
        } else {
            let v = self.expr(child)?;
            self.finish_value(v, child.span)?.php
        };
        // Only `l.ty` is used below (`l.php` is discarded), so reading an outer template item
        // while inferring `item_ty` does not emit PHP into the template.
        let (l, _) = self.own_template_read(|c| c.expr(list).and_then(|v| c.finish_value(v, list.span)));
        let l = l?;
        let item_ty = match l.ty.non_null() {
            Ty::Array(inner) | Ty::NonEmptyArray(inner) => (*inner).clone(),
            Ty::Tuple(items) | Ty::ArrayLiteral(items) => Ty::union(items.clone()),
            other => {
                return Err(refuse(
                    list.span,
                    format!("a reactive list maps an array, not {}", other.describe()),
                    "keep the list in state or a prop typed as an array",
                ));
            }
        };
        let template = self.client_template(body, Some((item, item_ty, item_span)))?;
        let namespace = self.client().analysis.namespace.clone();
        Ok(format!(
            "\\SpacePress\\Html::children(\\SpacePress\\Islands::eachChild({}, {}), \\SpacePress\\Islands::template({}, {}, {template}, {}))",
            rendered,
            php_str(&format!("{namespace}::{path}")),
            php_str(&format!("data-wp-each--{}", dashed(item))),
            php_str(path),
            php_str(key),
        ))
    }

    /// A `useLive` field's first value: the read answered now, as the visitor, through the same
    /// evaluation the subscription endpoint runs (`SpacePress\Live\Module::evaluate`), with the read's
    /// descriptor and token beside it for the browser's subscription. Typed `{ data, error,
    /// loading }`, with `data` as the kind query API types the read.
    pub(super) fn client_live_seed(&mut self, field: &str, span: Span) -> Result<Out> {
        self.route_varies();
        let live_query = {
            let ctx = self.client();
            ctx.analysis
                .live
                .iter()
                .find(|q| q.field == field)
                .expect("live field")
                .clone()
        };
        let kind = &live_query.kind;
        let Some((collection, _)) = self.schema.named(kind) else {
            return err_help(
                span,
                format!("`useQuery`/`useLive` reads a kind; there is no `{kind}`"),
                "name a collection or table the app exports",
            );
        };
        let row = types::row(self.schema, collection);
        let q = self.expr(&live_query.query)?;
        let q = self.finish_value(q, live_query.query.span)?;
        let on = self.expr(&live_query.enabled)?;
        let on = self.finish_value(on, live_query.enabled.span)?;
        let on = self.truthy(&on);
        let php_call = match (&live_query.op[..], &live_query.id) {
            ("list", None) => format!("\\SpacePress\\Islands::live({}, {}, {on})", php_str(kind), q.php),
            (op, None) => format!(
                "\\SpacePress\\Islands::live({}, {}, {on}, {})",
                php_str(kind),
                q.php,
                php_str(op)
            ),
            (op, Some(id_expr)) => {
                let id_v = self.value(id_expr)?;
                format!(
                    "\\SpacePress\\Islands::live({}, {}, {on}, {}, {})",
                    php_str(kind),
                    q.php,
                    php_str(op),
                    id_v.php
                )
            }
        };
        let data_ty = match live_query.op.as_str() {
            "get" => Ty::union([row, Ty::Undefined]),
            "count" => Ty::union([Ty::Num, Ty::Undefined]),
            "paginate" => Ty::union([types::query_page(row), Ty::Undefined]),
            _ => Ty::union([Ty::Array(Box::new(row)), Ty::Undefined]),
        };
        let state = types::obj(&[
            ("data", data_ty),
            ("error", Ty::union([action_error(), Ty::Undefined])),
            ("loading", Ty::Bool),
        ]);
        Ok(Out::atom(php_call, state))
    }

    /// A `useMutation` field's initial state on first server render: `{ pending: false, error: undefined }`,
    /// with the `uploads` of an action that takes files.
    pub(super) fn client_mutation_seed(&mut self, field: &str) -> Result<Out> {
        let mut state = vec![
            ("pending", Ty::Bool),
            ("error", Ty::union([action_error(), Ty::Undefined])),
        ];
        let mut uploads = String::new();
        if self
            .client()
            .analysis
            .mutations
            .iter()
            .any(|m| m.field == field && m.takes_files)
        {
            let seed = upload_seed();
            uploads = format!(", 'uploads' => {}", seed.php);
            state.push(("uploads", seed.ty));
        }
        Ok(Out::atom(
            format!(
                "(new \\SpacePress\\JsObject(['pending' => false, 'error' => \\SpacePress\\JsUndefined::Value{uploads}]))"
            ),
            types::obj(&state),
        ))
    }
}

/// The state of uploads that haven't begun (`SpacePressUploadListState`).
pub(super) fn upload_seed() -> Out {
    let phases = ["uploading", "paused", "failed", "cancelling", "cancelled", "stored"];
    let file = types::obj(&[
        ("uploadId", Ty::Str),
        ("name", Ty::Str),
        ("type", Ty::Str),
        ("phase", Ty::union(phases.map(|phase| Ty::StrLit(phase.to_string())))),
        ("loaded", Ty::Num),
        ("total", Ty::Num),
        ("file", Ty::union([types::file_row(), Ty::Undefined])),
        ("error", Ty::union([action_error(), Ty::Undefined])),
    ]);
    Out::atom(
        "\\SpacePress\\Islands::uploads()",
        types::obj(&[
            ("files", Ty::Array(Box::new(file))),
            ("loaded", Ty::Num),
            ("total", Ty::Num),
            ("pending", Ty::Bool),
        ]),
    )
}

/// The `{ code, message }` error a failed action, live read or mutation reports.
pub(super) fn action_error() -> Ty {
    types::obj(&[("code", Ty::Str), ("message", Ty::Str)])
}
