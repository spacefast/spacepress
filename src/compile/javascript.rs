//! Untyped JavaScript uses the same value model with checked runtime dispatch.
//! This domain is distinct from authored TypeScript `unknown`.
use super::*;

impl Compiler<'_, '_> {
    pub(super) fn error_constructor(&mut self, name: &str, args: &[ArrEl]) -> Result<Out> {
        let argv = self.javascript_args(args)?;
        Ok(Out::atom(
            format!("\\SpacePress\\Js::dynamicConstruct({}, {argv})", php_str(name)),
            Ty::Error,
        ))
    }

    pub(super) fn set_var_iteration_type(&mut self, name: &str, ty: &Ty, span: Span) -> Result<()> {
        for scope in self.fx().scopes.iter_mut().rev() {
            if let Some(local) = scope.get_mut(name) {
                if local.constraint == Ty::Unknown {
                    local.constraint = ty.clone();
                } else if !assignable(ty, &local.constraint) {
                    return err(
                        span,
                        format!(
                            "loop values are {}, but the variable expects {}",
                            ty.describe(),
                            local.constraint.describe()
                        ),
                    );
                }
                if local.constraint != Ty::Dynamic {
                    local.ty = ty.clone();
                }
                break;
            }
        }
        Ok(())
    }
    /// Byte globals compile through checked JavaScript dispatch. Typed code may use the ones Node
    /// code needs for bytes (`TYPED_BINARY_GLOBALS`), as JavaScript values; SharedArrayBuffer and
    /// the BigInt arrays are refused everywhere.
    pub(super) fn binary_global(&self, name: &str, span: Span) -> Result<()> {
        if name == "SharedArrayBuffer" {
            return err_help(
                span,
                "`SharedArrayBuffer` isn't supported",
                "use ArrayBuffer; PHP requests share no memory between threads",
            );
        }
        if matches!(name, "BigInt64Array" | "BigUint64Array") {
            let kind = name.trim_end_matches("Array");
            return err_help(
                span,
                format!("`{name}` isn't supported"),
                if self.in_javascript() {
                    format!("use a DataView with get{kind}/set{kind}, or a Uint8Array")
                } else {
                    format!("use a Buffer with read{kind}BE/write{kind}BE, or a Uint8Array")
                },
            );
        }
        if !self.in_javascript() && !crate::eval::TYPED_BINARY_GLOBALS.contains(&name) {
            return err_help(
                span,
                format!("`{name}` is only available in imported JavaScript so far"),
                "typed code has ArrayBuffer, Uint8Array, TextEncoder, TextDecoder and Buffer; call a JavaScript or npm helper for the others, and pass text across",
            );
        }
        Ok(())
    }

    pub(super) fn javascript_module(&self, module: usize) -> bool {
        self.ev_program().modules[module].dynamic
    }

    /// Whether the function being compiled comes from an imported JavaScript module.
    pub(super) fn in_javascript(&self) -> bool {
        self.javascript_module(self.fx.as_ref().expect("fn").module)
    }

    pub(super) fn javascript_binary(&self, op: BinOp, a: Out, b: Out) -> Result<Out> {
        let (operator, ty) = match op {
            BinOp::Add => ("+", Ty::Dynamic),
            BinOp::Sub => ("-", Ty::Num),
            BinOp::Mul => ("*", Ty::Num),
            BinOp::Div => ("/", Ty::Num),
            BinOp::Rem => ("%", Ty::Num),
            BinOp::Exp => ("**", Ty::Num),
            BinOp::Lt => ("<", Ty::Bool),
            BinOp::Le => ("<=", Ty::Bool),
            BinOp::Gt => (">", Ty::Bool),
            BinOp::Ge => (">=", Ty::Bool),
            BinOp::Eq => ("===", Ty::Bool),
            BinOp::Ne => ("!==", Ty::Bool),
            BinOp::LooseEq => ("==", Ty::Bool),
            BinOp::LooseNe => ("!=", Ty::Bool),
            bitwise => (bitwise.bitwise_symbol().expect("bitwise operator"), Ty::Num),
        };
        // A numeric result may be a BigInt when either operand is unchecked JavaScript.
        let ty = if ty == Ty::Num && (a.ty == Ty::Dynamic || b.ty == Ty::Dynamic) {
            Ty::Dynamic
        } else {
            ty
        };
        Ok(Out::atom(
            format!(
                "\\SpacePress\\Js::dynamicBinary({}, {}, {})",
                php_str(operator),
                a.php,
                b.php
            ),
            ty,
        ))
    }

