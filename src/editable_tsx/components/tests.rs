use super::*;

/// The same file, opted in. The line comes last, so no span moves.
fn open(source: &str) -> String {
    format!("{source}\nexport const editable = true;")
}

fn fields(source: &str) -> Vec<(String, String, String)> {
    closed_fields(&open(source))
}

fn closed_fields(source: &str) -> Vec<(String, String, String)> {
    extract("components/a.tsx", source)
        .0
        .fields
        .into_iter()
        .map(|f| (f.key, f.label, f.default_value.as_str().unwrap_or("[list]").to_owned()))
        .collect()
}

fn values(source: &str) -> Vec<String> {
    fields(source).into_iter().map(|(_, _, value)| value).collect()
}

const BRANCHES: &str = r#"
export function Faq({ lang, admin }: { lang: string; admin: boolean }) {
  return <section>{lang === "es" ? <div><h2>{"Dos"}</h2><p>Texto dos</p></div> : <div><h2>One</h2></div>}
    {admin && <p>Staff note</p>}
    {lang === "es" ? "Corto" : "Short"}
  </section>;
}"#;

#[test]
fn conditional_branches_of_a_component_are_fields() {
    assert_eq!(
        values(BRANCHES),
        ["Dos", "Texto dos", "One", "Staff note", "Corto", "Short"]
    );
    // A page keeps leaving them out.
    let page = BRANCHES.replace("export function", "export default function");
    assert!(extract_source(&page).fields.is_empty());
}

#[test]
fn copy_objects_follow_the_property_that_shows_them() {
    let source = r#"
const COPY = { en: { title: "One", start: "Go", tone: "dark" }, es: { title: "Dos", start: "Ir", tone: "light" } };
export const metadata = { title: "Page title" };
export function Hero({ lang }: { lang: string }) {
  const t = lang === "es" ? COPY.es : COPY.en;
  return <section className={t.tone} aria-label={t.start}><h1>{t.title}</h1><button>{t.start}</button><p>{`${t.title} and`}</p></section>;
}"#;
    let (extracted, found) = extract("components/a.tsx", &open(source));
    let copy: Vec<_> = extracted
        .fields
        .iter()
        .map(|f| (f.key.as_str(), f.label.as_str()))
        .collect();
    assert_eq!(copy[0], ("copy_1", "Heading"));
    assert_eq!(copy[1], ("copy_2", "Button text"));
    assert!(extracted.fields.iter().all(|f| f.default_value != "Page title"));
    // A class name and an accessible name are never offered as text to click.
    let read: Vec<&str> = found
        .reads
        .iter()
        .map(|((s, e), _)| &source[*s as usize..*e as usize])
        .collect();
    assert_eq!(read, ["t.title", "t.start", "t.title"]);
    // A file that stays in code has no text to edit, and still shows that of a file that opts in.
    let (closed, found) = extract("components/a.tsx", source);
    assert!(closed.fields.is_empty());
    assert_eq!(found.reads.len(), 3);
}

#[test]
fn a_text_that_a_type_names_stays_in_code() {
    let offered = |types: &str, text: &str| {
        let mut components = Components::default();
        let source = open(&format!("export function A() {{ return <p>{text}</p>; }}"));
        components.add((0, 0), "a.tsx", Some("components/a.tsx"), &source, Vec::new(), true);
        components.add((1, 1), "types.ts", Some("lib/types.ts"), types, Vec::new(), false);
        components.finish(std::iter::empty());
        components.fixed.is_empty()
    };
    for (types, text) in [
        ("export type A = 'New' | 'Sale';", "New"),
        ("export interface A { b?: { c: 'New' }[] }", "New"),
        ("export type A = `No. ${string}`;", "No. 7"),
        ("export type A = keyof { New: 1 };", "New"),
        (
            "export const L = ['New'] as const; export type A = (typeof L)[number]; f('New');",
            "New",
        ),
        ("export const kind = f.select(['New', 'Sale']);", "New"),
        ("export type A = `${number}-${number}`;", "12-24"),
        (
            "export type A = `${number}-${number}`;",
            "123456789012345678901234567890123-24",
        ),
        (
            "export type A = `${number}-${number}`;",
            "12-123456789012345678901234567890123",
        ),
        ("export type A = `${string}x${number}`;", "Box x4"),
    ] {
        assert!(!offered(types, text), "{types}");
    }
    for types in [
        "",
        "export type A = 'Newer';",
        "export type A = `${string}`;",
        "export type A = `${number}-${number}-${number}`;",
        "export type A = `${number}x${number}`;",
        "export type A = `${number}`;",
        "export type A = `${string}-${string}`;",
        "export const a = { New: 'New' };",
    ] {
        assert!(offered(types, "New"), "{types}");
    }
}

