//! Generalized inter-procedural dead-column projection.
//!
//! Tracks values produced by `db.<kind>.list()`, `findMany()`, `paginate()`, and `get()` across
//! arbitrary statements, expressions, array methods, destructuring, derived locals, and calls to
//! known server TypeScript functions/components. Any query whose result escapes (returned from the
//! root function, spread into an object, dynamically indexed, iterated with `for..in`, passed to
//! an unknown/external/JS/browser component or function, mutated, or captured across a mutated
//! binding) bails out and keeps all columns.

use crate::diag::Span;
use crate::extract::{Root, Slot};
use crate::ir::*;
use crate::loader::Program;
use crate::value::{Builtin, Closure, Scope, Value};
use std::collections::{BTreeMap, BTreeSet, HashMap, HashSet};
use std::rc::Rc;

const MAX_INTERPROC_DEPTH: usize = 8;
const MAX_LOOP_ITERS: usize = 4;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
pub(super) enum QueryKind {
    List,
    Paginate,
    Get,
}

#[derive(Debug, Clone)]
pub(super) struct QueryProjection {
    pub span: Span,
    pub kind: QueryKind,
    /// Collection receiver key when statically apparent (e.g. `db.docs.get(...)` -> `Some("docs")`,
    /// `db.docs.system.get(...)` -> `Some("docs.system")`), used to align `metadata()` and `Page()`
    /// column sets so request-scoped caches still hit.
    pub receiver_key: Option<String>,
    /// True when the call site already writes an explicit `columns` or `with` option.
    pub has_explicit_opts: bool,
    /// `Some(fields)` when provably safe to project; `None` when the query bailed out.
    pub fields: Option<BTreeSet<String>>,
}

/// Analyze every eligible root together, aligning `AppMetadata` + `AppPage` pairs on the same
/// route file so `Seam::$get_cache` and `Db::$read_memo` never miss due to mismatched `columns`.
pub(super) fn analyze_roots(roots: &[Root], program: &Program) -> HashMap<Span, BTreeSet<String>> {
    let mut out = HashMap::new();
    let mut route_pairs: HashMap<&str, (Vec<QueryProjection>, Vec<QueryProjection>)> = HashMap::new();

    for root in roots {
        let module = &program.modules[root.closure.func.module];
        if module.dynamic || module.is_browser_component() {
            continue;
        }
        let queries = analyze_function(&root.closure, program);
        match &root.slot {
            Slot::AppMetadata { file } => {
                route_pairs.entry(file.as_str()).or_default().0.extend(queries);
            }
            Slot::AppPage { file } => {
                route_pairs.entry(file.as_str()).or_default().1.extend(queries);
            }
            _ => {
                for q in queries {
                    if let Some(fields) = q.fields {
                        out.insert(q.span, fields);
                    }
                }
            }
        }
    }

    for (_file, (meta_qs, page_qs)) in route_pairs {
        // When both `metadata()` and `Page()` query the same `(kind, collection)` without
        // explicit `columns`/`with`, coordinate their projected field sets:
        // - If either side bailed out, skip projection on both so `Seam::$get_cache` / `Db::$read_memo` hits.
        // - Otherwise union their read fields so both emit identical `'columns' => [...]`.
        type CoordKey = (QueryKind, String);
        let mut meta_keys: HashSet<CoordKey> = HashSet::new();
        let mut page_keys: HashSet<CoordKey> = HashSet::new();
        for q in &meta_qs {
            if !q.has_explicit_opts
                && let Some(ref key) = q.receiver_key
            {
                meta_keys.insert((q.kind, key.clone()));
            }
        }
        for q in &page_qs {
            if !q.has_explicit_opts
                && let Some(ref key) = q.receiver_key
            {
                page_keys.insert((q.kind, key.clone()));
            }
        }
        let shared: HashSet<CoordKey> = meta_keys.intersection(&page_keys).cloned().collect();
        let mut coordinated: HashMap<CoordKey, Option<BTreeSet<String>>> = HashMap::new();
        for key in &shared {
            let mut merged: Option<BTreeSet<String>> = Some(BTreeSet::new());
            for q in meta_qs.iter().chain(page_qs.iter()) {
                if q.has_explicit_opts {
                    continue;
                }
                if q.kind == key.0 && q.receiver_key.as_deref() == Some(key.1.as_str()) {
                    match (&mut merged, &q.fields) {
                        (Some(acc), Some(f)) => acc.extend(f.iter().cloned()),
                        _ => merged = None,
                    }
                }
            }
            coordinated.insert(key.clone(), merged);
        }

        for q in meta_qs.into_iter().chain(page_qs) {
            let fields = if !q.has_explicit_opts
                && let Some(ref rk) = q.receiver_key
                && let Some(coord) = coordinated.get(&(q.kind, rk.clone()))
            {
                coord.clone()
            } else {
                q.fields
            };
            if let Some(fields) = fields {
                out.insert(q.span, fields);
            }
        }
    }

    out
}

/// Analyze a single server TypeScript function (a root or an internal helper).
pub(super) fn analyze_function(closure: &Closure, program: &Program) -> Vec<QueryProjection> {
    let module = &program.modules[closure.func.module];
    if module.dynamic || module.is_browser_component() {
        return Vec::new();
    }
    let mut analyzer = Analyzer::new(program);
    analyzer.run_root(closure);
    analyzer.finish()
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash)]
struct QueryId(usize);

struct QueryState {
    span: Span,
    kind: QueryKind,
    receiver_key: Option<String>,
    has_explicit_opts: bool,
    fields: BTreeSet<String>,
    tainted: bool,
}

#[derive(Clone, Debug, Default, PartialEq, Eq)]
enum Val {
    #[default]
    Other,
    Promise(Box<Val>),
    List(BTreeSet<QueryId>),
    Item(BTreeSet<QueryId>),
    Page(BTreeSet<QueryId>),
    Obj(BTreeMap<String, Val>),
    Tuple(Vec<Val>),
}

impl Val {
    fn has_tracked(&self) -> bool {
        match self {
            Val::Other => false,
            Val::Promise(inner) => inner.has_tracked(),
            Val::List(qs) | Val::Item(qs) | Val::Page(qs) => !qs.is_empty(),
            Val::Obj(map) => map.values().any(Val::has_tracked),
            Val::Tuple(elems) => elems.iter().any(Val::has_tracked),
        }
    }

    fn simplify(self) -> Self {
        match self {
            Val::Other => Val::Other,
            Val::Promise(inner) => {
                let inner = inner.simplify();
                if inner.has_tracked() {
                    Val::Promise(Box::new(inner))
                } else {
                    Val::Other
                }
            }
            Val::List(qs) => {
                if qs.is_empty() {
                    Val::Other
                } else {
                    Val::List(qs)
                }
            }
            Val::Item(qs) => {
                if qs.is_empty() {
                    Val::Other
                } else {
                    Val::Item(qs)
                }
            }
            Val::Page(qs) => {
                if qs.is_empty() {
                    Val::Other
                } else {
                    Val::Page(qs)
                }
            }
            Val::Obj(map) => {
                if map.values().any(Val::has_tracked) {
                    Val::Obj(map)
                } else {
                    Val::Other
                }
            }
            Val::Tuple(elems) => {
                if elems.iter().any(Val::has_tracked) {
                    Val::Tuple(elems)
                } else {
                    Val::Other
                }
            }
        }
    }
}

#[derive(Clone)]
struct LocalFn {
    func: Rc<Func>,
    /// Index into `Frame::scopes` where this local function was declared (lexical scope boundary).
    decl_scope: usize,
}

#[derive(Clone)]
struct LexScope {
    vars: HashMap<String, Val>,
    local_fns: HashMap<String, LocalFn>,
}

impl LexScope {
    fn new() -> Self {
        Self {
            vars: HashMap::new(),
            local_fns: HashMap::new(),
        }
    }
}

struct Frame {
    is_root: bool,
    closure_env: Rc<Scope>,
    scopes: Vec<LexScope>,
    /// Stack of function-scope base indices in `scopes` for hoisting `var` declarations.
    fn_scope_base: Vec<usize>,
    mutated_vars: HashSet<String>,
    deferred_mutated_refs: HashSet<String>,
    /// Accumulated return value for non-root inter-procedural callees.
    return_val: Val,
    /// Return value stack for inline callbacks & local helper calls inside this frame.
    callback_returns: Vec<Val>,
}

impl Frame {
    fn new(is_root: bool, closure_env: Rc<Scope>, func: &Func) -> Self {
        Self {
            is_root,
            closure_env,
            scopes: vec![LexScope::new()],
            fn_scope_base: vec![0],
            mutated_vars: scan_mutated_in_body(&func.body),
            deferred_mutated_refs: HashSet::new(),
            return_val: Val::Other,
            callback_returns: Vec::new(),
        }
    }

    fn current_scope_idx(&self) -> usize {
        self.scopes.len().saturating_sub(1)
    }

    fn current_fn_scope_idx(&self) -> usize {
        *self.fn_scope_base.last().unwrap_or(&0)
    }

    fn push_scope(&mut self) {
        self.scopes.push(LexScope::new());
    }

    fn pop_scope(&mut self) -> Option<LexScope> {
        self.scopes.pop()
    }

    fn bind(&mut self, name: String, val: Val) {
        if let Some(scope) = self.scopes.last_mut() {
            scope.vars.insert(name, val);
        }
    }

    fn bind_local_fn(&mut self, name: String, func: Rc<Func>) {
        let decl_scope = self.current_scope_idx();
        if let Some(scope) = self.scopes.last_mut() {
            scope.local_fns.insert(name.clone(), LocalFn { func, decl_scope });
            scope.vars.insert(name, Val::Other);
        }
    }

    fn lookup_var(&self, name: &str) -> Option<&Val> {
        for scope in self.scopes.iter().rev() {
            if let Some(v) = scope.vars.get(name) {
                return Some(v);
            }
        }
        None
    }

    fn lookup_var_up_to(&self, name: &str, max_scope: usize) -> Option<&Val> {
        let end = (max_scope + 1).min(self.scopes.len());
        for scope in self.scopes[..end].iter().rev() {
            if let Some(v) = scope.vars.get(name) {
                return Some(v);
            }
        }
        None
    }

    fn lookup_local_fn(&self, name: &str) -> Option<LocalFn> {
        self.lookup_local_fn_up_to(name, self.current_scope_idx())
    }

    fn lookup_local_fn_up_to(&self, name: &str, max_scope: usize) -> Option<LocalFn> {
        let end = (max_scope + 1).min(self.scopes.len());
        for scope in self.scopes[..end].iter().rev() {
            if let Some(f) = scope.local_fns.get(name) {
                return Some(f.clone());
            }
            if scope.vars.contains_key(name) {
                return None;
            }
        }
        None
    }

