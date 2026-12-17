//! `"spacepress/content"`: navigation for a hierarchical kind's pages (docs/decisions/2026-11-13-docs-kind.md).
//!
//! - `nav(kind, current?)`: the kind's published items as a tree, siblings by `order` then title,
//!   each with its URL and whether it is, or holds, the current item;
//! - `pager(kind, current)`: the items before and after `current` in that tree, read top to bottom;
//! - `headings(item)`: the `##`–`###` headings of an item's content, with the anchor ids the page
//!   renders them with.
//!
//! The three run in PHP (`SpacePress\Content\Nav`), and read as the visitor like every query: a draft
//! or an item the visitor may not read is in no tree, pager or link.
//!
//! - `apiReference(source?)`: an OpenAPI document (the app's own, or a JSON file in `public/`) as
//!   tags, operations and flat field lists a page maps over (`SpacePress\Content\ApiReference`).
use super::*;

/// The levels of tree `nav()` returns: the type system has no recursive types, so the tree is as
/// deep as this, and `nav()` stops there.
pub const NAV_DEPTH: usize = 4;

impl Compiler<'_, '_> {
    /// `db.<kind>.nav(current?)`: hierarchical kind navigation tree.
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
        Ok(self.sync_promise(
            format!(
                "\\SpacePress\\Content\\Nav::tree({}, {current}, {NAV_DEPTH})",
                php_str(table)
            ),
            Ty::Array(Box::new(nav_item(NAV_DEPTH))),
            span,
        ))
    }

    /// `db.<kind>.pager(current)`: previous/next links in a hierarchical kind's tree.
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
        Ok(self.sync_promise(
            format!("\\SpacePress\\Content\\Nav::pager({}, {current})", php_str(table)),
            Ty::Obj(out),
            span,
        ))
    }

    /// Row shape matching a collection whether or not `with:` populated relation/media/file/attestation fields.
    /// Constrains populated shapes to their container kind (array of objects for list refs/media,
    /// object-or-null for single refs/media/files, attestation object with populated `by` for
    /// collection-referenced attestations) so primitives or unrelated column types never match.
    pub(super) fn row_accepting_with_relations(&self, table: &str) -> Ty {
        let mut row = types::row(self.schema, table);
        let c = &self.schema.collections[table];
        if let Ty::Obj(ref mut fields) = row {
            for (name, col) in &c.columns {
                let Some(entry) = fields.get_mut(name) else {
                    continue;
                };
                let raw = entry.0.clone();
                let widened = match col.ty {
                    ColType::RefList | ColType::MediaList => {
                        let list = Ty::Array(Box::new(Ty::Obj(IndexMap::new())));
                        if col.not_null {
                            Ty::union([raw, list])
                        } else {
                            Ty::union([raw, list, Ty::Null])
                        }
                    }
                    ColType::Media | ColType::File => Ty::union([raw, Ty::Obj(IndexMap::new()), Ty::Null]),
                    ColType::Attestation => {
                        if col.attestation.as_ref().and_then(|a| a.by.as_ref()).is_some() {
                            let mut att = IndexMap::new();
                            att.insert(
                                "by".to_string(),
                                (Ty::union([Ty::Obj(IndexMap::new()), Ty::Null]), false),
                            );
                            att.insert("at".to_string(), (Ty::Str, false));
                            att.insert("revision".to_string(), (Ty::union([Ty::Num, Ty::Null]), false));
                            att.insert("current".to_string(), (Ty::Bool, false));
                            let populated = Ty::Obj(att);
                            if col.not_null {
                                Ty::union([raw, populated])
                            } else {
                                Ty::union([raw, populated, Ty::Null])
                            }
                        } else {
                            continue;
                        }
                    }
                    _ if col.references.is_some() => Ty::union([raw, Ty::Obj(IndexMap::new()), Ty::Null]),
                    _ => continue,
                };
                entry.0 = widened;
            }
        }
        row
    }

    /// The current item's id, from a number or a row (`item`, `item.id`).
    fn content_current(&mut self, e: &Expr, table: &str, name: &str) -> Result<String> {
        let v = self.expr(e)?;
        let v = self.finish_value(v, e.span)?;
        let row = self.row_accepting_with_relations(table);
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

    /// Validates an item with a `richText` content field and returns `(item_out, content_column, primary_key, is_post_backed, collection_key)`.
    fn content_item_column(&mut self, e: &Expr, caller: &str) -> Result<(Out, String, String, bool, String)> {
        let v = self.expr(e)?;
        let v = self.finish_value(v, e.span)?;
        let found = self
            .schema
            .collections
            .values()
            .filter(|c| c.content.is_some())
            .find_map(|c| {
                let row = self.row_accepting_with_relations(&c.table);
                (assignable(&v.ty, &row) || assignable(&v.ty, &row.nullable())).then(|| {
                    let pk = c
                        .columns
                        .iter()
                        .find(|(_, col)| col.primary_key)
                        .map(|(name, _)| name.clone())
                        .unwrap_or_else(|| "id".to_string());
                    (c.content.clone().unwrap_or_default(), pk, c.editor, c.key.clone())
                })
            });
        let Some((column, primary_key, is_post_backed, collection_key)) = found else {
            return err_help(
                e.span,
                format!(
                    "`{caller}()` takes an item with a richText content field, not {}",
                    v.ty.describe()
                ),
                "pass a loaded collection item",
            );
        };
        Ok((v, column, primary_key, is_post_backed, collection_key))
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
                let (v, column, _, _, _) = self.content_item_column(e, "headings")?;
                Ok(Out::atom(
                    format!("\\SpacePress\\Content\\Nav::headings({}, {})", v.php, php_str(&column)),
                    Ty::Array(Box::new(heading())),
                ))
            }
            "blocks" => {
                if args.len() != 2 {
                    return err_help(
                        span,
                        "`blocks()` takes an item and a block component or block name",
                        "call `blocks(item, Faq)` or `blocks(item, \"core/accordion\")`",
                    );
                }
                let item_expr = self.arg(args, 0, span, "an item")?;
                let target_expr = self.arg(args, 1, span, "a block component or block name")?;
                let (item, column, _, _, _) = self.content_item_column(item_expr, "blocks")?;
                match &target_expr.kind {
                    ExprKind::Str(block_name) => {
                        if !is_valid_block_name(block_name) {
                            return err_help(
                                target_expr.span,
                                format!("`{block_name}` isn't a valid block name"),
                                "use a `namespace/name` block name like `\"core/accordion\"` or `\"core/code\"`",
                            );
                        }
                        let elem_ty = match block_name.as_str() {
                            "core/accordion" => accordion_block(),
                            "core/code" => code_block(),
                            _ => parsed_block(),
                        };
                        Ok(Out::atom(
                            format!(
                                "\\SpacePress\\Content\\Document::blocks({}, {}, {})",
                                item.php,
                                php_str(&column),
                                php_str(block_name)
                            ),
                            Ty::Array(Box::new(elem_ty)),
                        ))
                    }
                    ExprKind::Ident(_) | ExprKind::Member { .. } => {
                        let resolved = self.static_receiver(target_expr)?;
                        let Some((display_name, Value::Closure(closure), _)) = resolved else {
                            let label = match &target_expr.kind {
                                ExprKind::Ident(ident) => format!("`{ident}`"),
                                ExprKind::Member { prop, .. } => format!("`{prop}`"),
                                _ => "that expression".to_string(),
                            };
                            return err_help(
                                target_expr.span,
                                format!("{label} isn't a registered content block component"),
                                "pass a component listed in `export const blocks` or a literal block name like `\"core/accordion\"`",
                            );
                        };
                        let Some((block_name, component_key)) =
                            self.block_components.get(&closure_key(&closure)).cloned()
                        else {
                            let short_name = display_name.rsplit('.').next().unwrap_or(&display_name);
                            return err_help(
                                target_expr.span,
                                format!("`{display_name}` isn't registered as a content block"),
                                format!(
                                    "export it in `export const blocks = [\"{short_name}\"]` in its component file"
                                ),
                            );
                        };
                        let props_ty = match self.component_props.get(&component_key).cloned() {
                            Some(ty) => ty,
                            None => match closure.func.params.first().and_then(|p| p.ann.as_ref()) {
                                Some(ann) => self.resolve_runtime_ann(ann, closure.func.module)?,
                                None => Ty::Obj(IndexMap::new()),
                            },
                        };
                        let elem_ty = component_block_data_ty(props_ty);
                        Ok(Out::atom(
                            format!(
                                "\\SpacePress\\Content\\Document::componentBlocks({}, {}, {})",
                                item.php,
                                php_str(&column),
                                php_str(&block_name)
                            ),
                            Ty::Array(Box::new(elem_ty)),
                        ))
                    }
                    _ => err_help(
                        target_expr.span,
                        "`blocks()` needs a registered block component or a literal block name",
                        "call `blocks(item, Faq)` or `blocks(item, \"core/accordion\")`",
                    ),
                }
            }
            "footnotes" => {
                if args.len() != 1 {
                    return err_help(span, "`footnotes()` takes the item", "call `footnotes(item)`");
                }
                let e = self.arg(args, 0, span, "an item")?;
                let (v, column, primary_key, is_post_backed, collection_key) =
                    self.content_item_column(e, "footnotes")?;
                if !is_post_backed {
                    return err_help(
                        e.span,
                        format!(
                            "`footnotes()` only works on post-backed collections; `{collection_key}` is a custom table"
                        ),
                        "remove `editor: false` or call `footnotes()` on a collection backed by WordPress posts",
                    );
                }
                Ok(Out::atom(
                    format!(
                        "\\SpacePress\\Content\\Document::footnotes({}, {}, {})",
                        v.php,
                        php_str(&column),
                        php_str(&primary_key)
                    ),
                    Ty::Array(Box::new(footnote())),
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

fn opt_field(fields: &mut IndexMap<String, (Ty, bool)>, name: &str, ty: Ty) {
    fields.insert(name.to_string(), (ty, true));
}

/// Whether `name` is a valid WordPress `namespace/name` block name (`[a-z][a-z0-9-]*/[a-z][a-z0-9-]*`).
pub(super) fn is_valid_block_name(name: &str) -> bool {
    let Some((ns, slug)) = name.split_once('/') else {
        return false;
    };
    if slug.contains('/') {
        return false;
    }
    let valid_part = |part: &str| {
        let mut chars = part.chars();
        chars.next().is_some_and(|c| c.is_ascii_lowercase())
            && chars.all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == '-')
    };
    valid_part(ns) && valid_part(slug)
}

/// Resolves a `<Content components={{ [key]: Component }} />` key to `(canonical_block_name, props_ty)`.
pub(super) fn content_component_spec(key: &str) -> Option<(String, Ty)> {
    match key {
        "code" | "core/code" => Some(("core/code".to_string(), code_component_props())),
        "footnotes" | "core/footnotes" => Some(("core/footnotes".to_string(), footnotes_component_props())),
        "accordion" | "core/accordion" => Some(("core/accordion".to_string(), accordion_component_props())),
        "quote" | "core/quote" => Some(("core/quote".to_string(), quote_component_props())),
        "table" | "core/table" => Some(("core/table".to_string(), table_component_props())),
        other if is_valid_block_name(other) => Some((other.to_string(), block_component_props())),
        _ => None,
    }
}

/// Props extracted from a registered component block by `blocks(item, Component)`:
/// keeps all declared props (preserving optional/defaulted props objects), replacing `children` with `innerHtml?: string`.
fn component_block_data_ty(props: Ty) -> Ty {
    let mut fields = match props.non_null() {
        Ty::Obj(fields) => fields,
        _ => IndexMap::new(),
    };
    if fields.shift_remove("children").is_some() {
        opt_field(&mut fields, "innerHtml", Ty::Str);
    }
    Ty::Obj(fields)
}

/// A type `"spacepress/content"` / `"spacepress/app"` exports, by name: `NavItem` is the tree's top level.
pub(super) fn content_type(name: &str) -> Option<Ty> {
    match name {
        "NavItem" => Some(nav_item(NAV_DEPTH)),
        "PagerLink" => Some(pager_link()),
        "Heading" => Some(heading()),
        "Footnote" => Some(footnote()),
        "AccordionItem" => Some(accordion_item()),
        "AccordionBlock" => Some(accordion_block()),
        "CodeBlock" => Some(code_block()),
        "ParsedBlock" => Some(parsed_block()),
        "CodeComponentProps" => Some(code_component_props()),
        "FootnotesComponentProps" => Some(footnotes_component_props()),
        "AccordionComponentProps" => Some(accordion_component_props()),
        "QuoteComponentProps" => Some(quote_component_props()),
        "TableComponentProps" => Some(table_component_props()),
        "BlockComponentProps" => Some(block_component_props()),
        "ApiReference" => Some(api_reference()),
        "ApiTag" => Some(api_tag()),
        "ApiOperation" => Some(api_operation()),
        "ApiField" => Some(api_field()),
        "ApiResponse" => Some(api_response()),
        _ => None,
    }
}

/// `{ id, title, href, current, open, children }`, `depth` levels deep.
fn nav_item(depth: usize) -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "id", Ty::Num);
    field(&mut fields, "title", Ty::Str);
    field(&mut fields, "href", Ty::Str);
    field(&mut fields, "current", Ty::Bool);
    field(&mut fields, "open", Ty::Bool);
    // Every level has `children`, as `NavItem` declares; below the last level it is always empty.
    let below = if depth > 1 { nav_item(depth - 1) } else { Ty::Never };
    field(&mut fields, "children", Ty::Array(Box::new(below)));
    Ty::Obj(fields)
}

/// `{ id, title, href }`.
fn pager_link() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "id", Ty::Num);
    field(&mut fields, "title", Ty::Str);
    field(&mut fields, "href", Ty::Str);
    Ty::Obj(fields)
}

