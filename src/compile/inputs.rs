//! Both annotated handlers and explicit field maps produce the same action schema before
//! handlers, admin screens, clients, abilities and OpenAPI consume it.

use super::*;
use crate::extract::Slot;

/// A handler's inferred input: the slot it belongs to, its fields, and its parameter type.
pub type Inferred = (Slot, IndexMap<String, Column>, Ty);

/// A field of an inferred input, in the order the type lists them.
struct Field {
    name: String,
    ty: Ty,
    /// `limit?: number`: the caller may leave it out, and the handler's destructuring default
    /// (`{ limit = 10 }`) applies.
    optional: bool,
}

impl Compiler<'_, '_> {
    /// Resolve explicit fields and annotated parameters before roots compile and admin screens read inputs;
    /// [`apply_inputs`] stores them in the schema.
    pub fn infer_inputs(&mut self, roots: &[Root]) -> (Vec<Inferred>, Vec<Diag>) {
        let mut out = Vec::new();
        let mut errors = Vec::new();
        for root in roots {
            let (what, typed, scheduled) = match &root.slot {
                Slot::ActionHandler { action } => ("query or mutation", self.schema.actions[action].typed_input, false),
                Slot::JobHandler { job } => {
                    let j = &self.schema.jobs[job];
                    ("job", j.typed_input, j.schedule.is_some())
                }
                _ => continue,
            };
            let resolved = if typed {
                self.inferred_input(&root.closure.func, what)
            } else if let Slot::ActionHandler { action } = &root.slot {
                self.field_input(self.schema.actions[action].input.clone())
            } else {
                continue;
            };
            let (input, ty) = match resolved {
                Ok(inferred) => inferred,
                Err(d) => {
                    errors.push(d.phase(crate::diag::Code::Compile));
                    continue;
                }
            };
            if scheduled && input.values().any(|c| !c.optional_on_insert()) {
                errors.push(
                    Diag::new(
                        root.closure.func.span,
                        "a job on a schedule runs with no input, so its handler can't require one",
                    )
                    .help("drop the parameter, or make every field optional with a default: `async (ctx, { days = 7 }: { days?: number }) => ...`")
                    .phase(crate::diag::Code::Compile),
                );
            }
            out.push((root.slot.clone(), input, ty));
        }
        (out, errors)
    }

    fn field_input(&mut self, mut columns: IndexMap<String, Column>) -> Result<(IndexMap<String, Column>, Ty)> {
        self.input_shapes(&mut columns)?;
        let ty = types::action_input(&columns, &types::json_ty);
        Ok((columns, ty))
    }

    /// JSON fields on an action are untrusted wire values. Give them the same
    /// runtime shape check as a handler parameter with the same annotation.
    pub(super) fn input_shapes(&mut self, columns: &mut IndexMap<String, Column>) -> Result<()> {
        for col in columns.values_mut() {
            if let Some(fields) = &mut col.fields {
                self.input_shapes(fields)?;
            }
            if let Some((ann, module, span)) = &col.ts_type {
                let ty = types::runtime_type(self.resolve_ann(ann, *module, &HashMap::new())?);
                if ty.is_nullable() && ty != Ty::Unknown {
                    col.required = col.not_null && !col.omit && col.default.is_none();
                    col.not_null = false;
                }
                let base = ty.non_null();
                col.shape = input_shape(&col.name, &base, *span)?;
                col.inferred = Some(base);
            }
        }
        Ok(())
    }

    /// The input fields of one handler, and the type its second parameter (after `ctx`) has inside the handler.
    fn inferred_input(&mut self, f: &Func, what: &str) -> Result<(IndexMap<String, Column>, Ty)> {
        // Param 0 is `ctx` (after hidden `this` if present); param 1 is the typed input.
        let Some(p) = f.params.get(usize::from(f.receives_this) + 1) else {
            return Ok((IndexMap::new(), Ty::Obj(IndexMap::new())));
        };
        let help = "for a query or mutation use `input: { id: f.integer() }`, or type the second parameter after `ctx`: `async (ctx, { id, limit = 10 }: { id: number; limit?: number }) => ...`";
        if p.rest {
            return err_help(
                p.span,
                format!("a {what} takes one input object, not rest parameters"),
                help,
            );
        }
        // Installed package TypeScript is type-erased; its declared parameter type still names the input.
        let Some(ann) = p.ann.as_ref().or(p.declared.as_ref()) else {
            // `async (input: { ... }, ctx) => ...`: the 0.3 order, with `ctx` second.
            if matches!(&p.pat, Pat::Id(name, _) if name == "ctx") {
                return err_help(
                    p.span,
                    "SpacePress 1.0 handlers take `(ctx, input)`: move `ctx` to the first parameter and the typed input/form fields to the second parameter",
                    help,
                );
            }
            return err_help(
                p.span,
                format!("a {what} without input fields needs a parameter type, and this parameter has none"),
                help,
            );
        };
        let ty = self.resolve_runtime_ann(ann, f.module)?;
        let Ty::Obj(props) = &ty else {
            return err_help(
                p.span,
                format!("the input of a {what} is an object type, not {}", ty.describe()),
                help,
            );
        };
        let mut fields = Vec::new();
        for (name, (t, optional)) in props {
            if !super::is_ascii_identifier(name) {
                return err_help(
                    p.span,
                    format!("`{name}` can't be an input field name"),
                    "use a plain identifier (letters, digits and underscores)",
                );
            }
            // An optional property's undefined is presence, not a value the caller sends.
            let t = if *optional { t.without_undefined() } else { t.clone() };
            fields.push(Field {
                name: name.clone(),
                ty: t,
                optional: *optional,
            });
        }
        let mut input = IndexMap::new();
        for field in fields {
            let col = self.input_column(&field, p.span)?;
            input.insert(field.name, col);
        }
        Ok((input, ty))
    }

