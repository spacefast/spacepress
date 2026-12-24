//! Static JSX at build time: the markup `\SpacePress\Html::element` renders for an intrinsic element
//! whose tag and attributes are all literal strings or booleans, so the compiler can emit it as one
//! string (`Compiler::jsx_element`). This follows runtime/SpacePress/Html.php byte for byte; an element
//! it can't reproduce exactly (`None`) stays on the runtime path. The tables are copies of
//! Html.php's, and a test checks they still are.

/// A literal attribute value: `name="text"`, `name={42}`, a bare `name` or `name={true}`, `name={false}`.
#[derive(Clone, Copy)]
pub(super) enum Lit<'a> {
    Str(&'a str),
    Bool(bool),
    Num(f64),
}

/// An attribute value on a foldable intrinsic element: literal or dynamic PHP expression.
#[derive(Clone, Copy)]
pub(super) enum AttrVal<'a> {
    Lit(Lit<'a>),
    Dyn { php: &'a str, pure: bool },
}

/// One fragment of a compiled open tag (`<tag ...`), either static markup or a PHP string expression.
pub(super) enum TagPart {
    Static(String),
    Dyn(String),
}

/// Whether `Html::element` renders `tag` from its attributes and children alone. Form controls
/// (value and checked handling, attribute order), `pre`/`listing` (a doubled leading newline that
/// depends on the child) and custom elements (their own attribute rules) are left to it.
pub(super) fn foldable_tag(tag: &str) -> bool {
    !matches!(
        tag,
        "input" | "textarea" | "select" | "option" | "button" | "form" | "pre" | "listing"
    ) && !tag.contains('-')
}

/// HTML void elements, by the exact tag `Html::element` receives.
pub(super) fn is_void(tag: &str) -> bool {
    VOID.contains(&tag)
}

/// `<tag` followed by its attributes (static and/or dynamic), as `Html::element` writes them
/// (without the closing `>` or `/>`); `None` when an attribute's rendering or side-effect/override
/// semantics stay on `Html::element`.
pub(super) fn open_tag_parts(tag: &str, attrs: &[(&str, AttrVal<'_>)]) -> Option<Vec<TagPart>> {
    // `<img src={...}>` can inject `width`/`height`/`srcSet` via `Assets::metaForUrl`, and
    // `fetchPriority="high"` triggers `Assets::preloadImage`: keep those on `Html::element`.
    if tag == "img" {
        if attrs
            .iter()
            .any(|(name, _)| matches!(*name, "fetchPriority" | "fetchpriority"))
        {
            return None;
        }
        let dynamic_src = attrs
            .iter()
            .any(|(name, val)| *name == "src" && matches!(val, AttrVal::Dyn { .. }));
        if dynamic_src {
            let has_dim = attrs.iter().any(|(name, _)| matches!(*name, "width" | "height"));
            let has_srcset = attrs.iter().any(|(name, _)| matches!(*name, "srcSet" | "srcset"));
            if !(has_dim && has_srcset) {
                return None;
            }
        }
    }

    if attrs.iter().all(|(_, v)| matches!(v, AttrVal::Lit(_))) {
        let lits: Vec<(&str, Lit)> = attrs
            .iter()
            .map(|(n, v)| match v {
                AttrVal::Lit(l) => (*n, *l),
                AttrVal::Dyn { .. } => unreachable!(),
            })
            .collect();
        return open_tag(tag, &lits).map(|s| vec![TagPart::Static(s)]);
    }

    // Repeated attribute names keep first position and last value in PHP array literals; leave
    // dynamic duplicate names to `Html::element` so evaluation order and override semantics stay exact.
    for (i, (name, _)) in attrs.iter().enumerate() {
        if attrs[i + 1..].iter().any(|(other, _)| other == name) {
            return None;
        }
    }

    let mut parts = vec![TagPart::Static(format!("<{tag}"))];
    for &(name, value) in attrs {
        match value {
            AttrVal::Lit(lit) => {
                if let Some(s) = literal_attr_fragment(tag, name, lit)?
                    && !s.is_empty()
                {
                    parts.push(TagPart::Static(s));
                }
            }
            AttrVal::Dyn { php, pure } => {
                dynamic_attr_parts(tag, name, php, pure, &mut parts)?;
            }
        }
    }
    Some(parts)
}

/// One literal attribute rendered identically to `Html::attributes` + `Html::attribute`.
/// Returns `None` when the attribute must stay on `Html::element`, `Some(None)` when skipped,
/// or `Some(Some(markup))` when rendered.
fn literal_attr_fragment(tag: &str, name: &str, value: Lit) -> Option<Option<String>> {
    let Name::Keep { folded, is_url, .. } = normalize(name)? else {
        return Some(None);
    };
    if is_url
        && let Lit::Str(text) = value
        && !super::safe_url(text)
        && !super::safe_data_media_url(tag, &folded, text)
    {
        return Some(None);
    }
    Some(Some(attribute(name, value, tag)?))
}

/// How `Html::attributes` treats an attribute name before rendering its value.
enum Name<'a> {
    /// Dropped: React-only props, unsafe names, event handlers and `srcdoc`.
    Skip,
    /// Rendered as `written`; `folded` is the lowercased name with `xlink:` folded to `xlink`.
    Keep {
        written: &'a str,
        folded: String,
        is_url: bool,
    },
}

/// The name handling shared by literal and dynamic attributes; `None` for a non-ASCII name and for
/// `children`, which stay on `Html::element`.
fn normalize(name: &str) -> Option<Name<'_>> {
    // The element's content, which `Html::element` places.
    if name == "children" {
        return None;
    }
    if matches!(
        name,
        "key" | "ref" | "suppressContentEditableWarning" | "suppressHydrationWarning"
    ) {
        return Some(Name::Skip);
    }
    let written = alias(name).unwrap_or(if name == "xlinkHref" { "xlink:href" } else { name });
    if !written.is_ascii() {
        return None;
    }
    if !safe_ascii_name(written) {
        return Some(Name::Skip);
    }
    let lower = written.to_ascii_lowercase();
    let folded = match lower.strip_prefix("xlink:") {
        Some(rest) => format!("xlink{rest}"),
        None => lower,
    };
    if (folded.len() > 2 && folded.starts_with("on")) || folded == "srcdoc" {
        return Some(Name::Skip);
    }
    let is_url = URL.contains(&folded.as_str()) || URL.contains(&folded.strip_prefix("xlink").unwrap_or(&folded));
    Some(Name::Keep {
        written,
        folded,
        is_url,
    })
}

/// Whether a name may render a boolean value: `data-*` and `aria-*`, case-insensitively.
fn data_or_aria(name: &str) -> bool {
    name.get(..5)
        .map(str::to_ascii_lowercase)
        .is_some_and(|p| p == "data-" || p == "aria-")
}

/// Whether `name` is an `on*` event handler, case-insensitively.
fn event_handler(name: &str) -> bool {
    name.len() > 2 && name.get(..2).is_some_and(|p| p.eq_ignore_ascii_case("on"))
}

/// Append fragments for one dynamic attribute, matching `Html::attributes` + `Html::attribute` byte for byte.
/// Uses mixed-safe runtime single-attribute helpers so unchecked `as T` / `!` casts can never trigger
/// PHP `TypeError` or misrender leaked `null`/`undefined`/wrong-typed values.
fn dynamic_attr_parts(tag: &str, name: &str, php: &str, pure: bool, parts: &mut Vec<TagPart>) -> Option<()> {
    let push_discard = |parts: &mut Vec<TagPart>| {
        if !pure {
            parts.push(TagPart::Dyn(format!("((null === ({php})) ? '' : '')")));
        }
    };
    let Name::Keep {
        written,
        folded,
        is_url,
    } = normalize(name)?
    else {
        push_discard(parts);
        return Some(());
    };
    if is_url {
        let drop_empty = name == "src" || (name == "href" && tag != "a");
        let data_media_tag = if folded == "src" && matches!(tag, "img" | "audio" | "video" | "source") {
            tag
        } else {
            ""
        };
        let call = if !drop_empty && data_media_tag.is_empty() {
            format!("\\SpacePress\\Html::url_attr({}, {php})", super::php_str(written))
        } else if data_media_tag.is_empty() {
            format!("\\SpacePress\\Html::url_attr({}, {php}, true)", super::php_str(written))
        } else {
            format!(
                "\\SpacePress\\Html::url_attr({}, {php}, {drop_empty}, {})",
                super::php_str(written),
                super::php_str(data_media_tag)
            )
        };
        parts.push(TagPart::Dyn(call));
        return Some(());
    }
    if name.eq_ignore_ascii_case("style") {
        parts.push(TagPart::Dyn(format!("\\SpacePress\\Html::style_attr({php})")));
        return Some(());
    }
    if matches!(name, "defaultValue" | "defaultChecked" | "innerHTML") {
        push_discard(parts);
        return Some(());
    }
    if matches!(name, "autoFocus" | "multiple" | "muted") || BOOLEAN.contains(&name) {
        let attr_name = if matches!(name, "autoFocus" | "multiple" | "muted") {
            name.to_ascii_lowercase()
        } else {
            name.to_string()
        };
        parts.push(TagPart::Dyn(format!(
            "\\SpacePress\\Html::bool_attr({}, {php})",
            super::php_str(&attr_name)
        )));
        return Some(());
    }
    if BOOLEANISH.contains(&name) {
        parts.push(TagPart::Dyn(format!(
            "\\SpacePress\\Html::attr({}, {php}, true)",
            super::php_str(name)
        )));
        return Some(());
    }
    if matches!(name, "capture" | "download") {
        parts.push(TagPart::Dyn(format!(
            "\\SpacePress\\Html::overloaded_bool_attr({}, {php})",
            super::php_str(name)
        )));
        return Some(());
    }
    if matches!(name, "cols" | "rows" | "size" | "span" | "rowSpan" | "start") {
        return None;
    }
    if event_handler(name) {
        push_discard(parts);
        return Some(());
    }
    if data_or_aria(written) {
        parts.push(TagPart::Dyn(format!(
            "\\SpacePress\\Html::attr({}, {php}, true)",
            super::php_str(written)
        )));
    } else {
        parts.push(TagPart::Dyn(format!(
            "\\SpacePress\\Html::attr({}, {php})",
            super::php_str(written)
        )));
    }
    Some(())
}

/// `<tag` followed by its attributes, as `Html::element` writes them (without the closing `>` or
/// `/>`); `None` when an attribute's rendering isn't reproduced here.
pub(super) fn open_tag(tag: &str, attrs: &[(&str, Lit)]) -> Option<String> {
    // A PHP array literal: a repeated name keeps its first position and takes its last value.
    let mut merged: Vec<(&str, Lit)> = Vec::new();
    for &(name, value) in attrs {
        match merged.iter_mut().find(|(n, _)| *n == name) {
            Some(slot) => slot.1 = value,
            None => merged.push((name, value)),
        }
    }
    let mut out = format!("<{tag}");
    // Html::attributes.
    for (name, value) in merged {
        if let Some(fragment) = literal_attr_fragment(tag, name, value)? {
            out.push_str(&fragment);
        }
    }
    Some(out)
}

/// Html::attribute: one attribute of an HTML or SVG element.
fn attribute(name: &str, value: Lit, tag: &str) -> Option<String> {
    // Js::str and Js::truthy of the value.
    let num_buf: String;
    let text: &str = match value {
        Lit::Str(s) => s,
        Lit::Bool(true) => "true",
        Lit::Bool(false) => "false",
        Lit::Num(n) => {
            if !n.is_finite() {
                return None;
            }
            num_buf = if n == 0.0 {
                "0".to_string()
            } else if n.fract() == 0.0 && n.abs() < 1e15 {
                format!("{}", n as i64)
            } else {
                return None;
            };
            &num_buf
        }
    };
    let truthy = match value {
        Lit::Str(s) => !s.is_empty(),
        Lit::Bool(b) => b,
        Lit::Num(n) => n != 0.0 && !n.is_nan(),
    };
    let escape = super::jsx_escape;
    if name.eq_ignore_ascii_case("style") {
        return None;
    }
    if matches!(name, "href" | "src" | "action" | "formAction" | "xlinkHref") {
        let url = match value {
            Lit::Str(url) => url,
            Lit::Bool(_) => return Some(String::new()),
            Lit::Num(_) => return None,
        };
        if url.is_empty() && (name == "src" || (name == "href" && tag != "a")) {
            return Some(String::new());
        }
        let name = if name == "xlinkHref" { "xlink:href" } else { name };
        return Some(format!(" {name}=\"{}\"", escape(url)));
    }
    if matches!(name, "defaultValue" | "defaultChecked" | "innerHTML") {
        return Some(String::new());
    }
    if matches!(name, "autoFocus" | "multiple" | "muted") {
        return Some(if truthy {
            format!(" {}=\"\"", name.to_ascii_lowercase())
        } else {
            String::new()
        });
    }
    if BOOLEAN.contains(&name) {
        return Some(if truthy { format!(" {name}=\"\"") } else { String::new() });
    }
    if BOOLEANISH.contains(&name) {
        return Some(format!(" {name}=\"{}\"", escape(text)));
    }
    if matches!(name, "capture" | "download") {
        return match value {
            Lit::Bool(true) => Some(format!(" {name}=\"\"")),
            Lit::Bool(false) => Some(String::new()),
            Lit::Str(s) => Some(format!(" {name}=\"{}\"", escape(s))),
            Lit::Num(_) => None,
        };
    }
    // Numeric attributes go through JavaScript's ToNumber: left to the runtime.
    if matches!(name, "cols" | "rows" | "size" | "span" | "rowSpan" | "start") {
        return None;
    }
    if event_handler(name) {
        return Some(String::new());
    }
    let name = alias(name).unwrap_or(name);
    if matches!(value, Lit::Bool(_)) && !data_or_aria(name) {
        return Some(String::new());
    }
    Some(format!(" {name}=\"{}\"", escape(text)))
}

fn alias(name: &str) -> Option<&'static str> {
    ALIASES.iter().find(|(from, _)| *from == name).map(|(_, to)| *to)
}

