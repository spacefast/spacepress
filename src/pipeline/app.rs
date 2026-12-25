//! `sp/app/` route files become compiled roots (docs/spec/rendering.md §2–§3).
//!
//! Each file's exports are checked against what its name allows ([`crate::app::allowed_exports`]):
//! - `default`: the page, layout, not-found or error component, compiled like any component;
//! - `metadata`: a literal object (title, description, robots, canonical) or a function of the
//!   page's props returning one;
//! - `access`: page and layout read access and the default authorization for HTTP handlers
//! - `pageLayout`: select a layout for native WordPress pages
//! - `editable`: control Gutenberg editing for static TSX pages
//! - `search` (pages): an object of field builders, parsed from the query string and passed to the
//!   page as `search`;
//! - `GET`/`POST`/... (pages and `route.ts`): HTTP handlers, `(req, ctx) => { status, headers, body }`,
//!   as `routes` handlers are.
//!
//! The route table itself goes into `schema.php` as `app`, which `SpacePress\Wp\AppRouter` reads.

use crate::app::{self, RouteKind};
use crate::diag::{Diag, Span};
use crate::extract::{self, KeptPart, Root, Slot};
use crate::schema::{Access, AppFile, AppRoute, AppSearch, Output, Schema};
use crate::value::Value;
use crate::{eval, loader};
use std::path::{Path, PathBuf};

use super::module_start as at;

/// The module of the route file `file` (`app/blog/page.tsx`).
fn app_module(program: &loader::Program, file: &str) -> Option<usize> {
    program.app_files.iter().find(|(p, _)| p == file).map(|(_, m)| *m)
}

/// Where a module exports `name` (`export const name = …`), for a diagnostic at the export.
fn export_at(program: &loader::Program, module: usize, name: &str) -> Span {
    use crate::ir::{Pat, Stmt};
    for stmt in &program.modules[module].body {
        if let Stmt::Exported(inner) = stmt
            && let Stmt::Decl {
                pat: Pat::Id(n, span), ..
            } = inner.as_ref()
            && n == name
        {
            return *span;
        }
    }
    at(program, module)
}

/// A page whose `search` declares `page` as something other than a whole number, with a paged
/// `<CollectionLoop>` that reads the same parameter as its page number.
pub(super) fn paged_search_clash(program: &loader::Program, file: &str) -> Diag {
    let span = app_module(program, file).map_or(Span::NONE, |module| {
        search_page_at(program, module).unwrap_or_else(|| export_at(program, module, "search"))
    });
    Diag::new(
        span,
        "`search.page` is not a whole number, and this page's <CollectionLoop> reads `?page=N` as its page number",
    )
    .help("declare it `page: f.integer().default(1)`, give the field another name, or pass the loop `perPage=\"all\"`")
}

/// Where `export const search = { page: … }` declares `page`: the field's own value.
fn search_page_at(program: &loader::Program, module: usize) -> Option<Span> {
    use crate::ir::{ExprKind, Pat, Prop, PropKey, Stmt};
    program.modules[module].body.iter().find_map(|stmt| {
        let Stmt::Exported(inner) = stmt else { return None };
        let Stmt::Decl {
            pat: Pat::Id(name, _),
            init: Some(init),
            ..
        } = inner.as_ref()
        else {
            return None;
        };
        let ExprKind::Object(props) = &init.kind else {
            return None;
        };
        (name == "search").then_some(())?;
        props.iter().find_map(|prop| match prop {
            Prop::KV(PropKey::Static(key), value) if key == "page" => Some(value.span),
            _ => None,
        })
    })
}

/// `export const route = { id: "notes.show" }` on a page: an ID that stays when the file moves.
fn route_id(v: &Value, span: Span) -> Result<String, Diag> {
    let bad = || {
        Diag::new(span, "`route` must be `{ id: \"…\" }` with a literal id")
            .help("an id is letters, digits, `.`, `-` and `_`, e.g. `export const route = { id: \"notes.show\" }`")
    };
    let Value::Object(o) = v else { return Err(bad()) };
    let o = o.borrow();
    if o.len() != 1 {
        return Err(bad());
    }
    match o.get("id") {
        Some(Value::Str(id))
            if !id.is_empty()
                && id.len() <= 100
                && id
                    .chars()
                    .all(|c| c.is_ascii_alphanumeric() || matches!(c, '.' | '-' | '_')) =>
        {
            Ok(id.to_string())
        }
        _ => Err(bad()),
    }
}

/// Walks ancestor directories of `layout` (e.g. `app/(site)/layout.tsx`) from `app/` down to the
/// layout's folder and returns every `layout.tsx` present in `files`, outermost first.
fn layout_chain(layout: &str, files: &indexmap::IndexMap<String, AppFile>) -> Vec<String> {
    let mut chain = Vec::new();
    let dir = Path::new(layout).parent().unwrap_or(Path::new("app"));
    let mut cur = PathBuf::new();
    for part in dir.components() {
        cur.push(part);
        let candidate = cur.join("layout.tsx").to_string_lossy().replace('\\', "/");
        if files.contains_key(&candidate) {
            chain.push(candidate);
        }
    }
    chain
}

/// Nearest `error.tsx` at or above `layout`'s directory.
fn nearest_error(layout: &str, files: &indexmap::IndexMap<String, AppFile>) -> Option<String> {
    let mut dir = Path::new(layout).parent();
    while let Some(d) = dir {
        let candidate = d.join("error.tsx").to_string_lossy().replace('\\', "/");
        if files.contains_key(&candidate) {
            return Some(candidate);
        }
        if d == Path::new("app") {
            break;
        }
        dir = d.parent();
    }
    None
}

/// Whether any folder segment above `layout` is a dynamic parameter (`[slug]`, `[...rest]`).
fn layout_has_dynamic_segment(layout: &str) -> bool {
    Path::new(layout)
        .parent()
        .into_iter()
        .flat_map(|p| p.components())
        .any(|c| c.as_os_str().to_string_lossy().starts_with('['))
}

/// The compiled-function name stem for a route file: `app/blog/[slug]/page.tsx` → `app__blog__slug__page`.
pub(crate) fn stem(file: &str) -> String {
    let mut out = String::new();
    for c in file.trim_end_matches(".tsx").trim_end_matches(".ts").chars() {
        if c.is_ascii_alphanumeric() {
            out.push(c.to_ascii_lowercase());
        } else if !out.ends_with('_') {
            out.push('_');
        }
    }
    out.trim_matches('_').to_string()
}

fn guard_rule(
    rule: &Value,
    span: Span,
    path: &str,
    label: &str,
    handler: bool,
    roots: &mut Vec<Root>,
) -> Result<Access, Diag> {
    Ok(match rule {
        Value::Str(s) if crate::schema::is_role(s) => Access::Role(s.to_string()),
        Value::Bool(b) => Access::Allow(*b),
        Value::Closure(c) => {
            let file = path.to_string();
            let (slot, suffix) = if handler {
                (Slot::AppAccess { file }, "handler_guard")
            } else {
                (Slot::AppGuard { file }, "guard")
            };
            roots.push(Root {
                closure: c.clone(),
                slot,
                name: format!("{}__{suffix}", stem(path)),
                plugin: None,
            });
            Access::Fn(String::new())
        }
        other => {
            return Err(Diag::new(
                span,
                format!("`{label}` is {}, not a role, boolean or function", other.describe()),
            )
            .help("use \"anyone\", \"authenticated\", a role, a boolean, or `({ user }) => boolean`"));
        }
    })
}

fn register_guard(
    path: &str,
    span: Span,
    value: &Value,
    handler: bool,
    file: &mut AppFile,
    roots: &mut Vec<Root>,
) -> Result<(), Diag> {
    if handler && file.signature.is_some() {
        return Err(Diag::new(span, format!("{path} exports both `access` and `signature`"))
            .help("choose one authorization rule for the HTTP handlers"));
    }
    if let Value::Object(rules) = value {
        if handler || file.methods.is_empty() || file.signature.is_some() {
            return Err(Diag::new(
                span,
                "`access = { page, handlers }` requires a page with unsigned HTTP handlers",
            )
            .help("use a single `access` on this file"));
        }
        let rules = rules.borrow();
        if let Some((key, _)) = rules
            .iter()
            .find(|(key, _)| !matches!(key.as_str(), "page" | "handlers"))
        {
            return Err(
                Diag::new(span, format!("`access` has an unknown field `{key}`")).help("use `page` and `handlers`")
            );
        }
        let methods = rules.get("handlers").ok_or_else(|| {
            Diag::new(span, "`access = { page, handlers }` needs a `handlers` rule")
                .help("set `handlers` for the HTTP methods; omit `page` if the page is public")
        })?;
        if let Some(page) = rules.get("page").filter(|page| !matches!(page, Value::Undef)) {
            file.guard = Some(guard_rule(page, span, path, "access.page", false, roots)?);
        }
        file.handler_guard = Some(guard_rule(methods, span, path, "access.handlers", true, roots)?);
    } else {
        if !handler {
            file.guard = Some(guard_rule(value, span, path, "access", false, roots)?);
        }
        // A shared rule is also a handler rule. Compile that binding with the same
        // read-only restrictions as an explicit `access.handlers` function.
        if handler || (!file.methods.is_empty() && file.signature.is_none()) {
            file.handler_guard = Some(guard_rule(value, span, path, "access", true, roots)?);
        }
    }
    Ok(())
}