    fn has_local_binding(&self, name: &str) -> bool {
        self.scopes
            .iter()
            .rev()
            .any(|s| s.vars.contains_key(name) || s.local_fns.contains_key(name))
    }

    fn snapshot_vars(&self) -> Vec<HashMap<String, Val>> {
        self.scopes.iter().map(|s| s.vars.clone()).collect()
    }
}

struct Analyzer<'p> {
    program: &'p Program,
    queries: Vec<QueryState>,
    span_to_id: HashMap<Span, QueryId>,
    frames: Vec<Frame>,
    active_calls: HashSet<usize>,
    /// Tracks every `Val` ever stored into a variable name in the current frame, used if a
    /// deferred closure references a mutated variable.
    mutated_var_vals: Vec<HashMap<String, Val>>,
}

impl<'p> Analyzer<'p> {
    fn new(program: &'p Program) -> Self {
        Self {
            program,
            queries: Vec::new(),
            span_to_id: HashMap::new(),
            frames: Vec::new(),
            active_calls: HashSet::new(),
            mutated_var_vals: Vec::new(),
        }
    }

    fn frame(&self) -> &Frame {
        self.frames.last().expect("active frame")
    }

    fn frame_mut(&mut self) -> &mut Frame {
        self.frames.last_mut().expect("active frame")
    }

    fn run_root(&mut self, closure: &Closure) {
        let f = &closure.func;
        let ptr = Rc::as_ptr(f) as usize;
        self.active_calls.insert(ptr);
        self.frames.push(Frame::new(true, closure.env.clone(), f));
        self.mutated_var_vals.push(HashMap::new());
        for param in &f.params {
            if let Some(def) = &param.default {
                let _ = self.eval_expr(def);
            }
            self.bind_pat(&param.pat, Val::Other);
        }
        self.eval_body(&f.body, true);
        self.finalize_deferred_mutated_refs();
        self.frames.pop();
        self.mutated_var_vals.pop();
        self.active_calls.remove(&ptr);
    }

    fn finish(self) -> Vec<QueryProjection> {
        self.queries
            .into_iter()
            .map(|q| QueryProjection {
                span: q.span,
                kind: q.kind,
                receiver_key: q.receiver_key,
                has_explicit_opts: q.has_explicit_opts,
                fields: if q.tainted { None } else { Some(q.fields) },
            })
            .collect()
    }

    fn finalize_deferred_mutated_refs(&mut self) {
        let refs = std::mem::take(&mut self.frame_mut().deferred_mutated_refs);
        if refs.is_empty() {
            return;
        }
        let mut to_taint = Vec::new();
        if let Some(recorded) = self.mutated_var_vals.last() {
            for name in &refs {
                if let Some(v) = recorded.get(name) {
                    to_taint.push(v.clone());
                }
            }
        }
        for scope in &self.frame().scopes {
            for name in &refs {
                if let Some(v) = scope.vars.get(name) {
                    to_taint.push(v.clone());
                }
            }
        }
        for v in to_taint {
            self.taint_val(&v);
        }
    }

    fn register_query(
        &mut self,
        span: Span,
        kind: QueryKind,
        receiver_key: Option<String>,
        has_explicit_opts: bool,
    ) -> QueryId {
        if let Some(&id) = self.span_to_id.get(&span) {
            return id;
        }
        let id = QueryId(self.queries.len());
        self.queries.push(QueryState {
            span,
            kind,
            receiver_key,
            has_explicit_opts,
            fields: BTreeSet::new(),
            tainted: false,
        });
        self.span_to_id.insert(span, id);
        id
    }

    fn record_field(&mut self, qs: &BTreeSet<QueryId>, field: &str) {
        for &id in qs {
            self.queries[id.0].fields.insert(field.to_string());
        }
    }

    fn taint_ids(&mut self, qs: &BTreeSet<QueryId>) {
        for &id in qs {
            self.queries[id.0].tainted = true;
        }
    }

    fn taint_val(&mut self, val: &Val) {
        match val {
            Val::Other => {}
            Val::Promise(inner) => self.taint_val(inner),
            Val::List(qs) | Val::Item(qs) | Val::Page(qs) => self.taint_ids(qs),
            Val::Obj(map) => {
                for v in map.values() {
                    self.taint_val(v);
                }
            }
            Val::Tuple(elems) => {
                for v in elems {
                    self.taint_val(v);
                }
            }
        }
    }

    fn join(&mut self, a: Val, b: Val) -> Val {
        match (a, b) {
            (Val::Other, x) | (x, Val::Other) => x,
            (Val::Item(mut a), Val::Item(b)) => {
                a.extend(b);
                Val::Item(a)
            }
            (Val::List(mut a), Val::List(b)) => {
                a.extend(b);
                Val::List(a)
            }
            (Val::Page(mut a), Val::Page(b)) => {
                a.extend(b);
                Val::Page(a)
            }
            (Val::Promise(a), Val::Promise(b)) => Val::Promise(Box::new(self.join(*a, *b))),
            (Val::Obj(mut a), Val::Obj(b)) => {
                for (k, v) in b {
                    match a.remove(&k) {
                        Some(existing) => {
                            let merged = self.join(existing, v);
                            a.insert(k, merged);
                        }
                        None => {
                            a.insert(k, v);
                        }
                    }
                }
                Val::Obj(a).simplify()
            }
            (Val::Tuple(a), Val::Tuple(b)) if a.len() == b.len() => {
                let merged = a.into_iter().zip(b).map(|(x, y)| self.join(x, y)).collect();
                Val::Tuple(merged).simplify()
            }
            (a, b) => {
                self.taint_val(&a);
                self.taint_val(&b);
                Val::Other
            }
        }
    }

    fn query_fingerprint(&self) -> (usize, usize) {
        let fields: usize = self.queries.iter().map(|q| q.fields.len()).sum();
        let tainted: usize = self.queries.iter().filter(|q| q.tainted).count();
        (fields, tainted)
    }

    fn record_var_binding(&mut self, name: &str, val: &Val) {
        if val.has_tracked()
            && self.frame().mutated_vars.contains(name)
            && let Some(rec) = self.mutated_var_vals.last_mut()
        {
            let existing = rec.remove(name).unwrap_or(Val::Other);
            let joined = self.join(existing, val.clone());
            if let Some(rec) = self.mutated_var_vals.last_mut() {
                rec.insert(name.to_string(), joined);
            }
        }
    }

    fn bind_var(&mut self, name: String, val: Val, kind: DeclKind) {
        if kind == DeclKind::Var {
            let base = self.frame().current_fn_scope_idx();
            let old = self.frame().scopes[base].vars.get(&name).cloned().unwrap_or(Val::Other);
            let joined = self.join(old, val);
            self.record_var_binding(&name, &joined);
            self.frame_mut().scopes[base].vars.insert(name.clone(), joined);
            self.frame_mut().scopes[base].local_fns.remove(&name);
        } else {
            self.record_var_binding(&name, &val);
            self.frame_mut().bind(name, val);
        }
    }

    fn assign_var(&mut self, name: &str, new_val: Val) -> Val {
        let idx = self.frame().scopes.iter().rposition(|s| s.vars.contains_key(name));
        let Some(idx) = idx else {
            // Mutates a variable outside this frame (e.g. module-level let) -> escapes!
            self.taint_val(&new_val);
            return Val::Other;
        };
        let old = self.frame().scopes[idx].vars.get(name).cloned().unwrap_or(Val::Other);
        let joined = self.join(old, new_val);
        self.record_var_binding(name, &joined);
        self.frame_mut().scopes[idx]
            .vars
            .insert(name.to_string(), joined.clone());
        self.frame_mut().scopes[idx].local_fns.remove(name);
        joined
    }

    fn hoist_funcs(&mut self, stmts: &[Stmt]) {
        for stmt in stmts {
            if let Stmt::Func(f) = stmt
                && let Some(name) = &f.name
            {
                self.frame_mut().bind_local_fn(name.clone(), f.clone());
            }
        }
    }

    fn eval_body(&mut self, body: &FnBody, is_fn_root: bool) {
        match body {
            FnBody::Expr(expr) => {
                let v = self.eval_expr(expr);
                self.handle_return(v, is_fn_root);
            }
            FnBody::Block(stmts) => {
                self.hoist_funcs(stmts);
                for stmt in stmts {
                    self.eval_stmt(stmt);
                }
            }
        }
    }

    fn handle_return(&mut self, v: Val, is_fn_root: bool) {
        if !self.frame().callback_returns.is_empty() {
            let cur = self.frame_mut().callback_returns.pop().unwrap_or(Val::Other);
            let joined = self.join(cur, v);
            self.frame_mut().callback_returns.push(joined);
        } else if is_fn_root || self.frame().is_root {
            if self.frame().is_root {
                self.taint_val(&v);
            } else {
                let cur = std::mem::take(&mut self.frame_mut().return_val);
                let joined = self.join(cur, v);
                self.frame_mut().return_val = joined;
            }
        } else {
            let cur = std::mem::take(&mut self.frame_mut().return_val);
            let joined = self.join(cur, v);
            self.frame_mut().return_val = joined;
        }
    }

    fn eval_block(&mut self, stmts: &[Stmt]) {
        self.frame_mut().push_scope();
        self.hoist_funcs(stmts);
        for stmt in stmts {
            self.eval_stmt(stmt);
        }
        self.frame_mut().pop_scope();
    }