/// React's VALID_ATTRIBUTE_NAME_REGEX (Html::safeName) on an ASCII name.
pub(super) fn safe_ascii_name(name: &str) -> bool {
    let mut chars = name.chars();
    chars
        .next()
        .is_some_and(|c| c.is_ascii_alphabetic() || c == '_' || c == ':')
        && chars.all(|c| c.is_ascii_alphanumeric() || matches!(c, '_' | ':' | '-' | '.'))
}

const ALIASES: &[(&str, &str)] = &[
    ("className", "class"),
    ("htmlFor", "for"),
    ("tabIndex", "tabindex"),
    ("acceptCharset", "accept-charset"),
    ("httpEquiv", "http-equiv"),
    ("crossOrigin", "crossorigin"),
    ("accentHeight", "accent-height"),
    ("alignmentBaseline", "alignment-baseline"),
    ("arabicForm", "arabic-form"),
    ("baselineShift", "baseline-shift"),
    ("capHeight", "cap-height"),
    ("clipPath", "clip-path"),
    ("clipRule", "clip-rule"),
    ("colorInterpolation", "color-interpolation"),
    ("colorInterpolationFilters", "color-interpolation-filters"),
    ("colorProfile", "color-profile"),
    ("colorRendering", "color-rendering"),
    ("dominantBaseline", "dominant-baseline"),
    ("enableBackground", "enable-background"),
    ("fillOpacity", "fill-opacity"),
    ("fillRule", "fill-rule"),
    ("floodColor", "flood-color"),
    ("floodOpacity", "flood-opacity"),
    ("fontFamily", "font-family"),
    ("fontSize", "font-size"),
    ("fontSizeAdjust", "font-size-adjust"),
    ("fontStretch", "font-stretch"),
    ("fontStyle", "font-style"),
    ("fontVariant", "font-variant"),
    ("fontWeight", "font-weight"),
    ("glyphName", "glyph-name"),
    ("glyphOrientationHorizontal", "glyph-orientation-horizontal"),
    ("glyphOrientationVertical", "glyph-orientation-vertical"),
    ("horizAdvX", "horiz-adv-x"),
    ("horizOriginX", "horiz-origin-x"),
    ("imageRendering", "image-rendering"),
    ("letterSpacing", "letter-spacing"),
    ("lightingColor", "lighting-color"),
    ("markerEnd", "marker-end"),
    ("markerMid", "marker-mid"),
    ("markerStart", "marker-start"),
    ("overlinePosition", "overline-position"),
    ("overlineThickness", "overline-thickness"),
    ("paintOrder", "paint-order"),
    ("panose-1", "panose-1"),
    ("pointerEvents", "pointer-events"),
    ("renderingIntent", "rendering-intent"),
    ("shapeRendering", "shape-rendering"),
    ("stopColor", "stop-color"),
    ("stopOpacity", "stop-opacity"),
    ("strikethroughPosition", "strikethrough-position"),
    ("strikethroughThickness", "strikethrough-thickness"),
    ("strokeDasharray", "stroke-dasharray"),
    ("strokeDashoffset", "stroke-dashoffset"),
    ("strokeLinecap", "stroke-linecap"),
    ("strokeLinejoin", "stroke-linejoin"),
    ("strokeMiterlimit", "stroke-miterlimit"),
    ("strokeOpacity", "stroke-opacity"),
    ("strokeWidth", "stroke-width"),
    ("textAnchor", "text-anchor"),
    ("textDecoration", "text-decoration"),
    ("textRendering", "text-rendering"),
    ("transformOrigin", "transform-origin"),
    ("underlinePosition", "underline-position"),
    ("underlineThickness", "underline-thickness"),
    ("unicodeBidi", "unicode-bidi"),
    ("unicodeRange", "unicode-range"),
    ("unitsPerEm", "units-per-em"),
    ("vAlphabetic", "v-alphabetic"),
    ("vHanging", "v-hanging"),
    ("vIdeographic", "v-ideographic"),
    ("vMathematical", "v-mathematical"),
    ("vectorEffect", "vector-effect"),
    ("vertAdvY", "vert-adv-y"),
    ("vertOriginX", "vert-origin-x"),
    ("vertOriginY", "vert-origin-y"),
    ("wordSpacing", "word-spacing"),
    ("writingMode", "writing-mode"),
    ("xmlnsXlink", "xmlns:xlink"),
    ("xHeight", "x-height"),
    ("xlinkActuate", "xlink:actuate"),
    ("xlinkArcrole", "xlink:arcrole"),
    ("xlinkRole", "xlink:role"),
    ("xlinkShow", "xlink:show"),
    ("xlinkTitle", "xlink:title"),
    ("xlinkType", "xlink:type"),
    ("xmlBase", "xml:base"),
    ("xmlLang", "xml:lang"),
    ("xmlSpace", "xml:space"),
];

