//! SpacePress's own intermediate form. oxc's arena AST is lowered into this once per
//! module (see `lower.rs`); both backends read it: the build-time evaluator
//! (`eval.rs`) and the PHP compiler (`compile.rs`). Anything outside the
//! supported subset is rejected during lowering, so neither backend has to
//! handle it.

use crate::diag::Span;
use std::rc::Rc;

pub type P<T> = Box<T>;

#[derive(Debug)]
pub struct Module {
    pub id: usize,
    pub file: u32,
    pub path: std::path::PathBuf,
    pub body: Vec<Stmt>,
    /// Set for CommonJS sources: the evaluator binds `module`, `exports` and `require`, and
    /// exports the final `module.exports` as `default` plus these statically assigned names.
    pub commonjs: Option<Vec<String>>,
    /// Compiled in the checked-dynamic domain: raw JavaScript, and installed
    /// package TypeScript, whose annotations are erased while lowering.
    pub dynamic: bool,
    /// The source starts with the `"use javascript"` directive.
    pub use_javascript: bool,
    /// Type declarations erased from a dynamic module. Imports and re-exports
    /// of these names are elided, as TypeScript elides them.
    pub type_names: std::collections::HashSet<String>,
    /// A `.tsx` source: it may contain JSX (docs/decisions/2026-11-08-tsx-to-php.md).
    pub jsx: bool,
    /// The source starts with the `"use client"` directive.
    pub use_client: bool,
    /// The source starts with the `"use interactive"` directive (explicit zero-React Interactivity API island).
    pub use_interactive: bool,
    /// A `"use client"` component routed to the bundled React 19 island runtime (imports full React APIs,
    /// third-party npm packages, `@spacepress/ui` React adapter, or `export const islandRuntime = "react"`).
    pub react_island: bool,
}

impl Module {
    /// Whether this module compiles via Generator B (zero-React WordPress Interactivity API).
    pub fn is_interactivity_client(&self) -> bool {
        self.use_interactive || (self.use_client && !self.react_island)
    }

    /// Whether this module runs in the browser (`"use interactive"` or `"use client"`).
    pub fn is_browser_component(&self) -> bool {
        self.use_interactive || self.use_client
    }
}

/// Raw JavaScript and installed package TypeScript (not declarations) share
/// the checked-dynamic domain. Authored TypeScript keeps static checking.
pub fn dynamic_source(path: &std::path::Path) -> bool {
    let extension = path.extension().and_then(|extension| extension.to_str());
    if matches!(extension, Some("js" | "mjs" | "cjs")) {
        return true;
    }
    matches!(extension, Some("ts" | "mts" | "cts")) && path.components().any(|part| part.as_os_str() == "node_modules")
}

#[derive(Debug)]
pub struct Func {
    pub name: Option<String>,
    /// Arrows inherit `arguments` from their defining function.
    pub is_arrow: bool,
    pub params: Vec<Param>,
    pub body: FnBody,
    pub is_async: bool,
    /// `function*`: the body compiles to a PHP Generator behind the JavaScript iterator protocol.
    pub is_generator: bool,
    /// An ordinary function whose first parameter is its call receiver (`this`), added because
    /// the body reads `this`. Calls supply it; it is not an argument. Class methods also take
    /// `this` first but their callers pass it explicitly, so this is false for them.
    pub receives_this: bool,
    /// What the body (or one of its arrows) reads from its receiver, in source order.
    pub this_reads: Vec<ThisRead>,
    /// The body, or an arrow function inside it, names `arguments`. Only then does an ordinary
    /// function get the `arguments` object (an arrow's `arguments` is its defining function's).
    pub uses_arguments: bool,
    pub ret: Option<TyAnn>,
    pub type_params: Vec<TypeParam>,
    pub span: Span,
    /// Module the function was declared in, for resolving types.
    pub module: usize,
}