#[test]
fn a_long_text_is_compared_with_a_template_at_once() {
    let mut components = Components::default();
    let source = open(&format!(
        "export function A() {{ return <p>{}</p>; }}",
        "word 12 ".repeat(2000)
    ));
    components.add((0, 0), "a.tsx", Some("components/a.tsx"), &source, Vec::new(), true);
    let types = "type A = string; export type B = `${A}${A}${A}${A}-${A}` | `${A}w${A}o${A}r${A}d${number}${A}x`;";
    components.add((1, 1), "types.ts", Some("lib/types.ts"), types, Vec::new(), false);
    let start = std::time::Instant::now();
    components.finish(std::iter::empty());
    assert!(components.fixed.is_empty());
    assert!(start.elapsed().as_secs() < 5, "{:?}", start.elapsed());
}

#[test]
fn a_page_uses_the_texts_its_code_reads() {
    let words = open("export const WORDS = { slogan: 'Slogan', foot: 'Foot' };");
    let used = |page: &str| {
        let mut components = Components::default();
        components.add((0, 0), "words.ts", Some("lib/words.ts"), &words, Vec::new(), true);
        components.add((1, 1), "page.tsx", Some("app/b/page.tsx"), page, vec![0], false);
        components.finish([("app/b/page.tsx".to_owned(), 1)].into_iter());
        components.used["app/b/page.tsx"]
            .iter()
            .map(|(_, at)| *at)
            .collect::<Vec<_>>()
    };
    for (page, texts) in [
        ("export default () => <p>{WORDS.slogan}</p>;", vec![]),
        (
            "export default () => { const t = WORDS.slogan; return <p>{t}</p>; };",
            vec![0],
        ),
        (
            "export default () => { const { slogan: t } = WORDS; return <p>{t}</p>; };",
            vec![0],
        ),
        ("export default () => <p title={WORDS['foot']}>x</p>;", vec![1]),
        (
            "export const metadata = { title: WORDS.slogan }; export default () => <p>x</p>;",
            vec![0],
        ),
        ("export default ({ k }) => <p>{WORDS[k]}</p>;", vec![0, 1]),
        ("export default () => <A {...WORDS} />;", vec![0, 1]),
        (
            "function A({ slogan }) { return <p>{slogan}</p>; } export default () => <A slogan=\"x\" />;",
            vec![],
        ),
        (
            "function A({ slogan }) { return <p>{slogan}</p>; } export default () => <main>{A(x)}</main>;",
            vec![0],
        ),
        (
            "const a = function ({ slogan }) { return slogan; }; export default () => <p>{a(x)}</p>;",
            vec![0],
        ),
        ("export default () => <p>{format(WORDS)}</p>;", vec![0, 1]),
        (
            "export default () => { let slogan = ''; ({ slogan } = WORDS); return <p>{slogan}</p>; };",
            vec![0],
        ),
        (
            "export default () => { let t = ''; ({ foot: t } = WORDS); return <p>{t}</p>; };",
            vec![1],
        ),
        ("export default () => <p>{Object.values(WORDS)}</p>;", vec![0, 1]),
    ] {
        assert_eq!(used(page), texts, "{page}");
    }
    // Another file can take the object and read it.
    let mut components = Components::default();
    components.add((0, 0), "words.ts", Some("lib/words.ts"), &words, Vec::new(), true);
    let list = "export const List = ({ of }) => <p>{Object.values(of)}</p>;";
    components.add((1, 1), "list.tsx", Some("components/list.tsx"), list, Vec::new(), false);
    let page = "export default () => <List of={WORDS} />;";
    components.add((2, 2), "page.tsx", Some("app/b/page.tsx"), page, vec![0, 1], false);
    components.finish([("app/b/page.tsx".to_owned(), 2)].into_iter());
    assert_eq!(components.used["app/b/page.tsx"].len(), 2);
}

