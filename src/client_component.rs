//! Generator B: a `"use client"` component compiled to the WordPress Interactivity API
//! (docs/decisions/2026-11-08-tsx-to-php.md, "Code generator B"; docs/spec/rendering.md §4.1).
//!
//! A client component is analysed once, from its IR:
//! - its `useState` calls become fields of the root element's `data-wp-context`, seeded from their
//!   initial values (the component's props, or literals);
//! - other `const`s in its body are derived values: `state` getters in the store;
//! - functions it passes to `on*` attributes, and its `useEffect`/`useMount`/`useEvent` callbacks,
//!   become actions and callbacks;
//! - `sharedState({...})` exported from the module is the state of a store of the module's own, which
//!   every component in the file reads.
//!
//! The server HTML comes from generator A (compile.rs), which asks [`Analysis`] how each reference
//! in the markup maps to a directive. This module writes the store module, plain JavaScript that
//! imports only `@wordpress/interactivity`. No bundler runs: client files may import only other
//! relative modules of the same kind (none yet), so there is nothing to bundle.

use crate::diag::{Diag, Result, Span};
use crate::ir::*;
use std::collections::{BTreeMap, BTreeSet};
use std::fmt::Write as _;
use std::rc::Rc;

/// Standard React hooks supported in Interactivity API `"use client"` components (imported from `"react"`).
pub const REACT_HOOKS: &[&str] = &["useState", "useEffect", "useRef"];

/// SpacePress-specific client hooks (imported from `"spacepress/react"` or `"@spacepress/client/react"`).
pub const CLIENT_HOOKS: &[&str] = &[
    "useMount",
    "useEvent",
    "sharedState",
    "useQuery",
    "useLive",
    "useMutation",
    "uploadFile",
    "useUpload",
];

/// Honest signal hooks for `"use interactive"` components (imported from `"spacepress/interactive"`).
pub const INTERACTIVE_HOOKS: &[&str] = &[
    "useSignal",
    "useWatch",
    "useMount",
    "useEvent",
    "useRef",
    "sharedState",
    "useQuery",
    "useLive",
    "useMutation",
    "uploadFile",
    "useUpload",
];

/// All hooks supported by the Interactivity API client component compiler.
pub const HOOKS: &[&str] = &[
    "useState",
    "useSignal",
    "useEffect",
    "useWatch",
    "useMount",
    "useEvent",
    "useRef",
    "sharedState",
    "useQuery",
    "useLive",
    "useMutation",
    "uploadFile",
    "useUpload",
];

/// What `useUpload()` returns besides its state. Those of a mutation's `uploads` are the same without `start`.
const UPLOAD_METHODS: &[&str] = &["start", "pause", "resume", "retry", "cancel", "remove", "clear"];

/// A property named by a dot or a string literal in brackets.
fn named_property(expr: &Expr) -> Option<(&Expr, &str)> {
    match &expr.kind {
        ExprKind::Member { obj, prop, .. } => Some((obj, prop)),
        ExprKind::Index { obj, index, .. } if let ExprKind::Str(prop) = &index.kind => Some((obj, prop)),
        _ => None,
    }
}

fn is_live_read(op: &str) -> bool {
    matches!(op, "list" | "get" | "count" | "paginate")
}

/// A reactive watch callback (`useWatch(fn)` or `useEffect(fn, deps)`).
#[derive(Debug)]
pub struct WatchEffect {
    pub name: String,
    pub func: Rc<Func>,
    /// `None` for `useWatch(fn)` or `useEffect(fn)` (auto-tracking reactive watch).
    /// `Some(exprs)` for `useEffect(fn, [dep1, ...])` (shallow `Object.is` dependency tracking).
    pub deps: Option<Vec<Expr>>,
}

/// What a reference in a client component's markup or code reads.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Binding {
    /// A `useState` value: `context.<name>`; its setter is `set`.
    State { setter: Option<String> },
    /// A `useState` setter.
    Setter { field: String },
    /// A prop: also a context field, seeded from the prop.
    Prop,
    /// A derived `const`: `state.<name>`.
    Derived,
    /// A handler function: `actions.<name>`.
    Action,
    /// A `useRef()`: the element whose `ref={name}` names it.
    Ref,
    /// A server action the file imports (its registered name): called through `fetch`.
    ServerAction(String),
    /// Generated `api` object imported from `<dir>/_generated/api`.
    GeneratedApi,
    /// A `useMutation(api.actions.<name>)` handle: reactive `{ pending, error }` + `.mutate(...)` / `.reset()`.
    Mutation(String),
    /// `uploadFile` imported from `"spacepress/react"`: uploads to a `files()` bucket via `spacepress/client`.
    UploadFile,
    /// `const photos = useUpload(api.<bucket>)`: reactive `{ files, loaded, total, pending }` + [`UPLOAD_METHODS`].
    Upload,
    /// `sharedState` exported from this module: the state of the module's own store.
    Shared,
    /// An imported CSS module's class map, known at build time: inlined as a JavaScript object.
    Static(String),
}

/// One derived getter in the store: its expression and the reactive list items in scope where it
/// was written (empty for component-level derived `const`s).
#[derive(Debug, Clone)]
pub struct Derived {
    pub name: String,
    pub expr: Expr,
    pub items: BTreeSet<String>,
}

/// One action handler in the store: its function and the reactive list items in scope where it was
/// written (empty for component-level handlers).
#[derive(Debug, Clone)]
pub struct Action {
    pub name: String,
    pub func: Rc<Func>,
    pub items: BTreeSet<String>,
}

/// One `useQuery(...)` / `useLive(...)` subscription in a client component.
#[derive(Debug, Clone)]
pub struct LiveQuery {
    pub field: String,
    pub kind: String,
    pub op: String,
    pub id: Option<Expr>,
    pub query: Expr,
    pub enabled: Expr,
    pub reactive: bool,
}

/// One `useMutation(api.<action>, { optimistic? })` binding in a client component.
#[derive(Debug, Clone)]
pub struct MutationSpec {
    pub field: String,
    pub action: String,
    pub optimistic: Option<Rc<Func>>,
    /// The action has `f.upload()` inputs: the state holds their `uploads`.
    pub takes_files: bool,
}

/// One `const photos = useUpload(api.<bucket>, { for? })` binding in a client component.
#[derive(Debug, Clone)]
pub struct UploadSpec {
    pub field: String,
    pub bucket: String,
    /// The `f.upload()` input the files are for: `submitReport.attachment`.
    pub purpose: Option<String>,
}

#[derive(Debug, Default)]
pub struct Analysis {
    /// `<app>/<Component>`.
    pub namespace: String,
    /// The requested loading policy, if the component can start asynchronously.
    loading: Option<IslandLoading>,
    pub bindings: BTreeMap<String, Binding>,
    /// useState fields in source order: (field, initial expression).
    pub state: Vec<(String, Expr)>,
    /// Derived consts and markup getters in source order.
    pub derived: Vec<Derived>,
    /// The derived consts whose value can change in the browser ([`Analysis::dynamic_derived`]).
    pub dynamic: BTreeSet<String>,
    /// Named and inline handler functions (`const inc = () => …` / `function inc() {…}`).
    pub actions: Vec<Action>,
    /// Inline handlers in JSX get a generated name: span → name.
    pub inline: BTreeMap<(u32, u32), String>,
    /// `useEffect(fn, deps)` / `useWatch(fn)` (watch) and `useMount(fn)` / `useEffect(fn, [])` (init) callbacks.
    pub watch: Vec<WatchEffect>,
    pub init: Vec<(String, Rc<Func>)>,
    /// `useEvent("resize", fn)` / `useEvent("keydown", fn, "document")`: (target, event, callback name).
    pub events: Vec<(String, String, String)>,
    /// Server actions called from handlers or `useMutation(...)`.
    pub server_actions: BTreeSet<String>,
    /// Private file buckets uploaded to via `uploadFile(bucket, file, opts?)`.
    pub file_uploads: BTreeSet<String>,
    /// Static assets imported by this client component (resolved through `getConfig(ns).assets`).
    pub assets: BTreeMap<String, crate::schema::IslandAsset>,
    /// Module-level `export const x = sharedState({...})`: (name, initial object).
    pub shared: Vec<(String, Expr)>,
    /// The store that holds them, `<app>/<module path>`: one for every component in the file.
    shared_namespace: String,
    /// What the store module calls that state: a name the source doesn't use, so no local hides it.
    shared_local: String,
    /// The props the component destructures, in order.
    pub props: Vec<String>,
    /// `const todos = useQuery(api.todos.list, reactiveArgs)` / `useLive(api.todos.list({ ... }))`.
    /// The field is a context value `{ data, error, loading }` the server seeds and the browser keeps current.
    pub live: Vec<LiveQuery>,
    /// `const add = useMutation(api.addNote, { optimistic? })`.
    /// The field is a reactive context object `{ pending, error }`.
    pub mutations: Vec<MutationSpec>,
    pub uploads: Vec<UploadSpec>,
    /// Every action with `f.upload()` inputs.
    file_actions: BTreeSet<String>,
    /// Each `useRef()` an element's `ref={name}` attached, with that attribute's place in the
    /// source (generator A records them; a conditional's element compiles twice).
    pub refs: BTreeMap<String, (u32, u32)>,
    /// Names the module declares or imports at its top level. One that shares a browser global's
    /// name (`const fetch = …`) is the module's, which the browser doesn't have, so it is refused
    /// rather than read as the global.
    pub module_names: BTreeSet<String>,
    /// The [`Self::module_names`] that are imports.
    imported: BTreeSet<String>,
    /// Component-level bindings (props, derived getters) referenced directly by emitted JSX directives.
    pub directive_refs: BTreeSet<String>,
}

#[derive(Debug, serde::Serialize)]
#[serde(rename_all = "lowercase")]
enum IslandLoading {
    Visible,
    Idle,
    Interaction,
    Media(String),
}

impl IslandLoading {
    fn parse(expr: &Expr) -> Result<Option<Self>> {
        match &expr.kind {
            ExprKind::As(inner, _) => return Self::parse(inner),
            ExprKind::Str(s) => match s.as_str() {
                "eager" => return Ok(None),
                "visible" => return Ok(Some(Self::Visible)),
                "idle" => return Ok(Some(Self::Idle)),
                "interaction" => return Ok(Some(Self::Interaction)),
                _ => {}
            },
            ExprKind::Object(props) => {
                if let [Prop::KV(PropKey::Static(key), value)] = props.as_slice()
                    && key == "media"
                    && let ExprKind::Str(query) = &value.kind
                    && !query.trim().is_empty()
                {
                    return Ok(Some(Self::Media(query.clone())));
                }
            }
            _ => {}
        }
        Err(refuse(
            expr.span,
            "invalid islandLoading policy",
            "export a literal \"visible\", \"idle\", \"interaction\", \"eager\", or { media: \"(min-width: 60rem)\" }",
        ))
    }

    fn as_loading_str(&self) -> String {
        match self {
            Self::Visible => "visible".to_string(),
            Self::Idle => "idle".to_string(),
            Self::Interaction => "interaction".to_string(),
            Self::Media(q) => format!("media:{q}"),
        }
    }
}

/// Parses and validates an `export const islandLoading = ...` initializer into the wire policy
/// string (`"visible"`, `"idle"`, or `"media:<query>"`; `None` for `"eager"`).
pub(crate) fn parse_island_loading(expr: &Expr) -> Result<Option<String>> {
    Ok(IslandLoading::parse(expr)?.map(|policy| policy.as_loading_str()))
}

pub(crate) fn refuse(span: Span, message: impl Into<String>, help: impl Into<String>) -> Diag {
    Diag::new(span, message).help(help)
}

/// The hook a callee names, if it is one imported from `"spacepress/client"`.
fn hook<'a>(callee: &Expr, hooks: &'a BTreeMap<String, &'static str>) -> Option<&'a str> {
    match &callee.kind {
        ExprKind::Ident(n) => hooks.get(n).copied(),
        _ => None,
    }
}

pub struct ClientImports {
    pub hooks: BTreeMap<String, &'static str>,
    pub api_locals: BTreeSet<String>,
    pub others: Vec<(String, String)>,
}

/// Local names bound to `"react"` and `"spacepress/react"` hooks in `module`, generated `api`
/// bindings from `<dir>/_generated/api`, and server actions it imports.
pub fn imports(module: &Module, program: &crate::loader::Program) -> ClientImports {
    let mut hooks = BTreeMap::new();
    let mut api_locals = BTreeSet::new();
    let mut others = Vec::new();
    for stmt in &module.body {
        if let Stmt::Import { source, specs, .. } = stmt {
            let is_api = crate::loader::is_generated_api_import(&program.root, &program.layout, &module.path, source);
            for spec in specs {
                if spec.type_only {
                    continue;
                }
                let table = if source == crate::loader::REACT_MODULE {
                    Some(REACT_HOOKS)
                } else if crate::loader::is_interactive_module(source) {
                    Some(INTERACTIVE_HOOKS)
                } else if crate::loader::is_client_react_module(source) {
                    Some(CLIENT_HOOKS)
                } else {
                    None
                };
                if let Some(table) = table {
                    if let ImportName::Named(n) = &spec.imported
                        && let Some(h) = table.iter().find(|h| **h == n.as_str())
                    {
                        hooks.insert(spec.local.clone(), *h);
                    }
                } else if is_api {
                    if let ImportName::Named(n) = &spec.imported
                        && n == "api"
                    {
                        api_locals.insert(spec.local.clone());
                    }
                } else if let ImportName::Named(n) = &spec.imported {
                    others.push((spec.local.clone(), n.clone()));
                }
            }
        }
    }
    ClientImports {
        hooks,
        api_locals,
        others,
    }
}

/// Where a component's files may go.
#[derive(Default)]
pub struct FileTargets {
    /// The registered `files()` buckets, which `uploadFile(...)` and `useUpload(...)` name.
    pub buckets: BTreeSet<String>,
    /// Each `f.upload()` input (`submitReport.attachment`) and its bucket.
    pub inputs: BTreeMap<String, String>,
}