    /// `receiver?.…`: evaluates the receiver once into a temporary and short-circuits to
    /// `undefined` when it is nullish, else runs `f` on the temporary.
    pub(super) fn nullish_guarded(&mut self, receiver_php: &str, f: impl FnOnce(&str) -> String) -> String {
        let tmp = self.tmp_var();
        undefined_if_nullish(&tmp, receiver_php, &f(&tmp))
    }

    pub(super) fn javascript_get(&mut self, receiver: Out, key: Out, optional: bool) -> Out {
        let source = if optional {
            self.nullish_guarded(&receiver.php, |tmp| {
                format!("\\SpacePress\\Js::dynamicGet({tmp}, {})", key.php)
            })
        } else {
            format!("\\SpacePress\\Js::dynamicGet({}, {})", receiver.php, key.php)
        };
        Out::atom(source, Ty::Dynamic)
    }

    pub(super) fn javascript_place(&self, receiver: Out, key: Out) -> AssignmentPlace {
        AssignmentPlace {
            read: Out::atom(
                format!("\\SpacePress\\Js::dynamicGet({}, {})", receiver.php, key.php),
                Ty::Dynamic,
            ),
            constraint: Ty::Dynamic,
            target: Some(WriteTarget {
                receiver: receiver.php,
                key: key.php,
                kind: WriteKind::Dynamic,
            }),
        }
    }

    /// Object literals in imported JavaScript with computed keys or spreads. Keys may be
    /// symbols and spread sources may be any value, so both are resolved at run time.
    pub(super) fn javascript_object(&mut self, props: &[Prop]) -> Result<Out> {
        let mut parts = Vec::new();
        for p in props {
            match p {
                Prop::KV(key, value) => {
                    let key = match key {
                        PropKey::Static(k) => php_str(k),
                        PropKey::Computed(k) => {
                            let k = self.expr(k)?;
                            k.php
                        }
                    };
                    let v = self.value(value)?;
                    parts.push(format!("['k', {key}, {}]", v.php));
                }
                Prop::Spread(x) => {
                    let v = self.value(x)?;
                    parts.push(format!("['s', {}]", v.php));
                }
                Prop::NullPrototype => {}
            }
        }
        let object = format!("\\SpacePress\\Js::dynamicObject({})", parts.join(", "));
        Ok(Out::atom(
            if props.iter().any(|p| matches!(p, Prop::NullPrototype)) {
                format!("\\SpacePress\\Js::nullPrototype({object})")
            } else {
                object
            },
            Ty::Dynamic,
        ))
    }

    pub(super) fn javascript_args(&mut self, args: &[ArrEl]) -> Result<String> {
        let list = self.javascript_argument_list(args)?;
        Ok(format!("new \\SpacePress\\JsArray([{list}])"))
    }

    pub(super) fn javascript_argument_list(&mut self, args: &[ArrEl]) -> Result<String> {
        let mut parts = Vec::new();
        for arg in args {
            parts.push(match arg {
                ArrEl::Item(expr) => self.javascript_arg(expr)?,
                ArrEl::Spread(expr) => self.javascript_spread_arg(expr)?,
            });
        }
        Ok(parts.join(", "))
    }