#[derive(Debug)]
pub enum ThisRead {
    Field(String),
    Whole,
}

impl ThisRead {
    pub fn needs(&self, key: &str) -> bool {
        match self {
            Self::Field(name) => name == key,
            Self::Whole => true,
        }
    }
}

#[derive(Debug)]
pub enum FnBody {
    Expr(Expr),
    Block(Vec<Stmt>),
}

#[derive(Debug)]
pub struct Param {
    pub pat: Pat,
    pub ann: Option<TyAnn>,
    /// The written annotation where `ann` is erased (installed package TypeScript), kept only to
    /// read a `query()`, `mutation()` or `job()` input from its handler's parameter type.
    pub declared: Option<TyAnn>,
    pub default: Option<Expr>,
    pub optional: bool,
    pub rest: bool,
    pub span: Span,
}

#[derive(Debug)]
pub struct Class {
    pub name: String,
    pub base: Option<String>,
    pub fields: Vec<ClassField>,
    pub methods: Vec<(String, bool, Rc<Func>)>,
    pub constructor: Option<Rc<Func>>,
    /// `get`/`set` members in declaration order; they live on the prototype, never as own fields.
    pub accessors: Vec<ClassAccessor>,
    /// `[key](...) {}` methods with a computed key, in declaration order. The evaluator
    /// requires each key to be a symbol; imported JavaScript only.
    pub symbol_methods: Vec<SymbolMethod>,
    pub span: Span,
}

#[derive(Debug)]
pub struct SymbolMethod {
    pub key: Expr,
    pub is_static: bool,
    pub func: Rc<Func>,
}

#[derive(Debug)]
pub struct ClassAccessor {
    pub name: String,
    pub is_static: bool,
    pub setter: bool,
    pub func: Rc<Func>,
}

#[derive(Debug)]
pub enum ClassFieldKey {
    Named(String),
    Symbol(Expr),
}

#[derive(Debug)]
pub struct ClassField {
    pub key: ClassFieldKey,
    pub is_static: bool,
    pub ann: Option<TyAnn>,
    pub init: Option<Expr>,
    pub span: Span,
}

impl ClassField {
    pub fn name(&self) -> Option<&String> {
        match &self.key {
            ClassFieldKey::Named(name) => Some(name),
            ClassFieldKey::Symbol(_) => None,
        }
    }

    pub fn initializer(&self, module: usize) -> Option<Rc<Func>> {
        Some(Rc::new(Func {
            name: None,
            is_arrow: true,
            params: vec![Param {
                pat: Pat::Id(
                    "this".into(),
                    Span {
                        end: self.span.start,
                        ..self.span
                    },
                ),
                ann: None,
                declared: None,
                default: None,
                optional: false,
                rest: false,
                span: self.span,
            }],
            body: FnBody::Expr(self.init.as_ref()?.clone()),
            is_async: false,
            is_generator: false,
            receives_this: false,
            this_reads: vec![],
            uses_arguments: false,
            ret: self.ann.clone(),
            type_params: vec![],
            span: self.span,
            module,
        }))
    }
}

#[derive(Debug, Clone)]
pub enum Pat {
    Id(String, Span),
    Obj {
        props: Vec<(String, Pat)>,
        rest: Option<(String, Span)>,
        span: Span,
    },
    Arr {
        elems: Vec<Option<Pat>>,
        rest: Option<(String, Span)>,
        span: Span,
    },
    Default(P<Pat>, Rc<Expr>),
}

impl Pat {
    pub fn span(&self) -> Span {
        match self {
            Pat::Id(_, s) | Pat::Obj { span: s, .. } | Pat::Arr { span: s, .. } => *s,
            Pat::Default(p, _) => p.span(),
        }
    }