const VOID: &[&str] = &[
    "area", "base", "br", "col", "embed", "hr", "img", "input", "keygen", "link", "meta", "param", "source", "track",
    "wbr", "menuitem",
];

const BOOLEAN: &[&str] = &[
    "allowFullScreen",
    "async",
    "autoPlay",
    "controls",
    "default",
    "defer",
    "disabled",
    "disablePictureInPicture",
    "disableRemotePlayback",
    "formNoValidate",
    "hidden",
    "inert",
    "loop",
    "noModule",
    "noValidate",
    "open",
    "playsInline",
    "readOnly",
    "required",
    "reversed",
    "scoped",
    "seamless",
    "itemScope",
];

const BOOLEANISH: &[&str] = &[
    "contentEditable",
    "spellCheck",
    "draggable",
    "value",
    "autoReverse",
    "externalResourcesRequired",
    "focusable",
    "preserveAlpha",
];

pub(super) const URL: &[&str] = &[
    "href",
    "src",
    "action",
    "formaction",
    "xlinkhref",
    "data",
    "ping",
    "poster",
    "background",
    "cite",
    "codebase",
    "longdesc",
    "manifest",
    "srcset",
    "imagesrcset",
    "icon",
    "profile",
    "usemap",
    "lowsrc",
    "dynsrc",
    "archive",
    "classid",
];

