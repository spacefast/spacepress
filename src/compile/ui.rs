//! `"spacepress/ui"` and `"@spacepress/ui"` compiled in Server TSX:
//! zero-React interactive UI primitives (`Tabs`, `Disclosure`, `Modal`, `CopyButton`, `ThemeToggle`)
//! that emit SSR HTML + `@wordpress/interactivity` directives via `\SpacePress\Render\Ui`.
use super::*;

impl Compiler<'_, '_> {
    /// The `"spacepress/ui"` / `"@spacepress/ui"` export an identifier names, if it does.
    pub(super) fn ui_builtin(&mut self, e: &Expr) -> Result<Option<&'static str>> {
        let ExprKind::Ident(n) = &e.kind else { return Ok(None) };
        Ok(match self.resolve(n, e.span)? {
            Resolved::Value(Value::Builtin(Builtin::Ui(name)), _) => Some(name),
            _ => None,
        })
    }

    /// Compiles a built-in UI primitive JSX element (`<Tabs>`, `<Disclosure>`, `<Modal>`,
    /// `<CopyButton>`, `<ThemeToggle>`) to its `\\SpacePress\\Render\\Ui::*` PHP call.
    pub(super) fn ui_component(&mut self, name: &str, props: &Expr, span: Span) -> Result<Out> {
        let named = super::app::named_props(name, props, span, "write each prop out explicitly")?;
        let spec = UI_SPECS
            .iter()
            .find(|spec| spec.name == name)
            .unwrap_or_else(|| unreachable!("unknown UI builtin `{name}`"));
        for &(k, v) in &named {
            if !spec.allowed.contains(&k) {
                let mut d = Diag::new(v.span, format!("`<{name}>` has no `{k}` prop"));
                if let Some(s) = suggest(k, spec.allowed.iter().copied()) {
                    d = d.help(format!("did you mean `{s}`?"));
                } else {
                    d = d.help(format!("supported props: {}", spec.allowed.join(", ")));
                }
                return Err(d);
            }
        }

        let get = |k: &str| named.iter().find(|(n, _)| *n == k).map(|(_, v)| *v);
        let compile = |this: &mut Self, k: &str, v: &Expr, want: Want| -> Result<String> {
            let out = this.value(v)?;
            if let Some(w) = want.ty()
                && !assignable(&out.ty, &w)
            {
                return err(
                    v.span,
                    format!("`<{name} {k}>` takes {}, not {}", w.describe(), out.ty.describe()),
                );
            }
            Ok(out.php)
        };

        let mut php_entries = Vec::new();
        if let Some((k, want, help)) = spec.required {
            let Some(v) = get(k) else {
                return err_help(span, format!("`<{name}>` needs `{k}`"), help);
            };
            php_entries.push(format!("{} => {}", php_str(k), compile(self, k, v, want)?));
        }
        for &(k, want) in spec.optional {
            if let Some(v) = get(k) {
                let php = compile(self, k, v, want)?;
                // An explicit `null` is the same as leaving the prop out.
                if php != "null" {
                    php_entries.push(format!("{} => {php}", php_str(k)));
                }
            }
        }
        Ok(Out::atom(
            format!("\\SpacePress\\Render\\Ui::{}([{}])", spec.php, php_entries.join(", ")),
            Ty::Html,
        ))
    }
}

/// The type a UI primitive's prop must have.
#[derive(Clone, Copy)]
enum Want {
    Any,
    Str,
    OptStr,
    OptBool,
    OptNum,
}

impl Want {
    fn ty(self) -> Option<Ty> {
        let optional = |t| Ty::union([t, Ty::Null, Ty::Undefined]);
        match self {
            Want::Any => None,
            Want::Str => Some(Ty::Str),
            Want::OptStr => Some(optional(Ty::Str)),
            Want::OptBool => Some(optional(Ty::Bool)),
            Want::OptNum => Some(optional(Ty::Num)),
        }
    }
}

/// One `"spacepress/ui"` component: its `\\SpacePress\\Render\\Ui` method, the props it takes (in
/// the order the help lists them), the prop it needs, and its other props in emission order.
struct UiSpec {
    name: &'static str,
    php: &'static str,
    allowed: &'static [&'static str],
    required: Option<(&'static str, Want, &'static str)>,
    optional: &'static [(&'static str, Want)],
}

const UI_SPECS: &[UiSpec] = &[
    UiSpec {
        name: "Tabs",
        php: "tabs",
        allowed: &["items", "defaultTab", "label", "id", "className"],
        required: Some((
            "items",
            Want::Any,
            "write `<Tabs items={[{ id: \"a\", label: \"Tab A\", content: <p>...</p> }]} />`",
        )),
        optional: &[
            ("defaultTab", Want::OptStr),
            ("label", Want::OptStr),
            ("id", Want::OptStr),
            ("className", Want::OptStr),
        ],
    },
    UiSpec {
        name: "Disclosure",
        php: "disclosure",
        allowed: &["summary", "defaultOpen", "id", "className", "children"],
        required: Some((
            "summary",
            Want::Any,
            "write `<Disclosure summary=\"More info\"><p>Details</p></Disclosure>`",
        )),
        optional: &[
            ("defaultOpen", Want::OptBool),
            ("id", Want::OptStr),
            ("className", Want::OptStr),
            ("children", Want::Any),
        ],
    },
    UiSpec {
        name: "Modal",
        php: "modal",
        allowed: &[
            "trigger",
            "title",
            "defaultOpen",
            "closeLabel",
            "id",
            "className",
            "children",
        ],
        required: Some((
            "trigger",
            Want::Any,
            "write `<Modal trigger=\"Open\" title=\"Details\"><p>Body</p></Modal>`",
        )),
        optional: &[
            ("defaultOpen", Want::OptBool),
            ("title", Want::OptStr),
            ("closeLabel", Want::OptStr),
            ("id", Want::OptStr),
            ("className", Want::OptStr),
            ("children", Want::Any),
        ],
    },
    UiSpec {
        name: "CopyButton",
        php: "copyButton",
        allowed: &["text", "label", "copiedLabel", "timeout", "id", "className", "children"],
        required: Some((
            "text",
            Want::Str,
            "write `<CopyButton text=\"npm install spacepress\" />`",
        )),
        optional: &[
            ("label", Want::OptStr),
            ("copiedLabel", Want::OptStr),
            ("id", Want::OptStr),
            ("className", Want::OptStr),
            ("timeout", Want::OptNum),
            ("children", Want::Any),
        ],
    },
    UiSpec {
        name: "ThemeToggle",
        php: "themeToggle",
        allowed: &[
            "defaultTheme",
            "storageKey",
            "lightLabel",
            "darkLabel",
            "label",
            "id",
            "className",
        ],
        required: None,
        optional: &[
            ("defaultTheme", Want::OptStr),
            ("storageKey", Want::OptStr),
            ("lightLabel", Want::OptStr),
            ("darkLabel", Want::OptStr),
            ("label", Want::OptStr),
            ("id", Want::OptStr),
            ("className", Want::OptStr),
        ],
    },
];