/// `{ depth, text, id }`.
fn heading() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "depth", Ty::Num);
    field(&mut fields, "text", Ty::Str);
    field(&mut fields, "id", Ty::Str);
    Ty::Obj(fields)
}

/// `{ id, content }`.
fn footnote() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "id", Ty::Str);
    field(&mut fields, "content", Ty::Str);
    Ty::Obj(fields)
}

/// `{ id, heading, content }`.
fn accordion_item() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "id", Ty::Str);
    field(&mut fields, "heading", Ty::Str);
    field(&mut fields, "content", Ty::Str);
    Ty::Obj(fields)
}

/// `{ items: AccordionItem[] }`.
fn accordion_block() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "items", Ty::Array(Box::new(accordion_item())));
    Ty::Obj(fields)
}

/// `{ code, language, title?, highlight?, group? }`.
fn code_block() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "code", Ty::Str);
    field(&mut fields, "language", Ty::Str);
    opt_field(&mut fields, "title", Ty::Str);
    opt_field(&mut fields, "highlight", Ty::Str);
    opt_field(&mut fields, "group", Ty::Str);
    Ty::Obj(fields)
}

/// `{ name, attrs, innerHtml }`.
fn parsed_block() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "name", Ty::Str);
    field(&mut fields, "attrs", Ty::Map(Box::new(Ty::Unknown)));
    field(&mut fields, "innerHtml", Ty::Str);
    Ty::Obj(fields)
}