    fn eval_stmt(&mut self, stmt: &Stmt) {
        match stmt {
            Stmt::Decl { kind, pat, init, .. } => {
                // Keep local `const helper = (...) => ...` available for inter-procedural calls.
                if *kind == DeclKind::Const
                    && let Pat::Id(name, _) = pat
                    && let Some(Expr {
                        kind: ExprKind::Func(f),
                        ..
                    }) = init
                {
                    self.frame_mut().bind_local_fn(name.clone(), f.clone());
                    return;
                }
                let val = init.as_ref().map(|e| self.eval_expr(e)).unwrap_or(Val::Other);
                self.bind_pat_with_kind(pat, val, *kind);
            }
            Stmt::Func(f) => {
                if let Some(name) = &f.name {
                    self.frame_mut().bind_local_fn(name.clone(), f.clone());
                }
            }
            Stmt::Expr(e) => {
                let _ = self.eval_expr(e);
            }
            Stmt::Return(expr, _) => {
                let v = expr.as_ref().map(|e| self.eval_expr(e)).unwrap_or(Val::Other);
                let is_root = self.frame().is_root && self.frame().callback_returns.is_empty();
                self.handle_return(v, is_root);
            }
            Stmt::If(test, yes, no) => {
                let _ = self.eval_expr(test);
                self.eval_block(yes);
                if let Some(no) = no {
                    self.eval_block(no);
                }
            }
            Stmt::Block(stmts) => self.eval_block(stmts),
            Stmt::ForOf {
                is_await,
                kind,
                pat,
                iter,
                body,
                ..
            } => {
                let iv = self.eval_expr(iter);
                let item_val = if *is_await {
                    self.taint_val(&iv);
                    Val::Other
                } else {
                    match iv {
                        Val::List(qs) => Val::Item(qs),
                        Val::Tuple(elems) => {
                            let mut acc = Val::Other;
                            for e in elems {
                                acc = self.join(acc, e);
                            }
                            acc
                        }
                        Val::Other => Val::Other,
                        other => {
                            self.taint_val(&other);
                            Val::Other
                        }
                    }
                };
                self.run_fixpoint(|this| {
                    this.frame_mut().push_scope();
                    this.bind_pat_with_kind(pat, item_val.clone(), *kind);
                    this.hoist_funcs(body);
                    for s in body {
                        this.eval_stmt(s);
                    }
                    this.frame_mut().pop_scope();
                });
            }
            Stmt::For {
                init,
                test,
                update,
                body,
                ..
            } => {
                self.frame_mut().push_scope();
                if let Some(init) = init {
                    self.eval_stmt(init);
                }
                self.run_fixpoint(|this| {
                    if let Some(test) = test {
                        let _ = this.eval_expr(test);
                    }
                    this.eval_block(body);
                    if let Some(update) = update {
                        let _ = this.eval_expr(update);
                    }
                });
                self.frame_mut().pop_scope();
            }
            Stmt::While(test, body) => {
                self.run_fixpoint(|this| {
                    let _ = this.eval_expr(test);
                    this.eval_block(body);
                });
            }
            Stmt::DoWhile(body, test) => {
                self.run_fixpoint(|this| {
                    this.eval_block(body);
                    let _ = this.eval_expr(test);
                });
            }
            Stmt::ForIn {
                kind,
                target,
                iter,
                body,
                ..
            } => {
                // `for (const k in row)` observes every enumerable key on `row` -> bail out!
                let iv = self.eval_expr(iter);
                self.taint_val(&iv);
                self.run_fixpoint(|this| {
                    this.frame_mut().push_scope();
                    if let Some(decl_kind) = kind
                        && let ExprKind::Ident(name) = &target.kind
                    {
                        this.bind_var(name.clone(), Val::Other, *decl_kind);
                    } else {
                        let tv = this.eval_expr(target);
                        this.taint_val(&tv);
                    }
                    this.hoist_funcs(body);
                    for s in body {
                        this.eval_stmt(s);
                    }
                    this.frame_mut().pop_scope();
                });
            }
            Stmt::Switch { disc, cases, .. } => {
                let _ = self.eval_expr(disc);
                self.frame_mut().push_scope();
                for (case_expr, stmts) in cases {
                    if let Some(ce) = case_expr {
                        let _ = self.eval_expr(ce);
                    }
                    self.hoist_funcs(stmts);
                    for s in stmts {
                        self.eval_stmt(s);
                    }
                }
                self.frame_mut().pop_scope();
            }
            Stmt::Try {
                block,
                param,
                handler,
                finalizer,
            } => {
                self.eval_block(block);
                if let Some(handler) = handler {
                    self.frame_mut().push_scope();
                    if let Some((name, _)) = param {
                        self.frame_mut().bind(name.clone(), Val::Other);
                    }
                    self.hoist_funcs(handler);
                    for s in handler {
                        self.eval_stmt(s);
                    }
                    self.frame_mut().pop_scope();
                }
                if let Some(finalizer) = finalizer {
                    self.eval_block(finalizer);
                }
            }
            Stmt::Throw(e) => {
                let v = self.eval_expr(e);
                self.taint_val(&v);
            }
            Stmt::Labeled(_, inner, _) => self.eval_stmt(inner),
            Stmt::Break(..)
            | Stmt::Continue(..)
            | Stmt::TypeAlias { .. }
            | Stmt::Import { .. }
            | Stmt::ExportNames { .. }
            | Stmt::ExportAll { .. }
            | Stmt::ExportDefault(_)
            | Stmt::Exported(_) => {}
        }
    }

    fn run_fixpoint(&mut self, mut step: impl FnMut(&mut Self)) {
        for iter in 0..MAX_LOOP_ITERS {
            let before_vars = self.frame().snapshot_vars();
            let before_q = self.query_fingerprint();
            step(self);
            if self.frame().snapshot_vars() == before_vars && self.query_fingerprint() == before_q {
                return;
            }
            if iter + 1 == MAX_LOOP_ITERS {
                // Non-converging loop: conservatively taint any tracked values held in mutated vars.
                let mutated: Vec<String> = self.frame().mutated_vars.iter().cloned().collect();
                let mut live = Vec::new();
                for scope in &self.frame().scopes {
                    for name in &mutated {
                        if let Some(v) = scope.vars.get(name) {
                            live.push(v.clone());
                        }
                    }
                }
                for v in live {
                    self.taint_val(&v);
                }
            }
        }
    }

    fn bind_pat(&mut self, pat: &Pat, val: Val) {
        self.bind_pat_with_kind(pat, val, DeclKind::Const);
    }

    fn bind_pat_with_kind(&mut self, pat: &Pat, val: Val, kind: DeclKind) {
        match pat {
            Pat::Id(name, _) => {
                self.bind_var(name.clone(), val, kind);
            }
            Pat::Default(inner, def) => {
                let dv = self.eval_expr(def);
                let joined = self.join(val, dv);
                self.bind_pat_with_kind(inner, joined, kind);
            }
            Pat::Obj { props, rest, .. } => {
                if let Some((rest_name, _)) = rest {
                    // `const { a, ...rest } = row` observes every remaining property -> bail out!
                    self.taint_val(&val);
                    for (_, p) in props {
                        self.bind_pat_with_kind(p, Val::Other, kind);
                    }
                    self.bind_var(rest_name.clone(), Val::Other, kind);
                    return;
                }
                match val {
                    Val::Other => {
                        for (_, p) in props {
                            self.bind_pat_with_kind(p, Val::Other, kind);
                        }
                    }
                    Val::Item(qs) => {
                        for (key, p) in props {
                            if is_object_proto_prop(key) {
                                self.taint_ids(&qs);
                            } else {
                                self.record_field(&qs, key);
                            }
                            self.bind_pat_with_kind(p, Val::Other, kind);
                        }
                    }
                    Val::Page(qs) => {
                        for (key, p) in props {
                            match key.as_str() {
                                "rows" => self.bind_pat_with_kind(p, Val::List(qs.clone()), kind),
                                "cursor" => self.bind_pat_with_kind(p, Val::Other, kind),
                                _ => {
                                    self.taint_ids(&qs);
                                    self.bind_pat_with_kind(p, Val::Other, kind);
                                }
                            }
                        }
                    }
                    Val::Obj(map) => {
                        for (key, p) in props {
                            if is_object_proto_prop(key) {
                                for v in map.values() {
                                    self.taint_val(v);
                                }
                                self.bind_pat_with_kind(p, Val::Other, kind);
                            } else {
                                let pv = map.get(key).cloned().unwrap_or(Val::Other);
                                self.bind_pat_with_kind(p, pv, kind);
                            }
                        }
                    }
                    Val::List(qs) => {
                        for (key, p) in props {
                            if key != "length" {
                                self.taint_ids(&qs);
                            }
                            self.bind_pat_with_kind(p, Val::Other, kind);
                        }
                    }
                    Val::Tuple(elems) => {
                        for (key, p) in props {
                            if key != "length" {
                                for e in &elems {
                                    self.taint_val(e);
                                }
                            }
                            self.bind_pat_with_kind(p, Val::Other, kind);
                        }
                    }
                    Val::Promise(inner) => {
                        self.taint_val(&inner);
                        for (_, p) in props {
                            self.bind_pat_with_kind(p, Val::Other, kind);
                        }
                    }
                }
            }
            Pat::Arr { elems, rest, .. } => match val {
                Val::Other => {
                    for p in elems.iter().flatten() {
                        self.bind_pat_with_kind(p, Val::Other, kind);
                    }
                    if let Some((r, _)) = rest {
                        self.bind_var(r.clone(), Val::Other, kind);
                    }
                }
                Val::Tuple(slots) => {
                    for (i, maybe_p) in elems.iter().enumerate() {
                        if let Some(p) = maybe_p {
                            let sv = slots.get(i).cloned().unwrap_or(Val::Other);
                            self.bind_pat_with_kind(p, sv, kind);
                        }
                    }
                    if let Some((r, _)) = rest {
                        let tail: Vec<Val> = slots.into_iter().skip(elems.len()).collect();
                        let rv = Val::Tuple(tail).simplify();
                        self.bind_var(r.clone(), rv, kind);
                    }
                }
                Val::List(qs) => {
                    for p in elems.iter().flatten() {
                        self.bind_pat_with_kind(p, Val::Item(qs.clone()), kind);
                    }
                    if let Some((r, _)) = rest {
                        let rv = Val::List(qs);
                        self.bind_var(r.clone(), rv, kind);
                    }
                }
                other => {
                    self.taint_val(&other);
                    for p in elems.iter().flatten() {
                        self.bind_pat_with_kind(p, Val::Other, kind);
                    }
                    if let Some((r, _)) = rest {
                        self.bind_var(r.clone(), Val::Other, kind);
                    }
                }
            },
        }
    }

