use crate::{At, Composed, Host, Names, Refusal, Source, Stylesheet, bundle};
use std::{collections::HashMap, path::Path};

/// A project in memory. `url(...)` files and emitted stylesheets are recorded.
#[derive(Default)]
struct Files {
    files: Vec<(&'static str, &'static str)>,
    emitted: Vec<(String, String)>,
}

impl Files {
    fn source(&self, path: &Path) -> Option<Source> {
        let file = self.files.iter().position(|(name, _)| Path::new(name) == path)?;
        Some(Source {
            file: file as u32,
            path: path.to_path_buf(),
            text: self.files[file].1.to_string(),
        })
    }
}

impl Host for Files {
    type Error = Refusal;

    fn refuse(refusal: Refusal) -> Refusal {
        refusal
    }

    fn import(&mut self, _: &Path, href: &str, at: At) -> Result<Source, Refusal> {
        self.source(Path::new(href.trim_start_matches("./"))).ok_or(Refusal {
            at,
            message: format!("can't find {href}"),
            help: "",
        })
    }

    fn url(&mut self, _: &Path, target: &str, at: At) -> Result<String, Refusal> {
        if target.contains("missing") {
            return Err(Refusal {
                at,
                message: format!("can't find {target}"),
                help: "",
            });
        }
        Ok(format!("./hashed-{}", target.trim_start_matches("./")))
    }

    fn emit(&mut self, source: &Source, css: String) -> Result<String, Refusal> {
        let name = format!("./emitted-{}", source.path.display());
        self.emitted.push((name.clone(), css));
        Ok(name)
    }
}

fn read(files: &[(&'static str, &'static str)], module: bool) -> (Files, Result<Stylesheet, Refusal>) {
    let mut host = Files {
        files: files.to_vec(),
        emitted: Vec::new(),
    };
    let entry = host.source(Path::new(files[0].0)).unwrap();
    let sheet = bundle(&mut host, entry, module);
    (host, sheet)
}

fn css(text: &'static str) -> String {
    read(&[("a.css", text)], false).1.unwrap().css(&Names::default())
}

fn refused(text: &'static str, module: bool) -> (String, usize) {
    let refusal = read(&[("a.css", text)], module).1.unwrap_err();
    (refusal.message, refusal.at.offset)
}

/// A module's CSS with every class and animation prefixed `x_`.
fn scoped(text: &'static str) -> (Vec<String>, String) {
    let sheet = read(&[("a.css", text)], true).1.unwrap();
    let prefix =
        |names: &[String]| -> HashMap<String, String> { names.iter().map(|n| (n.clone(), format!("x_{n}"))).collect() };
    let names = Names {
        classes: prefix(&sheet.classes),
        keyframes: prefix(&sheet.keyframes),
    };
    (sheet.classes.clone(), sheet.css(&names))
}

#[test]
fn minifies_without_changing_what_the_css_means() {
    assert_eq!(
        css(
            "/* header */\n:root { --ink: #112233; }\n.a > .b, .c .d { content: \"a  b\"; width: calc(100% - 2rem); }\n.parent :hover { color: #ffffff; }\n#aabbcc { color: #aabbcc; }\n.café { color: red; }\n"
        ),
        ":root{--ink:#123}.a>.b,.c .d{content:\"a  b\";width:calc(100% - 2rem)}.parent :hover{color:#fff}#aabbcc{color:#abc}.café{color:red}"
    );
    // License comments stay.
    assert!(css("/*! MIT, Ada */\n.a { color: red }").contains("MIT, Ada"));
}

#[test]
fn writes_css_the_target_browsers_read() {
    // Nesting came with Chrome 120 and Safari 17.2; Safari needs the prefix.
    let out = css(".card { color: red; &:hover { color: blue } .icon { user-select: none } }");
    assert!(
        !out.contains('&') && out.contains(".card:hover{") && out.contains(".card .icon{"),
        "{out}"
    );
    assert!(out.contains("-webkit-user-select:none"), "{out}");
    // Rewriting these would ignore the page's color-scheme and dir attributes.
    assert_eq!(css(".a{color:light-dark(red,#00f)}"), ".a{color:light-dark(red,#00f)}");
    assert_eq!(css(".a:dir(rtl){color:red}"), ".a:dir(rtl){color:red}");
}

