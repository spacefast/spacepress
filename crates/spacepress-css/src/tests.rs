use crate::{At, Budget, From, Host, Names, Refusal, Source, Stylesheet, bundle};
use std::path::Path;

/// A project in memory. `url(...)` files and emitted stylesheets are recorded.
#[derive(Default)]
struct Files {
    files: Vec<(&'static str, &'static str)>,
    emitted: Vec<(String, String)>,
    budget: Budget,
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

    fn budget(&mut self) -> &mut Budget {
        &mut self.budget
    }
}

fn read(files: &[(&'static str, &'static str)], module: bool) -> (Files, Result<Stylesheet, Refusal>) {
    let mut host = Files {
        files: files.to_vec(),
        budget: Budget::small(),
        ..Files::default()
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

/// The CSS, and what each warning is about.
fn warned(text: &'static str) -> (String, Vec<&'static str>) {
    let sheet = read(&[("a.css", text)], false).1.unwrap();
    let places = sheet.warnings.iter().map(|warning| {
        let quoted = warning.message.split('`').nth(1).unwrap();
        let place = &text[warning.at.offset..];
        assert!(place.starts_with(quoted), "{text}: {quoted} at {place}");
        &place[..quoted.len()]
    });
    let places = places.collect();
    (sheet.css(&Names::default()), places)
}

/// A module's CSS with every class and animation prefixed `x_`.
fn scoped(text: &'static str) -> (Vec<String>, String) {
    let sheet = read(&[("a.css", text)], true).1.unwrap();
    let prefix = |name: &String| (name.clone(), format!("x_{name}"));
    let names = Names {
        classes: sheet.classes.iter().map(prefix).collect(),
        keyframes: sheet.keyframes.iter().map(|k| prefix(&k.name)).collect(),
    };
    (sheet.classes.iter().cloned().collect(), sheet.css(&names))
}

#[test]
fn minifies_without_changing_what_the_css_means() {
    assert_eq!(
        css(
            "/* header */\n:root { --ink: #112233; }\n.a > .b, .c .d { content: \"a  b\"; width: calc(100% - 2rem); }\n.parent :hover { color: #ffffff; }\n#aabbcc { color: #aabbcc; }\n.café { color: red; }\n"
        ),
        ":root{--ink:#112233}.a>.b,.c .d{content:\"a  b\";width:calc(100% - 2rem)}.parent :hover{color:#fff}#aabbcc{color:#abc}.café{color:red}"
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
    assert!(
        crate::TARGETS
            .exclude
            .contains(lightningcss::targets::Features::DirSelector)
    );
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
        "@layer base,page;@media screen{@supports (display: grid){@layer base{.reset{top:1px}}}}.c{top:3px}.b{top:2px}.a{top:0}"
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
    let from = From::File {
        href: "./fx.module.css".into(),
        in_file: "a.css".into(),
    };
    let expected = [
        (vec!["base"], From::Module),
        (vec!["lift", "shade"], from),
        (vec!["wp-card"], From::Global),
    ];
    assert_eq!(sheet.composes.len(), expected.len());
    for (composition, (names, from)) in sheet.composes.iter().zip(expected) {
        assert_eq!(composition.classes, ["card", "tile"]);
        assert!(composition.names.iter().eq(names), "{composition:?}");
        assert_eq!(composition.from, from);
    }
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
        ("@value brand: red;", true, "`@value` isn't supported", 0),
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
        // Not `none`: another rule can name the animation.
        ".a{animation:.5s ease-out both}",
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

/// Published stylesheets have all of these, and an author can't edit a package.
#[test]
fn skips_what_browsers_skip_with_a_warning() {
    for (text, out, skipped) in [
        (".a { #zoom: 1; top: 0 }", ".a{top:0}", "#zoom: 1"),
        (
            ".a { /* IE7; */ *display: inline; top: 0 }",
            ".a{top:0}",
            "*display: inline",
        ),
        (".a { color: red !ie; top: 0 }", ".a{top:0}", "color: red !ie"),
        (
            ".a { background: url(a b); top: 0 }",
            ".a{top:0}",
            "background: url(a b)",
        ),
        // Browsers read `; .b` as one selector.
        (
            ".a { top: 0 }; .b { top: 1px } .c { top: 2px }",
            ".a{top:0}.c{top:2px}",
            ".b",
        ),
        (
            ".a { top: 0 } [data-b]: { top: 1px } .c { top: 2px }",
            ".a{top:0}.c{top:2px}",
            "[data-b]:",
        ),
        (".a:after .b { top: 0 } .c { top: 2px }", ".c{top:2px}", ".a:after .b"),
        (
            "::slotted(a):hover { top: 0 } .c { top: 2px }",
            ".c{top:2px}",
            "::slotted(a):hover",
        ),
        (
            "@media print { border: none; .a { top: 0 } }",
            "@media print{.a{top:0}}",
            "border: none",
        ),
        (
            "@keyframes a { x { top: 1px } to { top: 0 } }",
            "@keyframes a{to{top:0}}",
            "x",
        ),
    ] {
        assert_eq!(warned(text), (out.to_string(), vec![skipped]));
    }
    assert_eq!(warned(".a { top: 0 };\n"), (".a{top:0}".into(), vec![]));
    // One warning for each kind, with the number of others.
    let (_, sheet) = read(
        &[("a.css", ".a { *zoom: 1; *top: 0 }\n.b { *zoom: 1 }\n\n.c { *zoom: 1 }")],
        false,
    );
    let warnings = sheet.unwrap().warnings;
    assert_eq!(warnings.len(), 1);
    assert!(warnings[0].message.ends_with("(also on lines 1, 2, 4)"));
}

#[test]
fn keeps_css_it_does_not_know_as_written() {
    for text in [
        "@media screen and (min-width:0\\0) and (min-resolution: +72dpi){.a{top:0}}",
        "@media (not(hover)){.a{top:0}}",
        "@supports (a:b) and (c:d) or (e:f){.a{top:0}}",
        "@property a{syntax:\"*\";inherits:false}",
    ] {
        let (out, warnings) = warned(text);
        assert_eq!((out.as_str(), warnings.len()), (text, 1));
    }
    // Browsers read these, so there is nothing to warn about.
    for text in [
        "li::before::marker{top:0}",
        ".a::part(x):state(y),::picker(select)::before{top:0}",
        "@supports (-moz-appearance:none){.a{top:0}}",
        "@font-palette-values --x{font-family:a,b;base-palette:dark}",
        "@view-transition{navigation:auto;types:a b}",
    ] {
        assert_eq!(warned(text), (text.to_string(), vec![]));
    }
    // Only the query it can't read.
    assert_eq!(
        css("@media (min-width: 0\\0), (min-width: 600px) { .a { top: 0 } }"),
        "@media (min-width: 0\\0),(min-width:600px){.a{top:0}}"
    );
    let (classes, out) = scoped(".a .b::slotted(.c)::before::marker { top: 0 }");
    assert_eq!(classes, ["a", "b", "c"]);
    assert_eq!(out, ".x_a .x_b::slotted(.x_c)::before::marker{top:0}");
}

/// The compiler always inlined an `@import` after other rules, though browsers skip one.
#[test]
fn inlines_a_late_import_where_it_is() {
    let files = |text| {
        [
            ("a.css", text),
            ("b.css", ".b { background: url(./b.png) }"),
            ("far.css", "@import url(https://fonts.example/a.css);\n.far { top: 0 }"),
        ]
    };
    let inlined = |text| {
        let sheet = read(&files(text), false).1.unwrap();
        (sheet.clone().css(&Names::default()), sheet.warnings)
    };
    let (out, warnings) = inlined(".a { top: 0 }\n@import \"./b.css\" print;\n.c { top: 1px }");
    assert_eq!(
        out,
        ".a{top:0}@media print{.b{background:url(./hashed-b.png)}}.c{top:1px}"
    );
    assert_eq!(warnings, []);
    let (out, _) = inlined("@media print { @import \"./b.css\"; .a { top: 0 } }");
    assert_eq!(out, "@media print{.b{background:url(./hashed-b.png)}.a{top:0}}");

    let (out, _) = inlined(".a { @import \"./b.css\"; top: 0 }");
    assert_eq!(out, ".a .b{background:url(./hashed-b.png)}.a{top:0}");
    let nested = [
        ("a.css", ".a { @media print { @import \"./b.css\"; } }"),
        (
            "b.css",
            "ul.c:hover > li#d::before, &.e { top: 0 }\n@supports (top: 0) { .f + .g { top: 0 } }",
        ),
    ];
    assert_eq!(
        read(&nested, false).1.unwrap().css(&Names::default()),
        "@media print{.a ul.c:hover>li#d:before,.a.e{top:0}@supports (top:0){.a .f+.g{top:0}}}"
    );
    let (out, _) = inlined(".a { top: 0 };\n@import \"./b.css\";");
    assert_eq!(out, ".a{top:0}.b{background:url(./hashed-b.png)}");

    // There is no place for a remote one.
    let text = ".a { top: 0 }\n@import \"https://fonts.example/a.css\";";
    let (out, warnings) = inlined(text);
    assert_eq!((out.as_str(), warnings[0].at.offset), (".a{top:0}", 14));
    let (out, warnings) = inlined(".a { top: 0 }\n@import \"./far.css\";");
    assert_eq!((out.as_str(), warnings[0].at.offset), (".a{top:0}.far{top:0}", 14));

    let (_, cycle) = read(&[("a.css", ".a { top: 0 }\n@import \"./a.css\";")], false);
    assert_eq!(cycle.unwrap_err().at.offset, 14);
}

/// `monospace, monospace` gives code the page's font size: with one name, browsers use 13px.
#[test]
fn a_repeated_font_family_stays() {
    for text in [
        "code{font-family:monospace,monospace}",
        "code{font:1em monospace,monospace}",
    ] {
        assert_eq!(css(text), text);
    }
}

/// Safari before 16.4 and Chrome before 104 skip a whole block with `(width>=600px)`.
#[test]
fn media_queries_keep_min_and_max_width() {
    let text = "@media (min-width:600px){.a{top:0}}@media (max-width:599.98px){.a{top:1px}}";
    assert_eq!(css(text), text);
}

/// Browsers ignore each of these, and Lightning CSS reads them as pixels.
#[test]
fn a_length_without_a_unit_stays_without_effect() {
    for text in [
        ".a{margin:10 20;padding:12;font-size:30;border:2 solid red;letter-spacing:.4}",
        ".a{margin:10px 20!important}",
        "@media (min-width:100){.a{top:0}}",
        "@container (min-width:100){.a{top:0}}",
        "@property --p{syntax:\"<length>\";inherits:false;initial-value:10}",
    ] {
        assert_eq!(css(text), text);
    }
    // Here a number is right.
    assert_eq!(
        css(".a { margin: 0 10px; line-height: 1.50; flex: 1 1 0px; tab-size: 4 }"),
        ".a{margin:0 10px;line-height:1.5;flex:1 1 0;tab-size:4}"
    );
}

#[test]
fn a_custom_property_keeps_its_text() {
    let text = ".a{--time:700ms;--max:2147483647;--sum:1px + 2px;--ink:#AABBCC;--none:;--space: ;--json:{\"a\":[1.50]};--on:1!important}";
    let (out, warnings) = warned(text);
    // Lightning CSS prints an `!important` declaration last, as it was.
    assert_eq!((out.as_str(), warnings), (text, vec![]));
    assert_eq!(
        css(".a { --bg: url(./a.png)  50%/2.50px /* x */ , url(b.png); }"),
        ".a{--bg:url(./hashed-a.png) 50%/2.50px , url(./hashed-b.png)}"
    );
}

/// 26 of these were 369 MB. Main left nesting as written, so its size never grew.
#[test]
fn nested_rules_that_grow_without_end_are_refused() {
    let nested = |depth: usize| -> &'static str {
        format!(".a {{\n{}top: 0{}", "& & {\n".repeat(depth), "}".repeat(depth + 1)).leak()
    };
    let (message, offset) = refused(nested(26), false);
    assert!(message.starts_with("this rule grows"), "{message}");
    // The rule around them all.
    assert_eq!(offset, 0);
    assert!(css(nested(10)).len() < 10_000);
    // Each level writes the list around it twice.
    let list = format!(".a, .b {{{}top: 0{}", "&.c, &.d {".repeat(24), "}".repeat(25)).leak();
    assert!(refused(list, false).0.starts_with("this rule grows"));

    let implicit = format!(".a, .b {{{}top: 0{}", ".c, .d {".repeat(26), "}".repeat(27)).leak();
    assert!(refused(implicit, false).0.starts_with("this rule grows"));
    // The deepest that is read, on a test's stack of 2 MB.
    css(format!("{}top: 0{}", ".a {".repeat(64), "}".repeat(64)).leak());
    css(format!(".a {{ width: {}1px{} }}", "calc(".repeat(63), ")".repeat(63)).leak());
    css(format!("{}.a{} {{ top: 0 }}", ":not(".repeat(64), ")".repeat(64)).leak());

    let (message, _) = refused(format!("{}{}", ".a {".repeat(5000), "}".repeat(5000)).leak(), false);
    assert!(message.contains("nested more than"), "{message}");
}

#[test]
fn thousands_of_hacks_are_read_once() {
    let text: &'static str = format!(".a {{ {} top: 0 }}", "*zoom: 1;\n".repeat(20_000)).leak();
    let started = std::time::Instant::now();
    assert_eq!(css(text), ".a{top:0}");
    // A second pass for each took minutes.
    assert!(started.elapsed().as_secs() < 20);
}

/// An error in text that moved is still reported where the author wrote it.
#[test]
fn a_place_after_rewritten_css_is_the_authors() {
    let text = ".a { --x: 1px   +   2px /* long comment */; *zoom: 1; margin: 1 }\n@media (min-width: 0\\0) { .é { background: url(./missing.png) } }";
    let (message, offset) = refused(text, false);
    assert_eq!(message, "can't find ./missing.png");
    assert!(text[offset..].starts_with("url(./missing"), "{}", &text[offset..]);
}

#[test]
fn what_the_end_of_a_file_leaves_open_is_closed() {
    assert_eq!(css(".a { content: \"x"), ".a{content:\"x\"}");
    assert_eq!(
        css("@media print { .a { --x: calc(1px"),
        "@media print{.a{--x:calc(1px)}}"
    );
    assert_eq!(css(".a { top: 0 } /* x"), ".a{top:0}");
}

/// Two stylesheets can only share a name for the same animation.
#[test]
fn keyframes_can_be_compared() {
    let rules = |text| read(&[("a.css", text)], false).1.unwrap().keyframes;
    let spin = rules("@keyframes spin { to { rotate: 1turn; --x: 1 } }");
    assert_eq!(spin, rules("@keyframes  spin{to{rotate:1turn;--x:1}}"));
    assert_ne!(spin, rules("@keyframes spin { to { rotate: 1turn; --x: 2 } }"));
    let conditional = rules("@media print { @keyframes spin { to { top: 0 } } }");
    assert_eq!((conditional[0].name.as_str(), &conditional[0].css), ("spin", &None));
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
    // In the shorthand, these are keywords. `animation-name` has no such keywords.
    let (_, out) = scoped(
        "@keyframes reverse { to { top: 0 } } .a { animation: fade var(--time) reverse } .b { animation-name: var(--name, reverse) }",
    );
    assert!(out.contains("var(--time) reverse}"), "{out}");
    assert!(out.contains("x_reverse)"), "{out}");
    let (_, out) = scoped("@keyframes end { to { top: 0 } } .a { animation: fade var(--time) steps(4, end) }");
    assert!(out.contains("@keyframes x_end{") && !out.contains("x_end)"), "{out}");
    let (_, out) = scoped(
        "@keyframes --fade { to { top: 0 } } .a { animation: --fade var(--time) } .b { animation-name: var(--name, --fade) }",
    );
    assert_eq!(out.matches("x_--fade").count(), 3, "{out}");
    let (_, out) =
        scoped("@keyframes --fade { to { top: 0 } } .a { animation-name: if(style(--fade: 1): --fade; else: none) }");
    assert!(
        out.contains("style(--fade:") && out.matches("x_--fade").count() == 2,
        "{out}"
    );
    let (_, sheet) = read(
        &[(
            "a.css",
            "@keyframes fade { to { opacity: 0 } } .a { --enter: fade 1s; --other: spin }",
        )],
        true,
    );
    assert_eq!(sheet.unwrap().pinned, ["fade"]);
    // Nothing renames what a file that isn't inlined uses.
    let (_, sheet) = read(
        &[
            (
                "a.css",
                "@import \"./b.css\"; @import url(\"https://example.com/c.css\"); @keyframes fade { to { opacity: 0 } }",
            ),
            ("b.css", "body { animation: fade 1s }"),
        ],
        true,
    );
    assert_eq!(sheet.unwrap().pinned, ["fade"]);
    // Nor what is in a rule like these.
    for rule in [
        "@property --enter { syntax: \"*\"; inherits: false; initial-value: fade 1s }",
        "@function --enter() { result: fade 1s }",
        "@media print { @function --enter() { result: fade 1s } }",
        ".x { @apply --enter(fade 1s); }",
    ] {
        let text = format!("{rule} @keyframes fade {{ to {{ opacity: 0 }} }}").leak();
        assert_eq!(read(&[("a.css", text)], true).1.unwrap().pinned, ["fade"], "{rule}");
    }
    // A number must not make a name that such a file defines.
    let (_, sheet) = read(
        &[
            (
                "a.css",
                "@import \"./b.css\"; @import url(\"https://example.com/c.css\");",
            ),
            ("b.css", "@keyframes fade2 { to { opacity: 0 } }"),
        ],
        false,
    );
    let sheet = sheet.unwrap();
    assert!(sheet.emitted.contains("fade2") && !sheet.borrowed.contains("fade2"));
    // These names are no animation's.
    for rule in [
        "@layer reset, fade;",
        "@view-transition { navigation: auto; types: fade }",
        "@font-feature-values Font One { @styleset { fade: 12 } }",
        "@counter-style fade { system: cyclic; symbols: \"-\" }",
        "@custom-selector :--moving .fade;",
        ".x { @nest .fade & { top: 0 } }",
    ] {
        let text = format!("{rule} @keyframes fade {{ to {{ opacity: 0 }} }}").leak();
        assert!(read(&[("a.css", text)], true).1.unwrap().pinned.is_empty(), "{rule}");
    }
}

#[test]
fn words_that_only_look_like_an_animation_stay() {
    let (_, out) = scoped(
        "@keyframes print { to { top: 0 } } .a { animation-name: if(media(print): print; else: none) } .b { animation-name: attr(print type(<custom-ident>), print) }",
    );
    assert!(out.contains("media(print)") && out.contains("attr(print "), "{out}");
    assert_eq!(out.matches("x_print").count(), 3, "{out}");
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
    assert!(sheet.classes.iter().eq(["a", "b", "c", "d"]));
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
fn a_statement_after_a_stray_semicolon_is_skipped() {
    for (text, skipped) in [
        (".a { top: 0 };\n@layer a;", "@layer a;"),
        (".a { top: 0 }; ; @namespace svg url(x);", "@namespace svg url(x);"),
    ] {
        assert_eq!(warned(text), (".a{top:0}".to_string(), vec![skipped]));
    }
}

/// Browsers use the last item for a property, and Lightning CSS's minifier keeps the first.
#[test]
fn a_transition_that_names_a_property_twice_keeps_both() {
    assert_eq!(
        css(".a { transition: opacity 1s, opacity 3s }"),
        ".a{transition:opacity 1s,opacity 3s}"
    );
    // Three items, and the last has the duration.
    assert_eq!(
        css(".a { transition: all, ease, 0.5s }"),
        ".a{transition:all,all,all .5s}"
    );
    assert_eq!(
        css(".a { transition: mask 1s, top 1s }"),
        ".a{transition:-webkit-mask 1s,mask 1s,top 1s}"
    );
}

#[test]
fn a_selector_list_with_an_empty_item_is_read_as_browsers_do() {
    for skipped in [
        "a:hover, a:active,",
        "a,",
        ", a",
        "a, , b",
        ",",
        ":not(a,)",
        ":not()",
        ":has(a, , b)",
        "a:not(:has(b,))",
        ":nth-child(1 of a,)",
        "::slotted(a,)",
    ] {
        let text: &'static str = format!(".x {{ top: 0 }}\n{skipped} {{ top: 0 }} .y {{ top: 0 }}").leak();
        let (out, warnings) = warned(text);
        assert_eq!((out.as_str(), warnings), (".x{top:0}.y{top:0}", vec![skipped]));
        let nested: &'static str = format!(".x {{ {skipped} {{ top: 0 }} left: 0 }}").leak();
        let (out, warnings) = warned(nested);
        assert_eq!((out.as_str(), warnings), (".x{left:0}", vec![skipped]));
    }
    // These two leave out only the item.
    for (text, out) in [
        (":is(a, , b) c { top: 0 }", ":is(a,b) c{top:0}"),
        (":where(a,) { top: 0 }", ":where(a){top:0}"),
        ("a:not(:is(b,)) { top: 0 }", "a:not(:is(b)){top:0}"),
        (":is(:not(a,),b) { top: 0 }", ":is(:not(a,),b){top:0}"),
    ] {
        assert_eq!(warned(text), (out.to_string(), vec![]));
    }
}

/// What a bundle's nested selectors take is one number, however they are spread out.
#[test]
fn nested_rules_are_counted_wherever_they_are_printed() {
    let classes = |n: usize| (0..n).map(|i| format!(".c{i}")).collect::<Vec<_>>().join(",");
    let refusal = |files: &[(&'static str, &'static str)]| read(files, false).1.err().map(|refusal| refusal.message);
    let limit = |message: Option<String>| message.is_some_and(|message| message.starts_with("this rule grows"));

    // Declarations after a nested rule get a rule of their own.
    let after = format!(
        "{} {{ {} }}",
        classes(2000),
        "top: 0; @media all { left: 0 }".repeat(200)
    )
    .leak();
    assert!(limit(refusal(&[("a.css", after)])));
    let limits = format!("{} {{ {} }}", classes(2000), "@scope (&) { b { top: 0 } }".repeat(200)).leak();
    assert!(limit(refusal(&[("a.css", limits)])));
    assert!(limit(refusal(&[(
        "a.css",
        format!(".a {{ {}top: 0{}", "::cue(& &) {".repeat(26), "}".repeat(27)).leak()
    )])));

    // One copy of this file is fine, and so is each of the copies.
    let part = format!("{} {{ {} }}", classes(100), "&:hover { top: 0 }".repeat(100)).leak();
    assert_eq!(refusal(&[("a.css", "@import \"./b.css\";"), ("b.css", part)]), None);
    let many = (0..40).map(|i| format!("@import \"./b.css\" (min-width: {i}px);"));
    let many: &'static str = many.collect::<String>().leak();
    assert!(limit(refusal(&[("a.css", many), ("b.css", part)])));
    let emitted: &'static str = format!("{many}@import \"https://fonts.example/a.css\";").leak();
    assert!(limit(refusal(&[("a.css", emitted), ("b.css", part)])));
}

/// What the output adds to a selector counts too: a module's file name, and text kept as written.
#[test]
fn nested_rules_are_counted_as_long_as_they_are_printed() {
    let text: &'static str = format!(".a{} {{ {} }}", " .a".repeat(10), "&:hover { top: 0 }".repeat(1000)).leak();
    let long: &'static str = format!("{}.module.css", "s".repeat(200)).leak();
    assert!(read(&[("a.module.css", text)], true).1.is_ok());
    let message = read(&[(long, text)], true).1.unwrap_err().message;
    assert!(message.starts_with("this rule grows"), "{message}");

    let kept = format!("li::part({})::before::marker", "a".repeat(20_000));
    let text = format!("{kept} {{ {} }}", "&:hover { top: 0 }".repeat(100)).leak();
    assert!(refused(text, false).0.starts_with("this rule grows"));
}

/// Each class got its own copy of the names, the href and the path.
#[test]
fn a_composes_that_classes_share_is_kept_once() {
    let started = std::time::Instant::now();
    let href = "./".repeat(1500) + "b.module.css";
    let names: Vec<_> = (0..2000).map(|i| format!("c{i}")).collect();
    let text = format!(
        ".{} {{ composes: {} from \"{href}\" }}",
        names.join(",."),
        names.join(" ")
    );
    let sheet = read(&[("a.css", text.leak())], true).1.unwrap();
    assert_eq!(sheet.composes.len(), 1);
    assert_eq!(
        (sheet.composes[0].classes.len(), sheet.composes[0].names.len()),
        (2000, 2000)
    );
    assert!(started.elapsed().as_secs() < 20, "{:?}", started.elapsed());
}

/// Lightning CSS reads a maths function again for each type it could have, at every level.
#[test]
fn maths_is_kept_as_written() {
    let started = std::time::Instant::now();
    let deep = |open: &str, inside: &str, close: &str| open.repeat(40) + inside + &close.repeat(40);
    for value in [
        deep("calc(1px + ", "var(--a)", ")"),
        deep("atan2(", "50%", ", 1)"),
        deep("max(2px, ", "wrong", ")"),
        deep("sin(", "calc(1 * 1px)", ")"),
    ] {
        let value = &*value.leak();
        for text in [
            format!(".a{{margin:{value}}}"),
            format!(".a{{border:{value} solid red}}"),
            format!("@media (min-width:{value}){{.a{{top:0}}}}"),
            format!("@container (min-width:{value}){{.a{{top:0}}}}"),
        ] {
            let text = &*text.leak();
            assert_eq!(css(text), text);
        }
    }
    let text: &'static str = format!(
        "@import \"./b.css\" (min-width:{});",
        deep("calc(1px + ", "var(--a)", ")")
    )
    .leak();
    let out = read(&[("a.css", text), ("b.css", ".b{top:0}")], false).1.unwrap();
    assert!(out.css(&Names::default()).ends_with("{.b{top:0}}"));
    assert!(started.elapsed().as_secs() < 20, "{:?}", started.elapsed());

    let text = ".a { --w: calc(1px +\n  calc(2px + /* two */ calc(3px + calc(4px + 5px)))) }";
    assert_eq!(css(text), ".a{--w:calc(1px + calc(2px + calc(3px + calc(4px + 5px))))}");

    // Real CSS has a few levels, on several lines. A place after them stays right.
    let text =
        ".a { width: calc(1px +\n calc(2px +\n max(3px, min(4px, var(--b)))));\n background: url(./missing.png) }";
    let (message, offset) = refused(text, false);
    assert_eq!(message, "can't find ./missing.png");
    assert!(text[offset..].starts_with("url("), "{}", &text[offset..]);
}

/// Lightning CSS panics for most of these, or works them out wrongly.
#[test]
fn maths_is_left_to_the_browser() {
    for text in [
        // It printed 5.1e38 here.
        ".a{opacity:rem(1, 0)}",
        ".a{animation:calc(1s) 2s}",
        ".a{margin:calc(1px)calc(2px)auto}",
        ".a{scale:calc(1 + 50%)}",
        ".a{opacity:abs(50%)}",
        ".a{opacity:rem(50%, 3)}",
        ".a{scale:clamp(1, 50%, 2)}",
        ".a{color:rgb(min(1, 50%) 0 0)}",
    ] {
        assert_eq!(warned(text), (text.to_string(), vec![]));
    }
}

/// Many small files are as much as one large file.
#[test]
fn a_program_has_one_budget() {
    let started = std::time::Instant::now();
    let file = format!(".a {{ {}top: 0{}", "& & {".repeat(14), "}".repeat(15));
    let mut host = Files {
        budget: Budget::small(),
        ..Files::default()
    };
    let refused = (0..40).find_map(|i| {
        let source = Source {
            file: i,
            path: format!("{i}.css").into(),
            text: file.clone(),
        };
        bundle(&mut host, source, false).err()
    });
    let refused = refused.expect("40 files are too much");
    assert!(refused.message.starts_with("this rule grows"), "{}", refused.message);
    assert!(refused.at.file > 5, "{:?}", refused.at);
    // Nothing is read after that, not even a file that needs none of it.
    let small = Source {
        file: 40,
        path: "small.css".into(),
        text: ".a { top: 0 }".into(),
    };
    assert_eq!(bundle(&mut host, small, false).unwrap_err(), refused);
    assert!(started.elapsed().as_secs() < 60, "{:?}", started.elapsed());
}

#[test]
fn a_spent_budget_names_the_stylesheets_that_took_the_most() {
    let mut host = Files {
        budget: Budget::small(),
        ..Files::default()
    };
    // Each level more takes twice as much.
    let refused = [12, 15, 14, 13, 18].into_iter().enumerate().find_map(|(i, depth)| {
        let source = Source {
            file: i as u32,
            path: format!("{depth}.css").into(),
            text: format!(".a {{ {}top: 0{}", "& & {".repeat(depth), "}".repeat(depth + 1)),
        };
        bundle(&mut host, source, false).err()
    });
    let refused = refused.unwrap();
    assert_eq!(refused.at.file, 4);
    let (_, largest) = refused.message.split_once("The largest shares: ").unwrap();
    let names: Vec<_> = largest
        .split(", ")
        .map(|share| share.split(' ').next().unwrap())
        .collect();
    assert_eq!(names, ["18.css", "15.css", "14.css"], "{largest}");
    assert!(largest.ends_with("%)"), "{largest}");
}

/// What isn't repeated takes nothing, however much it is.
#[test]
fn a_large_project_does_not_use_the_budget() {
    let mut host = Files::default();
    let text = ".card { color: red; &:hover { color: blue } .title & { top: 0 } }\n".repeat(2000);
    for file in 0..20 {
        let source = Source {
            file,
            path: format!("{file}.css").into(),
            text: text.clone(),
        };
        bundle(&mut host, source, false).unwrap();
    }
    assert!(host.budget.has(Budget::SIZE));
}

/// Each declaration of a rule has a copy of the rule's classes, and a class can have a long name.
#[test]
fn copied_class_lists_are_counted() {
    let rule = |name: usize, classes: usize, declarations: usize| -> &'static str {
        let classes = (0..classes).map(|i| format!(".c{i}{}", "x".repeat(name)));
        let classes = classes.collect::<Vec<_>>().join(",");
        format!(
            "{classes} {{ {} }} .d {{ top: 0 }}",
            "composes: d;".repeat(declarations)
        )
        .leak()
    };
    assert!(read(&[("a.css", rule(1, 50, 50))], true).1.is_ok());
    for text in [rule(1, 300, 300), rule(2000, 50, 50)] {
        let (message, _) = refused(text, true);
        assert!(message.starts_with("this `composes`"), "{message}");
    }
}

#[test]
fn imports_that_grow_without_end_are_refused() {
    let name = |i: usize| -> &'static str { format!("{i}.css").leak() };
    let twice =
        |i: usize| -> &'static str { format!("@import \"./{0}.css\"; @import \"./{0}.css\" print;", i + 1).leak() };
    let mut files: Vec<(&'static str, &'static str)> = (0..30).map(|i| (name(i), twice(i))).collect();
    let comment: &'static str = format!("/*{}*/ .a {{ top: 0 }}", "-".repeat(1 << 14)).leak();
    files.push((name(30), comment));
    let message = read(&files, false).1.unwrap_err().message;
    assert!(message.starts_with("this `@import` reads a file again"), "{message}");

    // A file that emits more than twice its size uses the allowance up. Its copy doesn't refill it.
    let nested: &'static str = format!(".a {{ {}top: 0{}", "& & {".repeat(9), "}".repeat(10)).leak();
    let far: &'static str = "@import \"./c.css\"; @import \"https://fonts.example/a.css\";";
    let twice: &'static str = "@import \"./b.css\" print; @import \"./b.css\" screen;";
    let (host, sheet) = read(&[("a.css", twice), ("b.css", far), ("c.css", nested)], false);
    assert!(
        sheet.is_ok() && host.budget.left() < Budget::small().left(),
        "{:?}",
        host.budget
    );

    let once = |i: usize| -> &'static str { format!("@import \"./{}.css\" print;", i + 1).leak() };
    let mut files: Vec<(&'static str, &'static str)> = (0..100).map(|i| (name(i), once(i))).collect();
    files.push((name(100), ".a { top: 0 }"));
    let message = read(&files, false).1.unwrap_err().message;
    assert!(message.contains("nested more than 64 deep"), "{message}");
}

#[test]
fn long_lists_are_read_once() {
    let quick = |what: &str, text: String| {
        let files = [("a.css", &*text.leak()), ("b.css", ".b { top: 0 }")];
        let started = std::time::Instant::now();
        read(&files, false).1.unwrap().css(&Names::default());
        // Asking about every item for each item takes minutes in a debug build.
        assert!(started.elapsed().as_secs() < 15, "{what}: {:?}", started.elapsed());
    };
    let sets = vec!["image-set(url(./a.png) 1x)"; 20_000].join(",");
    quick("image-set()", format!(".a {{ background: {sets} }}"));
    quick("`;`", format!("{}@import \"./b.css\";", ";".repeat(100_000)));
    let items: Vec<_> = (0..40_000).map(|i| format!("--p{i} 1s")).collect();
    quick("transition", format!(".a {{ transition: {} }}", items.join(",")));
}

/// `.a { &form {} }` never worked in browsers. Written out, it does.
#[test]
fn an_element_after_an_ampersand_gets_a_warning() {
    let (out, warnings) = warned(".a { &:hover, &form { top: 0 } }");
    assert_eq!(out, ".a:hover,form.a{top:0}");
    assert_eq!(warnings, ["&:hover, &form"]);
    for fine in [
        ".a { & form, form&, &.b, &:is(form) { top: 0 } }",
        ".a { &/**/ form { top: 0 } }",
    ] {
        assert!(warned(fine).1.is_empty(), "{fine}");
    }
}