/// Scans all loaded modules for implicit references to built-in WordPress kinds (`posts`, `pages`,
/// `users`) on `db` / `db.system` and materializes them in `ext.schema` if not already declared.
pub fn materialize_builtins(program: &loader::Program, ext: &mut extract::Extracted) {
    use crate::ir::{ArrEl, Expr, ExprKind, FnBody, Pat, Prop, PropKey, Stmt};

    fn check_name(name: &str, out: &mut Vec<&'static str>) {
        let target = match name {
            "posts" => "posts",
            "pages" => "pages",
            "users" => "users",
            _ => return,
        };
        if !out.contains(&target) {
            out.push(target);
        }
    }

    fn is_db_expr(e: &Expr) -> bool {
        match &e.kind {
            ExprKind::Ident(n) => n == "db",
            ExprKind::Member { obj, prop, .. } => prop == "db" || (prop == "system" && is_db_expr(obj)),
            _ => false,
        }
    }

    fn walk_expr(e: &Expr, out: &mut Vec<&'static str>) {
        match &e.kind {
            ExprKind::Member { obj, prop, .. } => {
                if is_db_expr(obj) {
                    check_name(prop, out);
                }
                walk_expr(obj, out);
            }
            ExprKind::Index { obj, index, .. } => {
                walk_expr(obj, out);
                walk_expr(index, out);
            }
            ExprKind::Call { callee, args, .. } | ExprKind::New { callee, args, .. } => {
                walk_expr(callee, out);
                for a in args {
                    match a {
                        ArrEl::Item(x) | ArrEl::Spread(x) => walk_expr(x, out),
                    }
                }
            }
            ExprKind::Assign { target, value, .. } => {
                walk_expr(target, out);
                walk_expr(value, out);
            }
            ExprKind::Binary(_, a, b) | ExprKind::Logical(_, a, b) => {
                walk_expr(a, out);
                walk_expr(b, out);
            }
            ExprKind::Cond(a, b, c) => {
                walk_expr(a, out);
                walk_expr(b, out);
                walk_expr(c, out);
            }
            ExprKind::Unary(_, x)
            | ExprKind::Update { target: x, .. }
            | ExprKind::Await(x)
            | ExprKind::Yield { arg: Some(x), .. }
            | ExprKind::Chain(x)
            | ExprKind::As(x, _)
            | ExprKind::NonNull(x) => walk_expr(x, out),
            ExprKind::Array(els) => {
                for a in els {
                    match a {
                        ArrEl::Item(x) | ArrEl::Spread(x) => walk_expr(x, out),
                    }
                }
            }
            ExprKind::Object(props) => {
                for p in props {
                    match p {
                        Prop::KV(PropKey::Static(_), value) | Prop::Spread(value) => walk_expr(value, out),
                        Prop::KV(PropKey::Computed(key), value) => {
                            walk_expr(key, out);
                            walk_expr(value, out);
                        }
                        Prop::NullPrototype => {}
                    }
                }
            }
            ExprKind::Template(_, exprs) | ExprKind::Sequence(exprs) => {
                for x in exprs {
                    walk_expr(x, out);
                }
            }
            ExprKind::Func(f) => walk_body(&f.body, out),
            ExprKind::Jsx(j) => {
                for x in j.exprs() {
                    walk_expr(x, out);
                }
            }
            _ => {}
        }
    }

    fn walk_body(body: &FnBody, out: &mut Vec<&'static str>) {
        match body {
            FnBody::Expr(e) => walk_expr(e, out),
            FnBody::Block(stmts) => walk_stmts(stmts, out),
        }
    }

    fn walk_stmts(stmts: &[Stmt], out: &mut Vec<&'static str>) {
        for s in stmts {
            match s {
                Stmt::Exported(inner) => walk_stmts(std::slice::from_ref(inner), out),
                Stmt::ExportDefault(e) | Stmt::Expr(e) | Stmt::Throw(e) => walk_expr(e, out),
                Stmt::Return(Some(e), _) => walk_expr(e, out),
                Stmt::Decl {
                    pat, init: Some(init), ..
                } => {
                    if is_db_expr(init)
                        && let Pat::Obj { props, .. } = pat
                    {
                        for (k, _) in props {
                            check_name(k, out);
                        }
                    }
                    walk_expr(init, out);
                }
                Stmt::Func(f) => walk_body(&f.body, out),
                Stmt::If(t, a, b) => {
                    walk_expr(t, out);
                    walk_stmts(a, out);
                    if let Some(b) = b {
                        walk_stmts(b, out);
                    }
                }
                Stmt::Block(b) => walk_stmts(b, out),
                Stmt::While(t, b) | Stmt::DoWhile(b, t) => {
                    walk_expr(t, out);
                    walk_stmts(b, out);
                }
                Stmt::For {
                    init,
                    test,
                    update,
                    body,
                    ..
                } => {
                    if let Some(i) = init {
                        walk_stmts(std::slice::from_ref(i), out);
                    }
                    if let Some(t) = test {
                        walk_expr(t, out);
                    }
                    if let Some(u) = update {
                        walk_expr(u, out);
                    }
                    walk_stmts(body, out);
                }
                Stmt::ForOf { iter, body, .. } | Stmt::ForIn { iter, body, .. } => {
                    walk_expr(iter, out);
                    walk_stmts(body, out);
                }
                Stmt::Try {
                    block,
                    handler,
                    finalizer,
                    ..
                } => {
                    walk_stmts(block, out);
                    if let Some(h) = handler {
                        walk_stmts(h, out);
                    }
                    if let Some(f) = finalizer {
                        walk_stmts(f, out);
                    }
                }
                Stmt::Switch { disc, cases, .. } => {
                    walk_expr(disc, out);
                    for (c, b) in cases {
                        if let Some(c) = c {
                            walk_expr(c, out);
                        }
                        walk_stmts(b, out);
                    }
                }
                Stmt::Labeled(_, inner, _) => walk_stmts(std::slice::from_ref(inner), out),
                _ => {}
            }
        }
    }

    let mut used = Vec::new();
    for m in &program.modules {
        walk_stmts(&m.body, &mut used);
    }
    for name in used {
        ext.schema.ensure_builtin(name);
    }
}

/// Validates and applies `defineConfig({ permalinks })` to `ext.schema.collections`.
pub fn apply_permalinks(ext: &mut extract::Extracted, span: Span) -> Result<(), Diag> {
    let permalinks: Vec<(String, String)> = ext
        .schema
        .permalinks
        .iter()
        .map(|(k, v)| (k.clone(), v.clone()))
        .collect();
    if permalinks.is_empty() {
        return Ok(());
    }
    let mut url_shapes: Vec<(String, Vec<crate::kind_url::Segment>)> = Vec::new();
    for (kind_key, pattern) in permalinks {
        let pspan = ext.permalink_spans.get(&kind_key).copied().unwrap_or(span);
        ext.schema.ensure_builtin(&kind_key);
        let Some(table) = ext.schema.by_key(&kind_key).map(|c| c.table.clone()) else {
            return Err(Diag::new(
                pspan,
                format!("`permalinks.{kind_key}` names no collection, taxonomy, or built-in kind"),
            )
            .help("use the export name of a collection, taxonomy, or built-in kind (`posts`, `pages`)"));
        };
        let shape = check_kind_url(&ext.schema, &table, &pattern, pspan)?;
        let root = |s: &[crate::kind_url::Segment]| matches!(s, [crate::kind_url::Segment::Path]);
        if let Some((other, _)) = url_shapes
            .iter()
            .find(|(_, s)| crate::kind_url::overlaps(s, &shape) && root(s) == root(&shape))
        {
            return Err(Diag::new(
                pspan,
                format!("\"{pattern}\" can match the same URLs as `{other}`'s permalink"),
            )
            .help("give one of them a different literal prefix, e.g. \"/blog/[slug]\" and \"/docs/[slug]\""));
        }
        url_shapes.push((kind_key, shape));
        ext.schema.collections.get_mut(&table).unwrap().url = Some(pattern);
    }
    Ok(())
}

fn check_kind_url(
    schema: &Schema,
    table: &str,
    pattern: &str,
    span: Span,
) -> Result<Vec<crate::kind_url::Segment>, Diag> {
    let coll = &schema.collections[table];
    if !coll.editor && coll.taxonomy.is_none() && coll.commerce.is_none() {
        return Err(Diag::new(
            span,
            format!(
                "`{}` has no public pages: only collections and taxonomies have canonical URLs",
                coll.key
            ),
        ));
    }
    if coll.taxonomy.is_some()
        && let Some(bad) = pattern
            .split('/')
            .filter_map(|s| s.strip_prefix(':'))
            .find(|p| !matches!(*p, "slug" | "id" | "path"))
    {
        return Err(
            Diag::new(span, format!("`:{bad}` in \"{pattern}\" isn't a term placeholder"))
                .help("a term URL takes `:slug`, `:id` and, on a hierarchical taxonomy, `:path`"),
        );
    }
    let public_slug = |target: &str| {
        schema.collections.get(target).is_some_and(|c| {
            (c.editor || c.taxonomy.is_some())
                && match c.access.get("read") {
                    None => true,
                    Some(Access::Role(r)) => r == "anyone",
                    _ => false,
                }
        })
    };
    let kind = crate::kind_url::UrlKind {
        columns: &coll.columns,
        dated: coll.drafts,
        hierarchical: coll.hierarchical,
        public_slug: &public_slug,
    };
    crate::kind_url::check(pattern, &kind).map_err(|e| Diag::new(span, e.message).help(e.help))
}