#[test]
fn inlines_local_imports_in_order_with_their_conditions() {
    let (_, sheet) = read(
        &[
            (
                "a.css",
                "@layer base, page;\n@import \"./reset.css\" layer(base) supports(display: grid) screen;\n@import \"./b.css\";\n.a { top: 0 }",
            ),
            ("reset.css", ".reset { top: 1px }"),
            ("b.css", "@import \"./c.css\";\n.b { top: 2px }"),
            ("c.css", ".c { top: 3px }"),
        ],
        false,
    );
    assert_eq!(
        sheet.unwrap().css(&Names::default()),
        "@layer base,page;@media screen{@supports (display:grid){@layer base{.reset{top:1px}}}}.c{top:3px}.b{top:2px}.a{top:0}"
    );
}

/// Browsers ignore an `@import` after any other rule, so what precedes a remote one can't be inlined.
#[test]
fn keeps_remote_imports_first() {
    let (host, sheet) = read(
        &[
            (
                "a.css",
                "@import \"./b.css\" layer(base);\n@import url(\"https://fonts.example/inter.css\");\n@import \"./c.css\";\n.a { top: 0 }",
            ),
            ("b.css", ".b { top: 1px }"),
            ("c.css", ".c { top: 2px }"),
        ],
        false,
    );
    assert_eq!(
        sheet.unwrap().css(&Names::default()),
        "@import \"./emitted-b.css\" layer(base);@import \"https://fonts.example/inter.css\";.c{top:2px}.a{top:0}"
    );
    assert_eq!(host.emitted, [("./emitted-b.css".into(), ".b{top:1px}".into())]);

    // A remote import inside a conditional one can't move into its block.
    let (host, sheet) = read(
        &[
            ("a.css", "@import \"./b.css\" print;\n.a { top: 0 }"),
            ("b.css", "@import \"//fonts.example/inter.css\";\n.b { top: 1px }"),
        ],
        false,
    );
    assert_eq!(
        sheet.unwrap().css(&Names::default()),
        "@import \"./emitted-b.css\" print;.a{top:0}"
    );
    assert_eq!(host.emitted[0].1, "@import \"//fonts.example/inter.css\";.b{top:1px}");
}

#[test]
fn rewrites_relative_urls_and_groups_font_files() {
    let (_, sheet) = read(
        &[(
            "a.css",
            "/* url(./ignored.png) */\n@font-face { font-family: Inter; src: url(\"inter.woff2?v=1#f\") format(\"woff2\"), url(./inter.ttf) }\n.a { content: \"url(./text.png)\"; background: url(./hero.png) }\n.b { background: image-set(url('logo.svg#mark') 1x, url(/public.png) 2x); --image: url(./var.png) }\n.c { background: url(https://cdn.example/a.png) } .d { background: url(data:image/png;base64,AA) } .e { filter: url(#blur) }",
        )],
        false,
    );
    let sheet = sheet.unwrap();
    assert_eq!(
        sheet.font_faces,
        [[
            "./hashed-inter.woff2?v=1#f".to_string(),
            "./hashed-inter.ttf".to_string()
        ]]
    );
    let out = sheet.css(&Names::default());
    for part in [
        "hashed-inter.woff2?v=1#f",
        "hashed-hero.png",
        "hashed-logo.svg#mark",
        "hashed-var.png",
        "url(./text.png)",
        "/public.png",
        "https://cdn.example/a.png",
        "data:image/png;base64,AA",
        "#blur",
    ] {
        assert!(out.contains(part), "{part}: {out}");
    }
    // The image set is printed twice, once with Safari's prefix.
    assert_eq!(out.matches("hashed-").count(), 6, "{out}");
}