    /// One field: a column the runtime validates, typed as the parameter type says.
    fn input_column(&mut self, field: &Field, span: Span) -> Result<Column> {
        let nullable = field.ty.is_nullable() && field.ty != Ty::Unknown;
        let base = field.ty.non_null();
        let mut col = match &base {
            Ty::Num => Column::new(&field.name, ColType::Real),
            Ty::Str => Column::new(&field.name, ColType::Text),
            Ty::Bool => Column::new(&field.name, ColType::Boolean),
            t if let Some(values) = string_literals(t) => {
                let mut c = Column::new(&field.name, ColType::Text);
                c.enum_values = Some(values);
                c
            }
            Ty::Date
            | Ty::Intl(_)
            | Ty::BigInt
            | Ty::Fn(..)
            | Ty::MapOf(..)
            | Ty::SetOf(_)
            | Ty::Url
            | Ty::UrlParams => {
                return err_help(
                    span,
                    format!(
                        "input field `{}` is {}, which JSON can't carry",
                        field.name,
                        base.describe()
                    ),
                    "use string, number, boolean, or arrays and objects of those; a date is an ISO string",
                );
            }
            Ty::Instance(..) | Ty::Class(_) => {
                return err_help(
                    span,
                    format!(
                        "input field `{}` is a class instance, which JSON can't carry",
                        field.name
                    ),
                    "describe the fields it receives with an object type",
                );
            }
            _ => {
                let shape = input_shape(&field.name, &base, span)?;
                let mut c = Column::new(&field.name, ColType::Json);
                c.inferred = Some(base.clone());
                c.shape = shape;
                c
            }
        };
        // Null only where the type says so; left out only where the property is optional. A field
        // the caller leaves out stays out, so the handler reads `undefined` and its destructuring
        // default applies.
        col.not_null = !nullable;
        col.omit = field.optional;
        // `name: string | null` must be sent, as null or a string; only `name?:` may be left out.
        col.required = nullable && !field.optional;
        Ok(col)
    }
}

fn input_shape(name: &str, base: &Ty, span: Span) -> Result<Option<serde_json::Value>> {
    // As for `json<T>()`: what JSON brings back must still be a T.
    if !assignable(&types::json_wire_type(base), base) {
        return err_help(
            span,
            format!(
                "input field `{}` is {}, which JSON can't carry exactly",
                name,
                base.describe()
            ),
            "use string, number, boolean, null, or arrays and objects of those",
        );
    }
    // `unknown` is any JSON value; every other type is checked against its JSON Schema.
    let shape = if *base == Ty::Unknown {
        None
    } else {
        let Some(shape) = crate::wordpress::abilities::input_schema(base) else {
            return err_help(
                span,
                format!(
                    "input field `{}` is {}, which has no JSON shape the site can check",
                    name,
                    base.describe()
                ),
                "use string, number, boolean, null, arrays, objects, a union of scalars, or `unknown` for any JSON; for a union of objects, take one object type with a `kind` field",
            );
        };
        Some(shape)
    };
    Ok(shape)
}

/// `string` literals of a union like `"asc" | "desc"`, or None.
fn string_literals(t: &Ty) -> Option<Vec<String>> {
    match t {
        Ty::Union(items) => items.iter().map(|t| t.str_literal().map(str::to_string)).collect(),
        t => t.str_literal().map(|s| vec![s.to_string()]),
    }
}

/// Stores what [`Compiler::infer_inputs`] found.
pub fn apply_inputs(schema: &mut Schema, inputs: Vec<Inferred>) {
    for (slot, input, ty) in inputs {
        match slot {
            Slot::ActionHandler { action } => {
                let a = schema.actions.get_mut(&action).expect("action");
                a.input = input;
                a.input_ty = Some(ty);
            }
            Slot::JobHandler { job } => {
                let j = schema.jobs.get_mut(&job).expect("job");
                j.input = input;
                j.input_ty = Some(ty);
            }
            _ => unreachable!("only handlers have inferred inputs"),
        }
    }
}