/// Analyses one client component: `f` is its function, `module` its module, `actions` the
/// registered server action names its imports may bind.
pub fn analyse(
    namespace: String,
    f: &Func,
    module: &Module,
    program: &crate::loader::Program,
    server_actions: &BTreeSet<String>,
    files: &FileTargets,
    assets: &[(String, &crate::assets::Asset)],
) -> Result<Analysis> {
    let FileTargets {
        buckets: file_buckets,
        inputs: upload_inputs,
    } = files;
    let ClientImports {
        hooks,
        api_locals,
        others: imported,
    } = imports(module, program);
    let mut a = Analysis {
        namespace,
        file_actions: (upload_inputs.keys())
            .filter_map(|input| Some(input.split_once('.')?.0.to_string()))
            .collect(),
        ..Default::default()
    };
    for api_local in api_locals {
        a.bindings.insert(api_local, Binding::GeneratedApi);
    }
    // Default imports of stylesheets and static assets, by local name.
    for (local, asset) in assets {
        match asset.kind {
            crate::assets::Kind::CssModule => {
                let fields: Vec<String> = asset
                    .classes
                    .iter()
                    .map(|(k, v)| format!("{}: {}", js_str(k), js_str(v)))
                    .collect();
                a.bindings
                    .insert(local.clone(), Binding::Static(format!("{{ {} }}", fields.join(", "))));
            }
            crate::assets::Kind::Raw | crate::assets::Kind::Inline => {
                if let Some(text) = &asset.text {
                    a.bindings.insert(local.clone(), Binding::Static(js_str(text)));
                }
            }
            crate::assets::Kind::File => {
                a.assets
                    .insert(local.clone(), crate::schema::IslandAsset::Url(asset.file.clone()));
                a.bindings.insert(
                    local.clone(),
                    Binding::Static(format!("getConfig(ns).assets[{}]", js_str(local))),
                );
            }
            crate::assets::Kind::Meta => {
                if let Some(meta) = &asset.meta {
                    a.assets.insert(
                        local.clone(),
                        crate::schema::IslandAsset::Meta {
                            file: asset.file.clone(),
                            width: meta.width,
                            height: meta.height,
                            format: meta.format.clone(),
                        },
                    );
                    a.bindings.insert(
                        local.clone(),
                        Binding::Static(format!("getConfig(ns).assets[{}]", js_str(local))),
                    );
                }
            }
            crate::assets::Kind::Css => {}
        }
    }
    for (local, name) in &hooks {
        if *name == "uploadFile" {
            a.bindings.insert(local.clone(), Binding::UploadFile);
        }
    }
    for (local, name) in imported {
        if server_actions.contains(&name) {
            a.bindings.insert(local, Binding::ServerAction(name));
        }
    }
    for stmt in &module.body {
        let stmt = match stmt {
            Stmt::Exported(inner) => &**inner,
            s => s,
        };
        match stmt {
            Stmt::Decl { pat, .. } => bind_names(pat, &mut a.module_names),
            Stmt::Func(func) => a.module_names.extend(func.name.clone()),
            Stmt::Import { specs, .. } => {
                for spec in specs {
                    a.module_names.insert(spec.local.clone());
                    a.imported.insert(spec.local.clone());
                }
            }
            _ => {}
        }
    }
    let app = a.namespace.split('/').next().unwrap_or_default();
    let file = shared_name(program, &module.path);
    a.shared_namespace = format!("{app}/{file}");
    // The parsed module, not its text, which can spell a name with escapes (`__sp\u0053hared`).
    let source = format!("{:?}", module.body);
    a.shared_local = "__spShared".into();
    while source.contains(&a.shared_local) {
        a.shared_local.push('_');
    }
    // Module-level shared state and the optional island loading policy.
    for stmt in &module.body {
        let Stmt::Exported(inner) = stmt else { continue };
        let Stmt::Decl {
            pat: Pat::Id(name, _),
            init: Some(init),
            ..
        } = &**inner
        else {
            continue;
        };
        if name == "islandLoading" {
            a.loading = IslandLoading::parse(init)?;
        }
        if let ExprKind::Call { callee, args, .. } = &init.kind
            && hook(callee, &hooks) == Some("sharedState")
        {
            let [ArrEl::Item(obj)] = args.as_slice() else {
                return Err(refuse(
                    init.span,
                    "`sharedState` takes one object",
                    "write `sharedState({ items: [] })`",
                ));
            };
            a.shared.push((name.clone(), obj.clone()));
            a.bindings.insert(name.clone(), Binding::Shared);
        }
    }
    // Props: one destructured object parameter. A component whose code reads `this` has the
    // lowerer's hidden receiver first; the read itself is refused where it is compiled.
    let params = if f.receives_this { &f.params[1..] } else { &f.params[..] };
    match params {
        [] => {}
        [p] => match &p.pat {
            Pat::Obj { props, rest: None, .. } => {
                for (_, pat) in props {
                    let inner = match pat {
                        Pat::Default(inner, _) => &**inner,
                        pat => pat,
                    };
                    let Pat::Id(local, _) = inner else {
                        return Err(refuse(
                            p.span,
                            "nested props patterns aren't supported in client components",
                            "destructure the top-level props only",
                        ));
                    };
                    // The context field is the local name the component's code reads.
                    let local = local.clone();
                    a.props.push(local.clone());
                    a.bindings.insert(local, Binding::Prop);
                }
            }
            _ => {
                return Err(refuse(
                    p.span,
                    "a client component destructures its props",
                    "write `function Counter({ start }: { start: number })`",
                ));
            }
        },
        [_, second, ..] => {
            return Err(refuse(
                second.span,
                "a component takes one props object",
                "destructure every prop from the first parameter",
            ));
        }
    }
    let FnBody::Block(body) = &f.body else {
        return Err(refuse(
            f.span,
            "a client component needs a body with `return`",
            "write `{ const [n, setN] = useState(0); return <button>…</button>; }`",
        ));
    };
    let mut returned = false;
    let mut n = 0;
    for stmt in body {
        match stmt {
            Stmt::Decl {
                pat,
                init: Some(init),
                kind,
                span,
                ..
            } => {
                if let ExprKind::Call { callee, args, .. } = &init.kind
                    && let Some(h) = hook(callee, &hooks)
                {
                    match h {
                        "useState" | "useSignal" => {
                            let Pat::Arr { elems, rest: None, .. } = pat else {
                                return Err(refuse(
                                    *span,
                                    format!("`{h}` returns a pair"),
                                    format!("write `const [count, setCount] = {h}(0)`"),
                                ));
                            };
                            let name = match elems.first() {
                                Some(Some(Pat::Id(n, _))) => n.clone(),
                                _ => {
                                    return Err(refuse(
                                        *span,
                                        format!("`{h}` needs a value name"),
                                        format!("write `const [count, setCount] = {h}(0)`"),
                                    ));
                                }
                            };
                            let setter = match elems.get(1) {
                                Some(Some(Pat::Id(s, _))) => Some(s.clone()),
                                None | Some(None) => None,
                                _ => {
                                    return Err(refuse(
                                        *span,
                                        "the setter is a plain name",
                                        format!("write `const [count, setCount] = {h}(0)`"),
                                    ));
                                }
                            };
                            let initial = match args.as_slice() {
                                [ArrEl::Item(e)] => e.clone(),
                                [] => Expr {
                                    kind: ExprKind::Undefined,
                                    span: init.span,
                                },
                                _ => {
                                    return Err(refuse(
                                        init.span,
                                        format!("`{h}` takes one initial value"),
                                        "pass the value, not a function",
                                    ));
                                }
                            };
                            if matches!(initial.kind, ExprKind::Func(_)) {
                                return Err(refuse(
                                    initial.span,
                                    format!("lazy `{h}(() => …)` isn't supported"),
                                    "pass the initial value itself",
                                ));
                            }
                            a.state.push((name.clone(), initial));
                            a.bindings
                                .insert(name.clone(), Binding::State { setter: setter.clone() });
                            if let Some(s) = setter {
                                a.bindings.insert(s, Binding::Setter { field: name });
                            }
                        }
                        hook_name @ ("useLive" | "useQuery") => {
                            let Pat::Id(name, _) = pat else {
                                return Err(refuse(
                                    *span,
                                    format!("`{hook_name}` is assigned to a name"),
                                    format!(
                                        "write `const todos = {hook_name}(api.todos.list, {{ where: {{ done: false }} }})`"
                                    ),
                                ));
                            };
                            let help = format!(
                                "import `{{ api }}` from \"../_generated/api\" and write `{hook_name}(api.todos.list, {{ where: {{ done: false }}, limit: 20 }})`"
                            );
                            let first_arg = match args.first() {
                                Some(ArrEl::Item(first)) if args.len() <= 3 => first,
                                _ => {
                                    return Err(refuse(
                                        init.span,
                                        format!("`{hook_name}` takes a typed query from `_generated/api`"),
                                        help,
                                    ));
                                }
                            };
                            if let ExprKind::Str(k) = &first_arg.kind {
                                return Err(refuse(
                                    first_arg.span,
                                    format!("`{hook_name}` takes a typed query from `_generated/api`, not a string"),
                                    format!(
                                        "import `{{ api }}` from \"../_generated/api\" and write `{hook_name}(api.{k}.list({{ limit: 20 }}))`"
                                    ),
                                ));
                            }
                            let parse_options = |opt: Option<&ArrEl>| -> Result<Expr> {
                                match opt {
                                    None => Ok(Expr {
                                        kind: ExprKind::Bool(true),
                                        span: init.span,
                                    }),
                                    Some(ArrEl::Item(Expr {
                                        kind: ExprKind::Object(props),
                                        span: ospan,
                                    })) => {
                                        let mut enabled = Expr {
                                            kind: ExprKind::Bool(true),
                                            span: *ospan,
                                        };
                                        for p in props {
                                            match p {
                                                Prop::KV(PropKey::Static(k), v) if k == "enabled" => {
                                                    enabled = v.clone();
                                                }
                                                _ => {
                                                    return Err(refuse(
                                                        *ospan,
                                                        format!("`{hook_name}` options are `{{ enabled }}`"),
                                                        "the server's answer seeds the read, so there is no `seed` option",
                                                    ));
                                                }
                                            }
                                        }
                                        Ok(enabled)
                                    }
                                    Some(ArrEl::Item(o)) | Some(ArrEl::Spread(o)) => Err(refuse(
                                        o.span,
                                        format!("`{hook_name}` options are an object"),
                                        "write `{ enabled: false }`",
                                    )),
                                }
                            };
                            let empty_obj = |s: Span| Expr {
                                kind: ExprKind::Object(Vec::new()),
                                span: s,
                            };
                            let (kind, op, id_expr, query, enabled) = match &first_arg.kind {
                                // Form 1: `useQuery(api.<kind>.list(args?), { enabled }?)` / `.get(id, args?)` / `.count(args?)` / `.paginate(args?)`
                                ExprKind::Call {
                                    callee,
                                    args: call_args,
                                    optional: false,
                                    ..
                                } => {
                                    if args.len() > 2 {
                                        return Err(refuse(
                                            init.span,
                                            format!(
                                                "`{hook_name}` takes a typed query from `_generated/api` and optional `{{ enabled }}`"
                                            ),
                                            help,
                                        ));
                                    }
                                    let (kind, op) = match &callee.kind {
                                        ExprKind::Member {
                                            obj,
                                            prop,
                                            optional: false,
                                            ..
                                        } if is_live_read(prop) => match &obj.kind {
                                            ExprKind::Member {
                                                obj: root,
                                                prop: kind,
                                                optional: false,
                                                ..
                                            } if a.is_api(root) => (kind.clone(), prop.clone()),
                                            _ => {
                                                return Err(refuse(
                                                    first_arg.span,
                                                    format!("`{hook_name}` takes a typed query from `_generated/api`"),
                                                    help,
                                                ));
                                            }
                                        },
                                        _ => {
                                            return Err(refuse(
                                                first_arg.span,
                                                format!(
                                                    "`{hook_name}` takes an `api.<kind>.list(...)`, `.get(...)`, `.count(...)`, or `.paginate(...)` query"
                                                ),
                                                help,
                                            ));
                                        }
                                    };
                                    let (id_expr, query) = if op == "get" {
                                        match call_args.as_slice() {
                                            [ArrEl::Item(id)] => (Some(id.clone()), empty_obj(first_arg.span)),
                                            [ArrEl::Item(id), ArrEl::Item(q)] => (Some(id.clone()), q.clone()),
                                            _ => {
                                                return Err(refuse(
                                                    first_arg.span,
                                                    format!("`api.{kind}.get()` takes an id and optional query object"),
                                                    help,
                                                ));
                                            }
                                        }
                                    } else {
                                        match call_args.as_slice() {
                                            [] => (None, empty_obj(first_arg.span)),
                                            [ArrEl::Item(q)] => (None, q.clone()),
                                            [ArrEl::Spread(x), ..] => {
                                                return Err(refuse(
                                                    x.span,
                                                    format!("`{hook_name}` takes its query as an object"),
                                                    help,
                                                ));
                                            }
                                            _ => {
                                                return Err(refuse(
                                                    first_arg.span,
                                                    format!("`api.{kind}.{op}()` takes an optional query object"),
                                                    help,
                                                ));
                                            }
                                        }
                                    };
                                    let enabled = parse_options(args.get(1))?;
                                    (kind, op, id_expr, query, enabled)
                                }
                                // Form 2 (Convex-style): `useQuery(api.<kind>.list, reactiveArgs?, { enabled }?)`
                                ExprKind::Member {
                                    obj,
                                    prop,
                                    optional: false,
                                    ..
                                } if is_live_read(prop) => {
                                    let kind = match &obj.kind {
                                        ExprKind::Member {
                                            obj: root,
                                            prop: kind,
                                            optional: false,
                                            ..
                                        } if a.is_api(root) => kind.clone(),
                                        _ => {
                                            return Err(refuse(
                                                first_arg.span,
                                                format!("`{hook_name}` takes a typed query from `_generated/api`"),
                                                help,
                                            ));
                                        }
                                    };
                                    let op = prop.clone();
                                    let (id_expr, query, skipped) = match args.get(1) {
                                        None => {
                                            if op == "get" {
                                                return Err(refuse(
                                                    init.span,
                                                    format!("`{hook_name}(api.{kind}.get, id)` takes an id argument"),
                                                    help,
                                                ));
                                            }
                                            (None, empty_obj(first_arg.span), false)
                                        }
                                        Some(ArrEl::Item(Expr {
                                            kind: ExprKind::Str(s), ..
                                        })) if s == "skip" => (None, empty_obj(first_arg.span), true),
                                        Some(ArrEl::Item(Expr {
                                            kind: ExprKind::Null | ExprKind::Undefined | ExprKind::Bool(false),
                                            ..
                                        })) => (None, empty_obj(first_arg.span), true),
                                        Some(ArrEl::Item(arg2)) => {
                                            if op == "get" {
                                                (Some(arg2.clone()), empty_obj(first_arg.span), false)
                                            } else {
                                                (None, arg2.clone(), false)
                                            }
                                        }
                                        Some(ArrEl::Spread(x)) => {
                                            return Err(refuse(
                                                x.span,
                                                format!("`{hook_name}` takes its query as an object"),
                                                help,
                                            ));
                                        }
                                    };
                                    let enabled = if skipped {
                                        Expr {
                                            kind: ExprKind::Bool(false),
                                            span: init.span,
                                        }
                                    } else {
                                        parse_options(args.get(2))?
                                    };
                                    (kind, op, id_expr, query, enabled)
                                }
                                _ => {
                                    return Err(refuse(
                                        first_arg.span,
                                        format!("`{hook_name}` takes a typed query from `_generated/api`"),
                                        help,
                                    ));
                                }
                            };
                            // Reactive `useState` / derived / prop / computed arguments are supported!
                            // Only async awaits and function literals inside query arguments are refused.
                            let mut invalid_arg: Option<Span> = None;
                            for expr in [&query, &enabled].into_iter().chain(id_expr.iter()) {
                                visit(expr, &mut |x| {
                                    if matches!(x.kind, ExprKind::Func(_) | ExprKind::Await(_)) {
                                        invalid_arg.get_or_insert(x.span);
                                    }
                                });
                            }
                            if let Some(bad_span) = invalid_arg {
                                return Err(refuse(
                                    bad_span,
                                    format!("`{hook_name}` arguments must be synchronous data values"),
                                    "pass state, props, derived values, or plain objects/literals as query arguments",
                                ));
                            }
                            let reactive = a.reactive(&query, &[])
                                || a.reactive(&enabled, &[])
                                || id_expr.as_ref().is_some_and(|id| a.reactive(id, &[]));
                            a.live.push(LiveQuery {
                                field: name.clone(),
                                kind,
                                op,
                                id: id_expr,
                                query,
                                enabled,
                                reactive,
                            });
                            a.bindings.insert(name.clone(), Binding::State { setter: None });
                        }
                        "useMutation" => {
                            let Pat::Id(name, _) = pat else {
                                return Err(refuse(
                                    *span,
                                    "`useMutation` is assigned to a name",
                                    "write `const save = useMutation(api.saveNote)`",
                                ));
                            };
                            let help =
                                "import `{ api }` from \"#sp/api\" and write `const save = useMutation(api.saveNote)`";
                            let (arg, opt_arg) = match args.as_slice() {
                                [ArrEl::Item(arg)] => (arg, None),
                                [ArrEl::Item(arg), opt] => (arg, Some(opt)),
                                _ => {
                                    return Err(refuse(
                                        init.span,
                                        "`useMutation` takes an action reference from `#sp/api` and optional `{ optimistic }`",
                                        help,
                                    ));
                                }
                            };
                            let action_name = match &arg.kind {
                                ExprKind::Member {
                                    obj,
                                    prop: action_name,
                                    optional: false,
                                    ..
                                } => match &obj.kind {
                                    _ if a.is_api(obj) => action_name.clone(),
                                    ExprKind::Member {
                                        obj: root,
                                        prop: actions_prop,
                                        optional: false,
                                        ..
                                    } if actions_prop == "actions" && a.is_api(root) => {
                                        return Err(refuse(
                                            arg.span,
                                            format!("`api.actions.{action_name}` is now `api.{action_name}`"),
                                            format!("write `useMutation(api.{action_name})`"),
                                        ));
                                    }
                                    _ => {
                                        return Err(refuse(
                                            arg.span,
                                            "`useMutation` takes `api.<name>` from `#sp/api`",
                                            help,
                                        ));
                                    }
                                },
                                _ => {
                                    return Err(refuse(
                                        arg.span,
                                        "`useMutation` takes `api.<name>` from `#sp/api`",
                                        help,
                                    ));
                                }
                            };
                            if !server_actions.contains(&action_name) {
                                let mut d = Diag::new(arg.span, format!("unknown action `{action_name}`"));
                                if let Some(s) =
                                    crate::diag::suggest(&action_name, server_actions.iter().map(String::as_str))
                                {
                                    d = d.help(format!("did you mean `{s}`?"));
                                } else {
                                    d = d.help("export a `mutation()` or `query()` action first");
                                }
                                return Err(d);
                            }
                            let optimistic = match opt_arg {
                                None => None,
                                Some(ArrEl::Item(Expr {
                                    kind: ExprKind::Object(props),
                                    span: ospan,
                                })) => {
                                    let mut found = None;
                                    for p in props {
                                        match p {
                                            Prop::KV(PropKey::Static(k), v) if k == "optimistic" => match &v.kind {
                                                ExprKind::Func(f) => {
                                                    if f.is_async || f.is_generator {
                                                        return Err(refuse(
                                                            f.span,
                                                            "`optimistic` must be synchronous",
                                                            "apply optimistic cache updates synchronously so the UI updates with 0 ms latency",
                                                        ));
                                                    }
                                                    found = Some(f.clone());
                                                }
                                                _ => {
                                                    return Err(refuse(
                                                        v.span,
                                                        "`optimistic` must be a function `(store, args) => { ... }`",
                                                        "write `{ optimistic(store, args) { store.setQuery(...); } }`",
                                                    ));
                                                }
                                            },
                                            _ => {
                                                return Err(refuse(
                                                    *ospan,
                                                    "`useMutation` options are `{ optimistic }`",
                                                    "write `useMutation(api.saveNote, { optimistic(store, args) { ... } })`",
                                                ));
                                            }
                                        }
                                    }
                                    found
                                }
                                Some(ArrEl::Item(o)) | Some(ArrEl::Spread(o)) => {
                                    return Err(refuse(
                                        o.span,
                                        "`useMutation` options are an object `{ optimistic }`",
                                        "write `useMutation(api.saveNote, { optimistic(store, args) { ... } })`",
                                    ));
                                }
                            };
                            a.mutations.push(MutationSpec {
                                field: name.clone(),
                                takes_files: a.file_actions.contains(&action_name),
                                action: action_name.clone(),
                                optimistic,
                            });
                            a.bindings.insert(name.clone(), Binding::Mutation(action_name));
                        }
                        "useUpload" => {
                            let help =
                                "import `{ api }` from \"#sp/api\" and write `const photos = useUpload(api.photos)`";
                            let Pat::Id(name, _) = pat else {
                                return Err(refuse(*span, "`useUpload` is assigned to a name", help));
                            };
                            let (first, options) = match args.as_slice() {
                                [ArrEl::Item(first)] => (first, None),
                                [ArrEl::Item(first), ArrEl::Item(options)] => (first, Some(options)),
                                _ => {
                                    return Err(refuse(
                                        init.span,
                                        "`useUpload` takes `api.<bucket>` and optional `{ for }`",
                                        help,
                                    ));
                                }
                            };
                            let Some(bucket) = a.bucket_name(first) else {
                                return Err(refuse(
                                    first.span,
                                    "`useUpload` takes `api.<bucket>` from `#sp/api`",
                                    help,
                                ));
                            };
                            if !file_buckets.contains(bucket) {
                                return Err(unknown_bucket(first.span, bucket, file_buckets));
                            }
                            let purpose = match options.map(|o| (&o.kind, o.span)) {
                                None => None,
                                Some((ExprKind::Object(props), at)) => match props.as_slice() {
                                    [
                                        Prop::KV(
                                            PropKey::Static(key),
                                            Expr {
                                                kind: ExprKind::Str(purpose),
                                                span,
                                            },
                                        ),
                                    ] if key == "for" => {
                                        if upload_inputs.get(purpose.as_ref() as &str).map(String::as_str)
                                            != Some(bucket)
                                        {
                                            let fitting: Vec<_> = (upload_inputs.iter())
                                                .filter(|(_, takes)| *takes == bucket)
                                                .map(|(input, _)| format!("`{input}`"))
                                                .collect();
                                            return Err(refuse(
                                                *span,
                                                format!("`{purpose}` isn't an `f.upload({bucket})` input of an action"),
                                                if fitting.is_empty() {
                                                    format!(
                                                        "declare one: `mutation({{ input: {{ attachment: f.upload({bucket}) }} }}, ...)`"
                                                    )
                                                } else {
                                                    format!("use {}", fitting.join(" or "))
                                                },
                                            ));
                                        }
                                        Some(purpose.to_string())
                                    }
                                    _ => {
                                        return Err(refuse(
                                            at,
                                            "`useUpload` options are `{ for: \"<action>.<input>\" }`",
                                            "write `useUpload(api.photos, { for: \"submitReport.attachment\" })`",
                                        ));
                                    }
                                },
                                Some((_, at)) => {
                                    return Err(refuse(
                                        at,
                                        "`useUpload` options are an object `{ for }`",
                                        "write `useUpload(api.photos, { for: \"submitReport.attachment\" })`",
                                    ));
                                }
                            };
                            let bucket = bucket.to_string();
                            a.uploads.push(UploadSpec {
                                field: name.clone(),
                                bucket,
                                purpose,
                            });
                            a.bindings.insert(name.clone(), Binding::Upload);
                        }
                        "useRef" => {
                            let Pat::Id(name, _) = pat else {
                                return Err(refuse(
                                    *span,
                                    "`useRef()` is assigned to a name",
                                    "write `const input = useRef()`",
                                ));
                            };
                            a.bindings.insert(name.clone(), Binding::Ref);
                        }
                        other => {
                            return Err(refuse(
                                init.span,
                                format!("`{other}` doesn't return a value"),
                                format!("call `{other}(…)` as a statement"),
                            ));
                        }
                    }
                    continue;
                }
                if *kind != DeclKind::Const {
                    return Err(refuse(
                        *span,
                        "a client component's locals are `const`",
                        "keep changing values in `useState`",
                    ));
                }
                let Pat::Id(name, _) = pat else {
                    return Err(refuse(
                        *span,
                        "destructuring a derived value isn't supported",
                        "derive each value as its own `const`",
                    ));
                };
                if let ExprKind::Func(func) = &init.kind {
                    a.actions.push(Action {
                        name: name.clone(),
                        func: func.clone(),
                        items: BTreeSet::new(),
                    });
                    a.bindings.insert(name.clone(), Binding::Action);
                } else {
                    a.derived.push(Derived {
                        name: name.clone(),
                        expr: init.clone(),
                        items: BTreeSet::new(),
                    });
                    a.bindings.insert(name.clone(), Binding::Derived);
                }
            }
            Stmt::Func(func) => {
                let name = func.name.clone().unwrap_or_default();
                a.actions.push(Action {
                    name: name.clone(),
                    func: func.clone(),
                    items: BTreeSet::new(),
                });
                a.bindings.insert(name, Binding::Action);
            }
            Stmt::Expr(e) => {
                let ExprKind::Call { callee, args, .. } = &e.kind else {
                    return Err(refuse(
                        e.span,
                        "a client component's body declares values, hooks and handlers",
                        "move this into a handler or an effect",
                    ));
                };
                let callback = |i: usize| -> Result<Rc<Func>> {
                    match args.get(i) {
                        Some(ArrEl::Item(Expr {
                            kind: ExprKind::Func(f),
                            ..
                        })) => Ok(f.clone()),
                        _ => Err(refuse(e.span, "this hook takes a function", "pass an arrow function")),
                    }
                };
                match hook(callee, &hooks) {
                    Some("useWatch") => {
                        if args.len() != 1 {
                            return Err(refuse(
                                e.span,
                                "`useWatch` takes one callback function",
                                "write `useWatch(() => { … })` — it tracks every signal it reads automatically",
                            ));
                        }
                        n += 1;
                        a.watch.push(WatchEffect {
                            name: format!("watch{n}"),
                            func: callback(0)?,
                            deps: None,
                        });
                    }
                    Some("useEffect") => {
                        if args.len() > 2 {
                            return Err(refuse(
                                e.span,
                                "`useEffect` takes a function and its dependencies",
                                "write `useEffect(() => { … }, [count])`",
                            ));
                        }
                        n += 1;
                        let func = callback(0)?;
                        match args.get(1) {
                            None => {
                                a.watch.push(WatchEffect {
                                    name: format!("effect{n}"),
                                    func,
                                    deps: None,
                                });
                            }
                            Some(ArrEl::Item(Expr {
                                kind: ExprKind::Array(elems),
                                ..
                            })) => {
                                if elems.is_empty() {
                                    // `useEffect(fn, [])` runs once on mount with cleanup on unmount.
                                    a.init.push((format!("effect{n}"), func));
                                } else {
                                    let mut deps = Vec::with_capacity(elems.len());
                                    for el in elems {
                                        match el {
                                            ArrEl::Item(expr) => deps.push(expr.clone()),
                                            ArrEl::Spread(expr) => {
                                                return Err(refuse(
                                                    expr.span,
                                                    "`useEffect` dependency list can't use spread syntax",
                                                    "list each dependency explicitly: `useEffect(() => { … }, [a, b])`",
                                                ));
                                            }
                                        }
                                    }
                                    a.watch.push(WatchEffect {
                                        name: format!("effect{n}"),
                                        func,
                                        deps: Some(deps),
                                    });
                                }
                            }
                            Some(ArrEl::Item(other)) | Some(ArrEl::Spread(other)) => {
                                return Err(refuse(
                                    other.span,
                                    "`useEffect` dependencies must be an array literal",
                                    "write `useEffect(() => { … }, [count])` or `useWatch(() => { … })`",
                                ));
                            }
                        }
                    }
                    Some("useMount") => {
                        n += 1;
                        a.init.push((format!("mount{n}"), callback(0)?));
                    }
                    Some("useEvent") => {
                        let event = match args.first() {
                            Some(ArrEl::Item(Expr {
                                kind: ExprKind::Str(s), ..
                            })) if s.chars().all(|c| c.is_ascii_lowercase()) => s.clone(),
                            _ => {
                                return Err(refuse(
                                    e.span,
                                    "`useEvent` takes an event name first",
                                    "write `useEvent(\"resize\", () => { … })`",
                                ));
                            }
                        };
                        let target = match args.get(2) {
                            None => "window".to_string(),
                            Some(ArrEl::Item(Expr {
                                kind: ExprKind::Str(s), ..
                            })) if s == "window" || s == "document" => s.clone(),
                            _ => {
                                return Err(refuse(
                                    e.span,
                                    "`useEvent` listens on \"window\" or \"document\"",
                                    "pass \"document\" as the third argument, or leave it out",
                                ));
                            }
                        };
                        n += 1;
                        let name = format!("on{}{n}", crate::schema::upper_first(&event));
                        a.actions.push(Action {
                            name: name.clone(),
                            func: callback(1)?,
                            items: BTreeSet::new(),
                        });
                        a.events.push((target, event, name));
                    }
                    Some(other) => {
                        return Err(refuse(
                            e.span,
                            format!("`{other}` returns a value"),
                            format!("assign it: `const x = {other}(…)`"),
                        ));
                    }
                    None => {
                        return Err(refuse(
                            e.span,
                            "a client component's body declares values, hooks and handlers",
                            "move this call into a handler or an effect",
                        ));
                    }
                }
            }
            Stmt::Return(Some(e), _) => {
                // The root carries the directives, so it must be one element the compiler writes.
                let mut root = e;
                while let ExprKind::As(inner, _) | ExprKind::NonNull(inner) = &root.kind {
                    root = inner;
                }
                if !matches!(&root.kind, ExprKind::Jsx(j) if matches!(j.kind, JsxKind::Intrinsic(_))) {
                    return Err(refuse(
                        e.span,
                        "a client component returns one element",
                        "wrap what it returns in an element, e.g. `<div>…</div>`: fragments, components and conditionals can't carry the Interactivity directives",
                    ));
                }
                returned = true;
            }
            Stmt::TypeAlias { .. } => {}
            other => {
                return Err(refuse(
                    crate::compile::stmt_span(other),
                    "a client component's body declares values, hooks and handlers, then returns its element",
                    "move conditionals into derived values and handlers",
                ));
            }
        }
    }
    if !returned {
        return Err(refuse(
            f.span,
            "a client component returns one element",
            "end the body with `return <div>…</div>;`",
        ));
    }
    // The server actions and file buckets this component calls: their endpoints/client go into the store.
    let mut called = BTreeSet::new();
    let mut uploads = BTreeSet::new();
    let mut upload_err: Option<Diag> = None;
    let mut scan = |e: &Expr| {
        if let ExprKind::Call { callee, args, .. } = &e.kind
            && let ExprKind::Ident(n) = &callee.kind
        {
            match a.bindings.get(n) {
                Some(Binding::ServerAction(name)) => {
                    called.insert(name.clone());
                }
                Some(Binding::UploadFile) if upload_err.is_none() => match a.upload_args(args) {
                    Some((bucket, span, _, _)) => {
                        if file_buckets.contains(bucket) {
                            uploads.insert(bucket.to_string());
                        } else {
                            upload_err = Some(unknown_bucket(span, bucket, file_buckets));
                        }
                    }
                    None => {
                        upload_err = Some(refuse(
                            e.span,
                            "`uploadFile` takes `api.<bucket>` (or a bucket name literal), a File/Blob, and optional `{ filename, onProgress, signal, uploadId }`",
                            "write `await uploadFile(api.inbox, file)`",
                        ));
                    }
                },
                _ => {}
            }
        }
    };
    for stmt in body {
        stmt_exprs(stmt, &mut |e| visit_deep(e, &mut scan));
    }
    if let Some(err) = upload_err {
        return Err(err);
    }
    for m in &a.mutations {
        called.insert(m.action.clone());
    }
    if a.loading.is_some() && a.needs_eager_bindings(f) {
        a.loading = None;
    }
    a.server_actions = called;
    a.file_uploads = uploads;
    a.dynamic = a.dynamic_derived();
    Ok(a)
}