    fn eval_expr(&mut self, expr: &Expr) -> Val {
        match &expr.kind {
            ExprKind::Num(_)
            | ExprKind::BigInt(_)
            | ExprKind::Str(_)
            | ExprKind::Bool(_)
            | ExprKind::Null
            | ExprKind::Undefined
            | ExprKind::Regex { .. }
            | ExprKind::TemplateStrings { .. } => Val::Other,

            ExprKind::Ident(name) => {
                // If a local helper function escapes as a value (outside direct call position),
                // conservatively analyze it in its declaring lexical scope as a deferred closure.
                if let Some(lf) = self.frame().lookup_local_fn(name) {
                    self.analyze_deferred_func(&lf.func, lf.decl_scope);
                    return Val::Other;
                }
                self.frame().lookup_var(name).cloned().unwrap_or(Val::Other)
            }

            ExprKind::Chain(inner) | ExprKind::NonNull(inner) | ExprKind::As(inner, _) => self.eval_expr(inner),

            ExprKind::Await(inner) => match self.eval_expr(inner) {
                Val::Promise(v) => *v,
                other => other,
            },

            ExprKind::Member { obj, prop, .. } => {
                let v = self.eval_expr(obj);
                self.eval_member(v, prop)
            }

            ExprKind::Index { obj, index, .. } => {
                let v = self.eval_expr(obj);
                let iv = self.eval_expr(index);
                self.taint_val(&iv);
                self.eval_index(v, index)
            }

            ExprKind::Array(elems) => self.eval_array(elems),

            ExprKind::Object(props) => self.eval_object(props),

            ExprKind::Unary(op, inner) => {
                let v = self.eval_expr(inner);
                match op {
                    UnOp::Not | UnOp::TypeOf => Val::Other,
                    UnOp::Neg | UnOp::Plus | UnOp::BitNot => {
                        self.taint_val(&v);
                        Val::Other
                    }
                }
            }

            ExprKind::IsNullish(inner, _) => {
                let _ = self.eval_expr(inner);
                Val::Other
            }

            ExprKind::Binary(op, a, b) => {
                let va = self.eval_expr(a);
                let vb = self.eval_expr(b);
                if !matches!(op, BinOp::Eq | BinOp::Ne) {
                    self.taint_val(&va);
                    self.taint_val(&vb);
                }
                Val::Other
            }

            ExprKind::Logical(op, a, b) => match op {
                LogOp::And => {
                    let _ = self.eval_expr(a);
                    self.eval_expr(b)
                }
                LogOp::Or | LogOp::Nullish => {
                    let va = self.eval_expr(a);
                    let vb = self.eval_expr(b);
                    self.join(va, vb)
                }
            },

            ExprKind::Cond(test, yes, no) => {
                let _ = self.eval_expr(test);
                let vy = self.eval_expr(yes);
                let vn = self.eval_expr(no);
                self.join(vy, vn)
            }

            ExprKind::Template(_, exprs) => {
                for e in exprs {
                    let v = self.eval_expr(e);
                    self.taint_val(&v);
                }
                Val::Other
            }

            ExprKind::Sequence(exprs) => {
                let mut last = Val::Other;
                for e in exprs {
                    last = self.eval_expr(e);
                }
                last
            }

            ExprKind::In(key, obj) => {
                let vk = self.eval_expr(key);
                self.taint_val(&vk);
                let vo = self.eval_expr(obj);
                match (&key.kind, &vo) {
                    (ExprKind::Str(prop), Val::Item(qs)) if !is_object_proto_prop(prop) => {
                        self.record_field(qs, prop);
                    }
                    (ExprKind::Str(prop), Val::Page(qs)) if matches!(prop.as_str(), "rows" | "cursor") => {}
                    _ => self.taint_val(&vo),
                }
                Val::Other
            }

            ExprKind::Instanceof(a, b) => {
                let _ = self.eval_expr(a);
                let vb = self.eval_expr(b);
                self.taint_val(&vb);
                Val::Other
            }

            ExprKind::Delete(target) => {
                match &target.kind {
                    ExprKind::Member { obj, .. } => {
                        let vo = self.eval_expr(obj);
                        self.taint_val(&vo);
                    }
                    ExprKind::Index { obj, index, .. } => {
                        let vo = self.eval_expr(obj);
                        let vi = self.eval_expr(index);
                        self.taint_val(&vo);
                        self.taint_val(&vi);
                    }
                    _ => {
                        let vt = self.eval_expr(target);
                        self.taint_val(&vt);
                    }
                }
                Val::Other
            }

            ExprKind::Assign { op, target, value } => {
                let val = self.eval_expr(value);
                match &target.kind {
                    ExprKind::Ident(name) => match op {
                        None => {
                            let _ = self.assign_var(name, val.clone());
                            val
                        }
                        Some(AssignOp::Log(LogOp::Or | LogOp::Nullish)) => self.assign_var(name, val),
                        _ => {
                            if let Some(old) = self.frame().lookup_var(name).cloned() {
                                self.taint_val(&old);
                            }
                            self.taint_val(&val);
                            let _ = self.assign_var(name, Val::Other);
                            Val::Other
                        }
                    },
                    ExprKind::Member { obj, .. } => {
                        let vo = self.eval_expr(obj);
                        self.taint_val(&vo);
                        self.taint_val(&val);
                        Val::Other
                    }
                    ExprKind::Index { obj, index, .. } => {
                        let vo = self.eval_expr(obj);
                        let vi = self.eval_expr(index);
                        self.taint_val(&vo);
                        self.taint_val(&vi);
                        self.taint_val(&val);
                        Val::Other
                    }
                    _ => {
                        let vt = self.eval_expr(target);
                        self.taint_val(&vt);
                        self.taint_val(&val);
                        Val::Other
                    }
                }
            }

            ExprKind::AssignPattern(pat, value) => {
                let val = self.eval_expr(value);
                self.taint_val(&val);
                for e in pat.exprs() {
                    let v = self.eval_expr(e);
                    self.taint_val(&v);
                }
                Val::Other
            }

            ExprKind::Update { target, .. } => {
                let v = self.eval_expr(target);
                self.taint_val(&v);
                Val::Other
            }

            ExprKind::Yield { arg, .. } => {
                if let Some(a) = arg {
                    let v = self.eval_expr(a);
                    self.taint_val(&v);
                }
                Val::Other
            }

            ExprKind::New { callee, args, .. } => {
                let vc = self.eval_expr(callee);
                self.taint_val(&vc);
                for arg in args {
                    let e = match arg {
                        ArrEl::Item(e) | ArrEl::Spread(e) => e,
                    };
                    let v = self.eval_expr(e);
                    self.taint_val(&v);
                }
                Val::Other
            }

            ExprKind::Func(f) => {
                let decl_scope = self.frame().current_scope_idx();
                self.analyze_deferred_func(f, decl_scope);
                Val::Other
            }

            ExprKind::Class(c) => {
                let decl_scope = self.frame().current_scope_idx();
                for field in &c.fields {
                    if let Some(init) = &field.init {
                        let v = self.eval_expr(init);
                        self.taint_val(&v);
                    }
                }
                if let Some(ctor) = &c.constructor {
                    self.analyze_deferred_func(ctor, decl_scope);
                }
                for (_, _, m) in &c.methods {
                    self.analyze_deferred_func(m, decl_scope);
                }
                for acc in &c.accessors {
                    self.analyze_deferred_func(&acc.func, decl_scope);
                }
                for sm in &c.symbol_methods {
                    let kv = self.eval_expr(&sm.key);
                    self.taint_val(&kv);
                    self.analyze_deferred_func(&sm.func, decl_scope);
                }
                Val::Other
            }

            ExprKind::Jsx(jsx) => self.eval_jsx(jsx),

            ExprKind::Call {
                callee, args, optional, ..
            } => self.eval_call(callee, args, *optional, expr.span),
        }
    }

    fn eval_member(&mut self, v: Val, prop: &str) -> Val {
        match v {
            Val::Other => Val::Other,
            Val::Item(qs) => {
                if is_object_proto_prop(prop) {
                    self.taint_ids(&qs);
                } else {
                    self.record_field(&qs, prop);
                }
                Val::Other
            }
            Val::List(qs) => {
                if prop != "length" {
                    self.taint_ids(&qs);
                }
                Val::Other
            }
            Val::Page(qs) => match prop {
                "rows" => Val::List(qs),
                "cursor" => Val::Other,
                _ => {
                    self.taint_ids(&qs);
                    Val::Other
                }
            },
            Val::Obj(mut map) => {
                if is_object_proto_prop(prop) {
                    for val in map.values() {
                        self.taint_val(val);
                    }
                    Val::Other
                } else {
                    map.remove(prop).unwrap_or(Val::Other)
                }
            }
            Val::Tuple(elems) => {
                if prop != "length" {
                    for e in &elems {
                        self.taint_val(e);
                    }
                }
                Val::Other
            }
            Val::Promise(inner) => {
                self.taint_val(&inner);
                Val::Other
            }
        }
    }

    fn eval_index(&mut self, v: Val, index: &Expr) -> Val {
        match v {
            Val::Other => Val::Other,
            Val::List(qs) => match &index.kind {
                ExprKind::Str(s) if s == "length" => Val::Other,
                ExprKind::Str(s) if s.parse::<usize>().is_ok() => Val::Item(qs),
                ExprKind::Str(_) => {
                    self.taint_ids(&qs);
                    Val::Other
                }
                _ => Val::Item(qs),
            },
            Val::Tuple(mut elems) => {
                if let ExprKind::Num(n) = index.kind
                    && n >= 0.0
                    && n.fract() == 0.0
                    && (n as usize) < elems.len()
                {
                    return elems.swap_remove(n as usize);
                }
                if let ExprKind::Str(s) = &index.kind
                    && s == "length"
                {
                    return Val::Other;
                }
                for e in &elems {
                    self.taint_val(e);
                }
                Val::Other
            }
            Val::Item(qs) => {
                if let ExprKind::Str(s) = &index.kind
                    && !is_object_proto_prop(s)
                {
                    self.record_field(&qs, s);
                } else {
                    self.taint_ids(&qs);
                }
                Val::Other
            }
            Val::Obj(mut map) => {
                if let ExprKind::Str(s) = &index.kind
                    && !is_object_proto_prop(s)
                {
                    map.remove(s).unwrap_or(Val::Other)
                } else {
                    for val in map.values() {
                        self.taint_val(val);
                    }
                    Val::Other
                }
            }
            Val::Page(qs) => match &index.kind {
                ExprKind::Str(s) if s == "rows" => Val::List(qs),
                ExprKind::Str(s) if s == "cursor" => Val::Other,
                _ => {
                    self.taint_ids(&qs);
                    Val::Other
                }
            },
            Val::Promise(inner) => {
                self.taint_val(&inner);
                Val::Other
            }
        }
    }

    fn eval_array(&mut self, elems: &[ArrEl]) -> Val {
        let has_spread = elems.iter().any(|el| matches!(el, ArrEl::Spread(_)));
        if !has_spread {
            let vals: Vec<Val> = elems
                .iter()
                .map(|el| match el {
                    ArrEl::Item(e) => self.eval_expr(e),
                    ArrEl::Spread(_) => unreachable!(),
                })
                .collect();
            return Val::Tuple(vals).simplify();
        }
        let mut merged: BTreeSet<QueryId> = BTreeSet::new();
        let mut poisoned = false;
        for el in elems {
            match el {
                ArrEl::Spread(e) => {
                    let v = self.eval_expr(e);
                    match v {
                        Val::List(qs) => merged.extend(qs),
                        Val::Other => {}
                        other => {
                            self.taint_val(&other);
                            poisoned = true;
                        }
                    }
                }
                ArrEl::Item(e) => {
                    let v = self.eval_expr(e);
                    match v {
                        Val::Item(qs) => merged.extend(qs),
                        Val::Other => {}
                        other => {
                            self.taint_val(&other);
                            poisoned = true;
                        }
                    }
                }
            }
        }
        if poisoned {
            self.taint_ids(&merged);
            Val::Other
        } else {
            Val::List(merged).simplify()
        }
    }