#[test]
fn code_and_browser_files_have_no_fields() {
    for source in [
        "\"use client\";\nexport function A() { return <p>Text</p>; }",
        "\"use interactive\";\nexport function A() { return <p>Text</p>; }",
        "export function A() { return <script>text</script>; }",
        "export function A() { return <button onClick={() => alert(\"Text\")} className=\"wide\" />; }",
    ] {
        assert_eq!(fields(source), [], "{source}");
    }
    // Each file opts in for itself.
    for line in ["", "export const editable = false;\n"] {
        let source = format!("{line}export function A() {{ return <p>Text</p>; }}");
        assert_eq!(closed_fields(&source), [], "{source}");
    }
    assert_eq!(values("export function A() { return <p>Text</p>; }"), ["Text"]);
    for file in [
        "app/layout.tsx",
        "app/error.tsx",
        "node_modules/a/b.tsx",
        "_generated/a.ts",
        "../a.tsx",
        ".sp/a.tsx",
        "a/./b.tsx",
        "a\\b.tsx",
        "C:/a.tsx",
        "/a.tsx",
        "a.css",
        "a.d.ts",
        "a\n.tsx",
    ] {
        assert!(!is_component_path(file), "{file}");
    }
    assert!(is_component_path("components/home/faq.view.tsx") && is_component_path("lib/words.ts"));
}

#[test]
fn labels_are_words_an_editor_knows_and_names_come_from_the_file() {
    let labels = |source: &str| {
        fields(source)
            .into_iter()
            .map(|(key, label, _)| (key, label))
            .collect::<Vec<_>>()
    };
    let pair = |key: &str, label: &str| (key.to_owned(), label.to_owned());
    assert_eq!(
        labels(
            r#"export function A() { return <><PanelHeading title="T" description="D" /><ArrowLink href="/x">Go</ArrowLink>
            <h2><span>Inner</span></h2><p>Text</p></>; }"#
        ),
        [
            pair("panel_heading_title_1", "Heading"),
            pair("panel_heading_description_1", "Description"),
            pair("arrow_link_href_1", "Link address"),
            pair("text_1", "Text"),
            pair("text_2", "Heading"),
            pair("text_3", "Paragraph"),
        ]
    );
    let files: Vec<String> = [
        "components/closing-banner.tsx",
        "components/home/faq.view.tsx",
        "components/a/index.tsx",
        "lib/faq.ts",
    ]
    .map(String::from)
    .into();
    assert_eq!(names(files.iter()), ["Closing banner", "Faq (Home)", "A", "Faq (Lib)"]);
}

#[test]
fn writeback_changes_one_literal_of_a_component() {
    let source = "export const editable = true;\nconst COPY = { en: { title: 'One' }, es: { title: \"Dos\" } };\nexport function H({ l }: { l: string }) { const t = l ? COPY.es : COPY.en; return <h1>{t.title}</h1>; }\n";
    let overrides = serde_json::json!({ "copy_1": "It's new" });
    let WritebackResult::Updated(next) = apply_overrides("lib/h.tsx", source, overrides.as_object().unwrap()).unwrap()
    else {
        panic!("expected an edit");
    };
    assert_eq!(next, source.replace("'One'", "'It\\'s new'"));
    let missing = serde_json::json!({ "copy_9": "x" });
    assert!(matches!(
        apply_overrides("lib/h.tsx", source, missing.as_object().unwrap()).unwrap(),
        WritebackResult::Conflict(_)
    ));
}

#[test]
fn only_files_a_page_imports_can_be_named() {
    let dir = tempfile::tempdir().unwrap();
    let write = |file: &str, source: &str| {
        let path = dir.path().join("sp").join(file);
        std::fs::create_dir_all(path.parent().unwrap()).unwrap();
        std::fs::write(path, source).unwrap();
    };
    write(
        "app/page.tsx",
        "import { A } from \"../components/a\"; import { O } from \"../../outside\"; export default () => <A />;",
    );
    write(
        "components/a.tsx",
        "export { WORDS } from \"../lib/words\"; export function A() { return <p>Text</p>; }",
    );
    write("lib/words.ts", "export const WORDS = { a: \"Text\" };");
    write("components/unused.tsx", "export function U() { return <p>Text</p>; }");
    // Next to the source root, so it is no file of the app.
    write("../outside.tsx", "export { U } from \"./sp/components/unused\";");
    let root = dir.path().join("sp");
    let files = imported_by_pages(&crate::loader::Disk, &root);
    let imported = |file: &str| files.contains(Path::new(file));
    assert!(imported("components/a.tsx") && imported("lib/words.ts"));
    assert!(!imported("components/unused.tsx") && !imported("components/none.tsx"));
    assert_eq!(files.len(), 3);
    // A root behind a link has the same files.
    #[cfg(unix)]
    {
        std::os::unix::fs::symlink(&root, dir.path().join("link")).unwrap();
        assert_eq!(imported_by_pages(&crate::loader::Disk, &dir.path().join("link")), files);
    }
}