fn unknown_bucket(span: Span, bucket: &str, buckets: &BTreeSet<String>) -> Diag {
    let help = match crate::diag::suggest(bucket, buckets.iter().map(String::as_str)) {
        Some(s) => format!("did you mean `{s}`?"),
        None => "export a private bucket first: `export const inbox = files({ accept, maxBytes })`".into(),
    };
    refuse(span, format!("unknown file bucket `{bucket}`"), help)
}

impl Analysis {
    /// The bucket `e` names: `api.<bucket>` or a string literal.
    fn bucket_name<'e>(&self, e: &'e Expr) -> Option<&'e str> {
        match &e.kind {
            ExprKind::Str(bucket) => Some(bucket),
            ExprKind::Member {
                obj,
                prop,
                optional: false,
                ..
            } if self.is_api(obj) => Some(prop),
            _ => None,
        }
    }

    /// The field whose uploads `e` is, and whether they are a mutation's: `photos` or `save.uploads`.
    fn uploads_of<'e>(&self, e: &'e Expr, scope: &Scope) -> Option<(&'e str, bool)> {
        let (root, of_mutation) = match named_property(e) {
            Some((obj, "uploads")) => (obj, true),
            _ => (e, false),
        };
        let ExprKind::Ident(name) = &root.kind else { return None };
        if scope.locals.contains(name) {
            return None;
        }
        match self.bindings.get(name) {
            Some(Binding::Upload) if !of_mutation => Some((name, false)),
            Some(Binding::Mutation(action)) if of_mutation && self.file_actions.contains(action) => Some((name, true)),
            _ => None,
        }
    }

    /// Whether an action this component runs takes files.
    fn sends_files(&self) -> bool {
        self.server_actions.iter().any(|name| self.file_actions.contains(name))
    }

    /// `e` is the identifier the generated `api` import binds.
    fn is_api(&self, e: &Expr) -> bool {
        matches!(&e.kind, ExprKind::Ident(name) if self.bindings.get(name) == Some(&Binding::GeneratedApi))
    }

    /// `uploadFile`'s arguments: its bucket (`api.<bucket>` or a bucket name literal) and that
    /// argument's span, the file, and the options.
    fn upload_args<'e>(&self, args: &'e [ArrEl]) -> Option<(&'e str, Span, &'e Expr, Option<&'e Expr>)> {
        let (first, file, opts) = match args {
            [ArrEl::Item(first), ArrEl::Item(file)] => (first, file, None),
            [ArrEl::Item(first), ArrEl::Item(file), ArrEl::Item(opts)] => (first, file, Some(opts)),
            _ => return None,
        };
        Some((self.bucket_name(first)?, first.span, file, opts))
    }

    /// The component-level fields the browser can change, in context order: state, then live
    /// queries, then mutations.
    pub fn reactive_fields(&self) -> impl Iterator<Item = &String> {
        (self.state.iter().map(|(name, _)| name))
            .chain(self.live.iter().map(|q| &q.field))
            .chain(self.mutations.iter().map(|m| &m.field))
            .chain(self.uploads.iter().map(|u| &u.field))
    }

    /// A `useRef()` no element's `ref` names: its `current` could only ever be null.
    pub fn unattached_ref(&self) -> Option<&str> {
        self.bindings
            .iter()
            .find(|(name, binding)| **binding == Binding::Ref && !self.refs.contains_key(*name))
            .map(|(name, _)| name.as_str())
    }

    /// The directive reference for an identifier used in markup: `context.count`, `state.label`.
    pub fn reference(&self, name: &str, items: &[String]) -> Option<String> {
        if items.iter().any(|i| i == name) {
            return Some(format!("context.{name}"));
        }
        match self.bindings.get(name)? {
            Binding::State { .. } | Binding::Mutation(_) | Binding::Upload | Binding::Prop => {
                Some(format!("context.{name}"))
            }
            Binding::Derived => Some(format!("state.{name}")),
            Binding::Action => Some(format!("actions.{name}")),
            _ => None,
        }
    }

    /// The name of the action for a handler expression in markup: a named handler, or a generated
    /// name for an inline arrow (recorded so the store defines it).
    pub fn handler(&mut self, value: &Expr, event: &str, items: &[String]) -> Result<String> {
        match &value.kind {
            ExprKind::Ident(n) if self.bindings.get(n) == Some(&Binding::Action) => Ok(n.clone()),
            ExprKind::Func(f) => {
                let key = (value.span.start, value.span.end);
                if let Some(name) = self.inline.get(&key) {
                    return Ok(name.clone());
                }
                let name = format!("{event}{}", self.inline.len() + 1);
                self.inline.insert(key, name.clone());
                self.actions.push(Action {
                    name: name.clone(),
                    func: f.clone(),
                    items: items.iter().cloned().collect(),
                });
                Ok(name)
            }
            _ => Err(refuse(
                value.span,
                "an event handler is a function the component defines",
                "write `onClick={() => setCount(count + 1)}` or `onClick={increment}`",
            )),
        }
    }

    /// Component-level derived `const`s whose value depends (directly or transitively) on
    /// mutable/live state (`useState`, `useLive`/`useQuery`, `useMutation`, `sharedState`).
    /// Derived values built solely from props and literals are excluded.
    fn dynamic_derived(&self) -> BTreeSet<String> {
        let mut dynamic = BTreeSet::new();
        for d in &self.derived {
            if self.bindings.get(&d.name) == Some(&Binding::Derived)
                && self.read_walk(&d.expr, &[], ReadMode::Dynamic(&dynamic)).reads
            {
                dynamic.insert(d.name.clone());
            }
        }
        dynamic
    }

    /// Whether `e` reads a value that can change in the browser or is `null` in a `<template>`:
    /// `useState`, `useLive`/`useQuery`, `useMutation`, `sharedState`, an active list item, or a
    /// derived value built from any of them. Immutable props and literals return `false`.
    pub fn is_dynamic(&self, e: &Expr, items: &[String]) -> bool {
        self.read_walk(e, items, ReadMode::Dynamic(&self.dynamic)).reads
    }

    /// Whether an expression only reads things the client can recompute: state, props, derived
    /// values, shared state, active list items and literals, including through synchronous
    /// callbacks such as `items.filter((it) => done.includes(it.key))` or `.reduce(...)`.
    /// Directives bind such expressions; anything else is server-only and rendered once.
    pub fn reactive(&self, e: &Expr, items: &[String]) -> bool {
        if matches!(e.kind, ExprKind::Func(_)) {
            return false;
        }
        let walk = self.read_walk(e, items, ReadMode::Browser);
        walk.reads && !walk.refused
    }

    fn read_walk<'a>(&'a self, e: &Expr, items: &'a [String], mode: ReadMode<'a>) -> ReadWalk<'a> {
        let mut walk = ReadWalk {
            analysis: self,
            items,
            mode,
            reads: false,
            refused: false,
        };
        walk.expr(e, &BTreeSet::new());
        walk
    }

    fn needs_eager_bindings(&self, component: &Func) -> bool {
        if !self.events.is_empty() {
            return true;
        }

        // Core evaluates derived getters on the first render. Their action implementations
        // and any helper for calling a server action must already be present.
        let mut eager = false;
        for d in &self.derived {
            visit_deep(&d.expr, &mut |x| {
                eager |= match &x.kind {
                    ExprKind::Ident(n) => matches!(
                        self.bindings.get(n),
                        Some(Binding::Action | Binding::ServerAction(_) | Binding::UploadFile)
                    ),
                    ExprKind::Call { callee, .. } => {
                        named_property(callee).is_some_and(|(obj, _)| self.uploads_of(obj, &Scope::default()).is_some())
                    }
                    ExprKind::Member { obj, prop, .. } if matches!(prop.as_str(), "mutate" | "reset") => {
                        matches!(&obj.kind, ExprKind::Ident(n) if matches!(self.bindings.get(n), Some(Binding::Mutation(_))))
                    }
                    _ => false,
                };
            });
        }
        func_exprs(component, &mut |e| {
            visit_deep(e, &mut |x| {
                eager |= match &x.kind {
                    // Browser capabilities such as window.open, clipboard or an input's showPicker
                    // require transient user activation. Keep DOM/ref access on the original dispatch.
                    ExprKind::Ident(n) => {
                        matches!(n.as_str(), "window" | "document" | "navigator" | "globalThis")
                            || matches!(self.bindings.get(n), Some(Binding::Ref))
                    }
                    ExprKind::Jsx(jsx) => jsx.attrs.iter().any(|attr| {
                        let JsxAttr::Named { name, value, .. } = attr else {
                            return false;
                        };
                        if !name.to_ascii_lowercase().starts_with("on") {
                            return false;
                        }
                        // currentTarget, cancellation and input values belong to the original event.
                        match &value.kind {
                            ExprKind::Func(f) => !f.params.is_empty(),
                            ExprKind::Ident(n) => {
                                self.actions.iter().any(|a| a.name == *n && !a.func.params.is_empty())
                            }
                            _ => false,
                        }
                    }),
                    _ => false,
                };
            })
        });
        eager
    }

    pub fn deferred(&self) -> bool {
        self.loading.is_some()
    }

    /// Whether any `useEffect(fn, [deps...])` uses shallow dependency equality tracking.
    pub fn has_dep_effects(&self) -> bool {
        self.watch.iter().any(|w| w.deps.is_some())
    }

    /// Component-level props and derived getters reachable from emitted directives, handlers,
    /// effects, reactive live queries, and optimistic mutations (transitively through derived
    /// getters). Unreachable props stay out of `data-wp-context` and unreachable derived getters
    /// stay out of the generated store module.
    pub fn prune_unused_derived(&mut self) -> BTreeSet<String> {
        // Counting a shadowed identifier can retain an extra binding, never drop a needed one.
        let mut used = std::mem::take(&mut self.directive_refs);
        let mut collect = |e: &Expr| {
            visit_deep(e, &mut |x| {
                if let ExprKind::Ident(n) = &x.kind {
                    used.insert(n.clone());
                }
            });
        };
        for action in &self.actions {
            func_exprs(&action.func, &mut collect);
        }
        for effect in &self.watch {
            func_exprs(&effect.func, &mut collect);
            effect.deps.iter().flatten().for_each(&mut collect);
        }
        for (_, func) in &self.init {
            func_exprs(func, &mut collect);
        }
        for q in self.live.iter().filter(|q| q.reactive) {
            collect(&q.query);
            collect(&q.enabled);
            q.id.iter().for_each(&mut collect);
        }
        for mutation in &self.mutations {
            if let Some(opt) = &mutation.optimistic {
                func_exprs(opt, &mut collect);
            }
        }
        // Walk dependencies from the emitted references. Cycles terminate on first visit.
        let getters: BTreeMap<_, _> = self.derived.iter().map(|d| (&d.name, &d.expr)).collect();
        let mut pending: Vec<_> = used.iter().cloned().collect();
        while let Some(name) = pending.pop() {
            if let Some(expr) = getters.get(&name) {
                visit_deep(expr, &mut |x| {
                    if let ExprKind::Ident(n) = &x.kind
                        && used.insert(n.clone())
                    {
                        pending.push(n.clone());
                    }
                });
            }
        }
        self.derived.retain(|d| used.contains(&d.name));
        used
    }

    fn state_source(&self) -> Result<String> {
        let mut out = String::from("{\n");
        for d in &self.derived {
            let scope = Scope {
                items: d.items.clone(),
                ..Scope::default()
            };
            let body = format!("      return {};\n", self.js(&d.expr, &scope)?);
            let _ = writeln!(
                out,
                "    get {}() {{\n{}{body}    }},",
                d.name,
                prologue(&body, "      ")
            );
        }
        out.push_str("  }");
        Ok(out)
    }

    /// The module's shared state. The first component of the file to start sets the initial values:
    /// one that starts later, after a visitor changed them, must not set them again.
    fn shared_source(&self) -> Result<String> {
        let mut out = String::new();
        if self.shared.is_empty() {
            return Ok(out);
        }
        let _ = writeln!(
            out,
            "const {{ state: {} }} = store({});",
            self.shared_local,
            js_str(&self.shared_namespace)
        );
        for (name, init) in &self.shared {
            let _ = writeln!(
                out,
                "{}.{name} ??= {};",
                self.shared_local,
                self.js(init, &Scope::default())?
            );
        }
        Ok(out)
    }

    /// Core evaluates text/bind/each immediately. Register their getters before hydration;
    /// the implementation and its live/typed-client dependencies are a dynamic module edge.
    pub fn deferred_entry(&self, implementation: &str) -> Result<Option<String>> {
        let Some(policy) = &self.loading else { return Ok(None) };
        let policy = serde_json::to_string(policy).expect("loading policy");
        let names = |items: &[(String, Rc<Func>)]| items.iter().map(|(n, _)| n.clone()).collect::<Vec<_>>();
        let action_names: Vec<String> = self.actions.iter().map(|a| a.name.clone()).collect();
        let mut watches: Vec<String> = self.watch.iter().map(|w| w.name.clone()).collect();
        let mut mounts = names(&self.init);
        if self.has_dep_effects() {
            mounts.push("__spCleanup".to_string());
        }
        for q in &self.live {
            if q.reactive {
                watches.push(format!("live_{}", q.field));
            } else {
                mounts.push(format!("live_{}", q.field));
            }
        }
        Ok(Some(format!(
            "import {{ store, getContext, getConfig, withScope }} from '@wordpress/interactivity';\nimport {{ deferredIsland }} from '@spacepress/defer';\nconst ns = {};\n{}const {{ state }} = store(ns, {{ state: {} }});\ndeferredIsland(ns, {policy}, () => import({}), {}, {}, {});\n",
            js_str(&self.namespace),
            self.shared_source()?,
            self.state_source()?,
            js_str(implementation),
            serde_json::to_string(&action_names).unwrap(),
            serde_json::to_string(&watches).unwrap(),
            serde_json::to_string(&mounts).unwrap(),
        )))
    }

    /// Optimistic updates must see the page cache synchronously, before the first await.
    /// Live subscriptions already import the client at mount.
    pub fn lazy_client(&self) -> bool {
        self.live.is_empty() && !self.has_optimistic_mutation()
    }

    fn has_optimistic_mutation(&self) -> bool {
        self.mutations.iter().any(|m| m.optimistic.is_some())
    }

    /// The store module (plain JavaScript).
    pub fn store(&self) -> Result<String> {
        let mut out = String::from("// Generated by `spacepress build` from an interactive component. Do not edit.\n");
        out.push_str(
            "import { store, getContext, getElement, getConfig, withScope, withSyncEvent } from \"@wordpress/interactivity\";\n\n",
        );
        if !self.live.is_empty() {
            let has_reactive = self.live.iter().any(|q| q.reactive);
            let has_static = self.live.iter().any(|q| !q.reactive);
            match (has_static, has_reactive) {
                (true, true) => out.push_str("import { live, liveWatch } from \"@spacepress/live\";\n"),
                (false, true) => out.push_str("import { liveWatch } from \"@spacepress/live\";\n"),
                _ => out.push_str("import { live } from \"@spacepress/live\";\n"),
            }
        }
        // Server actions and file uploads run through the app's single per-page typed client, with
        // the REST root and nonce the page prints for `@spacepress/client`.
        let steers_uploads = !self.uploads.is_empty() || self.sends_files();
        let uses_client = !self.server_actions.is_empty() || !self.file_uploads.is_empty() || steers_uploads;
        if uses_client && !self.lazy_client() {
            out.push_str(if steers_uploads {
                "import { createClient, uploadsIn } from \"@spacepress/client\";\n"
            } else {
                "import { createClient } from \"@spacepress/client\";\n"
            });
        }
        let _ = writeln!(out, "const ns = {};", js_str(&self.namespace));
        out.push_str(&self.shared_source()?);
        if !self.refs.is_empty() {
            // `ref={name}` rendered `data-sp-ref="name"`. The running directive's element is in
            // this component, so its nearest interactive root is the component's; an element of a
            // nested client component (its own root) is never this component's ref.
            out.push_str("const attached = (name) => {\n  const root = getElement().ref?.closest(\"[data-wp-interactive]\");\n  if (!root) return null;\n  const selector = `[data-sp-ref=\"${name}\"]`;\n  if (root.matches(selector)) return root;\n  for (const element of root.querySelectorAll(selector)) {\n    if (element.closest(\"[data-wp-interactive]\") === root) return element;\n  }\n  return null;\n};\n");
        }
        if self.has_dep_effects() {
            out.push_str(
                "const __spEffects = new WeakMap();\nconst __spDepBegin = (key, deps) => {\n  const el = getElement().ref ?? getContext();\n  if (!el) return null;\n  let map = __spEffects.get(el);\n  if (!map) { map = new Map(); __spEffects.set(el, map); }\n  const prev = map.get(key);\n  if (prev && prev.deps.length === deps.length && deps.every((v, i) => Object.is(v, prev.deps[i]))) return null;\n  if (typeof prev?.cleanup === \"function\") { const fn = prev.cleanup; prev.cleanup = undefined; fn(); }\n  const entry = { deps, cleanup: undefined };\n  map.set(key, entry);\n  return entry;\n};\nconst __spDepEffect = (key, deps, run) => {\n  const entry = __spDepBegin(key, deps);\n  if (!entry) return;\n  entry.cleanup = run();\n};\n",
            );
        }
        if uses_client {
            // Resolve the shared instance *after* import, so concurrent first clicks
            // and live regions still share one normalized cache.
            // `uploadsIn`, which an island that loads the client late gets with it.
            let uploads_in = if self.lazy_client() {
                "(await import(\"@spacepress/client\")).uploadsIn"
            } else {
                "uploadsIn"
            };
            if self.lazy_client() {
                out.push_str("const pageClient = Symbol.for(\"sp/pageClient\");\nconst __spClient = async () => {\n  const { createClient } = await import(\"@spacepress/client\");\n  return globalThis[pageClient] ??= createClient();\n};\n");
                if !self.server_actions.is_empty() && !self.sends_files() {
                    // The client serializes inputs at invocation. Preserve that snapshot
                    // across the first import even if the caller immediately edits a field.
                    out.push_str("const call = async (name, input) => {\n  const client = globalThis[pageClient];\n  if (client) return client.actions[name](input);\n  const snapshot = JSON.parse(JSON.stringify(input ?? {}));\n  return (await __spClient()).actions[name](snapshot);\n};\n");
                }
            } else {
                out.push_str(
                    "const __spClient = () => (globalThis[Symbol.for(\"sp/pageClient\")] ??= createClient());\n",
                );
                if !self.server_actions.is_empty() && !self.sends_files() {
                    out.push_str("const call = (name, input) => __spClient().actions[name](input);\n");
                }
            }
            if self.sends_files() {
                // As above, but a file stays the object it is: a retry finds its upload by it.
                let _ = writeln!(
                    out,
                    "const __spSnapshot = (value) => {{\n  if (value === null || typeof value !== \"object\" || value instanceof Blob) return value;\n  if (typeof value.toJSON === \"function\") return value.toJSON();\n  return Array.isArray(value) ? value.map(__spSnapshot) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, __spSnapshot(item)]));\n}};\nconst call = async (name, input, shown) => {{\n  const snapshot = __spSnapshot(input ?? {{}});\n  const client = await __spClient();\n  if (!shown) return client.actions[name](snapshot);\n  const uploads = {uploads_in}(shown);\n  uploads.clear();\n  return client.actions[name](snapshot, {{ uploads }});\n}};"
                );
            }
            if steers_uploads {
                // The files are read now: an `input.files` empties with its input. `start()` can be left
                // alone, as the state shows what failed.
                let _ = writeln!(
                    out,
                    "const __spUploads = (state, bucket, method, value) => {{\n  const given = method === \"start\" && !(value instanceof Blob) ? Array.from(value ?? []) : value;\n  const done = (async () => {{\n    const client = await __spClient();\n    return {uploads_in}(state, bucket ? () => client.files[bucket[0]].uploads(bucket[1]) : undefined)[method](given);\n  }})();\n  done.catch(() => {{}});\n  return done;\n}};"
                );
            }
            if !self.mutations.is_empty() && !self.has_optimistic_mutation() {
                // A plain mutation needs no optimistic cache adapters or rollback stack.
                out.push_str(
                    &"const __spMutate = async (state, name, input) => {\n  state.pending = true;\n  state.error = undefined;\n  try {\n    return await call(name, input@@);\n  } catch (e) {\n    state.error = { code: e?.code ?? \"error\", message: e?.message ?? String(e) };\n    throw e;\n  } finally {\n    state.pending = false;\n  }\n};\n"
                        .replace("@@", if self.sends_files() { ", state.uploads" } else { "" }),
                );
            } else if !self.mutations.is_empty() {
                out.push_str(
                    &"const __spMutate = async (state, name, input, optimistic) => {\n  state.pending = true;\n  state.error = undefined;\n  const client = __spClient();\n  const updates = [];\n  if (typeof optimistic === \"function\") {\n    const apply = (query, updater) => updates.push(client.cache.optimistic(query, updater));\n    const store = Object.assign(apply, {\n      getQuery: (query) => client.cache.get(query),\n      setQuery: (query, valueOrUpdater) => updates.push(client.cache.set(query, valueOrUpdater)),\n      update: apply,\n      updateKind: (kind, updater) => updates.push(client.cache.updateKind(kind, updater)),\n      invalidate: (topics) => client.cache.invalidate(topics),\n    });\n    try {\n      optimistic(store, input);\n    } catch (e) {\n      for (let i = updates.length - 1; i >= 0; i--) updates[i].rollback();\n      state.pending = false;\n      throw e;\n    }\n  }\n  try {\n    const result = await @@;\n    for (const u of updates) u.settle();\n    return result;\n  } catch (e) {\n    for (let i = updates.length - 1; i >= 0; i--) updates[i].rollback();\n    state.error = { code: e?.code ?? \"error\", message: e?.message ?? String(e) };\n    throw e;\n  } finally {\n    state.pending = false;\n  }\n};\n"
                        .replace(
                            "@@",
                            if self.sends_files() {
                                "call(name, input, state.uploads)"
                            } else {
                                "client.actions[name](input)"
                            },
                        ),
                );
            }
            if !self.file_uploads.is_empty() {
                out.push_str(if self.lazy_client() {
                    "const __spUpload = async (bucket, file, given) => {\n  const opts = { ...given };\n  return (await __spClient()).files[bucket].upload(file, opts);\n};\n"
                } else {
                    "const __spUpload = (bucket, file, opts) => __spClient().files[bucket].upload(file, opts);\n"
                });
            }
            out.push('\n');
        }
        let _ = writeln!(out, "const {{ state, actions }} = store(ns, {{");
        if !self.deferred() {
            let _ = writeln!(out, "  state: {},", self.state_source()?);
        }
        out.push_str("  actions: {\n");
        for act in &self.actions {
            out.push_str(&self.function(&act.name, &act.func, &act.items, "    ")?);
        }
        out.push_str("  },\n  callbacks: {\n");
        let no_items = BTreeSet::new();
        for effect in &self.watch {
            match &effect.deps {
                None => out.push_str(&self.function(&effect.name, &effect.func, &no_items, "    ")?),
                Some(deps) => out.push_str(&self.dep_effect_function(&effect.name, &effect.func, deps, "    ")?),
            }
        }
        for (name, f) in &self.init {
            out.push_str(&self.function(name, f, &no_items, "    ")?);
        }
        if self.has_dep_effects() {
            out.push_str(
                "    __spCleanup() {\n      const el = getElement().ref ?? getContext();\n      if (!el) return;\n      return () => {\n        const map = __spEffects.get(el);\n        if (!map) return;\n        for (const entry of map.values()) {\n          if (typeof entry.cleanup === \"function\") entry.cleanup();\n        }\n        __spEffects.delete(el);\n      };\n    },\n",
            );
        }
        // Each `useQuery` / `useLive` field subscribes when its element hydrates (and re-subscribes
        // automatically whenever reactive arguments change, cancelling stale in-flight requests).
        for q in &self.live {
            if q.reactive {
                let query_js = self.js(&q.query, &Scope::default())?;
                let enabled_js = self.js(&q.enabled, &Scope::default())?;
                let id_js = match &q.id {
                    Some(id) => self.js(id, &Scope::default())?,
                    None => "undefined".to_string(),
                };
                let _ = writeln!(
                    out,
                    "    live_{}() {{\n      const context = getContext();\n      const {{ ref }} = getElement();\n      return liveWatch(context, ref, {}, {}, {}, {query_js}, {enabled_js}, {id_js});\n    }},",
                    q.field,
                    js_str(&q.field),
                    js_str(&q.kind),
                    js_str(&q.op),
                );
            } else {
                let _ = writeln!(
                    out,
                    "    live_{}() {{\n      const context = getContext();\n      return live(context, {});\n    }},",
                    q.field,
                    js_str(&q.field)
                );
            }
        }
        out.push_str("  },\n});\n");
        Ok(out)
    }

    /// A dependency-tracked `useEffect(fn, [dep1, ...])` callback: reads all dependencies synchronously
    /// inside `data-wp-watch` so Preact Signals subscribes to them, then runs the effect only when
    /// `Object.is` detects a change in any dependency. Async effects compile to generator callbacks
    /// (`yield`) so `@wordpress/interactivity` restores component scope across every suspension.
    fn dep_effect_function(&self, name: &str, f: &Func, deps: &[Expr], pad: &str) -> Result<String> {
        let mut scope = Scope::default();
        let params = self.params(f, &mut scope)?.join(", ");
        scope.awaits = if f.is_async { Awaits::Yield } else { Awaits::Refuse };
        let inner = format!("{pad}  ");
        let dep_list = deps
            .iter()
            .map(|d| self.js(d, &Scope::default()))
            .collect::<Result<Vec<_>>>()?
            .join(", ");
        if f.is_async {
            let body = match &f.body {
                FnBody::Expr(e) => format!("{inner}{};\n", self.js(e, &scope)?),
                FnBody::Block(stmts) => self.stmts(stmts, &mut scope, &inner)?,
            };
            let source = format!("{dep_list}\n{params}\n{body}");
            let prologue = prologue(&source, &inner);
            return Ok(format!(
                "{pad}*{name}({params}) {{\n{prologue}{inner}const __spNext = [{dep_list}];\n{inner}if (!__spDepBegin({}, __spNext)) return;\n{body}{pad}}},\n",
                js_str(name),
            ));
        }
        let body_indent = format!("{inner}  ");
        let body = match &f.body {
            FnBody::Expr(e) => format!("{body_indent}return {};\n", self.js(e, &scope)?),
            FnBody::Block(stmts) => self.stmts(stmts, &mut scope, &body_indent)?,
        };
        let source = format!("{dep_list}\n{params}\n{body}");
        let prologue = prologue(&source, &inner);
        Ok(format!(
            "{pad}{name}() {{\n{prologue}{inner}const __spNext = [{dep_list}];\n{inner}__spDepEffect({}, __spNext, ({params}) => {{\n{body}{inner}}});\n{pad}}},\n",
            js_str(name),
        ))
    }

    /// One action or callback: an async handler is a generator (each `await` a `yield`), and a
    /// handler that touches the event's sync-only API is wrapped in `withSyncEvent`.
    fn function(&self, name: &str, f: &Func, items: &BTreeSet<String>, pad: &str) -> Result<String> {
        let mut scope = Scope {
            items: items.clone(),
            ..Scope::default()
        };
        let params = self.params(f, &mut scope)?.join(", ");
        scope.awaits = if f.is_async { Awaits::Yield } else { Awaits::Refuse };
        // Defaults run before the function body. Give nontrivial parameters an enclosing scope
        // that already holds the component context and any captured Interactivity scope.
        let wrap = f
            .params
            .iter()
            .any(|p| !matches!(p.pat, Pat::Id(..)) || p.default.is_some());
        let inner = format!("{pad}  ");
        let indent = if wrap { format!("{inner}  ") } else { inner.clone() };
        let body = match &f.body {
            FnBody::Expr(e) => format!("{indent}return {};\n", self.js(e, &scope)?),
            FnBody::Block(stmts) => self.stmts(stmts, &mut scope, &indent)?,
        };
        let source = format!("{params}\n{body}");
        let prologue = prologue(&source, &inner);
        let sync = [
            "preventDefault",
            "stopPropagation",
            "stopImmediatePropagation",
            "currentTarget",
            "dataTransfer",
        ]
        .iter()
        .any(|m| source.contains(&format!(".{m}")));
        let star = if f.is_async { "*" } else { "" };
        let signature = if wrap { "...__spArgs" } else { &params };
        let head = if sync {
            format!("{pad}{name}: withSyncEvent(function{star} ({signature}) {{\n")
        } else {
            format!("{pad}{star}{name}({signature}) {{\n")
        };
        let body = if !wrap {
            body
        } else if f.is_async {
            format!("{inner}return yield* (function* ({params}) {{\n{body}{inner}}})(...__spArgs);\n")
        } else {
            format!("{inner}return (({params}) => {{\n{body}{inner}}})(...__spArgs);\n")
        };
        Ok(format!(
            "{head}{prologue}{body}{pad}}}{},\n",
            if sync { ")" } else { "" }
        ))
    }

    /// Statements one level in from `pad`.
    fn block(&self, stmts: &[Stmt], scope: &mut Scope, pad: &str) -> Result<String> {
        self.stmts(stmts, scope, &format!("{pad}  "))
    }

    /// Statements at `pad`. A binding belongs to the whole block, even before its declaration.
    /// JavaScript itself checks whether a lexical binding has been initialized when it is read.
    fn stmts(&self, stmts: &[Stmt], scope: &mut Scope, pad: &str) -> Result<String> {
        hoist(stmts, &mut scope.locals);
        let mut o = String::new();
        for s in stmts {
            o.push_str(&self.stmt(s, scope, pad)?);
        }
        Ok(o)
    }

    /// A binding pattern (`x`, `{ a, b: [c] }`, `[first, ...rest]`), its names added to `scope`.
    fn pat(&self, p: &Pat, scope: &mut Scope) -> Result<String> {
        Ok(match p {
            Pat::Id(n, _) => {
                scope.locals.insert(n.clone());
                n.clone()
            }
            Pat::Obj { props, rest, .. } => {
                let mut parts = Vec::new();
                for (key, pat) in props {
                    parts.push(format!("{}: {}", js_str(key), self.pat(pat, scope)?));
                }
                if let Some((n, _)) = rest {
                    scope.locals.insert(n.clone());
                    parts.push(format!("...{n}"));
                }
                format!("{{ {} }}", parts.join(", "))
            }
            Pat::Arr { elems, rest, .. } => {
                let mut parts = Vec::new();
                for el in elems {
                    parts.push(match el {
                        Some(pat) => self.pat(pat, scope)?,
                        None => String::new(),
                    });
                }
                if let Some((n, _)) = rest {
                    scope.locals.insert(n.clone());
                    parts.push(format!("...{n}"));
                } else if matches!(elems.last(), Some(None)) {
                    // `[a, ]` is one element; a trailing hole needs its own comma.
                    parts.push(String::new());
                }
                format!("[{}]", parts.join(", "))
            }
            Pat::Default(pat, default) => {
                let value = self.js(default, scope)?;
                format!("{} = {value}", self.pat(pat, scope)?)
            }
        })
    }

    /// A function's parameters, their names added to `scope`: plain names, patterns, defaults
    /// and a rest parameter, as JavaScript writes them.
    fn params(&self, f: &Func, scope: &mut Scope) -> Result<Vec<String>> {
        // The lowerer gives a function that reads `this` a hidden receiver parameter. Client code
        // has no receiver to pass, so it is left out and the read itself is refused.
        let params = if f.receives_this { &f.params[1..] } else { &f.params[..] };
        for p in params {
            scope.bind_pattern(&p.pat);
        }
        let mut out = Vec::new();
        for p in params {
            let mut param = self.pat(&p.pat, scope)?;
            if p.rest {
                param = format!("...{param}");
            } else if let Some(d) = &p.default {
                param = format!("{param} = {}", self.js(d, scope)?);
            }
            out.push(param);
        }
        Ok(out)
    }

    /// `let` and `const` as written. `var` is function-scoped, which the compiled code's blocks
    /// and closures don't model, so it is refused.
    fn decl_kind(kind: DeclKind, span: Span) -> Result<&'static str> {
        match kind {
            DeclKind::Const => Ok("const"),
            DeclKind::Let => Ok("let"),
            DeclKind::Var => Err(refuse(
                span,
                "`var` isn't supported in client code",
                "use `let` or `const`; a `var` is shared by the whole function, so a loop's closures would all see its last value",
            )),
        }
    }

    fn stmt(&self, s: &Stmt, scope: &mut Scope, pad: &str) -> Result<String> {
        Ok(match s {
            Stmt::Expr(e) => format!("{pad}{};\n", self.js(e, scope)?),
            Stmt::Return(None, _) => format!("{pad}return;\n"),
            Stmt::Return(Some(e), _) => format!("{pad}return {};\n", self.js(e, scope)?),
            Stmt::Decl {
                kind, pat, init, span, ..
            } => {
                let k = Self::decl_kind(*kind, *span)?;
                // The loop header calls `stmt` directly, without the block's pre-pass.
                scope.bind_pattern(pat);
                let value = init.as_ref().map(|e| self.js(e, scope)).transpose()?;
                let target = self.pat(pat, scope)?;
                match value {
                    Some(v) => format!("{pad}{k} {target} = {v};\n"),
                    None => format!("{pad}{k} {target};\n"),
                }
            }
            Stmt::For {
                init,
                test,
                update,
                body,
                ..
            } => {
                // Names the header declares belong to the loop.
                let mut inner = scope.clone();
                let head = match init.as_deref() {
                    None => String::new(),
                    Some(Stmt::Block(_)) => {
                        return Err(refuse(
                            crate::compile::stmt_span(s),
                            "a `for` header in a client handler declares one variable",
                            "declare the others before the loop",
                        ));
                    }
                    Some(s) => self
                        .stmt(s, &mut inner, "")?
                        .trim_end()
                        .trim_end_matches(';')
                        .to_string(),
                };
                let test = test
                    .as_ref()
                    .map(|e| self.js(e, &inner))
                    .transpose()?
                    .unwrap_or_default();
                let update = update
                    .as_ref()
                    .map(|e| self.js(e, &inner))
                    .transpose()?
                    .unwrap_or_default();
                let body = self.block(body, &mut inner, pad)?;
                format!("{pad}for ({head}; {test}; {update}) {{\n{body}{pad}}}\n")
            }
            Stmt::ForOf {
                is_await,
                kind,
                pat,
                iter,
                body,
                span,
            } => {
                if *is_await && scope.awaits != Awaits::Await {
                    return Err(refuse(
                        *span,
                        "`for await` runs only inside an async callback here",
                        "await each value in a plain `for (const x of xs)` loop",
                    ));
                }
                let k = Self::decl_kind(*kind, *span)?;
                let iter = self.js(iter, scope)?;
                let mut inner = scope.clone();
                let target = self.pat(pat, &mut inner)?;
                let body = self.block(body, &mut inner, pad)?;
                let each = if *is_await { "for await" } else { "for" };
                format!("{pad}{each} ({k} {target} of {iter}) {{\n{body}{pad}}}\n")
            }
            Stmt::ForIn {
                kind,
                target,
                iter,
                body,
                span,
            } => {
                let iter = self.js(iter, scope)?;
                let mut inner = scope.clone();
                let head = match kind {
                    Some(k) => {
                        let ExprKind::Ident(n) = &target.kind else {
                            unreachable!("a `for … in` declaration binds an identifier")
                        };
                        inner.locals.insert(n.clone());
                        format!("{} {n}", Self::decl_kind(*k, *span)?)
                    }
                    None => {
                        self.assignable(target, &inner)?;
                        self.js(target, &inner)?
                    }
                };
                let body = self.block(body, &mut inner, pad)?;
                format!("{pad}for ({head} in {iter}) {{\n{body}{pad}}}\n")
            }
            Stmt::While(test, body) => {
                let test = self.js(test, scope)?;
                let body = self.block(body, &mut scope.clone(), pad)?;
                format!("{pad}while ({test}) {{\n{body}{pad}}}\n")
            }
            Stmt::DoWhile(body, test) => {
                let body = self.block(body, &mut scope.clone(), pad)?;
                format!("{pad}do {{\n{body}{pad}}} while ({});\n", self.js(test, scope)?)
            }
            Stmt::Break(label, _) => match label {
                Some(l) => format!("{pad}break {l};\n"),
                None => format!("{pad}break;\n"),
            },
            Stmt::Continue(label, _) => match label {
                Some(l) => format!("{pad}continue {l};\n"),
                None => format!("{pad}continue;\n"),
            },
            Stmt::Labeled(label, body, _) => {
                format!("{pad}{label}:\n{}", self.stmt(body, scope, pad)?)
            }
            Stmt::Throw(e) => format!("{pad}throw {};\n", self.js(e, scope)?),
            Stmt::Switch { disc, cases, .. } => {
                let mut o = format!("{pad}switch ({}) {{\n", self.js(disc, scope)?);
                // The cases share one scope, as in JavaScript (the lowerer refuses a `let` or
                // `const` directly under a case); a braced case body is a block with its own.
                let mut inner = scope.clone();
                for (test, body) in cases {
                    match test {
                        Some(t) => o.push_str(&format!("{pad}  case {}:\n", self.js(t, &inner)?)),
                        None => o.push_str(&format!("{pad}  default:\n")),
                    }
                    o.push_str(&self.block(body, &mut inner, &format!("{pad}  "))?);
                }
                o.push_str(&format!("{pad}}}\n"));
                o
            }
            // Every block below has its own scope, cloned from the one around it: what it
            // declares isn't seen after it.
            Stmt::If(c, t, e) => {
                let mut o = format!("{pad}if ({}) {{\n", self.js(c, scope)?);
                o.push_str(&self.block(t, &mut scope.clone(), pad)?);
                o.push_str(&format!("{pad}}}"));
                if let Some(e) = e {
                    o.push_str(" else {\n");
                    o.push_str(&self.block(e, &mut scope.clone(), pad)?);
                    o.push_str(&format!("{pad}}}"));
                }
                o.push('\n');
                o
            }
            Stmt::Try {
                block,
                param,
                handler,
                finalizer,
            } => {
                let mut o = format!("{pad}try {{\n");
                o.push_str(&self.block(block, &mut scope.clone(), pad)?);
                o.push_str(&format!("{pad}}}"));
                if let Some(h) = handler {
                    let mut inner = scope.clone();
                    match param {
                        Some((n, _)) => {
                            inner.locals.insert(n.clone());
                            o.push_str(&format!(" catch ({n}) {{\n"));
                        }
                        None => o.push_str(" catch {\n"),
                    }
                    o.push_str(&self.block(h, &mut inner, pad)?);
                    o.push_str(&format!("{pad}}}"));
                }
                if let Some(f) = finalizer {
                    o.push_str(" finally {\n");
                    o.push_str(&self.block(f, &mut scope.clone(), pad)?);
                    o.push_str(&format!("{pad}}}"));
                }
                o.push('\n');
                o
            }
            Stmt::Block(b) => format!("{pad}{{\n{}{pad}}}\n", self.block(b, &mut scope.clone(), pad)?),
            // Its name is already in scope: see [`Self::stmts`].
            Stmt::Func(f) => format!("{pad}{}\n", self.callback(f, scope, pad)?),
            other => {
                return Err(refuse(
                    crate::compile::stmt_span(other),
                    "this statement isn't supported in a client handler yet",
                    "use expressions, declarations, `if`, loops, `switch`, `try`, `throw` and `return` in handlers",
                ));
            }
        })
    }

    /// One expression in JavaScript, with references rewritten to the store.
    pub fn js(&self, e: &Expr, scope: &Scope) -> Result<String> {
        let js = |x: &Expr| self.js(x, scope);
        Ok(match &e.kind {
            ExprKind::Num(n) => crate::num::js_number_to_string(*n),
            ExprKind::Str(s) => js_str(s),
            ExprKind::Bool(b) => b.to_string(),
            ExprKind::Null => "null".into(),
            ExprKind::Undefined => "undefined".into(),
            ExprKind::Template(quasis, exprs) => {
                let mut o = String::from("`");
                for (i, q) in quasis.iter().enumerate() {
                    o.push_str(&q.replace('\\', "\\\\").replace('`', "\\`").replace("${", "\\${"));
                    if let Some(x) = exprs.get(i) {
                        o.push_str(&format!("${{{}}}", js(x)?));
                    }
                }
                o.push('`');
                o
            }
            ExprKind::Ident(n) if n == "this" => {
                return Err(refuse(
                    e.span,
                    "`this` isn't supported in client code",
                    "handlers and callbacks here have no receiver; read the element from the event (`event.currentTarget`) or a `useRef()`",
                ));
            }
            ExprKind::Ident(n) if n == "arguments" => {
                return Err(refuse(
                    e.span,
                    "`arguments` isn't supported in client code",
                    "name the parameters, or collect them with a rest parameter: `(...args) => …`",
                ));
            }
            ExprKind::Ident(n) if scope.locals.contains(n) => n.clone(),
            ExprKind::Ident(n) if scope.items.contains(n) => format!("context.{n}"),
            ExprKind::Ident(n) => match self.bindings.get(n) {
                Some(Binding::State { .. } | Binding::Mutation(_) | Binding::Upload | Binding::Prop) => {
                    format!("context.{n}")
                }
                // A derived value's getter reads `getContext()`, and a handler reads it when it
                // runs: in a callback that may run later, each read goes through the scope the
                // enclosing handler captured.
                Some(Binding::Derived) => scope.scoped(format!("state.{n}")),
                Some(Binding::Shared) => format!("{}.{n}", self.shared_local),
                Some(Binding::Ref) => format!("({{ current: {} }})", scope.scoped(format!("attached({})", js_str(n)))),
                Some(Binding::Static(js)) => format!("({js})"),
                // The store hands out each action bound to the scope it is read in, so
                // `setTimeout(bump, 10)` runs `bump` with this component's context.
                Some(Binding::Action) => scope.scoped(format!("actions.{n}")),
                Some(Binding::GeneratedApi) => {
                    return Err(refuse(
                        e.span,
                        format!("`{n}` from `_generated/api` is passed to `useLive(...)` or `useMutation(...)`"),
                        "write `useLive(api.<kind>.list(...))` or `useMutation(api.actions.<name>)`",
                    ));
                }
                Some(Binding::Setter { .. } | Binding::ServerAction(_) | Binding::UploadFile) => {
                    return Err(refuse(
                        e.span,
                        format!("`{n}` can only be called"),
                        format!("write `{n}(…)`"),
                    ));
                }
                None if self.is_global(n) => n.clone(),
                None => return Err(self.unavailable(n, e.span)),
            },
            ExprKind::Array(items) => format!(
                "[{}]",
                items
                    .iter()
                    .map(|i| self.arr_el(i, scope))
                    .collect::<Result<Vec<_>>>()?
                    .join(", ")
            ),
            ExprKind::Object(props) => {
                let mut parts = Vec::new();
                for p in props {
                    parts.push(match p {
                        Prop::KV(PropKey::Static(k), v) => format!("{}: {}", js_str(k), js(v)?),
                        Prop::KV(PropKey::Computed(k), v) => format!("[{}]: {}", js(k)?, js(v)?),
                        Prop::Spread(v) => format!("...{}", js(v)?),
                        Prop::NullPrototype => "__proto__: null".into(),
                    });
                }
                format!("({{ {} }})", parts.join(", "))
            }
            ExprKind::Unary(op, x) => {
                let o = match op {
                    UnOp::Neg => "-",
                    UnOp::Plus => "+",
                    UnOp::Not => "!",
                    UnOp::TypeOf => "typeof ",
                    UnOp::BitNot => "~",
                };
                format!("({o}{})", js(x)?)
            }
            ExprKind::Binary(op, l, r) => format!("({} {} {})", js(l)?, op.js_symbol(), js(r)?),
            ExprKind::IsNullish(x, negated) => format!("({} {} null)", js(x)?, if *negated { "!=" } else { "==" }),
            ExprKind::Logical(op, l, r) => {
                let o = match op {
                    LogOp::And => "&&",
                    LogOp::Or => "||",
                    LogOp::Nullish => "??",
                };
                format!("({} {o} {})", js(l)?, js(r)?)
            }
            ExprKind::Cond(c, t, f) => format!("({} ? {} : {})", js(c)?, js(t)?, js(f)?),
            ExprKind::Sequence(xs) => format!("({})", xs.iter().map(js).collect::<Result<Vec<_>>>()?.join(", ")),
            _ if let Some((obj, prop)) = named_property(e)
                && UPLOAD_METHODS.contains(&prop)
                && self.uploads_of(obj, scope).is_some() =>
            {
                return Err(refuse(
                    e.span,
                    format!("`.{prop}` of uploads can only be called"),
                    format!("write `() => photos.{prop}(…)`"),
                ));
            }
            _ if let Some((obj, "uploads")) = named_property(e)
                && matches!(&obj.kind, ExprKind::Ident(n) if !scope.locals.contains(n)
                        && self.mutations.iter().any(|m| m.field == *n && !m.takes_files)) =>
            {
                return Err(refuse(
                    e.span,
                    "this action takes no files, so it has no `uploads`",
                    "declare a file input: `mutation({ input: { attachment: f.upload(bucket) } }, ...)`",
                ));
            }
            ExprKind::Member {
                obj, prop, optional, ..
            } => format!("{}{}{prop}", js(obj)?, if *optional { "?." } else { "." }),
            ExprKind::Index { obj, index, optional } => {
                format!("{}{}[{}]", js(obj)?, if *optional { "?." } else { "" }, js(index)?)
            }
            ExprKind::Chain(x) | ExprKind::NonNull(x) | ExprKind::As(x, _) => js(x)?,
            ExprKind::Await(x) => match scope.awaits {
                Awaits::Yield => format!("(yield {})", js(x)?),
                Awaits::Await => format!("(await {})", js(x)?),
                Awaits::Refuse => {
                    return Err(refuse(
                        e.span,
                        "`await` is only valid in an async function",
                        "mark the function that awaits `async`",
                    ));
                }
            },
            ExprKind::In(k, o) => format!("({} in {})", js(k)?, js(o)?),
            ExprKind::Instanceof(l, r) => format!("({} instanceof {})", js(l)?, js(r)?),
            ExprKind::Assign { op, target, value } => {
                let o = match op {
                    None => "=".to_string(),
                    Some(AssignOp::Bin(b)) => format!("{}=", b.js_symbol()),
                    Some(AssignOp::Log(LogOp::And)) => "&&=".into(),
                    Some(AssignOp::Log(LogOp::Or)) => "||=".into(),
                    Some(AssignOp::Log(LogOp::Nullish)) => "??=".into(),
                };
                self.assignable(target, scope)?;
                format!("({} {o} {})", js(target)?, js(value)?)
            }
            ExprKind::Update { inc, prefix, target } => {
                self.assignable(target, scope)?;
                let o = if *inc { "++" } else { "--" };
                if *prefix {
                    format!("({o}{})", js(target)?)
                } else {
                    format!("({}{o})", js(target)?)
                }
            }
            ExprKind::Call {
                callee, args, optional, ..
            } => {
                let argv = || -> Result<String> {
                    Ok(args
                        .iter()
                        .map(|a| self.arr_el(a, scope))
                        .collect::<Result<Vec<_>>>()?
                        .join(", "))
                };
                match &callee.kind {
                    ExprKind::Ident(n) if !scope.locals.contains(n) => match self.bindings.get(n) {
                        Some(Binding::Setter { field }) => {
                            let [ArrEl::Item(v)] = args.as_slice() else {
                                return Err(refuse(
                                    e.span,
                                    format!("`{n}` takes the new value"),
                                    format!("write `{n}(next)`"),
                                ));
                            };
                            if let ExprKind::Func(f) = &v.kind {
                                // `setCount((c) => c + 1)`: the updater sees the current value.
                                let [p] = f.params.as_slice() else {
                                    return Err(refuse(
                                        v.span,
                                        "an updater takes the current value",
                                        format!("write `{n}((value) => …)`"),
                                    ));
                                };
                                let Pat::Id(pn, _) = &p.pat else {
                                    return Err(refuse(
                                        v.span,
                                        "an updater takes the current value",
                                        format!("write `{n}((value) => …)`"),
                                    ));
                                };
                                // The updater is a plain arrow: `await` can't go in it.
                                let mut inner = Scope {
                                    awaits: Awaits::Refuse,
                                    ..scope.clone()
                                };
                                inner.locals.insert(pn.clone());
                                let FnBody::Expr(body) = &f.body else {
                                    return Err(refuse(
                                        v.span,
                                        "an updater returns the next value",
                                        format!("write `{n}((value) => value + 1)`"),
                                    ));
                                };
                                format!(
                                    "(context.{field} = (({pn}) => {})(context.{field}))",
                                    self.js(body, &inner)?
                                )
                            } else {
                                format!("(context.{field} = {})", js(v)?)
                            }
                        }
                        Some(Binding::ServerAction(action)) => {
                            let input = match args.as_slice() {
                                [] => "undefined".to_string(),
                                [ArrEl::Item(x)] => js(x)?,
                                _ => {
                                    return Err(refuse(
                                        e.span,
                                        format!("`{n}` takes one input object"),
                                        format!("write `{n}({{ … }})`"),
                                    ));
                                }
                            };
                            format!("call({}, {input})", js_str(action))
                        }
                        Some(Binding::UploadFile) => match self.upload_args(args) {
                            Some((bucket, _, file, opts)) => match opts {
                                None => format!("__spUpload({}, {})", js_str(bucket), js(file)?),
                                Some(opts) => format!("__spUpload({}, {}, {})", js_str(bucket), js(file)?, js(opts)?),
                            },
                            None => {
                                return Err(refuse(
                                    e.span,
                                    "`uploadFile` takes `api.<bucket>` (or a bucket name literal), a File/Blob, and optional `{ filename, onProgress, signal, uploadId }`",
                                    "write `await uploadFile(api.inbox, file)`",
                                ));
                            }
                        },
                        // Another handler of this component, called through the store as the
                        // runtime calls it: a plain one returns its value, an async one (a
                        // generator) a Promise, which an `await` around the call waits for.
                        Some(Binding::Action) => format!("{}({})", scope.scoped(format!("actions.{n}")), argv()?),
                        _ => format!("{}{}({})", js(callee)?, if *optional { "?." } else { "" }, argv()?),
                    },
                    ExprKind::Member { obj, .. } | ExprKind::Index { obj, .. }
                        if let Some((field, of_mutation)) = self.uploads_of(obj, scope) =>
                    {
                        let Some((_, prop)) = named_property(callee) else {
                            return Err(refuse(
                                callee.span,
                                "an upload method needs a fixed name",
                                "use a dot or a string literal, such as `photos.pause()`",
                            ));
                        };
                        if !UPLOAD_METHODS.contains(&prop) || (of_mutation && prop == "start") {
                            return Err(refuse(
                                e.span,
                                format!("uploads have no `.{prop}()` here"),
                                if of_mutation {
                                    format!(
                                        "pass the file to `{field}.mutate({{ … }})`; `{field}.uploads` has pause, resume, retry, cancel, remove and clear"
                                    )
                                } else {
                                    format!("use one of {}", UPLOAD_METHODS.join(", "))
                                },
                            ));
                        }
                        let value = match args.as_slice() {
                            [] if prop != "start" => String::new(),
                            [ArrEl::Item(x)] if prop != "clear" => format!(", {}", js(x)?),
                            _ => {
                                return Err(refuse(
                                    e.span,
                                    match prop {
                                        "start" => "`.start()` takes a file or a list of files".to_string(),
                                        "clear" => "`.clear()` takes no argument".to_string(),
                                        _ => format!("`.{prop}()` takes an `uploadId`, or nothing for all"),
                                    },
                                    format!("write `{field}.start(input.files)` or `{field}.pause(file.uploadId)`"),
                                ));
                            }
                        };
                        let state =
                            scope.scoped(format!("context.{field}{}", if of_mutation { ".uploads" } else { "" }));
                        let make = match self.uploads.iter().find(|u| u.field == field) {
                            None => "null".to_string(),
                            Some(spec) => {
                                let purpose = spec.purpose.as_deref().map(|p| format!(", {{ for: {} }}", js_str(p)));
                                format!("[{}{}]", js_str(&spec.bucket), purpose.unwrap_or_default())
                            }
                        };
                        format!("__spUploads({state}, {make}, {}{value})", js_str(prop))
                    }
                    ExprKind::Member {
                        obj,
                        prop,
                        optional: false,
                        ..
                    } if is_live_read(prop)
                        && matches!(
                            &obj.kind,
                            ExprKind::Member {
                                obj: root,
                                optional: false,
                                ..
                            } if matches!(&root.kind, ExprKind::Ident(api_name) if !scope.locals.contains(api_name) && self.bindings.get(api_name) == Some(&Binding::GeneratedApi))
                        ) =>
                    {
                        let ExprKind::Member { prop: kind, .. } = &obj.kind else {
                            unreachable!()
                        };
                        match prop.as_str() {
                            "get" => match args.as_slice() {
                                [ArrEl::Item(id)] => format!(
                                    "({{ __sp: \"query\", kind: {}, op: \"get\", id: {}, args: {{}} }})",
                                    js_str(kind),
                                    js(id)?
                                ),
                                [ArrEl::Item(id), ArrEl::Item(q)] => format!(
                                    "({{ __sp: \"query\", kind: {}, op: \"get\", id: {}, args: {} }})",
                                    js_str(kind),
                                    js(id)?,
                                    js(q)?
                                ),
                                _ => {
                                    return Err(refuse(
                                        e.span,
                                        format!("`api.{kind}.get()` takes an id and optional query object"),
                                        format!("write `api.{kind}.get(id)`"),
                                    ));
                                }
                            },
                            op => match args.as_slice() {
                                [] => format!(
                                    "({{ __sp: \"query\", kind: {}, op: {}, args: {{}} }})",
                                    js_str(kind),
                                    js_str(op)
                                ),
                                [ArrEl::Item(q)] => format!(
                                    "({{ __sp: \"query\", kind: {}, op: {}, args: {} }})",
                                    js_str(kind),
                                    js_str(op),
                                    js(q)?
                                ),
                                _ => {
                                    return Err(refuse(
                                        e.span,
                                        format!("`api.{kind}.{op}()` takes an optional query object"),
                                        format!("write `api.{kind}.{op}({{ ... }})`"),
                                    ));
                                }
                            },
                        }
                    }
                    ExprKind::Member {
                        obj,
                        prop,
                        optional: false,
                        ..
                    } if matches!(&obj.kind, ExprKind::Ident(n) if !scope.locals.contains(n) && matches!(self.bindings.get(n), Some(Binding::Mutation(_)))) =>
                    {
                        let ExprKind::Ident(n) = &obj.kind else { unreachable!() };
                        let Some(Binding::Mutation(action)) = self.bindings.get(n) else {
                            unreachable!()
                        };
                        match prop.as_str() {
                            "mutate" => {
                                let input = match args.as_slice() {
                                    [] => "undefined".to_string(),
                                    [ArrEl::Item(x)] => js(x)?,
                                    _ => {
                                        return Err(refuse(
                                            e.span,
                                            format!("`{n}.mutate` takes at most one input object"),
                                            format!("write `{n}.mutate({{ … }})`"),
                                        ));
                                    }
                                };
                                let optimistic_js = self
                                    .mutations
                                    .iter()
                                    .find(|m| m.field == *n)
                                    .and_then(|m| m.optimistic.as_ref())
                                    .map(|f| self.callback(f, scope, "      "))
                                    .transpose()?;
                                match optimistic_js {
                                    Some(opt) => {
                                        format!("__spMutate(context.{n}, {}, {input}, ({opt}))", js_str(action))
                                    }
                                    None => format!("__spMutate(context.{n}, {}, {input})", js_str(action)),
                                }
                            }
                            "reset" if self.mutations.iter().any(|m| m.field == *n && m.takes_files) => {
                                format!(
                                    "(__spUploads(context.{n}.uploads, null, \"clear\"), context.{n}.error = undefined)"
                                )
                            }
                            "reset" => format!("(context.{n}.error = undefined)"),
                            _ => {
                                return Err(refuse(
                                    e.span,
                                    format!(
                                        "`{n}` has `.mutate(...)`, `.reset()`, `.pending`, and `.error`, not `.{prop}()`"
                                    ),
                                    format!("write `await {n}.mutate(...)`"),
                                ));
                            }
                        }
                    }
                    _ => format!("{}{}({})", js(callee)?, if *optional { "?." } else { "" }, argv()?),
                }
            }
            ExprKind::Func(f) => format!("({})", self.callback(f, scope, "    ")?),
            ExprKind::New { callee, args, .. } => {
                format!(
                    "new {}({})",
                    js(callee)?,
                    args.iter()
                        .map(|a| self.arr_el(a, scope))
                        .collect::<Result<Vec<_>>>()?
                        .join(", ")
                )
            }
            ExprKind::Regex { pattern, flags } => format!("/{pattern}/{flags}"),
            ExprKind::Jsx(_) => {
                return Err(refuse(
                    e.span,
                    "JSX inside a handler or derived value isn't supported",
                    "render markup in the component's return",
                ));
            }
            _ => {
                return Err(refuse(
                    e.span,
                    "this expression isn't supported in client code yet",
                    "use plain expressions on state, props and derived values",
                ));
            }
        })
    }

    /// A function inside a handler, an arrow or a `function`, at `pad`.
    fn callback(&self, f: &Func, scope: &Scope, pad: &str) -> Result<String> {
        if f.is_generator {
            return Err(refuse(
                f.span,
                "a generator function inside a handler isn't supported",
                "write an ordinary or async callback",
            ));
        }
        // A nested callback is a real JavaScript function: inside an async one `await` stays
        // `await`; only the handler itself is a generator that yields. It may run after the
        // handler returns (a timer, a listener, a promise callback), when the runtime has no
        // scope, so what needs one goes through the handler's.
        let mut inner = Scope {
            awaits: if f.is_async { Awaits::Await } else { Awaits::Refuse },
            deferred: true,
            ..scope.clone()
        };
        let params = self.params(f, &mut inner)?.join(", ");
        let a = if f.is_async { "async " } else { "" };
        // `this` and `arguments` are refused, so the two kinds differ only in a function's name.
        let head = if f.is_arrow {
            format!("{a}({params}) =>")
        } else {
            format!("{a}function {}({params})", f.name.as_deref().unwrap_or_default())
        };
        Ok(match &f.body {
            FnBody::Expr(b) => format!("{head} {}", self.js(b, &inner)?),
            FnBody::Block(stmts) => format!("{head} {{\n{}{pad}}}", self.block(stmts, &mut inner, pad)?),
        })
    }

    fn arr_el(&self, a: &ArrEl, scope: &Scope) -> Result<String> {
        Ok(match a {
            ArrEl::Item(x) => self.js(x, scope)?,
            ArrEl::Spread(x) => format!("...{}", self.js(x, scope)?),
        })
    }

    /// Why client code can't read `n`: this compiler emits the component alone, without the rest of
    /// its file or the code it imports.
    fn unavailable(&self, n: &str, span: Span) -> Diag {
        if self.imported.contains(n) {
            return refuse(
                span,
                format!(
                    "`{n}` isn't available in the browser: only the component is compiled for it, not the code it imports"
                ),
                "declare it inside the component, or make this file a React island, which bundles its imports: \"use client\" and `export const islandRuntime = \"react\"`",
            );
        }
        if self.module_names.contains(n) {
            return refuse(
                span,
                format!("`{n}` isn't available in the browser: it is declared outside the component"),
                "declare it inside the component, or pass it as a prop",
            );
        }
        refuse(
            span,
            format!("`{n}` isn't a name this component can read"),
            format!("declare it in the component or pass it as a prop; if it is a browser API, write `window.{n}`"),
        )
    }

    /// A name the browser itself has: a JavaScript or browser global the module doesn't shadow.
    fn is_global(&self, n: &str) -> bool {
        BROWSER_GLOBALS.contains(&n) && !self.module_names.contains(n)
    }

    /// State changes go through setters, so markup and effects always see the context's value.
    fn assignable(&self, target: &Expr, scope: &Scope) -> Result<()> {
        let mut root = target;
        while let ExprKind::Member { obj, .. } | ExprKind::Index { obj, .. } = &root.kind {
            root = obj;
        }
        if let ExprKind::Ident(n) = &root.kind
            && !scope.locals.contains(n)
        {
            if scope.items.contains(n) {
                return Err(refuse(
                    target.span,
                    format!("`{n}` can't be assigned here"),
                    "keep changing values in `useState`",
                ));
            }
            return match self.bindings.get(n) {
                Some(Binding::State { setter: Some(s) }) if std::ptr::eq(root, target) => Err(refuse(
                    target.span,
                    format!("`{n}` changes through `{s}`"),
                    format!("write `{s}(next)`"),
                )),
                Some(Binding::Shared) => Ok(()),
                // `window.location.href = url`, `document.title = t`: a property of the page, not
                // the component's state. The global itself is never reassigned.
                None if self.is_global(n) && !std::ptr::eq(root, target) => Ok(()),
                Some(Binding::State { .. } | Binding::Prop) if !std::ptr::eq(root, target) => Err(refuse(
                    target.span,
                    format!("changing a field of `{n}` in place isn't seen by React"),
                    "set a new value with the setter instead",
                )),
                _ => Err(refuse(
                    target.span,
                    format!("`{n}` can't be assigned here"),
                    "keep changing values in `useState`",
                )),
            };
        }
        Ok(())
    }
}

