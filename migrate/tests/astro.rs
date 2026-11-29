use serde_json::Value;
use std::fs;
use std::path::Path;
use std::process::Command;

fn migrate(source: &Path, output: &Path, switches: &[&str]) -> (bool, Value) {
    let run = Command::new(env!("CARGO_BIN_EXE_spacepress-migrate"))
        .args(["--from", "astro", "app"])
        .arg(source)
        .arg("--out")
        .arg(output)
        .args(switches)
        .output()
        .unwrap();
    let report =
        serde_json::from_slice(&run.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&run.stderr)));
    (run.status.success(), report)
}

#[test]
fn imports_static_astro_markdown_and_assets_at_their_original_urls() {
    let fixture = tempfile::tempdir().unwrap();
    let source = fixture.path().join("source");
    let output = fixture.path().join("candidate");
    fs::create_dir_all(source.join("src/pages/archive")).unwrap();
    fs::create_dir_all(source.join("public")).unwrap();
    let page = "---\nlayout: ../layouts/Base.astro\ntitle: About\n---\n\nThis is the journal.\n";
    fs::write(source.join("src/pages/about.md"), page).unwrap();
    fs::write(source.join("src/pages/index.astro"), "<h1>Journal</h1>").unwrap();
    let html = "<section aria-label='Latest'><h1>Journal &amp; notes</h1>\n  <pre>  a\n b</pre> <a href='/about'>About</a></section>\n";
    fs::write(source.join("src/pages/archive/index.astro"), html).unwrap();
    fs::write(source.join("public/icon.bin"), [0, 255]).unwrap();

    let (ok, plan) = migrate(&source, &output, &["--dry-run"]);
    assert!(ok, "{plan}");
    assert_eq!(plan["source"], "astro");
    assert_eq!(plan["status"], "dry-run");
    assert!(!output.exists());
    let (ok, report) = migrate(&source, &output, &[]);
    assert!(ok, "{report}");
    assert_eq!(report["status"], "written");
    assert_eq!(report["entries"], plan["entries"]);
    assert!(
        report["entries"]
            .as_array()
            .unwrap()
            .iter()
            .any(|entry| { entry["pointer"] == "/src/pages/index.astro" && entry["outcome"] == "mapped" })
    );
    assert_eq!(fs::read(output.join("public/icon.bin")).unwrap(), [0, 255]);
    let converted = fs::read_to_string(output.join("sp/app/about/page.md")).unwrap();
    assert!(converted.contains("This is the journal."));
    assert!(!converted.contains("layout:"));
    assert_eq!(fs::read_to_string(source.join("src/pages/about.md")).unwrap(), page);

    assert_eq!(
        fs::read_to_string(source.join("src/pages/archive/index.astro")).unwrap(),
        html
    );
    assert!(output.join("sp/app/page.tsx").is_file());
    let generated = fs::read_to_string(output.join("sp/app/archive/page.tsx")).unwrap();
    assert!(generated.contains(&serde_json::to_string(html).unwrap()));
    let program = spacepress::loader::load(&output.join("spacepress.config.ts")).unwrap();
    let built = spacepress::pipeline::build(
        &output,
        &program,
        || Ok(spacepress::pipeline::Previous::none()),
        |_| None,
    )
    .unwrap();
    let literal = spacepress::compile::php_str(html);
    assert!(
        built
            .functions_php
            .lines()
            .any(|line| line.contains("Markup::trusted(") && line.contains(&literal)),
        "{}",
        built.functions_php
    );

    let (ok, refusal) = migrate(&source, &output, &[]);
    assert!(!ok, "{refusal}");
    assert_eq!(
        fs::read_to_string(output.join("sp/app/about/page.md")).unwrap(),
        converted
    );
}

#[test]
fn reports_dynamic_and_integration_dependent_astro_without_writing_routes() {
    let fixture = tempfile::tempdir().unwrap();
    let pages = fixture.path().join("source/src/pages");
    fs::create_dir_all(&pages).unwrap();
    let sources = [
        ("computed", "<p>{Astro.url}</p>"),
        ("front", "---\nconst title = 'Hi';\n---\n<h1>Journal</h1>"),
        ("island", "<Counter client:visible />"),
        ("attribute", "<p id={value}>Hi</p>"),
        ("slot", "<div><slot /></div>"),
        ("script", "<script src='/run.js'></script>"),
        ("events", "<p onclick='run()'>Hi</p>"),
        ("style", "<style>p { color: red }</style><p>Hi</p>"),
        ("directive", "<p class:list='large'>Hi</p>"),
        ("layout", "<main><Article /></main>"),
        ("invalid", "<p><b>Text</p>"),
        ("nonvoid", "<div/> A"),
        ("comment", "<p /* ignored */ id='value'>Text</p>"),
        ("unresolved", "<img src='./local.png' />"),
        ("[slug]", "<h1>Static</h1>"),
        ("404", "<h1>Missing</h1>"),
        ("_ignored", "<h1>Private</h1>"),
    ];
    for (stem, html) in sources {
        fs::write(pages.join(format!("{stem}.astro")), html).unwrap();
    }
    fs::write(
        fixture.path().join("source/src/middleware.ts"),
        "export const onRequest = (_, next) => next();",
    )
    .unwrap();
    let output = fixture.path().join("candidate");
    let (ok, report) = migrate(&fixture.path().join("source"), &output, &[]);
    assert!(ok, "{report}");
    let entries = report["entries"].as_array().unwrap();
    assert_eq!(entries.len(), sources.len() + 1);
    assert!(entries.iter().all(|e| e["outcome"] == "review"), "{report}");
    assert!(!output.join("sp/app").exists());
}

#[test]
fn refuses_two_sources_for_one_url_before_writing() {
    let fixture = tempfile::tempdir().unwrap();
    let pages = fixture.path().join("source/src/pages");
    fs::create_dir_all(pages.join("news")).unwrap();
    fs::write(pages.join("news.astro"), "<h1>News</h1>").unwrap();
    fs::write(pages.join("news/index.md"), "# News").unwrap();
    let output = fixture.path().join("candidate");
    let (ok, report) = migrate(&fixture.path().join("source"), &output, &[]);
    assert!(!ok && report.to_string().contains("map to the same page"), "{report}");
    assert!(!output.exists());
}
