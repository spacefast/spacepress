//! www/content/docs/reference/host-contract.md's generated part is `spacepress::host_contract::render_doc()`.
//! When this fails, run `SP_UPDATE_DOCS=1 cargo test --test host_contract` and commit the doc.

// Markdown-synced docs cannot contain raw HTML comments, so delimit the generated tail by its opening line.
const START: &str = "Host contract version: ";

#[test]
fn the_host_contract_doc_is_generated_from_the_code() {
    let path = concat!(
        env!("CARGO_MANIFEST_DIR"),
        "/www/content/docs/reference/host-contract.md"
    );
    let doc = std::fs::read_to_string(path).unwrap();
    let (head, _) = doc.split_once(START).expect("start marker");
    let expected = format!("{head}{}", spacepress::host_contract::render_doc());
    if std::env::var_os("SP_UPDATE_DOCS").is_some() {
        std::fs::write(path, &expected).unwrap();
    }
    assert!(
        doc.trim_end() == expected.trim_end(),
        "www/content/docs/reference/host-contract.md is stale: run SP_UPDATE_DOCS=1 cargo test --test host_contract"
    );
}

#[cfg(feature = "host")]
fn compile_hosted_manifest(files: &[(&str, &str)]) -> serde_json::Value {
    let work = tempfile::tempdir().unwrap();
    let project = work.path().join("app");
    for (rel, content) in files {
        let path = project.join(rel);
        std::fs::create_dir_all(path.parent().unwrap()).unwrap();
        std::fs::write(path, content).unwrap();
    }
    let source = work.path().join("source");
    let compiled = work.path().join("compiled");
    spacepress::host::sources(&project, &source).unwrap();
    std::fs::remove_dir_all(&project).unwrap();
    spacepress::host::compile_sources(&source, &compiled, &source, None).unwrap()
}

#[cfg(feature = "host")]
#[test]
fn hosted_manifest_reports_owns_frontend() {
    let with_page = compile_hosted_manifest(&[
        (
            "spacepress.config.ts",
            "import { defineConfig } from 'spacepress'; export default defineConfig({ name: 'withpage', admin: false });",
        ),
        (
            "sp/app/page.tsx",
            "export default function Home() { return <main>Hi</main>; }",
        ),
    ]);
    assert_eq!(with_page["hostContract"], spacepress::host_contract::HOST_CONTRACT);
    assert!(with_page.get("meta").is_none());
    assert_eq!(with_page["ownsFrontend"], true, "{with_page}");

    let with_not_found = compile_hosted_manifest(&[
        (
            "spacepress.config.ts",
            "import { defineConfig } from 'spacepress'; export default defineConfig({ name: 'withnf', admin: false });",
        ),
        (
            "sp/app/not-found.tsx",
            "export default function NotFound() { return <main>Gone</main>; }",
        ),
    ]);
    assert_eq!(with_not_found["pagePaths"], serde_json::json!([]));
    assert_eq!(with_not_found["ownsFrontend"], true, "{with_not_found}");

    let with_kind_url = compile_hosted_manifest(&[(
        "spacepress.config.ts",
        r#"import { collection, defineConfig, f } from "spacepress";
export const notes = collection({ title: f.text(), slug: f.slug({ source: "title" }) });
export default defineConfig({ name: "withurl", admin: false, permalinks: { notes: "/notes/:slug" } });"#,
    )]);
    assert_eq!(with_kind_url["pagePaths"], serde_json::json!([]));
    assert_eq!(with_kind_url["ownsFrontend"], true, "{with_kind_url}");

    let headless = compile_hosted_manifest(&[
        (
            "spacepress.config.ts",
            r#"import { collection, defineConfig, f, query } from "spacepress";
export const notes = collection({ title: f.text() });
export const ping = query({ access: "anyone" }, async () => ({ ok: true }));
export default defineConfig({ name: "headless", admin: false });"#,
        ),
        (
            "sp/app/api/ping/route.ts",
            r#"export const access = "anyone";
export async function GET() { return { status: 200, body: "pong" }; }"#,
        ),
    ]);
    assert_eq!(headless["pagePaths"], serde_json::json!([]));
    assert_eq!(
        headless["routes"],
        serde_json::json!([{ "method": "GET", "path": "/api/ping" }])
    );
    assert_eq!(headless["ownsFrontend"], false, "{headless}");

    let external = compile_hosted_manifest(&[(
        "spacepress.config.ts",
        r#"import { collection, defineConfig, f } from "spacepress";
export const notes = collection({ title: f.text(), slug: f.slug({ source: "title" }) });
export default defineConfig({
  name: "extfront",
  admin: false,
  frontend: "https://front.example",
  permalinks: { notes: "/notes/:slug" },
});"#,
    )]);
    assert_eq!(external["ownsFrontend"], false, "{external}");
}