    /// Binding names and their source spans, in declaration order.
    pub fn bindings<'a>(&'a self, out: &mut Vec<(&'a str, Span)>) {
        match self {
            Pat::Id(name, span) => out.push((name, *span)),
            Pat::Obj { props, rest, .. } => {
                for (_, pat) in props {
                    pat.bindings(out);
                }
                if let Some((name, span)) = rest {
                    out.push((name, *span));
                }
            }
            Pat::Arr { elems, rest, .. } => {
                for pat in elems.iter().flatten() {
                    pat.bindings(out);
                }
                if let Some((name, span)) = rest {
                    out.push((name, *span));
                }
            }
            Pat::Default(pat, _) => pat.bindings(out),
        }
    }

    /// The default values inside the pattern (`{ a = 1 }`, `[b = 2]`), outermost first.
    pub fn defaults<'a>(&'a self, out: &mut Vec<&'a Expr>) {
        match self {
            Pat::Id(..) => {}
            Pat::Default(pat, value) => {
                out.push(value);
                pat.defaults(out);
            }
            Pat::Obj { props, .. } => props.iter().for_each(|(_, pat)| pat.defaults(out)),
            Pat::Arr { elems, .. } => elems.iter().flatten().for_each(|pat| pat.defaults(out)),
        }
    }

    /// Whether the pattern has a default value anywhere (`{ a = 1 }`, `[b = 2]`).
    pub fn has_default(&self) -> bool {
        let mut defaults = Vec::new();
        self.defaults(&mut defaults);
        !defaults.is_empty()
    }

    /// Whether the pattern binds `name`.
    pub fn binds(&self, name: &str) -> bool {
        let mut names = Vec::new();
        self.bindings(&mut names);
        names.iter().any(|(n, _)| *n == name)
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum DeclKind {
    Const,
    Let,
    Var,
}

#[derive(Debug)]
pub enum ImportName {
    Default,
    Namespace,
    Named(String),
}

#[derive(Debug)]
pub struct ImportSpec {
    pub imported: ImportName,
    pub local: String,
    /// It names a type: nothing loads or binds it.
    pub type_only: bool,
    /// Written without `type`, and read only in types. It may still be a value there, as in
    /// `typeof table` or a class, so the loader settles it once it knows the module behind it.
    pub in_types: bool,
    pub span: Span,
}

#[derive(Debug)]
pub enum Stmt {
    Decl {
        kind: DeclKind,
        pat: Pat,
        ann: Option<TyAnn>,
        init: Option<Expr>,
        span: Span,
    },
    Func(Rc<Func>),
    Expr(Expr),
    Return(Option<Expr>, Span),
    If(Expr, Vec<Stmt>, Option<Vec<Stmt>>),
    For {
        init: Option<P<Stmt>>,
        test: Option<Expr>,
        update: Option<Expr>,
        body: Vec<Stmt>,
        span: Span,
    },
    ForOf {
        /// `for await (... of ...)`.
        is_await: bool,
        kind: DeclKind,
        pat: Pat,
        iter: Expr,
        body: Vec<Stmt>,
        span: Span,
    },
    ForIn {
        /// `None` assigns an existing target; a declaration binds an identifier.
        kind: Option<DeclKind>,
        target: Expr,
        iter: Expr,
        body: Vec<Stmt>,
        span: Span,
    },
    While(Expr, Vec<Stmt>),
    /// `do { body } while (test)`: the body runs before the first test.
    DoWhile(Vec<Stmt>, Expr),
    /// `label: statement`. `break label` leaves it; `continue label` needs a loop body.
    Labeled(String, P<Stmt>, Span),
    /// An unlabeled `break` leaves the innermost loop or switch.
    Break(Option<String>, Span),
    /// An unlabeled `continue` continues the innermost loop.
    Continue(Option<String>, Span),
    Throw(Expr),
    Try {
        block: Vec<Stmt>,
        param: Option<(String, Span)>,
        handler: Option<Vec<Stmt>>,
        finalizer: Option<Vec<Stmt>>,
    },
    Switch {
        disc: Expr,
        cases: Vec<(Option<Expr>, Vec<Stmt>)>,
        span: Span,
    },
    Block(Vec<Stmt>),
    TypeAlias {
        name: String,
        params: Vec<TypeParam>,
        ty: TyAnn,
    },
    Import {
        source: String,
        specs: Vec<ImportSpec>,
        type_only: bool,
        span: Span,
    },
    /// `export { a as b }` / `export { a } from "x"` — re-exports.
    ExportNames {
        names: Vec<(String, String)>,
        from: Option<String>,
        span: Span,
    },
    /// `export * from "x"` / `export * as name from "x"`.
    ExportAll {
        from: String,
        exported: Option<String>,
        span: Span,
    },
    ExportDefault(Expr),
    /// Marks the following declaration's names as exported.
    Exported(P<Stmt>),
}

/// What a statement directly holds: see [`Stmt::children`].
pub enum StmtChild<'a> {
    Expr(&'a Expr),
    Body(&'a [Stmt]),
}

impl Stmt {
    /// The direct expressions and statement lists, in source order except that a loop's test comes
    /// before its body. Nothing inside a nested function, whose [`Stmt::Func`] has no children.
    pub fn children(&self) -> Vec<StmtChild<'_>> {
        use StmtChild::{Body, Expr as E};
        fn with_defaults(pat: &Pat) -> Vec<StmtChild<'_>> {
            let mut defaults = Vec::new();
            pat.defaults(&mut defaults);
            defaults.into_iter().map(E).collect()
        }
        match self {
            Stmt::Decl { pat, init, .. } => {
                let mut out = with_defaults(pat);
                out.extend(init.as_ref().map(E));
                out
            }
            Stmt::Expr(e) | Stmt::Return(Some(e), _) | Stmt::Throw(e) | Stmt::ExportDefault(e) => vec![E(e)],
            Stmt::If(test, yes, no) => {
                let mut out = vec![E(test), Body(yes)];
                out.extend(no.as_deref().map(Body));
                out
            }
            Stmt::For {
                init,
                test,
                update,
                body,
                ..
            } => {
                let mut out: Vec<_> = init
                    .as_deref()
                    .map(|s| Body(std::slice::from_ref(s)))
                    .into_iter()
                    .collect();
                out.extend(test.iter().chain(update).map(E));
                out.push(Body(body));
                out
            }
            Stmt::ForOf { pat, iter, body, .. } => {
                let mut out = with_defaults(pat);
                out.extend([E(iter), Body(body)]);
                out
            }
            Stmt::ForIn { target, iter, body, .. } => vec![E(target), E(iter), Body(body)],
            Stmt::While(test, body) | Stmt::DoWhile(body, test) => vec![E(test), Body(body)],
            Stmt::Labeled(_, inner, _) | Stmt::Exported(inner) => vec![Body(std::slice::from_ref(inner))],
            Stmt::Try {
                block,
                handler,
                finalizer,
                ..
            } => {
                let mut out = vec![Body(block)];
                out.extend(handler.iter().chain(finalizer).map(|b| Body(b)));
                out
            }
            Stmt::Switch { disc, cases, .. } => {
                let mut out = vec![E(disc)];
                for (test, body) in cases {
                    out.extend(test.as_ref().map(E));
                    out.push(Body(body));
                }
                out
            }
            Stmt::Block(body) => vec![Body(body)],
            Stmt::Func(_)
            | Stmt::Return(None, _)
            | Stmt::Break(..)
            | Stmt::Continue(..)
            | Stmt::TypeAlias { .. }
            | Stmt::Import { .. }
            | Stmt::ExportNames { .. }
            | Stmt::ExportAll { .. } => vec![],
        }
    }

    /// The statement lists among [`Stmt::children`].
    pub fn bodies(&self) -> impl Iterator<Item = &[Stmt]> {
        self.children().into_iter().filter_map(|child| match child {
            StmtChild::Body(body) => Some(body),
            StmtChild::Expr(_) => None,
        })
    }
}