/// The runtime inlines small stylesheets and rewrites their `url(./...)` references.
#[test]
fn every_file_an_image_set_names_is_a_url() {
    let out = css(
        ".a { background: image-set(\"a.avif\" type(\"image/avif\"), url(b.png) 2x) } .b { content: \"image-set(\" \"c\" }",
    );
    assert!(out.contains("url(\"./hashed-b.png\")"), "{out}");
    assert!(out.contains("type(\"image/avif\")"), "{out}");
    assert!(
        out.contains("content:\"image-set(\"\"c\"") || out.contains("content:\"image-set(\" \"c\""),
        "{out}"
    );
}

#[test]
fn a_module_renames_its_classes_and_animations() {
    let (classes, out) = scoped(
        ".card:not(.active) > .title, .card:is(.muted) { color: red }\n.list li:nth-child(2 of .item) { color: red }\n.card { .inner & { color: red } }\n@keyframes spin { to { rotate: 1turn } }\n.a { animation: spin 1s } .b { animation-name: spin, fade } .c { animation: spin var(--time) }",
    );
    assert_eq!(
        classes,
        [
            "card", "active", "title", "muted", "list", "item", "inner", "a", "b", "c"
        ]
    );
    for class in &classes {
        assert!(!out.contains(&format!(".{class}")), "{class}: {out}");
    }
    assert!(out.contains("@keyframes x_spin"), "{out}");
    assert_eq!(out.matches("x_spin").count(), 4, "{out}");
    // `fade` isn't defined here, so it names an animation from another stylesheet.
    assert!(out.contains(",fade"), "{out}");
}

#[test]
fn global_names_stay_and_local_ones_are_renamed() {
    let (classes, out) = scoped(
        ".card :global(.wp-block .inner) { color: red }\n:local(.button) { color: red }\n:global(body.admin) .card { color: red }",
    );
    assert_eq!(classes, ["card", "button"]);
    assert_eq!(
        out,
        ".x_card .wp-block .inner{color:red}.x_button{color:red}body.admin .x_card{color:red}"
    );
}

#[test]
fn composes_is_reported_and_left_out_of_the_css() {
    let (_, sheet) = read(
        &[(
            "a.css",
            ".base { top: 0 }\n.card, .tile { composes: base; composes: lift shade from \"./fx.module.css\"; composes: wp-card from global; color: red }",
        )],
        true,
    );
    let sheet = sheet.unwrap();
    assert_eq!(sheet.composes.len(), 6);
    assert_eq!(sheet.composes[0].class, "card");
    assert_eq!(sheet.composes[0].names, [Composed::Local("base".into())]);
    assert_eq!(
        sheet.composes[2].names,
        ["lift", "shade"].map(|class| Composed::From {
            class: class.into(),
            href: "./fx.module.css".into(),
            in_file: "a.css".into(),
        })
    );
    assert_eq!(sheet.composes[4].names, [Composed::Global("wp-card".into())]);
    assert_eq!(sheet.css(&Names::default()), ".base{top:0}.card,.tile{color:red}");
}

#[test]
fn refuses_css_it_would_get_wrong_at_the_place() {
    for (text, module, message, at) in [
        (
            ".a {}\n.b { composes: gone; }",
            true,
            "doesn't define",
            ".a {}\n.b { composes: ".len(),
        ),
        (
            ".a .b { composes: a; }",
            true,
            "works only in a rule for one class",
            ".a .b { composes: ".len(),
        ),
        (
            ".a { .b { composes: a; } }",
            true,
            "works only in a rule for one class",
            ".a { .b { composes: ".len(),
        ),
        (":global .a { top: 0 }", true, "needs its selector in parentheses", 0),
        ("@value brand: red;", true, "`@value` isn't supported", 7),
        (
            ".é { top: 0 }\n.a { background: url(./missing.png) }",
            false,
            "can't find ./missing.png",
            ".é { top: 0 }\n.a { background: ".len(),
        ),
    ] {
        let (found, offset) = refused(text, module);
        assert!(found.contains(message), "{text}: {found}");
        assert!(offset.abs_diff(at) <= 1, "{text}: {offset}, not {at}");
    }
    assert!(
        refused(".a { top: 0 }\n@import \"./b.css\";", false)
            .0
            .contains("must come before")
    );
    assert!(refused(".a { top: 0 }\n}", false).0.starts_with("invalid CSS"));
    let (_, cycle) = read(
        &[("a.css", "@import \"./b.css\";"), ("b.css", "@import \"./a.css\";")],
        false,
    );
    let cycle = cycle.unwrap_err();
    assert_eq!(
        (cycle.message.as_str(), cycle.at.file),
        ("circular CSS `@import` involving a.css", 1)
    );
}