    /// One argument passed to JavaScript: a literal `undefined` stays `undefined`, not null.
    pub(super) fn javascript_arg(&mut self, expr: &Expr) -> Result<String> {
        let value = if matches!(expr.kind, ExprKind::Undefined) {
            Out::atom("\\SpacePress\\JsUndefined::Value", Ty::Dynamic)
        } else {
            self.expr(expr)?
        };
        Ok(self.finish_value(value, expr.span)?.php)
    }

    /// `Array(n)` or `new Array(n)` whose places are read as undefined right away (`Array(n).join(" ")`), so it
    /// makes no difference that JavaScript leaves them empty.
    pub(super) fn empty_slots(&mut self, e: &Expr) -> Result<Option<Out>> {
        let (ExprKind::Call { callee, args, .. } | ExprKind::New { callee, args, .. }) = &e.kind else {
            return Ok(None);
        };
        let [ArrEl::Item(length)] = args.as_slice() else {
            return Ok(None);
        };
        if !self.in_javascript() || !self.is_global(callee, "Array") {
            return Ok(None);
        }
        let length = self.value(length)?;
        Ok(Some(Out::atom(
            format!("\\SpacePress\\Js::emptySlots({})", length.php),
            Ty::Dynamic,
        )))
    }

    /// Any other `Array(...)`. Lists have no empty places here, so a length alone is refused when it isn't 0.
    pub(super) fn array_constructor(&mut self, args: &[ArrEl]) -> Result<Out> {
        let argv = self.javascript_args(args)?;
        Ok(Out::atom(
            format!("\\SpacePress\\Js::arrayConstructor({argv})"),
            Ty::Dynamic,
        ))
    }

    /// `a?.b.c`: when `a` is null or undefined, the rest of the chain isn't run and the value is undefined.
    pub(super) fn javascript_chain(&mut self, chain: &Expr, refused: Diag) -> Result<Out> {
        // The first `?.` decides about everything after it, so its receiver moves into a variable.
        fn split(e: &mut Expr, name: &str) -> Option<Expr> {
            let (receiver, optional) = match &mut e.kind {
                ExprKind::Member { obj, optional, .. } | ExprKind::Index { obj, optional, .. } => (obj, optional),
                ExprKind::Call {
                    callee,
                    optional: false,
                    ..
                } => return split(callee, name),
                ExprKind::As(inner, _) | ExprKind::NonNull(inner) => return split(inner, name),
                _ => return None,
            };
            if let Some(found) = split(receiver, name) {
                return Some(found);
            }
            if !std::mem::take(optional) {
                return None;
            }
            let name = Expr {
                kind: ExprKind::Ident(name.into()),
                span: receiver.span,
            };
            Some(std::mem::replace(&mut **receiver, name))
        }
        let tmp = self.tmp_var();
        let name = format!("%chain {tmp}");
        let mut rest = chain.clone();
        let Some(receiver) = split(&mut rest, &name) else {
            return Err(refused);
        };
        let receiver = self.value(&receiver)?;
        // No source token names this variable, so nothing that writes to a binding can reach it.
        self.fx().scopes.push(HashMap::from([(
            name,
            Local {
                php: tmp.clone(),
                ty: Ty::Dynamic,
                constraint: Ty::Dynamic,
                mutable: false,
                binding: Span::NONE,
                view: Vec::new(),
                native_parameter: None,
                initialized: true,
                self_closure: None,
                is_sync_closure: false,
            },
        )]));
        let rest = Expr {
            span: rest.span,
            kind: ExprKind::Chain(Box::new(rest)),
        };
        let value = self.value(&rest);
        self.fx().scopes.pop();
        Ok(Out::atom(
            undefined_if_nullish(&tmp, &receiver.php, &value?.php),
            Ty::Dynamic,
        ))
    }

    /// A JavaScript value where the runtime needs text, a number or a boolean: checked when it gets there.
    /// Any other type is left to the caller to refuse.
    pub(super) fn checked_scalar(&self, v: Out, want: &Ty) -> Out {
        match scalar_kinds(want) {
            Some(kinds) if v.ty == Ty::Dynamic => Out::atom(
                format!("\\SpacePress\\Js::dynamicAs({}, {})", v.php, php_str(&kinds)),
                want.clone(),
            ),
            _ => v,
        }
    }