    fn eval_object(&mut self, props: &[Prop]) -> Val {
        let mut map = BTreeMap::new();
        let mut has_computed = false;
        for prop in props {
            match prop {
                Prop::NullPrototype => {}
                Prop::Spread(e) => {
                    // `{ ...item }` copies every own enumerable column -> bail out!
                    let v = self.eval_expr(e);
                    self.taint_val(&v);
                }
                Prop::KV(PropKey::Static(k), e) => {
                    let v = self.eval_expr(e);
                    map.insert(k.clone(), v);
                }
                Prop::KV(PropKey::Computed(ke), e) => {
                    let kv = self.eval_expr(ke);
                    self.taint_val(&kv);
                    let v = self.eval_expr(e);
                    self.taint_val(&v);
                    has_computed = true;
                }
            }
        }
        if has_computed {
            for v in map.values() {
                self.taint_val(v);
            }
            return Val::Other;
        }
        Val::Obj(map).simplify()
    }

    fn eval_jsx(&mut self, jsx: &Jsx) -> Val {
        match &jsx.kind {
            JsxKind::Intrinsic(_) | JsxKind::Fragment => {
                for attr in &jsx.attrs {
                    let e = match attr {
                        JsxAttr::Named { value, .. } | JsxAttr::Spread(value) => value,
                    };
                    let v = self.eval_expr(e);
                    self.taint_val(&v);
                }
                for child in &jsx.children {
                    let v = self.eval_expr(child);
                    self.taint_val(&v);
                }
                Val::Other
            }
            JsxKind::Component(call) => {
                // `<Content value={row.content} />` infers `row.id` for WordPress post context:
                // ensure `id` is projected whenever `value` is a property access on a query row.
                if let ExprKind::Call { callee, args, .. } = &call.kind
                    && matches!(
                        self.resolve_static_value(callee),
                        Some(Value::Builtin(Builtin::App("Content")))
                    )
                    && let [ArrEl::Item(props_expr)] = args.as_slice()
                    && let ExprKind::Object(props) = &props_expr.kind
                {
                    for prop in props {
                        if let Prop::KV(PropKey::Static(k), val_expr) = prop
                            && k == "value"
                        {
                            let mut inner = val_expr;
                            while let ExprKind::Chain(next) = &inner.kind {
                                inner = next;
                            }
                            if let ExprKind::Member { obj, .. } = &inner.kind
                                && let Val::Item(qs) = self.eval_expr(obj)
                            {
                                self.record_field(&qs, "id");
                            }
                        }
                    }
                }
                for attr in &jsx.attrs {
                    let e = match attr {
                        JsxAttr::Named { value, .. } | JsxAttr::Spread(value) => value,
                    };
                    let v = self.eval_expr(e);
                    self.taint_val(&v);
                }
                let v = self.eval_expr(call);
                self.taint_val(&v);
                Val::Other
            }
        }
    }

    fn eval_call(&mut self, callee: &Expr, args: &[ArrEl], optional: bool, span: Span) -> Val {
        // 1. Check `Promise.all([...])`
        if !optional
            && let ExprKind::Member {
                obj,
                prop,
                optional: false,
                ..
            } = &callee.kind
            && prop == "all"
            && self.is_global_promise(obj)
            && let [
                ArrEl::Item(Expr {
                    kind: ExprKind::Array(items),
                    ..
                }),
            ] = args
            && items.iter().all(|el| matches!(el, ArrEl::Item(_)))
        {
            let unwrapped: Vec<Val> = items
                .iter()
                .map(|el| {
                    let ArrEl::Item(e) = el else { unreachable!() };
                    match self.eval_expr(e) {
                        Val::Promise(v) => *v,
                        other => other,
                    }
                })
                .collect();
            return Val::Promise(Box::new(Val::Tuple(unwrapped).simplify())).simplify();
        }

        // 2. Method calls on expressions: check list/tuple methods and DB queries.
        if let ExprKind::Member {
            obj,
            prop,
            optional: member_opt,
            ..
        } = &callee.kind
        {
            // Evaluate receiver first (unless it's a module namespace object call like `cards.ArticleCard(...)`).
            // Note: module namespace objects aren't local tracked vars, so `eval_expr(obj)` returns `Val::Other`.
            let recv = self.eval_expr(obj);

            // 2a. Methods on a tracked `Val::List` or `Val::Tuple`.
            match recv {
                Val::List(qs) => {
                    return self.eval_list_method(qs, prop, args, optional || *member_opt);
                }
                Val::Tuple(elems) => {
                    return self.eval_tuple_method(elems, prop, args, optional || *member_opt);
                }
                Val::Item(qs) => {
                    // Calling a method directly on a row object (`post.toString()`, `post.hasOwnProperty(...)`, etc.).
                    self.taint_ids(&qs);
                    self.eval_and_taint_args(args);
                    return Val::Other;
                }
                Val::Page(qs) => {
                    self.taint_ids(&qs);
                    self.eval_and_taint_args(args);
                    return Val::Other;
                }
                Val::Promise(inner) => {
                    self.taint_val(&inner);
                    self.eval_and_taint_args(args);
                    return Val::Other;
                }
                Val::Obj(map) => {
                    for v in map.values() {
                        self.taint_val(v);
                    }
                    self.eval_and_taint_args(args);
                    return Val::Other;
                }
                Val::Other => {}
            }

            // 2b. Candidate DB query in the root function: `db.<kind>.list/findMany/paginate/get(...)`.
            if self.frame().is_root && !optional && !*member_opt {
                let kind = match prop.as_str() {
                    "list" | "findMany" => Some(QueryKind::List),
                    "paginate" => Some(QueryKind::Paginate),
                    "get" if !args.is_empty() && args.len() <= 2 => Some(QueryKind::Get),
                    _ => None,
                };
                if let Some(kind) = kind {
                    // Always evaluate query arguments so field reads inside `where: { id: item.id }`
                    // are recorded on earlier queries, and any escaping row in args is tainted.
                    self.eval_and_taint_args(args);
                    let opts_arg = match kind {
                        QueryKind::List | QueryKind::Paginate => args.first(),
                        QueryKind::Get => args.get(1),
                    };
                    let has_explicit_opts = matches!(
                        opts_arg,
                        Some(ArrEl::Item(opts))
                            if has_object_prop(opts, "columns") || has_object_prop(opts, "with")
                    );
                    let receiver_key = extract_receiver_key(obj);
                    let qid = self.register_query(span, kind, receiver_key, has_explicit_opts);
                    let mut set = BTreeSet::new();
                    set.insert(qid);
                    let result = match kind {
                        QueryKind::List => Val::List(set),
                        QueryKind::Paginate => Val::Page(set),
                        QueryKind::Get => Val::Item(set),
                    };
                    return Val::Promise(Box::new(result));
                }
            }
        }

        // 3. Regular function / server component call: evaluate args and check inter-procedural resolution.
        let mut arg_vals = Vec::with_capacity(args.len());
        let mut has_spread = false;
        for arg in args {
            match arg {
                ArrEl::Item(e) => arg_vals.push(self.eval_expr(e)),
                ArrEl::Spread(e) => {
                    let v = self.eval_expr(e);
                    self.taint_val(&v);
                    has_spread = true;
                }
            }
        }

        if has_spread {
            for v in &arg_vals {
                self.taint_val(v);
            }
            let vc = self.eval_expr(callee);
            self.taint_val(&vc);
            return Val::Other;
        }

        let any_tracked = arg_vals.iter().any(Val::has_tracked);
        if !any_tracked {
            // Fast path: no tracked values flow into this call. Still evaluate `callee` unless it's
            // a direct call to a local_fn (to avoid treating `localFn()` as escaping `localFn`).
            if let ExprKind::Ident(name) = &callee.kind
                && let Some(lf) = self.frame().lookup_local_fn(name)
            {
                return self.call_local_fn(&lf.func, lf.decl_scope, arg_vals);
            }
            let vc = self.eval_expr(callee);
            self.taint_val(&vc);
            return Val::Other;
        }

        // Try local function in current frame first.
        if let ExprKind::Ident(name) = &callee.kind
            && let Some(lf) = self.frame().lookup_local_fn(name)
        {
            return self.call_local_fn(&lf.func, lf.decl_scope, arg_vals);
        }

        // Try module-level / imported server closure via `closure_env`.
        if let Some(callee_closure) = self.resolve_server_closure(callee) {
            return self.call_module_closure(&callee_closure, arg_vals);
        }

        // Unknown / external / builtin / JS-module / client-island callee: BAIL OUT on all tracked args!
        let vc = self.eval_expr(callee);
        self.taint_val(&vc);
        for v in &arg_vals {
            self.taint_val(v);
        }
        Val::Other
    }

    fn eval_and_taint_args(&mut self, args: &[ArrEl]) {
        for arg in args {
            let e = match arg {
                ArrEl::Item(e) | ArrEl::Spread(e) => e,
            };
            let v = self.eval_expr(e);
            self.taint_val(&v);
        }
    }

    fn eval_tuple_method(&mut self, elems: Vec<Val>, prop: &str, args: &[ArrEl], optional: bool) -> Val {
        // Check if every tracked element in the tuple is a `Val::Item`; if so, treat as a list.
        let mut qs = BTreeSet::new();
        let mut all_items = true;
        for e in &elems {
            match e {
                Val::Item(s) => qs.extend(s.iter().copied()),
                Val::Other => {}
                _ => {
                    all_items = false;
                    break;
                }
            }
        }
        if all_items && !qs.is_empty() {
            return self.eval_list_method(qs, prop, args, optional);
        }
        for e in &elems {
            self.taint_val(e);
        }
        self.eval_and_taint_args(args);
        Val::Other
    }

