//! `"spacepress/app"` in compiled code (docs/spec/rendering.md §2–§4): `notFound()`, `redirect()`, and
//! the components `<Content>`, `<Html>` and `<Link>`. Pages call them; the app router
//! (`runtime/SpacePress/Wp/AppRouter.php`) catches what `notFound()` and `redirect()` throw.
use super::*;

impl Compiler<'_, '_> {
    /// The props the router passes a route file's default export (and its `metadata` function):
    /// `params` from the folder names above it, `search` from its `search` export, and for a
    /// layout, `children`.
    pub(super) fn app_props(&self, file: &str) -> Ty {
        let app = self.schema.app.as_ref().expect("app routes");
        let route_params = |page: &str| {
            let mut params = IndexMap::new();
            for (name, many) in crate::app::params_of(page) {
                let ty = if many { Ty::Array(Box::new(Ty::Str)) } else { Ty::Str };
                params.insert(name, (ty, false));
            }
            Ty::Obj(params)
        };
        let image = crate::app::is_image_template(file);
        let params = if image {
            // The router passes the matched page's params. A key absent from one
            // of the pages sharing this template is optional on the union.
            Ty::union(
                app.routes
                    .iter()
                    .filter_map(|route| route.page.as_deref())
                    .filter(|page| {
                        crate::app::image_template(page, |f| app.files.contains_key(f)).as_deref() == Some(file)
                    })
                    .map(route_params),
            )
        } else {
            route_params(file)
        };
        let mut props = IndexMap::new();
        props.insert("params".to_string(), (params, false));
        if image {
            let strings =
                |names: &[&str]| Ty::Obj(names.iter().map(|name| (name.to_string(), (Ty::Str, false))).collect());
            let colors = Ty::Obj(
                crate::style::COLOR_TOKENS
                    .iter()
                    .map(|key| (crate::style::color_key(key), (Ty::Str, false)))
                    .collect(),
            );
            props.insert("path".into(), (Ty::Str, false));
            props.insert("meta".into(), (strings(&["title", "description", "logo"]), false));
            props.insert(
                "style".into(),
                (
                    Ty::Obj(IndexMap::from([
                        ("colors".into(), (colors, false)),
                        ("radius".into(), (Ty::Str, false)),
                        ("fonts".into(), (strings(&["sans", "heading", "mono"]), false)),
                    ])),
                    false,
                ),
            );
        }
        if let Some(search) = app.files.get(file).and_then(|f| f.search.as_ref()) {
            props.insert(
                "search".to_string(),
                (types::action_input(&search.fields, &types::json_ty), false),
            );
        }
        if file.ends_with("layout.tsx") {
            props.insert("children".to_string(), (Ty::Html, false));
        }
        // `login.tsx`: what wp-login.php's sign-in view knows (SpacePress\Render\LoginView::props).
        if file == "app/login.tsx" {
            let strings = Ty::Array(Box::new(Ty::Str));
            props.insert("errors".to_string(), (strings.clone(), false));
            props.insert("messages".to_string(), (strings, false));
            props.insert("login".to_string(), (Ty::Str, false));
            props.insert("remember".to_string(), (Ty::Bool, false));
            props.insert("redirectTo".to_string(), (Ty::Str, false));
            props.insert("action".to_string(), (Ty::Str, false));
            props.insert("lostPasswordUrl".to_string(), (Ty::Str, false));
            props.insert("registerUrl".to_string(), (Ty::union([Ty::Str, Ty::Null]), false));
        }
        props.insert("user".to_string(), (types::user().nullable(), false));
        props.insert("db".to_string(), (Ty::Db(types::DbCap::ReadOnly), false));
        Ty::Obj(props)
    }

    /// Whether `ann` names a props type `"spacepress/app"` or generated `"./$types"` exports.
    pub(super) fn app_props_annotation(&self, ann: &TyAnn, module: usize) -> bool {
        let TyAnn::Ref(name, _, _) = ann else { return false };
        self.ev_program().modules[module].body.iter().any(|stmt| match stmt {
            Stmt::Import { source, specs, .. }
                if source == crate::loader::APP_MODULE || crate::loader::is_route_types_import(source) =>
            {
                specs.iter().any(|s| {
                    s.local == *name
                        && matches!(&s.imported, ImportName::Named(n) if n == "PageProps" || n == "LayoutProps" || n == "LoginProps" || n == "ImageProps")
                })
            }
            _ => false,
        })
    }