#[cfg(test)]
mod tests {
    use super::*;

    /// The tables are Html.php's, entry for entry and in order.
    #[test]
    fn tables_match_the_runtime() {
        let php = include_str!("../../runtime/SpacePress/Html.php");
        let body = |name: &str| {
            php.split_once(&format!("private const {name} "))
                .and_then(|(_, rest)| rest.split_once('='))
                .and_then(|(_, rest)| rest.split_once(';'))
                .expect(name)
                .0
        };
        let quoted = regex::Regex::new(r"'([^']*)'\s*=>\s*(?:'([^']*)'|true)").unwrap();
        let pairs = |name: &str| -> Vec<(String, String)> {
            quoted
                .captures_iter(body(name))
                .map(|c| (c[1].to_string(), c.get(2).map_or("", |m| m.as_str()).to_string()))
                .collect()
        };
        let keys = |name: &str| pairs(name).into_iter().map(|(k, _)| k).collect::<Vec<_>>();
        assert_eq!(
            pairs("ALIASES"),
            ALIASES
                .iter()
                .map(|(a, b)| (a.to_string(), b.to_string()))
                .collect::<Vec<_>>()
        );
        assert_eq!(keys("VOID"), VOID);
        assert_eq!(keys("BOOLEAN"), BOOLEAN);
        assert_eq!(keys("BOOLEANISH"), BOOLEANISH);
        assert_eq!(keys("URL"), URL);
    }