/// Scans a page module's AST for `db.<kind>.get(...)` calls using route `params`, returning
/// `(kind_key, param_field_map)` pairs (e.g., `("posts", {"slug": "slug"})`).
fn infer_route_kinds(
    module: &crate::ir::Module,
    param_names: &[String],
) -> Vec<(String, indexmap::IndexMap<String, String>)> {
    use crate::ir::{ArrEl, Expr, ExprKind, FnBody, Prop, PropKey, Stmt};

    fn db_kind_get(callee: &Expr) -> Option<String> {
        let ExprKind::Member { obj, prop, .. } = &callee.kind else {
            return None;
        };
        if prop != "get" {
            return None;
        }
        let ExprKind::Member {
            obj: root, prop: kind, ..
        } = &obj.kind
        else {
            return None;
        };
        let is_db = match &root.kind {
            ExprKind::Ident(n) => n == "db",
            ExprKind::Member {
                obj: inner, prop: p, ..
            } => {
                p == "db"
                    || (p == "system"
                        && (matches!(&inner.kind, ExprKind::Ident(n) if n == "db")
                            || matches!(&inner.kind, ExprKind::Member { prop: p2, .. } if p2 == "db")))
            }
            _ => false,
        };
        is_db.then(|| kind.clone())
    }

    fn extract_param_ref(e: &Expr, param_names: &[String]) -> Option<String> {
        match &e.kind {
            ExprKind::Member { obj, prop, .. }
                if matches!(&obj.kind, ExprKind::Ident(n) if n == "params")
                    && param_names.iter().any(|p| p == prop) =>
            {
                Some(prop.clone())
            }
            ExprKind::Ident(n) if param_names.iter().any(|p| p == n) => Some(n.clone()),
            ExprKind::Call { callee, args, .. } => {
                if let ExprKind::Member { obj, .. } = &callee.kind
                    && let Some(p) = extract_param_ref(obj, param_names)
                {
                    return Some(p);
                }
                args.iter().find_map(|a| match a {
                    ArrEl::Item(x) => extract_param_ref(x, param_names),
                    _ => None,
                })
            }
            _ => None,
        }
    }

    fn walk_expr(e: &Expr, param_names: &[String], out: &mut Vec<(String, indexmap::IndexMap<String, String>)>) {
        match &e.kind {
            ExprKind::Call { callee, args, .. } => {
                if let Some(kind) = db_kind_get(callee)
                    && let Some(ArrEl::Item(arg)) = args.first()
                {
                    let mut mapping = indexmap::IndexMap::new();
                    match &arg.kind {
                        ExprKind::Object(props) => {
                            for p in props {
                                if let Prop::KV(PropKey::Static(key), value) = p
                                    && let Some(param) = extract_param_ref(value, param_names)
                                {
                                    mapping.insert(param, key.clone());
                                }
                            }
                        }
                        _ => {
                            if let Some(param) = extract_param_ref(arg, param_names) {
                                mapping.insert(param, "id".into());
                            }
                        }
                    }
                    if !mapping.is_empty() && !out.iter().any(|(k, _)| k == &kind) {
                        out.push((kind, mapping));
                    }
                }
                walk_expr(callee, param_names, out);
                for a in args {
                    match a {
                        ArrEl::Item(x) | ArrEl::Spread(x) => walk_expr(x, param_names, out),
                    }
                }
            }
            ExprKind::Member { obj, .. } => walk_expr(obj, param_names, out),
            ExprKind::Index { obj, index, .. } => {
                walk_expr(obj, param_names, out);
                walk_expr(index, param_names, out);
            }
            ExprKind::Assign { target, value, .. } => {
                walk_expr(target, param_names, out);
                walk_expr(value, param_names, out);
            }
            ExprKind::Binary(_, a, b) | ExprKind::Logical(_, a, b) => {
                walk_expr(a, param_names, out);
                walk_expr(b, param_names, out);
            }
            ExprKind::Cond(a, b, c) => {
                walk_expr(a, param_names, out);
                walk_expr(b, param_names, out);
                walk_expr(c, param_names, out);
            }
            ExprKind::Unary(_, x)
            | ExprKind::Update { target: x, .. }
            | ExprKind::Await(x)
            | ExprKind::Yield { arg: Some(x), .. }
            | ExprKind::Chain(x)
            | ExprKind::As(x, _)
            | ExprKind::NonNull(x) => walk_expr(x, param_names, out),
            ExprKind::Array(els) => {
                for a in els {
                    match a {
                        ArrEl::Item(x) | ArrEl::Spread(x) => walk_expr(x, param_names, out),
                    }
                }
            }
            ExprKind::Object(props) => {
                for p in props {
                    match p {
                        Prop::KV(PropKey::Static(_), value) | Prop::Spread(value) => walk_expr(value, param_names, out),
                        Prop::KV(PropKey::Computed(key), value) => {
                            walk_expr(key, param_names, out);
                            walk_expr(value, param_names, out);
                        }
                        Prop::NullPrototype => {}
                    }
                }
            }
            ExprKind::Template(_, exprs) | ExprKind::Sequence(exprs) => {
                for x in exprs {
                    walk_expr(x, param_names, out);
                }
            }
            ExprKind::Func(f) => walk_body(&f.body, param_names, out),
            ExprKind::Jsx(j) => {
                for x in j.exprs() {
                    walk_expr(x, param_names, out);
                }
            }
            _ => {}
        }
    }

    fn walk_body(body: &FnBody, param_names: &[String], out: &mut Vec<(String, indexmap::IndexMap<String, String>)>) {
        match body {
            FnBody::Expr(e) => walk_expr(e, param_names, out),
            FnBody::Block(stmts) => walk_stmts(stmts, param_names, out),
        }
    }

    fn walk_stmts(stmts: &[Stmt], param_names: &[String], out: &mut Vec<(String, indexmap::IndexMap<String, String>)>) {
        for s in stmts {
            match s {
                Stmt::Exported(inner) => walk_stmts(std::slice::from_ref(inner), param_names, out),
                Stmt::ExportDefault(e) | Stmt::Expr(e) | Stmt::Throw(e) => walk_expr(e, param_names, out),
                Stmt::Return(Some(e), _) => walk_expr(e, param_names, out),
                Stmt::Decl { init: Some(e), .. } => walk_expr(e, param_names, out),
                Stmt::Func(f) => walk_body(&f.body, param_names, out),
                Stmt::If(t, a, b) => {
                    walk_expr(t, param_names, out);
                    walk_stmts(a, param_names, out);
                    if let Some(b) = b {
                        walk_stmts(b, param_names, out);
                    }
                }
                Stmt::Block(b) => walk_stmts(b, param_names, out),
                Stmt::While(t, b) | Stmt::DoWhile(b, t) => {
                    walk_expr(t, param_names, out);
                    walk_stmts(b, param_names, out);
                }
                Stmt::For {
                    init,
                    test,
                    update,
                    body,
                    ..
                } => {
                    if let Some(i) = init {
                        walk_stmts(std::slice::from_ref(i), param_names, out);
                    }
                    if let Some(t) = test {
                        walk_expr(t, param_names, out);
                    }
                    if let Some(u) = update {
                        walk_expr(u, param_names, out);
                    }
                    walk_stmts(body, param_names, out);
                }
                Stmt::ForOf { iter, body, .. } | Stmt::ForIn { iter, body, .. } => {
                    walk_expr(iter, param_names, out);
                    walk_stmts(body, param_names, out);
                }
                Stmt::Try {
                    block,
                    handler,
                    finalizer,
                    ..
                } => {
                    walk_stmts(block, param_names, out);
                    if let Some(h) = handler {
                        walk_stmts(h, param_names, out);
                    }
                    if let Some(f) = finalizer {
                        walk_stmts(f, param_names, out);
                    }
                }
                Stmt::Switch { disc, cases, .. } => {
                    walk_expr(disc, param_names, out);
                    for (c, b) in cases {
                        if let Some(c) = c {
                            walk_expr(c, param_names, out);
                        }
                        walk_stmts(b, param_names, out);
                    }
                }
                Stmt::Labeled(_, inner, _) => walk_stmts(std::slice::from_ref(inner), param_names, out),
                _ => {}
            }
        }
    }

    let mut out = Vec::new();
    walk_stmts(&module.body, param_names, &mut out);
    out
}

/// Converts a dynamic `app::Route` into a `kind_url` pattern (e.g. `/blog/:slug` or `/docs/:path`).
fn route_to_url_pattern(
    route: &app::Route,
    param_fields: &indexmap::IndexMap<String, String>,
    coll: &crate::schema::Collection,
) -> String {
    let mut out = String::new();
    for seg in &route.segments {
        out.push('/');
        match seg {
            app::Segment::Literal(l) => out.push_str(l),
            app::Segment::Param(p) => {
                out.push(':');
                if let Some(field) = param_fields.get(p) {
                    out.push_str(field);
                } else if matches!(p.as_str(), "id" | "slug" | "year" | "month" | "day") || coll.columns.contains_key(p)
                {
                    out.push_str(p);
                } else if coll.slug.is_some() {
                    out.push_str("slug");
                } else {
                    out.push_str("id");
                }
            }
            app::Segment::CatchAll(_) | app::Segment::OptionalCatchAll(_) => {
                out.push_str(":path");
            }
        }
    }
    out
}

/// Binds each kind's canonical URL from `sp/app/` dynamic pages (or explicit `export const canonical`).
fn bind_canonical_routes(
    program: &loader::Program,
    files: &indexmap::IndexMap<String, AppFile>,
    ext: &mut extract::Extracted,
) -> Result<(), Diag> {
    struct Candidate {
        file: String,
        pattern: String,
        explicit: bool,
        span: Span,
    }
    let mut per_kind: indexmap::IndexMap<String, Vec<Candidate>> = indexmap::IndexMap::new();

    for route in &program.app.routes {
        if route.kind != RouteKind::Page {
            continue;
        }
        let Some(file) = files.get(&route.file) else { continue };
        let Some(module_idx) = app_module(program, &route.file) else {
            continue;
        };
        let span = at(program, module_idx);
        let param_names: Vec<String> = route
            .segments
            .iter()
            .filter_map(|s| match s {
                app::Segment::Param(n) | app::Segment::CatchAll(n) | app::Segment::OptionalCatchAll(n) => {
                    Some(n.clone())
                }
                app::Segment::Literal(_) => None,
            })
            .collect();
        if param_names.is_empty() {
            if let Some(Some(kind_key)) = &file.canonical {
                return Err(Diag::new(
                    export_at(program, module_idx, "canonical"),
                    format!("`canonical = \"{kind_key}\"` needs a dynamic route segment like `[slug]` or `[...path]`"),
                ));
            }
            continue;
        }
        match &file.canonical {
            Some(None) => continue, // `export const canonical = false`
            Some(Some(kind_key)) => {
                let cspan = export_at(program, module_idx, "canonical");
                ext.schema.ensure_builtin(kind_key);
                let Some(table) = ext.schema.by_key(kind_key).map(|c| c.table.clone()) else {
                    return Err(Diag::new(
                        cspan,
                        format!("`canonical = \"{kind_key}\"` names no collection, taxonomy, or built-in kind"),
                    ));
                };
                let inferred = infer_route_kinds(&program.modules[module_idx], &param_names);
                let fields = inferred
                    .into_iter()
                    .find(|(k, _)| k == kind_key)
                    .map(|(_, m)| m)
                    .unwrap_or_default();
                let pattern = route_to_url_pattern(route, &fields, &ext.schema.collections[&table]);
                check_kind_url(&ext.schema, &table, &pattern, cspan)?;
                per_kind.entry(table).or_default().push(Candidate {
                    file: route.file.clone(),
                    pattern,
                    explicit: true,
                    span: cspan,
                });
            }
            None => {
                let inferred = infer_route_kinds(&program.modules[module_idx], &param_names);
                // Only auto-bind when the page unambiguously loads a single kind by route param.
                let matched: Vec<(String, indexmap::IndexMap<String, String>)> = inferred
                    .into_iter()
                    .filter(|(k, _)| {
                        ext.schema.ensure_builtin(k);
                        ext.schema
                            .by_key(k)
                            .is_some_and(|c| c.editor || c.taxonomy.is_some() || c.commerce.is_some())
                    })
                    .collect();
                if matched.len() == 1 {
                    let (kind_key, fields) = &matched[0];
                    let table = ext.schema.by_key(kind_key).unwrap().table.clone();
                    let pattern = route_to_url_pattern(route, fields, &ext.schema.collections[&table]);
                    // Auto-inference silently skips patterns that aren't valid canonical URLs (e.g. non-identifying params).
                    if check_kind_url(&ext.schema, &table, &pattern, span).is_ok() {
                        per_kind.entry(table).or_default().push(Candidate {
                            file: route.file.clone(),
                            pattern,
                            explicit: false,
                            span,
                        });
                    }
                }
            }
        }
    }

    for (table, candidates) in per_kind {
        if ext.schema.collections[&table].url.is_some() {
            continue; // Already set via `permalinks`.
        }
        let explicit: Vec<&Candidate> = candidates.iter().filter(|c| c.explicit).collect();
        let chosen = if explicit.len() == 1 {
            explicit[0]
        } else if explicit.len() > 1 {
            let key = &ext.schema.collections[&table].key;
            let list = explicit.iter().map(|c| c.file.as_str()).collect::<Vec<_>>().join(", ");
            return Err(Diag::new(
                explicit[1].span,
                format!("multiple pages set `canonical = \"{key}\"` ({list})"),
            )
            .help("keep `export const canonical` on the single canonical page for this kind"));
        } else if candidates.len() == 1 {
            &candidates[0]
        } else {
            let key = &ext.schema.collections[&table].key;
            let list = candidates
                .iter()
                .map(|c| c.file.as_str())
                .collect::<Vec<_>>()
                .join(", ");
            return Err(Diag::new(
                candidates[1].span,
                format!("multiple pages load `{key}` ({list}), so its canonical URL is ambiguous"),
            )
            .help(format!(
                "add `export const canonical = \"{key}\"` on the canonical page, or `export const canonical = false` on the others"
            )));
        };
        ext.schema.collections.get_mut(&table).unwrap().url = Some(chosen.pattern.clone());
    }
    Ok(())
}