    fn eval_list_method(&mut self, qs: BTreeSet<QueryId>, prop: &str, args: &[ArrEl], _optional: bool) -> Val {
        match prop {
            "at" => {
                self.eval_and_taint_args(args);
                Val::Item(qs)
            }
            "slice" => {
                self.eval_and_taint_args(args);
                Val::List(qs)
            }
            "reverse" | "toReversed" if args.is_empty() => Val::List(qs),
            "concat" => {
                let mut merged = qs;
                let mut ok = true;
                for arg in args {
                    match arg {
                        ArrEl::Item(e) => match self.eval_expr(e) {
                            Val::List(s) | Val::Item(s) => merged.extend(s),
                            Val::Other => {}
                            other => {
                                self.taint_val(&other);
                                ok = false;
                            }
                        },
                        ArrEl::Spread(e) => {
                            let v = self.eval_expr(e);
                            self.taint_val(&v);
                            ok = false;
                        }
                    }
                }
                if ok {
                    Val::List(merged)
                } else {
                    self.taint_ids(&merged);
                    Val::Other
                }
            }
            "map" => {
                let [ArrEl::Item(cb)] = args else {
                    self.taint_ids(&qs);
                    self.eval_and_taint_args(args);
                    return Val::Other;
                };
                let cb_args = vec![Val::Item(qs.clone()), Val::Other, Val::List(qs.clone())];
                match self.invoke_callback(cb, cb_args) {
                    Some(Val::Other) => Val::Other,
                    Some(Val::Item(rqs)) => Val::List(rqs),
                    Some(other) => {
                        self.taint_val(&other);
                        Val::Other
                    }
                    None => {
                        self.taint_ids(&qs);
                        Val::Other
                    }
                }
            }
            "filter" => {
                let [ArrEl::Item(cb)] = args else {
                    self.taint_ids(&qs);
                    self.eval_and_taint_args(args);
                    return Val::Other;
                };
                if self.is_global_boolean(cb) {
                    return Val::List(qs);
                }
                let cb_args = vec![Val::Item(qs.clone()), Val::Other, Val::List(qs.clone())];
                if self.invoke_callback(cb, cb_args).is_some() {
                    Val::List(qs)
                } else {
                    self.taint_ids(&qs);
                    Val::Other
                }
            }
            "find" | "findLast" => {
                let [ArrEl::Item(cb)] = args else {
                    self.taint_ids(&qs);
                    self.eval_and_taint_args(args);
                    return Val::Other;
                };
                if self.is_global_boolean(cb) {
                    return Val::Item(qs);
                }
                let cb_args = vec![Val::Item(qs.clone()), Val::Other, Val::List(qs.clone())];
                if self.invoke_callback(cb, cb_args).is_some() {
                    Val::Item(qs)
                } else {
                    self.taint_ids(&qs);
                    Val::Other
                }
            }
            "some" | "every" | "findIndex" | "findLastIndex" | "forEach" => {
                let [ArrEl::Item(cb)] = args else {
                    self.taint_ids(&qs);
                    self.eval_and_taint_args(args);
                    return Val::Other;
                };
                if prop != "forEach" && self.is_global_boolean(cb) {
                    return Val::Other;
                }
                let cb_args = vec![Val::Item(qs.clone()), Val::Other, Val::List(qs.clone())];
                if self.invoke_callback(cb, cb_args).is_none() {
                    self.taint_ids(&qs);
                }
                Val::Other
            }
            "flatMap" => {
                let [ArrEl::Item(cb)] = args else {
                    self.taint_ids(&qs);
                    self.eval_and_taint_args(args);
                    return Val::Other;
                };
                let cb_args = vec![Val::Item(qs.clone()), Val::Other, Val::List(qs.clone())];
                match self.invoke_callback(cb, cb_args) {
                    Some(Val::Other) => Val::Other,
                    Some(Val::List(rqs) | Val::Item(rqs)) => Val::List(rqs),
                    Some(Val::Tuple(elems)) => {
                        let mut merged = BTreeSet::new();
                        let mut ok = true;
                        for e in elems {
                            match e {
                                Val::Item(s) => merged.extend(s),
                                Val::Other => {}
                                other => {
                                    self.taint_val(&other);
                                    ok = false;
                                }
                            }
                        }
                        if ok {
                            Val::List(merged).simplify()
                        } else {
                            self.taint_ids(&merged);
                            Val::Other
                        }
                    }
                    Some(other) => {
                        self.taint_val(&other);
                        Val::Other
                    }
                    None => {
                        self.taint_ids(&qs);
                        Val::Other
                    }
                }
            }
            "sort" | "toSorted" => {
                // Only safe with an explicit comparator `(a, b) => ...`; 0-arg `sort()` stringifies elements.
                let [ArrEl::Item(cb)] = args else {
                    self.taint_ids(&qs);
                    self.eval_and_taint_args(args);
                    return Val::Other;
                };
                let cb_args = vec![Val::Item(qs.clone()), Val::Item(qs.clone())];
                match self.invoke_callback(cb, cb_args) {
                    Some(ret) => {
                        self.taint_val(&ret);
                        Val::List(qs)
                    }
                    None => {
                        self.taint_ids(&qs);
                        Val::Other
                    }
                }
            }
            "reduce" | "reduceRight" => {
                if let [ArrEl::Item(cb), ArrEl::Item(init)] = args {
                    let iv = self.eval_expr(init);
                    if !iv.has_tracked() {
                        let cb_args = vec![Val::Other, Val::Item(qs.clone()), Val::Other, Val::List(qs.clone())];
                        match self.invoke_callback(cb, cb_args) {
                            Some(Val::Other) => return Val::Other,
                            Some(other) => {
                                self.taint_val(&other);
                                self.taint_ids(&qs);
                                return Val::Other;
                            }
                            None => {
                                self.taint_ids(&qs);
                                return Val::Other;
                            }
                        }
                    }
                    self.taint_val(&iv);
                } else {
                    self.eval_and_taint_args(args);
                }
                self.taint_ids(&qs);
                Val::Other
            }
            _ => {
                self.taint_ids(&qs);
                self.eval_and_taint_args(args);
                Val::Other
            }
        }
    }

    fn is_global_boolean(&self, expr: &Expr) -> bool {
        let ExprKind::Ident(name) = &expr.kind else {
            return false;
        };
        if name != "Boolean" || self.frame().has_local_binding(name) {
            return false;
        }
        matches!(
            self.frame().closure_env.lookup(name).map(|b| b.value),
            None | Some(Value::Builtin(Builtin::Global("Boolean")))
        )
    }

    fn is_global_promise(&self, expr: &Expr) -> bool {
        let ExprKind::Ident(name) = &expr.kind else {
            return false;
        };
        if name != "Promise" || self.frame().has_local_binding(name) {
            return false;
        }
        matches!(
            self.frame().closure_env.lookup(name).map(|b| b.value),
            None | Some(Value::Builtin(Builtin::Global("Promise")))
        )
    }

    /// Invoke an array-method callback (`(item, index, array) => ...`) that is either an inline
    /// function expression, a local `const` helper, or a resolved module-level server closure.
    /// Returns `None` if the callback cannot be analyzed safely.
    fn invoke_callback(&mut self, cb: &Expr, cb_args: Vec<Val>) -> Option<Val> {
        match &cb.kind {
            ExprKind::Func(f) => {
                let decl_scope = self.frame().current_scope_idx();
                if f.uses_arguments || f.is_generator || f.receives_this {
                    self.taint_captured_vars(f, decl_scope);
                    return None;
                }
                Some(self.call_local_fn(f, decl_scope, cb_args))
            }
            ExprKind::Ident(name) => {
                if let Some(lf) = self.frame().lookup_local_fn(name) {
                    if lf.func.uses_arguments || lf.func.is_generator || lf.func.receives_this {
                        self.taint_captured_vars(&lf.func, lf.decl_scope);
                        return None;
                    }
                    return Some(self.call_local_fn(&lf.func, lf.decl_scope, cb_args));
                }
                if let Some(closure) = self.resolve_server_closure(cb) {
                    return Some(self.call_module_closure(&closure, cb_args));
                }
                let v = self.eval_expr(cb);
                self.taint_val(&v);
                None
            }
            _ => {
                if let Some(closure) = self.resolve_server_closure(cb) {
                    return Some(self.call_module_closure(&closure, cb_args));
                }
                let v = self.eval_expr(cb);
                self.taint_val(&v);
                None
            }
        }
    }

    fn resolve_server_closure(&self, callee: &Expr) -> Option<Rc<Closure>> {
        let val = self.resolve_static_value(callee)?;
        let Value::Closure(closure) = val else {
            return None;
        };
        let module = &self.program.modules[closure.func.module];
        if module.dynamic || module.is_browser_component() {
            return None;
        }
        if closure.func.uses_arguments || closure.func.is_generator || closure.func.receives_this {
            return None;
        }
        Some(closure)
    }

    fn resolve_static_value(&self, expr: &Expr) -> Option<Value> {
        match &expr.kind {
            ExprKind::Ident(name) => {
                if self.frame().has_local_binding(name) {
                    return None;
                }
                let binding = self.frame().closure_env.lookup(name)?;
                if !binding.initialized || binding.mutable {
                    return None;
                }
                Some(binding.value)
            }
            ExprKind::Member {
                obj,
                prop,
                optional: false,
                ..
            } => {
                let Value::Object(o) = self.resolve_static_value(obj)? else {
                    return None;
                };
                let map = o.borrow();
                let v = map.get(prop)?;
                if matches!(v, Value::Accessor(_)) {
                    return None;
                }
                Some(v.clone())
            }
            _ => None,
        }
    }

    fn taint_captured_vars(&mut self, f: &Func, decl_scope: usize) {
        let mut visited = HashSet::new();
        self.taint_captured_vars_inner(f, decl_scope, &mut visited);
    }

    fn taint_captured_vars_inner(&mut self, f: &Func, decl_scope: usize, visited: &mut HashSet<usize>) {
        let ptr = (f as *const Func) as usize;
        if !visited.insert(ptr) {
            return;
        }
        let mut free = HashSet::new();
        collect_free_idents_in_func(f, &mut free);
        let mut vals_to_taint = Vec::new();
        let mut nested_fns = Vec::new();
        for name in free {
            if self.frame().mutated_vars.contains(&name) {
                self.frame_mut().deferred_mutated_refs.insert(name.clone());
            }
            if let Some(lf) = self.frame().lookup_local_fn_up_to(&name, decl_scope) {
                nested_fns.push(lf);
            } else if let Some(val) = self.frame().lookup_var_up_to(&name, decl_scope) {
                vals_to_taint.push(val.clone());
            }
        }
        for val in vals_to_taint {
            self.taint_val(&val);
        }
        for lf in nested_fns {
            self.taint_captured_vars_inner(&lf.func, lf.decl_scope, visited);
        }
    }

    fn call_local_fn(&mut self, f: &Rc<Func>, decl_scope: usize, arg_vals: Vec<Val>) -> Val {
        let ptr = Rc::as_ptr(f) as usize;
        if f.uses_arguments
            || f.is_generator
            || f.receives_this
            || self.frames.len() + self.frame().callback_returns.len() >= MAX_INTERPROC_DEPTH
            || !self.active_calls.insert(ptr)
        {
            for v in &arg_vals {
                self.taint_val(v);
            }
            self.taint_captured_vars(f, decl_scope);
            return Val::Other;
        }

        // Check if `f` captures any mutated outer variable in this frame.
        let mut free = HashSet::new();
        collect_free_idents_in_func(f, &mut free);
        for name in free {
            if self.frame().mutated_vars.contains(&name) {
                self.frame_mut().deferred_mutated_refs.insert(name);
            }
        }

        // Restrict visible scopes to the declaring lexical scope (`scopes[..=decl_scope]`) so
        // inner bindings at the call site cannot shadow captured variables.
        let saved_tail = if decl_scope + 1 < self.frame().scopes.len() {
            self.frame_mut().scopes.split_off(decl_scope + 1)
        } else {
            Vec::new()
        };
        let new_fn_base = self.frame().scopes.len();
        self.frame_mut().push_scope();
        self.frame_mut().fn_scope_base.push(new_fn_base);
        self.frame_mut().callback_returns.push(Val::Other);
        self.bind_call_params(&f.params, arg_vals);
        self.eval_body(&f.body, false);
        let ret = self.frame_mut().callback_returns.pop().unwrap_or(Val::Other);
        self.frame_mut().fn_scope_base.pop();
        self.frame_mut().pop_scope();
        self.frame_mut().scopes.extend(saved_tail);
        self.active_calls.remove(&ptr);
        if f.is_async {
            Val::Promise(Box::new(ret)).simplify()
        } else {
            ret
        }
    }