/// What [`ReadWalk`] looks for.
#[derive(Clone, Copy)]
enum ReadMode<'a> {
    /// [`Analysis::reactive`]: reads of anything the browser holds, refusing what it can't compute.
    Browser,
    /// [`Analysis::is_dynamic`]: reads of values that change in the browser (these derived names
    /// included); nothing is refused.
    Dynamic(&'a BTreeSet<String>),
}

/// One walk over an expression, its synchronous callbacks and their statements, with JavaScript's
/// lexical scoping: callback parameters and block declarations shadow component names.
struct ReadWalk<'a> {
    analysis: &'a Analysis,
    /// The enclosing reactive `.map()` item names.
    items: &'a [String],
    mode: ReadMode<'a>,
    reads: bool,
    /// In [`ReadMode::Browser`], the browser can't compute the expression.
    refused: bool,
}

impl ReadWalk<'_> {
    fn done(&self) -> bool {
        match self.mode {
            ReadMode::Browser => self.refused,
            ReadMode::Dynamic(_) => self.reads,
        }
    }

    fn refuse(&mut self) {
        if matches!(self.mode, ReadMode::Browser) {
            self.refused = true;
        }
    }

    fn ident(&mut self, n: &str, locals: &BTreeSet<String>) {
        if n == "this" || n == "arguments" {
            return self.refuse();
        }
        if locals.contains(n) {
            return;
        }
        if self.items.iter().any(|i| i == n) {
            self.reads = true;
            return;
        }
        let binding = self.analysis.bindings.get(n);
        match self.mode {
            ReadMode::Browser => match binding {
                Some(
                    Binding::State { .. }
                    | Binding::Mutation(_)
                    | Binding::Upload
                    | Binding::Prop
                    | Binding::Derived
                    | Binding::Shared,
                ) => self.reads = true,
                // A class map is inlined into the store; an unbound name is either a browser
                // global (valid in JS) or a module helper (which `js()` refuses when the whole
                // expression is reactive, and stays server-only when `reads` is false).
                Some(Binding::Static(_)) | None => {}
                Some(_) => self.refuse(),
            },
            ReadMode::Dynamic(derived) => {
                self.reads |= derived.contains(n)
                    || matches!(
                        binding,
                        Some(Binding::State { .. } | Binding::Mutation(_) | Binding::Upload | Binding::Shared)
                    );
            }
        }
    }

    fn expr(&mut self, e: &Expr, locals: &BTreeSet<String>) {
        if self.done() {
            return;
        }
        match &e.kind {
            ExprKind::Ident(n) => return self.ident(n, locals),
            ExprKind::Func(f) => return self.func(f, locals),
            ExprKind::Jsx(_)
            | ExprKind::Await(_)
            | ExprKind::Yield { .. }
            | ExprKind::Class(_)
            | ExprKind::Delete(_)
            | ExprKind::AssignPattern(..)
            | ExprKind::BigInt(_)
            | ExprKind::TemplateStrings { .. } => self.refuse(),
            _ => {}
        }
        visit_direct_children(e, &mut |child| self.expr(child, locals));
    }

    fn pattern(&mut self, pat: &Pat, locals: &BTreeSet<String>) {
        pattern_defaults(pat, &mut |d| self.expr(d, locals));
    }

    /// A synchronous arrow or `function` callback (mirrors [`Analysis::callback`]).
    fn func(&mut self, f: &Func, outer: &BTreeSet<String>) {
        if f.is_async || f.is_generator || f.receives_this {
            self.refuse();
        }
        if self.done() {
            return;
        }
        let mut inner = outer.clone();
        if !f.is_arrow
            && let Some(name) = &f.name
        {
            inner.insert(name.clone());
        }
        for p in &f.params {
            bind_names(&p.pat, &mut inner);
        }
        for p in &f.params {
            self.pattern(&p.pat, &inner);
            if let Some(d) = &p.default {
                self.expr(d, &inner);
            }
        }
        match &f.body {
            FnBody::Expr(body) => self.expr(body, &inner),
            FnBody::Block(stmts) => self.stmts(stmts, &inner),
        }
    }

    /// A block (mirrors [`Analysis::stmts`]): its declarations belong to the whole block.
    fn stmts(&mut self, stmts: &[Stmt], outer: &BTreeSet<String>) {
        let mut locals = outer.clone();
        hoist(stmts, &mut locals);
        for s in stmts {
            self.stmt(s, &mut locals);
        }
    }

    /// One statement (mirrors [`Analysis::stmt`]).
    fn stmt(&mut self, s: &Stmt, locals: &mut BTreeSet<String>) {
        if self.done() {
            return;
        }
        match s {
            Stmt::Expr(e) | Stmt::Return(Some(e), _) | Stmt::Throw(e) => self.expr(e, locals),
            Stmt::Return(None, _) | Stmt::Break(..) | Stmt::Continue(..) => {}
            Stmt::Decl { kind, pat, init, .. } => {
                if *kind == DeclKind::Var {
                    self.refuse();
                }
                bind_names(pat, locals);
                self.pattern(pat, locals);
                if let Some(e) = init {
                    self.expr(e, locals);
                }
            }
            Stmt::If(c, t, e) => {
                self.expr(c, locals);
                self.stmts(t, locals);
                if let Some(e) = e {
                    self.stmts(e, locals);
                }
            }
            Stmt::For {
                init,
                test,
                update,
                body,
                ..
            } => {
                let mut inner = locals.clone();
                if let Some(init) = init.as_deref() {
                    if matches!(init, Stmt::Block(_)) {
                        self.refuse();
                    }
                    self.stmt(init, &mut inner);
                }
                for e in test.iter().chain(update) {
                    self.expr(e, &inner);
                }
                self.stmts(body, &inner);
            }
            Stmt::ForOf {
                is_await,
                kind,
                pat,
                iter,
                body,
                ..
            } => {
                if *is_await || *kind == DeclKind::Var {
                    self.refuse();
                }
                self.expr(iter, locals);
                let mut inner = locals.clone();
                bind_names(pat, &mut inner);
                self.pattern(pat, &inner);
                self.stmts(body, &inner);
            }
            Stmt::ForIn {
                kind,
                target,
                iter,
                body,
                ..
            } => {
                if matches!(kind, Some(DeclKind::Var)) {
                    self.refuse();
                }
                self.expr(iter, locals);
                let mut inner = locals.clone();
                match (kind, &target.kind) {
                    (Some(_), ExprKind::Ident(n)) => {
                        inner.insert(n.clone());
                    }
                    (Some(_), _) => self.refuse(),
                    (None, _) => self.expr(target, &inner),
                }
                self.stmts(body, &inner);
            }
            Stmt::While(test, body) | Stmt::DoWhile(body, test) => {
                self.expr(test, locals);
                self.stmts(body, locals);
            }
            Stmt::Labeled(_, body, _) => self.stmt(body, locals),
            Stmt::Switch { disc, cases, .. } => {
                self.expr(disc, locals);
                let mut inner = locals.clone();
                for (test, body) in cases {
                    if let Some(t) = test {
                        self.expr(t, &inner);
                    }
                    inner.extend(body.iter().filter_map(|s| match s {
                        Stmt::Func(f) => f.name.clone(),
                        _ => None,
                    }));
                    self.stmts(body, &inner);
                }
            }
            Stmt::Try {
                block,
                param,
                handler,
                finalizer,
            } => {
                self.stmts(block, locals);
                if let Some(h) = handler {
                    let mut inner = locals.clone();
                    inner.extend(param.iter().map(|(n, _)| n.clone()));
                    self.stmts(h, &inner);
                }
                if let Some(f) = finalizer {
                    self.stmts(f, locals);
                }
            }
            Stmt::Block(b) => self.stmts(b, locals),
            Stmt::Func(f) => self.func(f, locals),
            _ => self.refuse(),
        }
    }
}