/// A plain stylesheet isn't a module, so its own `:global` stays as written.
#[test]
fn a_plain_stylesheet_keeps_its_names() {
    assert_eq!(css(".a :global(.b) { top: 0 }"), ".a :global(.b){top:0}");
}

/// Old plugin stylesheets carry hacks for IE 7 that browsers skip.
#[test]
fn skips_star_hacks_and_byte_order_marks() {
    assert_eq!(css("\u{feff}.a { *zoom: 1; top: 0; *display: inline }"), ".a{top:0}");
    assert!(refused(".a { top: 0; % : 1 }", false).0.starts_with("invalid CSS"));
}

/// Lightning CSS's own minifier moves or merges each of these, and the page changes.
#[test]
fn declarations_keep_their_order_and_stay_apart() {
    for text in [
        ".a{translate:-50% -50%;transform:scale(.95)}",
        ".a{font:600 16px/1.5 Inter;font-variant-numeric:tabular-nums;font-feature-settings:\"ss01\"}",
        ".a{transition:opacity 1s;transition-behavior:allow-discrete}",
        ".a{overflow:hidden;overflow-block:auto}",
        ".a{border-image:none}",
        ".a{-webkit-mask:url(/a.png);mask:url(/b.png)}",
    ] {
        assert_eq!(css(text), text);
    }
}

#[test]
fn a_license_comment_can_hold_quotes_and_parentheses() {
    for text in [
        "/*! it's MIT */ .a { background: image-set(\"a.png\" 1x) }",
        "/*! image-set( isn't here */ .a { background: image-set(\"a.png\" 1x) }",
    ] {
        let out = css(text);
        assert!(out.contains("image-set(url(\"./hashed-a.png\")"), "{out}");
    }
}

#[test]
fn a_registered_property_brings_its_initial_file() {
    let out = css("@property --p { syntax: \"<image>\"; inherits: false; initial-value: url(./p.png) }");
    assert!(out.contains("hashed-p.png"), "{out}");
}

#[test]
fn skips_only_what_every_browser_skips() {
    assert_eq!(
        css(".a { /* IE7; */ *display: inline; *zoom:1 /* a; b */; top: 0 }"),
        ".a{top:0}"
    );
    assert_eq!(css(".a { top: 0 };\n"), ".a{top:0}");
    // Here browsers drop the next rule, which the author can't have meant.
    refused(".a { top: 0 }; .b { top: 0 }", false);
    let (message, offset) = refused("@media print { @import \"./print.css\"; }", false);
    assert!(message.contains("inside another rule"), "{message}");
    assert_eq!(offset, "@media print { ".len());
}

#[test]
fn a_composes_value_it_cannot_read_is_refused() {
    for text in [
        ".b {} .a { composes: b, c }",
        ".a { composes: b from ./x.module.css }",
        ".a { composes: x from \"./x.module.css\", y from global }",
    ] {
        assert!(
            refused(text, true).0.contains("can't read a `composes` value"),
            "{text}"
        );
    }
}

#[test]
fn animation_names_are_found_wherever_a_value_can_hold_one() {
    let (_, out) = scoped("@keyframes fade { to { opacity: 0 } } .a { animation: var(--name, fade) 1s }");
    assert!(out.contains("fade)") && out.contains("x_fade)"), "{out}");
    let (_, sheet) = read(
        &[(
            "a.css",
            "@keyframes fade { to { opacity: 0 } } .a { --enter: fade 1s; --other: spin }",
        )],
        true,
    );
    assert_eq!(sheet.unwrap().pinned, ["fade"]);
}