/// Use the same typed metadata and ordering as explicit frontend entries.
/// The generated module is a normal compiler input, so it travels in captured builds.
fn browser_metadata(
    ev: &mut eval::Evaluator,
    module: usize,
    names: &[String],
    span: Span,
) -> Result<Vec<serde_json::Value>, Diag> {
    let exports = ev.run_module(module)?;
    let Some(Value::Object(entries)) = exports.get("frontend") else {
        return Err(Diag::new(span, "missing generated frontend entries"));
    };
    let entries = entries.borrow();
    names
        .iter()
        .map(|name| {
            let missing = || {
                Diag::new(span, format!("missing browser entry {name}")).help("Rebuild the project's browser assets.")
            };
            let Some(value @ Value::Object(_)) = entries.get(name) else {
                return Err(missing());
            };
            let metadata = metadata_literal(value, span)?;
            if !metadata["scripts"]
                .as_array()
                .is_some_and(|scripts| !scripts.is_empty())
            {
                return Err(missing());
            }
            Ok(metadata)
        })
        .collect()
}

pub(super) fn register(
    program: &loader::Program,
    ev: &mut eval::Evaluator,
    ext: &mut extract::Extracted,
    blocks: &[super::BlockRoot],
    diagnostics: &mut Vec<Diag>,
) {
    if ext.schema.wordpress_urls {
        diagnostics.extend(program.app.shadows.iter().cloned());
    }
    // Markdown-only routes have no TypeScript module. A layout alone can wrap native Pages.
    if program.app.routes.is_empty() && program.app.files.is_empty() {
        return;
    }
    let mut files = indexmap::IndexMap::new();
    // Explicit route ids (`export const route = { id }`), by route file.
    let mut ids: indexmap::IndexMap<String, (String, Span)> = indexmap::IndexMap::new();
    for (path, module) in &program.app_files {
        let span = at(program, *module);
        let Some(exports) = super::run_module(ev, *module, diagnostics) else {
            files.insert(path.clone(), AppFile::default());
            continue;
        };
        super::drain_eval(ev, diagnostics);
        let allowed = app::allowed_exports(path);
        for (name, value) in &exports {
            // The blank block template already rendered the layout without theme chrome.
            if name == "template"
                && matches!(path.rsplit('/').next(), Some("page.tsx" | "layout.tsx"))
                && matches!(value, Value::Str(slug) if slug.as_ref() == "blank")
            {
                ext.hints.push(format!(
                    "{path}: remove `export const template = \"blank\"`. React layouts already render directly."
                ));
                continue;
            }
            if !allowed.contains(&name.as_str()) {
                let help = if name == "guard" {
                    "rename `export const guard` to `export const access`".to_string()
                } else if name == "template" {
                    "move the template’s header and footer into layout.tsx, then remove `export const template`"
                        .to_string()
                } else if name.chars().next().is_some_and(|c| c.is_ascii_uppercase()) && !path.ends_with("route.ts") {
                    "move components into sp/components/ (or a `_private` folder) and import them".to_string()
                } else {
                    format!(
                        "{path} exports only {}; move helpers into a module it imports",
                        allowed.join(", ")
                    )
                };
                let msg = if name == "guard" {
                    format!("{path}: `export const guard` is now `export const access`")
                } else if name == "template" {
                    format!("{path}: `export const template` was removed")
                } else {
                    format!("{path} can't export `{name}`")
                };
                diagnostics.push(Diag::new(span, msg).help(help).phase(crate::diag::Code::Schema));
            }
        }
        let stem = stem(path);
        if path == "app/proxy.ts" {
            if let Err(d) = register_proxy(program, *module, &exports, ext) {
                diagnostics.push(d.phase(crate::diag::Code::Schema));
            }
            continue;
        }
        let mut file = AppFile::default();
        if let Some(entries) = program.browser_imports.routes.get(module)
            && let Some(frontend) = program.browser_imports.metadata
        {
            match browser_metadata(ev, frontend, entries, span) {
                Ok(metadata) => file.browser = metadata,
                Err(d) => diagnostics.push(d.phase(crate::diag::Code::Schema)),
            }
        }
        if app::is_image_template(path)
            && let Some(value) = exports.get("maxAge")
        {
            let span = export_at(program, *module, "maxAge");
            match value {
                Value::Num(n) if n.is_finite() && n.fract() == 0.0 && *n >= 1.0 && *n <= 86400.0 => {
                    file.image_max_age = Some(*n as u32);
                }
                _ => diagnostics.push(
                    Diag::new(
                        span,
                        "`maxAge` must be an integer number of seconds between 1 and 86400",
                    )
                    .help("write `export const maxAge = 3600;` to cache an external card for one hour")
                    .phase(crate::diag::Code::Schema),
                ),
            }
        }
        let handler = path.ends_with("route.ts");
        if let Some(v) = exports.get("route") {
            let span = export_at(program, *module, "route");
            match route_id(v, span) {
                Ok(id) => {
                    if let Some((other, _)) = ids.iter().find(|(_, (i, _))| *i == id) {
                        diagnostics.push(
                            Diag::new(span, format!("route id `{id}` is already {other}'s"))
                                .help("give each page its own id; an id keeps the page's WordPress Page when the file moves")
                                .phase(crate::diag::Code::Schema),
                        );
                    } else {
                        ids.insert(path.clone(), (id, span));
                    }
                }
                Err(d) => diagnostics.push(d.phase(crate::diag::Code::Schema)),
            }
        }
        match exports.get("default") {
            Some(Value::Closure(c)) if !handler => {
                file.component = Some(String::new());
                ext.roots.push(Root {
                    closure: c.clone(),
                    slot: Slot::AppPage { file: path.clone() },
                    name: format!("{stem}__default"),
                    plugin: None,
                });
            }
            Some(other) if !handler => {
                diagnostics.push(
                    Diag::new(
                        span,
                        format!("{path}'s default export is {}, not a component", other.describe()),
                    )
                    .help("write `export default function Page(props) { return <main>…</main>; }`")
                    .phase(crate::diag::Code::Schema),
                );
            }
            None if !handler => {
                diagnostics.push(
                    Diag::new(span, format!("{path} needs a default-exported component"))
                        .help("write `export default function Page() { return <main>…</main>; }`")
                        .phase(crate::diag::Code::Schema),
                );
            }
            _ => {}
        }
        if let Some(meta) = exports.get("metadata") {
            let span = export_at(program, *module, "metadata");
            match meta {
                Value::Closure(c) => {
                    file.metadata = Some(serde_json::Value::Null);
                    ext.roots.push(Root {
                        closure: c.clone(),
                        slot: Slot::AppMetadata { file: path.clone() },
                        name: format!("{stem}__metadata"),
                        plugin: None,
                    });
                }
                Value::Object(_) => match metadata_literal(meta, span) {
                    Ok(m) => file.metadata = Some(m),
                    Err(d) => diagnostics.push(d.phase(crate::diag::Code::Schema)),
                },
                other => {
                    diagnostics.push(
                        Diag::new(span, format!("`metadata` is {}, not an object", other.describe()))
                            .help("export `const metadata = { title: \"…\" }`, or a function of the page props")
                            .phase(crate::diag::Code::Schema),
                    );
                }
            }
        }
        if let Some(search) = exports.get("search") {
            match search_fields(search, span, ev) {
                Ok(fields) => file.search = Some(fields),
                Err(d) => diagnostics.push(d.phase(crate::diag::Code::Schema)),
            }
        }
        match exports.get("prerender") {
            None | Some(Value::Undef) => {}
            Some(Value::Bool(b)) => file.prerender = Some(*b),
            Some(other) => {
                diagnostics.push(
                    Diag::new(span, format!("`prerender` is {}, not true or false", other.describe()))
                        .help("write `export const prerender = true` to prebuild the page, or `false` to render it per request")
                        .phase(crate::diag::Code::Schema),
                );
            }
        }
        match exports.get("revalidate") {
            None | Some(Value::Undef | Value::Bool(false)) => {}
            Some(Value::Num(n)) if n.fract() == 0.0 && *n >= 0.0 => {
                file.revalidate = Some(*n as u32);
            }
            Some(other) => {
                diagnostics.push(
                    Diag::new(
                        export_at(program, *module, "revalidate"),
                        format!("`revalidate` is {}, not a whole number of seconds", other.describe()),
                    )
                    .help("write `export const revalidate = 60` so shared caches keep the page for a minute at most")
                    .phase(crate::diag::Code::Schema),
                );
            }
        }
        if path.ends_with("page.tsx") {
            match exports.get("editable") {
                None | Some(Value::Undef) => {}
                Some(Value::Bool(b)) => file.editable = Some(*b),
                Some(other) => {
                    diagnostics.push(
                        Diag::new(
                            export_at(program, *module, "editable"),
                            format!("`editable` is {}, not true or false", other.describe()),
                        )
                        .help("write `export const editable = true` to let people edit the page's text in WordPress, or omit it")
                        .phase(crate::diag::Code::Schema),
                    );
                }
            }
        }
        if path.ends_with("layout.tsx") {
            match exports.get("pageLayout") {
                None | Some(Value::Undef) => {}
                Some(Value::Bool(b)) => {
                    if *b && layout_has_dynamic_segment(path) {
                        diagnostics.push(
                            Diag::new(
                                export_at(program, *module, "pageLayout"),
                                format!("{path} can't export `pageLayout = true` inside a dynamic folder"),
                            )
                            .help("place `export const pageLayout = true` on a static or route-group layout such as `sp/app/(site)/layout.tsx`")
                            .phase(crate::diag::Code::Schema),
                        );
                    } else {
                        file.page_layout = *b;
                    }
                }
                Some(other) => {
                    diagnostics.push(
                        Diag::new(
                            export_at(program, *module, "pageLayout"),
                            format!("`pageLayout` is {}, not true or false", other.describe()),
                        )
                        .help("write `export const pageLayout = true` to wrap native WordPress pages in this layout")
                        .phase(crate::diag::Code::Schema),
                    );
                }
            }
        }
        match exports.get("kept") {
            None | Some(Value::Undef) => {}
            Some(kept) => {
                let part = |name: &str| match kept {
                    Value::Object(o) => match o.borrow().get(name) {
                        Some(Value::Closure(c)) => Some(c.clone()),
                        _ => None,
                    },
                    _ => None,
                };
                let built = match kept {
                    Value::Object(o) => match o.borrow().get("built") {
                        Some(Value::Num(n)) => Some(*n as u64),
                        _ => None,
                    },
                    _ => None,
                };
                if let (Some(built), Some(until), Some(load)) = (built, part("until"), part("load")) {
                    file.kept = Some(crate::schema::Kept {
                        built,
                        ..Default::default()
                    });
                    for (closure, part) in [(until, KeptPart::Until), (load, KeptPart::Load)] {
                        ext.roots.push(Root {
                            closure,
                            slot: Slot::AppKept {
                                file: path.clone(),
                                part,
                            },
                            name: format!("{stem}__kept_{}", part.name()),
                            plugin: None,
                        });
                    }
                } else {
                    diagnostics.push(
                        Diag::new(
                            export_at(program, *module, "kept"),
                            "`kept` needs `built`, a number, and two functions, `until` and `load`",
                        )
                        .help("data/build.mjs writes it for an imported getStaticProps; run the build again")
                        .phase(crate::diag::Code::Schema),
                    );
                }
            }
        }
        match exports.get("staticParams") {
            None | Some(Value::Undef) => {}
            Some(Value::Closure(c)) => {
                file.static_params = Some(String::new());
                ext.roots.push(Root {
                    closure: c.clone(),
                    slot: Slot::AppStaticParams { file: path.clone() },
                    name: format!("{stem}__static_params"),
                    plugin: None,
                });
            }
            Some(other) => {
                diagnostics.push(
                    Diag::new(span, format!("`staticParams` is {}, not a function", other.describe()))
                        .help("write `export async function staticParams() { return [{ slug: \"hello\" }]; }`")
                        .phase(crate::diag::Code::Schema),
                );
            }
        }
        for method in app::METHODS.iter().filter(|method| allowed.contains(method)) {
            match exports.get(*method) {
                Some(Value::Closure(c)) => {
                    file.methods.insert(method.to_string(), String::new());
                    ext.roots.push(Root {
                        closure: c.clone(),
                        slot: Slot::AppHandler {
                            file: path.clone(),
                            method: method.to_string(),
                        },
                        name: format!("{stem}__{}", method.to_ascii_lowercase()),
                        plugin: None,
                    });
                }
                Some(other) => {
                    diagnostics.push(
                        Diag::new(span, format!("`{method}` is {}, not a handler", other.describe()))
                            .help(format!(
                                "write `export async function {method}(req) {{ return {{ status: 200, body: \"…\" }}; }}`"
                            ))
                            .phase(crate::diag::Code::Schema),
                    );
                }
                None => {}
            }
        }
        if handler && file.methods.is_empty() {
            diagnostics.push(
                Diag::new(span, format!("{path} exports no HTTP handler"))
                    .help("export `GET`, `POST`, `PUT`, `PATCH`, `DELETE` or `OPTIONS`")
                    .phase(crate::diag::Code::Schema),
            );
        }
        match exports.get("canonical") {
            None | Some(Value::Undef) => {}
            Some(Value::Bool(false)) => file.canonical = Some(None),
            Some(Value::Str(s)) => file.canonical = Some(Some(s.to_string())),
            Some(other) => {
                diagnostics.push(
                    Diag::new(
                        export_at(program, *module, "canonical"),
                        format!("`canonical` is {}, not a collection name or false", other.describe()),
                    )
                    .help("write `export const canonical = \"posts\"` to claim a kind's canonical URL, or `export const canonical = false` to opt out")
                    .phase(crate::diag::Code::Schema),
                );
            }
        }
        // A signed webhook proves its sender with an HMAC over the raw body and runs as the system.
        if let Some(signature) = exports.get("signature") {
            let span = export_at(program, *module, "signature");
            if file.methods.is_empty() {
                diagnostics.push(
                    Diag::new(span, format!("{path} exports `signature` but no HTTP handler"))
                        .help(
                            "a signature authenticates HTTP handlers such as `POST`; use `access` for the page itself",
                        )
                        .phase(crate::diag::Code::Schema),
                );
            } else {
                match extract::signature_config(signature, span) {
                    Ok(sig) => file.signature = Some(sig),
                    Err(d) => diagnostics.push(d.phase(crate::diag::Code::Schema)),
                }
            }
        }
        if let Some(value) = exports.get("access") {
            if let Err(d) = register_guard(
                path,
                export_at(program, *module, "access"),
                value,
                handler,
                &mut file,
                &mut ext.roots,
            ) {
                diagnostics.push(d.phase(crate::diag::Code::Schema));
            }
        } else if !file.methods.is_empty() && file.signature.is_none() && !exports.contains_key("guard") {
            diagnostics.push(
                Diag::new(span, format!("{path} has HTTP handlers but no `access`"))
                    .help("say who may call them: `export const access = \"anyone\"` (or a role), or `export const signature = { secret: env(\"…\"), header, scheme }` for a signed webhook")
                    .phase(crate::diag::Code::Schema),
            );
        }
        files.insert(path.clone(), file);
    }
    let canonical_bound = match bind_canonical_routes(program, &files, ext) {
        Ok(()) => true,
        Err(d) => {
            diagnostics.push(d.phase(crate::diag::Code::Schema));
            false
        }
    };
    if ext.schema.has_native_posts() {
        for route in &program.app.routes {
            if let Some(app::Segment::Literal(first)) = route.segments.first()
                && crate::kind_url::is_app_reserved(first, true)
                && !crate::kind_url::is_app_reserved(first, false)
            {
                let span = app_module(program, &route.file).map_or(Span::NONE, |m| at(program, m));
                diagnostics.push(
                    Diag::new(
                        span,
                        format!(
                            "{} would shadow /{first}, which WordPress serves for native posts",
                            program.layout.rel(&route.file)
                        ),
                    )
                    .help("rename the folder, or remove the native posts collection to serve /feed yourself")
                    .phase(crate::diag::Code::Schema),
                );
            }
        }
    }
    let kinds: Vec<(String, String)> = ext
        .schema
        .collections
        .iter()
        .filter_map(|(name, c)| c.url.clone().map(|u| (name.clone(), u)))
        .collect();
    // A page's stylesheets: what its layouts (root first) and the page itself import, plus any
    // block components a Markdown `page.md` names statically. Dynamic content blocks attach their
    // stylesheets at render time via `Content\Blocks`.
    // Which pages serve a kind depends on every kind's `url`, unknown when binding failed.
    if let Err(d) = prebuilt(
        program,
        &files,
        canonical_bound.then_some(&kinds[..]),
        ext.schema.output,
    ) {
        diagnostics.push(d.phase(crate::diag::Code::Schema));
    }
    let output = ext.schema.output;
    let route = |r: &app::Route| {
        let page_blocks: Vec<usize> = program
            .page_sources
            .get(&r.file)
            .map(|text| {
                let tags = crate::content_blocks::markdown_tags(text);
                blocks
                    .iter()
                    .filter(|block| tags.contains(block.tag.as_str()))
                    .map(|block| block.module)
                    .collect()
            })
            .unwrap_or_default();
        let roots: Vec<usize> = r
            .layouts
            .iter()
            .chain((r.kind == RouteKind::Page).then_some(&r.file))
            .filter_map(|f| app_module(program, f))
            .chain(page_blocks)
            .collect();
        let (styles, preloads) = crate::assets::styles_and_preloads(program, &roots);
        AppRoute {
            plan: None,
            prerender: r.kind == RouteKind::Page
                && files.get(&r.file).map_or(output == Output::Static, |f| {
                    f.prerender.unwrap_or(output == Output::Static)
                }),
            chosen: false,
            styles,
            preloads,
            id: ids.get(&r.file).map(|(id, _)| id.clone()).unwrap_or_else(|| r.id()),
            explicit_id: ids.get(&r.file).map(|(_, span)| *span),
            pattern: r.pattern(),
            page: (r.kind == RouteKind::Page).then(|| r.file.clone()),
            handler: (r.kind == RouteKind::Handler).then(|| r.file.clone()),
            layouts: r.layouts.clone(),
            error: r.error.clone(),
            kind: (r.kind == RouteKind::Page)
                .then(|| {
                    kinds
                        .iter()
                        .find_map(|(k, u)| app::serves_kind_url(r, u).map(|b| (k.clone(), b)))
                })
                .flatten(),
            editable_tsx: false,
        }
    };
    for asset in program.assets.values() {
        if asset.emits_file() && !asset.file.starts_with('/') {
            ext.schema.assets.insert(asset.file.clone(), asset.bytes.clone());
            if let Some(meta) = &asset.meta {
                ext.schema.assets_meta.insert(asset.file.clone(), meta.clone());
            }
        }
    }
    let chosen_page_layouts: Vec<&str> = files
        .iter()
        .filter_map(|(path, f)| f.page_layout.then_some(path.as_str()))
        .collect();
    if chosen_page_layouts.len() > 1 {
        let second = chosen_page_layouts[1];
        let span = app_module(program, second).map_or(Span::NONE, |m| export_at(program, m, "pageLayout"));
        diagnostics.push(
            Diag::new(
                span,
                format!(
                    "only one layout may export `pageLayout = true` (already set on {})",
                    chosen_page_layouts[0]
                ),
            )
            .help("keep `export const pageLayout = true` on a single layout")
            .phase(crate::diag::Code::Schema),
        );
    }
    let page_layout_target = chosen_page_layouts
        .first()
        .copied()
        .or_else(|| files.contains_key("app/layout.tsx").then_some("app/layout.tsx"));
    let page_layout = page_layout_target.map(|target| {
        let layouts = layout_chain(target, &files);
        let roots: Vec<usize> = layouts.iter().filter_map(|f| app_module(program, f)).collect();
        let (styles, preloads) = crate::assets::styles_and_preloads(program, &roots);
        crate::schema::AppPageLayout {
            styles,
            preloads,
            error: nearest_error(target, &files),
            layouts,
            plan: None,
        }
    });
    let mut routes: Vec<AppRoute> = program.app.routes.iter().map(route).collect();
    let mut editable_tsx = indexmap::IndexMap::new();
    for (r, discovered) in routes.iter_mut().zip(&program.app.routes) {
        if r.prerender
            || r.kind.is_some()
            || !discovered
                .segments
                .iter()
                .all(|s| matches!(s, app::Segment::Literal(_)))
        {
            continue;
        }
        let Some(page_file) = r.page.as_ref().filter(|f| f.ends_with(".tsx")) else {
            continue;
        };
        // A guarded page must never expose an editor or a source export.
        if files
            .get(page_file)
            .is_some_and(|f| f.editable == Some(false) || f.kept.is_some())
            || r.layouts
                .iter()
                .chain([page_file])
                .any(|file| files.get(file).is_some_and(|f| f.guard.is_some()))
        {
            continue;
        }
        let Some(module) = app_module(program, page_file).map(|id| &program.modules[id]) else {
            continue;
        };
        if module.is_browser_component() {
            continue;
        }
        let Some(source) = crate::diag::file_source(module.file) else {
            continue;
        };
        let extracted = crate::editable_tsx::extract_source(&source);
        // A page that doesn't opt in has no editor. Edits saved when pages were editable by default
        // still show, until a sync brings them into its code.
        let open = files.get(page_file).is_some_and(|f| f.editable == Some(true));
        // Whether the page has any text to edit is known once its components have compiled.
        r.editable_tsx = open;
        editable_tsx.insert(
            r.id.clone(),
            crate::editable_tsx::EditableTsxPage {
                file_id: module.file,
                route: r.id.clone(),
                file: page_file.clone(),
                path: r.pattern.clone(),
                source_hash: extracted.source_hash,
                fields: extracted.fields,
                components: Default::default(),
                open,
            },
        );
    }
    for r in &routes {
        if !r.editable_tsx
            && let Some(file) = &r.page
            && files.get(file).is_some_and(|f| f.editable == Some(true))
        {
            ext.hints.push(format!(
                "{file} sets `editable = true`, but the editor can't open it: it needs a fixed path, no access rule, and a server-rendered page that isn't prebuilt"
            ));
        }
    }
    let editable_components = component_text(program, &editable_tsx);
    let app = crate::schema::App {
        image_revision: None,
        kept_revision: None,
        routes,
        not_found: program.app.not_found.as_ref().map(route),
        not_found_in: program
            .not_found_groups()
            .iter()
            .map(|(layout, found)| (layout.clone(), route(found)))
            .collect(),
        login: program.app.login.as_ref().map(route),
        page_layout,
        files,
        content: indexmap::IndexMap::new(),
        editable_tsx,
        editable_components,
    };
    // A native WordPress page can be the only consumer of a layout or error boundary.
    let used = app.layout_files();
    for (file, module) in &program.app_files {
        if (file.ends_with("/layout.tsx") || file.ends_with("/error.tsx")) && !used.contains(file.as_str()) {
            diagnostics.push(
                Diag::new(at(program, *module), format!("{file} wraps no page"))
                    .help("add a page.tsx below it, select a layout for WordPress pages with pageLayout, or remove the file")
                    .phase(crate::diag::Code::Import),
            );
        }
    }
    ext.schema.app = Some(app);
}