    /// Every tag, attribute name and literal value below, alone and in pairs, rendered here and by
    /// `\\SpacePress\\Html::element` in PHP: the same bytes, or `None` here.
    #[test]
    fn open_tag_matches_html_element_in_php() {
        if std::process::Command::new("php").arg("-v").output().is_err() {
            return;
        }
        let tags = [
            "div",
            "a",
            "img",
            "br",
            "svg",
            "use",
            "td",
            "p",
            "video",
            "iframe",
            "foreignObject",
            "hr",
        ];
        let mut names: Vec<&str> = ALIASES.iter().map(|(name, _)| *name).collect();
        names.extend(BOOLEAN);
        names.extend(BOOLEANISH);
        names.extend(URL);
        names.extend([
            "href",
            "src",
            "action",
            "formAction",
            "xlinkHref",
            "xlink:href",
            "defaultValue",
            "defaultChecked",
            "innerHTML",
            "autoFocus",
            "multiple",
            "muted",
            "capture",
            "download",
            "children",
            "key",
            "ref",
            "suppressHydrationWarning",
            "onClick",
            "ONCLICK",
            "on",
            "data-x",
            "aria-label",
            "DATA-y",
            "srcDoc",
            "srcdoc",
            "id",
            "title",
            "class",
            "for",
            "HREF",
            "Src",
            "XLINK:HREF",
            "xlinkhref",
            "a.b",
            "_x",
            ":x",
            "x-",
            "1x",
            "a b",
            "a\n",
            "lang",
            "dir",
        ]);
        let values = [
            Lit::Str(""),
            Lit::Str("x"),
            Lit::Str("javascript:alert(1)"),
            Lit::Str(" JavaScript:x"),
            Lit::Str("//evil.example"),
            Lit::Str("https://ok.example/?a=1&b=2"),
            Lit::Str("<&\"'>"),
            Lit::Str("0"),
            Lit::Str("false"),
            Lit::Str("é ü"),
            Lit::Bool(true),
            Lit::Bool(false),
        ];
        let mut cases: Vec<(&str, Vec<(&str, Lit)>)> = Vec::new();
        for tag in tags {
            for name in &names {
                for value in values {
                    cases.push((tag, vec![(name, value)]));
                }
            }
        }
        // Pairs, repeated names and orders.
        for (a, b) in [
            ("id", "className"),
            ("className", "id"),
            ("id", "id"),
            ("hidden", "hidden"),
            ("href", "title"),
        ] {
            for value in values {
                cases.push(("a", vec![(a, value), (b, Lit::Str("2"))]));
                cases.push(("div", vec![(a, Lit::Str("1")), (b, value)]));
            }
        }
        let mut php = String::from("<?php\nrequire $argv[1];\n$cases = [\n");
        let mut expected = Vec::new();
        for (tag, attrs) in &cases {
            let Some(open) = open_tag(tag, attrs) else { continue };
            let html = if is_void(tag) {
                format!("{open}/>")
            } else {
                format!("{open}></{tag}>")
            };
            expected.push(html);
            let attrs: Vec<String> = attrs
                .iter()
                .map(|(name, value)| {
                    let value = match value {
                        Lit::Str(s) => super::super::php_str(s),
                        Lit::Bool(b) => b.to_string(),
                        Lit::Num(n) => format!("{n}"),
                    };
                    format!("{} => {value}", super::super::php_str(name))
                })
                .collect();
            php.push_str(&format!(
                "    [{}, [{}]],\n",
                super::super::php_str(tag),
                attrs.join(", ")
            ));
        }
        php.push_str("];\nforeach ($cases as [$tag, $attrs]) { echo json_encode(\\SpacePress\\Html::element($tag, $attrs)->html()), \"\\n\"; }\n");
        let dir = tempfile::tempdir().unwrap();
        let script = dir.path().join("cases.php");
        std::fs::write(&script, php).unwrap();
        let runtime = concat!(env!("CARGO_MANIFEST_DIR"), "/runtime/SpacePress/bootstrap.php");
        let out = std::process::Command::new("php")
            .arg(&script)
            .arg(runtime)
            .output()
            .unwrap();
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
        let rendered: Vec<String> = String::from_utf8(out.stdout)
            .unwrap()
            .lines()
            .map(|line| serde_json::from_str(line).unwrap())
            .collect();
        assert_eq!(rendered.len(), expected.len());
        let mut mismatches = Vec::new();
        for ((want, got), (tag, attrs)) in rendered
            .iter()
            .zip(&expected)
            .zip(cases.iter().filter(|(t, a)| open_tag(t, a).is_some()))
        {
            if want != got {
                let attrs: Vec<String> = attrs.iter().map(|(n, _)| n.to_string()).collect();
                mismatches.push(format!("<{tag}> {attrs:?}: php {want} / rust {got}"));
            }
        }
        assert!(
            mismatches.is_empty(),
            "{} of {}:\n{}",
            mismatches.len(),
            expected.len(),
            mismatches.join("\n")
        );
        // Most cases fold; the rest (style, numeric attributes, non-ASCII names) stay at run time.
        assert!(
            expected.len() * 10 > cases.len() * 9,
            "{} of {} folded",
            expected.len(),
            cases.len()
        );
    }