    fn call_module_closure(&mut self, closure: &Rc<Closure>, arg_vals: Vec<Val>) -> Val {
        let f = &closure.func;
        let ptr = Rc::as_ptr(f) as usize;
        if self.frames.len() >= MAX_INTERPROC_DEPTH || !self.active_calls.insert(ptr) {
            for v in &arg_vals {
                self.taint_val(v);
            }
            return Val::Other;
        }
        self.frames.push(Frame::new(false, closure.env.clone(), f));
        self.mutated_var_vals.push(HashMap::new());
        self.bind_call_params(&f.params, arg_vals);
        self.eval_body(&f.body, false);
        self.finalize_deferred_mutated_refs();
        let frame = self.frames.pop().expect("callee frame");
        self.mutated_var_vals.pop();
        self.active_calls.remove(&ptr);
        if f.is_async {
            Val::Promise(Box::new(frame.return_val)).simplify()
        } else {
            frame.return_val
        }
    }

    fn bind_call_params(&mut self, params: &[Param], arg_vals: Vec<Val>) {
        let mut iter = arg_vals.into_iter();
        for param in params {
            if param.rest {
                let rest_vals: Vec<Val> = iter.by_ref().collect();
                for v in &rest_vals {
                    self.taint_val(v);
                }
                self.bind_pat(&param.pat, Val::Other);
                return;
            }
            let arg_val = iter.next().unwrap_or(Val::Other);
            let bound = if let Some(def) = &param.default {
                let dv = self.eval_expr(def);
                self.join(arg_val, dv)
            } else {
                arg_val
            };
            self.bind_pat(&param.pat, bound);
        }
        // Extra arguments beyond declared parameters: note array methods pass `(item, index, array)`
        // to 1-arg callbacks `(item) => ...` — unused extra args are simply ignored in JS unless
        // `uses_arguments` is true (which we already bailed on!).
        let _ = iter;
    }

    fn analyze_deferred_func(&mut self, f: &Rc<Func>, decl_scope: usize) {
        let ptr = Rc::as_ptr(f) as usize;
        if !self.active_calls.insert(ptr) {
            self.taint_captured_vars(f, decl_scope);
            return;
        }
        let mut free = HashSet::new();
        collect_free_idents_in_func(f, &mut free);
        for name in free {
            if self.frame().mutated_vars.contains(&name) {
                self.frame_mut().deferred_mutated_refs.insert(name);
            }
        }
        let saved_tail = if decl_scope + 1 < self.frame().scopes.len() {
            self.frame_mut().scopes.split_off(decl_scope + 1)
        } else {
            Vec::new()
        };
        let new_fn_base = self.frame().scopes.len();
        self.frame_mut().push_scope();
        self.frame_mut().fn_scope_base.push(new_fn_base);
        self.frame_mut().callback_returns.push(Val::Other);
        for param in &f.params {
            if let Some(def) = &param.default {
                let dv = self.eval_expr(def);
                self.taint_val(&dv);
            }
            self.bind_pat(&param.pat, Val::Other);
        }
        self.eval_body(&f.body, false);
        let ret = self.frame_mut().callback_returns.pop().unwrap_or(Val::Other);
        self.taint_val(&ret);
        self.frame_mut().fn_scope_base.pop();
        self.frame_mut().pop_scope();
        self.frame_mut().scopes.extend(saved_tail);
        self.active_calls.remove(&ptr);
    }
}

fn extract_receiver_key(obj: &Expr) -> Option<String> {
    let ExprKind::Member { obj: parent, prop, .. } = &obj.kind else {
        return None;
    };
    if prop == "system" {
        if let ExprKind::Member { prop: kind_name, .. } = &parent.kind {
            return Some(format!("{kind_name}.system"));
        }
        return Some(prop.clone());
    }
    if let ExprKind::Member { prop: parent_prop, .. } = &parent.kind
        && parent_prop == "system"
    {
        return Some(format!("system.{prop}"));
    }
    Some(prop.clone())
}

fn is_object_proto_prop(name: &str) -> bool {
    matches!(
        name,
        "constructor"
            | "hasOwnProperty"
            | "isPrototypeOf"
            | "propertyIsEnumerable"
            | "toLocaleString"
            | "toString"
            | "valueOf"
            | "__proto__"
            | "__defineGetter__"
            | "__defineSetter__"
            | "__lookupGetter__"
            | "__lookupSetter__"
    )
}

fn has_object_prop(expr: &Expr, name: &str) -> bool {
    let ExprKind::Object(props) = &expr.kind else {
        return false;
    };
    props
        .iter()
        .any(|p| matches!(p, Prop::KV(PropKey::Static(k), _) if k == name))
}

fn scan_mutated_in_body(body: &FnBody) -> HashSet<String> {
    let mut out = HashSet::new();
    match body {
        FnBody::Expr(e) => scan_mutated_expr(e, &mut out),
        FnBody::Block(stmts) => {
            for s in stmts {
                scan_mutated_stmt(s, &mut out);
            }
        }
    }
    out
}

fn scan_mutated_pat(pat: &Pat, out: &mut HashSet<String>) {
    match pat {
        Pat::Id(..) => {}
        Pat::Default(inner, def) => {
            scan_mutated_pat(inner, out);
            scan_mutated_expr(def, out);
        }
        Pat::Obj { props, .. } => {
            for (_, p) in props {
                scan_mutated_pat(p, out);
            }
        }
        Pat::Arr { elems, .. } => {
            for p in elems.iter().flatten() {
                scan_mutated_pat(p, out);
            }
        }
    }
}

fn scan_mutated_stmt(stmt: &Stmt, out: &mut HashSet<String>) {
    match stmt {
        Stmt::Decl { kind, pat, init, .. } => {
            if *kind == DeclKind::Var {
                let mut names = Vec::new();
                pat.bindings(&mut names);
                for (n, _) in names {
                    out.insert(n.to_string());
                }
            }
            scan_mutated_pat(pat, out);
            if let Some(e) = init {
                scan_mutated_expr(e, out);
            }
        }
        Stmt::Func(f) => {
            for name in scan_mutated_in_body(&f.body) {
                out.insert(name);
            }
        }
        Stmt::Expr(e) | Stmt::Throw(e) => scan_mutated_expr(e, out),
        Stmt::Return(Some(e), _) => scan_mutated_expr(e, out),
        Stmt::If(test, yes, no) => {
            scan_mutated_expr(test, out);
            for s in yes {
                scan_mutated_stmt(s, out);
            }
            if let Some(no) = no {
                for s in no {
                    scan_mutated_stmt(s, out);
                }
            }
        }
        Stmt::Block(stmts) => {
            for s in stmts {
                scan_mutated_stmt(s, out);
            }
        }
        Stmt::For {
            init,
            test,
            update,
            body,
            ..
        } => {
            if let Some(s) = init {
                scan_mutated_stmt(s, out);
            }
            if let Some(e) = test {
                scan_mutated_expr(e, out);
            }
            if let Some(e) = update {
                scan_mutated_expr(e, out);
            }
            for s in body {
                scan_mutated_stmt(s, out);
            }
        }
        Stmt::ForOf {
            kind, pat, iter, body, ..
        } => {
            if *kind == DeclKind::Var {
                let mut names = Vec::new();
                pat.bindings(&mut names);
                for (n, _) in names {
                    out.insert(n.to_string());
                }
            }
            scan_mutated_pat(pat, out);
            scan_mutated_expr(iter, out);
            for s in body {
                scan_mutated_stmt(s, out);
            }
        }
        Stmt::ForIn {
            kind,
            target,
            iter,
            body,
            ..
        } => {
            if matches!(kind, None | Some(DeclKind::Var))
                && let ExprKind::Ident(n) = &target.kind
            {
                out.insert(n.clone());
            }
            scan_mutated_expr(iter, out);
            for s in body {
                scan_mutated_stmt(s, out);
            }
        }
        Stmt::While(test, body) | Stmt::DoWhile(body, test) => {
            scan_mutated_expr(test, out);
            for s in body {
                scan_mutated_stmt(s, out);
            }
        }
        Stmt::Labeled(_, inner, _) => scan_mutated_stmt(inner, out),
        Stmt::Try {
            block,
            handler,
            finalizer,
            ..
        } => {
            for s in block {
                scan_mutated_stmt(s, out);
            }
            if let Some(h) = handler {
                for s in h {
                    scan_mutated_stmt(s, out);
                }
            }
            if let Some(f) = finalizer {
                for s in f {
                    scan_mutated_stmt(s, out);
                }
            }
        }
        Stmt::Switch { disc, cases, .. } => {
            scan_mutated_expr(disc, out);
            for (ce, stmts) in cases {
                if let Some(e) = ce {
                    scan_mutated_expr(e, out);
                }
                for s in stmts {
                    scan_mutated_stmt(s, out);
                }
            }
        }
        _ => {}
    }
}