/// The text of every server component file the editable pages import, and where the app reads it.
fn component_text(
    program: &loader::Program,
    pages: &indexmap::IndexMap<String, crate::editable_tsx::EditableTsxPage>,
) -> crate::editable_tsx::components::Components {
    use crate::editable_tsx::components::Components;
    let root = program.layout.root_path(&program.root);
    let mut imports: std::collections::HashMap<usize, Vec<usize>> = std::collections::HashMap::new();
    for ((from, _), to) in &program.resolved {
        imports.entry(*from).or_default().push(*to);
    }
    let mut pending: Vec<usize> = pages
        .values()
        .filter(|page| page.open)
        .filter_map(|page| app_module(program, &page.file))
        .collect();
    let mut seen = std::collections::HashSet::new();
    while let Some(id) = pending.pop() {
        let module = &program.modules[id];
        if !seen.insert(id) || module.is_browser_component() {
            continue;
        }
        pending.extend(imports.get(&id).into_iter().flatten().copied());
    }
    let mut components = Components::default();
    if seen.is_empty() {
        return components;
    }
    for module in &program.modules {
        let imports = imports.remove(&module.id).unwrap_or_default();
        let source = crate::diag::file_source(module.file).filter(|_| !module.dynamic);
        let Some(source) = source else {
            components.add_script(module.id, imports);
            continue;
        };
        let file = module.path.strip_prefix(&root).ok();
        let file = file.map(|file| file.to_string_lossy().replace('\\', "/"));
        components.add(
            (module.id, module.file),
            &module.path.to_string_lossy(),
            file.as_deref().filter(|_| !module.is_browser_component()),
            &source,
            imports,
            seen.contains(&module.id),
        );
    }
    components.finish(program.app_files.iter().cloned());
    components
}