/// The name of a file's shared store: its path in the project. A package can be installed above the project, where a
/// path holds the build machine's folders. Then it is the package's own name for the file, with a hash of the way
/// from the project to it: that way differs for any two copies, and is the same wherever the whole tree is built.
fn shared_name(program: &crate::loader::Program, path: &std::path::Path) -> String {
    use sha2::{Digest, Sha256};
    let slashes = |path: &std::path::Path| path.to_string_lossy().replace('\\', "/");
    if let Ok(file) = path.strip_prefix(&program.root) {
        return slashes(file);
    }
    let (up, down) = program
        .root
        .ancestors()
        .enumerate()
        .find_map(|(up, dir)| Some((up, path.strip_prefix(dir).ok()?)))
        .unwrap_or((0, path));
    let name = crate::plugins::package_path(program, path)
        .unwrap_or_else(|| path.file_name().unwrap_or_default().to_string_lossy().into_owned());
    let way = crate::hex(Sha256::digest(format!("{up}/{}", slashes(down))));
    format!("{name}#{}", &way[..12])
}

/// Every name a binding pattern declares.
fn bind_names(pat: &Pat, out: &mut BTreeSet<String>) {
    let mut names = Vec::new();
    pat.bindings(&mut names);
    out.extend(names.into_iter().map(|(n, _)| n.to_string()));
}

