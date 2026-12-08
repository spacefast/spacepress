use super::*;

pub const CONTENT_EXPORTS: &[&str] = &["nav", "pager", "headings", "apiReference"];
/// Type-only exports of `"spacepress/content"`: importable, erased.
pub const CONTENT_TYPES: &[&str] = &[
    "NavItem",
    "PagerLink",
    "Heading",
    "ApiReference",
    "ApiTag",
    "ApiOperation",
    "ApiField",
    "ApiResponse",
];

pub const NAV_DEPTH: usize = 4;

impl Compiler<'_, '_> {
    pub(super) fn kind_nav(&mut self, table: &str, args: &[ArrEl], span: Span) -> Result<Out> {
        for a in args {
            if let ArrEl::Spread(x) = a {
                return err(x.span, "spread arguments aren't supported here");
            }
        }
        if args.len() > 1 {
            return err_help(
                span,
                "`nav()` takes at most one argument (the current item or its id)",
                "call `await db.<kind>.nav(item)` or `await db.<kind>.nav()`",
            );
        }
        let c = &self.schema.collections[table];
        if !c.hierarchical || c.url.is_none() {
            return err_help(
                span,
                format!(
                    "`db.{}.nav()` needs a hierarchical kind with a canonical route; `{}` isn't one",
                    c.key, c.key
                ),
                "declare it with `hierarchical: true` and serve it from a route like `sp/app/docs/[...path]/page.tsx`",
            );
        }
        let key = c.key.clone();
        self.uses("read", key, span);
        self.route_dep(RouteDependency::List {
            collection: table.to_string(),
        });
        let current = match args.first() {
            Some(ArrEl::Item(e)) => self.content_current(e, table, "nav")?,
            _ => "null".into(),
        };
        self.mark_uses_jobs();
        Ok(Out::atom(
            format!(
                "\\SpacePress\\JsPromise::from(\\SpacePress\\Content\\Nav::tree({}, {current}, {NAV_DEPTH}))",
                php_str(table)
            ),
            Ty::Promise(Box::new(Ty::Array(Box::new(nav_item(NAV_DEPTH))))),
        ))
    }

    pub(super) fn kind_pager(&mut self, table: &str, args: &[ArrEl], span: Span) -> Result<Out> {
        for a in args {
            if let ArrEl::Spread(x) = a {
                return err(x.span, "spread arguments aren't supported here");
            }
        }
        if args.len() != 1 {
            return err_help(
                span,
                "`pager()` takes the current item or its id",
                "call `await db.<kind>.pager(item)`",
            );
        }
        let c = &self.schema.collections[table];
        if !c.hierarchical || c.url.is_none() {
            return err_help(
                span,
                format!(
                    "`db.{}.pager()` needs a hierarchical kind with a canonical route; `{}` isn't one",
                    c.key, c.key
                ),
                "declare it with `hierarchical: true` and serve it from a route like `sp/app/docs/[...path]/page.tsx`",
            );
        }
        let key = c.key.clone();
        self.uses("read", key, span);
        self.route_dep(RouteDependency::List {
            collection: table.to_string(),
        });
        let ArrEl::Item(e) = &args[0] else {
            unreachable!("spreads refused above")
        };
        let current = self.content_current(e, table, "pager")?;
        let mut out = IndexMap::new();
        out.insert("prev".to_string(), (pager_link().nullable(), false));
        out.insert("next".to_string(), (pager_link().nullable(), false));
        self.mark_uses_jobs();
        Ok(Out::atom(
            format!(
                "\\SpacePress\\JsPromise::from(\\SpacePress\\Content\\Nav::pager({}, {current}))",
                php_str(table)
            ),
            Ty::Promise(Box::new(Ty::Obj(out))),
        ))
    }

    fn content_current(&mut self, e: &Expr, table: &str, name: &str) -> Result<String> {
        let v = self.expr(e)?;
        let v = self.finish_value(v, e.span)?;
        let row = types::row(self.schema, table);
        let nullable = Ty::union([Ty::Num, Ty::Null, Ty::Undefined]);
        if assignable(&v.ty, &nullable) {
            return Ok(v.php);
        }
        if assignable(&v.ty, &row) || assignable(&v.ty, &row.clone().nullable()) {
            return Ok(format!("\\SpacePress\\Content\\Nav::id({})", v.php));
        }
        err_help(
            e.span,
            format!("`{name}()` takes the current item or its id, not {}", v.ty.describe()),
            "pass the loaded item, or `item.id`",
        )
    }