/// WordPress functions whose answer depends on who is asking: a prebuilt page is one file for every
/// visitor, so a page that calls one (or imports a module that does) can't be prebuilt.
const VIEWER_FUNCTIONS: &[&str] = &["is_user_logged_in", "current_user_can", "get_current_user_id"];

/// Refuses a prebuilt page whose modules ask WordPress who the visitor is, at the call. Reads through
/// `db` are bound to the visitor and need no check: the build renders as a signed-out visitor.
pub fn viewer_calls(
    program: &loader::Program,
    app: &crate::schema::App,
    uses: &[crate::compile::WordPressUse],
) -> Result<(), Diag> {
    // Each module's imports, built once for every prebuilt route's walk.
    let mut imports: std::collections::HashMap<usize, Vec<usize>> = std::collections::HashMap::new();
    for ((from, _), to) in &program.resolved {
        imports.entry(*from).or_default().push(*to);
    }
    for route in app.routes.iter().filter(|r| r.prerender) {
        let mut seen = std::collections::BTreeSet::new();
        let mut stack: Vec<usize> = route
            .layouts
            .iter()
            .chain(route.page.as_ref())
            .filter_map(|f| app_module(program, f))
            .collect();
        while let Some(m) = stack.pop() {
            if seen.insert(m) {
                stack.extend(imports.get(&m).into_iter().flatten().copied());
            }
        }
        let files: std::collections::BTreeSet<u32> = seen.iter().map(|m| program.modules[*m].file).collect();
        if let Some(call) = uses.iter().find(|u| {
            u.kind == crate::compile::WordPressKind::Function
                && VIEWER_FUNCTIONS.contains(&u.name.as_str())
                && files.contains(&u.span.file)
        }) {
            let page = route.page.as_deref().unwrap_or(&route.id);
            return Err(Diag::new(call.span, format!("{page} is prebuilt, and `{}` asks who the visitor is", call.name))
                .help("a prebuilt page is the same file for every visitor: move this into a client component or a page that renders per request (`export const prerender = false`, with `output: \"server\"`)"));
        }
    }
    Ok(())
}

/// Which pages are prebuilt, checked against what a prebuilt page can be
/// (docs/decisions/2026-11-13-static-output.md): an anonymous visitor's render with nothing from the
/// request, at a URL the build can list. Each refusal names the page and the fix.
fn prebuilt(
    program: &loader::Program,
    files: &indexmap::IndexMap<String, AppFile>,
    // Each kind and its `url`; `None` when canonical binding failed, which skips the checks that
    // ask whether a page serves a kind.
    kinds: Option<&[(String, String)]>,
    output: Output,
) -> Result<(), Diag> {
    let span = |file: &str| app_module(program, file).map_or(Span::NONE, |m| at(program, m));
    for route in &program.app.routes {
        if route.kind != RouteKind::Page {
            continue;
        }
        let path = &route.file;
        // `page.md`: a WordPress Page the site owns, prebuilt with the rest in a static site.
        let Some(file) = files.get(path) else { continue };
        let at = span(path);
        if output == Output::Static && file.prerender == Some(false) {
            return Err(Diag::new(at, format!("{path} says `prerender = false`, and `output: \"static\"` prebuilds every page"))
                .help("remove `export const prerender = false`, or set `output: \"server\"` in spacepress.config.ts to render pages per request"));
        }
        let dynamic = route.segments.iter().any(|s| !matches!(s, app::Segment::Literal(_)));
        let serves_kind = kinds.map(|kinds| kinds.iter().any(|(_, url)| app::serves_kind_url(route, url).is_some()));
        let prerender = file.prerender.unwrap_or(output == Output::Static);
        if file.static_params.is_some() {
            if !dynamic {
                return Err(Diag::new(
                    at,
                    format!("{path} exports `staticParams`, and its URL has no parameter"),
                )
                .help("staticParams lists the values of a `[name]` folder; remove it from a page at one URL"));
            }
            if serves_kind == Some(true) {
                return Err(Diag::new(at, format!("{path} exports `staticParams`, and it serves a kind's `url`"))
                    .help("a page that serves a kind's url is prebuilt for every published item of that kind; remove staticParams"));
            }
        }
        if !prerender {
            continue;
        }
        let why = if output == Output::Static && file.prerender.is_none() {
            "`output: \"static\"` prebuilds every page"
        } else {
            "it says `prerender = true`"
        };
        let fix = if output == Output::Static {
            "set `output: \"server\"` in spacepress.config.ts and `export const prerender = false` here to render it per request"
        } else {
            "remove `export const prerender = true` to render it per request"
        };
        if dynamic && serves_kind == Some(false) && file.static_params.is_none() {
            return Err(Diag::new(at, format!("{path} is prebuilt ({why}), and nothing lists its URLs"))
                .help(format!("export `async function staticParams() {{ return [{{ {}: \"…\" }}]; }}` with one entry per page to build, or {fix}", app::params_of(path).first().map(|(n, _)| n.as_str()).unwrap_or("slug"))));
        }
        if let Some(name) = [(file.revalidate.is_some(), "revalidate"), (file.kept.is_some(), "kept")]
            .iter()
            .find_map(|(has, name)| has.then_some(*name))
        {
            return Err(Diag::new(
                at,
                format!("{path} is prebuilt ({why}), and it exports `{name}`"),
            )
            .help(format!(
                "a prebuilt page is a file that changes when the site writes it again: remove `export const {name}`, or {fix}"
            )));
        }
        if file.search.is_some() {
            return Err(
                Diag::new(at, format!("{path} is prebuilt ({why}), and it reads `search`")).help(format!(
                    "a prebuilt page is one file with no query string: remove `export const search`, or {fix}"
                )),
            );
        }
        if !file.methods.is_empty() && output == Output::Static {
            return Err(Diag::new(
                at,
                format!("{path} has HTTP handlers, and a static site has no server to answer them"),
            )
            .help("move the handler into an action the page's client component calls, or set `output: \"server\"`"));
        }
        if file.guard.is_some() {
            return Err(
                Diag::new(at, format!("{path} is prebuilt ({why}), and it has a read access rule"))
                    .help(format!("a prebuilt page is the same file for every visitor; {fix}")),
            );
        }
        if let Some(layout) = route
            .layouts
            .iter()
            .find(|l| files.get(*l).is_some_and(|f| f.guard.is_some()))
        {
            return Err(Diag::new(at, format!("{path} is prebuilt ({why}), and {layout} guards it"))
                .help(format!("a prebuilt page is the same file for every visitor: move the page out of the guarded section, or {fix}")));
        }
    }
    Ok(())
}