#[derive(Debug, Clone)]
pub struct Expr {
    pub kind: ExprKind,
    pub span: Span,
}

impl Expr {
    /// The direct sub-expressions, in source order. Nothing inside a nested function or class.
    pub fn children(&self) -> Vec<&Expr> {
        let mut out = Vec::new();
        match &self.kind {
            ExprKind::Array(items) => out.extend(items.iter().map(ArrEl::expr)),
            ExprKind::Object(props) => {
                for p in props {
                    match p {
                        Prop::KV(key, value) => {
                            if let PropKey::Computed(k) = key {
                                out.push(k);
                            }
                            out.push(value);
                        }
                        Prop::Spread(v) => out.push(v),
                        Prop::NullPrototype => {}
                    }
                }
            }
            ExprKind::Call { callee, args, .. } | ExprKind::New { callee, args, .. } => {
                out.push(&**callee);
                out.extend(args.iter().map(ArrEl::expr));
            }
            ExprKind::Unary(_, v)
            | ExprKind::Delete(v)
            | ExprKind::IsNullish(v, _)
            | ExprKind::Chain(v)
            | ExprKind::Await(v)
            | ExprKind::As(v, _)
            | ExprKind::NonNull(v)
            | ExprKind::Update { target: v, .. }
            | ExprKind::Yield { arg: Some(v), .. }
            | ExprKind::Member { obj: v, .. } => out.push(&**v),
            ExprKind::Binary(_, a, b)
            | ExprKind::Logical(_, a, b)
            | ExprKind::Instanceof(a, b)
            | ExprKind::In(a, b)
            | ExprKind::Assign {
                target: a, value: b, ..
            }
            | ExprKind::Index { obj: a, index: b, .. } => out.extend([&**a, &**b]),
            ExprKind::AssignPattern(pat, value) => {
                out.extend(pat.exprs());
                out.push(value);
            }
            ExprKind::Cond(a, b, c) => out.extend([&**a, &**b, &**c]),
            ExprKind::Template(_, values) | ExprKind::Sequence(values) => out.extend(values.iter()),
            ExprKind::Jsx(jsx) => out.extend(jsx.exprs()),
            ExprKind::Func(_)
            | ExprKind::Class(_)
            | ExprKind::Yield { arg: None, .. }
            | ExprKind::TemplateStrings { .. }
            | ExprKind::Num(_)
            | ExprKind::BigInt(_)
            | ExprKind::Str(_)
            | ExprKind::Bool(_)
            | ExprKind::Null
            | ExprKind::Undefined
            | ExprKind::Regex { .. }
            | ExprKind::Ident(_) => {}
        }
        out
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum UnOp {
    Neg,
    Plus,
    Not,
    TypeOf,
    /// `~x`: ToInt32, then bitwise complement.
    BitNot,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum BinOp {
    Add,
    Sub,
    Mul,
    Div,
    Rem,
    Exp,
    Lt,
    Le,
    Gt,
    Ge,
    /// `===`, and `==` against a null/undefined literal (lowered to `IsNullish`).
    Eq,
    Ne,
    LooseEq,
    LooseNe,
    /// `&`, `|`, `^`: both operands through ToInt32; the result is a signed 32-bit integer.
    BitAnd,
    BitOr,
    BitXor,
    /// `<<`, `>>`: the left operand through ToInt32, the count through ToUint32 masked to 5 bits.
    Shl,
    Shr,
    /// `>>>`: the left operand through ToUint32; the result is unsigned.
    UShr,
}

impl BinOp {
    /// The JavaScript spelling of a bitwise operator.
    pub fn bitwise_symbol(self) -> Option<&'static str> {
        Some(match self {
            BinOp::BitAnd => "&",
            BinOp::BitOr => "|",
            BinOp::BitXor => "^",
            BinOp::Shl => "<<",
            BinOp::Shr => ">>",
            BinOp::UShr => ">>>",
            _ => return None,
        })
    }

    /// The JavaScript spelling of any binary operator.
    pub fn js_symbol(self) -> &'static str {
        match self {
            BinOp::Add => "+",
            BinOp::Sub => "-",
            BinOp::Mul => "*",
            BinOp::Div => "/",
            BinOp::Rem => "%",
            BinOp::Exp => "**",
            BinOp::Lt => "<",
            BinOp::Le => "<=",
            BinOp::Gt => ">",
            BinOp::Ge => ">=",
            BinOp::Eq => "===",
            BinOp::Ne => "!==",
            BinOp::LooseEq => "==",
            BinOp::LooseNe => "!=",
            bitwise => bitwise.bitwise_symbol().expect("bitwise operator"),
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum LogOp {
    And,
    Or,
    Nullish,
}

#[derive(Debug, Clone)]
pub enum ArrEl {
    Item(Expr),
    Spread(Expr),
}

impl ArrEl {
    /// The element's expression, spread or not.
    pub fn expr(&self) -> &Expr {
        match self {
            ArrEl::Item(e) | ArrEl::Spread(e) => e,
        }
    }
}

#[derive(Debug, Clone)]
pub enum PropKey {
    Static(String),
    Computed(Expr),
}

#[derive(Debug, Clone)]
pub enum Prop {
    KV(PropKey, Expr),
    Spread(Expr),
    /// `__proto__: null` in an object literal: the object has no prototype. It defines no key
    /// and evaluates nothing; reads of `Object.prototype` names the object doesn't own are
    /// `undefined`, and `in` sees own keys only.
    NullPrototype,
}

#[derive(Debug, Clone)]
pub enum ExprKind {
    Class(Rc<Class>),
    Instanceof(P<Expr>, P<Expr>),
    /// The strings array of a tagged template call site: `cooked` strings (None where an escape is
    /// invalid, which JavaScript passes as undefined) with a `raw` property. One array per site.
    /// `lone_surrogate` is the first quasi whose cooked string holds a lone UTF-16 surrogate, which
    /// UTF-8 can't hold (its `cooked` entry is None): the array is refused unless only `String.raw`
    /// reads it, since that reads `raw` alone.
    TemplateStrings {
        cooked: Vec<Option<String>>,
        raw: Vec<String>,
        lone_surrogate: Option<Span>,
    },
    /// `pattern = value` with an array or object pattern on the left. The value is the result.
    AssignPattern(P<AssignPat>, P<Expr>),
    /// `delete target`, where the target is a member or index read, possibly `?.` at its last step.
    Delete(P<Expr>),
    /// `key in object`: own or inherited property presence. The key is evaluated first.
    In(P<Expr>, P<Expr>),
    Num(f64),
    /// A BigInt literal as its decimal digits, with an optional leading `-` never present here.
    BigInt(String),
    Str(String),
    Bool(bool),
    Null,
    Undefined,
    Template(Vec<String>, Vec<Expr>),
    Regex {
        pattern: String,
        flags: String,
    },
    Ident(String),
    Array(Vec<ArrEl>),
    Object(Vec<Prop>),
    Func(Rc<Func>),
    Unary(UnOp, P<Expr>),
    Binary(BinOp, P<Expr>, P<Expr>),
    /// `x == null` / `x != null`: nullish check (true when `negated` is false and x is nullish).
    IsNullish(P<Expr>, bool),
    Logical(LogOp, P<Expr>, P<Expr>),
    Cond(P<Expr>, P<Expr>, P<Expr>),
    Sequence(Vec<Expr>),
    /// `op` is `None` for plain `=`.
    Assign {
        op: Option<AssignOp>,
        target: P<Expr>,
        value: P<Expr>,
    },
    Update {
        inc: bool,
        prefix: bool,
        target: P<Expr>,
    },
    Call {
        callee: P<Expr>,
        args: Vec<ArrEl>,
        optional: bool,
        type_args: Vec<TyAnn>,
    },
    New {
        callee: P<Expr>,
        args: Vec<ArrEl>,
        type_args: Vec<TyAnn>,
    },
    Member {
        obj: P<Expr>,
        prop: String,
        optional: bool,
        prop_span: Span,
    },
    Index {
        obj: P<Expr>,
        index: P<Expr>,
        optional: bool,
    },
    /// Optional-chain boundary: a nullish `?.` inside short-circuits to undefined here.
    Chain(P<Expr>),
    Await(P<Expr>),
    /// `yield arg` / `yield* arg` (delegate) inside a generator.
    Yield {
        arg: Option<P<Expr>>,
        delegate: bool,
    },
    /// `e as T` / `<T>e` / `e satisfies T`. `as const` is dropped during lowering.
    As(P<Expr>, TyAnn),
    NonNull(P<Expr>),
    /// A JSX element, fragment or component call (docs/decisions/2026-11-08-tsx-to-php.md).
    Jsx(P<Jsx>),
}

/// One JSX node. Its value is rendered HTML (`\SpacePress\Html` at run time).
#[derive(Debug, Clone)]
pub struct Jsx {
    pub kind: JsxKind,
    /// Attributes in source order, `key` included: it evaluates like React's, and never reaches
    /// the output. For a component, only `key`: its other attributes are the call's props.
    pub attrs: Vec<JsxAttr>,
    /// Children in source order: text (entities decoded, JSX whitespace rules applied) is a
    /// string literal, `{expr}` is the expression, and nested JSX is `ExprKind::Jsx`.
    /// Empty for a component, whose children are its props' `children`.
    pub children: Vec<Expr>,
}

#[derive(Debug, Clone)]
pub enum JsxKind {
    /// `<div>`: a lowercase or dashed tag name.
    Intrinsic(String),
    /// `<>…</>`
    Fragment,
    /// `<Card a={x}>…</Card>` lowered to the plain call `Card({ a: x, children: <>…</> })`, so
    /// props type-check like any call. Props and child expressions evaluate where the JSX is,
    /// as in React; the call itself runs only when the element is placed.
    Component(P<Expr>),
}

#[derive(Debug, Clone)]
pub enum JsxAttr {
    /// `name="text"`, `name={expr}`, or a bare `name` (the literal `true`).
    Named { name: String, value: Expr, span: Span },
    /// `{...props}`
    Spread(Expr),
}

impl JsxAttr {
    /// The attribute's value, or the spread object.
    pub fn value(&self) -> &Expr {
        match self {
            JsxAttr::Named { value, .. } | JsxAttr::Spread(value) => value,
        }
    }
}

impl Jsx {
    /// Every expression the node holds, in evaluation order: callee, attributes, children.
    pub fn exprs(&self) -> Vec<&Expr> {
        let mut out = Vec::new();
        if let JsxKind::Component(callee) = &self.kind {
            out.push(&**callee);
        }
        out.extend(self.attrs.iter().map(JsxAttr::value));
        out.extend(&self.children);
        out
    }
}

/// The left side of a destructuring assignment. Leaves are ordinary assignment targets
/// (identifiers, member and index expressions), assigned in source order.
#[derive(Debug, Clone)]
pub enum AssignPat {
    Target(Expr),
    /// `target = default`: the default runs only when the value is undefined.
    Default(P<AssignPat>, Expr),
    Obj {
        props: Vec<(PropKey, AssignPat)>,
        rest: Option<P<AssignPat>>,
        span: Span,
    },
    Arr {
        /// `None` is an elision (`[, b] = …`).
        elems: Vec<Option<AssignPat>>,
        rest: Option<P<AssignPat>>,
        span: Span,
    },
}

impl AssignPat {
    pub fn span(&self) -> Span {
        match self {
            AssignPat::Target(e) | AssignPat::Default(_, e) => e.span,
            AssignPat::Obj { span, .. } | AssignPat::Arr { span, .. } => *span,
        }
    }

    /// Every expression inside the pattern, in source order: targets, computed keys, defaults.
    pub fn exprs(&self) -> Vec<&Expr> {
        let mut out = Vec::new();
        self.collect(&mut out);
        out
    }

    fn collect<'a>(&'a self, out: &mut Vec<&'a Expr>) {
        match self {
            AssignPat::Target(e) => out.push(e),
            AssignPat::Default(p, d) => {
                p.collect(out);
                out.push(d);
            }
            AssignPat::Obj { props, rest, .. } => {
                for (key, p) in props {
                    if let PropKey::Computed(k) = key {
                        out.push(k);
                    }
                    p.collect(out);
                }
                if let Some(r) = rest {
                    r.collect(out);
                }
            }
            AssignPat::Arr { elems, rest, .. } => {
                for p in elems.iter().flatten() {
                    p.collect(out);
                }
                if let Some(r) = rest {
                    r.collect(out);
                }
            }
        }
    }

    /// The leaf assignment targets, in source order.
    pub fn targets(&self) -> Vec<&Expr> {
        let mut out = Vec::new();
        self.collect_targets(&mut out);
        out
    }

    fn collect_targets<'a>(&'a self, out: &mut Vec<&'a Expr>) {
        match self {
            AssignPat::Target(e) => out.push(e),
            AssignPat::Default(p, _) => p.collect_targets(out),
            AssignPat::Obj { props, rest, .. } => {
                for (_, p) in props {
                    p.collect_targets(out);
                }
                if let Some(r) = rest {
                    r.collect_targets(out);
                }
            }
            AssignPat::Arr { elems, rest, .. } => {
                for p in elems.iter().flatten() {
                    p.collect_targets(out);
                }
                if let Some(r) = rest {
                    r.collect_targets(out);
                }
            }
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum AssignOp {
    Bin(BinOp),
    Log(LogOp),
}

#[derive(Debug, Clone)]
pub struct TypeParam {
    pub name: String,
    pub constraint: Option<TyAnn>,
    pub default: Option<TyAnn>,
    pub span: Span,
}

/// TypeScript type annotations, kept syntactic until PHP compilation.
#[derive(Debug, Clone)]
pub enum TyAnn {
    Num,
    BigInt,
    NumLit(f64),
    Str,
    StrLit(String),
    Bool,
    BoolLit(bool),
    Null,
    Undefined,
    Void,
    Any(Span),
    Unknown,
    Never,
    Array(P<TyAnn>),
    Tuple(Vec<TyAnn>),
    Obj(Vec<(String, TyAnn, bool)>),
    /// `Record<string, T>` and `{ [k: string]: T }`.
    Map(P<TyAnn>),
    Union(Vec<TyAnn>),
    Intersection(Vec<TyAnn>, Span),
    Fn(Vec<(TyAnn, bool)>, P<TyAnn>),
    Predicate(String, P<TyAnn>, Span),
    /// Named reference with type arguments, e.g. `Item`, `Promise<T>`, `InferSelect<typeof items>`.
    Ref(String, Vec<TyAnn>, Span),
    /// `typeof a.b.c`
    Query(Vec<String>, Span),
    KeyOf(P<TyAnn>, Span),
    Indexed(P<TyAnn>, P<TyAnn>, Span),
    Mapped {
        key: String,
        keys: P<TyAnn>,
        value: P<TyAnn>,
        optional: Option<bool>,
        span: Span,
    },
    Conditional {
        check: P<TyAnn>,
        extends: P<TyAnn>,
        yes: P<TyAnn>,
        no: P<TyAnn>,
        span: Span,
    },
}