    /// The props JavaScript gives a component whose props are typed. Text, numbers and booleans are checked
    /// when they get there, and children when they are printed. Props of any other type stay refused.
    pub(super) fn checked_props(&self, props: Out, want: &Ty) -> Out {
        let Ty::Obj(fields) = want.non_null() else { return props };
        if !self.in_javascript() || assignable(&props.ty, want) {
            return props;
        }
        let mut kinds = Vec::new();
        for (name, (ty, optional)) in &fields {
            let given = match &props.ty {
                Ty::Dynamic => Ty::Dynamic,
                Ty::Obj(given) | Ty::ObjLiteral(given) => match given.get(name) {
                    Some((ty, _)) => ty.clone(),
                    None if *optional => continue,
                    None => return props,
                },
                _ => return props,
            };
            let ty = if *optional {
                Ty::union([ty.clone(), Ty::Undefined])
            } else {
                ty.clone()
            };
            if name == "children" && given == Ty::Dynamic || assignable(&given, &ty) {
                continue;
            }
            match scalar_kinds(&ty) {
                Some(found) if given == Ty::Dynamic => kinds.push(format!("{} => {}", php_str(name), php_str(&found))),
                _ => return props,
            }
        }
        Out::atom(
            format!("\\SpacePress\\Js::dynamicProps({}, [{}])", props.php, kinds.join(", ")),
            want.clone(),
        )
    }

    /// `...expr` passed to JavaScript: any iterable, spread into the PHP argument list.
    pub(super) fn javascript_spread_arg(&mut self, expr: &Expr) -> Result<String> {
        let value = self.expr(expr)?;
        Ok(format!("...(\\SpacePress\\Js::dynamicIterable({}))->a", value.php))
    }

    pub(super) fn javascript_arguments(&mut self, f: &Func, indent: usize) -> String {
        let mut source = String::new();
        let mut bindings = Vec::new();
        for parameter in &f.params {
            parameter.pat.bindings(&mut bindings);
        }
        if !f.is_arrow
            && f.uses_arguments
            && !bindings.iter().any(|(name, _)| *name == "arguments")
            && !self.fx().scopes[0].contains_key("arguments")
        {
            let ty = if self.javascript_module(f.module) {
                Ty::Dynamic
            } else {
                Ty::Arguments
            };
            let php = self.declare_local("arguments", ty, true, arguments_binding(f));
            let args = if f
                .params
                .first()
                .is_some_and(|param| matches!(&param.pat, Pat::Id(name, _) if name == "this"))
            {
                "\\array_slice(\\func_get_args(), 1)"
            } else {
                "\\func_get_args()"
            };
            let _ = writeln!(source, "{}{php} = \\SpacePress\\Js::arguments({args});", pad(indent));
        }
        source
    }

    pub(super) fn javascript_prologue(&mut self, f: &Func, indent: usize) -> Result<String> {
        let mut source = self.javascript_arguments(f, indent);
        if let FnBody::Block(body) = &f.body {
            let mut declarations = Vec::new();
            collect_var_declarations(body, &mut declarations);
            let mut annotations = HashMap::new();
            for declaration in &declarations {
                if let Some(annotation) = declaration.annotation {
                    annotations.entry(declaration.name).or_insert(annotation);
                }
            }
            for VarBinding { name, span, .. } in declarations {
                if self.fx().scopes[0].contains_key(name) {
                    continue;
                }
                let dynamic = self.javascript_module(f.module);
                let annotation = annotations.get(name);
                let constraint = if dynamic {
                    Ty::Dynamic
                } else if let Some(annotation) = annotation {
                    self.resolve_runtime_ann(annotation, f.module)?
                } else {
                    Ty::Unknown
                };
                let php = self.declare_local(name, constraint, true, span);
                let value = "\\SpacePress\\JsUndefined::Value";
                let _ = writeln!(source, "{}{php} = {value};", pad(indent));
                if !dynamic {
                    self.set_local_ty(name, Ty::Undefined);
                }
            }
        }
        Ok(source)
    }
}

