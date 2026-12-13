//! A list whose only use is one inline map can project the fields read by its callback.
//! Other shapes keep the author's query and row type, including escapes to opaque code.

use crate::diag::Span;
use crate::ir::*;
use std::collections::BTreeSet;

pub(super) fn list_fields(f: &Func) -> Option<(Span, BTreeSet<String>)> {
    let FnBody::Block(stmts) = &f.body else { return None };
    let (Stmt::Return(Some(rendered), _), prefix) = stmts.split_last()? else {
        return None;
    };
    // Find a `const list = await db.<kind>.list(...)` anywhere in the top-level const prefix
    // (allowing sibling `const` queries like `const settings = await db.globals.site.get()`).
    for (idx, stmt) in prefix.iter().enumerate() {
        let Stmt::Decl {
            kind: DeclKind::Const,
            pat: Pat::Id(list, _),
            init: Some(Expr {
                kind: ExprKind::Await(query),
                ..
            }),
            ..
        } = stmt
        else {
            continue;
        };
        let ExprKind::Call { callee, .. } = &query.kind else {
            continue;
        };
        let ExprKind::Member { prop, .. } = &callee.kind else {
            continue;
        };
        if !matches!(prop.as_str(), "list" | "findMany") {
            continue;
        }
        // Every other statement in the prefix must be a `const` declaration that doesn't escape `list`.
        // Share one `Reads` accumulator across sibling `const` initializers and the returned JSX so
        // fields read in a sibling `const` (e.g. `const bodies = posts.map(p => p.body)`) are never
        // dropped from the projected column list.
        let mut reads = Reads::new(list);
        let mut valid_prefix = true;
        for (other_idx, other) in prefix.iter().enumerate() {
            if other_idx == idx {
                continue;
            }
            let Stmt::Decl {
                kind: DeclKind::Const,
                pat: Pat::Id(_, _),
                init: Some(init),
                ..
            } = other
            else {
                valid_prefix = false;
                break;
            };
            if reads.expr(init).is_none() {
                valid_prefix = false;
                break;
            }
        }
        if !valid_prefix {
            continue;
        }
        if reads.expr(rendered).is_some() && reads.maps >= 1 && !reads.fields.is_empty() {
            return Some((query.span, reads.fields));
        }
    }
    None
}

struct Reads<'a> {
    list: &'a str,
    item: Option<&'a str>,
    maps: usize,
    fields: BTreeSet<String>,
}

impl<'a> Reads<'a> {
    fn new(list: &'a str) -> Self {
        Self {
            list,
            item: None,
            maps: 0,
            fields: BTreeSet::new(),
        }
    }

    fn args(&mut self, args: &'a [ArrEl]) -> Option<()> {
        for arg in args {
            let ArrEl::Item(expr) = arg else { return None };
            self.expr(expr)?;
        }
        Some(())
    }

    fn expr(&mut self, expr: &'a Expr) -> Option<()> {
        match &expr.kind {
            ExprKind::Ident(name) if name == self.list || self.item == Some(name) => return None,
            ExprKind::Ident(_)
            | ExprKind::Str(_)
            | ExprKind::Num(_)
            | ExprKind::Bool(_)
            | ExprKind::Null
            | ExprKind::Undefined => {}
            ExprKind::Member { obj, prop, .. } if matches!(&obj.kind, ExprKind::Ident(name) if self.item == Some(name)) =>
            {
                self.fields.insert(prop.clone());
            }
            ExprKind::Member { obj, .. }
            | ExprKind::Await(obj)
            | ExprKind::NonNull(obj)
            | ExprKind::As(obj, _)
            | ExprKind::IsNullish(obj, _)
            | ExprKind::Unary(_, obj) => self.expr(obj)?,
            ExprKind::Binary(_, a, b) | ExprKind::Logical(_, a, b) => {
                self.expr(a)?;
                self.expr(b)?;
            }
            ExprKind::Cond(test, yes, no) => {
                self.expr(test)?;
                self.expr(yes)?;
                self.expr(no)?;
            }
            ExprKind::Array(args) => self.args(args)?,
            ExprKind::Template(_, exprs) => {
                for expr in exprs {
                    self.expr(expr)?;
                }
            }
            ExprKind::Object(props) => {
                for prop in props {
                    let Prop::KV(PropKey::Static(_), value) = prop else {
                        return None;
                    };
                    self.expr(value)?;
                }
            }
            ExprKind::Jsx(jsx) => {
                for expr in jsx.exprs() {
                    self.expr(expr)?;
                }
            }
            ExprKind::Call {
                callee,
                args,
                optional: false,
                ..
            } if self.item.is_none()
                && matches!(&callee.kind,
                    ExprKind::Member { obj, prop, optional: false, .. }
                        if prop == "map" && matches!(&obj.kind, ExprKind::Ident(name) if name == self.list)) =>
            {
                let [
                    ArrEl::Item(Expr {
                        kind: ExprKind::Func(callback),
                        ..
                    }),
                ] = args.as_slice()
                else {
                    return None;
                };
                let [param] = callback.params.as_slice() else {
                    return None;
                };
                let Pat::Id(item, _) = &param.pat else { return None };
                if !callback.is_arrow || param.default.is_some() || param.rest || item == self.list {
                    return None;
                }
                let rendered = match &callback.body {
                    FnBody::Expr(expr) => expr,
                    FnBody::Block(stmts) => match stmts.as_slice() {
                        [Stmt::Return(Some(expr), _)] => expr,
                        _ => return None,
                    },
                };
                self.maps += 1;
                self.item = Some(item);
                self.expr(rendered)?;
                self.item = None;
            }
            ExprKind::Call { callee, args, .. } => {
                self.expr(callee)?;
                self.args(args)?;
            }
            _ => return None,
        }
        Some(())
    }
}