/// A literal `metadata` object, checked: strings for `title`, `description`, `canonical`, and a
/// layout's `title: { default, template }`; `robots: { index, follow }` booleans;
/// `openGraph: { title, description, image, type }` and `twitter: { card }` strings; `links`, a
/// list of `{ rel, href, type?, hreflang?, title?, sizes?, as?, crossorigin? }` for the head;
/// `jsonLd`, JSON-LD documents; and `scripts`, script modules or classic scripts the page loads.
const HELP: &str = "metadata takes title, description, lang, canonical, robots: { index, follow, maxImagePreview }, ogImage, openGraph, twitter, viewport, themeColor, links, jsonLd, scripts, modified, and Next.js's own fields such as keywords, authors, alternates, icons and other";
/// Fields that take several forms, as in Next.js. `spacepress check` compares them with the declaration
/// in types/spacepress/app.d.ts, and `Wp\\HeadFields` prints what is there.
const SHARED: &[&str] = &[
    "metadataBase",
    "applicationName",
    "authors",
    "generator",
    "keywords",
    "referrer",
    "colorScheme",
    "creator",
    "publisher",
    "alternates",
    "icons",
    "manifest",
    "facebook",
    "pinterest",
    "verification",
    "appleWebApp",
    "formatDetection",
    "itunes",
    "abstract",
    "appLinks",
    "archives",
    "assets",
    "bookmarks",
    "pagination",
    "category",
    "classification",
    "other",
];
/// The same in `openGraph` and `twitter`.
const SHARED_GRAPH: &[&str] = &[
    "determiner",
    "countryName",
    "ttl",
    "images",
    "videos",
    "audio",
    "emails",
    "phoneNumbers",
    "faxNumbers",
    "alternateLocale",
    "publishedTime",
    "modifiedTime",
    "expirationTime",
    "authors",
    "section",
    "tags",
    "isbn",
    "releaseDate",
    "firstName",
    "lastName",
    "username",
    "gender",
    "duration",
    "albums",
    "musicians",
    "songs",
    "creators",
    "actors",
    "directors",
    "writers",
    "series",
];
const SHARED_TWITTER: &[&str] = &["siteId", "creator", "creatorId", "images", "players", "app"];
const ROBOTS_RULES: &[&str] = &[
    "noarchive",
    "nosnippet",
    "noimageindex",
    "nocache",
    "notranslate",
    "indexifembedded",
    "nositelinkssearchbox",
    "unavailable_after",
    "max-video-preview",
    "max-snippet",
];
const MODIFIED_SHAPE: &str = "a date such as \"2026-12-04\" or \"2026-12-04T09:30:00Z\"";
const OPEN_GRAPH: &[&str] = &[
    "title",
    "description",
    "image",
    "type",
    "siteName",
    "locale",
    "imageAlt",
    "imageType",
    "video",
    "videoType",
    "url",
];
/// Open Graph's pixel sizes: whole numbers.
const OPEN_GRAPH_NUMBERS: &[&str] = &["imageWidth", "imageHeight", "videoWidth", "videoHeight"];
const OPEN_GRAPH_SHAPE: &str = "{ title?, description?, image?, type?, siteName?, locale?, imageAlt?, imageType?, video?, videoType?, url? } (strings) and { imageWidth?, imageHeight?, videoWidth?, videoHeight? } (whole numbers)";
const TWITTER: &[&str] = &["card", "site", "title", "description", "image", "imageAlt"];
const TWITTER_SHAPE: &str = "{ card?, site?, title?, description?, image?, imageAlt? }, each a string";
const ROBOTS_SHAPE: &str =
    "{ index?: boolean, follow?: boolean, maxImagePreview?: \"none\" | \"standard\" | \"large\" }";
const LINK_KEYS: &[&str] = &[
    "rel",
    "href",
    "type",
    "hreflang",
    "title",
    "sizes",
    "as",
    "crossorigin",
    "media",
    "color",
    "fetchpriority",
];
const LINK_SHAPE: &str = "a list of { rel: string, href: string, type?, hreflang?, title?, sizes?, as?, crossorigin?, media?, color?, fetchpriority? }, each a string";
const META_SHAPE: &str = "a list of { name or property: string, content: string, media? }";
const SCRIPTS_SHAPE: &str = "a list of script module URLs (imported self-contained `.js?url` / `.mjs?url` assets, paths on this site such as `/playground.js` for a file in public/, or https:// URLs), or classic scripts: `{ inline: string }` (runs in <head> before the page paints; no `</script` or `<!--` in it) or `{ src: string, strategy?: \"blocking\" | \"defer\" | \"async\" }`";
const JSON_LD_SHAPE: &str = "a JSON-LD object (`{ \"@context\": \"https://schema.org\", \"@graph\": [...] }`), or a list of them, holding only strings, numbers, booleans, null, arrays and objects";
const STRATEGIES: &[&str] = &["blocking", "defer", "async"];

/** A script a page loads: a path on this site, or an https:// URL. */
fn script_src(src: &str) -> bool {
    (src.starts_with('/') && !src.starts_with("//")) || src.starts_with("https://")
}

/// A page's address: a path on this site, or an http(s) URL with a valid host. `AppRouter::page_url()`
/// is the same rule for computed metadata; tests/fixtures/page-urls.json holds both to it.
fn page_url(url: &str) -> bool {
    // WordPress's `esc_url` drops or rewrites these, and the printed URL would name another page.
    let lower = url.to_ascii_lowercase();
    if url.contains(|c: char| c.is_ascii_control() || "\"<>\\^`{}".contains(c))
        || ["%0a", "%0d", ";//"].iter().any(|part| lower.contains(part))
    {
        return false;
    }
    if let Some(path) = url.strip_prefix('/') {
        return !path.starts_with('/');
    }
    // No user name or password: the page's visitors would read them.
    lower
        .strip_prefix("https://")
        .or(lower.strip_prefix("http://"))
        .is_some_and(|rest| {
            !rest.starts_with('/')
                && !rest.split(['/', '?', '#']).next().unwrap_or_default().contains('@')
                && url::Url::parse(url).is_ok()
        })
}

fn asset_ref(file: &str) -> serde_json::Value {
    serde_json::json!({ "$spAsset": file })
}

/// A JSON-LD document as its JSON text: plain data only, so the head prints what the source wrote.
fn json_ld(v: &Value) -> Option<serde_json::Value> {
    /// `path` holds the containers being walked: one that contains itself is no JSON.
    fn plain(v: &Value, path: &mut Vec<*const ()>) -> bool {
        let id = match v {
            Value::Null | Value::Bool(_) | Value::Str(_) => return true,
            Value::Num(n) => return n.is_finite(),
            Value::Array(items) => std::rc::Rc::as_ptr(items).cast::<()>(),
            Value::Object(o) => std::rc::Rc::as_ptr(o).cast::<()>(),
            _ => return false,
        };
        if path.contains(&id) {
            return false;
        }
        path.push(id);
        let ok = match v {
            Value::Array(items) => items.borrow().iter().all(|x| plain(x, path)),
            Value::Object(o) => o.borrow().values().all(|x| matches!(x, Value::Undef) || plain(x, path)),
            _ => unreachable!(),
        };
        path.pop();
        ok
    }
    if plain(v, &mut Vec::new()) {
        eval::to_json(v).map(|json| serde_json::Value::String(json.to_string()))
    } else {
        None
    }
}

/// Plain data, with an imported asset as its address. None for a function, a cycle or a number JSON lacks.
fn plain_data(v: &Value, depth: usize) -> Option<serde_json::Value> {
    if depth > 16 {
        return None;
    }
    Some(match v {
        Value::Null => serde_json::Value::Null,
        Value::Asset(file) => asset_ref(file),
        Value::Str(_) | Value::Bool(_) => eval::to_json(v)?,
        Value::Num(n) if n.is_finite() => eval::to_json(v)?,
        Value::Array(items) => serde_json::Value::Array(
            items
                .borrow()
                .iter()
                .map(|item| plain_data(item, depth + 1))
                .collect::<Option<_>>()?,
        ),
        Value::Object(o) => {
            let mut out = serde_json::Map::new();
            for (key, value) in o.borrow().iter().filter(|(_, value)| !matches!(value, Value::Undef)) {
                out.insert(key.clone(), plain_data(value, depth + 1)?);
            }
            serde_json::Value::Object(out)
        }
        _ => return None,
    })
}

/// Search engine rules. None for one no crawler knows: dropping it could list a page that was hidden.
fn robots_rules(v: &Value) -> Option<serde_json::Value> {
    let Value::Object(rules) = v else {
        return matches!(v, Value::Str(_)).then(|| plain_data(v, 0)).flatten();
    };
    let mut out = serde_json::Map::new();
    for (key, value) in rules.borrow().iter() {
        let value = match (key.as_str(), value) {
            (_, Value::Undef) => continue,
            ("index" | "follow", Value::Bool(b)) => serde_json::Value::Bool(*b),
            ("maxImagePreview" | "max-image-preview", Value::Str(p))
                if matches!(&**p, "none" | "standard" | "large") =>
            {
                serde_json::Value::String(p.to_string())
            }
            ("googleBot", _) => robots_rules(value)?,
            (name, Value::Bool(_) | Value::Num(_) | Value::Str(_)) if ROBOTS_RULES.contains(&name) => {
                plain_data(value, 0)?
            }
            _ => return None,
        };
        out.insert(key.clone(), value);
    }
    Some(serde_json::Value::Object(out))
}

/// A classic script entry: `{ inline }`, or `{ src, strategy? }` with the default strategy
/// `"blocking"`, which runs in <head> before the page paints. An inline script always blocks.
fn classic_script(o: &crate::value::Obj) -> Option<serde_json::Value> {
    let o = o.borrow();
    let mut out = serde_json::Map::new();
    for (k, v) in o.iter() {
        match (k.as_str(), v) {
            (_, Value::Undef) => {}
            // Text a `<script>` element can hold: HTML ends it at `</script` and changes how it
            // parses after `<!--`.
            ("inline", Value::Str(text))
                if !text.to_ascii_lowercase().contains("</script") && !text.contains("<!--") =>
            {
                out.insert("inline".into(), serde_json::Value::String(text.to_string()));
            }
            ("src", Value::Str(src)) if script_src(src) => {
                out.insert("src".into(), serde_json::Value::String(src.to_string()));
            }
            ("src", Value::Asset(file)) if crate::assets::is_javascript(file) => {
                out.insert("src".into(), asset_ref(file));
            }
            ("strategy", Value::Str(s)) if STRATEGIES.contains(&&**s) => {
                out.insert("strategy".into(), serde_json::Value::String(s.to_string()));
            }
            _ => return None,
        }
    }
    let inline = out.contains_key("inline");
    if inline == out.contains_key("src") || (inline && out.get("strategy").is_some_and(|s| s != "blocking")) {
        return None;
    }
    out.entry("strategy")
        .or_insert_with(|| serde_json::Value::String("blocking".into()));
    Some(serde_json::Value::Object(out))
}