    #[test]
    fn literal_attributes_render_as_the_runtime_does() {
        let open = |tag: &str, attrs: &[(&str, Lit)]| open_tag(tag, attrs).unwrap();
        assert_eq!(
            open(
                "a",
                &[
                    ("className", Lit::Str("x")),
                    ("href", Lit::Str("")),
                    ("hidden", Lit::Bool(true))
                ]
            ),
            r#"<a class="x" href="" hidden="""#
        );
        assert_eq!(open("img", &[("src", Lit::Str(""))]), "<img");
        assert_eq!(
            open("div", &[("draggable", Lit::Bool(true)), ("data-x", Lit::Bool(false))]),
            r#"<div draggable="true" data-x="false""#
        );
        assert_eq!(open("div", &[("title", Lit::Bool(true))]), "<div");
        assert_eq!(open("a", &[("href", Lit::Str("javascript:x"))]), "<a");
        assert_eq!(
            open("p", &[("id", Lit::Str("a")), ("id", Lit::Str("b"))]),
            r#"<p id="b""#
        );
        assert_eq!(
            open("p", &[("title", Lit::Str("<\"&'>"))]),
            r#"<p title="&lt;&quot;&amp;&#x27;&gt;""#
        );
        assert!(open_tag("td", &[("rowSpan", Lit::Str("2"))]).is_none());
        assert!(open_tag("p", &[("style", Lit::Str("color:red"))]).is_none());
    }