    /// The `"spacepress/app"` export an identifier names, if it does.
    pub(super) fn app_builtin(&mut self, e: &Expr) -> Result<Option<&'static str>> {
        let ExprKind::Ident(n) = &e.kind else { return Ok(None) };
        Ok(match self.resolve(n, e.span)? {
            Resolved::Value(Value::Builtin(Builtin::App(name)), _) => Some(name),
            _ => None,
        })
    }

    /// The registered name of the action `e` names (`subscribe` imported from `sp/server.ts`), if
    /// it names one.
    pub(super) fn action_named(&mut self, e: &Expr) -> Result<Option<String>> {
        let ExprKind::Ident(n) = &e.kind else { return Ok(None) };
        let name = match self.resolve(n, e.span)? {
            Resolved::Value(Value::Action(a), _) => self.action_values.get(&(Rc::as_ptr(&a) as usize)).cloned(),
            _ => None,
        };
        // A form posts a write: a query reads, so it is no form's action.
        if let Some(name) = &name
            && self.schema.actions[name].query
        {
            return err_help(
                e.span,
                format!("`{name}` is a query, which a form can't post to"),
                format!("a form runs a mutation: make it `export const {name} = mutation({{ ... }}, ...)`"),
            );
        }
        Ok(name)
    }

    /// `useFormState(subscribe)`: what the last submit of that action's form left for
    /// this page (docs/spec/rendering.md §4.2), read once.
    fn use_form_state(&mut self, args: &[ArrEl], span: Span) -> Result<Out> {
        let help = "pass the action the form posts to: `useFormState(subscribe)`";
        let [ArrEl::Item(arg)] = args else {
            return err_help(span, "`useFormState()` takes the form's action", help);
        };
        let Some(action) = self.action_named(arg)? else {
            return err_help(
                arg.span,
                "`useFormState()` takes an action imported from your server code",
                help,
            );
        };
        let result = self.action_results.get(&action).cloned().unwrap_or(Ty::Unknown);
        // `error.fields` and `values` are keyed by the action's input fields: a name it doesn't
        // take is a build error where it is read, not a value that is never there.
        let by_field = Ty::Obj(
            self.schema.actions[&action]
                .input
                .keys()
                .map(|name| (name.clone(), (Ty::Str, true)))
                .collect(),
        );
        let mut error = IndexMap::new();
        error.insert("code".to_string(), (Ty::Str, false));
        error.insert("message".to_string(), (Ty::Str, false));
        error.insert("fields".to_string(), (by_field.clone(), false));
        let mut state = IndexMap::new();
        state.insert("pending".to_string(), (Ty::Bool, false));
        state.insert("error".to_string(), (Ty::union([Ty::Obj(error), Ty::Null]), false));
        state.insert("result".to_string(), (Ty::union([result, Ty::Null]), false));
        state.insert("values".to_string(), (by_field, false));
        Ok(Out::atom(
            format!("\\SpacePress\\Render\\Forms::state({})", php_str(&action)),
            Ty::Obj(state),
        ))
    }

    /// `<Comments for={item} />`: the item's thread, read as the visitor, and a form that posts a
    /// comment without JavaScript (docs/decisions/2026-11-14-comments.md). The item's kind is the one
    /// whose row type it has; that kind must turn `comments` on, where its policy lives.
    fn comments_component(&mut self, item: Option<&Expr>, class: Option<&Expr>, span: Span) -> Result<Out> {
        let Some(item) = item else {
            return err_help(
                span,
                "`<Comments>` needs `for`",
                "write `<Comments for={item} />` with the item the thread is on",
            );
        };
        let v = self.expr(item)?;
        let v = self.finish_value(v, item.span)?;
        let mut kinds: Vec<&String> = self
            .schema
            .collections
            .iter()
            .filter(|(_, c)| {
                let row = self.row_accepting_with_relations(&c.table);
                assignable(&v.ty, &row) || assignable(&v.ty, &row.nullable())
            })
            .map(|(name, _)| name)
            .collect();
        kinds.dedup();
        if kinds.len() > 1
            && let Ty::Obj(actual) = v.ty.non_null()
        {
            let exact: Vec<&String> = kinds
                .iter()
                .copied()
                .filter(|name| {
                    if let Ty::Obj(expected) = types::row(self.schema, name) {
                        actual.len() == expected.len() && expected.keys().all(|k| actual.contains_key(k))
                    } else {
                        false
                    }
                })
                .collect();
            if !exact.is_empty() {
                kinds = exact;
            }
        }
        let [kind] = kinds.as_slice() else {
            return err_help(
                item.span,
                format!("`<Comments for>` takes a row of a collection, not {}", v.ty.describe()),
                "pass the item a page reads, e.g. the `item` prop of a kind's page",
            );
        };
        let kind = (*kind).clone();
        if !self.schema.collections[&kind].comments {
            return err_help(
                item.span,
                format!("`{kind}` has comments off"),
                format!("turn them on where `{kind}` is declared: `collection({{ … }}, {{ comments: true }})`"),
            );
        }
        let class = match class {
            None => "null".to_string(),
            Some(c) => {
                let out = self.expr(c)?;
                let out = self.finish_value(out, c.span)?;
                if !assignable(&out.ty, &Ty::union([Ty::Str, Ty::Undefined, Ty::Null])) {
                    return err(
                        c.span,
                        format!("`<Comments className>` takes a string, not {}", out.ty.describe()),
                    );
                }
                out.php
            }
        };
        Ok(Out::atom(
            format!(
                "\\SpacePress\\Render\\CommentsView::render({}, {}, {class})",
                php_str(&kind),
                v.php
            ),
            Ty::Html,
        ))
    }

    /// `<Search>` (the form) and `<SearchResults>` (the visitor's matches): docs/decisions/2026-11-14-search.md.
    /// `kind` is a literal naming a collection with a URL to link results to; without it the search
    /// is site-wide. Nothing about what is searchable is a prop: that is each kind's own fields.
    fn search_component(&mut self, name: &str, named: &[(&str, &Expr)], span: Span) -> Result<Out> {
        let get = |k: &str| named.iter().find(|(n, _)| *n == k).map(|(_, v)| *v);
        let optional_string = Ty::union([Ty::Str, Ty::Null, Ty::Undefined]);
        let value = |this: &mut Self, k: &str, want: &Ty| -> Result<String> {
            match get(k) {
                None => Ok("null".into()),
                Some(v) => {
                    let out = this.expr(v)?;
                    let out = this.finish_value(out, v.span)?;
                    if !assignable(&out.ty, want) {
                        return err(
                            v.span,
                            format!("`<{name} {k}>` takes {}, not {}", want.describe(), out.ty.describe()),
                        );
                    }
                    Ok(out.php)
                }
            }
        };
        if name == "Search" {
            let action = match get("action") {
                None => "null".to_string(),
                Some(Expr {
                    kind: ExprKind::Str(path),
                    span: s,
                }) => {
                    if !path.starts_with('/') || path.starts_with("//") {
                        return err_help(
                            *s,
                            "`<Search action>` is a path on this site",
                            "write `action=\"/search\"`",
                        );
                    }
                    php_str(path)
                }
                Some(other) => {
                    return err_help(
                        other.span,
                        "`<Search action>` is a literal path",
                        "write `action=\"/search\"`",
                    );
                }
            };
            let label = value(self, "label", &optional_string)?;
            let placeholder = value(self, "placeholder", &optional_string)?;
            let class = value(self, "className", &optional_string)?;
            return Ok(Out::atom(
                format!("\\SpacePress\\Render\\SearchView::form({action}, {label}, {placeholder}, {class})"),
                Ty::Html,
            ));
        }
        let kind = match get("kind") {
            None => "null".to_string(),
            Some(Expr {
                kind: ExprKind::Str(k),
                span: s,
            }) => {
                let Some((collection, c)) = self.schema.named(k) else {
                    return err_help(
                        *s,
                        format!("there is no kind `{k}` to search"),
                        "name a collection the app exports",
                    );
                };
                if c.url.is_none() {
                    return err_help(
                        *s,
                        format!("`{k}` has no url for a result to link to"),
                        "give the kind a url, or render the rows yourself with `kind.list({ search })`",
                    );
                }
                php_str(collection)
            }
            Some(other) => {
                return err_help(
                    other.span,
                    "`<SearchResults kind>` is a literal kind name",
                    "write `kind=\"notes\"`, or leave it out to search every kind",
                );
            }
        };
        if get("q").is_none() {
            return err_help(
                span,
                "`<SearchResults>` needs `q`",
                "add `export const search = { q: text().optional() }` to the page, then pass `q={search.q}`",
            );
        }
        let q = value(self, "q", &optional_string)?;
        let number = Ty::union([Ty::Num, Ty::Null, Ty::Undefined]);
        let page = value(self, "page", &number)?;
        let per_page = value(self, "perPage", &number)?;
        let class = value(self, "className", &optional_string)?;
        Ok(Out::atom(
            format!("\\SpacePress\\Render\\SearchView::results({kind}, {q}, {page}, {per_page}, {class})"),
            Ty::Html,
        ))
    }

    /// `<CollectionLoop kind>` (docs/decisions/2026-12-11-collection-loop.md): a kind's items through
    /// WordPress's Query Loop, each rendered by the child function. `kind` is a literal naming a
    /// collection with a permalink; `where` and `orderBy` are `db.<kind>.list()`'s, checked against
    /// the schema; the child's `item` is the kind's row.
    fn collection_loop(&mut self, named: &[(&str, &Expr)], span: Span) -> Result<Out> {
        let get = |k: &str| named.iter().find(|(n, _)| *n == k).map(|(_, v)| *v);
        let example = "write `<CollectionLoop kind=\"notes\">{(note) => <h2>{note.title}</h2>}</CollectionLoop>`";
        if self.client.is_some() {
            return err_help(
                span,
                "`<CollectionLoop>` is for server components",
                "render it in a page or layout and pass the markup down as `children`",
            );
        }
        // A loop queries as the visitor, even when the child renders only static markup.
        if self.fx().db_mode.is_restricted() {
            return Err(
                Diag::new(span, "access rules and email templates can't render `<CollectionLoop>`")
                    .code(crate::diag::Code::AccessQuery)
                    .help("render the loop in a page or layout where viewer-scoped reads are allowed"),
            );
        }
        let (name, at) = match get("kind") {
            Some(Expr {
                kind: ExprKind::Str(k),
                span: s,
            }) => (k.clone(), *s),
            Some(other) => return err_help(other.span, "`<CollectionLoop kind>` is a literal kind name", example),
            None => return err_help(span, "`<CollectionLoop>` needs a `kind`", example),
        };
        let Some((table, c)) = self.schema.named(&name) else {
            let mut d = Diag::new(at, format!("there is no kind `{name}` to loop over"));
            d = match suggest(&name, self.schema.collections.values().map(|c| c.key.as_str())) {
                Some(s) => d.help(format!("did you mean `{s}`?")),
                None => d.help("name a collection the app exports"),
            };
            return Err(d);
        };
        let (table, key) = (table.clone(), c.key.clone());
        if !c.loopable() {
            if !c.editor || c.taxonomy.is_some() || c.commerce.is_some() {
                return err_help(
                    at,
                    format!("`{key}` isn't a collection: WordPress's loop lists posts"),
                    format!("loop over a `collection()`, or map the rows yourself with `db.{key}.list()`"),
                );
            }
            return err_help(
                at,
                format!("`{key}` has no permalink for the loop's items"),
                format!(
                    "add `permalinks: {{ {key}: \"/{key}/[slug]\" }}` to `defineConfig()`, or map the rows yourself with `db.{key}.list()`"
                ),
            );
        }
        if let Some(v) = get("orderBy")
            && matches!(v.kind, ExprKind::Array(_))
        {
            return err_help(
                v.span,
                "`<CollectionLoop orderBy>` is one object, as `list()` takes it",
                "write `orderBy={{ date: \"desc\", position: \"asc\" }}`: the keys sort in the order written",
            );
        }
        // Use the database query compiler for both the selected row type and its read dependencies.
        let query = ["where", "orderBy", "with"]
            .into_iter()
            .filter_map(|k| get(k).map(|v| Prop::KV(PropKey::Static(k.into()), v.clone())))
            .collect();
        let (opts, row) = self.query_opts(
            &table,
            &Expr {
                kind: ExprKind::Object(query),
                span,
            },
            true,
            RowSource::CollectionLoop,
            None,
        )?;
        let empty = if let Some(value) = get("empty") {
            let module = self.fx().module;
            let (body, inner) = self.closure_scope(value.span, module, |this| {
                let out = this.expr(value)?;
                let out = this.finish_value(out, value.span)?;
                this.jsx_child_type(&out.ty, value.span)?;
                Ok(format!("{}return {};\n", pad(2), out.php))
            })?;
            self.closure_php(&inner, "", &body, Some(value.span))
        } else {
            "null".into()
        };
        let (per_page, paged) = match get("perPage") {
            None => ("null".to_string(), true),
            Some(v) => {
                let n = self.expr(v)?;
                let n = self.finish_value(n, v.span)?;
                if !assignable(&n.ty, &Ty::union([Ty::Num, Ty::StrLit("all".into()), Ty::Undefined])) {
                    return err_help(
                        v.span,
                        format!(
                            "`<CollectionLoop perPage>` takes a number or \"all\", not {}",
                            n.ty.describe()
                        ),
                        "write `perPage={20}`, or `perPage=\"all\"` for every item on one page",
                    );
                }
                (n.php, n.ty.str_literal() != Some("all"))
            }
        };
        let inherit = match get("inherit") {
            None => "true".to_string(),
            Some(v) => {
                let out = self.expr(v)?;
                let out = self.finish_value(out, v.span)?;
                if !assignable(&out.ty, &Ty::union([Ty::Bool, Ty::Undefined])) {
                    return err_help(
                        v.span,
                        format!("`<CollectionLoop inherit>` takes a boolean, not {}", out.ty.describe()),
                        "write `inherit={false}` to list every item on a term's page too",
                    );
                }
                // Omission and explicit undefined both inherit the term.
                if out.ty.is_bool() {
                    out.php
                } else {
                    format!("{} !== false", out.wrapped())
                }
            }
        };
        let class = match get("className") {
            None => "null".to_string(),
            Some(v) => {
                let out = self.expr(v)?;
                let out = self.finish_value(out, v.span)?;
                if !assignable(&out.ty, &Ty::union([Ty::Str, Ty::Null, Ty::Undefined])) {
                    return err(
                        v.span,
                        format!("`<CollectionLoop className>` takes a string, not {}", out.ty.describe()),
                    );
                }
                out.php
            }
        };
        let Some(child) = get("children") else {
            return err_help(
                span,
                "`<CollectionLoop>` needs a function that renders one item",
                example,
            );
        };
        // Markup, text or several children: the loop has nothing to call for each item.
        if matches!(child.kind, ExprKind::Jsx(_) | ExprKind::Str(_) | ExprKind::Array(_)) {
            return err_help(
                child.span,
                "`<CollectionLoop>`'s child is a function that renders one item",
                example,
            );
        }
        let item = self.callback(child, &[row.clone(), Ty::Num, Ty::Array(Box::new(row))])?;
        if let Ty::Fn(_, rendered) = &item.ty {
            self.jsx_child_type(rendered, child.span)?;
        }
        self.uses("read", key, at);
        // The page lists the kind: a write to any of its items purges it, as for `list()`.
        self.route_dep(RouteDependency::List {
            collection: table.clone(),
        });
        if paged && self.schema.app.is_some() {
            self.route_effects.paged.insert(self.current.clone());
        }
        Ok(Out::atom(
            format!(
                "\\SpacePress\\Render\\CollectionLoop::render({}, {opts}, {per_page}, {inherit}, {class}, {}, {empty})",
                php_str(&table),
                item.php
            ),
            Ty::Html,
        ))
    }

    /// `notFound()` and `redirect(url, status?)`: they never return.
    pub(super) fn app_call(&mut self, name: &str, args: &[ArrEl], span: Span) -> Result<Out> {
        if !matches!(name, "notFound" | "headings" | "blocks" | "footnotes" | "apiReference") {
            self.route_opaque(name);
        }
        match name {
            "useFormState" => self.use_form_state(args, span),
            "headings" | "blocks" | "footnotes" | "apiReference" => self.content_call(name, args, span),
            "notFound" => {
                if !args.is_empty() {
                    return err_help(span, "`notFound()` takes no arguments", "call `notFound()`");
                }
                Ok(Out::atom("\\SpacePress\\Render\\Halt::notFound()", Ty::Never))
            }
            "redirect" => {
                if args.is_empty() || args.len() > 2 {
                    return err_help(
                        span,
                        "`redirect()` takes a URL and an optional status",
                        "call `redirect(\"/login\")` or `redirect(url, 301)`",
                    );
                }
                let url = self.arg(args, 0, span, "a URL")?;
                if let ExprKind::Str(literal) = &url.kind
                    && !safe_url(literal)
                {
                    return err_help(
                        url.span,
                        format!("\"{literal}\" isn't a URL a page can redirect to"),
                        "use a path like \"/login\" or an http(s) URL",
                    );
                }
                let u = self.expr(url)?;
                let u = self.finish_value(u, url.span)?;
                if !assignable(&u.ty, &Ty::Str) {
                    return err(
                        url.span,
                        format!("`redirect()` needs a string URL, not {}", u.ty.describe()),
                    );
                }
                let status = match args.get(1) {
                    None => "302".to_string(),
                    Some(ArrEl::Item(e)) => {
                        let v = match &e.kind {
                            ExprKind::Num(n) if [301.0, 302.0, 303.0, 307.0, 308.0].contains(n) => *n as i64,
                            _ => {
                                return err_help(
                                    e.span,
                                    "a redirect status is 301, 302, 303, 307 or 308",
                                    "write the status as a number literal",
                                );
                            }
                        };
                        v.to_string()
                    }
                    Some(ArrEl::Spread(x)) => return err(x.span, "spread arguments aren't supported here"),
                };
                Ok(Out::atom(
                    format!("\\SpacePress\\Render\\Halt::redirect({}, {status})", u.php),
                    Ty::Never,
                ))
            }
            other => err_help(
                span,
                format!("`{other}` is a component"),
                format!("render it as JSX: `<{other} … />`"),
            ),
        }
    }

    /// `<Content value>`, `<Html value>` and `<Link href>`: the props object is the JSX's.
    pub(super) fn app_component(&mut self, name: &str, props: &Expr, span: Span) -> Result<Out> {
        if name == "LoginForm" {
            self.route_private();
        }
        if !matches!(
            name,
            "CollectionLoop" | "FileList" | "Html" | "Image" | "Link" | "Pagination" | "Search"
        ) {
            self.route_opaque(name);
        }
        let ExprKind::Object(fields) = &props.kind else {
            unreachable!("lowering builds a props object literal")
        };
        let mut named: Vec<(&str, &Expr)> = Vec::new();
        for p in fields {
            match p {
                Prop::KV(PropKey::Static(k), v) => named.push((k.as_str(), v)),
                Prop::Spread(x) => {
                    return err_help(
                        x.span,
                        format!("`<{name}>` takes no spread props"),
                        "write each prop out",
                    );
                }
                _ => return err(span, format!("`<{name}>` takes named props")),
            }
        }
        let allowed: &[&str] = match name {
            "EmailHtml" => &["lang", "children"],
            "EmailBody" | "EmailText" => &["children"],
            "EmailButton" => &["href", "children"],
            "Content" => &["value", "components", "for"],
            "Html" => &["value"],
            "FileList" => &["paths"],
            "CollectionLoop" => &[
                "kind",
                "where",
                "orderBy",
                "with",
                "empty",
                "perPage",
                "inherit",
                "className",
                "children",
            ],
            "Comments" => &["for", "className"],
            "Live" => &["id", "children"],
            "LoginForm" => &["className", "submitLabel", "notices", "links"],
            "Pagination" => &["page", "pages", "param", "className", "aria-label"],
            "Search" => &["action", "label", "placeholder", "className"],
            "TemplatePart" => &["slug", "tagName", "className"],
            "SearchResults" => &["kind", "q", "page", "perPage", "className"],
            "Image" => &[
                "src",
                "alt",
                "width",
                "height",
                "sizes",
                "priority",
                "loading",
                "decoding",
                "className",
                "id",
                "style",
            ],
            "Link" => &[
                "href",
                "children",
                "className",
                "prefetch",
                "reloadDocument",
                "requireAuth",
                "id",
                "title",
                "rel",
                "target",
                "aria-current",
            ],
            _ => &[],
        };
        for (k, v) in &named {
            if !allowed.contains(k) {
                return err_help(
                    v.span,
                    format!("`<{name}>` has no prop `{k}`"),
                    format!("use {}", allowed.join(", ")),
                );
            }
        }
        let get = |k: &str| named.iter().find(|(n, _)| *n == k).map(|(_, v)| *v);
        match name {
            "EmailHtml" | "EmailBody" | "EmailText" | "EmailButton" => {
                let attr = match name {
                    "EmailHtml" => Some("lang"),
                    "EmailButton" => Some("href"),
                    _ => None,
                };
                let attr = match attr.and_then(get) {
                    Some(value) => {
                        let out = self.expr(value)?;
                        let out = self.finish_value(out, value.span)?;
                        if !assignable(&out.ty, &Ty::Str) {
                            return err(value.span, "this email attribute must be a string");
                        }
                        out.php
                    }
                    None => "null".into(),
                };
                let children = if let Some(value) = get("children") {
                    let out = self.expr(value)?;
                    let out = self.finish_value(out, value.span)?;
                    self.jsx_child_type(&out.ty, value.span)?;
                    out.php
                } else {
                    "null".into()
                };
                Ok(Out::atom(
                    format!(
                        "\\SpacePress\\Render\\Email::component({}, {attr}, {children})",
                        php_str(name)
                    ),
                    Ty::Html,
                ))
            }
            "Comments" => self.comments_component(get("for"), get("className"), span),
            "Live" => {
                // The id names the region to the subscription endpoint, so it is written in the
                // source: stable across renders and builds, whatever else in the file moves.
                let help = "write `<Live id=\"comments\">…</Live>` with an id of lowercase letters, digits and dashes";
                let id = match get("id") {
                    Some(Expr {
                        kind: ExprKind::Str(id),
                        ..
                    }) if !id.is_empty()
                        && id.len() <= 64
                        && id.starts_with(|c: char| c.is_ascii_lowercase() || c.is_ascii_digit())
                        && id
                            .chars()
                            .all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == '-') =>
                    {
                        id.clone()
                    }
                    Some(other) => return err_help(other.span, "`<Live id>` is a literal id", help),
                    None => return err_help(span, "`<Live>` needs an `id`", help),
                };
                if self.client.is_some() {
                    return err_help(
                        span,
                        "`<Live>` is for server components",
                        "in a \"use client\" component, keep a read current with `useLive`",
                    );
                }
                let children = match get("children") {
                    Some(c) => {
                        let v = self.expr(c)?;
                        let v = self.finish_value(v, c.span)?;
                        self.jsx_child_type(&v.ty, c.span)?;
                        v.php
                    }
                    None => "null".into(),
                };
                // The children render inside the region's closure, so the endpoint can render the
                // region alone and record only its reads.
                Ok(Out::atom(
                    format!(
                        "\\SpacePress\\Render\\Live::region({}, fn () => {children})",
                        php_str(&id)
                    ),
                    Ty::Html,
                ))
            }
            "FileList" => {
                let Some(paths) = get("paths") else {
                    return err_help(
                        span,
                        "`<FileList>` needs `paths`",
                        "write `<FileList paths={['/downloads/guide.pdf']} />`",
                    );
                };
                let out = self.expr(paths)?;
                let out = self.finish_value(out, paths.span)?;
                if !assignable(&out.ty, &Ty::Array(Box::new(Ty::Str))) {
                    return err(paths.span, "`<FileList paths>` takes an array of strings");
                }
                Ok(Out::atom(
                    format!("\\SpacePress\\Render\\FileList::render({})", out.php),
                    Ty::Html,
                ))
            }
            "Pagination" => {
                let mut arg = |k: &str, want: Ty, default: Option<&str>| -> Result<String> {
                    let wanted = match &want {
                        Ty::Num => "a number".to_string(),
                        Ty::Str => "a string".to_string(),
                        other => other.describe(),
                    };
                    match get(k) {
                        None => default.map(str::to_string).ok_or_else(|| {
                            crate::diag::Diag::new(span, format!("`<Pagination>` needs `{k}`"))
                                .help("write `<Pagination page={search.page} pages={Math.ceil(total / 20)} />`")
                        }),
                        Some(v) => {
                            let out = self.expr(v)?;
                            let out = self.finish_value(out, v.span)?;
                            if !assignable(&out.ty, &want) {
                                return err(
                                    v.span,
                                    format!("`<Pagination {k}>` takes {wanted}, not {}", out.ty.describe()),
                                );
                            }
                            Ok(out.php)
                        }
                    }
                };
                let page = arg("page", Ty::Num, None)?;
                let pages = arg("pages", Ty::Num, None)?;
                let param = arg("param", Ty::Str, Some("'page'"))?;
                let optional = Ty::union([Ty::Str, Ty::Null, Ty::Undefined]);
                let class = arg("className", optional.clone(), Some("null"))?;
                let label = arg("aria-label", optional, Some("null"))?;
                Ok(Out::atom(
                    format!("\\SpacePress\\Render\\Pagination::render({page}, {pages}, {param}, {class}, {label})"),
                    Ty::Html,
                ))
            }
            "Search" | "SearchResults" => self.search_component(name, &named, span),
            "CollectionLoop" => self.collection_loop(&named, span),
            "TemplatePart" => {
                if self.client.is_some() {
                    return err_help(
                        span,
                        "`<TemplatePart>` is for server components",
                        "place the theme's parts in a layout or page",
                    );
                }
                let mut arg = |k: &str, want: Ty| -> Result<Option<String>> {
                    match get(k) {
                        None => Ok(None),
                        Some(v) => {
                            let out = self.expr(v)?;
                            let out = self.finish_value(out, v.span)?;
                            if !assignable(&out.ty, &want) {
                                return err(
                                    v.span,
                                    format!(
                                        "`<TemplatePart {k}>` takes {}, not {}",
                                        want.describe(),
                                        out.ty.describe()
                                    ),
                                );
                            }
                            Ok(Some(out.php))
                        }
                    }
                };
                let Some(slug) = arg("slug", Ty::Str)? else {
                    return err_help(
                        span,
                        "`<TemplatePart>` needs `slug`",
                        "write `<TemplatePart slug=\"header\" />`: the slug of one of the theme's template parts",
                    );
                };
                let optional = Ty::union([Ty::Str, Ty::Null, Ty::Undefined]);
                let tag = arg("tagName", optional.clone())?.unwrap_or_else(|| "null".into());
                let class = arg("className", optional)?.unwrap_or_else(|| "null".into());
                Ok(Out::atom(
                    format!("\\SpacePress\\Wp\\BlockTemplates::part({slug}, {tag}, {class})"),
                    Ty::Html,
                ))
            }
            "LoginForm" => {
                let mut arg = |k: &str, want: Ty| -> Result<String> {
                    match get(k) {
                        None => Ok("null".into()),
                        Some(v) => {
                            let out = self.expr(v)?;
                            let out = self.finish_value(out, v.span)?;
                            if !assignable(&out.ty, &want) {
                                return err(
                                    v.span,
                                    format!("`<LoginForm {k}>` takes {}, not {}", want.describe(), out.ty.describe()),
                                );
                            }
                            Ok(out.php)
                        }
                    }
                };
                let optional = Ty::union([Ty::Str, Ty::Null, Ty::Undefined]);
                let class = arg("className", optional.clone())?;
                let submit = arg("submitLabel", optional)?;
                let flag = Ty::union([Ty::Bool, Ty::Undefined]);
                let notices = arg("notices", flag.clone())?;
                let links = arg("links", flag)?;
                Ok(Out::atom(
                    format!("\\SpacePress\\Render\\LoginView::form({class}, {submit}, {notices}, {links})"),
                    Ty::Html,
                ))
            }
            "Content" | "Html" => {
                let Some(value) = get("value") else {
                    return err_help(
                        span,
                        format!("`<{name}>` needs `value`"),
                        format!("write `<{name} value={{…}} />`"),
                    );
                };
                // A literal is the author's own markup; anything else is data and goes through kses.
                let trusted = name == "Html" && matches!(value.kind, ExprKind::Str(_) | ExprKind::Template(..));
                let v = self.expr(value)?;
                let v = self.finish_value(v, value.span)?;
                if !assignable(&v.ty, &Ty::union([Ty::Str, Ty::Undefined, Ty::Null])) {
                    return err(
                        value.span,
                        format!("`<{name} value>` takes a string, not {}", v.ty.describe()),
                    );
                }
                if name == "Content" {
                    let post_id_php: Option<String> = if let Some(for_expr) = get("for") {
                        let f_out = self.expr(for_expr)?;
                        let f_out = self.finish_value(f_out, for_expr.span)?;
                        let matched_collection = self.schema.collections.values().find(|c| {
                            let row = self.row_accepting_with_relations(&c.table);
                            assignable(&f_out.ty, &row) || assignable(&f_out.ty, &row.nullable())
                        });
                        if let Some(c) = matched_collection {
                            if !c.editor {
                                return err_help(
                                    for_expr.span,
                                    format!(
                                        "`<Content for>` takes a post-backed collection item, not custom table `{}`",
                                        c.key
                                    ),
                                    "pass a row from a collection backed by WordPress posts",
                                );
                            }
                            Some(format!("\\SpacePress\\Content\\Nav::id({})", f_out.php))
                        } else {
                            let mut id_fields = IndexMap::new();
                            id_fields.insert("id".to_string(), (Ty::Num, false));
                            let id_obj = Ty::union([Ty::Obj(id_fields), Ty::Null, Ty::Undefined]);
                            if assignable(&f_out.ty, &id_obj) {
                                Some(format!("\\SpacePress\\Content\\Nav::id({})", f_out.php))
                            } else {
                                return err_help(
                                    for_expr.span,
                                    format!(
                                        "`<Content for>` takes a post-backed collection item, not {}",
                                        f_out.ty.describe()
                                    ),
                                    "pass the loaded item, e.g. `<Content value={body} for={item} />`",
                                );
                            }
                        }
                    } else if let ExprKind::Member { obj, prop, .. } = &unwrap_chain(value).kind
                        && is_pure_ref_expr(obj)
                    {
                        self.attempt(|this| {
                            let obj_out = this.expr(obj)?;
                            this.finish_value(obj_out, obj.span)
                        })
                        .ok()
                        .and_then(|obj_out| {
                            let is_post_content = self.schema.collections.values().any(|c| {
                                c.editor && c.content.as_deref() == Some(prop.as_str()) && {
                                    let row = self.row_accepting_with_relations(&c.table);
                                    assignable(&obj_out.ty, &row) || assignable(&obj_out.ty, &row.nullable())
                                }
                            });
                            is_post_content.then(|| format!("\\SpacePress\\Content\\Nav::id({})", obj_out.php))
                        })
                    } else {
                        None
                    };

                    let mut compiled_entries: Vec<String> = Vec::new();
                    if let Some(components_expr) = get("components") {
                        if self.client.is_some() {
                            return err_help(
                                components_expr.span,
                                "`<Content components>` is for server components",
                                "render `<Content value={…} components={{ … }} />` in a server page or component",
                            );
                        }
                        let ExprKind::Object(entries) = &components_expr.kind else {
                            return err_help(
                                components_expr.span,
                                "`<Content components>` must be an object literal",
                                "write `<Content value={item.content} components={{ code: CodeBlock, accordion: FaqAccordion }} />`",
                            );
                        };
                        let mut seen: HashSet<String> = HashSet::new();
                        for prop in entries {
                            let (key, val_expr) = match prop {
                                Prop::KV(PropKey::Static(k), val) => (k.as_str(), val),
                                Prop::Spread(x) => {
                                    return err_help(
                                        x.span,
                                        "`<Content components>` doesn't support spread properties",
                                        "list each block override directly in the object literal",
                                    );
                                }
                                Prop::KV(PropKey::Computed(k), _) => {
                                    return err_help(
                                        k.span,
                                        "`<Content components>` keys must be static names",
                                        "use `code`, `footnotes`, `accordion`, `quote`, `table`, or a literal block name like `\"core/code\"`",
                                    );
                                }
                                Prop::NullPrototype => {
                                    return err_help(
                                        components_expr.span,
                                        "`<Content components>` doesn't support `__proto__`",
                                        "list each block override by name",
                                    );
                                }
                            };
                            let Some((block_name, props_ty)) = content::content_component_spec(key) else {
                                return err_help(
                                    val_expr.span,
                                    format!("`<Content components>` doesn't recognize `{key}`"),
                                    "use `code`, `footnotes`, `accordion`, `quote`, `table`, or a full block name like `\"core/code\"`",
                                );
                            };
                            if !seen.insert(block_name.clone()) {
                                return err_help(
                                    val_expr.span,
                                    format!("`<Content components>` overrides `{block_name}` more than once"),
                                    "keep one entry per block",
                                );
                            }
                            let cb = self.callback(val_expr, &[props_ty])?;
                            if let Ty::Fn(_, ret) = &cb.ty {
                                if matches!(ret.as_ref(), Ty::Promise(_)) {
                                    return err_help(
                                        val_expr.span,
                                        format!("`<Content components>` renderer for `{key}` can't be async"),
                                        "WordPress renders blocks synchronously; remove `async` and `await`",
                                    );
                                }
                                self.jsx_child_type(ret, val_expr.span)?;
                            }
                            compiled_entries.push(format!("{} => {}", php_str(&block_name), cb.php));
                        }
                    }

                    let call = match (compiled_entries.is_empty(), post_id_php) {
                        (false, Some(pid)) => format!(
                            "\\SpacePress\\Render\\Markup::content({}, [{}], {pid})",
                            v.php,
                            compiled_entries.join(", ")
                        ),
                        (false, None) => format!(
                            "\\SpacePress\\Render\\Markup::content({}, [{}])",
                            v.php,
                            compiled_entries.join(", ")
                        ),
                        (true, Some(pid)) => format!("\\SpacePress\\Render\\Markup::content({}, null, {pid})", v.php),
                        (true, None) => format!("\\SpacePress\\Render\\Markup::content({})", v.php),
                    };
                    return Ok(Out::atom(call, Ty::Html));
                }
                let f = if trusted { "trusted" } else { "kses" };
                Ok(Out::atom(
                    format!("\\SpacePress\\Render\\Markup::{f}({})", v.php),
                    Ty::Html,
                ))
            }
            "Image" => {
                let Some(src) = get("src") else {
                    return err_help(span, "`<Image>` needs `src`", "write `<Image src={hero} alt=\"…\" />`");
                };
                if get("alt").is_none() {
                    return err_help(
                        span,
                        "`<Image>` needs `alt`",
                        "pass a description (`alt=\"…\"`), or `alt=\"\"` for a decorative image",
                    );
                }
                if let ExprKind::Str(literal) = &src.kind
                    && !safe_url(literal)
                {
                    return err_help(
                        src.span,
                        format!("\"{literal}\" isn't a URL an image can load"),
                        "use an imported image, a path like \"/hero.png\", or an http(s) URL",
                    );
                }
                let mut attrs = Vec::new();
                for (k, v) in &named {
                    let out = self.expr(v)?;
                    let out = self.finish_value(out, v.span)?;
                    if *k == "priority" && !assignable(&out.ty, &Ty::union([Ty::Bool, Ty::Undefined])) {
                        return err(
                            v.span,
                            format!("`<Image priority>` takes boolean, not {}", out.ty.describe()),
                        );
                    }
                    if matches!(*k, "width" | "height")
                        && !assignable(&out.ty, &Ty::union([Ty::Num, Ty::Str, Ty::Undefined]))
                    {
                        return err(
                            v.span,
                            format!("`<Image {k}>` takes number or string, not {}", out.ty.describe()),
                        );
                    }
                    if matches!(*k, "alt" | "sizes" | "loading" | "decoding" | "className" | "id")
                        && !assignable(&out.ty, &Ty::union([Ty::Str, Ty::Null, Ty::Undefined]))
                    {
                        return err(v.span, format!("`<Image {k}>` takes string, not {}", out.ty.describe()));
                    }
                    attrs.push(format!("{} => {}", php_str(k), out.php));
                }
                Ok(Out::atom(
                    format!("\\SpacePress\\Render\\Markup::image([{}])", attrs.join(", ")),
                    Ty::Html,
                ))
            }
            "Link" => {
                let Some(href) = get("href") else {
                    return err_help(
                        span,
                        "`<Link>` needs `href`",
                        "write `<Link href=\"/about\">About</Link>`",
                    );
                };
                if let ExprKind::Str(literal) = &href.kind
                    && !safe_url(literal)
                {
                    return err_help(
                        href.span,
                        format!("\"{literal}\" isn't a URL a link can point to"),
                        "use a path like \"/about\", or an http(s) or mailto URL",
                    );
                }
                let mut attrs = Vec::new();
                for (k, v) in &named {
                    if *k == "children" {
                        continue;
                    }
                    let out = self.expr(v)?;
                    let out = self.finish_value(out, v.span)?;
                    let want = if matches!(*k, "prefetch" | "reloadDocument" | "requireAuth") {
                        Ty::union([Ty::Bool, Ty::Undefined])
                    } else {
                        Ty::union([Ty::Str, Ty::Null, Ty::Undefined])
                    };
                    if !assignable(&out.ty, &want) {
                        return err(
                            v.span,
                            format!("`<Link {k}>` takes {}, not {}", want.describe(), out.ty.describe()),
                        );
                    }
                    attrs.push(format!("{} => {}", php_str(k), out.php));
                }
                let children = match get("children") {
                    Some(c) => {
                        let v = self.expr(c)?;
                        let v = self.finish_value(v, c.span)?;
                        self.jsx_child_type(&v.ty, c.span)?;
                        v.php
                    }
                    None => "null".into(),
                };
                Ok(Out::atom(
                    format!("\\SpacePress\\Render\\Markup::link([{}], {children})", attrs.join(", ")),
                    Ty::Html,
                ))
            }
            _ => unreachable!("only components reach here"),
        }
    }
}

/// Unwraps `ExprKind::Chain` wrappers produced by optional chaining (`row?.content`).
fn unwrap_chain(mut e: &Expr) -> &Expr {
    while let ExprKind::Chain(inner) = &e.kind {
        e = inner;
    }
    e
}

/// Whether `e` is a side-effect-free identifier or property chain (`row`, `data.row`).
fn is_pure_ref_expr(e: &Expr) -> bool {
    match &unwrap_chain(e).kind {
        ExprKind::Ident(_) => true,
        ExprKind::Member { obj, .. } => is_pure_ref_expr(obj),
        _ => false,
    }
}