fn scan_mutated_expr(expr: &Expr, out: &mut HashSet<String>) {
    match &expr.kind {
        ExprKind::Assign { target, value, .. } => {
            if let ExprKind::Ident(name) = &target.kind {
                out.insert(name.clone());
            }
            scan_mutated_expr(target, out);
            scan_mutated_expr(value, out);
        }
        ExprKind::AssignPattern(pat, value) => {
            for t in pat.targets() {
                if let ExprKind::Ident(name) = &t.kind {
                    out.insert(name.clone());
                }
            }
            for e in pat.exprs() {
                scan_mutated_expr(e, out);
            }
            scan_mutated_expr(value, out);
        }
        ExprKind::Update { target, .. } => {
            if let ExprKind::Ident(name) = &target.kind {
                out.insert(name.clone());
            }
            scan_mutated_expr(target, out);
        }
        ExprKind::Member { obj, .. }
        | ExprKind::Unary(_, obj)
        | ExprKind::IsNullish(obj, _)
        | ExprKind::Await(obj)
        | ExprKind::Chain(obj)
        | ExprKind::NonNull(obj)
        | ExprKind::As(obj, _)
        | ExprKind::Delete(obj) => scan_mutated_expr(obj, out),
        ExprKind::Index { obj, index, .. }
        | ExprKind::Binary(_, obj, index)
        | ExprKind::Logical(_, obj, index)
        | ExprKind::In(obj, index)
        | ExprKind::Instanceof(obj, index) => {
            scan_mutated_expr(obj, out);
            scan_mutated_expr(index, out);
        }
        ExprKind::Cond(a, b, c) => {
            scan_mutated_expr(a, out);
            scan_mutated_expr(b, out);
            scan_mutated_expr(c, out);
        }
        ExprKind::Array(els) => {
            for el in els {
                let e = match el {
                    ArrEl::Item(e) | ArrEl::Spread(e) => e,
                };
                scan_mutated_expr(e, out);
            }
        }
        ExprKind::Object(props) => {
            for prop in props {
                match prop {
                    Prop::KV(PropKey::Static(_), e) | Prop::Spread(e) => scan_mutated_expr(e, out),
                    Prop::KV(PropKey::Computed(k), e) => {
                        scan_mutated_expr(k, out);
                        scan_mutated_expr(e, out);
                    }
                    Prop::NullPrototype => {}
                }
            }
        }
        ExprKind::Call { callee, args, .. } | ExprKind::New { callee, args, .. } => {
            scan_mutated_expr(callee, out);
            for arg in args {
                let e = match arg {
                    ArrEl::Item(e) | ArrEl::Spread(e) => e,
                };
                scan_mutated_expr(e, out);
            }
        }
        ExprKind::Template(_, exprs) | ExprKind::Sequence(exprs) => {
            for e in exprs {
                scan_mutated_expr(e, out);
            }
        }
        ExprKind::Jsx(jsx) => {
            for e in jsx.exprs() {
                scan_mutated_expr(e, out);
            }
        }
        ExprKind::Yield { arg: Some(e), .. } => scan_mutated_expr(e, out),
        ExprKind::Func(f) => {
            for name in scan_mutated_in_body(&f.body) {
                out.insert(name);
            }
        }
        ExprKind::Class(c) => {
            for field in &c.fields {
                if let Some(init) = &field.init {
                    scan_mutated_expr(init, out);
                }
            }
            if let Some(ctor) = &c.constructor {
                for name in scan_mutated_in_body(&ctor.body) {
                    out.insert(name);
                }
            }
            for (_, _, m) in &c.methods {
                for name in scan_mutated_in_body(&m.body) {
                    out.insert(name);
                }
            }
            for acc in &c.accessors {
                for name in scan_mutated_in_body(&acc.func.body) {
                    out.insert(name);
                }
            }
            for sm in &c.symbol_methods {
                scan_mutated_expr(&sm.key, out);
                for name in scan_mutated_in_body(&sm.func.body) {
                    out.insert(name);
                }
            }
        }
        _ => {}
    }
}

fn collect_free_pat(pat: &Pat, bound: &mut HashSet<String>, out: &mut HashSet<String>) {
    match pat {
        Pat::Id(n, _) => {
            bound.insert(n.clone());
        }
        Pat::Default(inner, def) => {
            collect_free_expr(def, bound, out);
            collect_free_pat(inner, bound, out);
        }
        Pat::Obj { props, rest, .. } => {
            for (_, p) in props {
                collect_free_pat(p, bound, out);
            }
            if let Some((n, _)) = rest {
                bound.insert(n.clone());
            }
        }
        Pat::Arr { elems, rest, .. } => {
            for p in elems.iter().flatten() {
                collect_free_pat(p, bound, out);
            }
            if let Some((n, _)) = rest {
                bound.insert(n.clone());
            }
        }
    }
}

fn collect_free_idents_in_func(f: &Func, out: &mut HashSet<String>) {
    let mut bound = HashSet::new();
    for p in &f.params {
        if let Some(def) = &p.default {
            collect_free_expr(def, &bound, out);
        }
        collect_free_pat(&p.pat, &mut bound, out);
    }
    match &f.body {
        FnBody::Expr(e) => collect_free_expr(e, &bound, out),
        FnBody::Block(stmts) => collect_free_block(stmts, &bound, out),
    }
}

fn collect_free_block(stmts: &[Stmt], outer_bound: &HashSet<String>, out: &mut HashSet<String>) {
    let mut bound = outer_bound.clone();
    for s in stmts {
        if let Stmt::Func(f) = s
            && let Some(n) = &f.name
        {
            bound.insert(n.clone());
        }
    }
    for s in stmts {
        collect_free_stmt(s, &mut bound, out);
    }
}

fn collect_free_stmt(stmt: &Stmt, bound: &mut HashSet<String>, out: &mut HashSet<String>) {
    match stmt {
        Stmt::Decl { pat, init, .. } => {
            if let Some(e) = init {
                collect_free_expr(e, bound, out);
            }
            collect_free_pat(pat, bound, out);
        }
        Stmt::Func(f) => {
            let mut inner_out = HashSet::new();
            collect_free_idents_in_func(f, &mut inner_out);
            for n in inner_out {
                if !bound.contains(&n) {
                    out.insert(n);
                }
            }
        }
        Stmt::Expr(e) | Stmt::Throw(e) => collect_free_expr(e, bound, out),
        Stmt::Return(Some(e), _) => collect_free_expr(e, bound, out),
        Stmt::If(test, yes, no) => {
            collect_free_expr(test, bound, out);
            collect_free_block(yes, bound, out);
            if let Some(no) = no {
                collect_free_block(no, bound, out);
            }
        }
        Stmt::Block(stmts) => collect_free_block(stmts, bound, out),
        Stmt::For {
            init,
            test,
            update,
            body,
            ..
        } => {
            let mut inner = bound.clone();
            if let Some(s) = init {
                collect_free_stmt(s, &mut inner, out);
            }
            if let Some(e) = test {
                collect_free_expr(e, &inner, out);
            }
            if let Some(e) = update {
                collect_free_expr(e, &inner, out);
            }
            collect_free_block(body, &inner, out);
        }
        Stmt::ForOf { pat, iter, body, .. } => {
            collect_free_expr(iter, bound, out);
            let mut inner = bound.clone();
            collect_free_pat(pat, &mut inner, out);
            collect_free_block(body, &inner, out);
        }
        Stmt::ForIn {
            kind,
            target,
            iter,
            body,
            ..
        } => {
            collect_free_expr(iter, bound, out);
            let mut inner = bound.clone();
            if kind.is_some()
                && let ExprKind::Ident(n) = &target.kind
            {
                inner.insert(n.clone());
            } else {
                collect_free_expr(target, &inner, out);
            }
            collect_free_block(body, &inner, out);
        }
        Stmt::While(test, body) | Stmt::DoWhile(body, test) => {
            collect_free_expr(test, bound, out);
            collect_free_block(body, bound, out);
        }
        Stmt::Labeled(_, inner, _) => collect_free_stmt(inner, bound, out),
        Stmt::Try {
            block,
            param,
            handler,
            finalizer,
        } => {
            collect_free_block(block, bound, out);
            if let Some(h) = handler {
                let mut inner = bound.clone();
                if let Some((n, _)) = param {
                    inner.insert(n.clone());
                }
                collect_free_block(h, &inner, out);
            }
            if let Some(f) = finalizer {
                collect_free_block(f, bound, out);
            }
        }
        Stmt::Switch { disc, cases, .. } => {
            collect_free_expr(disc, bound, out);
            let mut inner = bound.clone();
            for (ce, stmts) in cases {
                if let Some(e) = ce {
                    collect_free_expr(e, &inner, out);
                }
                for s in stmts {
                    collect_free_stmt(s, &mut inner, out);
                }
            }
        }
        _ => {}
    }
}

fn collect_free_expr(expr: &Expr, bound: &HashSet<String>, out: &mut HashSet<String>) {
    match &expr.kind {
        ExprKind::Ident(n) => {
            if !bound.contains(n) {
                out.insert(n.clone());
            }
        }
        ExprKind::Member { obj, .. }
        | ExprKind::Unary(_, obj)
        | ExprKind::IsNullish(obj, _)
        | ExprKind::Await(obj)
        | ExprKind::Chain(obj)
        | ExprKind::NonNull(obj)
        | ExprKind::As(obj, _)
        | ExprKind::Delete(obj)
        | ExprKind::Update { target: obj, .. } => collect_free_expr(obj, bound, out),
        ExprKind::Index { obj, index, .. }
        | ExprKind::Binary(_, obj, index)
        | ExprKind::Logical(_, obj, index)
        | ExprKind::In(obj, index)
        | ExprKind::Instanceof(obj, index)
        | ExprKind::Assign {
            target: obj,
            value: index,
            ..
        } => {
            collect_free_expr(obj, bound, out);
            collect_free_expr(index, bound, out);
        }
        ExprKind::AssignPattern(pat, val) => {
            for e in pat.exprs() {
                collect_free_expr(e, bound, out);
            }
            collect_free_expr(val, bound, out);
        }
        ExprKind::Cond(a, b, c) => {
            collect_free_expr(a, bound, out);
            collect_free_expr(b, bound, out);
            collect_free_expr(c, bound, out);
        }
        ExprKind::Array(els) => {
            for el in els {
                let e = match el {
                    ArrEl::Item(e) | ArrEl::Spread(e) => e,
                };
                collect_free_expr(e, bound, out);
            }
        }
        ExprKind::Object(props) => {
            for p in props {
                match p {
                    Prop::KV(PropKey::Static(_), e) | Prop::Spread(e) => collect_free_expr(e, bound, out),
                    Prop::KV(PropKey::Computed(k), e) => {
                        collect_free_expr(k, bound, out);
                        collect_free_expr(e, bound, out);
                    }
                    Prop::NullPrototype => {}
                }
            }
        }
        ExprKind::Call { callee, args, .. } | ExprKind::New { callee, args, .. } => {
            collect_free_expr(callee, bound, out);
            for arg in args {
                let e = match arg {
                    ArrEl::Item(e) | ArrEl::Spread(e) => e,
                };
                collect_free_expr(e, bound, out);
            }
        }
        ExprKind::Template(_, exprs) | ExprKind::Sequence(exprs) => {
            for e in exprs {
                collect_free_expr(e, bound, out);
            }
        }
        ExprKind::Jsx(jsx) => {
            for e in jsx.exprs() {
                collect_free_expr(e, bound, out);
            }
        }
        ExprKind::Yield { arg: Some(e), .. } => collect_free_expr(e, bound, out),
        ExprKind::Func(f) => collect_free_nested_func(f, bound, out),
        ExprKind::Class(c) => {
            for field in &c.fields {
                if let Some(init) = &field.init {
                    collect_free_expr(init, bound, out);
                }
            }
            if let Some(ctor) = &c.constructor {
                collect_free_nested_func(ctor, bound, out);
            }
            for (_, _, m) in &c.methods {
                collect_free_nested_func(m, bound, out);
            }
            for acc in &c.accessors {
                collect_free_nested_func(&acc.func, bound, out);
            }
            for sm in &c.symbol_methods {
                collect_free_expr(&sm.key, bound, out);
                collect_free_nested_func(&sm.func, bound, out);
            }
        }
        _ => {}
    }
}

fn collect_free_nested_func(f: &Func, bound: &HashSet<String>, out: &mut HashSet<String>) {
    let mut inner_out = HashSet::new();
    collect_free_idents_in_func(f, &mut inner_out);
    for n in inner_out {
        if !bound.contains(&n) {
            out.insert(n);
        }
    }
}
