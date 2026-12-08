use super::*;
use crate::client_component::{Analysis, Binding, refuse};

pub(super) const LIVE_SEED: &str = "__sp_live_";

pub(super) const MUTATION_SEED: &str = "__sp_mutation_";

pub(super) struct ClientCtx {
    pub analysis: Analysis,
    pub root_pending: bool,
    pub template: bool,
}

impl Compiler<'_, '_> {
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
                Stmt::Decl {
                    pat: Pat::Id(name, nspan),
                    span,
                    ..
                } if analysis.live.iter().any(|q| q.field == *name) => {
                    out.push(Stmt::Decl {
                        kind: DeclKind::Const,
                        pat: Pat::Id(name.clone(), *nspan),
                        ann: None,
                        init: Some(Expr {
                            kind: ExprKind::Ident(format!("{LIVE_SEED}{name}")),
                            span: *span,
                        }),
                        span: *span,
                    });
                }
                Stmt::Decl {
                    pat: Pat::Id(name, nspan),
                    span,
                    ..
                } if analysis.mutations.iter().any(|m| m.field == *name) => {
                    out.push(Stmt::Decl {
                        kind: DeclKind::Const,
                        pat: Pat::Id(name.clone(), *nspan),
                        ann: None,
                        init: Some(Expr {
                            kind: ExprKind::Ident(format!("{MUTATION_SEED}{name}")),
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

    pub(super) fn client_directives(&mut self, jsx: &Jsx) -> Result<Vec<String>> {
        let Some(ctx) = self.client.as_mut() else {
            return Ok(Vec::new());
        };
        let mut extra = Vec::new();
        if std::mem::take(&mut ctx.root_pending) {
            extra.push(format!("'data-wp-interactive' => {}", php_str(&ctx.analysis.namespace)));
            let mut fields = Vec::new();
            for (name, _) in &ctx.analysis.state {
                fields.push(name.clone());
            }
            for q in &ctx.analysis.live {
                fields.push(q.field.clone());
            }
            for m in &ctx.analysis.mutations {
                fields.push(m.field.clone());
            }
            for name in &ctx.analysis.props {
                if !fields.contains(name) {
                    fields.push(name.clone());
                }
            }
            let mut parts = Vec::new();
            for name in fields {
                let local = match self.resolve(&name, Span::NONE)? {
                    Resolved::Local(l) => l.php,
                    _ => continue,
                };
                parts.push(format!("{} => {local}", php_str(&name)));
            }
            extra.push(format!(
                "'data-wp-context' => \\SpacePress\\Islands::context({}, [{}])",
                php_str(&self.client.as_ref().expect("client").analysis.namespace),
                parts.join(", ")
            ));
            let ctx = self.client.as_ref().expect("client");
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
                continue;
            };
            let folded = name.to_ascii_lowercase();
            let ctx = self.client.as_mut().expect("client");
            if folded.starts_with("on") && folded.len() > 2 {
                let event = folded[2..].to_string();
                let action = ctx.analysis.handler(value, &event)?;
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
            if name == "key" {
                continue;
            }
            if !ctx.analysis.reactive(value) {
                continue;
            }
            let reference = self.client_reference(value)?;
            match name.as_str() {
                "className" if matches!(value.kind, ExprKind::Object(_)) => {
                    let ExprKind::Object(props) = &value.kind else {
                        unreachable!()
                    };
                    for p in props {
                        if let Prop::KV(PropKey::Static(class), v) = p {
                            let r = self.client_reference(v)?;
                            extra.push(format!(
                                "{} => {}",
                                php_str(&format!("data-wp-class--{class}")),
                                php_str(&r)
                            ));
                        }
                    }
                }
                "style" if matches!(value.kind, ExprKind::Object(_)) => {
                    let ExprKind::Object(props) = &value.kind else {
                        unreachable!()
                    };
                    for p in props {
                        if let Prop::KV(PropKey::Static(property), v) = p
                            && self.client.as_ref().expect("client").analysis.reactive(v)
                        {
                            let css: String = property
                                .chars()
                                .flat_map(|c| {
                                    if c.is_ascii_uppercase() {
                                        vec!['-', c.to_ascii_lowercase()]
                                    } else {
                                        vec![c]
                                    }
                                })
                                .collect();
                            let r = self.client_reference(v)?;
                            extra.push(format!(
                                "{} => {}",
                                php_str(&format!("data-wp-style--{css}")),
                                php_str(&r)
                            ));
                        }
                    }
                }
                _ => {
                    let attribute = match name.as_str() {
                        "className" => "class".to_string(),
                        "htmlFor" => "for".to_string(),
                        other => other.to_string(),
                    };
                    let _ = span;
                    extra.push(format!(
                        "{} => {}",
                        php_str(&format!("data-wp-bind--{attribute}")),
                        php_str(&reference)
                    ));
                }
            }
        }
        Ok(extra)
    }

    pub(super) fn client_reference(&mut self, value: &Expr) -> Result<String> {
        let ctx = self.client.as_mut().expect("client");
        if let ExprKind::Ident(n) = &value.kind
            && let Some(r) = ctx.analysis.reference(n)
        {
            return Ok(r);
        }
        let name = format!("value{}", ctx.analysis.derived.len() + 1);
        ctx.analysis.derived.push((name.clone(), value.clone()));
        Ok(format!("state.{name}"))
    }

    pub(super) fn client_text(&mut self, child: &Expr, php: String, alone: bool) -> Result<(String, Option<String>)> {
        let Some(ctx) = self.client.as_ref() else {
            return Ok((php, None));
        };
        if !ctx.analysis.reactive(child) {
            return Ok((php, None));
        }
        let php = if ctx.template { "''".to_string() } else { php };
        let r = self.client_reference(child)?;
        if alone {
            return Ok((php, Some(r)));
        }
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

pub(super) enum Reactive<'e> {
    List {
        list: &'e Expr,
        item: &'e str,
        item_span: Span,
        body: &'e Expr,
    },
    Cond {
        test: &'e Expr,
        yes: Option<&'e Expr>,
        no: Option<&'e Expr>,
    },
}

fn element(e: &Expr) -> Option<&Jsx> {
    match &e.kind {
        ExprKind::Jsx(j) if matches!(j.kind, JsxKind::Intrinsic(_)) => Some(j),
        ExprKind::As(inner, _) | ExprKind::NonNull(inner) => element(inner),
        _ => None,
    }
}

fn has_jsx(e: &Expr) -> bool {
    let mut found = false;
    crate::client_component::visit(e, &mut |x| found |= matches!(x.kind, ExprKind::Jsx(_)));
    found
}

fn nothing(e: &Expr) -> bool {
    matches!(e.kind, ExprKind::Null | ExprKind::Undefined | ExprKind::Bool(false))
}

impl Compiler<'_, '_> {
    pub(super) fn client_reactive<'e>(&self, child: &'e Expr) -> Result<Option<Reactive<'e>>> {
        let Some(ctx) = self.client.as_ref() else {
            return Ok(None);
        };
        let a = &ctx.analysis;
        match &child.kind {
            ExprKind::Call {
                callee,
                args,
                optional: false,
                ..
            } => {
                let ExprKind::Member {
                    obj,
                    prop,
                    optional: false,
                    ..
                } = &callee.kind
                else {
                    return Ok(None);
                };
                if prop != "map" || !a.reactive(obj) {
                    return Ok(None);
                }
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
                if a.bindings.get(item).is_some_and(|b| !matches!(b, Binding::Item)) {
                    return Err(refuse(
                        f.span,
                        format!("the item `{item}` hides a value of the component"),
                        "name the item differently",
                    ));
                }
                Ok(Some(Reactive::List {
                    list: obj,
                    item,
                    item_span,
                    body,
                }))
            }
            ExprKind::Logical(LogOp::And, test, yes) if a.reactive(test) && has_jsx(yes) => {
                if element(yes).is_none() {
                    return Err(refuse(
                        yes.span,
                        "a reactive `&&` renders one element",
                        "write `{open && <p>…</p>}`, or make the condition server-only",
                    ));
                }
                Ok(Some(Reactive::Cond {
                    test,
                    yes: Some(yes),
                    no: None,
                }))
            }
            ExprKind::Cond(test, yes, no) if a.reactive(test) && (has_jsx(yes) || has_jsx(no)) => {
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

    pub(super) fn client_reactive_php(&mut self, child: &Expr, reactive: Reactive<'_>) -> Result<String> {
        match reactive {
            Reactive::List {
                list,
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
                let path = self.client_reference(list)?;
                let ctx = self.client.as_mut().expect("client");
                ctx.analysis.bindings.insert(item.to_string(), Binding::Item);
                let key_ref = self.client_reference(key)?;
                self.client_each(child, (&path, &key_ref), (list, item, item_span, body))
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
                    let inner = self.client.as_ref().expect("client").template;
                    let php_test = if inner {
                        "false".to_string()
                    } else {
                        let v = self.expr(test)?;
                        let v = self.finish_value(v, test.span)?;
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
                        php_str(&format!("{}::{}", self.client.as_ref().expect("client").analysis.namespace, path)),
                        php_str("data-wp-each--sp-shown"),
                        php_str(&path),
                    ));
                }
                Ok(format!("\\SpacePress\\Html::children({})", out.join(", ")))
            }
        }
    }

    fn client_template(&mut self, body: &Expr, item: Option<(&str, Ty, Span)>) -> Result<String> {
        let ctx = self.client.as_mut().expect("client");
        let was = std::mem::replace(&mut ctx.template, true);
        if let Some((name, _, _)) = &item {
            ctx.analysis.bindings.insert(name.to_string(), Binding::Item);
        }
        self.fx().scopes.push(HashMap::new());
        let prelude = match &item {
            Some((name, ty, span)) => format!(
                "(static fn ({}) => ",
                self.declare_local(name, ty.clone(), false, *span)
            ),
            None => String::new(),
        };
        let result = self.expr(body).and_then(|v| self.finish_value(v, body.span));
        self.fx().scopes.pop();
        let ctx = self.client.as_mut().expect("client");
        ctx.template = was;
        let body = result?.wrapped();
        Ok(if prelude.is_empty() {
            body
        } else {
            format!("{prelude}{body})(null)")
        })
    }

    fn client_each(
        &mut self,
        child: &Expr,
        (path, key): (&str, &str),
        (list, item, item_span, body): (&Expr, &str, Span, &Expr),
    ) -> Result<String> {
        let inner = self.client.as_ref().expect("client").template;
        let rendered = if inner {
            "null".to_string()
        } else {
            let v = self.expr(child)?;
            self.finish_value(v, child.span)?.php
        };
        let l = self.expr(list)?;
        let l = self.finish_value(l, list.span)?;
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
        let namespace = self.client.as_ref().expect("client").analysis.namespace.clone();
        let item_attr = item
            .chars()
            .flat_map(|c| {
                if c.is_ascii_uppercase() {
                    vec!['-', c.to_ascii_lowercase()]
                } else {
                    vec![c]
                }
            })
            .collect::<String>();
        Ok(format!(
            "\\SpacePress\\Html::children(\\SpacePress\\Islands::eachChild({}, {}), \\SpacePress\\Islands::template({}, {}, {template}, {}))",
            rendered,
            php_str(&format!("{namespace}::{path}")),
            php_str(&format!("data-wp-each--{item_attr}")),
            php_str(path),
            php_str(key),
        ))
    }

    pub(super) fn client_live_seed(&mut self, field: &str, span: Span) -> Result<Out> {
        let live_query = {
            let ctx = self.client.as_ref().expect("client");
            ctx.analysis
                .live
                .iter()
                .find(|q| q.field == field)
                .expect("live field")
                .clone()
        };
        let kind = &live_query.kind;
        let Some((collection, _)) = self
            .schema
            .collections
            .iter()
            .find(|(name, c)| *name == kind || &c.key == kind)
        else {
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
                let id_v = self.expr(id_expr)?;
                let id_v = self.finish_value(id_v, id_expr.span)?;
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
            _ => Ty::union([Ty::Array(Box::new(row)), Ty::Undefined]),
        };
        let mut error = IndexMap::new();
        error.insert("code".to_string(), (Ty::Str, false));
        error.insert("message".to_string(), (Ty::Str, false));
        let mut state = IndexMap::new();
        state.insert("data".to_string(), (data_ty, false));
        state.insert("error".to_string(), (Ty::union([Ty::Obj(error), Ty::Undefined]), false));
        state.insert("loading".to_string(), (Ty::Bool, false));
        Ok(Out::atom(php_call, Ty::Obj(state)))
    }

    pub(super) fn client_mutation_seed(&mut self) -> Result<Out> {
        let mut error = IndexMap::new();
        error.insert("code".to_string(), (Ty::Str, false));
        error.insert("message".to_string(), (Ty::Str, false));
        let mut state = IndexMap::new();
        state.insert("pending".to_string(), (Ty::Bool, false));
        state.insert("error".to_string(), (Ty::union([Ty::Obj(error), Ty::Undefined]), false));
        Ok(Out::atom(
            "(new \\SpacePress\\JsObject(['pending' => false, 'error' => \\SpacePress\\JsUndefined::Value]))",
            Ty::Obj(state),
        ))
    }
}