#[test]
fn a_class_that_only_composes_is_exported_without_an_empty_rule() {
    let (_, sheet) = read(
        &[(
            "a.css",
            ".a { composes: b } .b { top: 0 } @media print { .c { composes: b } } .d {}",
        )],
        true,
    );
    let sheet = sheet.unwrap();
    assert_eq!(sheet.classes, ["a", "b", "c", "d"]);
    let out = sheet.css(&Names::default());
    assert!(
        !out.contains(".a") && !out.contains(".c") && out.contains(".b{top:0}"),
        "{out}"
    );
}

#[test]
fn punctuation_inside_a_url_is_not_syntax() {
    let out = css(".a { *background: url(data:image/*;base64,AA); top: 0 }\n.b { left: 0 }\n.c { right: 0 }");
    assert_eq!(out, ".a{top:0}.b{left:0}.c{right:0}");
    let out = css(".u { background: url(\"data:image/*;base64,AA\") } .b { background: image-set(\"b.png\" 1x) }");
    assert!(out.contains("image-set(url(\"./hashed-b.png\")"), "{out}");
}

#[test]
fn prefixing_leaves_paired_transition_lists_alone() {
    for text in [
        ".a{transition-property:backdrop-filter,opacity;transition-duration:1s,2s}",
        ".a{transition:backdrop-filter .2s,opacity .2s;transition-delay:0s,.5s}",
        ".a{-webkit-mask-image:url(/a.png);mask:url(/b.png)}",
    ] {
        assert_eq!(css(text), text);
    }
    assert!(css(".a{-moz-user-select:none;user-select:none}").contains("-webkit-user-select:none"));
}

#[test]
fn a_prefixed_gradient_keeps_its_direction() {
    for (direction, text) in [
        ("top", ".a { background: -webkit-linear-gradient(top, red, blue) }"),
        (
            "bottom",
            ".a { background: -webkit-linear-gradient(bottom, red, blue) }",
        ),
        (
            "left",
            ".a { background: -moz-repeating-linear-gradient(left, red, blue) }",
        ),
        ("0deg", ".a { background: -o-linear-gradient(0deg, red, blue) }"),
    ] {
        let out = css(text);
        assert!(
            out.contains(&format!("linear-gradient({direction}, red,")),
            "{text}: {out}"
        );
    }
    assert_eq!(
        css(".a { background: linear-gradient(to right, red, #00f) }"),
        ".a{background:linear-gradient(90deg,red,#00f)}"
    );
}

#[test]
fn a_missing_initial_file_is_reported_at_its_rule() {
    let text =
        ".a { top: 0 }\n@property --p { syntax: \"<image>\"; inherits: false; initial-value: url(./missing.png) }";
    assert_eq!(refused(text, false).1, ".a { top: 0 }\n".len());
}

#[test]
fn a_transition_paired_from_another_rule_is_left_alone() {
    for text in [
        ".a{transition:backdrop-filter .2s,opacity .2s}.a.open{transition-delay:0s,.5s}",
        ".a{transition:backdrop-filter .2s,opacity .2s;transition-delay:0s,.5s!important}",
    ] {
        assert_eq!(css(text), text);
    }
    // One value applies to every entry, so more of them change nothing.
    let out = css(".a{transition:backdrop-filter .2s;transition-timing-function:cubic-bezier(.1,.2,.3,.4)}");
    assert!(out.contains("-webkit-backdrop-filter"), "{out}");
}

#[test]
fn a_later_prefixed_longhand_keeps_the_shorthand_s_prefix() {
    let out = css(".a{mask:url(/m.svg);-webkit-mask-size:contain}");
    let (shorthand, longhand) = (
        out.find("-webkit-mask:").unwrap(),
        out.find("-webkit-mask-size:").unwrap(),
    );
    assert!(shorthand < longhand, "{out}");
}

#[test]
fn an_error_names_the_function_the_author_wrote() {
    let (message, _) = refused("@media -webkit-linear-gradient(top) { .a { top: 0 } }", false);
    assert!(
        message.contains("-webkit-linear-gradient") && !message.contains("gradien_"),
        "{message}"
    );
}