impl Compiler<'_, '_> {
    /// `async` functions (in both authored TypeScript and imported JavaScript) and imported
    /// JavaScript `function*` bodies run behind the promise/iterator runtime.
    pub(super) fn suspends(&self, f: &Func) -> bool {
        f.is_async || (f.is_generator && self.javascript_module(f.module))
    }

    /// A generator body must be a PHP Generator even when no `yield` is reached.
    pub(super) fn generator_prologue(&mut self, f: &Func, indent: usize) -> String {
        if !(f.is_generator && self.javascript_module(f.module)) {
            return String::new();
        }
        format!("{}if (false) {{ yield; }}\n", pad(indent))
    }

    pub(super) fn mark_uses_jobs(&mut self) {
        if self.current.is_empty() {
            self.uses_jobs = true;
        } else {
            self.mark_uses_jobs_for(self.current.clone());
        }
    }

    /// Records that the generated function `name` runs JavaScript jobs.
    pub(super) fn mark_uses_jobs_for(&mut self, name: String) {
        self.uses_jobs = true;
        self.job_functions.insert(name);
    }

    /// The runtime class a suspending function's body runs in: a generator class, or `None`
    /// for a plain async function, which runs on the job queue.
    fn generator_class(&mut self, f: &Func) -> Option<&'static str> {
        if f.is_async {
            self.mark_job_suspends();
        }
        match (f.is_async, f.is_generator) {
            (true, true) => Some("\\SpacePress\\JsAsyncGenerator"),
            (false, true) => Some("\\SpacePress\\JsGenerator"),
            _ => None,
        }
    }

    /// The call of a module-level async/generator function's `__body` helper.
    pub(super) fn suspending_wrapper(&mut self, f: &Func, body: &str) -> String {
        let callee = format!("\\Closure::fromCallable({})", php_str(body));
        match self.generator_class(f) {
            None => format!("\\SpacePress\\JsJobs::async({callee}, $args)"),
            Some(class) => format!("new {class}({callee}(...$args))"),
        }
    }

    /// An async/generator closure value: each call starts a new body.
    pub(super) fn suspending_closure(&mut self, f: &Func, closure: String) -> String {
        match self.generator_class(f) {
            None => format!("\\SpacePress\\JsJobs::asyncFunction({closure})"),
            Some(class) => format!("{class}::function({closure})"),
        }
    }

    pub(super) fn yield_expr(&mut self, arg: Option<&Expr>, delegate: bool, span: Span) -> Result<Out> {
        if !self.fx().is_generator {
            return err(span, "`yield` only works in generator functions");
        }
        let value = match arg {
            Some(arg) => {
                let v = self.expr(arg)?;
                self.finish_value(v, arg.span)?.php
            }
            None => "\\SpacePress\\JsUndefined::Value".into(),
        };
        let is_async = self.fx().is_async;
        let php = match (delegate, is_async) {
            (true, false) => format!("(yield from \\SpacePress\\JsIter::delegate({value}))"),
            (true, true) => format!("(yield from \\SpacePress\\JsIter::asyncDelegate({value}))"),
            // An async generator awaits the operand before yielding it, and a received value is undefined
            // until the next call supplies one.
            (false, true) => format!("(yield \\SpacePress\\JsJobs::await({value}))"),
            (false, false) => format!("(yield {value})"),
        };
        Ok(Out::atom(php, Ty::Dynamic))
    }

    /// The generated functions that queue or await jobs, or call one that does.
    fn functions_reaching_jobs(&self) -> HashSet<&str> {
        let mut callers: HashMap<&str, Vec<&str>> = HashMap::new();
        for (caller, callees) in &self.calls {
            for callee in callees {
                callers.entry(callee).or_default().push(caller);
            }
        }
        let mut reaching: HashSet<&str> = self.job_functions.iter().map(String::as_str).collect();
        let mut stack: Vec<&str> = reaching.iter().copied().collect();
        while let Some(name) = stack.pop() {
            for &caller in callers.get(name).into_iter().flatten() {
                if reaching.insert(caller) {
                    stack.push(caller);
                }
            }
        }
        reaching
    }

    /// Every root reaching code that queues or awaits jobs runs inside `JsJobs::run`, starting on
    /// an empty queue and finishing it before returning.
    pub(super) fn wrap_roots_with_job_queue(&mut self, roots: &[(Slot, String)]) {
        let reaching: HashSet<String> = self.functions_reaching_jobs().into_iter().map(str::to_string).collect();
        for (_, name) in roots {
            if !reaching.contains(name) {
                continue;
            }
            // Source paths in PHPDoc can contain declaration-like text. Only match
            // an emitted declaration at the start of a line.
            let header = format!("\nfunction {name}(");
            let Some(start) = self.output.find(&header) else {
                continue;
            };
            let inner = self.unique_name(&format!("{name}__root"));
            let renamed = format!("\nfunction {inner}(");
            self.output.replace_range(start..start + header.len(), &renamed);
            let _ = writeln!(
                self.output,
                "{}function {name}(mixed ...$args) {{\n\treturn \\SpacePress\\JsJobs::run({}, $args);\n}}\n",
                php_function_doc(
                    "Execute the callback and drain its JavaScript job queue.",
                    " * @param mixed ...$args Arguments forwarded to the callback.\n",
                    "mixed",
                ),
                app_callable(&inner)
            );
        }
    }
}