/// The runtime wraps native WordPress pages in the app's layout, so an app whose only page component
/// is a layout serves /about/ itself, unless its config hands the frontend elsewhere.
#[cfg(feature = "host")]
#[test]
fn a_layout_for_wordpress_pages_owns_the_frontend() {
    const LAYOUT: &str = r#"import type { LayoutProps } from "spacepress/app";
export default function Site({ children }: LayoutProps) { return <main>{children}</main>; }"#;
    let marked = format!("export const pageLayout = true;\n{LAYOUT}");
    for (file, source) in [("sp/app/layout.tsx", LAYOUT), ("sp/app/(site)/layout.tsx", &marked)] {
        for (frontend, owns) in [
            ("", true),
            (", frontend: 'https://front.example'", false),
            (", frontend: false", false),
        ] {
            let config = format!(
                "import {{ defineConfig }} from 'spacepress'; export default defineConfig({{ name: 'layouts', admin: false{frontend} }});"
            );
            let manifest = compile_hosted_manifest(&[("spacepress.config.ts", &config), (file, source)]);
            assert_eq!(manifest["pagePaths"], serde_json::json!([]));
            assert_eq!(manifest["ownsFrontend"], owns, "{file}{frontend}: {manifest}");
        }
    }
}

#[cfg(feature = "host")]
#[test]
fn hosted_identity_uses_resolved_images_and_generated_cards() {
    let manifest = compile_hosted_manifest(&[
        (
            "spacepress.config.ts",
            r#"import { defineConfig } from "spacepress";
            export default defineConfig({ name: "notes", meta: { title: "Field Notes",
                favicon: "./icon.svg", logo: "https://cdn.example.org/logo.svg" } });"#,
        ),
        ("icon.svg", "<svg/>"),
    ]);
    let meta = &manifest["meta"];
    assert_eq!(meta["title"], "Field Notes");
    assert!(meta.get("description").is_none());
    assert_eq!(meta["logo"]["url"], "https://cdn.example.org/logo.svg");
    assert_eq!(meta["favicon"]["kind"], "asset");
    assert!(meta["ogImage"]["asset"].as_str().unwrap().starts_with("meta-og-"));
    let image_only = compile_hosted_manifest(&[
        (
            "spacepress.config.ts",
            r#"import { defineConfig } from "spacepress";
            export default defineConfig({ name: "notes", meta: { ogImage: "./public/cover.png" } });"#,
        ),
        ("public/cover.png", "cover"),
    ]);
    assert_eq!(
        image_only["meta"],
        serde_json::json!({"ogImage":{"kind":"public","url":"/cover.png"}})
    );
}

#[cfg(feature = "host")]
#[test]
fn explicit_card_route_wins_over_discovered_images() {
    let manifest = compile_hosted_manifest(&[
        (
            "spacepress.config.ts",
            r#"import { defineConfig } from "spacepress";
            export default defineConfig({ name: "notes", meta: { ogImage: "/share/card?lang=en" } });"#,
        ),
        ("opengraph-image.tsx", "export default () => <div>Unused</div>"),
    ]);
    assert_eq!(
        manifest["meta"]["ogImage"],
        serde_json::json!({"kind":"route", "url":"/share/card?lang=en"})
    );
}

#[cfg(feature = "host")]
#[test]
fn managed_cards_claim_a_route_only_when_a_page_uses_one() {
    let mut files = vec![
        (
            "spacepress.config.ts",
            "import { defineConfig } from 'spacepress'; export default defineConfig({ name: 'cards', admin: false });",
        ),
        (
            "sp/app/notes/[slug]/page.tsx",
            "export default function Note() { return <main>Note</main>; }",
        ),
        (
            "sp/app/opengraph-image.tsx",
            "export default function Site() { return <div>Site</div>; }",
        ),
    ];
    assert_eq!(compile_hosted_manifest(&files)["routes"], serde_json::json!([]));
    files.push((
        "sp/app/notes/[slug]/opengraph-image.tsx",
        r#"import type { ImageProps } from "spacepress/app";
export default function Card({ params, style, meta, path }: ImageProps<"notes/[slug]">) {
  return <div style={{ color: style.colors.foreground }}>{meta.title} {params.slug} {path}</div>;
}"#,
    ));
    let manifest = compile_hosted_manifest(&files);
    assert!(manifest.get("imagePaths").is_none());
    assert_eq!(
        manifest["routes"],
        serde_json::json!([{"method":"GET", "path":"/__sp/og/*path"}])
    );
}