fn metadata_literal(v: &Value, span: Span) -> Result<serde_json::Value, Diag> {
    let Value::Object(o) = v else { unreachable!() };
    let mut out = serde_json::Map::new();
    for (k, v) in o.borrow().iter() {
        let bad = |what: &str| Diag::new(span, format!("`metadata.{k}` must be {what}")).help(HELP);
        // `numbers`: the keys that may also hold a positive whole number.
        let strings = |o: &crate::value::Obj,
                       keys: &[&str],
                       shared: &[&str],
                       numbers: &[&str],
                       required: &[&str],
                       asset_keys: &[&str],
                       what: &str| {
            let mut out = serde_json::Map::new();
            for (ok, ov) in o.borrow().iter() {
                match ov {
                    Value::Undef => {}
                    _ if shared.contains(&ok.as_str()) => {
                        out.insert(ok.clone(), plain_data(ov, 0).ok_or_else(|| bad(what))?);
                    }
                    Value::Str(s) if keys.contains(&ok.as_str()) => {
                        out.insert(ok.clone(), serde_json::Value::String(s.to_string()));
                    }
                    Value::Num(n)
                        if numbers.contains(&ok.as_str())
                            && n.fract() == 0.0
                            && *n > 0.0
                            && crate::num::is_safe_int(*n) =>
                    {
                        out.insert(ok.clone(), serde_json::Value::from(*n as i64));
                    }
                    Value::Asset(file) if asset_keys.contains(&ok.as_str()) => {
                        out.insert(ok.clone(), asset_ref(file));
                    }
                    _ => return Err(bad(what)),
                }
            }
            if required.iter().any(|r| !out.contains_key(*r)) {
                return Err(bad(what));
            }
            Ok(serde_json::Value::Object(out))
        };
        let value = match (k.as_str(), v) {
            (_, Value::Undef) => continue,
            ("ogImage", Value::Null) => continue,
            ("ogImage", Value::Asset(file)) => asset_ref(file),
            ("modified", Value::Str(s)) if !crate::bundle::is_valid_timestamp(&serde_json::Value::from(&**s)) => {
                return Err(bad(MODIFIED_SHAPE));
            }
            (
                "title" | "description" | "lang" | "canonical" | "viewport" | "themeColor" | "ogImage" | "modified",
                Value::Str(s),
            ) => serde_json::Value::String(s.to_string()),
            ("title", Value::Object(t)) => {
                let t = t.borrow();
                let get = |n: &str| match t.get(n) {
                    Some(Value::Str(s)) => Some(s.to_string()),
                    _ => None,
                };
                match (get("default"), get("template")) {
                    _ if get("absolute").is_some() && t.keys().all(|k| k == "absolute" || k == "template") => {
                        plain_data(v, 0).ok_or_else(|| bad("a string"))?
                    }
                    (Some(d), Some(tpl)) if tpl.contains("%s") && t.len() == 2 => {
                        serde_json::json!({ "default": d, "template": tpl })
                    }
                    _ => return Err(bad("a string, or { default, template } with `%s` in the template")),
                }
            }
            ("robots", _) => robots_rules(v).ok_or_else(|| bad(ROBOTS_SHAPE))?,
            ("merge", Value::Str(how)) if &**how == "next" => serde_json::Value::String("next".into()),
            ("htmlClass" | "bodyClass", Value::Str(names)) => serde_json::Value::String(names.to_string()),
            ("htmlClass" | "bodyClass", _) => return Err(bad("a string of class names")),
            ("meta", Value::Array(items)) => serde_json::Value::Array(
                items
                    .borrow()
                    .iter()
                    .map(|item| match item {
                        Value::Object(tag)
                            if tag.borrow().contains_key("name") || tag.borrow().contains_key("property") =>
                        {
                            strings(
                                tag,
                                &["name", "property", "content", "media"],
                                &[],
                                &[],
                                &["content"],
                                &[],
                                META_SHAPE,
                            )
                        }
                        _ => Err(bad(META_SHAPE)),
                    })
                    .collect::<Result<_, _>>()?,
            ),
            ("meta", _) => return Err(bad(META_SHAPE)),
            ("merge", _) => return Err(bad("\"next\", in the root layout")),
            ("viewport", Value::Object(_)) | ("themeColor", Value::Object(_) | Value::Array(_)) => {
                plain_data(v, 0).ok_or_else(|| bad("a string, or plain data"))?
            }
            (name, _) if SHARED.contains(&name) => {
                plain_data(v, 0).ok_or_else(|| bad("plain data: text, numbers, lists and objects"))?
            }
            ("openGraph", Value::Object(g)) if matches!(g.borrow().get("url"), Some(Value::Str(url)) if !page_url(url)) =>
            {
                return Err(Diag::new(
                    span,
                    "`metadata.openGraph.url` must be a path on this site (`/about/`) or an http(s) URL",
                )
                .help(HELP));
            }
            ("openGraph", Value::Object(g)) => strings(
                g,
                OPEN_GRAPH,
                SHARED_GRAPH,
                OPEN_GRAPH_NUMBERS,
                &[],
                &["image", "video"],
                OPEN_GRAPH_SHAPE,
            )?,
            ("twitter", Value::Object(t)) => strings(t, TWITTER, SHARED_TWITTER, &[], &[], &["image"], TWITTER_SHAPE)?,
            ("links", Value::Array(items)) => serde_json::Value::Array(
                items
                    .borrow()
                    .iter()
                    .map(|item| match item {
                        Value::Object(l) => strings(l, LINK_KEYS, &[], &[], &["rel", "href"], &["href"], LINK_SHAPE),
                        _ => Err(bad(LINK_SHAPE)),
                    })
                    .collect::<Result<_, _>>()?,
            ),
            // Stored as JSON text, so the head prints exactly the document written (`{}` stays `{}`).
            ("jsonLd", Value::Object(_)) => {
                serde_json::Value::Array(vec![json_ld(v).ok_or_else(|| bad(JSON_LD_SHAPE))?])
            }
            ("jsonLd", Value::Array(items)) => serde_json::Value::Array(
                items
                    .borrow()
                    .iter()
                    .map(|item| match item {
                        Value::Object(_) => json_ld(item).ok_or_else(|| bad(JSON_LD_SHAPE)),
                        _ => Err(bad(JSON_LD_SHAPE)),
                    })
                    .collect::<Result<_, _>>()?,
            ),
            ("scripts", Value::Array(items)) => serde_json::Value::Array(
                items
                    .borrow()
                    .iter()
                    .map(|item| match item {
                        Value::Str(src) if script_src(src) => Ok(serde_json::Value::String(src.to_string())),
                        Value::Asset(file) if crate::assets::is_javascript(file) => Ok(asset_ref(file)),
                        Value::Object(o) => classic_script(o).ok_or_else(|| bad(SCRIPTS_SHAPE)),
                        _ => Err(bad(SCRIPTS_SHAPE)),
                    })
                    .collect::<Result<_, _>>()?,
            ),
            ("jsonLd", _) => return Err(bad(JSON_LD_SHAPE)),
            ("scripts", _) => return Err(bad(SCRIPTS_SHAPE)),
            ("ogImage", _) => return Err(bad("a string, an imported asset or null")),
            ("openGraph", _) => return Err(bad(OPEN_GRAPH_SHAPE)),
            ("twitter", _) => return Err(bad(TWITTER_SHAPE)),
            ("links", _) => return Err(bad(LINK_SHAPE)),
            ("title" | "description" | "lang" | "canonical" | "viewport" | "themeColor", _) => {
                return Err(bad("a string"));
            }
            ("modified", _) => return Err(bad(MODIFIED_SHAPE)),
            _ => {
                return Err(Diag::new(span, format!("`metadata` has no field `{k}`")).help(HELP));
            }
        };
        out.insert(k.clone(), value);
    }
    Ok(serde_json::Value::Object(out))
}

/// `export const search = { page: integer().default(1), q: text().optional() }`: query-string
/// fields, parsed and typed like action input (rendering.md §1, typed search params).
fn search_fields(v: &Value, span: Span, ev: &mut eval::Evaluator) -> Result<AppSearch, Diag> {
    let mut out = indexmap::IndexMap::new();
    // The router normalizes query strings without running action callbacks. Keep any roots
    // produced by reused fields out of the app's compilation queue.
    let mut scratch = extract::Extracted::default();
    for (name, b) in ev.fields_object(v, span, "`search` must be an object of fields")? {
        let col = extract::input_column(&name, &b, ev, &mut scratch)?;
        if !matches!(
            col.ty,
            crate::schema::ColType::Integer
                | crate::schema::ColType::Real
                | crate::schema::ColType::Text
                | crate::schema::ColType::Boolean
                | crate::schema::ColType::Date
                | crate::schema::ColType::Slug
        ) {
            return Err(Diag::new(
                b.span,
                format!(
                    "search field `{name}` is {}, which a query string can't carry",
                    col.ty.name()
                ),
            )
            .help("use integer(), number(), text(), boolean(), date() or select([...])"));
        }
        if !scratch.roots.is_empty() {
            return Err(Diag::new(
                ev.key_span(v, &name).unwrap_or(b.span),
                format!("search field `{name}` cannot use a validator or a default callback"),
            )
            .help("use a plain scalar field with an optional literal default and validate the value in the page"));
        }
        out.insert(name, col);
    }
    Ok(AppSearch { fields: out })
}

/// `app/proxy.ts`: its function, and the addresses it runs for. It joins the config's request rules, which run around it.
fn register_proxy(
    program: &loader::Program,
    module: usize,
    exports: &indexmap::IndexMap<String, Value>,
    ext: &mut extract::Extracted,
) -> Result<(), Diag> {
    let Some(Value::Closure(run)) = exports.get("default") else {
        return Err(Diag::new(
            at(program, module),
            "app/proxy.ts needs a function as its default export",
        )
        .help("write `export default function proxy(request: RouteRequest) { … }`"));
    };
    let span = export_at(program, module, "matcher");
    if ext.schema.output == Output::Static {
        return Err(
            Diag::new(at(program, module), "a static site has no server to run app/proxy.ts")
                .help("set `output: \"server\"`, or remove the file"),
        );
    }
    let matcher = match exports.get("matcher") {
        None | Some(Value::Undef) => serde_json::Value::Null,
        Some(value) => crate::request_rules::proxy_matcher(&extract::plain_json(value, span, "matcher")?)
            .map_err(|e| Diag::new(span, format!("`matcher` {e}")))?,
    };
    ext.schema.requests.get_or_insert_with(|| serde_json::json!({}))["proxy"] =
        serde_json::json!({ "run": "", "matcher": matcher });
    ext.schema.guarded = true;
    ext.roots.push(Root {
        closure: run.clone(),
        slot: Slot::AppProxy,
        name: "app__proxy".into(),
        plugin: None,
    });
    Ok(())
}

/// Fills the compiled function names into the route table once the roots are compiled.
pub fn fill(schema: &mut Schema, slot: &Slot, name: &str) {
    if let (Slot::AppProxy, Some(requests)) = (slot, &mut schema.requests) {
        requests["proxy"]["run"] = name.into();
    }
    let Some(app) = schema.app.as_mut() else { return };
    match slot {
        Slot::AppPage { file } => {
            app.files.get_mut(file).expect("app file").component = Some(name.to_string());
        }
        Slot::AppMetadata { file } => {
            app.files.get_mut(file).expect("app file").metadata = Some(serde_json::json!({ "fn": name }));
        }
        Slot::AppAccess { file } => {
            app.files.get_mut(file).expect("app file").handler_guard = Some(Access::Fn(name.to_string()));
        }
        Slot::AppGuard { file } => {
            app.files.get_mut(file).expect("app file").guard = Some(Access::Fn(name.to_string()));
        }
        Slot::AppStaticParams { file } => {
            app.files.get_mut(file).expect("app file").static_params = Some(name.to_string());
        }
        Slot::AppKept { file, part } => {
            let kept = &mut app.files.get_mut(file).expect("app file").kept;
            let kept = kept.as_mut().expect("kept page");
            *match part {
                KeptPart::Until => &mut kept.until,
                KeptPart::Load => &mut kept.load,
            } = name.to_string();
        }
        Slot::AppHandler { file, method } => {
            app.files
                .get_mut(file)
                .expect("app file")
                .methods
                .insert(method.clone(), name.to_string());
        }
        _ => {}
    }
}

#[cfg(test)]
mod tests {
    #[test]
    fn a_page_url_is_a_path_or_an_http_url_with_a_host() {
        let urls: serde_json::Value =
            serde_json::from_str(include_str!("../../tests/fixtures/page-urls.json")).unwrap();
        for (list, expected) in [("accepted", true), ("refused", false)] {
            for url in urls[list].as_array().unwrap() {
                assert_eq!(super::page_url(url.as_str().unwrap()), expected, "{url}");
            }
        }
    }
}