/// What `typeof` says of a type's values, when they are all text, numbers, booleans, null or undefined.
fn scalar_kinds(ty: &Ty) -> Option<String> {
    let parts = match ty {
        Ty::Union(parts) => parts.as_slice(),
        ty => std::slice::from_ref(ty),
    };
    let kinds: Option<Vec<&str>> = parts
        .iter()
        .map(|part| match part {
            Ty::Str => Some("string"),
            Ty::Num => Some("number"),
            Ty::Bool => Some("boolean"),
            Ty::Undefined => Some("undefined"),
            Ty::Null => Some("null"),
            _ => None,
        })
        .collect();
    kinds.map(|kinds| kinds.join("|"))
}

pub(super) struct VarBinding<'a> {
    pub name: &'a str,
    pub span: Span,
    annotation: Option<&'a TyAnn>,
}

fn var_pattern<'a>(pat: &'a Pat, annotation: Option<&'a TyAnn>, out: &mut Vec<VarBinding<'a>>) {
    let mut bindings = Vec::new();
    pat.bindings(&mut bindings);
    out.extend(
        bindings
            .into_iter()
            .map(|(name, span)| VarBinding { name, span, annotation }),
    );
}

pub(super) fn collect_var_declarations<'a>(stmts: &'a [Stmt], out: &mut Vec<VarBinding<'a>>) {
    for stmt in stmts {
        match stmt {
            Stmt::Decl {
                kind: DeclKind::Var,
                pat,
                ann,
                ..
            } => var_pattern(pat, if matches!(pat, Pat::Id(..)) { ann.as_ref() } else { None }, out),
            Stmt::ForOf {
                kind: DeclKind::Var,
                pat,
                ..
            } => var_pattern(pat, None, out),
            Stmt::ForIn {
                kind: Some(DeclKind::Var),
                target,
                ..
            } => {
                if let ExprKind::Ident(name) = &target.kind {
                    out.push(VarBinding {
                        name,
                        span: target.span,
                        annotation: None,
                    });
                }
            }
            _ => {}
        }
        for body in stmt.bodies() {
            collect_var_declarations(body, out);
        }
    }
}

/// An implicit local has no source token; keep it distinct from the function value.
pub(super) fn arguments_binding(f: &Func) -> Span {
    Span {
        start: f.span.end,
        ..f.span
    }
}