#[test]
fn text_a_component_takes_is_checked_and_never_a_field_of_the_page() {
    let source = r#"export default () => <>
      <Hero id="hero" title={<>{"Publish from the AI "}<Accent>{"you already use"}</Accent>{" "}</>}
        lede="Connect once." subtitle="Own" tone={{ name: "dark" }} beneath={ok && <p>Private</p>} />
      <Notes items={[{ intro: "First", tagline: "One" }, { intro: "Second", tagline: "Two" }]} />
      <Steps steps={[{ title: "Connect", body: "It takes a minute." }, { title: 'Publish', body: "Done." }]} />
      <Tiles entries={[...marks.map((mark) => <b>Mark</b>), { id: "one", title: "Two", footer: <a href="/a">Guide</a> }]} />
      <h1>Last</h1>{ok ? <p>One</p> : null}
    </>"#;
    let own: Vec<_> = extract_source(source).fields.into_iter().map(|f| f.key).collect();
    assert_eq!(own, ["hero_subtitle_1", "heading_1"]);
    let read = |source: &str| -> Vec<(String, String)> {
        extract("app/a/page.tsx", &open(source))
            .0
            .fields
            .into_iter()
            .map(|f| (f.key, f.label))
            .collect()
    };
    let pair = |key: &str, label: &str| (key.to_owned(), label.to_owned());
    let fields = [
        pair("text_1", "Heading"),
        pair("text_2", "Heading"),
        pair("hero__lede_1", "Introduction"),
        pair("text_3", "Paragraph"),
        pair("notes__items_1", "Items"),
        pair("steps__steps_1", "Steps"),
        pair("text_4", "Text"),
        pair("link_url_1", "Link address"),
        pair("link_text_1", "Link text"),
        pair("tiles__entries__title_1", "Heading"),
        pair("text_5", "Paragraph"),
    ];
    assert_eq!(read(source), fields);
    // An edit of the page's own text moves none of these.
    assert_eq!(read(&source.replace("Last", "").replace("\"Own\"", "\"\"")), fields);

    let overrides = serde_json::json!({
        "text_2": "you like",
        "hero__lede_1": "Connect \"first\".",
        "steps__steps_1": [{ "title": "Link", "body": "It takes a minute." }, { "title": "Share", "body": "Done." }],
        "link_url_1": "/b",
    });
    let WritebackResult::Updated(next) =
        apply_overrides("app/a/page.tsx", &open(source), overrides.as_object().unwrap()).unwrap()
    else {
        panic!("expected an edit");
    };
    for part in [
        r#"<Accent>{"you like"}</Accent>"#,
        r#"{ title: "Link", body: "It takes a minute." }, { title: 'Share', body: "Done." }"#,
        r#"<a href="/b">"#,
    ] {
        assert!(next.contains(part), "{next}");
    }
}

#[test]
fn data_in_a_prop_leaves_the_keys_of_a_component_alone() {
    let source = r#"export function A() { return <><Facts facts={[{ text: "Fact words" }, { text: <i>Fact rich</i>, caption: "Cap" }]} />
      <figcaption>Real</figcaption></>; }"#;
    let keys: Vec<_> = fields(source).into_iter().map(|(key, _, value)| (key, value)).collect();
    let pair = |key: &str, value: &str| (key.to_owned(), value.to_owned());
    assert_eq!(
        keys,
        [
            pair("text_1", "Fact rich"),
            pair("facts__facts__text_1", "Fact words"),
            pair("facts__facts__caption_1", "Cap"),
            pair("caption_1", "Real"),
        ]
    );
}