/// A block's declarations, which belong to the whole block, even before they are declared.
fn hoist(stmts: &[Stmt], locals: &mut BTreeSet<String>) {
    for s in stmts {
        match s {
            Stmt::Func(f) => locals.extend(f.name.clone()),
            Stmt::Decl { pat, .. } => bind_names(pat, locals),
            _ => {}
        }
    }
}

/// Locals declared inside a handler, active reactive list items, and what `await` compiles to.
#[derive(Debug, Default, Clone)]
pub struct Scope {
    pub locals: BTreeSet<String>,
    pub items: BTreeSet<String>,
    pub awaits: Awaits,
    /// Inside a callback nested in a handler, which may run after the handler has returned.
    pub deferred: bool,
}

/// The name of the scope a handler captures for its nested callbacks: see [`prologue`].
const SCOPED: &str = "__spScope";

impl Scope {
    fn bind_pattern(&mut self, pat: &Pat) {
        bind_names(pat, &mut self.locals);
    }

    /// An expression that calls `getContext()` or `getElement()` when it runs (a derived value,
    /// an action, a ref). The runtime has a scope while a handler runs, but not in a timer,
    /// listener or promise callback it set up; there the expression runs in the handler's scope.
    fn scoped(&self, js: String) -> String {
        if self.deferred {
            format!("{SCOPED}(() => {js})")
        } else {
            js
        }
    }
}