/// `{ code, language, title?, highlight?, group?, html }`.
fn code_component_props() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "code", Ty::Str);
    field(&mut fields, "language", Ty::Str);
    opt_field(&mut fields, "title", Ty::Str);
    opt_field(&mut fields, "highlight", Ty::Str);
    opt_field(&mut fields, "group", Ty::Str);
    field(&mut fields, "html", Ty::Str);
    Ty::Obj(fields)
}

/// `{ items: Footnote[], html }`.
fn footnotes_component_props() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "items", Ty::Array(Box::new(footnote())));
    field(&mut fields, "html", Ty::Str);
    Ty::Obj(fields)
}

/// `{ items: AccordionItem[], html }`.
fn accordion_component_props() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "items", Ty::Array(Box::new(accordion_item())));
    field(&mut fields, "html", Ty::Str);
    Ty::Obj(fields)
}

/// `{ html, citation? }`.
fn quote_component_props() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "html", Ty::Str);
    opt_field(&mut fields, "citation", Ty::Str);
    Ty::Obj(fields)
}

/// `{ html, caption? }`.
fn table_component_props() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "html", Ty::Str);
    opt_field(&mut fields, "caption", Ty::Str);
    Ty::Obj(fields)
}

/// `{ name, attrs, innerHtml, html }`.
fn block_component_props() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "name", Ty::Str);
    field(&mut fields, "attrs", Ty::Map(Box::new(Ty::Unknown)));
    field(&mut fields, "innerHtml", Ty::Str);
    field(&mut fields, "html", Ty::Str);
    Ty::Obj(fields)
}

/// `{ name, depth, type, required, description, constraints, in }`: one parameter or property.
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

/// `{ status, description, type, fields }`.
fn api_response() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "status", Ty::Str);
    field(&mut fields, "description", Ty::Str);
    field(&mut fields, "type", Ty::Str);
    field(&mut fields, "fields", Ty::Array(Box::new(api_field())));
    Ty::Obj(fields)
}

/// One operation: its method and path, what it takes and answers, and request samples.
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

/// `{ name, slug, description, operations }`.
fn api_tag() -> Ty {
    let mut fields = IndexMap::new();
    field(&mut fields, "name", Ty::Str);
    field(&mut fields, "slug", Ty::Str);
    field(&mut fields, "description", Ty::Str);
    field(&mut fields, "operations", Ty::Array(Box::new(api_operation())));
    Ty::Obj(fields)
}

/// `{ title, version, description, server, tags }`.
fn api_reference() -> Ty {
    let mut fields = IndexMap::new();
    for name in ["title", "version", "description", "server"] {
        field(&mut fields, name, Ty::Str);
    }
    field(&mut fields, "tags", Ty::Array(Box::new(api_tag())));
    Ty::Obj(fields)
}