    pub(super) fn content_call(&mut self, name: &str, args: &[ArrEl], span: Span) -> Result<Out> {
        for a in args {
            if let ArrEl::Spread(x) = a {
                return err(x.span, "spread arguments aren't supported here");
            }
        }
        match name {
            "headings" => {
                if args.len() != 1 {
                    return err_help(span, "`headings()` takes the item", "call `headings(item)`");
                }
                let e = self.arg(args, 0, span, "an item")?;
                let v = self.expr(e)?;
                let v = self.finish_value(v, e.span)?;
                let content = self
                    .schema
                    .collections
                    .values()
                    .filter(|c| c.content.is_some())
                    .find_map(|c| {
                        let row = types::row(self.schema, &c.table);
                        (assignable(&v.ty, &row) || assignable(&v.ty, &row.nullable())).then(|| c.content.clone())
                    });
                let Some(Some(column)) = content else {
                    return err_help(
                        e.span,
                        format!(
                            "`headings()` takes an item with a richText content field, not {}",
                            v.ty.describe()
                        ),
                        "pass a loaded collection item",
                    );
                };
                Ok(Out::atom(
                    format!("\\SpacePress\\Content\\Nav::headings({}, {})", v.php, php_str(&column)),
                    Ty::Array(Box::new(heading())),
                ))
            }
            "apiReference" => {
                let source = match args {
                    [] => "null".to_string(),
                    [ArrEl::Item(e)] => match &e.kind {
                        ExprKind::Str(path) if path.ends_with(".json") && !path.contains("..") => php_str(path),
                        _ => {
                            return err_help(
                                e.span,
                                "`apiReference()` takes the path of a JSON file in `public/`, as a string literal",
                                "write `apiReference()` for the app's own API, or `apiReference(\"partner-api.json\")`",
                            );
                        }
                    },
                    _ => {
                        return err_help(
                            span,
                            "`apiReference()` takes at most one argument",
                            "write `apiReference()` for the app's own API, or `apiReference(\"partner-api.json\")`",
                        );
                    }
                };
                Ok(Out::atom(
                    format!("\\SpacePress\\Content\\ApiReference::build({source})"),
                    api_reference(),
                ))
            }
            other => unreachable!("spacepress/app has no content helper {other}"),
        }
    }
}

fn field(fields: &mut IndexMap<String, (Ty, bool)>, name: &str, ty: Ty) {
    fields.insert(name.to_string(), (ty, false));
}

pub(super) fn content_type(name: &str) -> Option<Ty> {
    match name {
        "NavItem" => Some(nav_item(NAV_DEPTH)),
        "PagerLink" => Some(pager_link()),
        "Heading" => Some(heading()),
        "ApiReference" => Some(api_reference()),
        "ApiTag" => Some(api_tag()),
        "ApiOperation" => Some(api_operation()),
        "ApiField" => Some(api_field()),
        "ApiResponse" => Some(api_response()),
        _ => None,
    }
}

fn nav_item(depth: usize) -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "id", Ty::Num);
    field(&mut fields, "title", Ty::Str);
    field(&mut fields, "href", Ty::Str);
    field(&mut fields, "current", Ty::Bool);
    field(&mut fields, "open", Ty::Bool);
    let below = if depth > 1 { nav_item(depth - 1) } else { Ty::Never };
    field(&mut fields, "children", Ty::Array(Box::new(below)));
    Ty::Obj(fields)
}

fn pager_link() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "id", Ty::Num);
    field(&mut fields, "title", Ty::Str);
    field(&mut fields, "href", Ty::Str);
    Ty::Obj(fields)
}

fn heading() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "depth", Ty::Num);
    field(&mut fields, "text", Ty::Str);
    field(&mut fields, "id", Ty::Str);
    Ty::Obj(fields)
}

fn api_field() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "name", Ty::Str);
    field(&mut fields, "depth", Ty::Num);
    field(&mut fields, "type", Ty::Str);
    field(&mut fields, "required", Ty::Bool);
    field(&mut fields, "description", Ty::Str);
    field(&mut fields, "constraints", Ty::Array(Box::new(Ty::Str)));
    field(&mut fields, "in", Ty::Str);
    Ty::Obj(fields)
}

fn api_response() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "status", Ty::Str);
    field(&mut fields, "description", Ty::Str);
    field(&mut fields, "type", Ty::Str);
    field(&mut fields, "fields", Ty::Array(Box::new(api_field())));
    Ty::Obj(fields)
}

fn api_operation() -> Ty {
    let mut fields = IndexMap::new();
    for name in ["id", "slug", "method", "path", "summary", "description", "access"] {
        field(&mut fields, name, Ty::Str);
    }
    field(&mut fields, "params", Ty::Array(Box::new(api_field())));
    field(&mut fields, "bodyType", Ty::Str);
    field(&mut fields, "body", Ty::Array(Box::new(api_field())));
    field(&mut fields, "responses", Ty::Array(Box::new(api_response())));
    field(&mut fields, "curl", Ty::Str);
    field(&mut fields, "fetch", Ty::Str);
    Ty::Obj(fields)
}

fn api_tag() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "name", Ty::Str);
    field(&mut fields, "slug", Ty::Str);
    field(&mut fields, "description", Ty::Str);
    field(&mut fields, "operations", Ty::Array(Box::new(api_operation())));
    Ty::Obj(fields)
}

fn api_reference() -> Ty {
    let mut fields = IndexMap::new();
    for name in ["title", "version", "description", "server"] {
        field(&mut fields, name, Ty::Str);
    }
    field(&mut fields, "tags", Ty::Array(Box::new(api_tag())));
    Ty::Obj(fields)
}