/// What an action, callback or derived getter starts with: the context it reads, and, when a
/// nested callback needs it, the runtime's scope captured while it is live (`withScope`).
fn prologue(body: &str, pad: &str) -> String {
    let mut o = format!("{pad}const context = getContext();\n");
    if body.contains(&format!("{SCOPED}(")) {
        let _ = writeln!(o, "{pad}const {SCOPED} = withScope((read) => read());");
    }
    o
}

/// What `await x` compiles to.
#[derive(Debug, Default, Clone, Copy, PartialEq, Eq)]
pub enum Awaits {
    /// Outside any async function (a derived value, a plain handler or callback): an error.
    #[default]
    Refuse,
    /// In an async handler, which the Interactivity runtime runs as a generator: `(yield x)`.
    Yield,
    /// In an async callback nested inside a handler, an ordinary async function: `(await x)`.
    Await,
}

/// Globals a client component may name: the JavaScript built-ins and the browser APIs a React
/// component reaches for. A prop, state value or local of the same name is found first.
const BROWSER_GLOBALS: &[&str] = &[
    // JavaScript
    "undefined",
    "NaN",
    "Infinity",
    "globalThis",
    "Math",
    "JSON",
    "Number",
    "String",
    "Boolean",
    "Array",
    "Object",
    "Date",
    "Promise",
    "Map",
    "Set",
    "WeakMap",
    "WeakSet",
    "Symbol",
    "RegExp",
    "Error",
    "TypeError",
    "RangeError",
    "Intl",
    "parseInt",
    "parseFloat",
    "isNaN",
    "isFinite",
    "encodeURIComponent",
    "decodeURIComponent",
    "encodeURI",
    "decodeURI",
    "structuredClone",
    "queueMicrotask",
    "console",
    // The browser
    "window",
    "document",
    "navigator",
    "location",
    "history",
    "localStorage",
    "sessionStorage",
    "fetch",
    "setTimeout",
    "clearTimeout",
    "setInterval",
    "clearInterval",
    "requestAnimationFrame",
    "cancelAnimationFrame",
    "requestIdleCallback",
    "cancelIdleCallback",
    "performance",
    "crypto",
    "atob",
    "btoa",
    "matchMedia",
    "getComputedStyle",
    "IntersectionObserver",
    "ResizeObserver",
    "MutationObserver",
    "URL",
    "URLSearchParams",
    "AbortController",
    "Request",
    "Response",
    "WebSocket",
    "EventSource",
    "BroadcastChannel",
    "FileReader",
    "DOMParser",
    "Image",
    "TextEncoder",
    "TextDecoder",
    "FormData",
    "Headers",
    "Blob",
    "File",
    "HTMLElement",
    "HTMLInputElement",
    "Element",
    "Node",
    "Event",
    "CustomEvent",
    "KeyboardEvent",
    "MouseEvent",
    "PointerEvent",
];

pub fn js_str(s: &str) -> String {
    serde_json::to_string(s).expect("JSON string").replace('<', "\\u003c")
}

/// Every expression below `e`, `e` first.
pub fn visit(e: &Expr, f: &mut dyn FnMut(&Expr)) {
    f(e);
    visit_direct_children(e, &mut |x| visit(x, f));
}