    /// Dynamic attributes lowered via `open_tag_parts` render byte-for-byte identically to
    /// `\SpacePress\Html::element` across all tags, attribute categories, and PHP runtime values.
    #[test]
    fn open_tag_parts_dynamic_matches_html_element_in_php() {
        if std::process::Command::new("php").arg("-v").output().is_err() {
            return;
        }
        let tags = ["div", "a", "area", "svg", "use", "video", "audio", "source", "p", "hr"];
        let names = [
            "className",
            "htmlFor",
            "tabIndex",
            "id",
            "title",
            "data-x",
            "aria-hidden",
            "href",
            "HREF",
            "src",
            "SRC",
            "action",
            "formAction",
            "xlinkHref",
            "xlink:href",
            "poster",
            "cite",
            "data",
            "hidden",
            "disabled",
            "open",
            "autoFocus",
            "multiple",
            "muted",
            "draggable",
            "spellCheck",
            "contentEditable",
            "capture",
            "download",
            "key",
            "defaultValue",
            "defaultChecked",
            "innerHTML",
            "strokeWidth",
            "fillRule",
            "rowSpan",
            "cols",
            "a b",
            "1x",
        ];
        let values: &[(&str, &str)] = &[
            ("str_empty", "''"),
            ("str_plain", "'hello'"),
            ("str_esc", "'<&\"\\x27>'"),
            ("str_js", "'javascript:alert(1)'"),
            ("str_tab_js", "\"java\\tscript:x\""),
            ("str_proto", "'//evil.example'"),
            ("str_https", "'https://ok.example/?a=1&b=2'"),
            ("str_data_png", "'data:image/png;base64,AA=='"),
            ("str_data_mp4", "'data:video/mp4;base64,AA=='"),
            ("num_zero", "0"),
            ("num_neg_zero", "-0.0"),
            ("num_int", "42"),
            ("num_float", "1.5"),
            ("num_nan", "NAN"),
            ("num_inf", "INF"),
            ("bool_true", "true"),
            ("bool_false", "false"),
            ("null", "null"),
            ("undef", "\\SpacePress\\JsUndefined::Value"),
            ("closure", "static fn () => 1"),
        ];

        let mut php = String::from("<?php\nrequire $argv[1];\n$mismatches = [];\n$checked = 0;\n");
        let mut folded_count = 0usize;
        for &tag in &tags {
            let tail = if is_void(tag) {
                "/>".to_string()
            } else {
                format!("></{tag}>")
            };
            for &name in &names {
                let attrs = [(name, AttrVal::Dyn { php: "$v", pure: false })];
                let Some(parts) = open_tag_parts(tag, &attrs) else {
                    continue;
                };
                let mut expr_parts: Vec<String> = parts
                    .into_iter()
                    .map(|p| match p {
                        TagPart::Static(s) => super::super::php_str(&s),
                        TagPart::Dyn(d) => d,
                    })
                    .collect();
                expr_parts.push(super::super::php_str(&tail));
                let lowered = expr_parts.join(" . ");
                for (label, val_php) in values {
                    folded_count += 1;
                    php.push_str(&format!(
                        "$v = {val_php}; $want = \\SpacePress\\Html::element({}, [{} => $v])->html(); $got = {lowered}; $checked++; if ($want !== $got) {{ $mismatches[] = {} . ': want=' . $want . ' got=' . $got; }}\n",
                        super::super::php_str(tag),
                        super::super::php_str(name),
                        super::super::php_str(&format!("<{tag} {name}={label}>")),
                    ));
                }
            }
        }
        // Also test dynamic `img` guards: dynamic `src` without width/height+srcSet must bail;
        // `fetchPriority` must bail; literal `src` + dynamic `alt` must fold.
        assert!(
            open_tag_parts(
                "img",
                &[
                    ("src", AttrVal::Dyn { php: "$s", pure: true }),
                    ("alt", AttrVal::Lit(Lit::Str("x"))),
                ]
            )
            .is_none()
        );
        assert!(
            open_tag_parts(
                "img",
                &[
                    ("src", AttrVal::Lit(Lit::Str("/hero.jpg"))),
                    ("fetchPriority", AttrVal::Lit(Lit::Str("high"))),
                ]
            )
            .is_none()
        );
        assert!(
            open_tag_parts(
                "img",
                &[
                    ("src", AttrVal::Lit(Lit::Str("/hero.jpg"))),
                    ("alt", AttrVal::Dyn { php: "$a", pure: true }),
                ]
            )
            .is_some()
        );
        // Duplicate dynamic attribute names must bail.
        assert!(
            open_tag_parts(
                "div",
                &[
                    ("id", AttrVal::Dyn { php: "$a", pure: true }),
                    ("id", AttrVal::Lit(Lit::Str("b"))),
                ]
            )
            .is_none()
        );
        php.push_str("echo json_encode(['checked' => $checked, 'mismatches' => $mismatches]);\n");
        let dir = tempfile::tempdir().unwrap();
        let script = dir.path().join("dyn_cases.php");
        std::fs::write(&script, php).unwrap();
        let runtime = concat!(env!("CARGO_MANIFEST_DIR"), "/runtime/SpacePress/bootstrap.php");
        let out = std::process::Command::new("php")
            .arg(&script)
            .arg(runtime)
            .output()
            .unwrap();
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
        let stdout = String::from_utf8_lossy(&out.stdout);
        let res: serde_json::Value =
            serde_json::from_str(&stdout).unwrap_or_else(|e| panic!("bad json ({e}):\n{stdout}"));
        assert_eq!(res["checked"].as_u64().unwrap() as usize, folded_count);
        let mismatches = res["mismatches"].as_array().unwrap();
        assert!(
            mismatches.is_empty(),
            "{} mismatches of {}:\n{}",
            mismatches.len(),
            folded_count,
            mismatches
                .iter()
                .take(20)
                .map(|m| m.as_str().unwrap_or(""))
                .collect::<Vec<_>>()
                .join("\n")
        );
        assert!(folded_count > 5000, "expected >5000 dynamic cases, got {folded_count}");
    }
}