/// Immediate child expressions of `e` (without descending into `ExprKind::Func` bodies).
fn visit_direct_children(e: &Expr, go: &mut dyn FnMut(&Expr)) {
    if !matches!(e.kind, ExprKind::Yield { .. } | ExprKind::AssignPattern(..)) {
        e.children().into_iter().for_each(go);
    }
}

/// Every expression a statement holds, including inside nested function bodies.
pub(crate) fn stmt_exprs(s: &Stmt, f: &mut dyn FnMut(&Expr)) {
    if let Stmt::Func(func) = s {
        func_exprs(func, f);
    }
    for child in s.children() {
        match child {
            StmtChild::Expr(e) => f(e),
            StmtChild::Body(body) => body.iter().for_each(|s| stmt_exprs(s, f)),
        }
    }
}

fn pattern_defaults(pat: &Pat, f: &mut dyn FnMut(&Expr)) {
    let mut defaults = Vec::new();
    pat.defaults(&mut defaults);
    defaults.into_iter().for_each(f);
}

fn func_exprs(func: &Func, f: &mut dyn FnMut(&Expr)) {
    for param in &func.params {
        param.default.iter().for_each(&mut *f);
        pattern_defaults(&param.pat, f);
    }
    match &func.body {
        FnBody::Expr(e) => f(e),
        FnBody::Block(b) => b.iter().for_each(|s| stmt_exprs(s, f)),
    }
}

/// [`visit`], descending into function bodies too.
pub fn visit_deep(e: &Expr, f: &mut dyn FnMut(&Expr)) {
    visit(e, &mut |x| {
        f(x);
        if let ExprKind::Func(func) = &x.kind {
            func_exprs(func, &mut |y| visit_deep(y, f));
        }
    });
}

#[cfg(test)]
mod tests {
    use super::*;

    /// The store module for the component `source` exports, or the first refusal's message.
    fn store(source: &str) -> std::result::Result<String, String> {
        store_diag(source).map_err(|d| d.message)
    }

    fn store_diag(source: &str) -> std::result::Result<String, Diag> {
        let dir = tempfile::tempdir().unwrap();
        let entry = dir.path().join("spacepress.config.ts");
        std::fs::write(&entry, "export default {};\n").unwrap();
        std::fs::create_dir_all(dir.path().join("sp/components")).unwrap();
        std::fs::write(
            dir.path().join("sp/components/A.tsx"),
            format!("\"use client\";\n{source}\n"),
        )
        .unwrap();
        std::fs::write(
            dir.path().join("sp/components/sweep.ts"),
            "export function sweep(n: number): number { return n + 1; }\n",
        )
        .unwrap();
        let program = crate::loader::load(&entry)?;
        let (_, id) = program.components.first().expect("the component module");
        let module = &program.modules[*id];
        let func = module
            .body
            .iter()
            .find_map(|s| match s {
                Stmt::Exported(inner) => match &**inner {
                    Stmt::Func(f) => Some(f.clone()),
                    _ => None,
                },
                _ => None,
            })
            .expect("an exported component");
        let analysis = analyse(
            "app/A".into(),
            &func,
            module,
            &program,
            &BTreeSet::new(),
            &FileTargets::default(),
            &[],
        )?;
        analysis.store()
    }

    const IMPORTS: &str =
        "import { useState } from \"react\";\nimport { useMount, useEvent } from \"spacepress/react\";";

    #[test]
    fn handlers_compile_loops_switch_labels_and_throw() {
        let out = store(&format!(
            "{IMPORTS}
export function A({{ items }}: {{ items: number[] }}) {{
  const [n, setN] = useState(0);
  useMount(() => {{
    let total = 0;
    for (let i = 0; i < items.length; i++) {{ if (items[i] < 0) continue; total += items[i]; }}
    for (const [k, v] of Object.entries({{ a: 1 }})) {{ total += v; }}
    for (const {{ x, y = n }} of [{{ x: 1 }}]) {{ total += x + y; }}
    for (const key in {{ a: 1 }}) {{ if (key === \"a\") break; }}
    outer: for (const a of items) {{ for (const b of items) {{ if (a === b) continue outer; break outer; }} }}
    while (total > 100) {{ total -= 1; }}
    do {{ total++; }} while (total < 0);
    switch (total) {{ case 0: setN(0); break; default: {{ setN(total); }} }}
    if (total < -1) throw new Error(\"negative\");
  }});
  return <b>{{n}}</b>;
}}"
        ))
        .unwrap();
        for expected in [
            "for (let i = 0; (i < context.items.length); (i++)) {",
            "continue;",
            "for (const [k, v] of Object.entries(",
            "for (const { \"x\": x, \"y\": y = context.n } of",
            "for (const key in ({ \"a\": 1 })) {",
            "outer:\n",
            "continue outer;",
            "break outer;",
            "while ((total > 100)) {",
            "} while ((total < 0));",
            "switch (total) {",
            "case 0:",
            "default:",
            "throw new Error(\"negative\");",
        ] {
            assert!(out.contains(expected), "{expected:?} in:\n{out}");
        }
    }

    #[test]
    fn async_callbacks_inside_handlers_await_and_the_handler_yields() {
        let out = store(&format!(
            "{IMPORTS}
export function A({{ label }}: {{ label: string }}) {{
  const [open, setOpen] = useState(false);
  useEvent(\"keydown\", async (event) => {{
    const res = await fetch(\"/x.json\");
    document.body.addEventListener(\"click\", async () => {{
      await navigator.clipboard.writeText(label);
      setTimeout(() => {{ document.title = label; }}, 10);
    }});
    if (res.ok) window.location.href = \"/next\";
    setOpen(!open);
  }}, \"document\");
  return <b>{{open ? 1 : 0}}</b>;
}}"
        ))
        .unwrap();
        assert!(out.contains("*onKeydown1(event) {"), "{out}");
        assert!(out.contains("const res = (yield fetch(\"/x.json\"));"), "{out}");
        assert!(out.contains("(async () => {"), "{out}");
        assert!(
            out.contains("(await navigator.clipboard.writeText(context.label));"),
            "{out}"
        );
        assert!(out.contains("(window.location.href = \"/next\")"), "{out}");
        assert!(out.contains("(document.title = context.label)"), "{out}");
    }

    #[test]
    fn browser_globals_yield_to_the_components_own_names() {
        // A prop named like a global is the prop.
        let out = store(&format!(
            "{IMPORTS}
export function A({{ location }}: {{ location: string }}) {{
  const [n, setN] = useState(0);
  useMount(() => {{ setN(parseInt(location, 10)); localStorage.setItem(\"k\", String(n)); }});
  return <b>{{n}}</b>;
}}"
        ))
        .unwrap();
        assert!(out.contains("parseInt(context.location, 10)"), "{out}");
        assert!(out.contains("localStorage.setItem("), "{out}");
        // A module-level name that shadows a global is the server's, not the browser's.
        let err = store(&format!(
            "{IMPORTS}
const fetch = 1;
export function A() {{ const [n, setN] = useState(0); useMount(() => {{ setN(fetch); }}); return <b>{{n}}</b>; }}"
        ))
        .unwrap_err();
        assert!(err.contains("`fetch` isn't available in the browser"), "{err}");
    }

    #[test]
    fn a_name_client_code_cannot_read_says_why() {
        let refused = |top: &str, body: &str| {
            store_diag(&format!(
                "{IMPORTS}\n{top}\nexport function A() {{ const [n, setN] = useState(0); useMount(() => {{ {body} }}); return <b>{{n}}</b>; }}"
            ))
            .unwrap_err()
        };
        store(&format!(
            "{IMPORTS}\nexport function A() {{ const [n, setN] = useState(0); useMount(() => {{ setN(performance.now()); new Image().src = \"/a.png\"; }}); return <b>{{n}}</b>; }}"
        ))
        .expect("browser globals");

        let module = refused("const LEAN = 4;", "setN(LEAN);");
        assert!(
            module.message.contains("declared outside the component"),
            "{}",
            module.message
        );
        let imported = refused("import { sweep } from \"./sweep\";", "setN(sweep(1));");
        assert!(
            imported.message.contains("not the code it imports"),
            "{}",
            imported.message
        );
        assert!(imported.help.unwrap().contains("islandRuntime"));
        let unknown = refused("", "setN(speechSynthesis);");
        assert!(unknown.help.unwrap().contains("`window.speechSynthesis`"));
    }

    /// The reviewer's case: a timer and a listener a mount effect sets up run after it returns,
    /// when the runtime has no scope, and read a derived value and call another handler.
    #[test]
    fn deferred_callbacks_read_derived_values_and_handlers_through_the_handlers_scope() {
        let out = store(
            "import { useRef, useState } from \"react\";
import { useMount } from \"spacepress/react\";
export function A() {
  const [n, setN] = useState(0);
  const doubled = n * 2;
  const box = useRef();
  const bump = () => setN(n + 1);
  useMount(() => {
    setTimeout(() => setN(doubled), 10);
    document.body.addEventListener(\"click\", () => bump());
    setTimeout(bump, 20);
    Promise.resolve().then(() => { box.current?.focus(); });
    setN(doubled);
  });
  return <b ref={box}>{n}</b>;
}",
        )
        .unwrap();
        assert!(out.contains("withScope, withSyncEvent } from"), "{out}");
        assert!(out.contains("const __spScope = withScope((read) => read());"), "{out}");
        // In the callbacks: through the captured scope.
        assert!(out.contains("(context.n = __spScope(() => state.doubled))"), "{out}");
        assert!(out.contains("__spScope(() => actions.bump)()"), "{out}");
        assert!(out.contains("__spScope(() => attached(\"box\"))"), "{out}");
        // A handler passed as a value is the store's, bound to the scope it is read in.
        assert!(out.contains("setTimeout(actions.bump, 20)"), "{out}");
        // In the handler itself the scope is live: a plain read.
        assert!(out.contains("      (context.n = state.doubled);"), "{out}");
        // A handler with no deferred callback captures nothing.
        let bump = out.split("bump() {").nth(1).unwrap().split("},").next().unwrap();
        assert!(!bump.contains("withScope"), "{bump}");
    }

    #[test]
    fn handlers_call_each_other_through_the_store() {
        let out = store(&format!(
            "{IMPORTS}
export function A() {{
  const [n, setN] = useState(0);
  const bump = () => {{ setN(n + 1); return n + 1; }};
  const load = async () => {{ await fetch(\"/x\"); bump(); return 7; }};
  const later = async () => {{ const got = await load(); setN(got + bump()); }};
  const now = () => {{ load(); bump(); }};
  return <b onClick={{later}} onKeyDown={{now}}>{{n}}</b>;
}}"
        ))
        .unwrap();
        assert!(!out.contains("yield*"), "{out}");
        // An async handler's result is a Promise the caller's `await` waits for.
        assert!(out.contains("const got = (yield actions.load());"), "{out}");
        assert!(out.contains("(context.n = (got + actions.bump()))"), "{out}");
        assert!(out.contains("      actions.load();\n      actions.bump();"), "{out}");
    }

    #[test]
    fn this_and_arguments_are_refused_and_function_expressions_stay_functions() {
        for (body, refusal) in [
            (
                "useMount(() => { document.body.addEventListener(\"click\", function () { this.remove(); }); });",
                "`this` isn't supported in client code",
            ),
            (
                "useMount(() => { [1].forEach(() => console.log(this)); });",
                "`this` isn't supported in client code",
            ),
            (
                "useMount(() => { [1].forEach(function () { console.log(arguments.length); }); });",
                "`arguments` isn't supported in client code",
            ),
        ] {
            let err = store(&format!(
                "{IMPORTS}
export function A() {{ const [n, setN] = useState(0); {body} return <b>{{n}}</b>; }}"
            ))
            .unwrap_err();
            assert!(err.contains(refusal), "{body}: expected {refusal:?}, got {err:?}");
        }
        let out = store(&format!(
            "{IMPORTS}
export function A() {{
  const [n, setN] = useState(0);
  useMount(() => {{ [1].forEach(function each(x) {{ setN(x); }}); setTimeout(async function () {{ await fetch(\"/\"); }}); }});
  return <b>{{n}}</b>;
}}"
        ))
        .unwrap();
        // A named function expression is lowered to a declaration in its own scope, returned.
        assert!(out.contains("function each(x) {"), "{out}");
        assert!(out.contains("setTimeout((async function () {"), "{out}");
        assert!(!out.contains("(this)"), "{out}");
    }

    #[test]
    fn a_const_function_sees_its_own_name() {
        let out = store(&format!(
            "{IMPORTS}
export function A({{ items }}: {{ items: number[] }}) {{
  const [n, setN] = useState(0);
  useMount(() => {{
    const tick = () => {{ setN(Date.now()); requestAnimationFrame(tick); }};
    tick();
    const items = () => {{ setN(1); setTimeout(items, 100); }};
    items();
  }});
  return <b>{{n}}</b>;
}}"
        ))
        .unwrap();
        assert!(out.contains("requestAnimationFrame(tick);"), "{out}");
        assert!(out.contains("setTimeout(items, 100);"), "{out}");
        assert!(!out.contains("context.items"), "{out}");
    }

    #[test]
    fn every_block_has_its_own_scope() {
        let out = store(&format!(
            "{IMPORTS}
export function A({{ items }}: {{ items: number[] }}) {{
  const [n, setN] = useState(0);
  useMount(() => {{
    switch (n) {{ case 1: {{ const items = [9]; console.log(items); break; }} default: setN(items.length); }}
    {{ const items = [1]; console.log(items); }}
    if (n) {{ const items = [2]; console.log(items); }} else {{ const items = [3]; console.log(items); }}
    try {{ const items = [4]; console.log(items); }} catch (items) {{ console.log(items); }} finally {{ const items = 5; console.log(items); }}
    console.log(items);
  }});
  return <b>{{n}}</b>;
}}"
        ))
        .unwrap();
        assert!(
            out.contains("default:\n          (context.n = context.items.length);"),
            "{out}"
        );
        assert!(
            out.contains("const items = [9];\n            console.log(items);"),
            "{out}"
        );
        assert!(out.contains("catch (items) {\n        console.log(items);"), "{out}");
        assert!(out.contains("      console.log(context.items);\n    },"), "{out}");
    }

    #[test]
    fn callback_parameters_take_defaults_rest_and_destructuring() {
        let out = store(&format!(
            "{IMPORTS}
export function A({{ step }}: {{ step: number }}) {{
  const [n, setN] = useState(0);
  const add = (by = step, ...more: number[]) => setN(n + by + more.length);
  const pick = ({{ detail: {{ x }} }}: CustomEvent, [first] = [step]) => setN(x + first);
  useMount(async () => {{
    window.addEventListener(\"pick\", ({{ detail }}: any, ...rest: any[]) => setN(detail + rest.length));
    [[1, 2]].forEach(([a, b = step]) => setN(a + b));
    const run = async (url = \"/x\") => {{
      for await (const chunk of (await fetch(url)).body) {{ setN(chunk.length); }}
    }};
    await run();
  }});
  return <b onClick={{() => add()}} onKeyDown={{(e) => pick(e)}}>{{n}}</b>;
}}"
        ))
        .unwrap();
        for expected in [
            "add(...__spArgs) {\n      const context = getContext();\n      return ((by = context.step, ...more) => {",
            "pick(...__spArgs) {\n      const context = getContext();\n      return (({ \"detail\": { \"x\": x } }, [first] = [context.step]) => {",
            "(({ \"detail\": detail }, ...rest) => (context.n = (detail + rest.length)))",
            "(([a, b = context.step]) => (context.n = (a + b)))",
            "(async (url = \"/x\") => {",
            "for await (const chunk of (await fetch(url)).body) {",
        ] {
            assert!(out.contains(expected), "{expected:?} in:\n{out}");
        }
    }

    #[test]
    fn refusals_that_still_hold() {
        for (body, refusal) in [
            // A prop is read-only, in place or whole.
            (
                "useMount(() => { label.length = 0; });",
                "changing a field of `label` in place",
            ),
            ("useMount(() => { label = \"x\"; });", "`label` can't be assigned here"),
            // A global is never reassigned itself.
            ("useMount(() => { window = null; });", "`window` can't be assigned here"),
            // `await` in a callback that isn't async (the parser refuses it first).
            (
                "useMount(async () => { [1].forEach((x) => { await fetch(\"/\"); }); });",
                "`await` is only allowed within async functions",
            ),
            (
                "useMount(() => { await fetch(\"/\"); });",
                "`await` is only allowed within async functions",
            ),
            ("useMount(() => { for await (const x of []) {} });", "`for await`"),
            // `for await` in the handler itself (a generator the runtime steps) isn't supported.
            ("useMount(async () => { for await (const x of []) {} });", "`for await`"),
            // `var` is function-scoped: refused rather than compiled as `let`.
            (
                "useMount(() => { for (var i = 0; i < 2; i++) setTimeout(() => setN(i)); });",
                "`var` isn't supported in client code",
            ),
            ("useMount(() => { var x = 1; setN(x); });", "`var` isn't supported"),
            ("useMount(() => { for (var k in {}) {} });", "`var` isn't supported"),
            ("useMount(() => { for (var v of []) {} });", "`var` isn't supported"),
            (
                "useMount(() => { setN(secret); });",
                "`secret` isn't a name this component can read",
            ),
        ] {
            let err = store(&format!(
                "{IMPORTS}
export function A({{ label }}: {{ label: string }}) {{ const [n, setN] = useState(0); {body} return <b>{{n}}</b>; }}"
            ))
            .unwrap_err();
            assert!(err.contains(refusal), "{body}: expected {refusal:?}, got {err:?}");
        }
    }
}
