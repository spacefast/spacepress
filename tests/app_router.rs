//! `sp/app/` end to end (docs/spec/rendering.md §1–§3): the route conventions compile, the
//! generated `routes.d.ts` types links and params, and the router serves every page, layout,
//! guard, catch-all, handler and error state on a real WordPress (tests/php/app_router.php).
use std::path::{Path, PathBuf};
use std::process::Command;

mod common;

fn first() -> Command {
    let mut command = Command::new(env!("CARGO_BIN_EXE_spacepress"));
    command.env("XDG_CACHE_HOME", env!("CARGO_TARGET_TMPDIR"));
    command
}

fn root() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR"))
}

/// Writes each `(path, source)` under `dir`, creating parent directories.
fn write_files(dir: &Path, files: &[(&str, &str)]) {
    for (path, source) in files {
        let path = dir.join(path);
        std::fs::create_dir_all(path.parent().unwrap()).unwrap();
        std::fs::write(path, source).unwrap();
    }
}

fn fixture(name: &str, test: &str) -> PathBuf {
    let tmp = std::env::temp_dir().join(format!("spacepress-{name}-{test}-{}", std::process::id()));
    let _ = std::fs::remove_dir_all(&tmp);
    common::copy_tree(&root().join("tests/fixtures").join(name), &tmp, &[]);
    tmp
}

fn files_below(dir: &Path) -> Vec<PathBuf> {
    let mut found = Vec::new();
    for entry in std::fs::read_dir(dir).unwrap() {
        let path = entry.unwrap().path();
        if path.is_dir() {
            found.extend(files_below(&path));
        } else {
            found.push(path);
        }
    }
    found
}

fn build(project: &Path) {
    let out = first().arg("build").arg(project).output().unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
}

fn require_playwright() {
    assert!(
        root()
            .join("tests/differential/client/node_modules/playwright-core")
            .is_dir(),
        "run: npm ci --prefix tests/differential/client && npx --prefix tests/differential/client playwright-core install chromium-headless-shell"
    );
}

/// A built `schema.php`, decoded by PHP.
fn schema_json(schema_php: &Path) -> serde_json::Value {
    let out = Command::new("php")
        .args(["-r", "echo json_encode(require $argv[1]);"])
        .arg(schema_php)
        .output()
        .unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    serde_json::from_slice(&out.stdout).unwrap()
}

/// The JSON a harness prints after WordPress's notices.
fn json_after_notices(stdout: &str) -> serde_json::Value {
    let json = stdout
        .lines()
        .skip_while(|l| !l.starts_with('{'))
        .collect::<Vec<_>>()
        .join("\n");
    serde_json::from_str(&json).unwrap_or_else(|_| panic!("{stdout}"))
}

/// Runs `sources` then `compile-sources` for `project` into `work`, and returns the compiled dir.
fn compile_sources(project: &Path, work: &Path) -> PathBuf {
    let (sources, compiled) = (work.join("sources"), work.join("compiled"));
    let out = first()
        .arg("sources")
        .arg(project)
        .arg("--out")
        .arg(&sources)
        .output()
        .unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    let out = first()
        .arg("compile-sources")
        .arg(&sources)
        .arg(&compiled)
        .arg(project)
        .output()
        .unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    compiled
}

/// The first 6 bytes of `bytes`' SHA-256 as 12 lowercase hex digits.
fn short_hash(bytes: impl AsRef<[u8]>) -> String {
    use sha2::Digest;
    sha2::Sha256::digest(bytes)[..6]
        .iter()
        .map(|b| format!("{b:02x}"))
        .collect()
}

#[test]
fn guarded_home_links_and_item_moves_respect_wordpress_boundaries() {
    let project = tempfile::tempdir().unwrap();
    let project = project.path();
    let files = [
        (
            "spacepress.config.ts",
            r#"import { collection, defineConfig, f } from "spacepress";
export const notes = collection({ title: f.text(), slug: f.slug({ source: "title" }).optional() }, {
  title: "title",
});
export default defineConfig({ name: "guardboundaries", admin: false });"#,
        ),
        (
            "sp/app/page.tsx",
            r#"export const access = "subscriber";
export default function Home() { return <p>Signed-in home</p>; }"#,
        ),
        (
            "sp/app/links/page.tsx",
            r#"import { Link } from "spacepress/app";
export default function Links() {
  return <main>
    <Link href="/?s=drives" prefetch={undefined} requireAuth={undefined}>Search</Link>
    <Link href="/?p=1#article" prefetch>Post</Link>
    <Link href="/?feed=rss2" prefetch aria-label="Subscribe to the feed">Feed</Link>
    <Link href="/?view=compact#section" prefetch>App</Link>
    <Link href="/links?view=compact#section" prefetch reloadDocument>Reload</Link>
    <Link href="/" requireAuth={false} reloadDocument>Reload home</Link>
    <Link href="/links" prefetch reloadDocument={false}>Navigate</Link>
    <Link href="/?view=compact#section" reloadDocument>Guarded reload</Link>
  </main>;
}"#,
        ),
        (
            "sp/app/notes/[slug]/page.tsx",
            r#"import { db } from "spacepress/server";
import { notFound, type PageProps } from "spacepress/app";
export const access = ({ user }) => user === null;
export default async function Note({ params }: PageProps<"notes/[slug]">) {
  const item = await db.notes.get({ slug: params.slug });
  if (!item) notFound();
  return <p>Guarded public preview</p>;
}"#,
        ),
    ];
    write_files(project, &files);
    build(project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/guarded_links_and_moves.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
}

/// The router over HTTP: what each URL answers, as tests/php/app_router.php observes it.
#[test]
fn app_router_serves_pages_on_wordpress() {
    let project = fixture("app-router", "serve");
    common::copy_tree(
        &root().join("tests/fixtures/page-access/sp/app"),
        &project.join("sp/app"),
        &[],
    );
    // One route per literal `openGraph.url`, and one that computes each of them. Dynamic ones, which
    // the site's page lists leave out.
    let urls: serde_json::Value = serde_json::from_str(include_str!("fixtures/page-urls.json")).unwrap();
    let accepted = urls["accepted"].as_array().unwrap();
    let refused = urls["refused"].as_array().unwrap();
    for (i, url) in accepted.iter().enumerate() {
        write_files(
            &project,
            &[(
                &format!("sp/app/og-literal/u{i}/[at]/page.tsx"),
                &format!(
                    "export const metadata = {{ openGraph: {{ url: {url} }} }};\nexport default function P() {{ return <p/>; }}\n"
                ),
            )],
        );
    }
    let all: Vec<_> = accepted.iter().chain(refused).collect();
    write_files(
        &project,
        &[(
            "sp/app/og-computed/[at]/page.tsx",
            &format!(
                "import type {{ PageProps }} from \"spacepress/app\";\nconst urls: string[] = {};\nexport const metadata = ({{ params }}: PageProps<\"og-computed/[at]\">) => ({{ openGraph: {{ url: urls[Number(params.at.slice(1))]! }} }});\nexport default function P() {{ return <p/>; }}\n",
                serde_json::to_string(&all).unwrap()
            ),
        )],
    );
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/app_router.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value =
        serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)));
    assert_eq!(seen["null offsets"], serde_json::json!([]));
    let page = |key: &str| -> (u64, String, String) {
        let p = &seen[key];
        (
            p["status"].as_u64().unwrap_or_else(|| panic!("{key}: {p}")),
            p["title"].as_str().unwrap_or_default().to_string(),
            p["body"].as_str().unwrap_or_default().to_string(),
        )
    };
    let (status, _, downloads) = page("downloads");
    assert_eq!(status, 200);
    let expected_downloads = spacepress::file_list::list(
        &[
            "/downloads/résumé & notes.pdf",
            "/downloads/price#list!(2026).csv",
            "//example.com/file",
            "/downloads/../config",
        ]
        .into_iter()
        .map(spacepress::file_list::row)
        .collect::<String>(),
    );
    assert_eq!(
        expected_downloads,
        concat!(
            "<ul>",
            "<li><a href=\"/downloads/r%C3%A9sum%C3%A9%20%26%20notes.pdf\">résumé &amp; notes.pdf</a></li>",
            "<li><a href=\"/downloads/price%23list%21%282026%29.csv\">price#list!(2026).csv</a></li>",
            "</ul>",
        )
    );
    let tiles = downloads
        .split_once(r#"<div class="sp-file-list">"#)
        .and_then(|(_, rest)| rest.split_once("</div>"))
        .expect("authored FileList")
        .0;
    let pdf = r#"<span aria-hidden="true"><span>pdf</span></span>"#;
    let csv = r#"<span aria-hidden="true"><span>csv</span></span>"#;
    assert_eq!(
        tiles,
        expected_downloads
            .replace(">résumé", &format!(">{pdf}résumé"))
            .replace(">price", &format!(">{csv}price"))
    );
    assert!(downloads.contains(r#"<span aria-hidden="true"></span>README</a>"#));
    assert!(downloads.contains(r#"<ul><li><a href="/about/">About</a></li></ul>"#));
    assert_eq!(seen["file list styles"], serde_json::json!({"downloads": 1, "home": 0}));
    let access = &seen["page access"];
    for (link, path) in [
        ("Office", "/office/?view=todo#queue"),
        ("Archive", "/members/archive/2026/"),
        ("Tools", "/members/tools/"),
    ] {
        assert_eq!(
            access["links"]["guest"][link],
            serde_json::json!([access["login"][link], false, false])
        );
        for viewer in ["reader", "admin"] {
            assert_eq!(access["links"][viewer][link], serde_json::json!([path, true, true]));
        }
    }
    for viewer in ["guest", "reader", "admin"] {
        for (link, path) in [
            ("Guests", "/guest/"),
            ("Notes list", "/notes/"),
            ("Onboarding", "/onboarding/"),
        ] {
            assert_eq!(access["links"][viewer][link], serde_json::json!([path, true, true]));
        }
    }
    for (page, statuses) in [
        ("Office records", [302, 403, 200]),
        ("Member archive", [302, 200, 200]),
        ("Admin tools", [302, 403, 200]),
        ("Admin onboarding", [302, 403, 200]),
        ("Guest preview", [200, 403, 403]),
        ("Checkout", [302, 403, 200]),
        ("Signed desk", [302, 403, 200]),
        ("Staff lead", [302, 403, 200]),
        ("Member Lead", [200, 200, 200]),
        ("Member lead", [200, 200, 200]),
    ] {
        for (viewer, status) in ["guest", "reader", "admin"].into_iter().zip(statuses) {
            assert_eq!(
                access["pages"][viewer][page],
                serde_json::json!([status, status == 200]),
                "{viewer} {page}"
            );
        }
    }
    assert!(
        access["capitals"]
            .as_object()
            .unwrap()
            .values()
            .all(|shown| shown == false),
        "{}",
        access["capitals"]
    );
    assert_eq!(access["direct login"][0], access["direct login"][1]);
    assert_eq!(
        access["guard redirect"],
        format!("{}/guest/", seen["base"].as_str().unwrap())
    );
    assert_eq!(access["private pages"], serde_json::json!(["private", "private"]));
    for (viewer, status, post_status) in [("guest", 401, 401), ("reader", 403, 201), ("admin", 200, 201)] {
        assert_eq!(
            access["queue"][viewer],
            serde_json::json!([status, status == 200]),
            "{viewer}"
        );
        assert_eq!(
            access["checkout POST"][viewer],
            serde_json::json!([post_status, post_status == 201]),
            "{viewer}"
        );
    }
    assert_eq!(
        access["signed POST"],
        serde_json::json!({
            "unsigned": [401, false], "unsigned admin": [401, false], "wrong": [401, false], "signed": [202, true]
        })
    );
    assert_eq!(access["checkout without nonce"], 401);
    assert_eq!(access["private twin"], 404);
    assert_eq!(access["live"]["guest"], serde_json::json!([401, false]));
    assert_eq!(access["live"]["reader"], serde_json::json!([403, false]));
    assert_eq!(access["live"]["admin"], serde_json::json!([200, true]));
    assert_eq!(access["tools POST"]["guest"], serde_json::json!([401, false]));
    assert_eq!(access["tools POST"]["reader"], serde_json::json!([200, true]));
    assert_eq!(access["tools POST"]["admin"], serde_json::json!([200, true]));
    assert_eq!(access["guest cache"], "private, no-store, max-age=0");
    // The page renders inside its layout, with the layout's title template and its reads.
    let (status, title, body) = page("home");
    assert_eq!((status, title.as_str()), (200, "Home · Field Notes"));
    assert!(
        body.contains("<main><h1>Home</h1><ul><li>Hello</li></ul></main>"),
        "{body}"
    );
    assert_eq!(seen["home description"], true);
    // An anonymous visitor's page is cacheable (rendering.md §6.1; app_pages_cache_and_purge_by_what_they_read).
    assert_eq!(
        seen["home cache"][0],
        "public, max-age=0, s-maxage=300, must-revalidate"
    );
    // `<Link>` to a path on the site is the router region's navigation, loaded on the page, and is
    // written at the page's one address (`/notes/` under `/%postname%/`), never a redirect.
    assert!(body.contains(r#"/notes/" data-wp-interactive="sp/router" data-wp-on--click="actions.navigate" data-sp-template="document" data-wp-init---sp-prefetch="callbacks.preparePrefetch" data-wp-on--mouseenter="actions.prefetch">Notes</a>"#), "{body}");
    assert_eq!(seen["router module"], true);
    // Reads run as the visitor: the draft is missing for anonymous visitors, masked fields absent.
    assert_eq!(page("note").0, 200);
    assert!(
        page("note").2.contains("<article><h1>Hello</h1></article>"),
        "{}",
        page("note").2
    );
    assert_eq!(page("note").1, "Note hello · Field Notes");
    assert_eq!(seen["note canonical"], true);
    // The layout's link and the page's (`metadata.links`): the page repeats the layout's link with
    // its keys in another order, and it is in the head once.
    let social = &seen["note social"];
    let base = seen["base"].as_str().unwrap_or_default();
    assert_eq!(
        social["links"],
        serde_json::json!([
            ["describedby", format!("{base}/llms.txt"), "text/plain"],
            ["alternate", format!("{base}/notes/hello.md"), "text/markdown"]
        ]),
        "{social}"
    );
    // `metadata.scripts`: script modules, a path made absolute, each loading on client navigation too.
    assert_eq!(
        social["scripts"],
        serde_json::json!([[format!("{base}/note.js"), true], ["https://cdn.example/a.js", true]]),
        "{social}"
    );
    let hint = r#"document.documentElement.dataset.hint = localStorage.getItem("hint") || "none";"#;
    // The block template's document and SpacePress's own (a page render a plugin dropped) print the
    // same head.
    for (key, template) in [("note head", "document"), ("note plain head", "document")] {
        let head = &seen[key];
        assert_eq!(head["template"], template, "{head}");
        // The meta tags: the layout's viewport, robots, Open Graph and card; the page's image and
        // video with the layout's image details; the page's computed card fields (its
        // `site: undefined` keeps the layout's handle); the layout's theme color.
        let mut meta: Vec<serde_json::Value> = head["meta"].as_array().unwrap().clone();
        meta.sort_by_key(|m| m[0].as_str().unwrap().to_string());
        let mut want = vec![
            serde_json::json!(["viewport", "width=device-width, initial-scale=1, viewport-fit=cover"]),
            serde_json::json!(["robots", "index, follow, max-image-preview:large"]),
            serde_json::json!(["theme-color", "#030303"]),
            serde_json::json!(["og:type", "article"]),
            serde_json::json!(["og:site_name", "Field Notes"]),
            serde_json::json!(["og:locale", "en_US"]),
            serde_json::json!(["og:title", "Note hello · Field Notes"]),
            serde_json::json!(["og:description", "Notes."]),
            // The page's `canonical: "/notes/hello"`, at the page's one address.
            serde_json::json!(["og:url", format!("{base}/notes/hello/")]),
            serde_json::json!(["og:image", format!("{base}/og/hello.png")]),
            serde_json::json!(["og:image:width", "1200"]),
            serde_json::json!(["og:image:height", "630"]),
            serde_json::json!(["og:image:alt", "A notebook"]),
            serde_json::json!(["og:image:type", "image/png"]),
            serde_json::json!(["og:video", "https://cdn.example/clip.mp4"]),
            serde_json::json!(["og:video:secure_url", "https://cdn.example/clip.mp4"]),
            serde_json::json!(["og:video:type", "video/mp4"]),
            serde_json::json!(["og:video:width", "1280"]),
            serde_json::json!(["og:video:height", "720"]),
            serde_json::json!(["twitter:card", "summary_large_image"]),
            serde_json::json!(["twitter:site", "@fieldnotes"]),
            serde_json::json!(["twitter:title", "Note hello"]),
            serde_json::json!(["twitter:description", "A note."]),
            serde_json::json!(["twitter:image", format!("{base}/og/hello.png")]),
            serde_json::json!(["twitter:image:alt", "The note"]),
        ];
        want.sort_by_key(|m| m[0].as_str().unwrap().to_string());
        assert_eq!(meta, want, "{key}: {head}");
        // `links` carry `hreflang`, `as`, `crossorigin` (bare: anonymous), `sizes` and `title`.
        for link in [
            serde_json::json!({ "rel": "alternate", "href": format!("{base}/es/"), "hreflang": "es-ES" }),
            serde_json::json!({ "rel": "preload", "href": format!("{base}/fonts/brand.woff2"), "type": "font/woff2", "as": "font", "crossorigin": "" }),
            serde_json::json!({ "rel": "icon", "href": format!("{base}/favicon.png"), "type": "image/png", "sizes": "32x32" }),
            serde_json::json!({ "rel": "alternate", "href": format!("{base}/feed.xml"), "type": "application/rss+xml", "title": "Field Notes" }),
        ] {
            assert!(
                head["links"].as_array().unwrap().contains(&link),
                "{key}: {link} not in {head}"
            );
        }
        // Classic scripts, each with the nonce a CSP plugin set up in `wp_enqueue_scripts`: the hint
        // both files name runs once, inline; `/first.js`, blocking in the layout and deferred in the
        // page, is one blocking tag; the blocking script (its `strategy: undefined` the default)
        // loads plainly (no defer, async or module). All three come before the layout's stylesheet
        // link; the deferred one has `defer`.
        assert_eq!(
            head["scripts"],
            serde_json::json!([
                { "src": "", "inline": hint, "defer": false, "async": false, "nonce": "fixture-nonce", "beforeStyles": true },
                { "src": format!("{base}/first.js"), "inline": "", "defer": false, "async": false, "nonce": "fixture-nonce", "beforeStyles": true },
                { "src": "https://cdn.example/blocking.js", "inline": "", "defer": false, "async": false, "nonce": "fixture-nonce", "beforeStyles": true },
                { "src": format!("{base}/consent.js"), "inline": "", "defer": true, "async": false, "nonce": "fixture-nonce", "beforeStyles": false },
            ]),
            "{key}: {head}"
        );
        // A plugin printing on `wp_print_scripts` prints once, however many blocking scripts there are.
        assert_eq!(head["printHooks"], 1, "{key}: {head}");
        // `jsonLd`: the layout's graph (which the page repeats with its keys in another order) once,
        // and the page's article, each with the nonce. A value that tries to close the script or
        // open a comment stays a string inside the JSON.
        let json_ld = head["jsonLd"].as_array().unwrap();
        assert_eq!(
            json_ld
                .iter()
                .map(|d| (d["value"].clone(), d["nonce"].clone()))
                .collect::<Vec<_>>(),
            [
                (
                    serde_json::json!({ "@context": "https://schema.org", "@graph": [{ "@type": "WebSite", "name": "Field Notes", "url": "/" }] }),
                    serde_json::json!("fixture-nonce")
                ),
                (
                    serde_json::json!({ "@context": "https://schema.org", "@type": "Article", "headline": "</script><!-- hello & more" }),
                    serde_json::json!("fixture-nonce")
                ),
            ],
            "{key}: {head}"
        );
        for document in json_ld {
            let raw = document["raw"].as_str().unwrap();
            assert!(!raw.contains('<') && !raw.contains('>') && !raw.contains('&'), "{raw}");
        }
    }
    // A computed `metadata` a literal would refuse to build fails the page; nothing of it prints.
    // A layout's undefined fields are absent: the root layout's scripts still load below it.
    assert_eq!(
        seen["computed head"],
        serde_json::json!({
            "ok": [200, false],
            "comment": [500, false], "close": [500, false], "both": [500, false],
            "deferInline": [500, false], "badSrc": [500, false], "badStrategy": [500, false],
            "jsonFn": [500, false], "jsonNested": [500, false], "robots": [500, false], "graph": [500, false],
            "badGraphUrl": [500, false], "ogImage": [500, false], "lang": [500, false], "inherited": true,
            "spanish": ["es-ES", null, "es-ES "], "site language": ["en-US", null, "en-US "],
            "arabic": ["ar", "rtl", "ar rtl"], "azeri": ["az-Arab", "rtl", "az-Arab rtl"],
            "digits": ["ar-EG-u-nu-latn", "rtl", "ar-EG-u-nu-latn rtl"],
            "layoutCard": format!("{base}/layout.png"), "explicitCard": format!("{base}/specific.png"),
            "graphUrl": format!("{base}/shared/")
        })
    );
    // The address a reader of the page gets is the one the source names.
    let site = url::Url::parse(base).unwrap();
    for (i, url) in accepted.iter().enumerate() {
        let named = site.join(url.as_str().unwrap()).unwrap();
        for route in ["og-literal", "og-computed"] {
            let printed = seen["card urls"][route][i]
                .as_str()
                .unwrap_or_else(|| panic!("{route} {url}"));
            assert_eq!(url::Url::parse(printed).unwrap(), named, "{route} {url}: {printed}");
        }
    }
    let statuses = seen["card urls"]["refused"].as_array().unwrap();
    assert_eq!(statuses.len(), refused.len());
    for (url, status) in refused.iter().zip(statuses) {
        assert_eq!(status, 500, "{url}");
    }
    assert!(
        page("note as editor")
            .2
            .contains(r#"<aside class="secret">desk only</aside>"#)
    );
    // notFound(), an unpublished row and an unrouted URL all render not-found.tsx with a 404.
    for key in ["draft", "missing", "unrouted"] {
        let (status, title, body) = page(key);
        assert_eq!((status, title.as_str()), (404, "Not found · Field Notes"), "{key}");
        assert!(
            body.contains(r#"<h1 class="missing">No such page</h1>"#),
            "{key}: {body}"
        );
    }
    // Typed search params: parsed, defaulted, and a value the field refuses falls back.
    assert!(page("search").2.contains("page 3 q tea"));
    assert!(page("search defaults").2.contains("page 1 q none"));
    assert_eq!(seen["search noindex"], true);
    // `<Pagination>`: numbered links that keep the page's other arguments (never a flash marker),
    // page 1 without the argument, the current page marked and not a link, Previous and Next at
    // the ends only, and long runs collapsed around the current page.
    assert_eq!(
        seen["pagination"],
        serde_json::json!({
            "label": "Pagination",
            "items": [
                "Previous /notes/?q=tea&page=5 rel=prev",
                "1 /notes/?q=tea",
                "…",
                "4 /notes/?q=tea&page=4",
                "5 /notes/?q=tea&page=5",
                "6 current",
                "7 /notes/?q=tea&page=7",
                "8 /notes/?q=tea&page=8",
                "…",
                "12 /notes/?q=tea&page=12",
                "Next /notes/?q=tea&page=7 rel=next",
            ],
        }),
        "{seen}"
    );
    assert_eq!(
        seen["pagination first"],
        serde_json::json!(["1", "2", "3", "…", "12", "Next"]),
        "{seen}"
    );
    // A route group adds no segment; an optional catch-all matches its own folder and below.
    assert!(page("group").2.contains("<h1>About</h1>"));
    assert!(page("docs index").2.contains(r#"<p class="docs">index</p>"#));
    assert!(page("docs deep").2.contains(r#"<p class="docs">a &gt; b</p>"#));
    // A layout's guard: anonymous visitors go to the login page, a subscriber sees the page.
    assert_eq!(seen["guard anonymous"], serde_json::json!([302, true]));
    assert!(
        page("guard subscriber")
            .2
            .contains(r#"<section class="account"><h1>Your account</h1></section>"#)
    );
    // A render error: error.tsx with a 500, and the thrown message never reaches the page.
    let (status, _, body) = page("broken");
    assert_eq!(status, 500);
    assert!(body.contains("Something broke.") && !body.contains("hunter2"), "{body}");
    // route.ts, and a page's own POST handler.
    assert_eq!(seen["api"], serde_json::json!([200, "[\"Hello\"]"]));
    // A folder's capital letters are part of its address, as everywhere else on the web.
    assert_eq!(seen["api capitals"], serde_json::json!(["1", 404]));
    assert_eq!(seen["api method"], 405);
    assert_eq!(
        seen["api preflight"],
        serde_json::json!([204, "https://other.example", "content-type", "", 405])
    );
    assert_eq!(seen["home POST"], serde_json::json!([405, "method_not_allowed"]));
    assert_eq!(seen["query REST POST"], serde_json::json!([401, "rest_cannot_create"]));
    assert_eq!(seen["body REST POST"], serde_json::json!([401, "rest_cannot_create"]));
    assert_eq!(seen["page POST"], serde_json::json!([303, "/notes/hello?sent=1"]));
    assert_eq!(seen["page POST anonymous"], 401, "a page's handlers follow their guard");
    // A signed webhook route: refused without a valid HMAC, run as the system with one (it reads
    // the draft too).
    assert_eq!(
        (&seen["webhook unsigned"], &seen["webhook bad"]),
        (&serde_json::json!(401), &serde_json::json!(401))
    );
    // The system's read sees the draft too: 2 notes, where an anonymous visitor's sees 1.
    assert_eq!(seen["webhook"], serde_json::json!([202, "ping:2"]));

    // An unreachable attachment must neither expose its upstream URL nor become cacheable.
    assert_eq!(
        seen["download failure"],
        serde_json::json!([502, "download_unavailable", "private, no-store", false])
    );
    assert_eq!(seen["HEAD"], serde_json::json!([200, ""]));
    // Markdown twins of app pages: the page's own output as Markdown (no layout navigation),
    // the same for every visitor, a 404 for an unpublished item and none for a guarded page.
    assert_eq!(
        seen["twin home"],
        serde_json::json!([200, "# Home\n\n- Hello\n", "text/markdown; charset=UTF-8"])
    );
    assert_eq!(seen["twin note"], serde_json::json!([200, "# Hello\n"]));
    assert_eq!(
        seen["twin note as editor"], "# Hello\n",
        "a twin never carries what only some viewers may read"
    );
    assert_eq!(
        (&seen["twin draft"], &seen["twin guarded"]),
        (&serde_json::json!(404), &serde_json::json!(404))
    );
    assert_eq!(seen["twin link"][1], true);
    assert!(
        seen["twin link"][0][0]
            .as_str()
            .unwrap()
            .ends_with("/notes/hello.md>; rel=\"alternate\"; type=\"text/markdown\"")
    );
    // /llms.txt lists the app's public static pages that render, titled from their twins.
    let llms = seen["llms"].as_str().unwrap();
    assert!(
        !llms.contains("Hello world!") && !llms.contains("Sample Page"),
        "the installer's own post and page aren't the site's: {llms}"
    );
    let pages = llms
        .split("## Site pages\n\n")
        .nth(1)
        .expect("a Site pages section")
        .split("\n\n")
        .next()
        .unwrap();
    let titles: Vec<&str> = pages
        .lines()
        .map(|l| l.split(']').next().unwrap().trim_start_matches("- ["))
        .collect();
    assert_eq!(
        titles,
        ["About", "Field guide", "Colophon", "Downloads", "Notes", "Home"],
        "{llms}"
    );
    // WordPress keeps its own URLs.
    assert_eq!(seen["rest"], 200);
    assert_eq!(seen["feed"], 200);
    assert_eq!(seen["reserved"], false);
    assert_eq!(
        seen["head hygiene"],
        serde_json::json!({
            "home has wp feed": false,
            "home has comments feed": false,
            "home has rsd": false,
            "home has shortlink": false,
            "note has wp feed": false,
            "note has kind feed": true,
            "note has comments feed": false,
            "note has rsd": false,
            "note has shortlink": false,
        }),
        "{}",
        seen["head hygiene"]
    );
    // The root layout's own icon replaces WordPress's site icon.
    assert_eq!(
        seen["styles"],
        serde_json::json!({ "site icon": false, "layout icon": true })
    );
    let _ = std::fs::remove_dir_all(project);
}

/// WordPress in a subdirectory (tests/php/app_router_subdirectory.php): examples/full-site served under
/// `/blog`, as WordPress Playground serves every site under `/scope:<id>/`. A note's page (`url:
/// "/notes/:slug"`) answers at its own URL; the request path starts with the home path and the
/// item's path does not, so the two are compared without it.
#[test]
fn app_router_serves_item_pages_under_a_subdirectory() {
    let project = std::env::temp_dir().join(format!("spacepress-full-site-subdir-{}", std::process::id()));
    let _ = std::fs::remove_dir_all(&project);
    common::copy_tree(&root().join("examples/full-site"), &project, &[]);
    // A page folder with a dot in its name is a page like any other, with one address.
    std::fs::create_dir_all(project.join("sp/app/release.v1")).unwrap();
    std::fs::write(
        project.join("sp/app/release.v1/page.tsx"),
        "export default function Release() { return <h1>Release v1</h1>; }\n",
    )
    .unwrap();
    // A page with `<Pagination>`: its links are below the subdirectory once, not twice.
    std::fs::create_dir_all(project.join("sp/app/paged")).unwrap();
    std::fs::write(
        project.join("sp/app/paged/page.tsx"),
        "import { Pagination } from \"spacepress/app\";\nexport default function Paged() { return <main><h1>Paged</h1><Pagination page={1} pages={3} /></main>; }\n",
    )
    .unwrap();
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/app_router_subdirectory.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value =
        serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)));
    let url = seen["url"].as_str().unwrap();
    assert!(url.ends_with("/blog"), "{url}");
    assert_eq!(seen["link"], format!("{url}/notes/dawn-on-the-ridge/"));
    assert_eq!(seen["notes"], serde_json::json!([200, "Notes"]));
    assert_eq!(seen["note"], serde_json::json!([200, "Dawn on the ridge"]));
    // One address per page (#462): the bare spelling 301s to it, below the subdirectory.
    assert_eq!(
        seen["note bare"],
        serde_json::json!([301, format!("{url}/notes/dawn-on-the-ridge/")])
    );
    assert_eq!(seen["dotted"], serde_json::json!([200, "Release v1"]));
    assert_eq!(
        seen["dotted bare"],
        serde_json::json!([301, format!("{url}/release.v1/")])
    );
    assert_eq!(seen["paged"], serde_json::json!(["/blog/paged/?page=2", 200]), "{seen}");
    // Still a 404: a draft for a signed-out visitor, and a slug no note has.
    assert_eq!(seen["draft"], serde_json::json!([404, "Not found"]));
    assert_eq!(seen["missing"], serde_json::json!([404, "Not found"]));
    assert_eq!(seen["about"], serde_json::json!([200, "About"]));
    // A link keeps the form it was written in: a path, or a whole URL.
    for (name, base) in [("path", "/blog"), ("absolute", url)] {
        assert_eq!(
            seen["links"][name],
            serde_json::json!({
                "href": format!("{base}/notes/dawn-on-the-ridge/?q=tea%20time#body"),
                "template": "document", "prefetch": "actions.prefetch"
            }),
            "{name}: {seen}"
        );
    }
    let protected = &seen["auth links"];
    let direct = |base: &str| {
        serde_json::json!([
            format!("{base}/notes/dawn-on-the-ridge/?q=tea%20time&sort=new#body"),
            "actions.navigate",
            "actions.prefetch",
            false
        ])
    };
    let login = serde_json::json!([seen["login for target"], "", "", false]);
    assert_eq!(protected["guest"]["document path"], seen["login for target"]);
    assert_eq!(protected["guest"]["document absolute"], seen["login for target"]);
    assert_eq!(
        protected["member"]["document path"],
        "/blog/notes/dawn-on-the-ridge/?q=tea%20time&sort=new#body"
    );
    assert_eq!(protected["member"]["document absolute"], direct(url)[0]);
    for (name, base) in [("protected path", "/blog"), ("protected absolute", url)] {
        assert_eq!(protected["guest"][name], login, "{name}: {seen}");
        assert_eq!(protected["member"][name], direct(base), "{name}: {seen}");
    }
    for role in ["guest", "member"] {
        assert_eq!(protected[role]["public path"], direct("/blog"), "{role}: {seen}");
        assert_eq!(
            protected[role]["external"],
            serde_json::json!(["https://example.test/notes?q=tea#body", "", "", false]),
            "{role}: {seen}"
        );
    }
    assert_eq!(seen["links"]["home"]["href"], format!("{url}/"));
    assert_eq!(
        seen["links"]["without slash"],
        "/blog/notes/dawn-on-the-ridge?q=tea#body"
    );
    for (name, expected) in [
        ("file", "/blog/logo.svg?size=2#image".to_string()),
        ("reserved", "/blog/wp-login.php?redirect_to=%2Fnotes#login".to_string()),
        ("external", "https://example.test/notes?q=tea#body".to_string()),
        ("protocol relative", "".to_string()),
        (
            "outside home",
            format!("{}/blogger/notes", url.trim_end_matches("/blog")),
        ),
        ("fragment", "#body".to_string()),
        ("query", "?q=tea#body".to_string()),
    ] {
        assert_eq!(seen["links"][name]["href"], expected, "{name}: {seen}");
        assert_eq!(seen["links"][name]["template"], "", "{name}: {seen}");
    }
    let _ = std::fs::remove_dir_all(project);
}

/// `spacepress build` writes `sp/_generated/routes.d.ts`; with it, TypeScript checks every `<Link href>`
/// and `PageProps<"route">` against the app's own routes.
#[test]
fn generated_routes_type_links_and_params() {
    let project = fixture("app-router", "types");
    let schema = project.join("sp/schema.ts");
    let mut source = std::fs::read_to_string(&schema).unwrap();
    source.push_str("\nexport const memos = collection({ title: f.text() }, { title: \"title\" });\n");
    std::fs::write(schema, source).unwrap();
    build(&project);
    let routes = std::fs::read_to_string(project.join("sp/_generated/routes.d.ts")).unwrap();
    assert!(
        routes.contains(r#""notes/[slug]": { path: `/notes/${string}`; params: { slug: string } };"#),
        "{routes}"
    );
    let types = root().join("types/spacepress");
    std::fs::write(
        project.join("tsconfig.json"),
        serde_json::json!({
            "compilerOptions": {
                "target": "ES2022", "lib": ["ES2022", "DOM"], "module": "ESNext", "moduleResolution": "bundler",
                "strict": true, "noEmit": true, "types": [], "jsx": "react-jsx", "jsxImportSource": "spacepress",
                "allowImportingTsExtensions": true,
                "paths": {
                    "spacepress": [types.join("index.d.ts")],
                    "spacepress/server": [types.join("server.d.ts")],
                    "spacepress/app": [types.join("app.d.ts")],
                    "spacepress/commerce": [types.join("commerce.d.ts")],
                    "spacepress/admin": [types.join("admin.d.ts")],
                    "spacepress/server/wp": [types.join("server-wp.d.ts")],
                    "spacepress/client": [root().join("packages/client/src/index.d.ts")],
                    "spacepress/react": [root().join("packages/client/src/react.d.ts")],
                    "spacepress/*": [types.join("*.d.ts")],
                },
            },
            "include": ["spacepress.config.ts", "sp"],
        })
        .to_string(),
    )
    .unwrap();
    std::fs::write(
        project.join("sp/app/_lib/links.tsx"),
        r#"import { CollectionLoop, Link, type ImageProps, type PageProps } from "spacepress/app";
export function card({ params }: ImageProps<"notes" | "notes/[slug]">): string {
  // @ts-expect-error: the index page does not bind a slug
  const required: string = params.slug;
  return params.slug ?? "All notes";
}
// The notes page loads a note by its slug, giving the collection an inferred permalink.
export const linked = <CollectionLoop kind="notes">{note => note.title}</CollectionLoop>;
// @ts-expect-error memos has neither a canonical page nor a configured permalink
export const unlinked = <CollectionLoop kind="memos">{() => "memo"}</CollectionLoop>;
export const ok = [<Link href="/notes/anything">x</Link>, <Link href="/docs">x</Link>, <Link href="/docs/a/b">x</Link>, <Link href="https://example.com">x</Link>];
// @ts-expect-error: no route serves /nowhere
export const missing = <Link href="/nowhere">x</Link>;
export const returnTo = <Link href="/docs?mode=read#intro" requireAuth prefetch>Docs</Link>;
// @ts-expect-error: requireAuth takes a boolean
export const invalidAuth = <Link href="/docs" requireAuth="yes">Docs</Link>;
export function slug({ params }: PageProps<"notes/[slug]">): string {
  // @ts-expect-error: notes/[slug] binds `slug`, not `id`
  return params.id;
}
"#,
    )
    .unwrap();
    let tsc = Command::new("tsc")
        .arg("-p")
        .arg(&project)
        .output()
        .expect("tsc is required");
    assert!(tsc.status.success(), "{}", String::from_utf8_lossy(&tsc.stdout));
    let _ = std::fs::remove_dir_all(project);
}

/// A build that goes live again gets its own `page.md` pages back: who may read them, titles and texts,
/// but not over what the site edited (tests/php/content_restore.php).
#[test]
fn a_build_that_goes_live_again_gets_its_pages_back() {
    let page = |title: &str, more: &str, text: &str| format!("---\ntitle: {title}\n{more}---\n\n{text}\n");
    let first = fixture("app-router", "restore-first");
    let second = fixture("app-router", "restore-second");
    let (one, two) = (first.join("sp/app"), second.join("sp/app"));
    for (dir, path, text) in [
        (&one, "prices", page("Price list", "", "Old prices.")),
        (&two, "prices", page("New price list", "", "New prices.")),
        (
            &one,
            "plans",
            page("Launch plans", "status: draft\n", "Secret plans, first text."),
        ),
        (&two, "plans", page("Launch plans", "", "Secret plans, now public.")),
        (
            &one,
            "account/salaries",
            page("Salaries", "id: site.salaries\n", "Secret salaries, first text."),
        ),
        (
            &two,
            "salaries",
            page("Salaries", "id: site.salaries\n", "Secret salaries, now public."),
        ),
        (&one, "quiet", page("Quiet", "", "For everyone in v1.")),
        (&two, "quiet", page("Quiet", "status: draft\n", "Hidden in v2.")),
        (&one, "retired", page("Retired page", "", "Only in the first version.")),
        (&two, "newest", page("Newest page", "", "Only in the second version.")),
    ] {
        std::fs::create_dir_all(dir.join(path)).unwrap();
        std::fs::write(dir.join(path).join("page.md"), text).unwrap();
    }
    build(&first);
    common::copy_tree(
        &first.join("sp/_generated/migrations"),
        &second.join("sp/_generated/migrations"),
        &[],
    );
    build(&second);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/content_restore.php"))
        .arg(first.join("sp/dist/wp-content"))
        .arg(second.join("sp/dist/wp-content"))
        .output()
        .unwrap();
    for dir in [&first, &second] {
        let _ = std::fs::remove_dir_all(dir);
    }
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
}

/// `page.md` is a real WordPress Page (rendering.md §2): the file is its first version, the route
/// renders it inside its layouts, an editor changes it in wp-admin, and nothing of a draft or a
/// guarded page reaches an anonymous visitor (tests/php/app_content.php).
#[test]
fn page_md_is_a_wordpress_page() {
    let project = fixture("app-router", "content");
    build(&project);
    // A later build of the same app: one file changed in each of three ways, one removed, one added.
    let second = fixture("app-router", "content-second");
    common::copy_tree(
        &project.join("sp/_generated/migrations"),
        &second.join("sp/_generated/migrations"),
        &[],
    );
    let app = second.join("sp/app");
    std::fs::remove_dir_all(app.join("hidden")).unwrap();
    std::fs::create_dir_all(app.join("news")).unwrap();
    std::fs::write(app.join("news/page.md"), "# News\n\nNothing yet.\n").unwrap();
    std::fs::write(app.join("colophon/page.md"), "# Colophon\n\nSet in a serif.\n").unwrap();
    let guide = app.join("(site)/guide/page.md");
    std::fs::write(
        &guide,
        std::fs::read_to_string(&guide)
            .unwrap()
            .replace("one per walk", "one per outing"),
    )
    .unwrap();
    build(&second);
    // A third build takes two pages away from visitors: one becomes a draft, one moves under a guard.
    let third = fixture("app-router", "content-third");
    common::copy_tree(
        &second.join("sp/_generated/migrations"),
        &third.join("sp/_generated/migrations"),
        &[],
    );
    let app = third.join("sp/app");
    std::fs::remove_dir_all(app.join("hidden")).unwrap();
    std::fs::remove_dir_all(app.join("colophon")).unwrap();
    std::fs::create_dir_all(app.join("account/colophon")).unwrap();
    std::fs::write(
        app.join("account/colophon/page.md"),
        "# Members only colophon\n\nFor members.\n",
    )
    .unwrap();
    let guide = app.join("(site)/guide/page.md");
    std::fs::write(
        &guide,
        std::fs::read_to_string(&guide)
            .unwrap()
            .replace("title: Field guide", "title: Field guide\nstatus: draft"),
    )
    .unwrap();
    std::fs::create_dir_all(app.join("news")).unwrap();
    std::fs::write(app.join("news/page.md"), "# News\n\nNothing yet.\n").unwrap();
    std::fs::create_dir_all(app.join("bulletin")).unwrap();
    std::fs::write(
        app.join("bulletin/page.md"),
        "---\nid: site.bulletin\n---\n# Bulletin\n\nNothing yet.\n",
    )
    .unwrap();
    build(&third);
    // A fourth: the guide, still `status: draft`, moves to another route group (same URL) and
    // gets a typo fixed; /colophon is now a page.tsx route.
    let fourth = fixture("app-router", "content-fourth");
    common::copy_tree(
        &third.join("sp/_generated/migrations"),
        &fourth.join("sp/_generated/migrations"),
        &[],
    );
    std::fs::remove_dir_all(fourth.join("sp/app")).unwrap();
    common::copy_tree(&third.join("sp/app"), &fourth.join("sp/app"), &[]);
    let app = fourth.join("sp/app");
    std::fs::create_dir_all(app.join("(docs)")).unwrap();
    std::fs::rename(app.join("(site)/guide"), app.join("(docs)/guide")).unwrap();
    let guide = app.join("(docs)/guide/page.md");
    std::fs::write(
        &guide,
        std::fs::read_to_string(&guide)
            .unwrap()
            .replace("one per walk", "one per walk, again"),
    )
    .unwrap();
    std::fs::create_dir_all(app.join("colophon")).unwrap();
    std::fs::write(
        app.join("colophon/page.tsx"),
        "export default function Colophon() { return <h1>Colophon, now code</h1>; }\n",
    )
    .unwrap();
    // Two pages move under the account layout's guard, and their addresses get a capital. One has an id.
    std::fs::create_dir_all(app.join("(members)")).unwrap();
    std::fs::copy(app.join("account/layout.tsx"), app.join("(members)/layout.tsx")).unwrap();
    std::fs::rename(app.join("news"), app.join("(members)/News")).unwrap();
    std::fs::rename(app.join("bulletin"), app.join("(members)/Bulletin")).unwrap();
    assert!(
        std::fs::read_to_string(&guide).unwrap().contains("one per walk, again"),
        "the fourth build changes the guide"
    );
    build(&fourth);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/app_content.php"))
        .arg(project.join("sp/dist/wp-content"))
        .arg(second.join("sp/dist/wp-content"))
        .arg(third.join("sp/dist/wp-content"))
        .arg(fourth.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    for dir in [&project, &second, &third, &fourth] {
        let _ = std::fs::remove_dir_all(dir);
    }
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value =
        serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)));
    let text = |v: &serde_json::Value| v.as_str().unwrap_or_default().to_string();
    let shared = "public, max-age=0, s-maxage=300, must-revalidate";
    let private = "private, no-store, max-age=0";

    // The file's Markdown is stored as blocks in a Page, and the route renders that Page inside
    // its layout, with the front matter as its metadata and the anonymous cache policy.
    let guide = &seen["guide"];
    assert_eq!(guide["status"], 200);
    assert_eq!(guide["title"], "Field guide · Field Notes");
    assert_eq!(guide["description"], "How the notes are kept.");
    assert!(text(&guide["canonical"]).ends_with("/guide/"), "{guide}");
    assert_eq!(guide["cache"], shared);
    let body = text(&guide["body"]);
    assert!(body.starts_with(r#"<div class="site"><nav>"#), "{body}");
    assert!(
        body.contains(
            r#"<main><h1 class="wp-block-post-title">Field guide</h1><div class="entry-content wp-block-post-content">"#
        ),
        "{body}"
    );
    assert!(
        body.contains("Notes are kept in <b>plain text</b>, one per walk."),
        "{body}"
    );
    assert!(
        body.contains(r#"<h2 class="wp-block-heading">What to carry</h2>"#),
        "{body}"
    );
    assert!(body.contains(r#"<a href="https://example.com/map">map</a>"#), "{body}");
    assert!(
        // Rendered as SpacePress renders every code block (SpacePress\Content\Code).
        body.contains(r#"<pre class="spacepress-code language-sh"><code><span class="spacepress-code-line">spacepress build</span>"#),
        "{body}"
    );
    assert_eq!(seen["upgrade source"], true);
    assert_eq!(seen["copy denied"], 403);
    assert_eq!(seen["copy protected"], 403);
    assert_eq!(seen["copy collision"], 409);
    assert_eq!(
        seen["copy draft"],
        serde_json::json!(["draft", "second-guide", true, false, 404])
    );
    assert_eq!(seen["copy original"], true);
    let copy = &seen["copy public"];
    assert_eq!(copy["status"], 200);
    assert_eq!(copy["title"], "Second guide · Field Notes");
    assert!(text(&copy["canonical"]).ends_with("/second-guide/"), "{copy}");
    assert!(text(&copy["body"]).starts_with(r#"<div class="site"><nav>"#), "{copy}");
    assert!(text(&copy["body"]).contains("My new guide."), "{copy}");
    let stored = &seen["guide stored"];
    assert_eq!(
        (
            &stored["type"],
            &stored["status"],
            &stored["title"],
            &stored["slug"],
            &stored["excerpt"]
        ),
        (
            &serde_json::json!("page"),
            &serde_json::json!("publish"),
            &serde_json::json!("Field guide"),
            &serde_json::json!("guide"),
            &serde_json::json!("How the notes are kept.")
        )
    );
    assert!(
        text(&stored["content"]).starts_with("<!-- wp:paragraph -->"),
        "{stored}"
    );
    // The route's path is the Page's permalink, and WordPress's own address for it redirects there.
    assert!(text(&stored["link"]).ends_with("/guide/"), "{stored}");
    assert_eq!(seen["by id"][0], 301);
    assert!(text(&seen["by id"][1]).ends_with("/guide/"), "{}", seen["by id"]);
    // Its Markdown twin, advertised by the HTML page.
    assert_eq!(
        seen["guide twin"],
        serde_json::json!([
            200,
            "# Field guide\n\nNotes are kept in **plain text**, one per walk.\n\n## What to carry\n\n- A pencil\n- A [map](https://example.com/map)\n\n```sh\nspacepress build\n```\n",
            "text/markdown; charset=UTF-8"
        ])
    );
    assert!(text(&seen["guide twin link"][0]).contains("/guide.md>; rel=\"alternate\""));
    // Without front matter the first heading is the title, shown once; HTML in the file is text.
    let colophon = text(&seen["colophon"]["body"]);
    assert_eq!(seen["colophon"]["title"], "Colophon · Field Notes");
    assert_eq!(colophon.matches("Colophon").count(), 1, "{colophon}");
    assert!(
        colophon.contains("&lt;script&gt;alert(1)&lt;/script&gt;") && !colophon.contains("<script>alert"),
        "{colophon}"
    );
    assert!(text(&seen["colophon"]["canonical"]).ends_with("/colophon/"));

    // A draft: stored for its editors, a 404 for everyone else, HTML and twin alike, and uncached.
    assert_eq!(seen["hidden stored"]["status"], "draft");
    assert_eq!(seen["hidden"]["status"], 404);
    assert_eq!(seen["hidden"]["cache"], private);
    assert!(!text(&seen["hidden"]["body"]).contains("ninth"));
    assert_ne!(seen["hidden"]["description"], "Not for visitors yet.");
    assert_eq!(seen["hidden as subscriber"], 404);
    assert_eq!(seen["hidden bare"], 404, "a draft's bare spelling is no redirect");
    assert_eq!(seen["hidden as editor"]["status"], 200);
    assert_eq!(seen["hidden as editor"]["cache"], private);
    assert!(text(&seen["hidden as editor"]["body"]).contains("The launch is on the ninth."));
    assert_eq!(
        (&seen["hidden twin"], &seen["hidden twin as editor"]),
        (&serde_json::json!(404), &serde_json::json!(404)),
        "a twin is the same for everyone"
    );
    // Under a layout guard the Page is stored private: the guard decides who reads it, and it
    // has no twin.
    assert_eq!(seen["terms anonymous"], serde_json::json!([302, true]));
    assert_eq!(seen["terms stored"]["status"], "private");
    assert_eq!(seen["terms subscriber"]["status"], 200);
    assert_eq!(seen["terms subscriber"]["cache"], private);
    assert!(
        text(&seen["terms subscriber"]["body"])
            .contains(r#"<section class="account"><h1 class="wp-block-post-title">Member terms</h1>"#)
    );
    assert_eq!(seen["terms twin"], 404);
    // WordPress's own public surfaces (REST, search, sitemap, feed, llms.txt) show neither.
    assert_eq!(seen["leaks"], serde_json::json!([]));
    // A public page is listed once in llms.txt, under the app's pages, linking the route's twin.
    let llms = text(&seen["llms"]);
    assert_eq!(llms.matches("[Field guide](").count(), 1, "{llms}");
    assert!(llms.contains("/guide.md)"), "{llms}");

    // The overlay shares the page export's visibility rules, without requiring Markdown export.
    let empty_history = serde_json::json!({ "records": [], "next": null });
    for key in ["history unchanged", "history locked", "history draft"] {
        assert_eq!(seen[key], empty_history, "{key}");
    }
    assert_eq!(seen["history denied"], serde_json::json!([401, 403]));
    assert_eq!(seen["history offset"], serde_json::json!([422, empty_history]));
    let revisions = seen["history unsupported"]["records"][0]["revisions"]
        .as_array()
        .unwrap();
    assert!(revisions.iter().any(|r| r["id"] == seen["history original"]));
    assert_eq!(revisions[0]["versionId"], "build-A");
    assert!(!revisions.iter().any(|r| r["id"] == seen["history autosave"]));
    assert_eq!(seen["history dates"].as_array().unwrap().len(), 5);
    assert_eq!(
        seen["history saved"],
        serde_json::json!({
            "records": [{
                "postId": stored["id"],
                "title": "Field guide, revised",
                "modifiedAt": seen["history modified"],
                "revisions": seen["history dates"],
            }],
            "next": null,
        })
    );

    // An editor's change in wp-admin is what the route and its twin show, and it purges the URL.
    let edited = &seen["guide edited"];
    assert_eq!(edited["title"], "Field guide, revised · Field Notes");
    assert_eq!(edited["description"], "Edited on the site.");
    assert!(text(&edited["body"]).contains("<p class=\"wp-block-paragraph\">Edited in the block editor.</p>"));
    assert_eq!(
        seen["guide edited twin"],
        "# Field guide, revised\n\nEdited in the block editor.\n"
    );
    let purged: Vec<String> = seen["purged"].as_array().unwrap().iter().map(text).collect();
    for path in ["/guide/", "/guide.md", "/llms.txt"] {
        assert!(purged.contains(&path.to_string()), "{path} in {purged:?}");
    }
    // Only the one address: the bare spelling redirects to it, so no cache holds a copy there.
    assert!(!purged.contains(&"/guide".to_string()), "{purged:?}");
    // Unsaved changes show from the editor's own Preview link only.
    assert!(text(&seen["preview as editor"]["body"]).contains("Not saved yet."));
    assert_eq!(seen["preview as editor"]["cache"], private);
    // WordPress refuses a preview link whose nonce isn't the viewer's own, before any page renders.
    assert_eq!(seen["preview without nonce"], serde_json::json!([403, false]));
    assert_eq!(seen["preview anonymous"], serde_json::json!([403, false]));
    // A password locks the body for every visitor (the page is cached for all of them).
    for key in ["locked", "locked with cookie"] {
        let body = if key == "locked" {
            text(&seen[key]["body"])
        } else {
            text(&seen[key])
        };
        assert!(
            body.contains("This content is password protected.") && !body.contains("Edited in"),
            "{key}: {body}"
        );
    }
    assert_ne!(seen["locked"]["description"], "Edited on the site.");
    assert_eq!(
        seen["locked twin"],
        "# Field guide, revised\n\nThis content is password protected.\n"
    );
    assert_eq!(seen["unpublished"], serde_json::json!([404, 404]));
    assert_eq!(seen["republished"], 200);

    // The next build: a changed file updates a Page nobody edited, a new file makes a Page, the
    // Page an editor changed keeps their version, and a removed file leaves its Page on the site.
    assert!(text(&seen["second colophon"]["body"]).contains("Set in a serif."));
    assert_eq!(seen["second colophon stored"]["id"], seen["colophon stored"]["id"]);
    assert!(text(&seen["second news"]["body"]).contains("Nothing yet."));
    assert!(text(&seen["second guide"]["body"]).contains("Edited in the block editor."));
    assert_eq!(seen["second hidden"], 404);
    assert_eq!(seen["second hidden stored"]["id"], seen["hidden stored"]["id"]);
    // The third build: a file that now says `status: draft` unpublishes its Page even though the
    // site edited it (the editor's text stays), and the site having lost its record of the Pages
    // changes nothing: each is found again, not overwritten and not duplicated.
    assert_eq!(seen["third guide"], serde_json::json!([404, 404]));
    assert_eq!(seen["third guide stored"]["id"], seen["guide stored"]["id"]);
    assert_eq!(seen["third guide stored"]["status"], "draft");
    assert_eq!(seen["third guide stored"]["title"], "Field guide, revised");
    assert!(text(&seen["third guide stored"]["content"]).contains("Edited in the block editor."));
    // A page moved under a guard is private from its first request.
    assert_eq!(seen["third colophon anonymous"], 302);
    assert_eq!(seen["third colophon stored"]["status"], "private");
    assert!(text(&seen["third colophon subscriber"]["body"]).contains("For members."));
    assert!(text(&seen["third old colophon"]["content"]).contains("Kept by the site."));
    assert_eq!(seen["third leaks"], serde_json::json!([]));
    // Storing happens once per build, under a lock. While a second process was in the middle of
    // storing the second build, a request stored nothing: `/news` was not there yet and the
    // colophon was still the first build's. The second process then finished normally.
    assert_eq!(seen["holder"], serde_json::json!(["storing", "stored", 0]));
    assert_eq!(seen["while locked"]["news"], 404, "{}", seen["while locked"]);
    assert_eq!(seen["while locked"]["news stored"], serde_json::json!({ "count": 0 }));
    assert!(text(&seen["while locked"]["colophon stored"]).contains("Set in a system font."));
    // The fourth build: the guide page an editor published by hand stays published though its
    // file still says draft and changed (only a page the file newly takes away is unpublished),
    // and moving its file to another route group keeps the same Page.
    // The record keeps what the last applied file said, so the next file is compared with it.
    assert_eq!(seen["third record"], "draft");
    let exports = seen["published draft"].as_array().expect("editor export");
    let files: Vec<String> = exports.iter().map(|page| text(&page["file"])).collect();
    assert_eq!(files, ["app/(site)/guide/page.md", "app/news/page.md"], "{exports:?}");
    let published = spacepress::sync::front_matter::parse_document(&text(&exports[0]["source"])).unwrap();
    assert_eq!(published.front["title"], "Field guide, revised");
    assert!(!published.front.contains_key("status"));
    assert!(published.body.contains("Edited in the block editor."));
    assert_eq!(seen["fourth guide"], 200);
    // Without an id a new address is a new Page, also when only its capitals changed. The old one stays as it is.
    let news = &seen["renamed"]["news"];
    assert_ne!(news["after"]["id"], news["before"]["id"], "{news}");
    assert_eq!(news["after"]["status"], "private");
    assert_eq!(
        (&news["subscriber"], &news["old"]["status"]),
        (&serde_json::json!([200, false]), &serde_json::json!("publish"))
    );
    assert!(text(&news["old"]["content"]).contains("Edited news."));
    // With one, the Page and its edits follow, and only the new layout's readers see them.
    let bulletin = &seen["renamed"]["bulletin"];
    assert_eq!(bulletin["after"]["id"], bulletin["before"]["id"], "{bulletin}");
    assert_eq!(bulletin["after"]["status"], "private");
    assert_eq!(bulletin["subscriber"], serde_json::json!([200, true]));
    for (path, shown) in bulletin["anonymous"].as_object().unwrap() {
        assert_eq!(shown, false, "{path}: {bulletin}");
    }
    assert_eq!(seen["fourth guide stored"]["id"], seen["guide stored"]["id"]);
    assert_eq!(seen["fourth guide stored"]["status"], "publish");
    // WordPress's own address for the old colophon Page (slug `colophon`) never redirects away
    // from the page.tsx route that serves /colophon now.
    assert_eq!(seen["fourth colophon route"]["status"], 200);
    assert!(text(&seen["fourth colophon route"]["body"]).contains("Colophon, now code"));
    // A query string through WordPress's address arrives unslashed.
    assert!(
        text(&seen["fourth by id"]).ends_with("/guide/?q=it%27s"),
        "{}",
        seen["fourth by id"]
    );
    // Eight routes over the four builds, one Page each.
    assert_eq!(seen["pages"], serde_json::json!([1, 1, 1, 1, 1, 1, 1, 1]));
}

/// Runs `check` on a fresh project in `dir`: the default config, then `files` (which may replace it).
fn check_project(dir: &Path, files: &[(&str, &str)]) -> std::process::Output {
    let _ = std::fs::remove_dir_all(dir);
    write_files(
        dir,
        &[(
            "spacepress.config.ts",
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({});\n",
        )],
    );
    write_files(dir, files);
    first().arg("check").arg(dir).output().unwrap()
}

fn accepts(dir: &Path, files: &[(&str, &str)]) {
    let out = check_project(dir, files);
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
}

fn rejects(dir: &Path, files: &[(&str, &str)], message: &str, at: &str) {
    let out = check_project(dir, files);
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert_eq!(out.status.code(), Some(1), "{message}: should fail:\n{stderr}");
    assert!(stderr.contains(message), "expected {message:?} in:\n{stderr}");
    assert!(
        stderr.contains(&format!("--> {at}")),
        "expected location {at} in:\n{stderr}"
    );
}

/// A stylesheet the compiler can't serve as it is, and an import that isn't code or an asset, are
/// build errors at the line, with the fix.
#[test]
fn refuses_stylesheets_it_cannot_copy_with_a_fix() {
    let dir = std::env::temp_dir().join(format!("spacepress-app-css-{}", std::process::id()));
    let page = |import: &str| format!("{import}\nexport default function P() {{ return <p/>; }}\n");
    let styled = page("import \"./x.css\";");
    let module = page("import s from \"./x.module.css\";");
    rejects(
        &dir,
        &[("sp/app/page.tsx", &styled), ("sp/app/x.ts", "export {};")],
        "can't find \"./x.css\"",
        "sp/app/page.tsx:1:1",
    );
    rejects(
        &dir,
        &[
            ("sp/app/page.tsx", &styled),
            ("sp/app/x.css", "@import \"normalize.css\";\n.a {}\n"),
        ],
        "can't import \"normalize.css\": package is not installed in node_modules",
        "sp/app/x.css:1:1",
    );
    rejects(
        &dir,
        &[
            ("sp/app/page.tsx", &styled),
            ("sp/app/x.css", "@import \"./y.css\";\n"),
            ("sp/app/y.css", "@import \"./x.css\";\n"),
        ],
        "circular CSS `@import` involving sp/app/x.css",
        "sp/app/y.css:1:1",
    );
    rejects(
        &dir,
        &[
            ("sp/app/page.tsx", &styled),
            ("sp/app/x.css", ".a {\n  background: url(./missing.png);\n}\n"),
        ],
        "can't find \"./missing.png\" referenced by `url(./missing.png)`",
        "sp/app/x.css:2:15",
    );
    rejects(
        &dir,
        &[
            ("sp/app/page.tsx", &styled),
            ("sp/app/x.css", ".a {\n  background: url(./secret.php);\n}\n"),
            ("sp/app/secret.php", "<?php echo 1;\n"),
        ],
        "can't bundle \"./secret.php\" from `url(./secret.php)`",
        "sp/app/x.css:2:15",
    );
    rejects(
        &dir,
        &[
            ("sp/app/page.tsx", &styled),
            ("sp/app/x.css", "@import \"tailwindcss\";\n"),
        ],
        "sp/app/x.css needs the frontend build to compile Tailwind",
        "sp/app/x.css:1:1",
    );
    for (css, message, at) in [
        (
            ".a { composes: b; }\n",
            "`composes: b` names a class this module doesn't define",
            "sp/app/x.module.css:1:16",
        ),
        (
            ".a { composes: b from \"./y.module.css\"; }\n",
            "\"./y.module.css\" doesn't define the class `b`",
            "sp/app/x.module.css:1:16",
        ),
        (
            ".a { composes: b from \"./y.css\"; }\n",
            "`composes` can't read \"./y.css\"",
            "sp/app/x.module.css:1:16",
        ),
        (
            "@value brand: red;\n",
            "`@value` isn't supported in CSS modules",
            "sp/app/x.module.css:1:1",
        ),
    ] {
        rejects(
            &dir,
            &[
                ("sp/app/page.tsx", &module),
                ("sp/app/x.module.css", css),
                ("sp/app/y.module.css", ".other {}\n"),
                ("sp/app/y.css", ".b {}\n"),
            ],
            message,
            at,
        );
    }
    rejects(
        &dir,
        &[
            ("sp/app/page.tsx", &page("import data from \"./x.json\";")),
            ("sp/app/x.json", "{}"),
        ],
        "can't import \"./x.json\": expected TypeScript or JavaScript source",
        "sp/app/page.tsx:1:1",
    );
    rejects(
        &dir,
        &[
            ("sp/app/page.tsx", &page("import x from \"./a.svg?bogus\";")),
            ("sp/app/a.svg", "<svg/>"),
        ],
        "unsupported import query \"?bogus\"",
        "sp/app/page.tsx:1:1",
    );
    let _ = std::fs::remove_dir_all(&dir);
}

/// A fresh clone of a project that builds its stylesheets with the frontend build has no
/// `sp/_generated/frontend-styles.json` (it stays out of Git). `check` and `check --json` compile it
/// without reading `@import "tailwindcss"` as a copied stylesheet; `build` needs the built file.
/// `browser` in the config turns the build on with no package.json at all; a project from before
/// the build shipped with the compiler names `@spacepress/frontend` in its package.json instead.
#[test]
fn checks_a_fresh_clone_before_its_first_frontend_build() {
    for (variant, config, package) in [
        (
            "config",
            "\"browser\": { main: \"browser/index.ts\", hero: \"browser/hero.tsx\" }",
            None,
        ),
        (
            "package",
            "",
            Some(r#"{"devDependencies":{"@spacepress/frontend":"0.1.0"}}"#),
        ),
    ] {
        let dir = std::env::temp_dir().join(format!("spacepress-app-fresh-styles-{variant}-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&dir);
        let config = format!(
            "import {{ defineConfig }} from \"spacepress\";\nexport default defineConfig({{ name: \"fresh\", {config} }});\n"
        );
        let mut files = vec![
            ("spacepress.config.ts", config.as_str()),
            (
                "sp/app/page.tsx",
                "import \"./site.css\";\nexport default function P() { return <h1 className=\"text-4xl\">Hi</h1>; }\n",
            ),
            ("sp/app/site.css", "@import \"tailwindcss\" source(\"../\");\n"),
        ];
        if let Some(package) = package {
            files.push(("package.json", package));
        } else {
            // The README's page: it loads entries through the generated metadata, which a fresh
            // checkout doesn't have yet. `check` compiles it with each configured entry empty.
            files.push((
                "sp/app/hero/page.tsx",
                "import { frontend } from \"../../_generated/frontend\";\nexport const metadata = { title: \"Hero\", ...frontend.hero, scripts: [...frontend.main.scripts, ...frontend.hero.scripts] };\nexport default function P() { return <div id=\"hero\" />; }\n",
            ));
        }
        write_files(&dir, &files);
        let check = first().arg("check").arg(&dir).output().unwrap();
        assert!(
            check.status.success(),
            "{variant}: {}",
            String::from_utf8_lossy(&check.stderr)
        );
        let json = first().arg("check").arg(&dir).arg("--json").output().unwrap();
        assert!(
            json.status.success(),
            "{variant}: {}",
            String::from_utf8_lossy(&json.stdout)
        );
        // No frontend build ran: `check` writes nothing.
        assert!(!dir.join("sp/_generated/frontend-styles.json").exists());
        assert!(!dir.join("sp/_generated/frontend.ts").exists());
        assert!(!dir.join("public/spacepress-styles").exists());
        let _ = std::fs::remove_dir_all(&dir);
    }
}

/// `browser: true` with no package.json, no node_modules and no Tailwind install: `spacepress
/// frontend` builds the page's Tailwind stylesheet with the build the compiler ships, and the
/// page links the built file. The app lives in `cms/` (`"dir": "cms"`, a quoted key): every output
/// goes under `cms/_generated/`, none under `sp/`. A project with nothing to build is told how to
/// turn it on.
#[test]
fn builds_tailwind_with_the_bundled_frontend_and_no_install() {
    let dir = std::env::temp_dir().join(format!("spacepress-app-bundled-frontend-{}", std::process::id()));
    let _ = std::fs::remove_dir_all(&dir);
    let files = [
        (
            "spacepress.config.ts",
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"bundled\", \"dir\": \"cms\", browser: true });\n",
        ),
        (
            "cms/app/page.tsx",
            "import \"./site.css\";\nimport { frontend } from \"../_generated/frontend\";\nexport const metadata = frontend.main;\nexport default function P() { return <h1 className=\"text-[19px]\">Hi</h1>; }\n",
        ),
        ("cms/app/site.css", "@import \"tailwindcss\" source(\"../\");\n"),
        (
            "browser/index.ts",
            "document.documentElement.dataset.entry = \"ran\";\n",
        ),
    ];
    write_files(&dir, &files);
    let cache = root().join("target/sp-frontend");
    let frontend = first()
        .arg("frontend")
        .arg(&dir)
        .env("SP_FRONTEND_CACHE", &cache)
        .output()
        .unwrap();
    assert!(
        frontend.status.success(),
        "{}",
        String::from_utf8_lossy(&frontend.stderr)
    );
    assert!(!dir.join("node_modules").exists());
    assert!(
        !dir.join("sp").exists(),
        "nothing is written for the default app directory"
    );
    let generated = std::fs::read_to_string(dir.join("cms/_generated/frontend.ts")).unwrap();
    assert!(
        generated.contains("/spacepress-assets/entrypoints/main-"),
        "{generated}"
    );
    let styles: serde_json::Value =
        serde_json::from_str(&std::fs::read_to_string(dir.join("cms/_generated/frontend-styles.json")).unwrap())
            .unwrap();
    let css = styles["styles"]["cms/app/site.css"].as_str().unwrap();
    let built = std::fs::read_to_string(dir.join("public").join(&css[1..])).unwrap();
    assert!(built.contains("font-size:19px"), "{built}");
    // `build` runs the same step first, then compiles the page against what it wrote.
    let build = first()
        .arg("build")
        .arg(&dir)
        .env("SP_FRONTEND_CACHE", &cache)
        .output()
        .unwrap();
    assert!(build.status.success(), "{}", String::from_utf8_lossy(&build.stderr));
    let built_plugin = dir.join("cms/dist/wp-content/plugins/spacepress-app-bundled");
    let immutable_php = std::fs::read_to_string(built_plugin.join("sp/app/public-immutable.php")).unwrap();
    assert!(
        immutable_php.contains(&format!("'{}' => true", &css[1..])),
        "built CSS should be recorded in sp/app/public-immutable.php: {immutable_php}"
    );
    let css_basename = css.rsplit('/').next().unwrap();
    let styles_htaccess =
        std::fs::read_to_string(built_plugin.join("public/spacepress-styles/assets/.htaccess")).unwrap();
    assert!(
        styles_htaccess.contains(&css_basename.replace('.', "\\.")),
        "built CSS basename should be listed in styles assets .htaccess: {styles_htaccess}"
    );
    // The build reads `browser` before compiling, so it must be written out.
    for (config, message) in [
        (
            "browser: \"yes\"",
            "`browser` in defineConfig() must be `true`, `false`, or an object",
        ),
        ("browser: { Site: \"browser/site.tsx\" }", "browser entry `Site`"),
        (
            "browser: { site: \"../outside.tsx\" }",
            "must be a lowercase name and a file inside the project",
        ),
        (
            "browser: { site: \"\" }",
            "must be a lowercase name and a file inside the project",
        ),
        (
            "browser: { site: \"..\\\\outside.tsx\" }",
            "must be a lowercase name and a file inside the project",
        ),
        (
            "browser: { site: \"browser/a.tsx\", site: \"browser/b.tsx\" }",
            "duplicate browser entry `site`",
        ),
    ] {
        std::fs::write(
            dir.join("spacepress.config.ts"),
            format!("import {{ defineConfig }} from \"spacepress\";\nexport default defineConfig({{ name: \"bundled\", dir: \"cms\", {config} }});\n"),
        )
        .unwrap();
        let refused = first().arg("check").arg(&dir).output().unwrap();
        assert!(!refused.status.success(), "{config}");
        assert!(
            String::from_utf8_lossy(&refused.stderr).contains(message),
            "{config}: {}",
            String::from_utf8_lossy(&refused.stderr)
        );
    }
    std::fs::write(
        dir.join("spacepress.config.ts"),
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"bundled\", dir: \"cms\" });\n",
    )
    .unwrap();
    let off = first().arg("frontend").arg(&dir).output().unwrap();
    assert_eq!(off.status.code(), Some(1));
    assert!(
        String::from_utf8_lossy(&off.stderr).contains("Set `browser: true`"),
        "{}",
        String::from_utf8_lossy(&off.stderr)
    );
    let _ = std::fs::remove_dir_all(&dir);
}

/// The frontend build's cache runs as code on every build, so it is installed and accepted with
/// care. One install, from inside an npm workspace whose `.npmrc` names an unreachable registry,
/// with `npm_config_optional=false` and umask 002, into a relative cache path with a `#` in it:
/// npm ignores the workspace and its settings and keeps the native optional packages, the build
/// runs, and the entry is this user's alone. An entry someone else could write is refused, and
/// so is a Node.js older than the package's `engines.node`, by name and version.
#[cfg(unix)]
#[test]
fn the_frontend_build_cache_is_private_complete_and_checked() {
    use std::os::unix::fs::PermissionsExt;
    let tmp = tempfile::tempdir().unwrap();
    // An enclosing workspace with its own npm settings, as a monorepo checkout has.
    let workspace = tmp.path().join("workspace");
    std::fs::create_dir_all(&workspace).unwrap();
    std::fs::write(
        workspace.join("package.json"),
        // Its workspaces match the cache's entries, so npm would install there as one of them.
        r#"{"name":"enclosing","private":true,"workspaces":["*", "cache#1/*", "cache#1/.*"]}"#,
    )
    .unwrap();
    std::fs::write(
        workspace.join(".npmrc"),
        "registry=http://127.0.0.1:9/\nomit=optional\n",
    )
    .unwrap();
    let project = workspace.join("app");
    let files = [
        (
            "spacepress.config.ts",
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"cached\", browser: true });\n",
        ),
        (
            "sp/app/page.tsx",
            "import \"./site.css\";\nexport default function P() { return <h1 className=\"text-[21px]\">Hi</h1>; }\n",
        ),
        ("sp/app/site.css", "@import \"tailwindcss\" source(\"../\");\n"),
        ("browser/index.ts", "document.title = \"cached\";\n"),
    ];
    write_files(&project, &files);
    // Relative to the command's directory, and with a `#`, which a hand-built file URL drops.
    let cache_name = "cache#1";
    let cache = workspace.join(cache_name);
    let run = |command: &mut Command| {
        command
            .arg("frontend")
            .arg(&project)
            .current_dir(&workspace)
            .env("SP_FRONTEND_CACHE", cache_name)
            .output()
            .unwrap()
    };
    let out = run(Command::new("sh")
        .arg("-c")
        .arg("umask 002 && exec \"$0\" \"$@\"")
        .arg(env!("CARGO_BIN_EXE_spacepress"))
        .env("npm_config_optional", "false")
        .env("npm_config_omit", "optional"));
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    let css = std::fs::read_dir(project.join("public/spacepress-styles/assets"))
        .unwrap()
        .map(|e| std::fs::read_to_string(e.unwrap().path()).unwrap())
        .collect::<String>();
    assert!(css.contains("font-size:21px"), "{css}");
    let mode = |path: &Path| std::fs::symlink_metadata(path).unwrap().permissions().mode() & 0o777;
    let entry = std::fs::read_dir(&cache)
        .unwrap()
        .map(|e| e.unwrap().path())
        .find(|p| p.is_dir())
        .expect("a cache entry");
    assert_eq!(mode(&cache), 0o700);
    assert_eq!(mode(&entry), 0o700);
    // Nothing in the entry is writable by anyone else, umask 002 notwithstanding.
    let mut stack = vec![entry.clone()];
    while let Some(path) = stack.pop() {
        let meta = std::fs::symlink_metadata(&path).unwrap();
        if meta.file_type().is_symlink() {
            continue;
        }
        assert_eq!(mode(&path) & 0o022, 0, "{}", path.display());
        if meta.is_dir() {
            stack.extend(std::fs::read_dir(&path).unwrap().map(|e| e.unwrap().path()));
        }
    }
    // An entry another account could have written is refused, not run.
    let index = entry.join("src/index.mjs");
    std::fs::set_permissions(&index, std::fs::Permissions::from_mode(0o664)).unwrap();
    let refused = run(&mut first());
    assert!(!refused.status.success());
    assert!(
        String::from_utf8_lossy(&refused.stderr).contains("is writable by other users"),
        "{}",
        String::from_utf8_lossy(&refused.stderr)
    );
    std::fs::set_permissions(&index, std::fs::Permissions::from_mode(0o644)).unwrap();
    assert!(run(&mut first()).status.success());
    // A cache under a non-sticky world-writable ancestor is refused; setting sticky exempts it.
    let orig_workspace_mode = std::fs::symlink_metadata(&workspace).unwrap().permissions().mode();
    std::fs::set_permissions(&workspace, std::fs::Permissions::from_mode(0o777)).unwrap();
    let refused_parent = run(&mut first());
    assert!(!refused_parent.status.success());
    assert!(
        String::from_utf8_lossy(&refused_parent.stderr).contains("is writable by other users"),
        "{}",
        String::from_utf8_lossy(&refused_parent.stderr)
    );
    std::fs::set_permissions(&workspace, std::fs::Permissions::from_mode(0o1777)).unwrap();
    assert!(run(&mut first()).status.success());
    std::fs::set_permissions(&workspace, std::fs::Permissions::from_mode(orig_workspace_mode)).unwrap();
    // A Node.js older than `engines.node` is named, before npm or Rolldown runs.
    let bin = tmp.path().join("old-node");
    std::fs::create_dir_all(&bin).unwrap();
    std::fs::write(bin.join("node"), "#!/bin/sh\necho 'v18.19.0 linux x64 glibc'\n").unwrap();
    std::fs::set_permissions(bin.join("node"), std::fs::Permissions::from_mode(0o755)).unwrap();
    let path = format!("{}:{}", bin.display(), std::env::var("PATH").unwrap());
    let old = run(first().env("PATH", path));
    assert!(!old.status.success());
    let stderr = String::from_utf8_lossy(&old.stderr);
    assert!(
        stderr.contains("needs Node.js >=") && stderr.contains("v18.19.0"),
        "{stderr}"
    );
}

/// Shapes the router can't serve, and route files that would silently do nothing, are build
/// errors at the file, with the fix.
#[test]
fn refuses_route_shapes_and_exports_with_a_fix() {
    let dir = std::env::temp_dir().join(format!("spacepress-app-reject-{}", std::process::id()));
    let page = "export default function P() { return <p/>; }\n";
    rejects(
        &dir,
        &[("sp/app/(a)/x/page.tsx", page), ("sp/app/(b)/x/page.tsx", page)],
        "app/(b)/x/page.tsx and app/(a)/x/page.tsx both serve /x",
        "sp/app/(b)/x/page.tsx",
    );
    rejects(
        &dir,
        &[
            ("sp/app/blog/[id]/page.tsx", page),
            ("sp/app/blog/[slug]/page.tsx", page),
        ],
        "both serve /blog/:",
        "sp/app/blog/",
    );
    // A Linux checkout holds both folders; macOS and Windows hold one.
    #[cfg(target_os = "linux")]
    rejects(
        &dir,
        &[("sp/app/Team/a/page.tsx", page), ("sp/app/team/b/page.tsx", page)],
        "Team/ and team/ differ only in capital letters",
        "sp/app/team",
    );
    // Route groups and parameters aren't part of the address.
    #[cfg(target_os = "linux")]
    accepts(
        &dir,
        &[
            ("sp/app/(Shop)/x/page.tsx", page),
            ("sp/app/(shop)/y/page.tsx", page),
            ("sp/app/docs/[Slug]/page.tsx", page),
            ("sp/app/docs/[slug]/a/page.tsx", page),
        ],
    );
    // Sites already have such pages. Capitals would be a second spelling of a name WordPress answers.
    accepts(&dir, &[("sp/app/(site)/category/page.md", "# Categories\n")]);
    for folder in ["(site)/WP-Content", "(a)/(b)/Category"] {
        let name = folder.rsplit('/').next().unwrap();
        rejects(
            &dir,
            &[(&format!("sp/app/{folder}/page.md"), "# Pay\n")],
            &format!("sp/app/{folder}/ would shadow /{name}"),
            &format!("sp/app/{folder}"),
        );
    }
    // The app may have them once WordPress's own are off, and never an entry point.
    let own = "import { defineConfig } from \"spacepress\"; export default defineConfig({ name: \"x\", wordpressUrls: false });";
    accepts(
        &dir,
        &[
            ("spacepress.config.ts", own),
            ("sp/app/category/page.tsx", page),
            ("sp/app/feed/page.tsx", page),
        ],
    );
    rejects(
        &dir,
        &[("spacepress.config.ts", own), ("sp/app/wp-admin/page.tsx", page)],
        "would shadow /wp-admin",
        "sp/app/wp-admin",
    );
    // WordPress finds a page.md's stored Page without regard to capitals, so members would read the staff's.
    rejects(
        &dir,
        &[
            ("sp/app/(staff)/Reports/page.md", "# Pay\n"),
            ("sp/app/(members)/reports/page.md", "# News\n"),
        ],
        "app/(members)/reports/page.md differ only in capital letters",
        "sp/app/(staff)/Reports/page.md",
    );
    rejects(
        &dir,
        &[("sp/app/post-[slug]/page.tsx", page)],
        "`post-[slug]` mixes text and a parameter",
        "sp/app/post-[slug]",
    );
    rejects(
        &dir,
        &[("sp/app/@modal/page.tsx", page)],
        "parallel route slot",
        "sp/app/@modal",
    );
    rejects(
        &dir,
        &[
            ("sp/app/notes/page.tsx", page),
            ("sp/app/notes/[slug]/page.tsx", page),
            (
                "sp/app/notes/opengraph-image.tsx",
                r#"import type { ImageProps } from "spacepress/app";
export default function Card({ params }: ImageProps<"notes/[slug]">) {
  const slug: string = params.slug;
  return <div>{slug}</div>;
}"#,
            ),
        ],
        "string | undefined",
        "sp/app/notes/opengraph-image.tsx:3:",
    );
    // `apiReference()` reads a JSON file of the app's `public/`, named as a literal.
    rejects(
        &dir,
        &[(
            "sp/app/api/page.tsx",
            "import { apiReference } from \"spacepress/app\";\nconst file = \"x.json\";\nexport default function P() { return <p>{apiReference(file).title}</p>; }\n",
        )],
        "`apiReference()` takes the path of a JSON file in `public/`, as a string literal",
        "sp/app/api/page.tsx:3",
    );
    rejects(
        &dir,
        &[(
            "sp/app/api/page.tsx",
            "import { apiReference } from \"spacepress/app\";\nexport default function P() { return <p>{apiReference(\"../secrets.json\").title}</p>; }\n",
        )],
        "`apiReference()` takes the path of a JSON file in `public/`",
        "sp/app/api/page.tsx:2",
    );
    rejects(
        &dir,
        &[("sp/app/docs/[...rest]/more/page.tsx", page)],
        "more/ is below a catch-all segment",
        "sp/app/docs/[...rest]/more",
    );
    rejects(
        &dir,
        &[("sp/app/wp-admin/page.tsx", page)],
        "would shadow /wp-admin",
        "sp/app/wp-admin",
    );
    // page.md: one page with one URL, a title, and only the front matter keys it reads.
    rejects(
        &dir,
        &[("sp/app/docs/[slug]/page.md", "# Doc\n")],
        "app/docs/[slug]/page.md is below `[slug]`: a page.md is one page with one URL",
        "sp/app/docs/[slug]/page.md:1:1",
    );
    rejects(
        &dir,
        &[("sp/app/about/page.md", "---\ntitle: About\ndescripton: Us\n---\n")],
        "page.md has no front matter key `descripton`",
        "sp/app/about/page.md:3:1",
    );
    rejects(
        &dir,
        &[("sp/app/about/page.md", "Just text.\n")],
        "app/about/page.md has no title",
        "sp/app/about/page.md:1:1",
    );
    rejects(
        &dir,
        &[("sp/app/about/page.md", "---\ntitle: About\nstatus: private\n---\n")],
        "`status` must be published or draft",
        "sp/app/about/page.md:3:1",
    );
    rejects(
        &dir,
        &[("sp/app/about/page.md", "# About\n"), ("sp/app/about/page.tsx", page)],
        "app/about has both page.tsx and page.md",
        "sp/app/about/page.md",
    );
    rejects(
        &dir,
        &[("sp/app/about/page.mdx", "# About\n")],
        "page.mdx isn't a route file",
        "sp/app/about/page.mdx",
    );
    rejects(
        &dir,
        &[("sp/app/about/page.ts", "export default 1;\n")],
        "page.ts isn't a route file",
        "sp/app/about/page.ts",
    );
    rejects(
        &dir,
        &[("sp/app/about/loading.tsx", page)],
        "loading.tsx isn't a route file",
        "sp/app/about/loading.tsx",
    );
    rejects(
        &dir,
        &[
            ("sp/app/x/page.tsx", page),
            ("sp/app/x/route.ts", "export async function GET() { return {}; }\n"),
        ],
        "has both page.tsx and route.ts",
        "sp/app/x/route.ts",
    );
    rejects(
        &dir,
        &[("sp/app/x/not-found.tsx", page)],
        "not-found.tsx works only at the root of sp/app/",
        "sp/app/x/not-found.tsx",
    );
    rejects(
        &dir,
        &[(
            "sp/app/page.tsx",
            "export const metdata = { title: \"x\" };\nexport default function P() { return <p/>; }\n",
        )],
        "app/page.tsx can't export `metdata`",
        "sp/app/page.tsx",
    );
    rejects(
        &dir,
        &[(
            "sp/app/page.tsx",
            "export function Card() { return <p/>; }\nexport default function P() { return <Card/>; }\n",
        )],
        "move components into sp/components/",
        "sp/app/page.tsx",
    );
    rejects(
        &dir,
        &[("sp/app/page.tsx", "export const metadata = { title: \"x\" };\n")],
        "needs a default-exported component",
        "sp/app/page.tsx",
    );
    rejects(
        &dir,
        &[("sp/app/blog/layout.tsx", page)],
        "app/blog/layout.tsx wraps no page",
        "sp/app/blog/layout.tsx",
    );
    rejects(
        &dir,
        &[("sp/app/api/route.ts", "export const x = 1;\n")],
        "can't export `x`",
        "sp/app/api/route.ts",
    );
    // A page's own handlers don't include it: only a route.ts answers a preflight.
    let preflight = [(
        "sp/app/page.tsx",
        "export async function OPTIONS() { return {}; }\nexport default function P() { return <p/>; }\n",
    )];
    rejects(
        &dir,
        &preflight,
        "app/page.tsx can't export `OPTIONS`",
        "sp/app/page.tsx",
    );
    let out = String::from_utf8_lossy(&check_project(&dir, &preflight).stderr).into_owned();
    assert!(!out.contains("no `access`"), "one error for one mistake:\n{out}");
    rejects(
        &dir,
        &[(
            "sp/app/api/route.ts",
            "export const access = \"anyone\";\nexport async function GET() { return { status: \"ok\" }; }\n",
        )],
        "GET in app/api/route.ts returns",
        "sp/app/api/route.ts",
    );
    rejects(
        &dir,
        &[("sp/app/api/route.ts", "export async function GET() { return {}; }\n")],
        "app/api/route.ts has HTTP handlers but no `access`",
        "sp/app/api/route.ts",
    );
    rejects(
        &dir,
        &[(
            "sp/app/api/route.ts",
            "import { env } from \"spacepress\";\nexport const access = \"anyone\";\nexport const signature = { secret: env(\"S\"), header: \"x-sig\", scheme: \"hmac-sha256\" };\nexport async function POST() { return {}; }\n",
        )],
        "exports both `access` and `signature`",
        "sp/app/api/route.ts",
    );
    rejects(
        &dir,
        &[(
            "sp/app/page.tsx",
            "export const signature = {};\nexport default function P() { return <p/>; }\n",
        )],
        "no HTTP handler",
        "sp/app/page.tsx",
    );
    rejects(
        &dir,
        &[(
            "sp/app/page.tsx",
            "export const guard = \"admin\";\nexport default function P() { return <p/>; }\n",
        )],
        "`export const guard` is now `export const access`",
        "sp/app/page.tsx",
    );
    rejects(
        &dir,
        &[(
            "sp/app/api/route.ts",
            "export const guard = \"admin\";\nexport async function POST() { return {}; }\n",
        )],
        "`export const guard` is now `export const access`",
        "sp/app/api/route.ts",
    );
    rejects(
        &dir,
        &[(
            "sp/app/page.tsx",
            "export const access = { page: \"admin\" };\nexport async function POST() { return {}; }\nexport default function P() { return <p/>; }\n",
        )],
        "needs a `handlers` rule",
        "sp/app/page.tsx",
    );
    rejects(
        &dir,
        &[(
            "sp/app/page.tsx",
            "export const access = { handlers: \"admin\" };\nexport default function P() { return <p/>; }\n",
        )],
        "requires a page with unsigned HTTP handlers",
        "sp/app/page.tsx",
    );
    rejects(
        &dir,
        &[
            (
                "sp/app/layout.tsx",
                "export const guard = \"admin\";\nexport default function L({ children }: { children: JSX.Element }) { return <main>{children}</main>; }\n",
            ),
            ("sp/app/page.tsx", page),
        ],
        "`export const guard` is now `export const access`",
        "sp/app/layout.tsx",
    );
    rejects(
        &dir,
        &[
            (
                "sp/app/layout.tsx",
                "export const access = \"members\";\nexport default function L({ children }: { children: JSX.Element }) { return <main>{children}</main>; }\n",
            ),
            ("sp/app/page.tsx", page),
        ],
        "`access` is",
        "sp/app/layout.tsx",
    );
    rejects(
        &dir,
        &[(
            "sp/app/page.tsx",
            "export const metadata = { title: 1 };\nexport default function P() { return <p/>; }\n",
        )],
        "`metadata.title` must be",
        "sp/app/page.tsx",
    );
    for (metadata, message) in [
        (
            "{ links: [{ rel: \"alternate\" }] }",
            "`metadata.links` must be a list of { rel: string, href: string, type?, hreflang?, title?, sizes?, as?, crossorigin?, media?, color?, fetchpriority? }",
        ),
        (
            "{ links: [{ rel: \"alternate\", href: \"/es/\", integrity: \"x\" }] }",
            "`metadata.links` must be a list of",
        ),
        ("{ jsonLd: \"{}\" }", "`metadata.jsonLd` must be a JSON-LD object"),
        ("{ jsonLd: [1] }", "`metadata.jsonLd` must be a JSON-LD object"),
        (
            "{ jsonLd: { name: () => \"x\" } }",
            "`metadata.jsonLd` must be a JSON-LD object",
        ),
        (
            "(() => { const a: Record<string, unknown> = { name: \"x\" }; a.self = a; return { jsonLd: a }; })()",
            "`metadata.jsonLd` must be a JSON-LD object",
        ),
        (
            "{ jsonLd: { n: Infinity } }",
            "`metadata.jsonLd` must be a JSON-LD object",
        ),
        (
            "{ scripts: [{ inline: \"a()\", src: \"/a.js\" }] }",
            "`metadata.scripts` must be a list of",
        ),
        (
            "{ scripts: [{ inline: \"a()\", strategy: \"defer\" }] }",
            "`metadata.scripts` must be a list of",
        ),
        (
            "{ scripts: [{ inline: \"a('</script>')\" }] }",
            "`metadata.scripts` must be a list of",
        ),
        (
            "{ scripts: [{ src: \"/a.js\", strategy: \"lazy\" }] }",
            "`metadata.scripts` must be a list of",
        ),
        (
            "{ scripts: [{ src: \"http://cdn.example/a.js\" }] }",
            "`metadata.scripts` must be a list of",
        ),
        (
            "{ links: { rel: \"a\", href: \"/b\" } }",
            "`metadata.links` must be a list of",
        ),
        (
            "{ openGraph: { image: 1 } }",
            "`metadata.openGraph` must be { title?, description?",
        ),
        ("{ ogImage: 42 }", "`metadata.ogImage` must be a string"),
        ("{ openGraph: { imageWidth: 12.5 } }", "`metadata.openGraph` must be"),
        (
            "{ openGraph: { imageWidth: \"1200\" } }",
            "`metadata.openGraph` must be",
        ),
        ("{ openGraph: { determined: \"the\" } }", "`metadata.openGraph` must be"),
        ("{ openGraph: { url: 1 } }", "`metadata.openGraph` must be"),
        (
            "{ openGraph: { url: \"about\" } }",
            "`metadata.openGraph.url` must be a path on this site",
        ),
        (
            "{ openGraph: { url: \"//example.com/\" } }",
            "`metadata.openGraph.url` must be a path on this site",
        ),
        (
            "{ openGraph: { url: \"https://bad host\" } }",
            "`metadata.openGraph.url` must be a path on this site",
        ),
        (
            "{ openGraph: { url: \"javascript:alert(1)\" } }",
            "`metadata.openGraph.url` must be a path on this site",
        ),
        ("{ twitter: { card: 1 } }", "`metadata.twitter` must be { card?, site?"),
        ("{ twitter: { author: \"@a\" } }", "`metadata.twitter` must be"),
        (
            "{ robots: { maxImagePreview: \"huge\" } }",
            "`metadata.robots` must be { index?: boolean",
        ),
        ("{ robots: { noindex: true } }", "`metadata.robots` must be"),
        ("{ robots: { googleBot: { hide: true } } }", "`metadata.robots` must be"),
        ("{ keywords: () => \"a\" }", "`metadata.keywords` must be plain data"),
        ("{ merge: \"deep\" }", "`metadata.merge` must be \"next\""),
        ("{ meta: [{ content: \"a\" }] }", "`metadata.meta` must be a list of"),
        ("{ bodyClass: [\"a\"] }", "`metadata.bodyClass` must be a string"),
        ("{ viewport: 1 }", "`metadata.viewport` must be a string"),
        ("{ lang: [\"en\", \"es\"] }", "`metadata.lang` must be a string"),
        ("{ themeColor: 1 }", "`metadata.themeColor` must be a string"),
        ("{ modified: \"last week\" }", "`metadata.modified` must be a date"),
        ("{ modified: \"2026-02-30\" }", "`metadata.modified` must be a date"),
        (
            "{ modified: \"2026-12-04T09:30\" }",
            "`metadata.modified` must be a date",
        ),
        (
            "{ scripts: [\"//evil.example/a.js\"] }",
            "`metadata.scripts` must be a list of script module URLs",
        ),
        ("{ scripts: \"/a.js\" }", "`metadata.scripts` must be a list of"),
    ] {
        rejects(
            &dir,
            &[(
                "sp/app/page.tsx",
                &format!("export const metadata = {metadata};\nexport default function P() {{ return <p/>; }}\n"),
            )],
            message,
            "sp/app/page.tsx",
        );
    }
    rejects(
        &dir,
        &[(
            "sp/app/page.tsx",
            "export default function P() { return <p/>; }\nexport const metadata = { openGraph: { url: \"about\" } };\n",
        )],
        "`metadata.openGraph.url` must be a path on this site",
        "sp/app/page.tsx:2:14",
    );
    rejects(
        &dir,
        &[(
            "sp/app/page.tsx",
            "import { redirect } from \"spacepress/app\";\nexport default function P() { redirect(\"javascript:alert(1)\"); }\n",
        )],
        "isn't a URL a page can redirect to",
        "sp/app/page.tsx:2:",
    );
    rejects(
        &dir,
        &[(
            "sp/app/page.tsx",
            "import { Link } from \"spacepress/app\";\nexport default function P() { return <Link href=\"//evil.example\">x</Link>; }\n",
        )],
        "isn't a URL a link can point to",
        "sp/app/page.tsx:2:",
    );
    rejects(
        &dir,
        &[(
            "sp/app/page.tsx",
            "import { Link } from \"spacepress/app\";\nexport default function P() { return <Link href=\"/\" reloadDocument=\"true\">x</Link>; }\n",
        )],
        "`<Link reloadDocument>` takes boolean",
        "sp/app/page.tsx:2:",
    );
    let _ = std::fs::remove_dir_all(dir);
}

/// A prebuilt page is an anonymous visitor's render with nothing from the request, at URLs the build
/// can list (docs/decisions/2026-11-13-static-output.md). Everything else is a build error at the
/// page, with the fix.
#[test]
fn refuses_prebuilt_pages_that_depend_on_the_request() {
    let dir = std::env::temp_dir().join(format!("spacepress-app-prerender-{}", std::process::id()));
    let page = "export default function P() { return <p/>; }\n";
    let static_config = (
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ output: \"static\" });\n",
    );
    rejects(
        &dir,
        &[(
            "spacepress.config.ts",
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ output: \"hybrid\" });\n",
        )],
        "`output` is \"server\" or \"static\", not \"hybrid\"",
        "spacepress.config.ts:2:",
    );
    rejects(
        &dir,
        &[(
            "spacepress.config.ts",
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ output: \"static\", frontend: \"https://example.com\" });\n",
        )],
        "`frontend` hands it to another site",
        "spacepress.config.ts:2:",
    );
    rejects(
        &dir,
        &[(
            "sp/app/page.tsx",
            "export const prerender = \"yes\";\nexport default function P() { return <p/>; }\n",
        )],
        "`prerender` is \"yes\", not true or false",
        "sp/app/page.tsx",
    );
    rejects(
        &dir,
        &[
            static_config,
            (
                "sp/app/about/page.tsx",
                "export const prerender = false;\nexport default function P() { return <p/>; }\n",
            ),
        ],
        "app/about/page.tsx says `prerender = false`, and `output: \"static\"` prebuilds every page",
        "sp/app/about/page.tsx",
    );
    rejects(
        &dir,
        &[static_config, ("sp/app/blog/[slug]/page.tsx", page)],
        "app/blog/[slug]/page.tsx is prebuilt (`output: \"static\"` prebuilds every page), and nothing lists its URLs",
        "sp/app/blog/[slug]/page.tsx",
    );
    rejects(
        &dir,
        &[(
            "sp/app/blog/[slug]/page.tsx",
            "export const prerender = true;\nexport default function P() { return <p/>; }\n",
        )],
        "export `async function staticParams() { return [{ slug: \"…\" }]; }`",
        "sp/app/blog/[slug]/page.tsx",
    );
    rejects(
        &dir,
        &[(
            "sp/app/about/page.tsx",
            "export const prerender = true;\nexport async function staticParams() { return []; }\nexport default function P() { return <p/>; }\n",
        )],
        "exports `staticParams`, and its URL has no parameter",
        "sp/app/about/page.tsx",
    );
    rejects(
        &dir,
        &[(
            "sp/app/blog/[slug]/page.tsx",
            "export const prerender = true;\nexport async function staticParams() { return [{ id: \"a\" }]; }\nexport default function P() { return <p/>; }\n",
        )],
        "staticParams in app/blog/[slug]/page.tsx returns",
        "sp/app/blog/[slug]/page.tsx:2:",
    );
    rejects(
        &dir,
        &[(
            "sp/app/find/page.tsx",
            "import { f } from \"spacepress\";\nexport const prerender = true;\nexport const search = { q: f.text().optional() };\nexport default function P() { return <p/>; }\n",
        )],
        "app/find/page.tsx is prebuilt (it says `prerender = true`), and it reads `search`",
        "sp/app/find/page.tsx",
    );
    rejects(
        &dir,
        &[
            (
                "sp/app/account/layout.tsx",
                "export const access = \"subscriber\";\nexport default function L({ children }: { children: JSX.Element }) { return <main>{children}</main>; }\n",
            ),
            (
                "sp/app/account/page.tsx",
                "export const prerender = true;\nexport default function P() { return <p/>; }\n",
            ),
        ],
        "app/account/page.tsx is prebuilt (it says `prerender = true`), and app/account/layout.tsx guards it",
        "sp/app/account/page.tsx",
    );
    rejects(
        &dir,
        &[
            static_config,
            (
                "sp/app/form/page.tsx",
                "export const access = \"anyone\";\nexport async function POST() { return {}; }\nexport default function P() { return <p/>; }\n",
            ),
        ],
        "app/form/page.tsx has HTTP handlers, and a static site has no server to answer them",
        "sp/app/form/page.tsx",
    );
    // Through an imported helper too: the check follows the page's imports.
    rejects(
        &dir,
        &[
            (
                "sp/app/_lib/who.ts",
                "import { is_user_logged_in } from \"spacepress/server/wp\";\nexport function who(): string { return is_user_logged_in() ? \"you\" : \"guest\"; }\n",
            ),
            (
                "sp/app/hello/page.tsx",
                "import { who } from \"../_lib/who\";\nexport const prerender = true;\nexport default function P() { return <p>{who()}</p>; }\n",
            ),
        ],
        "app/hello/page.tsx is prebuilt, and `is_user_logged_in` asks who the visitor is",
        "sp/app/_lib/who.ts:2:",
    );
    let _ = std::fs::remove_dir_all(dir);
}

/// A hybrid app: `prerender` and `staticParams` reach the route table the runtime reads, and a page
/// that serves a kind's `url` is prebuilt with no staticParams (one file per published item).
#[test]
fn prerender_and_static_params_reach_the_route_table() {
    let work = tempfile::tempdir().unwrap();
    let project = work.path();
    let write = |path: &str, source: &str| write_files(project, &[(path, source)]);
    write(
        "spacepress.config.ts",
        "import { defineConfig, collection, f } from \"spacepress\";\nexport const notes = collection({ title: f.text(), slug: f.slug({ source: \"title\" }) }, { access: { read: \"anyone\" } });\nexport { notes }; export default defineConfig({ name: \"hybrid\" });\n",
    );
    write(
        "sp/app/page.tsx",
        "export const editable = true;\nexport default function P() { return <p>Editable home</p>; }\n",
    );
    write(
        "sp/app/terms/page.tsx",
        "export default function P() { return <p>Terms</p>; }\n",
    );
    write(
        "sp/app/about/page.tsx",
        "export const prerender = true;\nexport default function P() { return <p>Prebuilt about</p>; }\n",
    );
    write(
        "sp/app/notes/[slug]/page.tsx",
        "import { db } from \"spacepress/server\";\nimport type { PageProps } from \"spacepress/app\";\nexport const prerender = true;\nexport default async function P({ params }: PageProps<\"notes/[slug]\">) { const n = await db.notes.get({ slug: params.slug }); return <p>{n?.title ?? \"\"}</p>; }\n",
    );
    write(
        "sp/app/tags/[tag]/page.tsx",
        "import type { PageProps, StaticParams } from \"spacepress/app\";\nexport const prerender = true;\nexport async function staticParams(): Promise<StaticParams<\"tags/[tag]\">> { return [\"news\", \"notes\"].map((tag) => ({ tag })); }\nexport default function P({ params }: PageProps<\"tags/[tag]\">) { return <p>{params.tag}</p>; }\n",
    );
    build(project);
    let schema =
        std::fs::read_to_string(project.join("sp/dist/wp-content/plugins/spacepress-app-hybrid/sp/app/schema.php"))
            .unwrap();
    let route = |id: &str| {
        schema
            .lines()
            .find(|l| l.contains(&format!("['id' => '{id}'")))
            .unwrap_or_else(|| panic!("no route {id}:\n{schema}"))
            .to_string()
    };
    assert!(!route("/").contains("'prerender'"), "{}", route("/"));
    // Without the opt-in nobody can edit the page, so it is prebuilt without being asked.
    assert!(route("terms").contains("'prerender' => true"), "{}", route("terms"));
    assert!(route("terms").contains("'chosen' => true"), "{}", route("terms"));
    assert!(route("about").contains("'prerender' => true"));
    assert!(!route("about").contains("'chosen'"), "its code asks for it");
    assert!(route("notes/[slug]").contains("'prerender' => true"));
    assert!(route("tags/[tag]").contains("'prerender' => true"));
    assert!(!schema.contains("'output' =>"), "server is the default");
    // staticParams compiles to a function the export calls; its list is the one the page wrote.
    let out = Command::new("php")
        .arg("-r")
        .arg(format!(
            "require '{}/runtime/SpacePress/bootstrap.php'; require '{}'; $s = require '{}'; $fn = '\\\\SpacePressApp\\\\' . $s['app']['files']['app/tags/[tag]/page.tsx']['staticParams']; echo \\SpacePress\\Js::jsonStringify($fn());",
            root().display(),
            project.join("sp/dist/wp-content/plugins/spacepress-app-hybrid/sp/app/functions.php").display(),
            project.join("sp/dist/wp-content/plugins/spacepress-app-hybrid/sp/app/schema.php").display(),
        ))
        .output()
        .unwrap();
    assert_eq!(
        String::from_utf8_lossy(&out.stdout),
        r#"[{"tag":"news"},{"tag":"notes"}]"#,
        "{}",
        String::from_utf8_lossy(&out.stderr)
    );
}

/// Prebuilt pages next to server-rendered ones (docs/decisions/2026-11-13-static-output.md): an
/// Action Scheduler action renders each prebuilt URL as a signed-out visitor and writes its HTML and
/// Markdown; the app serves them before WordPress parses the request; a write deletes the files of
/// the URLs it changed and schedules their rebuild, so a visitor never gets stale content. The
/// listing `spacepress export` reads is an editor's.
#[test]
fn prebuilt_pages_serve_before_wordpress_and_rebuild_after_writes() {
    let project = fixture("app-prebuilt", "serve");
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/app_prebuilt.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value =
        serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)));
    use serde_json::json;
    // The URLs: the literal route, each published note (the draft is not one), each staticParams entry.
    assert_eq!(
        seen["list"],
        json!([
            200,
            ["/notes/hello", "/tags/field", "/tags/lab%20notes", "/about", "/paper"]
        ])
    );
    assert_eq!(
        (&seen["list anonymous"], &seen["list subscriber"]),
        (&json!(401), &json!(403))
    );
    // Nothing is served from a file before the build action has run; init schedules it once.
    assert_eq!(seen["before"], false);
    assert_eq!((&seen["scheduled"], &seen["ran"]), (&json!(true), &json!(true)));
    assert_eq!(
        seen["files"],
        json!([
            "about.html",
            "about.md",
            "notes/hello.html",
            "notes/hello.md",
            "tags/field.html",
            "tags/field.md",
            "tags/lab%20notes.html",
            "tags/lab%20notes.md"
        ])
    );
    // Served from the file, with the cacheable policy, its title and its Markdown twin.
    assert_eq!(
        seen["about"],
        json!([
            200,
            true,
            "public, max-age=0, s-maxage=300, must-revalidate",
            true,
            true
        ])
    );
    assert_eq!(
        seen["about.md"],
        json!([200, true, "text/markdown; charset=UTF-8", "# About\n\nWritten once.\n"])
    );
    assert_eq!(seen["note"], json!([true, "<h1>Hello"]));
    assert_eq!(seen["tag"], json!([true, "lab notes"]));
    // A page with a private file's link, its twin, and WordPress's own page with one.
    let signed = json!([200, false, "A private paper.", true, "no-cache"]);
    assert_eq!(seen["signed links"], json!(vec![signed; 6]));
    // A WordPress feed with one is never shared: as it is, for one visitor, cut short or failed. One without it is as before.
    let feeds = seen["signed feeds"].as_object().unwrap();
    assert_eq!(feeds.len(), 9);
    for (case, feed) in feeds {
        let status = if case == "error" { 500 } else { 200 };
        assert_eq!(
            *feed,
            json!([
                status,
                "A private paper.",
                ["private, no-store, max-age=0"],
                ["no-cache"],
                true
            ]),
            "{case}"
        );
    }
    assert_eq!(seen["plain feed"], json!([200, true, null, null, false]));
    // Pages that don't say prerender render per request; a draft stays a 404.
    assert_eq!((&seen["home"], &seen["live"]), (&json!(false), &json!(false)));
    assert_eq!(seen["draft"], json!([404, false]));
    // A signed-in visitor, a query string or a forged prerender header fall through to WordPress.
    for key in ["signed in", "query", "forged"] {
        assert_eq!(seen[key], false, "{key}");
    }
    // Tracking tags alone are no query of the page's: the page's file and its twin's answer.
    assert_eq!(seen["tagged"], json!([true, true, true]));
    // An edit: the note renders per request with the new title at once, other prebuilt pages keep
    // their files, and the action writes the new file.
    assert_eq!(seen["queued edits"], 1);
    assert_eq!(seen["refreshed marks retained"], json!([500, true, true, false]));
    assert_eq!(seen["queued during rebuild"], 1);
    assert_eq!(seen["distinct batches"], 2);
    assert_eq!(seen["lowercase rebuilt"], true);
    assert_eq!(seen["mirror before purge"], true);
    assert_eq!(seen["mirror purged"], true);
    assert_eq!(seen["mirror restored"], true);
    assert_eq!(seen["shared HTML"], json!([true, true]));
    assert_eq!(seen["after write"], json!([false, "<h1>Hello again"]));
    assert_eq!(seen["about kept"], true);
    assert_eq!(seen["rebuilt"], json!([true, "<h1>Hello again"]));
    // A note published later is built; unpublished, its files go and it is a 404.
    assert_eq!(seen["published later"], true);
    assert_eq!(seen["unpublished"], json!([404, false]));
    assert_eq!(seen["unpublished after rebuild"], json!([404, false]));
    // A field stored as post meta, which reaches no core post hook: the page read its item, so the
    // write still names the URL.
    assert_eq!(seen["meta field"], json!([false, "Fresh summary"]));
    assert_eq!(seen["meta field rebuilt"], json!([true, "Fresh summary"]));
    // A site-wide setting drops every file; the next build has the new value.
    assert_eq!(seen["renamed"], json!([false, false]));
    assert_eq!(seen["renamed rebuilt"], true);
    // A file is never served past its maximum age; `/index` is not the home page; a gate vetoes.
    for key in ["too old", "index", "gated"] {
        assert_eq!(seen[key], false, "{key}");
    }
    // A prerender token expires: an old one is an ordinary (cacheable) render, a fresh one a prerender
    // no shared cache keeps.
    assert_eq!(
        seen["expired token"],
        "public, max-age=0, s-maxage=300, must-revalidate"
    );
    assert_eq!(seen["fresh token"], "private, no-store, max-age=0");
    // The expired token's own path with an unexpired token is a prerender: expiry refused it.
    assert_eq!(seen["unexpired token"], "private, no-store, max-age=0");
    // A value staticParams stops listing loses its file.
    assert_eq!(seen["dropped value"], json!([false, true]));
    // Another spelling of a path, and a coming-soon site, are never answered from a file.
    assert_eq!(seen["encoded spelling"], false);
    assert_eq!(seen["coming soon"], false);
    assert_eq!(seen["purge all, no files"], true);
    // A render that began before a write named its path is not written.
    assert_eq!(seen["race"], json!([true, false, false]));
    // `Accept: text/markdown` on the HTML URL is never answered with the HTML file: the file lane
    // steps aside for the Markdown negotiation, which a host's engine runs.
    assert_eq!(seen["accept markdown"], json!([false, true]));
    // More spellings of a prebuilt path that aren't its URL: `/notes//hello`, `/./about`, `/.md`,
    // `/about/.md`, `/about//.md`; and `/about` redirects to `/about/` rather than serving the file.
    assert_eq!(seen["spellings"], json!([false, false, false, false, false]));
    assert_eq!(seen["bare about"], json!([301, false]));
    // A render that began before forget() leaves no file behind.
    assert_eq!(seen["evicted render"], false);
    assert_eq!(seen["late publication"], json!([false, true]));
    assert_eq!(seen["forget race"], json!([false, false]));
    // A prebuilt address longer than the read index holds can't be recorded, so no write would
    // rebuild its file: neither the page nor its twin is written, and it renders per request.
    assert_eq!(seen["long address"], json!([false, false, 200, false, 200, false]));
    assert_eq!(seen["new build scheduled"], json!([false, true]));
    assert_eq!(seen["overlapping builds"], json!([200, true, 200, false]));
    assert_eq!(seen["autoloaded schedule"], true);
    assert_eq!(seen["before last batch"], false);
    assert_eq!(seen["revoked batch"], false);
    assert_eq!(seen["staged withdrawal"], json!([false, false]));
    assert_eq!(seen["withdrawn after activation"], json!([false, false]));
    assert_eq!(seen["dropped between batches"], json!([false, false]));
    assert_eq!(seen["after last batch"], json!([true, true]));
    assert_eq!(seen["targeted batch"], json!([true, true]));
    assert_eq!(seen["warm generation"], false);
    assert_eq!(seen["new generation"], true);
    assert_eq!(
        seen["public script updated"],
        json!([true, true, true, 200, false, true])
    );
}

/// tests/php/posts_opt_in.php: on a new site the installer's post is a draft. An app that never mentions
/// posts shows none, also when a plugin writes one, and one that reads `db.posts` shows it.
#[test]
fn posts_are_opt_in() {
    for (page, on) in [
        ("export default function Home() { return <h1>Home</h1>; }", false),
        (
            "import { db } from \"spacepress/server\";\nexport default async function Home() { return <h1>{await db.posts.count()}</h1>; }",
            true,
        ),
    ] {
        let dir = tempfile::tempdir().unwrap();
        let project = dir.path();
        write_files(
            project,
            &[
                (
                    "spacepress.config.ts",
                    "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"optin\" });\n",
                ),
                ("sp/app/page.tsx", page),
            ],
        );
        build(project);
        let out = Command::new("php")
            .args(["-d", "memory_limit=512M"])
            .arg(root().join("tests/php/posts_opt_in.php"))
            .arg(project.join("sp/dist/wp-content"))
            .env("SP_WP_THEMES", "1")
            .output()
            .unwrap();
        let text = String::from_utf8_lossy(&out.stdout);
        assert!(out.status.success(), "{text}{}", String::from_utf8_lossy(&out.stderr));
        let seen = json_after_notices(&text);
        assert_eq!(seen["sample"], "draft");
        for (path, status) in seen["status"].as_object().unwrap() {
            assert_eq!(status, if on { 200 } else { 404 }, "{path}: {seen}");
        }
        for (path, shown) in seen["shows"].as_object().unwrap() {
            assert_eq!(shown, on, "{path}: {seen}");
        }
    }
}

/// One variant of tests/fixtures/frontend-modes, built and served: what each URL answers.
fn modes(variant: &str, frontend: Option<&str>, app: bool) -> serde_json::Value {
    let project = fixture("frontend-modes", variant);
    if app {
        common::copy_tree(&project.join("app/sp/app"), &project.join("sp/app"), &[]);
    }
    let _ = std::fs::remove_dir_all(project.join("app"));
    if let Some(frontend) = frontend {
        let config = project.join("spacepress.config.ts");
        let text = std::fs::read_to_string(&config).unwrap();
        let patched = text.replace(r#"name: "modes","#, &format!(r#"name: "modes", frontend: {frontend},"#));
        assert_ne!(
            patched, text,
            "the frontend-modes config lost its `name: \"modes\",` line"
        );
        std::fs::write(&config, patched).unwrap();
    }
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/frontend_modes.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .env("SP_TEST_BROWSER", "1")
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{variant}: {}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let _ = std::fs::remove_dir_all(project);
    serde_json::from_slice(&out.stdout)
        .unwrap_or_else(|_| panic!("{variant}: {}", String::from_utf8_lossy(&out.stdout)))
}

/// spec §2.7 and §5 on WordPress: a kind's `url` is how WordPress resolves and links its items in
/// every mode; with no sp/app/ the theme renders them, a first/app/ page that matches the
/// pattern takes the URL over, `frontend: false` serves no public HTML, and an external frontend
/// gets every front-end URL. wp-admin's REST and feeds keep working throughout, and a slug change
/// (or a stale placeholder like a wrong year) 301s to the item's own URL.
#[test]
fn frontend_modes_on_wordpress() {
    require_playwright();
    let theme = modes("theme", None, false);
    let app = modes("app", None, true);
    let off = modes("off", Some("false"), false);
    let external = modes("external", Some(r#""https://front.example""#), false);
    // In every mode wp-admin and sign-in work in a browser (spec §5): signed out, wp-admin is the
    // login screen; signing in lands on SpacePress Admin, the default admin; classic pages open framed in
    // it until the user turns developer mode on, then classic wp-admin's dashboard and a list screen
    // render beside it; wp-admin's REST nonce works; signing out ends the session.
    for (mode, seen) in [("theme", &theme), ("app", &app), ("off", &off), ("external", &external)] {
        assert_eq!(
            seen["admin"],
            serde_json::json!({
                "signedOut": { "at": "/wp-login.php", "redirectTo": true },
                "loginForm": 1,
                "signedIn": "first admin",
                "withoutDeveloperMode": { "dashboard": "/", "pages": "/classic/edit.php?post_type=page", "framed": "/wp-admin/edit.php?post_type=page", "profileMenuHidden": true, "profileBeforeUnload": true },
                "fastNavigation": "loading",
                "developerMode": true,
                "classic": { "at": "/wp-admin/index.php", "adminBar": 1, "menu": 1, "dashboard": 1 },
                "pages": { "title": "Pages", "table": 1 },
                "rest": { "status": 200, "role": "administrator" },
                "signedOutAgain": "/wp-login.php",
                "errors": [],
            }),
            "{mode}"
        );
    }
    // With no sp/app/, WordPress renders the whole site with its block theme: the home page,
    // core posts, kind URLs and its own 404 template. The app router adds nothing to any of them.
    let by_theme = |status: u64| serde_json::json!({ "status": status, "theme": true, "router": false });
    for (key, status) in [
        ("home rendered", 200),
        ("note rendered", 200),
        ("post rendered", 200),
        ("missing rendered", 404),
    ] {
        assert_eq!(theme[key], by_theme(status), "{key}: {theme}");
    }
    assert_eq!(
        (&theme["post body"], &theme["missing by wordpress"]),
        (&serde_json::json!(true), &serde_json::json!(true))
    );
    assert_eq!(theme["note status"], 200, "{theme}");
    assert_eq!(
        (&theme["note by theme"], &theme["note by app"]),
        (&serde_json::json!(true), &serde_json::json!(false))
    );
    assert_eq!(theme["note body"], true);
    assert_eq!(theme["permalink"], "/notes/hello-note/");
    assert_eq!(theme["draft"], 404);
    assert_eq!(theme["missing note"], 404);
    assert_eq!(theme["journal"], 200);
    assert_eq!(
        theme["journal wrong year"],
        serde_json::json!([301, "/journal/2026/day-one/"])
    );
    assert_eq!(theme["renamed"], serde_json::json!([301, "/notes/renamed-note/"]));
    // A kind URL's item purges like a post: its old and new URLs and their twins.
    assert_eq!(
        theme["renamed purges"],
        serde_json::json!([
            "/notes/hello-note/",
            "/notes/hello-note.md",
            "/notes/renamed-note/",
            "/notes/renamed-note.md"
        ])
    );
    assert_eq!(theme["new url"], 200);
    assert_eq!(theme["about"][0], 404);
    assert_eq!(theme["home"], 200);

    // With sp/app/, its page renders the note through the router; an unrouted 404 renders through
    // the app router's default 404 document. A core post still renders without a root layout.
    assert_eq!(app["note rendered"]["router"], true, "{app}");
    assert_eq!(
        app["missing rendered"],
        serde_json::json!({ "status": 404, "theme": true, "router": true }),
        "{app}"
    );
    // A page with parameters and no metadata anywhere is a 200 page titled with the site's name,
    // never WordPress's 404 title or body class.
    assert_eq!(
        app["dynamic"],
        serde_json::json!({ "status": 200, "title": app["site name"], "error404": false, "page": true }),
        "{app}"
    );
    assert!(
        app["missing title"]
            .as_str()
            .unwrap_or_default()
            .starts_with("Page not found"),
        "{app}"
    );
    assert_eq!(
        app["post rendered"],
        serde_json::json!({ "status": 200, "theme": true, "router": true }),
        "{app}"
    );
    assert_eq!(app["post body"], true, "{app}");
    assert_eq!(
        (&app["note status"], &app["note by app"], &app["note body"]),
        (
            &serde_json::json!(200),
            &serde_json::json!(true),
            &serde_json::json!(true)
        ),
        "{app}"
    );
    assert_eq!(app["draft"], 404);
    assert_eq!(app["missing note"], 404);
    assert_eq!(app["about"], serde_json::json!([200, true]));
    // A kind URL with no app route still serves the WordPress record.
    assert_eq!(app["journal"], 200);
    assert_eq!(app["renamed"], serde_json::json!([301, "/notes/renamed-note/"]));
    // WordPress's own post URLs keep working.
    assert_eq!(app["post"], serde_json::json!([301, "/hello-world/"]));

    for key in ["note status", "journal", "home", "draft"] {
        assert_eq!(off[key], 404, "{key}: {off}");
    }
    assert_eq!(off["permalink"], "/notes/hello-note/");

    assert_eq!(
        external["permalink"], "https://front.example/notes/hello-note/",
        "{external}"
    );
    assert_eq!(external["note status"], 308);
    assert_eq!(external["post"][0], 308);

    // Authors: the users kind's read rule gives a visitor the editor's row only. The editor is a
    // public author, as WordPress ships one; the admin, who also has a published post, is closed
    // like a login nobody has. Core's own users route stays closed for both.
    assert_eq!(
        theme["authors"],
        serde_json::json!({
            "listed": 200,
            "unlisted": 404,
            "unknown": 404,
            "listed by id": [301, "/author/editor/"],
            "unlisted by id": 404,
            "both ids": 404,
            "listed embed": [false, "/author/editor/"],
            "unlisted embed": [true, ""],
            "core route": [401, 401],
            "api list": true,
            "api listed": 200,
            "api unlisted": 401,
            "api missing": 401,
            "purged": true,
            "unlisted after": 404,
            "public sitemap": ["/author/admin/", "/author/editor/"]
        }),
        "{theme}"
    );

    // One sitemap, through core's (`wp-sitemap.xml`): core's own files for posts, pages, terms and
    // authors, and SpacePress's provider with a file per kind that has a `url` and readable items. Only
    // what a signed-out visitor may read is in it: no draft, no private or password-protected item,
    // no row a filter rule hides (`briefs`), no kind readers must sign in for (`drafts`), and no
    // kind without a `url` (`memos`).
    let sitemap = &theme["sitemap"];
    assert_eq!(sitemap["status"], 200, "{sitemap}");
    assert_eq!(
        sitemap["files"],
        serde_json::json!([
            "/wp-sitemap-posts-post-1.xml",
            "/wp-sitemap-posts-page-1.xml",
            "/wp-sitemap-taxonomies-category-1.xml",
            "/wp-sitemap-users-1.xml",
            "/wp-sitemap-spacepress-notes-1.xml",
            "/wp-sitemap-spacepress-journal-1.xml",
            "/wp-sitemap-spacepress-briefs-1.xml",
            "/wp-sitemap-spacepress-vault-1.xml"
        ]),
        "{sitemap}"
    );
    assert_eq!(
        sitemap["urls"],
        serde_json::json!({
            "/wp-sitemap-posts-post-1.xml": ["/hello-world/", "/by-the-editor/"],
            "/wp-sitemap-posts-page-1.xml": ["/", "/sample-page/"],
            "/wp-sitemap-taxonomies-category-1.xml": ["/category/uncategorized/"],
            // Both admin and the editor have a published post; the users kind's read rule shows a
            // visitor the editor's row only, so only that author archive is listed.
            "/wp-sitemap-users-1.xml": ["/author/editor/"],
            "/wp-sitemap-spacepress-notes-1.xml": ["/notes/renamed-note/"],
            "/wp-sitemap-spacepress-journal-1.xml": ["/journal/2026/day-one/"],
            "/wp-sitemap-spacepress-briefs-1.xml": ["/briefs/open-brief/"],
            // With no app page in front of it, WordPress renders a vault item for anyone.
            "/wp-sitemap-spacepress-vault-1.xml": ["/members/vault/vault-item/"]
        }),
        "{sitemap}"
    );
    // The sitemap is one document for every caller: an editor, who reads the embargoed brief and
    // the draft, is shown what a visitor is shown.
    assert_eq!(sitemap["as editor"], serde_json::json!(["/briefs/open-brief/"]));
    // Nor does a post password's cookie add the protected note or post: neither is listed at all.
    assert_eq!(
        sitemap["with a post password"],
        serde_json::json!({
            "/wp-sitemap-spacepress-notes-1.xml": ["/notes/renamed-note/"],
            "/wp-sitemap-posts-post-1.xml": ["/hello-world/", "/by-the-editor/"]
        }),
        "{sitemap}"
    );
    assert_eq!(sitemap["robots"], true);
    // A kind with nothing to list has no file, and a page past the end is a 404, as in core.
    assert_eq!(
        (&sitemap["unknown kind"], &sitemap["past the end"]),
        (&serde_json::json!(404), &serde_json::json!(404))
    );
    // A write purges the index and every file of the item's sub-sitemap, one more for a new file:
    // which file lists it depends on rows other readers can't see.
    let briefs_files = serde_json::json!([
        "/wp-sitemap.xml",
        "/wp-sitemap-spacepress-briefs-1.xml",
        "/wp-sitemap-spacepress-briefs-2.xml"
    ]);
    assert_eq!(sitemap["purged"], briefs_files);
    // So does a write that only changes who may read the row, and then the row is gone: the file
    // that held only it is a 404, as core answers an empty one.
    assert_eq!(sitemap["purged by a field"], briefs_files);
    assert_eq!(
        (&sitemap["briefs after"], &sitemap["briefs status after"]),
        (&serde_json::json!([]), &serde_json::json!(404))
    );
    // Core dates the home entry from its own query, which counts protected posts; here it is the
    // newest post the sitemap lists.
    assert_eq!(sitemap["home lastmod"], sitemap["newest public post"], "{sitemap}");
    // A kind whose `url` shows a field visitors may not read (`cases`: a slug only editors read) has no
    // file, nor does one whose URL a guarded app page serves (`vault`, under `members/`).
    assert_eq!(
        app["sitemap"]["files"]
            .as_array()
            .unwrap()
            .iter()
            .filter(|f| {
                let f = f.as_str().unwrap();
                f.contains("-cases-") || f.contains("-vault-")
            })
            .count(),
        0,
        "{}",
        app["sitemap"]
    );
    // With sp/app/, its public pages are listed too: not the guarded one, not the one whose
    // metadata says `robots: { index: false }`, and not a route with parameters.
    assert_eq!(
        app["sitemap"]["urls"]["/wp-sitemap-spacepress-app-pages-1.xml"],
        serde_json::json!(["/about/", "/things/7/", "/things/a%20b/"]),
        "{}",
        app["sitemap"]
    );
    // A page has a date only when its `metadata.modified` gives one.
    assert_eq!(
        app["sitemap dates"],
        serde_json::json!({ "about": "2026-11-09", "thing": null }),
        "{}",
        app["sitemap dates"]
    );
    assert_eq!(app["term purges"], true);
    assert_eq!(
        app["sitemap"]["urls"]["/wp-sitemap-spacepress-notes-1.xml"],
        sitemap["urls"]["/wp-sitemap-spacepress-notes-1.xml"]
    );
    // `frontend: false` has no public pages, so no sitemap; an external frontend's sitemap is
    // answered here, with every entry at that site.
    assert_eq!(off["sitemap"]["status"], 404, "{}", off["sitemap"]);
    assert_eq!(off["sitemap"]["robots"], false);
    assert_eq!(external["sitemap"]["status"], 200, "{}", external["sitemap"]);
    let everywhere: Vec<&str> = external["sitemap"]["urls"]
        .as_object()
        .unwrap()
        .values()
        .flat_map(|urls| urls.as_array().unwrap())
        .map(|url| url.as_str().unwrap())
        .collect();
    assert!(
        everywhere.contains(&"https://front.example/notes/renamed-note/")
            && everywhere.contains(&"https://front.example/hello-world/")
            && everywhere.contains(&"https://front.example/"),
        "{everywhere:?}"
    );
    assert!(
        everywhere.iter().all(|url| url.starts_with("https://front.example/")),
        "{everywhere:?}"
    );

    for (name, mode) in [("theme", &theme), ("app", &app), ("off", &off), ("external", &external)] {
        assert_eq!(
            (&mode["rest"], &mode["rest note"], &mode["feed"]),
            (
                &serde_json::json!(200),
                &serde_json::json!(200),
                &serde_json::json!(200)
            ),
            "{name}: {mode}"
        );
    }
}

/// Generator B (docs/decisions/2026-11-08-tsx-to-php.md): each `"use client"` component compiles
/// to a store module that runs in the browser without a bundler. Driven here under Node against a
/// stand-in `@wordpress/interactivity` (tests/differential/client): state getters recompute from
/// context, an async handler awaits a server action through the typed client (its Ability), setters
/// with an updater, effects, mount, window events, `withSyncEvent` for `preventDefault`, shared
/// state, and handlers that call each other.
#[test]
fn client_components_compile_to_interactivity_stores() {
    let project = fixture("client-components", "stores");
    build(&project);
    let plugin = project.join("sp/dist/wp-content/plugins/spacepress-app-clients");
    let schema = schema_json(&plugin.join("sp/app/schema.php"));
    let islands = &schema["islands"];
    assert_eq!(
        islands["clients/LikeButton"]["actions"],
        serde_json::json!(["like"]),
        "{islands}"
    );
    assert_eq!(islands["clients/Effects"]["actions"], serde_json::json!([]));
    assert!(
        islands["clients/Cancel"].get("entry").is_none(),
        "synchronous DOM events stay eager"
    );
    assert!(
        islands["clients/LikeButton"].get("entry").is_none(),
        "default stays eager"
    );
    assert!(
        islands["clients/OpenWindow"].get("entry").is_none(),
        "transient user activation stays eager"
    );
    assert!(islands["clients/Visible"]["entry"].is_string(), "{islands}");
    // A store that calls an action runs it through the typed client: the runtime gives it the
    // Ability's run route. One built before (no `client`) keeps the API's action URL and a nonce.
    assert_eq!(islands["clients/LikeButton"]["client"], true, "{islands}");
    assert!(islands["clients/Effects"].get("client").is_none(), "{islands}");
    let config = |compiled: &str, signed_in: bool| -> serde_json::Value {
        let out = Command::new("php")
            .args(["-d", "memory_limit=512M"])
            .arg(root().join("tests/php/wp.php"))
            .arg("eval")
            .arg(project.join("sp/dist/wp-content"))
            .arg(
                r#"
                if ($arg) { wp_set_current_user($wp->userId('admin')); }
                \SpacePress\Islands::context('clients/LikeButton', []);
                \SpacePress\Islands::enqueue();
                echo json_encode(wp_interactivity_config('clients/LikeButton')), "\n";
                "#,
            )
            .arg(if signed_in { "true" } else { "false" })
            .output()
            .unwrap();
        assert!(
            out.status.success(),
            "{compiled}: {}{}",
            String::from_utf8_lossy(&out.stdout),
            String::from_utf8_lossy(&out.stderr)
        );
        serde_json::from_str(String::from_utf8_lossy(&out.stdout).lines().next_back().unwrap()).unwrap()
    };
    let now = config("now", true);
    assert!(
        now["actions"]["like"]
            .as_str()
            .unwrap()
            .ends_with("/wp-json/wp-abilities/v1/abilities/clients/like/run"),
        "{now}"
    );
    assert!(now.get("nonce").is_none(), "{now}");
    // The same store as a build before this one wrote it: its schema.php entry has no `client`.
    let schema_php = plugin.join("sp/app/schema.php");
    let text = std::fs::read_to_string(&schema_php).unwrap();
    std::fs::write(&schema_php, text.replace(", 'client' => true", "")).unwrap();
    let old = config("before", true);
    let old_visitor = config("before", false);
    std::fs::write(&schema_php, text).unwrap();
    assert!(
        old["actions"]["like"]
            .as_str()
            .unwrap()
            .ends_with("/wp-json/spacepress/v1/actions/like"),
        "{old}"
    );
    assert!(old["nonce"].is_string(), "{old}");
    // A signed-out page is cached: it carries no nonce, which would expire there.
    assert!(old_visitor.get("nonce").is_none(), "{old_visitor}");
    // `"use client"` after another directive (`"use strict"`) still makes a client component.
    assert!(islands["clients/Toggle"]["file"].is_string(), "{islands}");
    let drive = |namespace: &str, script: &str| -> serde_json::Value {
        let file = islands[namespace]["file"].as_str().unwrap();
        let out = Command::new("node")
            .arg(root().join("tests/differential/client/drive.mjs"))
            .arg(plugin.join("sp/app/client").join(file))
            .arg(root().join("tests/differential/client").join(script))
            .arg(plugin.join("sp/app/client/spacepress-client.js"))
            .env(
                "SP_SECOND_STORE",
                plugin
                    .join("sp/app/client")
                    .join(islands["clients/BasketTotal"]["file"].as_str().unwrap()),
            )
            .output()
            .unwrap();
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
        serde_json::from_slice(&out.stdout).unwrap()
    };
    // `sharedState` is the module's: a change one component makes shows in the other one of its file.
    assert_eq!(
        drive("clients/BasketAdd", "basket.mjs"),
        serde_json::json!(["2 in the basket", "4 in the basket"])
    );
    let like = drive("clients/LikeButton", "likebutton.mjs");
    assert_eq!(like["label1"], "1 like");
    assert_eq!(like["busyDuring"], serde_json::json!([true]));
    assert_eq!(
        like["after"],
        serde_json::json!({ "count": 142, "busy": false, "postId": 42 })
    );
    assert_eq!(like["label2"], "142 likes");
    assert_eq!(
        like["calls"],
        serde_json::json!([{ "url": "/wp-json/wp-abilities/v1/abilities/clients/like/run", "method": "POST", "body": { "input": { "postId": 42 } } }])
    );
    let effects = drive("clients/Effects", "effects.mjs");
    assert_eq!(
        effects,
        serde_json::json!({ "mounted": -1, "n": 10, "items": 2, "shown": 2, "seen": 100, "width": 777, "submitted": { "n": 0, "prevented": true },
            "ref": { "tag": "OUTPUT", "asked": ["[data-sp-ref=\"box\"]"] }, "detached": "none" })
    );
    // A handler calls another one of its component as the runtime's own actions call each other:
    // a plain one answers at once (in a nested callback too), an awaited one gives its answer
    // back, and a mount callback that starts an async one returns before it has finished.
    let relay = drive("clients/Relay", "relay.mjs");
    assert_eq!(
        relay,
        serde_json::json!({ "twice": 8, "loadedAtMount": 0, "loaded": 105, "total": 210,
            "steps": "start,run,a,b,done", "shown": "105" })
    );
    // Loops, labels, `switch` and `for … in` in a handler; an async handler whose nested async
    // callback awaits browser APIs (`fetch`, `navigator.clipboard`, `setTimeout`, `Promise`) and
    // assigns `document.title` and `window.location.href`.
    let loops = drive("clients/Loops", "loops.mjs");
    assert_eq!(
        loops,
        serde_json::json!({ "summed": { "total": 10, "kind": "some" }, "fetched": ["/items.json"], "written": ["/docs/next"],
            "title": "/docs/next", "copied": "/docs/next", "href": "/docs/next" })
    );
    // Callbacks that run after their handler returns read derived values, refs and other
    // handlers through the handler's scope; handlers call each other (an async one awaited);
    // block scopes, a self-calling `const` arrow, parameter defaults, rest and destructuring,
    // `for await` and a `function` expression. `log` is
    // "<got> <was> <seen> <ticks> <later> <heard> <tag> <odd> <sum> <pick> <n>".
    let later = drive("clients/Later", "later.mjs");
    assert_eq!(
        later,
        serde_json::json!({ "log": "2 2 3,0,3 3 4 3 BUTTON 2 3 13 3", "n": 3 })
    );
    // The server HTML carries the directives the store answers to.
    let functions = std::fs::read_to_string(plugin.join("sp/app/functions.php")).unwrap();
    // A server component a client component renders stays a server component: Badge (in a file
    // that sorts before Switch.tsx) binds none of the Switch's state, though both have an `on`.
    let badge_name = schema["components"]["components/Badge.tsx#Badge"].as_str().unwrap();
    let badge = functions
        .split(&format!("function {badge_name}("))
        .nth(1)
        .and_then(|rest| rest.split("\n}\n").next())
        .unwrap_or_else(|| panic!("no Badge in functions.php"));
    assert!(!badge.contains("data-wp-"), "{badge}");
    assert!(islands.get("clients/Badge").is_none(), "{islands}");
    assert!(islands["clients/Switch"]["file"].is_string(), "{islands}");
    let directives = functions.split_whitespace().collect::<Vec<_>>().join(" ");
    for directive in [
        "'data-wp-interactive' => 'clients/LikeButton'",
        "'data-wp-bind--disabled' => 'context.busy'",
        "'data-wp-on--click' => 'actions.click1'",
        "'data-wp-on-window--resize' => 'actions.onResize3'",
        "'data-wp-watch---effect1' => 'callbacks.effect1'",
        "'data-wp-init---mount2' => 'callbacks.mount2'",
        "'data-wp-on--submit' => 'actions.submit'",
        "'data-sp-ref' => 'box'",
    ] {
        assert!(directives.contains(directive), "{directive}");
    }
    let _ = std::fs::remove_dir_all(project);
}

/// What generator B can't compile is a build error at the line, with the subset's alternative.
#[test]
fn refuses_client_code_outside_the_subset() {
    let dir = std::env::temp_dir().join(format!("spacepress-client-reject-{}", std::process::id()));
    let component = |body: &str| format!("\"use client\";\nimport {{ useState }} from \"react\";\n{body}\n");
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component("export function A() { const [n] = useState(0); return <><b>{n}</b></>; }"),
        )],
        "a client component returns one element",
        "sp/components/A.tsx:3:",
    );
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component("export const islandLoading = { media: \"\" };\nexport function A() { return <button />; }"),
        )],
        "invalid islandLoading policy",
        "sp/components/A.tsx:3:",
    );
    let refs = |body: &str| format!("\"use client\";\nimport {{ useRef, useState }} from \"react\";\n{body}\n");
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &refs("export function A() { const box = useRef(); const [n] = useState(0); return <b>{n}</b>; }"),
        )],
        "`box` is a `useRef()` no element has",
        "sp/components/A.tsx:3:",
    );
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &refs(
                "export function A() { const box = useRef(); const [n] = useState(0); return <b ref={box}><i ref={box}>{n}</i></b>; }",
            ),
        )],
        "`box` is already attached to an element",
        "sp/components/A.tsx:3:",
    );
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &refs("export function A() { const [n] = useState(0); return <b ref={n}>{n}</b>; }"),
        )],
        "`ref` takes a `useRef()` of this component",
        "sp/components/A.tsx:3:",
    );
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            "export function A() { return <b ref={null}>x</b>; }\n",
        )],
        "`ref` in a server component",
        "sp/components/A.tsx:1:",
    );
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            "\"use interactive\";\nimport { useSignal } from \"spacepress/interactive\";\nimport dayjs from \"dayjs\";\nexport function A() { const [n] = useSignal(0); return <b>{n}</b>; }\n",
        )],
        "a \"use interactive\" component can't import \"dayjs\"",
        "sp/components/A.tsx:3:",
    );
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component(
                "export function A() { const [n, setN] = useState(0); return <b onClick={() => { n = 2; }}>{n}</b>; }",
            ),
        )],
        "`n` changes through `setN`",
        "sp/components/A.tsx:3:",
    );
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component(
                "const secret = 1;\nexport function A() { const [n, setN] = useState(0); return <b onClick={() => setN(secret)}>{n}</b>; }",
            ),
        )],
        "`secret` isn't available in the browser",
        "sp/components/A.tsx:4:",
    );
    // A browser global the module shadows is the module's own value, which the browser lacks.
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component(
                "const fetch = 1;\nexport function A() { const [n, setN] = useState(0); return <b onClick={() => setN(fetch)}>{n}</b>; }",
            ),
        )],
        "`fetch` isn't available in the browser",
        "sp/components/A.tsx:4:",
    );
    // `this` has no receiver in client code: refused with a diagnostic, not emitted as an arrow
    // parameter named `this`.
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component(
                "export function A() { const [n, setN] = useState(0); return <b onClick={() => { document.body.addEventListener(\"click\", function () { this.remove(); }); }}>{n}</b>; }",
            ),
        )],
        "`this` isn't supported in client code",
        "sp/components/A.tsx:3:",
    );
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component(
                "export function A() { const [n, setN] = useState(0); return <b onClick={() => { for (var i = 0; i < 2; i++) setTimeout(() => setN(i)); }}>{n}</b>; }",
            ),
        )],
        "`var` isn't supported in client code",
        "sp/components/A.tsx:3:",
    );
    // Page properties can be set; props can't, even inside a loop.
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component(
                "export function A({ xs }: { xs: number[] }) { const [n, setN] = useState(0); return <b onClick={() => { for (let i = 0; i < 2; i++) { document.title = String(i); xs = []; } }}>{n}</b>; }",
            ),
        )],
        "`xs` can't be assigned here",
        "sp/components/A.tsx:3:",
    );
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component("export function A() { const [n, setN] = useState(0); return <b onClick=\"go()\">{n}</b>; }"),
        )],
        "with a string is inline script",
        "sp/components/A.tsx:3:",
    );
    rejects(
        &dir,
        &[
            (
                "sp/components/A.tsx",
                &component("export function Same() { return <b/>; }"),
            ),
            (
                "sp/components/B.tsx",
                &component("export function Same() { return <i/>; }"),
            ),
        ],
        "two \"use client\" components are named `Same`",
        "sp/components/B.tsx:3:",
    );
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component("export function A() { const [n, setN] = useState(0); if (n) { setN(1); } return <b>{n}</b>; }"),
        )],
        "returns its element",
        "sp/components/A.tsx:3:",
    );
    // Reactive lists and conditionals: the item is one keyed element, and each branch is one element.
    let shelf = |markup: &str| {
        component(&format!(
            "export function A() {{ const [xs, setXs] = useState([{{ id: 1, t: \"a\" }}]); return <ul onClick={{() => setXs([])}}>{markup}</ul>; }}"
        ))
    };
    for (markup, refusal) in [
        (
            "{xs.map((x) => <li>{x.t}</li>)}",
            "each item of a reactive list needs a `key`",
        ),
        (
            "{xs.map((x) => <><li key={x.id}/><li/></>)}",
            "each item of a reactive list is one element",
        ),
        (
            "{xs.map((x, i) => <li key={i}/>)}",
            "a reactive list's callback takes one item",
        ),
        (
            "{xs.length > 0 && <><li/><li/></>}",
            "a reactive `&&` renders one element",
        ),
        (
            "{xs.length > 0 && xs.map((x) => <li key={x.id}>{x.t}</li>)}",
            "a reactive `&&` renders one element",
        ),
        (
            "{xs.map((Item) => <li key={Item.id}>{Item.t}</li>)}",
            "must start with a lowercase letter",
        ),
        (
            "{xs.map((row$) => <li key={row$.id}>{row$.t}</li>)}",
            "may only use ASCII letters, digits, and `_`",
        ),
        (
            "{xs.map((spShown) => <li key={spShown.id}>{spShown.t}</li>)}",
            "`spShown` is reserved",
        ),
        (
            "{xs.map((x) => <li key={x.id} {...{ title: x.t }}>{x.t}</li>)}",
            "spreading reactive attributes isn't supported",
        ),
        (
            "{xs.map((x) => <li key={x.id} style={{ ...{ color: x.t } }}>{x.t}</li>)}",
            "spreading reactive styles isn't supported",
        ),
        (
            "{xs.map((x) => <li key={x.id}>{x.t ?? <em>empty</em>}</li>)}",
            "`x` is a reactive list item and can't be evaluated on the server inside a reactive template",
        ),
    ] {
        rejects(
            &dir,
            &[("sp/components/A.tsx", &shelf(markup))],
            refusal,
            "sp/components/A.tsx:3:",
        );
    }
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component(
                "export function A() { const [on] = useState(false); const box = { color: on ? \"red\" : \"blue\" }; return <div style={box} />; }",
            ),
        )],
        "reactive `style` must be an object literal",
        "sp/components/A.tsx:3:",
    );
    // Non-reactive expressions inside a reactive `<template>` (server child components,
    // module helpers called from a reactive callback) are refused at build time instead of
    // crashing PHP with null at render time.
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component(
                "function Badge({ label }: { label: string }) { return <span>{label}</span>; }\nexport function A() { const [xs] = useState([{ id: 1, t: \"a\" }]); return <ul>{xs.map((x) => <li key={x.id}><Badge label={x.t} /></li>)}</ul>; }",
            ),
        )],
        "`x` is a reactive list item and can't be evaluated on the server inside a reactive template",
        "sp/components/A.tsx:4:",
    );
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component(
                "function Badge({ label }: { label: string }) { return <span>{label}</span>; }\nexport function A({ initial }: { initial: { name: string } | null }) { const [user] = useState(initial); return <div>{user && <p><Badge label={user?.name ?? \"\"} /></p>}</div>; }",
            ),
        )],
        "`user` can't be evaluated on the server inside a reactive template",
        "sp/components/A.tsx:4:",
    );
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component(
                "const check = (s: string) => s.length > 0;\nexport function A() { const [xs] = useState([{ id: 1, tags: [\"a\"] }]); return <ul>{xs.map((x) => <li key={x.id}>{x.tags.filter((t) => check(t)).length}</li>)}</ul>; }",
            ),
        )],
        "`check` isn't available in the browser",
        "sp/components/A.tsx:4:",
    );
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component(
                "const C = \"base\";\nexport function A() { const [xs] = useState([{ id: 1, on: true }]); return <ul>{xs.map((x) => <li key={x.id} className={{ [C]: true, active: x.on }}>{x.id}</li>)}</ul>; }",
            ),
        )],
        "computed keys in an object `className` aren't supported",
        "sp/components/A.tsx:4:",
    );
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component(
                "const B = { base: true };\nexport function A() { const [xs] = useState([{ id: 1, on: true }]); return <ul>{xs.map((x) => <li key={x.id} className={{ ...B, active: x.on }}>{x.id}</li>)}</ul>; }",
            ),
        )],
        "spreading into an object `className` isn't supported",
        "sp/components/A.tsx:4:",
    );
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component(
                "const renderRow = (x: { id: number; t: string }) => <li key={x.id}>{x.t}</li>;\nexport function A() { const [xs] = useState([{ id: 1, t: \"a\" }]); return <ul>{xs.map(renderRow)}</ul>; }",
            ),
        )],
        "a list's `map` callback is an arrow written in place",
        "sp/components/A.tsx:4:",
    );
    rejects(
        &dir,
        &[(
            "sp/components/A.tsx",
            &component(
                "import { sharedState } from \"spacepress/react\";\nexport const settings = sharedState({ label: \"hi\" });\nfunction Badge({ label }: { label: string }) { return <span>{label}</span>; }\nexport function A() { const [on] = useState(false); return <div>{on && <p><Badge label={settings.label} /></p>}</div>; }",
            ),
        )],
        "`settings` can't be evaluated on the server inside a reactive template",
        "sp/components/A.tsx:6:",
    );
    // `useLive` / `useQuery`: typed queries from `_generated/api` (no function/await in args, no string kind, no `seed`).
    let live = |body: &str| {
        component(&format!(
            "import {{ useLive }} from \"spacepress/react\";\nimport {{ api }} from \"../_generated/api\";\nexport function A({{ n }}: {{ n: number }}) {{ {body} }}"
        ))
    };
    rejects(
        &dir,
        &[
            (
                "sp/schema.ts",
                "import { table, f } from \"spacepress\";\nexport const notes = table({ title: f.text() }, { access: { read: \"anyone\", create: \"admin\", update: \"admin\", delete: \"admin\" } });\n",
            ),
            (
                "sp/components/A.tsx",
                &live(
                    "const xs = useLive(api.notes.list({ limit: (() => 1) as any })); return <b>{xs.loading ? 1 : 0}</b>;",
                ),
            ),
        ],
        "`useLive` arguments must be synchronous data values",
        "sp/components/A.tsx:5:",
    );
    rejects(
        &dir,
        &[
            (
                "sp/schema.ts",
                "import { table, f } from \"spacepress\";\nexport const notes = table({ title: f.text() }, { access: { read: \"anyone\", create: \"admin\", update: \"admin\", delete: \"admin\" } });\n",
            ),
            (
                "sp/components/A.tsx",
                &live(
                    "const xs = useLive(api.notes.list({ limit: n }), { seed: 1 }); return <b>{xs.loading ? 1 : 0}</b>;",
                ),
            ),
        ],
        "`useLive` options are `{ enabled }`",
        "sp/components/A.tsx:5:",
    );
    rejects(
        &dir,
        &[
            (
                "sp/schema.ts",
                "import { table, f } from \"spacepress\";\nexport const notes = table({ title: f.text() }, { access: { read: \"anyone\", create: \"admin\", update: \"admin\", delete: \"admin\" } });\n",
            ),
            (
                "sp/components/A.tsx",
                &live("const xs = useLive(\"notes\", { limit: n }); return <b>{xs.loading ? 1 : 0}</b>;"),
            ),
        ],
        "`useLive` takes a typed query from `_generated/api`, not a string",
        "sp/components/A.tsx:5:",
    );
    let _ = std::fs::remove_dir_all(dir);
}

/// Forms without JavaScript (rendering.md §4.2), as a browser with scripts off submits them: the
/// form posts form-encoded to its action, the facade answers 303 back to the page with a sealed,
/// read-once flash, and `useFormState` shows the result or the error. The page a form comes back
/// to is never shared, a cross-site post is refused, and a signed-in form carries the REST nonce.
#[test]
fn forms_work_without_javascript() {
    let project = fixture("forms", "serve");
    // The same page at `/join` too: a page that isn't the front page has one address (`/join/`).
    std::fs::create_dir_all(project.join("sp/app/join")).unwrap();
    std::fs::write(
        project.join("sp/app/join/page.tsx"),
        std::fs::read_to_string(project.join("sp/app/page.tsx"))
            .unwrap()
            .replace("\"../server\"", "\"../../server\""),
    )
    .unwrap();
    build(&project);
    // `useFormState(action)` is typed with the action's result.
    let types = root().join("types/spacepress");
    std::fs::write(
        project.join("tsconfig.json"),
        serde_json::json!({
            "compilerOptions": {
                "target": "ES2022", "lib": ["ES2022", "DOM"], "module": "ESNext", "moduleResolution": "bundler",
                "strict": true, "noEmit": true, "types": [], "jsx": "react-jsx", "jsxImportSource": "spacepress",
                "allowImportingTsExtensions": true,
                "paths": {
                    "spacepress": [types.join("index.d.ts")],
                    "spacepress/server": [types.join("server.d.ts")],
                    "spacepress/app": [types.join("app.d.ts")],
                    "spacepress/commerce": [types.join("commerce.d.ts")],
                    "spacepress/admin": [types.join("admin.d.ts")],
                    "spacepress/server/wp": [types.join("server-wp.d.ts")],
                    "spacepress/client": [root().join("packages/client/src/index.d.ts")],
                    "spacepress/react": [root().join("packages/client/src/react.d.ts")],
                    "spacepress/*": [types.join("*.d.ts")],
                },
            },
            "include": ["spacepress.config.ts", "sp", "typed.ts"],
        })
        .to_string(),
    )
    .unwrap();
    std::fs::write(
        project.join("typed.ts"),
        r#"import { useFormState } from "spacepress/app";
import { subscribe } from "./sp/server";
const state = useFormState(subscribe);
export const seats: number | undefined = state.result?.seats;
// @ts-expect-error: the result has no `nope`
export const nope = state.result?.nope;
export const typed: string | undefined = state.values.email ?? state.error?.fields.seats;
// @ts-expect-error: `emial` isn't an input of `subscribe`
export const typo = state.values.emial;
"#,
    )
    .unwrap();
    let tsc = Command::new("tsc")
        .arg("-p")
        .arg(&project)
        .output()
        .expect("tsc is required");
    assert!(tsc.status.success(), "{}", String::from_utf8_lossy(&tsc.stdout));
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/forms.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    // The same site under `/blog`: the form's return carries the home path, and the post comes back
    // to the page once (`/blog/join/`), not to `/blog/blog/join`.
    let sub = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/forms.php"))
        .arg(project.join("sp/dist/wp-content"))
        .arg("/blog")
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        sub.status.success(),
        "{}{}",
        String::from_utf8_lossy(&sub.stdout),
        String::from_utf8_lossy(&sub.stderr)
    );
    assert_eq!(
        serde_json::from_slice::<serde_json::Value>(&sub.stdout).unwrap(),
        serde_json::json!({
            "return": "/blog/join/",
            "location": "/blog/join/?_flash=ID",
            "back": [200, "Subscribed sub@example.test for 1 (weekly: false)"]
        })
    );
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(
        seen["form"],
        serde_json::json!({
            "method": "post",
            "action": "/wp-json/spacepress/v1/actions/subscribe",
            "hidden": [["_sp_return", "hidden", "/?ref=nav"], ["_sp_form", "hidden", "1"]],
            "page cache": "public, max-age=0, s-maxage=300, must-revalidate",
            "undeclared query": "private, no-store, max-age=0",
        }),
        "an anonymous page with a form stays shared and carries no nonce: {seen}"
    );
    assert_eq!(
        seen["success"],
        serde_json::json!({
            "status": 303,
            "location": "/?ref=nav&_flash=ID",
            "cookie flags": ["Max-Age=120", "Path=/", "HttpOnly", "SameSite=Lax"],
            "done": "Subscribed ada@example.test for 3 (weekly: true)",
            "back cache": "private, no-store, max-age=0",
            "cookie cleared": true,
            "again": null,
            "forged": null,
        }),
        "{seen}"
    );
    assert_eq!(seen["go"], serde_json::json!([303, 302, "/other/"]), "{seen}");
    assert_eq!(
        seen["unchecked"],
        serde_json::json!("Subscribed bo@example.test for 1 (weekly: false)")
    );
    assert_eq!(
        seen["invalid"],
        serde_json::json!({
            "status": 303,
            "error": "email must be an email address",
            "field": "email must be an email address",
            "refilled": "not an email",
            "seats refilled": "2",
        }),
        "{seen}"
    );
    // The fields of `<form action>` carry the state themselves: `aria-invalid` on the field the
    // error names, the typed value back where the page doesn't set one (never a password), a checked
    // box checked again, and the form's `data-sp-form-state`. A success leaves the form empty.
    assert_eq!(
        seen["field state"],
        serde_json::json!({
            "initial": { "form": null, "invalid": [], "note": null, "weekly": false, "plan": "free", "password": "" },
            "error": { "form": "error", "invalid": ["email"], "note": "Keep me", "weekly": true, "plan": "pro", "password": "" },
            "success": { "form": "success", "invalid": [], "note": null, "weekly": false, "plan": "free", "password": "" },
        }),
        "{seen}"
    );
    // A form per row for one action: the state comes back on the row that posted (`_sp_form`), with
    // the boxes and the radio choice it sent over the page's default; the other rows keep what is
    // stored. After a success every row shows the stored names.
    let row = |form: &str, name: &str, state: Option<&str>, invalid: Option<&str>, tags: &[&str], size: &[&str]| serde_json::json!({ "state": state, "form": form, "name": name, "invalid": invalid, "tags": tags, "size": size });
    assert_eq!(
        seen["rows"],
        serde_json::json!({
            "initial": [row("1", "Ann", None, None, &[], &["m"]), row("2", "Bo", None, None, &[], &["m"]), row("3", "Cy", None, None, &[], &["m"])],
            "refused": [
                row("1", "Ann", None, None, &[], &["m"]),
                row("2", "x", Some("error"), Some("true"), &["red"], &["s"]),
                row("3", "Cy", None, None, &[], &["m"]),
            ],
            "two boxes": ["red", "blue"],
            "messages": ["name must be two characters or more", null],
            "renamed": [
                "Renamed Bea (blue; m)",
                [row("1", "Ann", None, None, &[], &["m"]), row("2", "Bea", Some("success"), None, &[], &["m"]), row("3", "Cy", None, None, &[], &["m"])],
            ],
        }),
        "{seen}"
    );
    // What was typed into a password field is never sent back to fill the form.
    assert_eq!(
        seen["password"],
        serde_json::json!(["email must be an email address", "", "p-at-example"]),
        "{seen}"
    );
    assert_eq!(seen["handler error"], serde_json::json!("Five seats at most"));
    assert_eq!(seen["not a number"], serde_json::json!("seats must be a finite number"));
    assert_eq!(seen["open redirect"], serde_json::json!(true));
    // A form on a page's other spelling (`/join`) comes back to the page's one address, and the
    // result shows there: the router never moves a request that carries a result.
    assert_eq!(
        seen["other spelling"],
        serde_json::json!(["/join/", "Subscribed b@example.test for 2 (weekly: false)"])
    );
    assert_eq!(seen["flash bare"], serde_json::json!([200, null]));
    assert_eq!(
        seen["cross site"],
        serde_json::json!([303, "A form posts here only from this site's own pages", null])
    );
    assert_eq!(
        seen["json"],
        serde_json::json!([200, 1]),
        "a JSON call to the same URL is unchanged"
    );
    assert_eq!(
        seen["signed out"],
        serde_json::json!(["Sign in to do run members", null])
    );
    let user = seen["signed in"]["user"].as_i64().unwrap();
    assert_eq!(
        seen["signed in"],
        serde_json::json!({
            "nonce": true,
            "page cache": "private, no-store, max-age=0",
            "member": format!("Ann by {user}"),
            "user": user,
        }),
        "{seen}"
    );
    assert_eq!(
        seen["no nonce"],
        serde_json::json!([303, "Sign in to do run members", null]),
        "{seen}"
    );
}

/// The JavaScript submit (rendering.md §4.2), in Chromium on tests/fixtures/forms: a submit swaps
/// the page it comes back to into the router region with no page load, the page with the flash is
/// fetched once, the URL bar ends on the page without `?_flash`, and the form is busy while the post
/// is in flight. A second submit then, a failure after the post was sent, and a `<Link>` click or a
/// `<Live>` update during it never post again or undo each other. Only a router module that can't
/// load falls back to the browser's own post.
#[test]
fn forms_submit_in_place_in_the_browser() {
    require_playwright();
    let project = fixture("forms", "browser");
    build(&project);
    let mut server = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/serve_built.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .env("SP_WP_SCRIPT_DEBUG", "1")
        .stdout(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    let mut line = String::new();
    std::io::BufRead::read_line(&mut std::io::BufReader::new(server.stdout.take().unwrap()), &mut line).unwrap();
    let url = serde_json::from_str::<serde_json::Value>(&line).unwrap_or_else(|_| panic!("serve: {line}"))["url"]
        .as_str()
        .unwrap()
        .to_string();
    let out = Command::new("node")
        .arg(root().join("tests/differential/client/forms-submit.mjs"))
        .arg(&url)
        .output()
        .unwrap();
    let _ = Command::new("kill").arg(server.id().to_string()).output();
    let _ = server.wait();
    let _ = std::fs::remove_dir_all(project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(seen["errors"], serde_json::json!([]), "{seen}");
    assert_eq!(
        seen["linkScroll"],
        serde_json::json!({ "scrolledBefore": true, "after": 0, "marker": "same document", "missingFragment": ["#missing", 0], "selectorFragment": ["#1note", true] }),
        "{seen}"
    );
    assert_eq!(
        seen["prefetch"],
        serde_json::json!([["Form", true], ["Bare template", true]]),
        "{seen}"
    );
    assert_eq!(
        seen["directive"],
        serde_json::json!(["sp/router", "actions.submit"]),
        "{seen}"
    );
    assert_eq!(
        seen["pending"],
        serde_json::json!({ "busy": "true", "disabled": [true] }),
        "{seen}"
    );
    let success = &seen["success"];
    assert_eq!(
        success["done"], "Subscribed ada@example.test for 3 (weekly: true)",
        "{seen}"
    );
    // A second submit while the first was in flight sent nothing.
    assert_eq!(
        success["posts"],
        serde_json::json!(["/wp-json/spacepress/v1/actions/subscribe"]),
        "{seen}"
    );
    // The same document: the window marker survives and no navigation entry was added.
    assert_eq!(
        (&success["marker"], &success["navigations"]),
        (&serde_json::json!("same document"), &serde_json::json!(1)),
        "{seen}"
    );
    // The page with the flash is fetched once (fetch following the 303), and the URL bar and the
    // history entry are the page's, replaced, without the marker.
    assert_eq!(success["requests"].as_array().map(Vec::len), Some(1), "{seen}");
    assert!(
        success["requests"][0]
            .as_str()
            .unwrap()
            .starts_with("GET /?ref=nav&_flash="),
        "{seen}"
    );
    assert_eq!(
        (&success["url"], &success["historyAdded"]),
        (&serde_json::json!("/?ref=nav"), &serde_json::json!(0)),
        "{seen}"
    );
    assert_eq!(
        success["afterPending"],
        serde_json::json!({ "busy": null, "disabled": [false] }),
        "{seen}"
    );
    assert_eq!(
        (&success["scrollKept"], &success["focus"]),
        (&serde_json::json!(true), &serde_json::json!("BUTTON")),
        "{seen}"
    );
    // After a success the form is empty again, typed text and the checked box included.
    assert_eq!(
        success["reset"],
        serde_json::json!({ "state": "success", "email": "", "note": "", "weekly": false }),
        "{seen}"
    );
    // A refusal: the error and what was typed, in place, the same way.
    let refused = &seen["refused"];
    assert_eq!(
        (
            &refused["error"],
            &refused["code"],
            &refused["done"],
            &refused["email"],
            &refused["marker"],
            &refused["url"]
        ),
        (
            &serde_json::json!("Five seats at most"),
            &serde_json::json!("too_many"),
            &serde_json::json!(false),
            &serde_json::json!("grace@example.test"),
            &serde_json::json!("same document"),
            &serde_json::json!("/?ref=nav")
        ),
        "{seen}"
    );
    assert_eq!(refused["requests"].as_array().map(Vec::len), Some(1), "{seen}");
    assert_eq!(refused["kept"], serde_json::json!(["error", "Kept note"]), "{seen}");
    // A form per row filled from what is stored: a `<Live>` update keeps a refused row's refill and
    // text typed in another row, and after a success the row shows the stored name.
    assert_eq!(
        seen["rows"],
        serde_json::json!({
            "firstName": "Mine",
            "afterLive": { "name": "x", "red": true, "invalid": "true" },
            "typing": "Typing here",
            "renamed": "Renamed Renamed row (red; m)",
            "after": { "state": "success", "name": "Renamed row", "red": false, "size": "m" },
        }),
        "{seen}"
    );
    // The pressed button's value is the input, from inside the form and from a `form="vote"` button
    // outside it, which is disabled and marked while pending; a button the page disabled stays so.
    assert_eq!(
        seen["buttons"],
        serde_json::json!({ "maybe": "Voted maybe", "no": "Voted no", "outsidePending": [true, true], "yesPending": false, "after": [false, false] }),
        "{seen}"
    );
    // A 500 after the action ran, and a dropped connection: an error in the form, one post each.
    assert_eq!(
        seen["failed"],
        serde_json::json!({
            "posts": ["/wp-json/spacepress/v1/actions/subscribe"],
            "message": ["alert", true],
            "afterPending": { "busy": null, "disabled": [false] },
            "marker": "same document",
        }),
        "{seen}"
    );
    assert_eq!(
        seen["dropped"],
        serde_json::json!({ "posts": ["/wp-json/spacepress/v1/actions/subscribe"], "message": true, "marker": "same document" }),
        "{seen}"
    );
    // A `<Link>` click during a submit: the linked page stays; the late answer isn't rendered.
    assert_eq!(
        seen["link"],
        // `<Link href="/other">` is written at the page's one address.
        serde_json::json!({ "url": "/other/", "other": true, "voted": false, "marker": "same document" }),
        "{seen}"
    );
    // A `<Live>` update during a submit waits for it: the page that comes back has both entries,
    // and no pending marker from the copy the update would have used.
    assert_eq!(
        seen["live"],
        serde_json::json!({
            "write": 201,
            "whileHeld": [],
            "heldBusy": "true",
            "signed": "Signed Mine",
            "entries": ["Theirs", "Mine"],
            "afterPending": { "busy": null, "disabled": [false] },
        }),
        "{seen}"
    );
    assert_eq!(seen["ranOnce"], serde_json::json!({ "posts": 1, "rows": 1 }), "{seen}");
    // A `<Link>` to a page slower than the post: the post's answer isn't rendered while the link's
    // page loads, and the navigation the click started finishes.
    assert_eq!(
        seen["slowLink"],
        serde_json::json!({ "beforeLink": { "url": "/?ref=nav", "voted": false }, "url": "/other/", "other": true, "marker": "same document" }),
        "{seen}"
    );
    // Two forms at once, the older answer last: the newer page stays, and the older form says so.
    assert_eq!(
        seen["overtaken"],
        serde_json::json!({ "done": "Subscribed two@example.test for 2 (weekly: false)", "voted": false, "message": 1 }),
        "{seen}"
    );
    // A FormData that ignores the submitter: the pressed button's value is sent, once.
    assert_eq!(
        seen["oldFormData"],
        serde_json::json!({ "voted": "Voted maybe", "choices": [["maybe"]] }),
        "{seen}"
    );
    // A button the page it comes back to renders disabled stays disabled; the page's status
    // message is announced politely, outside the router region.
    assert_eq!(
        seen["serverDisabled"],
        serde_json::json!({ "disabled": true, "marked": false }),
        "{seen}"
    );
    assert_eq!(
        seen["announced"],
        serde_json::json!(["polite", "The poll is closed.", true]),
        "{seen}"
    );
    // The page the action comes back to is a 404 now: shown in place, with no error message.
    let gone = &seen["gone"];
    assert_eq!(
        (&gone["missing"], &gone["error"], &gone["marker"]),
        (
            &serde_json::json!("No such entry"),
            &serde_json::json!(false),
            &serde_json::json!("same document")
        ),
        "{seen}"
    );
    assert!(gone["url"].as_str().unwrap_or("").starts_with("/entries/"), "{seen}");
    // A `<Live>` update doesn't copy the error message; the next submit removes it.
    assert_eq!(
        seen["errorBox"],
        serde_json::json!({ "afterLive": 1, "afterSubmit": 0 }),
        "{seen}"
    );
    // A region answer newer than the submit's page: after the swap the region still has it.
    assert_eq!(
        seen["newerRegion"],
        serde_json::json!({ "before": true, "newer": true }),
        "{seen}"
    );
    // The router module can't load: the browser posts the form itself, nothing sent before; the
    // address bar loses `?_flash` when the page's module runs.
    assert_eq!(
        seen["fallback"],
        serde_json::json!({ "done": "Subscribed lin@example.test for 2 (weekly: false)", "marker": null, "url": "/?ref=nav" }),
        "{seen}"
    );
    // A submit returning to `/` updates the document cleanly with its flash message.
    assert_eq!(
        seen["otherTemplate"],
        serde_json::json!({ "from": "document", "to": "document", "voted": "Voted bare", "regions": 1, "url": "/" }),
        "{seen}"
    );
    // A stale answer is dropped after a `<Link>` navigation or a newer submit (#537).
    assert_eq!(
        seen["otherTemplateStaleLink"],
        serde_json::json!({ "url": "/other/", "other": true, "template": "document", "marker": "same document" }),
        "{seen}"
    );
    assert_eq!(
        seen["otherTemplateOvertaken"],
        serde_json::json!({ "url": "/?ref=nav", "done": "Subscribed three@example.test for 1 (weekly: false)", "template": "document", "marker": "same document", "message": 1 }),
        "{seen}"
    );
}

/// `<Comments for={item} />` and the policy behind it (docs/decisions/2026-11-14-comments.md), with
/// comments arriving all three ways: the component's form with JavaScript off, the facade's
/// `POST /comments`, and core's `wp-comments-post.php`. Each gets the same answer from the one
/// enforcement point on core's hooks, whatever the Discussion settings say.
#[test]
fn comments_follow_the_kind_policy_on_every_path() {
    let project = fixture("comments", "serve");
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/comments.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    // Signed out: the approved thread and a sign-in link, no form; the page stays shared.
    assert_eq!(
        seen["signed out"],
        serde_json::json!({
            "status": 200, "thread": ["SpacePress!"], "forms": 0, "sign in": "Sign in to comment",
            "cache": "public, max-age=0, s-maxage=300, must-revalidate",
        }),
        "{seen}"
    );
    // ...and every path refuses a signed-out comment, saving nothing.
    assert_eq!(
        seen["signed out posts"],
        serde_json::json!({ "facade": 401, "form": [303, "Sorry, you must be logged in to comment."], "core": 401, "saved": 0 }),
        "{seen}"
    );
    // A first-time commenter's comment is held and shown only to them, with the form's notice.
    assert_eq!(
        seen["first comment"],
        serde_json::json!({
            "status": 303, "stored": "unapproved", "notice": "Your comment is awaiting moderation.",
            "ann sees": ["SpacePress!", "Hello from Ann (held)"], "others see": ["SpacePress!"], "bo sees": ["SpacePress!"],
            "page cache": "private, no-store, max-age=0", "nonce": true,
        }),
        "{seen}"
    );
    // After one of theirs is approved, the next is approved at once, even with the site's
    // "hold every comment" setting on; a first-timer through core's handler is held.
    assert_eq!(seen["second comment"], serde_json::json!([201, "approved"]), "{seen}");
    assert_eq!(seen["core path"], serde_json::json!([302, "unapproved"]), "{seen}");
    // Threaded to depth 3: a fourth level is refused on every path (never flattened), and the page
    // offers no reply form under a depth-3 comment.
    let depth = &seen["depth"];
    assert_eq!(
        (&depth["form"], &depth["facade"], &depth["core"], &depth["saved"]),
        (
            &serde_json::json!("Replies go 3 levels deep here."),
            &serde_json::json!(400),
            &serde_json::json!(400),
            &serde_json::json!(0)
        ),
        "{seen}"
    );
    assert_eq!(
        depth["thread"],
        serde_json::json!([
            "SpacePress!",
            ">depth two",
            ">>depth three",
            "Hello from Ann",
            "Ann again"
        ])
    );
    assert!(
        !depth["reply forms on"]
            .as_array()
            .unwrap()
            .contains(&depth["depth three id"]),
        "{seen}"
    );
    // A draft's thread isn't readable by a visitor who can't read the draft, nor commentable.
    assert_eq!(
        seen["draft"],
        serde_json::json!({ "page": 404, "page shows": false, "list": 403, "post": 403 }),
        "{seen}"
    );
    // An authored policy (`comments: { guests: true, moderation: "none", threaded: false,
    // closeAfterDays: 30 }`): a signed-out visitor comments through the facade and core's handler,
    // approved at once; a reply on a flat thread is refused; an item published 40 days ago is closed.
    assert_eq!(
        seen["authored policy"],
        serde_json::json!({ "guest facade": [201, "approved"], "guest core": [302, "approved"], "reply": 400, "closed": 403 }),
        "{seen}"
    );
    // A guest without a name or a valid email is refused on every path, with the Discussion
    // setting `require_name_email` off: the policy decides.
    assert_eq!(
        seen["guest identity"],
        serde_json::json!({ "facade": 400, "core": 400, "form": [303, "Please fill the required fields (name, email)."], "saved": 0 }),
        "{seen}"
    );
    assert_eq!(seen["memo"], 403, "a kind without comments takes none: {seen}");
    // A cached page at another address that rendered the note's thread is purged too.
    assert_eq!(
        seen["featured cache"], "public, max-age=0, s-maxage=300, must-revalidate",
        "{seen}"
    );
    assert_eq!(seen["featured purged"], serde_json::json!([true, true]), "{seen}");
    // The page cache: a comment event that changes what visitors see of the thread purges the
    // item's URL (its one address), its twin and its comments feed; a held or spam submission purges
    // nothing.
    let note = serde_json::json!(["/notes/open-note/", "/notes/open-note.md", "/notes/open-note/feed/"]);
    let none = serde_json::json!([]);
    for (event, want) in [
        ("held", &none),
        ("spam", &none),
        ("approved", &note),
        ("edited", &note),
        ("unapproved", &note),
        ("edited while held", &none),
        ("approved again", &note),
        ("deleted", &note),
        ("approved then spammed", &note),
        ("approved then trashed", &note),
        ("edited and approved at once", &note),
        ("approved on insert", &note),
    ] {
        assert_eq!(&seen["purges"][event], want, "{event}: {seen}");
    }
}

/// `<Search>` and `<SearchResults>` (docs/decisions/2026-11-14-search.md) on WordPress, fetched as a
/// browser without JavaScript would: the bare form is cacheable; a page that searched is private,
/// `noindex`, and recorded nowhere; results are what the visitor may read, linked to their kinds'
/// URLs, paged by `<Pagination>`'s parameter, and grouped per kind site-wide.
#[test]
fn search_pages_answer_as_the_visitor() {
    let project = fixture("search", "serve");
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/search_pages.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value =
        serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)));
    use serde_json::json;
    let shared = "public, max-age=0, s-maxage=300, must-revalidate";
    let private = "private, no-store, max-age=0";
    // The bare form: a GET to the action, cacheable and indexable.
    assert_eq!(
        seen["form"],
        json!({ "method": "get", "action": "/find", "cache": shared, "robots": null }),
        "{seen}"
    );
    // No query (or only spaces): no read, no "no results", still shared.
    for key in ["empty", "blank q"] {
        assert_eq!(seen[key]["status"], 200, "{key}: {seen}");
        assert_eq!(seen[key]["cache"], shared, "{key}: {seen}");
        assert_eq!(seen[key]["count"], json!(null), "{key}: {seen}");
        assert_eq!(seen[key]["robots meta"], false, "{key}: {seen}");
    }
    assert_eq!(seen["blank q"]["input"], json!(["q", "200", ""]), "{seen}");
    // Site-wide: notes and guides (memos has no URL), two per kind, a link to the rest of notes.
    let site = &seen["site"];
    assert_eq!(
        (
            &site["status"],
            &site["cache"],
            &site["robots header"],
            &site["robots meta"]
        ),
        (&json!(200), &json!(private), &json!("noindex"), &json!(true)),
        "{seen}"
    );
    assert_eq!(site["count"], "4 results", "{seen}");
    assert_eq!(site["groups"], json!(["Notes", "Guides"]), "{seen}");
    assert_eq!(
        site["results"],
        json!([
            "Tea ceremony /notes/tea-ceremony/",
            "Tea gardens /notes/tea-gardens/",
            "Tea guide /guides/tea-guide/"
        ]),
        "{seen}"
    );
    assert_eq!(site["more"], json!(["/find/?q=tea&kind=notes"]), "{seen}");
    assert_eq!(site["input"], json!(["q", "200", "tea"]), "{seen}");
    // One kind, paged by `page`, links keeping `q`; the draft and the hidden-field match never count.
    assert_eq!(seen["one kind"]["count"], "3 results", "{seen}");
    assert_eq!(seen["one kind"]["results"].as_array().unwrap().len(), 2, "{seen}");
    assert_eq!(
        seen["one kind"]["pages"],
        json!(["2 q=tea&page=2", "Next q=tea&page=2"]),
        "{seen}"
    );
    assert_eq!(
        seen["page two"]["results"],
        json!(["Tea history /notes/tea-history/"]),
        "{seen}"
    );
    assert_eq!(
        seen["page two"]["pages"],
        json!(["Previous q=tea", "1 q=tea"]),
        "{seen}"
    );
    assert_eq!(seen["hidden field"]["count"], "No results.", "{seen}");
    assert_eq!(seen["hidden field"]["results"], json!([]), "{seen}");
    // `kind=` narrows the site-wide page; a kind it doesn't cover, or no kind at all, finds nothing.
    assert_eq!(seen["narrowed"]["count"], "3 results", "{seen}");
    assert_eq!(seen["narrowed"]["groups"], json!([]), "{seen}");
    assert_eq!(
        seen["narrowed"]["pages"],
        json!(["2 q=tea&kind=notes&page=2", "Next q=tea&kind=notes&page=2"]),
        "{seen}"
    );
    for key in ["narrowed to memos", "narrowed to nothing"] {
        assert_eq!(
            (&seen[key]["status"], &seen[key]["count"]),
            (&json!(200), &json!("No results.")),
            "{key}: {seen}"
        );
    }
    // Longer than the input allows: a plain message, never an error page.
    assert_eq!(seen["too long"]["status"], 200, "{seen}");
    assert_eq!(
        seen["too long"]["too long"], "Searches are at most 200 characters.",
        "{seen}"
    );
    // Every search above, and three more: nothing in the page cache's read index.
    assert_eq!(seen["recorded"], 0, "{seen}");
    // A signed-in editor finds the draft and the hidden-field match, in a private response.
    assert_eq!(seen["editor"]["cache"], private, "{seen}");
    assert_eq!(seen["editor"]["count"], "4 results", "{seen}");
    // Results come in the order the notes were made: the draft is the last of the four.
    assert_eq!(
        (&seen["editor"]["results"], &seen["editor page two"]),
        (
            &json!(["Tea ceremony /notes/tea-ceremony/", "Tea gardens /notes/tea-gardens/"]),
            &json!([
                "Tea history /notes/tea-history/",
                "Draft about tea /notes/draft-about-tea/"
            ])
        ),
        "{seen}"
    );
    assert_eq!(
        seen["editor hidden"],
        json!(["Plain note /notes/plain-note/"]),
        "{seen}"
    );
}

#[test]
fn search_fields_accept_plain_columns_and_reject_callbacks() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path().join("search");
    let page = (
        "sp/app/page.tsx",
        "import { notes } from \"../schema\";\nexport const search = { q: notes.title };\nexport default function Page({ search }) { return <p>{search.q}</p>; }\n",
    );
    let schema = |field: &str| {
        format!("import {{ f, table }} from \"spacepress\";\nexport const notes = table({{ title: {field} }});\n")
    };
    for field in ["f.text().validate(() => true)", "f.text().default(() => \"tea\")"] {
        rejects(
            &project,
            &[("sp/schema.ts", &schema(field)), page],
            "search field `q` cannot use a validator or a default callback",
            "sp/app/page.tsx:2:",
        );
    }
    std::fs::write(project.join("sp/schema.ts"), schema("f.text().default(\"tea\")")).unwrap();
    build(&project);
}

/// `<SearchResults kind>` names a kind with a url, literally; `<Search action>` is a literal path on
/// this site. Anything else is a build error at the prop, with the fix.
#[test]
fn refuses_search_it_cannot_link() {
    let dir = std::env::temp_dir().join(format!("spacepress-search-reject-{}", std::process::id()));
    let schema = (
        "sp/schema.ts",
        "import { collection, f } from \"spacepress\";\nexport const memos = collection({ title: f.text() }, { title: \"title\", access: { read: \"anyone\", create: \"editor\", update: \"editor\", delete: \"editor\" } });\n",
    );
    let page = |body: &str| {
        format!(
            "import {{ Search, SearchResults }} from \"spacepress/app\";\nexport default function P() {{\n  return {body};\n}}\n"
        )
    };
    rejects(
        &dir,
        &[
            schema,
            ("sp/app/page.tsx", &page("<SearchResults kind=\"memos\" q=\"x\" />")),
        ],
        "`memos` has no url for a result to link to",
        "sp/app/page.tsx:3:",
    );
    rejects(
        &dir,
        &[
            schema,
            ("sp/app/page.tsx", &page("<SearchResults kind=\"nope\" q=\"x\" />")),
        ],
        "there is no kind `nope` to search",
        "sp/app/page.tsx:3:",
    );
    rejects(
        &dir,
        &[
            schema,
            (
                "sp/app/page.tsx",
                &page("<Search action=\"https://elsewhere.example/\" />"),
            ),
        ],
        "`<Search action>` is a path on this site",
        "sp/app/page.tsx:3:",
    );
    let _ = std::fs::remove_dir_all(&dir);
}

/// `<CollectionLoop>` and the feeds of kinds with a permalink
/// (docs/decisions/2026-12-11-collection-loop.md), on WordPress: the loop is core's Query Loop
/// over the rows the kind's own read gives the visitor, a taxonomy's permalink narrows it to the
/// term, its pages are `?page=N`, one write purges every page and feed that lists the kind, and
/// WordPress's own feeds answer below each permalink with the kind's date, description and terms.
#[test]
fn collection_loops_and_feeds_answer_as_the_visitor() {
    let project = fixture("collection-loop", "serve");
    // The fixture type-checks, and a paged loop declares `?page=N` on the page that renders it,
    // whether the loop is written in the page or in a component the page imports (`/`).
    let checked = first().args(["check", "--json"]).arg(&project).output().unwrap();
    assert!(
        checked.status.success(),
        "{}{}",
        String::from_utf8_lossy(&checked.stdout),
        String::from_utf8_lossy(&checked.stderr)
    );
    let report: serde_json::Value = serde_json::from_slice(&checked.stdout).unwrap();
    let search = |id: &str| {
        report["routePlan"]
            .as_array()
            .and_then(|routes| routes.iter().find(|route| route["id"] == id))
            .map(|route| route["plan"]["search"].clone())
            .unwrap_or_else(|| panic!("{id}: {report}"))
    };
    assert_eq!(search("whats-new"), serde_json::json!(["page"]), "{report}");
    assert_eq!(search("/"), serde_json::json!(["page"]), "{report}");
    assert_eq!(search("paged"), serde_json::json!(["page"]), "{report}");
    assert_eq!(search("nested"), serde_json::json!(["page"]), "{report}");
    assert_eq!(search("whats-new/teams/[slug]"), serde_json::json!([]), "{report}");
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/collection_loop.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value =
        serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)));
    use serde_json::json;
    let shared = "public, max-age=0, s-maxage=300, must-revalidate";
    let private = "private, no-store, max-age=0";
    let base = seen["index"]["pages"][0]
        .as_str()
        .and_then(|link| link.strip_prefix("2 "))
        .and_then(|link| link.strip_suffix("/whats-new/?page=2"))
        .unwrap_or_else(|| panic!("{seen}"))
        .to_string();
    let at = |link: &str| format!("{base}{link}");

    // The index: newest day first, then by position. The embargoed item (the kind's read rule) and
    // the draft never show. Core's own loop markup wraps each item, and a plugin's `post_class`
    // filter saw every post.
    let index = &seen["index"];
    assert_eq!(
        (&index["status"], &index["cache"]),
        (&json!(200), &json!(shared)),
        "{seen}"
    );
    assert_eq!(index["titles"], json!(["Charlie", "Bravo"]), "{seen}");
    assert_eq!(index["items"], json!(["charlie 0/2", "bravo 1/2"]), "{seen}");
    assert_eq!(index["dates"], json!(["2026-12-03", "2026-12-03"]), "{seen}");
    // Loaded terms reach both the item and items array under the visitor's read rules.
    assert_eq!(index["tags"], json!(["API", "CLI"]), "{seen}");
    // A required id points at an embargoed row and the optional gallery was never set.
    assert_eq!(seen["where"]["linked"], json!(["Hidden / Unset"]));
    assert_eq!(seen["where"]["teams"], json!([]));
    assert_eq!(seen["where"]["denied"], json!(["No teams"]));
    assert_eq!(seen["editor teams"], json!(["Core"]), "{seen}");
    assert_eq!(
        index["types"],
        json!(["wp-block-post type-sp_changes seen-by-plugin"]),
        "{seen}"
    );
    assert_eq!(
        index["classes"],
        json!(["wp-block-query spacepress-collection-loop changes is-layout-flow wp-block-query-is-layout-flow"]),
        "{seen}"
    );
    // A field only editors read is absent from a visitor's item.
    assert_eq!(index["internal"], json!([]), "{seen}");
    // Core's wrappers name no term: an item's terms are fields with read rules, the editors'
    // taxonomy among them, and the page's own function shows what the visitor may read.
    for page in ["index", "page two", "tag", "where", "editor"] {
        assert_eq!(seen[page]["terms"], json!([]), "{page}: {seen}");
    }
    // A plugin that adds the embargoed post to the loop's query: WordPress's loop still has the two
    // items the kind's read selected, and no wrapper for the third.
    assert_eq!(seen["widened"], json!([["Charlie", "Bravo"], 2, false]), "{seen}");
    // Paged by `page`, `<Pagination>`'s parameter; the second page is shared like the first.
    assert_eq!(
        index["pages"],
        json!([
            format!("2 {}", at("/whats-new/?page=2")),
            format!("Next {}", at("/whats-new/?page=2"))
        ]),
        "{seen}"
    );
    let second = &seen["page two"];
    assert_eq!(
        (&second["status"], &second["cache"]),
        (&json!(200), &json!(shared)),
        "{seen}"
    );
    assert_eq!(second["titles"], json!(["Delta", "Alpha"]), "{seen}");
    assert_eq!(
        second["pages"],
        json!([
            format!("Previous {}", at("/whats-new/")),
            format!("1 {}", at("/whats-new/"))
        ]),
        "{seen}"
    );

    // A page at the taxonomy's permalink: the app's page, WordPress's term archive as the request
    // (`tax-sp_tags` on the body), and the loop lists the term in the URL without a `where`.
    // `inherit={false}` on the same page lists every item.
    let tag = &seen["tag"];
    assert_eq!((&tag["status"], &tag["cache"]), (&json!(200), &json!(shared)), "{seen}");
    assert_eq!(
        tag["body"],
        json!(["tax-sp_tags", "term-cli", "spacepress-app"]),
        "{seen}"
    );
    assert_eq!(tag["titles"], json!(["Bravo", "Delta", "Alpha"]), "{seen}");
    assert_eq!(tag["others"], json!(["Alpha", "Delta", "Bravo", "Charlie"]), "{seen}");
    assert_eq!(seen["other tag"]["titles"], json!(["Charlie", "Delta"]), "{seen}");
    // A term with no items is an empty page; a term that doesn't exist is a 404.
    assert_eq!(
        (&seen["empty tag"]["status"], &seen["empty tag"]["titles"]),
        (&json!(200), &json!([])),
        "{seen}"
    );
    assert_eq!(tag["empty"], json!([]));
    assert_eq!(seen["empty tag"]["empty"], json!(["No changes for this tag."]));
    assert!(
        seen["empty tag"]["feeds"]
            .as_array()
            .unwrap()
            .contains(&json!("/whats-new/tags/unused/feed/"))
    );
    assert_eq!(seen["missing tag"], 404, "{seen}");
    // A taxonomy only editors read: its permalink is a visitor's 404 although the loop on that page
    // lists every item (`inherit={false}`). An editor gets the page, and a term that doesn't exist
    // is their 404 too. A feed is a visitor's, so the page links none for the term.
    assert_eq!(seen["hidden term"], 404, "{seen}");
    assert_eq!(
        seen["editor team"],
        json!([200, 6, ["/blog/feed/rss2/", "/comments/feed/", "/whats-new/feed/rss2/"]]),
        "{seen}"
    );
    assert_eq!(seen["no team"], 404, "{seen}");
    // An item that calls `notFound()`: the app's 404. The feed its first loop asked to link is not
    // the 404 page's, and core's loop left no block context behind for later blocks.
    assert_eq!(
        seen["broken"],
        json!([404, ["/blog/feed/rss2/", "/comments/feed/"], "[]"]),
        "{seen}"
    );
    assert_eq!(index["context"], "[]", "{seen}");
    // A Live region's refresh of `?page=3` at the term's permalink: the term's third item by title
    // (the third of every item is Charlie).
    assert_eq!(seen["live"], json!(["Delta"]), "{seen}");
    // A page past the last one is the last one, for the loop and for the links under it.
    let past = &seen["past the end"];
    assert_eq!(
        (&past["status"], &past["titles"], &past["current"]),
        (&json!(200), &json!(["Delta", "Alpha"]), &json!("2")),
        "{seen}"
    );
    // A page that declares `page` itself: the loop is on the page the page shows, for a default
    // (`f.integer().default(2)`), for `?page=02`, and for `?page=1`.
    assert_eq!(seen["declared"], json!(["2", ["Bravo"], "2"]), "{seen}");
    assert_eq!(seen["declared 02"], json!(["2", ["Bravo"], "2"]), "{seen}");
    assert_eq!(seen["declared 1"], json!(["1", ["Alpha"], "1"]), "{seen}");
    // There `/paged/` is page two, so "Previous" and "1" name page one, and following them shows
    // it, with its own link on to page two.
    assert_eq!(
        seen["declared links"],
        json!([
            ["Previous /paged/?page=1", "1 /paged/?page=1"],
            "1",
            ["Alpha"],
            ["2 /paged/?page=2"]
        ]),
        "{seen}"
    );
    // A Live region's refresh of that page: the declared default, and a page the URL names.
    assert_eq!(seen["live declared"], json!([["Bravo"], ["Alpha"]]), "{seen}");
    // Without a declared `page`, `?page=02` is page two, as a typed integer reads it.
    assert_eq!(seen["page 02"], json!(["Delta", "Alpha"]), "{seen}");
    // A plugin that sets the loop's limit to one and skips a post: still the page the read
    // selected. On the block's own filter the loop's query is untouched and finds both posts
    // itself; on every query (`showposts`, which core reads before `posts_per_page`) it finds one
    // and the other is read by its id.
    assert_eq!(
        seen["limited"],
        json!([["Charlie", "Bravo"], "2", ["Charlie", "Bravo"], "1"]),
        "{seen}"
    );
    // A plugin that takes a selected post out of what the query found: the loop and the feed
    // still hold it, in its place.
    assert_eq!(
        seen["dropped"],
        json!([["Charlie", "Bravo"], ["Charlie", "Bravo", "Delta"]]),
        "{seen}"
    );
    // A loop inside no other loop sets no template tags up itself: the term page's three loops
    // each end with core's one reset to the main query's post.
    assert_eq!(seen["top level"], 3, "{seen}");
    // A theme that asks, inside an item, for the wrapper's classes of a post the loop doesn't hold
    // gets that post's term classes.
    assert_eq!(
        seen["other classes"],
        json!(["wp-block-post", "post-N", "sp_tags-cli"]),
        "{seen}"
    );
    // A loop inside another loop's item: each outer item is wrapped as its own post, holds the
    // inner loop's one public note, and is the post WordPress's template tags are on after it.
    assert_eq!(
        seen["nested"],
        json!([["Alpha", true, 1, true], ["Bravo", true, 1, true]]),
        "{seen}"
    );
    // A theme's own `get_post_class()` inside an item is the theme's: it keeps the term classes
    // the loop's wrappers leave out.
    assert_eq!(index["theme"], json!(["sp_tags-api", "sp_tags-cli"]), "{seen}");
    // An explicit `where` is `db.changes.list()`'s: the CLI items at position 0.
    assert_eq!(seen["where"]["titles"], json!(["Delta", "Alpha"]), "{seen}");

    // Head links: a page that lists a kind links the kind's feed, a term's page the term's feed
    // too, an item's page its kind's. WordPress's posts feed, below `/blog/`, is on every page.
    assert_eq!(
        index["feeds"],
        json!(["/blog/feed/rss2/", "/comments/feed/", "/whats-new/feed/rss2/"]),
        "{seen}"
    );
    assert_eq!(
        tag["feeds"],
        json!([
            "/blog/feed/rss2/",
            "/comments/feed/",
            "/whats-new/tags/cli/feed/",
            "/whats-new/feed/rss2/"
        ]),
        "{seen}"
    );
    assert_eq!(
        seen["item"],
        json!([
            200,
            ["single-sp_changes", "spacepress-app"],
            ["/blog/feed/rss2/", "/comments/feed/", "/whats-new/feed/rss2/"]
        ]),
        "{seen}"
    );
    // A role for a read rule: the draft is hidden as `list()` hides it. `feed: false` links no feed.
    assert_eq!(seen["home"]["titles"], json!(["Public note"]), "{seen}");
    assert_eq!(
        seen["home"]["feeds"],
        json!(["/blog/feed/rss2/", "/comments/feed/"]),
        "{seen}"
    );

    // A signed-in editor at the same URLs: the embargoed item, the draft and the editors' field,
    // in a response that is never shared.
    let editor = &seen["editor"];
    assert_eq!(editor["cache"], private, "{seen}");
    assert_eq!(editor["titles"], json!(["Foxtrot", "Echo"]), "{seen}");
    assert_eq!(seen["editor page two"]["titles"], json!(["Charlie", "Bravo"]), "{seen}");
    assert_eq!(
        seen["editor page two"]["internal"],
        json!(["staff-only-note"]),
        "{seen}"
    );
    assert_eq!(seen["editor home"], json!(["Draft note", "Public note"]), "{seen}");

    // The kind's feed, below its permalink: its three newest items by the kind's own date (`size`),
    // each dated by that field, described by the description field as text, and listing its terms.
    let feed = &seen["kind feed"];
    assert_eq!(
        (&feed["status"], &feed["type"], &feed["self"]),
        (&json!(200), &json!("application/rss+xml"), &json!("/whats-new/feed/")),
        "{seen}"
    );
    assert_eq!(feed["title"], "Changes \u{2013} SpacePress test site", "{seen}");
    assert_eq!(
        feed["items"],
        json!([
            { "title": "Charlie", "link": "/whats-new/charlie/", "pubDate": "Thu, 03 Dec 2026 00:00:00 +0000", "description": "", "categories": ["API"] },
            { "title": "Bravo", "link": "/whats-new/bravo/", "pubDate": "Thu, 03 Dec 2026 00:00:00 +0000", "description": "Bravo ships &#38; more", "categories": ["CLI"] },
            { "title": "Delta", "link": "/whats-new/delta/", "pubDate": "Wed, 02 Dec 2026 00:00:00 +0000", "description": "", "categories": ["CLI", "API"] }
        ]),
        "{seen}"
    );
    // The content field only editors read is in no part of the feed.
    assert_eq!(seen["feed leaks"], false, "{seen}");
    // `/feed/atom/` is the Atom feed; a bare `/atom/` stays an item's address (no item: 404).
    assert_eq!(
        seen["kind atom"],
        json!(["feed", "http://www.w3.org/2005/Atom", 3]),
        "{seen}"
    );
    // A feed has one address: the spelling without the slash goes there.
    assert_eq!(seen["bare feed"], json!([301, "/whats-new/feed/"]), "{seen}");
    assert_eq!(seen["bare type"], 404, "{seen}");
    assert_eq!(seen["second page"], json!(["Alpha"]), "{seen}");
    // A feed is one document for everyone: an editor's cookie adds nothing to it.
    assert_eq!(seen["editor feed"], json!(["Charlie", "Bravo", "Delta"]), "{seen}");
    // A term's feed, at the address core links: that term's items only.
    let term = &seen["term feed"];
    assert_eq!(
        (&term["status"], &term["self"]),
        (&json!(200), &json!("/whats-new/tags/cli/feed/")),
        "{seen}"
    );
    assert_eq!(
        term["items"]
            .as_array()
            .unwrap()
            .iter()
            .map(|i| &i["title"])
            .collect::<Vec<_>>(),
        ["Bravo", "Delta", "Alpha"],
        "{seen}"
    );
    assert_eq!(
        (&seen["empty feed"]["status"], &seen["empty feed"]["items"]),
        (&json!(200), &json!([])),
        "{seen}"
    );
    assert_eq!(seen["missing feed"], 404, "{seen}");
    assert_eq!(seen["no feed"], 404, "{seen}");
    // No feed at all: past the last page that is read, a kind with `feed: false` at core's own
    // address, and a term only editors read, whoever asks.
    // Core reads `-21` as page 21.
    assert_eq!(seen["far page"], json!([404, 404]), "{seen}");
    // A page a plugin's query hook set after the request was read is a page like any other: the
    // second lists the fourth item, and the third, past the feed's last, is a 404.
    assert_eq!(seen["moved page"], json!([["Alpha"], 404]), "{seen}");
    // Nor is there a page past the feed's own last one.
    assert_eq!(seen["missing page"], 404, "{seen}");
    // A plugin that adds a post to the feed's query: the kind's feed and a term's feed still list
    // what the kind's read selected, at the kind's size. A search omits a public note the plugin
    // added after the SQL read, since the notes kind has feeds disabled.
    assert_eq!(
        seen["widened feed"],
        json!([["Charlie", "Bravo", "Delta"], ["Charlie", "Delta"], ["Bravo"]]),
        "{seen}"
    );
    assert_eq!(seen["off directly"], json!([404, 404, 404]), "{seen}");
    assert_eq!(seen["hidden feed"], json!([404, 404]), "{seen}");
    assert_eq!(seen["editor term"], json!(["Bravo", "Delta", "Alpha"]), "{seen}");
    // Core's own feeds, asked for by an editor: a feed of two post types lists the public item and
    // neither the embargoed one nor the draft; the site's comments feed has the comment on a public
    // item and nothing from either the embargoed change or the opted-out note.
    assert_eq!(
        seen["mixed feed"],
        json!([
            200,
            [
                "Alpha",
                "Bravo",
                "Charlie",
                "Delta",
                "First post",
                "Hello world!",
                "Second post",
                "Third post"
            ]
        ]),
        "{seen}"
    );
    assert_eq!(seen["comments feed"], json!([200, true, false, false, false]), "{seen}");
    // Core's query fills those feeds, so no recorded read can purge them. A shared cache may keep
    // only an address a write's purge names: a category's feed where core links it. Its other
    // spellings, a feed of two post types and every comments feed (no comment's write purges the
    // site's) are answered privately, with or without a purge listener. So is the category's feed
    // when core links it on an external front end, which no purge reaches. `comments-_rss2` is a
    // comments feed: [status, core's Last-Modified, private, status for a date sent with the
    // request, which core would answer 304]. Each other pair is [status, private].
    assert_eq!(
        seen["core caching"],
        json!({
            "mixed": true,
            "comments": true,
            "comments atom": [200, true],
            "comments alias": [200, true],
            "category": ["/category/uncategorized/feed/", [200, false]],
            "category alias": [[200, true], [200, true], [200, true]],
            "category front": [200, true],
            "no listener": [true, true, true],
            "padded comments": [200, false, true, 200],
            "post comments": [200, true]
        }),
        "{seen}"
    );
    // A password-protected post is in no feed, with or without its password in the reader's
    // cookie: the posts feed's second page is the two oldest open posts, and there is no third.
    assert_eq!(
        seen["locked post"],
        json!([["Second post", "First post"], 404, false]),
        "{seen}"
    );
    // A REST request with `?feed=` in its query string is answered as the signed-in user's.
    assert_eq!(seen["rest"], json!([200, true]), "{seen}");
    // A feed a plugin registered prints core's query at core's size, not the posts feed's two, and
    // still without the post a visitor may not read.
    assert_eq!(
        seen["plugin feed"], "Hello world!|Third post|Second post|First post",
        "{seen}"
    );
    // Core's link to that feed is where it answers, not below the posts' permalink, and the
    // validator it sends is core's, which core answers.
    assert_eq!(
        seen["plugin link"],
        json!([
            "/feed/dailybrief/",
            "Hello world!|Third post|Second post|First post",
            304
        ]),
        "{seen}"
    );
    // `?feed=_rss2` is core's `rss2`: the posts feed at its own size, with its document's ETag.
    assert_eq!(seen["padded feed"], json!([2, true, 304]), "{seen}");
    // Follow the plugin's links as printed, including the last parent link it saw while core
    // built the child feed. The parent has Alpha and the child has an empty feed.
    let parent = "/whats-new/areas/runtime/feed/rss2/";
    let child = "/whats-new/areas/runtime/feed/feed/";
    for mode in ["collect", "front", "shortcut"] {
        assert_eq!(
            seen["nested feeds"][mode],
            json!({
                "parent": [parent, 200, "application/rss+xml", parent, ["Alpha"]],
                "child": [child, 200, "application/rss+xml", child, []]
            }),
            "{mode}: {}",
            seen["nested feeds"]
        );
    }
    // A plugin that asks for the parent's link while the child's is built: the child's feed link is
    // still the child's, and the parent's the parent's.
    assert_eq!(
        seen["asked between"],
        json!([
            "/whats-new/areas/runtime/feed/feed/",
            "/whats-new/areas/runtime/feed/rss2/"
        ]),
        "{seen}"
    );
    // A plugin that asks for another term's link between core's own two calls, and one that asks
    // for the same term's link again while it is built and gets another answer: the parent's
    // feed link is the address that answers with its feed both times.
    assert_eq!(
        seen["asked again"],
        json!([
            "/whats-new/areas/runtime/feed/rss2/",
            "/whats-new/areas/runtime/feed/rss2/",
            "application/rss+xml"
        ]),
        "{seen}"
    );
    // A link a filter changed after SpacePress noted it: the child was linked at `/old/` earlier,
    // and a last filter added mid-call gives the parent `/old/`. The parent's feed link is core's
    // for that address, never the child's feed, and its own again on the next call.
    assert_eq!(
        seen["changed after"],
        json!(["/old/feed/", "/whats-new/areas/runtime/feed/rss2/"]),
        "{seen}"
    );
    // A parent whose address changed between passes gets core's link for the new address.
    assert_eq!(seen["changed parent"], json!([parent, "/moved/feed/"]), "{seen}");
    // An exception from the second call propagates without leaving the next lookup inside a check.
    assert_eq!(seen["check threw"], "link check failed", "{seen}");
    assert_eq!(seen["after throw"], parent, "{seen}");
    // A filter that throws while another term's link is built, caught by the plugin that asked:
    // the outer term's feed link is its own each time, and no filter is left on the hook.
    assert_eq!(
        seen["thrown"],
        json!([["/whats-new/areas/runtime/feed/rss2/"], 0]),
        "{seen}"
    );
    // A plugin that asks for the feed of each term's parent, six terms deep: the deepest term's
    // feed link is its own, and its filter ran 27 times (6 × 9 / 2), not 126 (2⁷ − 2).
    assert_eq!(
        seen["chain"],
        json!([
            "/whats-new/areas/runtime/level-1/level-2/level-3/level-4/level-5/feed/",
            27
        ]),
        "{seen}"
    );
    // A filter that runs last of all, moves every term's page to another site and asks for the
    // parent's feed link while the child's link is built: each feed link is its own term's, on
    // this site. A feed link asks for its term's link twice (core's call, then the check), one
    // check at a time: the filter saw the parent twice; then the child, the parent it asked for
    // (twice), the child's check, and the parent that asked for (once: no check inside a check).
    assert_eq!(
        seen["asked last"],
        json!([
            "/whats-new/areas/runtime/feed/rss2/",
            "/whats-new/areas/runtime/feed/feed/",
            ["runtime", "runtime", "feed", "runtime", "runtime", "feed", "runtime"],
            [parent, parent]
        ]),
        "{seen}"
    );
    // A last filter that moves the parent's page away and gives the child the address the parent
    // had: the child's feed link is still the child's.
    assert_eq!(
        seen["moved last"],
        json!([
            "/whats-new/areas/runtime/feed/rss2/",
            "/whats-new/areas/runtime/feed/feed/"
        ]),
        "{seen}"
    );
    // A child term named `feed` keeps `<term>/feed/` as its page. Core's link to the parent's feed
    // names the format and answers with the parent's items; the child's page links the child's own
    // feed, which is a feed.
    assert_eq!(
        seen["child term"],
        json!([
            200,
            "text/html",
            "/whats-new/areas/runtime/feed/rss2/",
            ["Alpha"],
            "/whats-new/areas/runtime/feed/atom/",
            "/whats-new/areas/runtime/feed/feed/",
            [200, "application/rss+xml", "/whats-new/areas/runtime/feed/feed/", []]
        ]),
        "{seen}"
    );
    // A complete term path wins even over a named format. Both core's link and the
    // parent's page then send readers to that parent's feed via its query string.
    let rss = "/whats-new/areas/runtime/?feed=rss2";
    assert_eq!(
        seen["format named"],
        json!({
            "page": [200, "/whats-new/areas/runtime/feed/rss2/feed/"],
            "rss": [rss, rss, 200, "application/rss+xml", rss, ["Alpha"]],
            "atom": ["/whats-new/areas/runtime/?feed=atom", 200, "application/atom+xml", true],
            "purged": ["/whats-new/areas/runtime/", "/whats-new/areas/runtime/feed/rss2/"],
        }),
        "{seen}"
    );
    for (kind, path, title) in [
        ("digest", "/digest/feed/rss2/", "Digest"),
        ("editions", "/digest/feed/feed/rss2/", "Editions"),
        ("briefs", "/digest/feed/feed/feed/rss2/", "Briefs"),
    ] {
        assert_eq!(
            seen["collection feeds"][kind],
            json!([path, path, path, [title], [title]]),
            "{seen}"
        );
    }
    let authored = json!([200, "text/html", true]);
    assert_eq!(seen["authored feed"], json!([null, authored, authored]));
    assert_eq!(seen["authored term pages"], json!([authored, authored, authored]));
    let rss = "/whats-new/areas/editorial/local/feed/rss2/";
    let atom = "/whats-new/areas/editorial/local/?feed=atom";
    assert_eq!(
        seen["authored term feeds"],
        json!({
            "rss": [rss, rss, 200, "application/rss+xml", rss, ["Town news"]],
            "atom": [atom, 200, "application/atom+xml", true],
        }),
    );
    let kyoto = json!([200, ["Kyoto"], 200, ["Kyoto"]]);
    for taxonomy in ["sp_areas", "sp_tags"] {
        assert_eq!(seen["encoded terms"][taxonomy], json!([kyoto, kyoto]), "{seen}");
    }
    let entries: Vec<_> = (1..=127).map(|position| format!("Entry {position}")).collect();
    assert_eq!(seen["large archive"], json!([entries.len(), entries]));
    // The fallback awaits in its enclosing page and updates the same local only when it runs.
    assert_eq!(seen["tag"]["shown"], "Ready");
    assert_eq!(seen["empty tag"]["shown"], "No changes for this tag.");
    // A feed's ETag is its document's: each page has its own, sending one back is a 304, and the
    // feed carries no Last-Modified of core's (the newest post of a public type, never a kind's).
    assert_eq!(seen["etag"], json!([true, 304, false]), "{seen}");
    // The ETag is the hash of the whole document, also when a plugin flushes the feed's head
    // early. A plugin that ends the buffer partway, or stops the request there, gets what was
    // printed, with no ETag and no 304, for the ETag a reader sent or for `*`
    // ([status, ETag, body as expected, status for `*`]). A list with a weak validator and `*`
    // match a whole document, another ETag doesn't, and a HEAD is answered like a GET.
    assert_eq!(
        seen["validators"],
        json!({
            "whole": true,
            "flushed": [200, true, true],
            "ended": [200, null, true, 200],
            "exited": [200, null, true, 200],
            "list": 304,
            "any": 304,
            "quoted": 200,
            "stale": 200,
            "head": [200, true, 304]
        }),
        "{seen}"
    );
    // A site that serves no theme: the other spelling still redirects, and the feed has its own
    // validator, which answers 304.
    assert_eq!(seen["no theme"], json!([301, 200, true, 304]), "{seen}");
    assert_eq!(seen["feed twin"], false, "{seen}");
    // WordPress's posts feed lives below the posts' permalink, with its own size; core's link
    // functions point there.
    let posts = &seen["posts feed"];
    assert_eq!(
        (&posts["status"], &posts["self"]),
        (&json!(200), &json!("/blog/feed/")),
        "{seen}"
    );
    assert_eq!(posts["items"].as_array().unwrap().len(), 2, "{seen}");
    assert_eq!(
        posts["items"][1],
        json!({ "title": "Third post", "link": "/blog/third-post/", "pubDate": "Tue, 03 Nov 2026 10:00:00 +0000", "description": "About the Third post", "categories": ["Uncategorized"] }),
        "{seen}"
    );
    assert_eq!(
        seen["links"],
        json!({ "posts": "/blog/feed/rss2/", "atom": "/blog/feed/atom/", "term": "/whats-new/tags/cli/feed/" }),
        "{seen}"
    );

    // One edit of an item, one announcement: the pages that loop over its kind (their later pages
    // too), the kind's feed, and its term's page and feed.
    assert_eq!(seen["purged"]["calls"], 1, "{seen}");
    let purged: Vec<&str> = seen["purged"]["paths"]
        .as_array()
        .unwrap()
        .iter()
        .filter_map(|path| path.as_str())
        .collect();
    for path in [
        "/whats-new/",
        "/whats-new/?page=2",
        "/cli/",
        "/whats-new/alpha/",
        "/whats-new/feed/",
        // The feed as it was served: its other format and its second page.
        "/whats-new/feed/atom/",
        "/whats-new/feed/?paged=2",
        "/whats-new/tags/cli/",
        "/whats-new/tags/cli/feed/",
        "/whats-new/tags/api/",
    ] {
        assert!(purged.contains(&path), "{path} was not purged: {seen}");
    }
    assert_eq!(seen["after edit"], json!(["Delta", "Alpha again"]), "{seen}");
    // The reader of the feed's second page sends its old ETag and gets the new document; the first
    // page did not change and is still a 304.
    assert_eq!(seen["etag after"], json!([200, ["Alpha again"], 304]), "{seen}");

    // Renaming a term in wp-admin changes a `<category>` in every feed that has one of its items:
    // the kind's feed in each format and page served, and the other term's feed.
    let renamed: Vec<&str> = seen["renamed"]
        .as_array()
        .unwrap()
        .iter()
        .filter_map(|path| path.as_str())
        .collect();
    for path in [
        "/whats-new/",
        "/whats-new/?page=2",
        "/whats-new/tags/cli/",
        "/whats-new/tags/cli/feed/",
        "/whats-new/feed/",
        "/whats-new/feed/atom/",
        "/whats-new/feed/?paged=2",
        "/whats-new/tags/api/feed/",
    ] {
        assert!(renamed.contains(&path), "{path} was not purged: {seen}");
    }
    assert_eq!(seen["renamed feed"], json!(["API", "Command line"]), "{seen}");
    // A term no item has: its own feed is titled by it, so renaming it purges that feed in the
    // format it was served in.
    assert!(
        seen["renamed empty"]
            .as_array()
            .unwrap()
            .contains(&json!("/whats-new/tags/unused/feed/atom/")),
        "{seen}"
    );

    // An item named `feed` has `/whats-new/feed/`. The kind's feed is at `/whats-new/feed/rss2/`,
    // which is what the feed calls itself and what a page that lists the kind links.
    assert_eq!(
        seen["named feed"],
        json!([
            "feed",
            200,
            "text/html",
            "/whats-new/feed/rss2/",
            ["/blog/feed/rss2/", "/comments/feed/", "/whats-new/feed/rss2/"]
        ]),
        "{seen}"
    );
    // Deleting the child term named `feed` gives its parent's feed the plain address back, and
    // creating one under another term takes that term's: both purge the parent's page (it links
    // the feed) and the feed addresses below it, and core's link follows.
    let moved = &seen["feed child moved"];
    let purged = |step: &str, path: &str| moved[step].as_array().unwrap().contains(&json!(path));
    for path in [
        "/whats-new/areas/runtime/",
        "/whats-new/areas/runtime/feed/",
        "/whats-new/areas/runtime/feed/rss2/",
    ] {
        assert!(purged("deleted", path), "{path} was not purged: {seen}");
    }
    assert_eq!(
        seen["paged parent"],
        json!([
            shared,
            ["/blog/feed/rss2/", "/comments/feed/", "/whats-new/areas/compiler/feed/"]
        ]),
        "{seen}"
    );
    for path in [
        "/whats-new/areas/compiler/",
        "/whats-new/areas/compiler/?page=2",
        "/whats-new/areas/compiler/feed/",
        "/whats-new/areas/compiler/feed/rss2/",
    ] {
        assert!(purged("created", path), "{path} was not purged: {seen}");
    }
    assert_eq!(
        (&moved["runtime"], &moved["compiler"]),
        (
            &json!("/whats-new/areas/runtime/feed/"),
            &json!("/whats-new/areas/compiler/feed/rss2/")
        ),
        "{seen}"
    );
    assert_eq!(
        seen["publication dates"],
        json!({ "Earlier": "Wed, 01 Jan 2025 12:00:00 +0000", "Later": "Thu, 02 Jan 2025 12:00:00 +0000" })
    );
    assert_eq!(
        seen["feed size"],
        json!([
            [
                "/bulletins/feed/feed/",
                "/bulletins/feed/feed/atom/",
                "/category/guides/feed/"
            ],
            ["Later"]
        ])
    );
    // A post in a child category is in the parent category's feed, so its edit purges both feeds.
    assert_eq!(
        seen["category purges"],
        json!([
            ["/category/guides/feed/", "/category/guides/howto/feed/"],
            ["Filed below, again"]
        ]),
        "{seen}"
    );
    // 44 open posts, two a page: page 20 answers, and no page past it is read, `-21` included.
    assert_eq!(seen["page ceiling"], json!([2, 404, 404]), "{seen}");
    // The same for a page a plugin's query hook set: page 20 has its two posts; page 21, which
    // has posts too, is a 404 with no ETag, and so is the largest integer. A category's feed,
    // filled by core's own query at two posts a page, has its two posts on page 20 and is a 404
    // at 21, which has posts as well.
    assert_eq!(seen["moved ceiling"], json!([2, [404, null], 404, [2, 404]]), "{seen}");
    // A change of the category or the tag base purges the whole site.
    assert_eq!(
        seen["bases"],
        json!({ "category_base": ["/*"], "tag_base": ["/*"] }),
        "{seen}"
    );
    // With an external front end the term's page is there and its feed is on this site.
    assert_eq!(
        seen["front end"],
        json!(["https://front.example/whats-new/tags/cli/", "/whats-new/tags/cli/feed/"]),
        "{seen}"
    );
    // A WordPress below `/site` with an external front end at its root: the term's page has no
    // `/site`, and its feed is still this site's, in each format.
    assert_eq!(
        seen["front end below"],
        json!([
            "https://front.example/whats-new/tags/cli/",
            "/site/whats-new/tags/cli/feed/",
            "/site/whats-new/areas/runtime/feed/atom/"
        ]),
        "{seen}"
    );
    // A cached page's posts feed link still serves RSS after a post takes the short URL.
    assert_eq!(
        seen["saved posts link"],
        json!(["feed", "text/html", 200, "application/rss+xml", "/blog/feed/rss2/"]),
        "{seen}"
    );
    // Each feed address that answered is in the read index, under the one spelling it has; an
    // address that answered 404 (`?paged=21`) or redirected (`/whats-new/feed`) is not.
    let recorded: Vec<&str> = seen["recorded"]
        .as_array()
        .unwrap()
        .iter()
        .filter_map(|path| path.as_str())
        .collect();
    for path in [
        "/whats-new/?page=2",
        "/whats-new/feed/?paged=2",
        "/whats-new/feed/atom/",
        "/whats-new/tags/cli/feed/",
        "/whats-new/tags/unused/feed/atom/",
        "/whats-new/areas/runtime/feed/rss2/",
        // Served by a site with no theme.
        "/whats-new/tags/api/feed/atom/",
    ] {
        assert!(recorded.contains(&path), "{path} was not recorded: {seen}");
    }
    for path in [
        "/whats-new/feed",
        "/whats-new/feed/?paged=3",
        "/whats-new/feed/?paged=21",
        "/whats-new/feed/?paged=-21",
        "/whats-new/tags/api/feed/atom",
    ] {
        assert!(!recorded.contains(&path), "{path} was recorded: {seen}");
    }
}

/// Saved apps can be compiled again on a newer host. Only loop rows require a guard for
/// a missing target of a required reference, including inside nested selections.
#[test]
fn required_query_fields_keep_their_types_when_loops_are_available() {
    let tmp = tempfile::tempdir().unwrap();
    let dir = tmp.path();
    let config = (
        "spacepress.config.ts",
        r#"import { collection, defineConfig, f } from "spacepress";
export const books = collection({ title: f.text(), cover: f.media() });
export const notes = collection({ title: f.text(), book: f.ref(books), photo: f.media() });
export default defineConfig({ name: "books", permalinks: { notes: "/notes/[slug]" } });"#,
    );
    std::fs::create_dir_all(dir.join("sp/app")).unwrap();
    std::fs::write(dir.join(config.0), config.1).unwrap();
    std::fs::write(
        dir.join("sp/app/page.tsx"),
        r#"import { db } from "spacepress/server";
export default async function Page() {
  const rows = await db.notes.list({ with: { book: { with: { cover: true } }, photo: true } });
  return <main>{rows.map(n => <p>{n.book.title}{n.book.cover.url}{n.photo.url}</p>)}</main>;
}"#,
    )
    .unwrap();
    let out = first().arg("check").arg(dir).output().unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));

    for read in ["book.title", "book ? book.cover.url : \"\"", "n.photo.url"] {
        let page = r#"import { CollectionLoop } from "spacepress/app";
export default function Page() {
  return <CollectionLoop kind="notes" with={{ book: { with: { cover: true } }, photo: true }}>
    {n => { const book = n.book; return <p>{READ}</p>; }}
  </CollectionLoop>;
}"#
        .replace("READ", read);
        rejects(
            &dir.join("loop"),
            &[config, ("sp/app/page.tsx", &page)],
            "this might be null",
            "sp/app/page.tsx:4:",
        );
    }
}

/// `<CollectionLoop>` names a collection with a permalink, literally, sorts and filters by that
/// kind's own fields, and takes one function that renders an item. Anything else is a build error
/// at the prop, with the fix.
#[test]
fn refuses_collection_loops_it_cannot_render() {
    let dir = std::env::temp_dir().join(format!("spacepress-loop-reject-{}", std::process::id()));
    let schema = (
        "sp/schema.ts",
        "import { collection, taxonomy, f } from \"spacepress\";\nexport const topics = taxonomy({});\nexport const notes = collection({ title: f.text(), day: f.date(), body: f.richText().optional(), topics: f.terms(topics) }, { title: \"title\", content: \"body\" });\nexport const memos = collection({ title: f.text() }, { title: \"title\" });\n",
    );
    let config = (
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ permalinks: { notes: \"/notes/[slug]\", topics: \"/topics/[slug]\" } });\n",
    );
    let page = |body: &str| {
        format!(
            "import {{ CollectionLoop }} from \"spacepress/app\";\nexport default function P() {{\n  return {body};\n}}\n"
        )
    };
    let refuse = |body: &str, message: &str, at: &str| {
        rejects(&dir, &[schema, config, ("sp/app/page.tsx", &page(body))], message, at);
    };
    let item = "{(note) => <p>{note.title}</p>}";
    let markup = format!("<CollectionLoop kind=\"notes\">{item}</CollectionLoop>");
    // The handler access rule runs read-only. A loop would issue a viewer-scoped query.
    for (open, close) in [("{ handlers: ", " }"), ("", "")] {
        let access = format!(
            r#"import {{ CollectionLoop }} from "spacepress/app";
export const access = {open}() => {{
  const view = {markup};
  return true;
}}{close};
export default function P() {{ return <p/>; }}
export async function POST() {{ return {{ body: "ok" }}; }}
"#
        );
        rejects(
            &dir,
            &[schema, config, ("sp/app/page.tsx", &access)],
            "access rules and email templates can't render `<CollectionLoop>`",
            "sp/app/page.tsx:3:16",
        );
    }
    refuse(
        &format!("<CollectionLoop kind=\"nots\">{item}</CollectionLoop>"),
        "there is no kind `nots` to loop over",
        "sp/app/page.tsx:3:31",
    );
    refuse(
        "<CollectionLoop kind=\"memos\">{(memo) => <p>{memo.title}</p>}</CollectionLoop>",
        "`memos` has no permalink for the loop's items",
        "sp/app/page.tsx:3:31",
    );
    refuse(
        "<CollectionLoop kind=\"topics\">{(topic) => <p>{topic.name}</p>}</CollectionLoop>",
        "`topics` isn't a collection: WordPress's loop lists posts",
        "sp/app/page.tsx:3:31",
    );
    refuse(
        &format!("<CollectionLoop kind=\"notes\" orderBy={{{{ dat: \"desc\" }}}}>{item}</CollectionLoop>"),
        "\"notes\" has no column `dat`",
        "sp/app/page.tsx:3:55",
    );
    refuse(
        &format!("<CollectionLoop kind=\"notes\" orderBy={{[{{ day: \"desc\" }}]}}>{item}</CollectionLoop>"),
        "`<CollectionLoop orderBy>` is one object, as `list()` takes it",
        "sp/app/page.tsx:3:48",
    );
    refuse(
        &format!("<CollectionLoop kind=\"notes\" where={{{{ nope: 1 }}}}>{item}</CollectionLoop>"),
        "\"notes\" has no column or relation `nope`",
        "sp/app/page.tsx:3:",
    );
    refuse(
        &format!("<CollectionLoop kind=\"notes\" with={{{{ missing: true }}}}>{item}</CollectionLoop>"),
        "\"notes\" has no relation `missing`",
        "sp/app/page.tsx:3:",
    );
    refuse(
        &format!("<CollectionLoop kind=\"notes\" empty={{{{ text: \"none\" }}}}>{item}</CollectionLoop>"),
        "can't be rendered as a JSX child",
        "sp/app/page.tsx:3:",
    );
    refuse(
        "<CollectionLoop kind=\"notes\" />",
        "`<CollectionLoop>` needs a function that renders one item",
        "sp/app/page.tsx:3:10",
    );
    refuse(
        "<CollectionLoop kind=\"notes\"><p>Notes</p></CollectionLoop>",
        "`<CollectionLoop>`'s child is a function that renders one item",
        "sp/app/page.tsx:3:",
    );
    refuse(
        "<CollectionLoop kind=\"notes\">{(note) => note}</CollectionLoop>",
        "can't be rendered as a JSX child",
        "sp/app/page.tsx:3:",
    );
    refuse(
        &format!("<CollectionLoop kind=\"notes\" perPage=\"some\">{item}</CollectionLoop>"),
        "`<CollectionLoop perPage>` takes a number or \"all\"",
        "sp/app/page.tsx:3:",
    );
    refuse(
        &format!("<CollectionLoop kind=\"notes\" inherit=\"false\">{item}</CollectionLoop>"),
        "`<CollectionLoop inherit>` takes a boolean",
        "sp/app/page.tsx:3:",
    );
    refuse(
        &format!("<CollectionLoop kind=\"notes\" limit={{3}}>{item}</CollectionLoop>"),
        "`<CollectionLoop>` has no prop `limit`",
        "sp/app/page.tsx:3:",
    );
    // The kind's `feed` names its own date and text fields.
    let feed = |options: &str, message: &str| {
        let source = format!(
            "import {{ collection, f }} from \"spacepress\";\nexport const notes = collection({{ title: f.text(), day: f.date() }}, {{ title: \"title\", feed: {options} }});\n"
        );
        rejects(&dir, &[("sp/schema.ts", &source)], message, "sp/schema.ts:2:");
    };
    feed("{ date: \"dy\" }", "`feed.date` names no field: there is no `dy`");
    feed(
        "{ date: \"title\" }",
        "`feed.date` is a date() or timestamp() field, and `title` is not",
    );
    feed(
        "{ description: \"day\" }",
        "`feed.description` is a text() field, and `day` is not",
    );
    // The timestamps every collection has are fields too.
    feed(
        "{ description: \"updatedAt\" }",
        "`feed.description` is a text() field, and `updatedAt` is not",
    );
    feed("{ size: 500 }", "`feed.size` is a whole number from 1 to 100");
    feed("{ limit: 5 }", "`feed` has no option `limit`");
    feed("\"daily\"", "`feed` is false or an options object");
    // A paged loop reads `?page=N`: a page that declares `page` as something else is refused,
    // where a whole number or an unpaged loop is fine.
    let paged = |field: &str, per_page: &str| {
        format!(
            "import {{ f }} from \"spacepress\";\nimport {{ CollectionLoop }} from \"spacepress/app\";\nexport const search = {{ page: {field} }};\nexport default function P() {{\n  return <CollectionLoop kind=\"notes\"{per_page}>{item}</CollectionLoop>;\n}}\n"
        )
    };
    for per_page in ["", " perPage={undefined}"] {
        let page = paged("f.text().optional()", per_page);
        rejects(
            &dir,
            &[schema, config, ("sp/app/page.tsx", &page)],
            "`search.page` is not a whole number, and this page's <CollectionLoop> reads `?page=N` as its page number",
            "sp/app/page.tsx:3:31",
        );
    }
    for (field, per_page) in [
        ("f.integer().optional()", ""),
        ("f.text().optional()", " perPage=\"all\""),
        ("f.integer().default(1)", " perPage={5}"),
    ] {
        let page = paged(field, per_page);
        // `feed.date` may name a timestamp the collection has without declaring it.
        let dated = "import { collection, taxonomy, f } from \"spacepress\";\nexport const topics = taxonomy({});\nexport const notes = collection({ title: f.text(), topics: f.terms(topics) }, { title: \"title\", feed: { date: \"updatedAt\" } });\n";
        let _ = std::fs::remove_dir_all(&dir);
        write_files(
            &dir,
            &[("sp/schema.ts", dated), config, ("sp/app/page.tsx", page.as_str())],
        );
        let out = first().arg("check").arg(&dir).output().unwrap();
        assert!(
            out.status.success(),
            "{field}{per_page}: {}",
            String::from_utf8_lossy(&out.stderr)
        );
    }
    // A kind is named by its export, also when another collection stores its rows under that name.
    let _ = std::fs::remove_dir_all(&dir);
    let files = [
        (
            "sp/schema.ts",
            "import { collection, f } from \"spacepress\";\nexport const alpha = collection({ title: f.text(), onlyAlpha: f.text() }, { title: \"title\", storageName: \"beta\" });\nexport const beta = collection({ title: f.text(), onlyBeta: f.text() }, { title: \"title\", storageName: \"gamma\" });\n",
        ),
        // Only `beta` has a permalink: a `kind=\"beta\"` that found `alpha` by its storage name
        // would have no url for a loop or a search result.
        (
            "spacepress.config.ts",
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ permalinks: { beta: \"/beta/[slug]\" } });\n",
        ),
        (
            "sp/app/page.tsx",
            "import { CollectionLoop, SearchResults } from \"spacepress/app\";\nimport { Rows } from \"../components/Rows\";\nexport default function P() {\n  return <main><CollectionLoop kind=\"beta\">{(item) => <p>{item.onlyBeta}</p>}</CollectionLoop><SearchResults kind=\"beta\" q=\"x\" /><Rows /></main>;\n}\n",
        ),
        // A client query of `beta` reads `beta`'s rows.
        (
            "sp/components/Rows.tsx",
            "\"use client\";\nimport { useLive } from \"spacepress/react\";\nimport { api } from \"../_generated/api\";\nexport function Rows() {\n  const rows = useLive(api.beta.list({ limit: 5 }));\n  return <ul>{rows.data?.map((row) => <li key={row.id}>{row.onlyBeta}</li>)}</ul>;\n}\n",
        ),
    ];
    write_files(&dir, &files);
    let out = first().arg("check").arg(&dir).output().unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    let _ = std::fs::remove_dir_all(&dir);
}

/// `<Comments for>` on a kind without `comments`, or on something that isn't an item, is a build
/// error at the prop.
#[test]
fn refuses_comments_without_the_kind_option() {
    let dir = std::env::temp_dir().join(format!("spacepress-comments-reject-{}", std::process::id()));
    let schema = (
        "sp/schema.ts",
        "import { collection, f } from \"spacepress\";\nexport const memos = collection({ title: f.text(), slug: f.slug({ source: \"title\" }).optional() }, { title: \"title\" });\n",
    );
    rejects(
        &dir,
        &[
            schema,
            (
                "sp/app/memos/[slug]/page.tsx",
                "import { db } from \"spacepress/server\";\nimport { Comments, notFound, type PageProps } from \"spacepress/app\";\nexport default async function Memo({ params }: PageProps<\"memos/[slug]\">) {\n  const item = await db.memos.get({ slug: params.slug });\n  if (!item) notFound();\n  return <Comments for={item} />;\n}\n",
            ),
        ],
        "`memos` has comments off",
        "sp/app/memos/[slug]/page.tsx:6:",
    );
    rejects(
        &dir,
        &[
            schema,
            (
                "sp/app/page.tsx",
                "import { Comments } from \"spacepress/app\";\nexport default function Home() {\n  return <Comments for={{ id: 1 }} />;\n}\n",
            ),
        ],
        "`<Comments for>` takes a row of a collection",
        "sp/app/page.tsx:3:",
    );
    let _ = std::fs::remove_dir_all(dir);
}

/// `redirect()` and `notFound()` answer a page's render or an HTTP handler. An action that calls one,
/// itself or through a helper, answers 500 and loses its writes, so the check says so. It is a hint: the
/// call can sit in a branch only a page takes, and such an app keeps building.
#[test]
fn hints_at_page_only_calls_in_actions() {
    let tmp = tempfile::tempdir().unwrap();
    let dir = tmp.path();
    let page = "import { leave } from \"../lib/leave\";\nexport default function P() { leave(); return <p/>; }\n";
    let leave = "import { redirect } from \"spacepress/app\";\nexport function leave() { redirect(\"/thanks\"); }\n";
    let action = |body: &str| {
        format!(
            "import {{ mutation }} from \"spacepress\";\nimport {{ notFound, redirect }} from \"spacepress/app\";\nimport {{ leave }} from \"./lib/leave\";\nexport const send = mutation({{ access: \"anyone\" }}, () => {{ {body} }});\n"
        )
    };
    let shared = [("sp/app/page.tsx", page), ("sp/lib/leave.ts", leave)];
    let with = |file: &'static str, source: &str, message: &str, at: &str| {
        let mut files = shared.to_vec();
        files.push((file, source));
        let out = check_project(dir, &files);
        let stderr = String::from_utf8_lossy(&out.stderr);
        assert!(out.status.success(), "{message}: still builds:\n{stderr}");
        assert!(
            stderr.contains(message) && stderr.contains(&format!("--> {at}")),
            "expected {message:?} at {at} in:\n{stderr}"
        );
    };
    let inside = "`redirect()` only works while a page renders, and `send` is an action";
    with(
        "sp/server.ts",
        &action("redirect(\"/thanks\");"),
        inside,
        "sp/server.ts",
    );
    with("sp/server.ts", &action("leave();"), inside, "sp/lib/leave.ts");
    with(
        "sp/server.ts",
        "import { mutation } from \"spacepress\";\nimport { redirect } from \"spacepress/app\";\nfunction done(onPage: boolean) { if (onPage) redirect(\"/thanks\"); }\nexport const send = mutation({ access: \"anyone\" }, () => { done(false); });\n",
        &format!("hint: {inside}"),
        "sp/server.ts",
    );
    with(
        "sp/server.ts",
        &action("notFound();"),
        "throw `new HttpError(404, \"not_found\"",
        "sp/server.ts",
    );
}

/// What a form with an action can't be is a build error at the line, with the fix.
#[test]
fn refuses_forms_it_cannot_post() {
    let dir = std::env::temp_dir().join(format!("spacepress-forms-reject-{}", std::process::id()));
    let server = (
        "sp/server.ts",
        "import { mutation } from \"spacepress\";\nexport const send = mutation({ access: \"anyone\" }, async (_ctx, { name }: { name: string }) => { return name; });\n",
    );
    let page = |body: &str| {
        format!("import {{ useFormState }} from \"spacepress/app\";\nimport {{ send }} from \"../server\";\n{body}\n")
    };
    rejects(
        &dir,
        &[
            server,
            (
                "sp/app/page.tsx",
                &page("export default function Page() { return <form action={send} method=\"get\"><button/></form>; }"),
            ),
        ],
        "a form with an action posts it form-encoded",
        "sp/app/page.tsx:3:",
    );
    rejects(
        &dir,
        &[
            server,
            (
                "sp/app/page.tsx",
                &page(
                    "const other = 1;\nexport default function Page() { const s = useFormState(other); return <b>{String(s.pending)}</b>; }",
                ),
            ),
        ],
        "`useFormState()` takes an action imported from your server code",
        "sp/app/page.tsx:4:",
    );
    rejects(
        &dir,
        &[
            server,
            (
                "sp/components/Box.tsx",
                "\"use client\";\nimport { send } from \"../server\";\nexport function Box() { return <form action={send}><button/></form>; }\n",
            ),
        ],
        "a \"use client\" component's form calls its action from a handler",
        "sp/components/Box.tsx:3:",
    );
    // A field the action doesn't take: the action would refuse every submit, so the build does.
    rejects(
        &dir,
        &[
            server,
            (
                "sp/app/page.tsx",
                &page(
                    "export default function Page() { return <form action={send}><input name=\"nmae\" /><button/></form>; }",
                ),
            ),
        ],
        "`nmae` isn't an input of `send`, so the action would refuse this form",
        "sp/app/page.tsx:3:",
    );
    rejects(
        &dir,
        &[
            server,
            (
                "sp/app/page.tsx",
                &page(
                    "export default function Page() { return <form action={send}><p><select name=\"other\"><option>x</option></select></p></form>; }",
                ),
            ),
        ],
        "`other` isn't an input of `send`",
        "sp/app/page.tsx:3:",
    );
    rejects(
        &dir,
        &[
            server,
            (
                "sp/app/page.tsx",
                &page(
                    "export default function Page() { return <form action={send}><input type=\"image\" name=\"go\" src=\"/go.png\" alt=\"Go\" /></form>; }",
                ),
            ),
        ],
        "an image button named `go` sends `go.x` and `go.y`, which `send` would refuse",
        "sp/app/page.tsx:3:",
    );
    // Controls the browser never sends with the form aren't checked: this page builds.
    let ok = std::env::temp_dir().join(format!("spacepress-forms-ok-{}", std::process::id()));
    let _ = std::fs::remove_dir_all(&ok);
    std::fs::create_dir_all(ok.join("sp/app")).unwrap();
    std::fs::write(
        ok.join("spacepress.config.ts"),
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({});\n",
    )
    .unwrap();
    std::fs::write(ok.join(server.0), server.1).unwrap();
    std::fs::write(
        ok.join("sp/app/page.tsx"),
        page("export default function Page() { return <form action={send}><input name=\"name\" /><button type=\"button\" name=\"preview\">Preview</button><input name=\"draft\" disabled /><button name=\"elsewhere\" formAction=\"/other\">Other</button><input name=\"_sp_form\" type=\"hidden\" value=\"1\" /><button>Send</button></form>; }"),
    )
    .unwrap();
    let out = first().arg("check").arg(&ok).output().unwrap();
    let _ = std::fs::remove_dir_all(&ok);
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    // `useFormState` knows the action's input fields.
    rejects(
        &dir,
        &[
            server,
            (
                "sp/app/page.tsx",
                &page(
                    "export default function Page() { const s = useFormState(send); return <b>{s.values.nmae}</b>; }",
                ),
            ),
        ],
        "has no field `nmae`",
        "sp/app/page.tsx:3:",
    );
    let _ = std::fs::remove_dir_all(dir);
}

/// The subscription endpoint's `page` read for `<Live>` regions (docs/decisions/2026-11-14-live-regions.md),
/// over HTTP on WordPress: the region's HTML as the visitor sees it, "not modified" by counter only
/// when every kind the page read has one (and then without rendering), render-and-compare when it
/// read nothing, problems (never HTML) for a guard, a missing region and anything not a page path,
/// four page reads per request at most, nothing recorded for the page cache, and a new build is a
/// new question.
#[test]
fn live_regions_answer_page_reads() {
    let project = fixture("live-regions", "serve");
    build(&project);
    let second = fixture("live-regions", "serve-second");
    common::copy_tree(
        &project.join("sp/_generated/migrations"),
        &second.join("sp/_generated/migrations"),
        &[],
    );
    let gate = second.join("sp/app/gate");
    std::fs::write(gate.join("notice/kept/page.md"), "# Notice kept\n\nNOTICE REVISED\n").unwrap();
    std::fs::write(gate.join("notice/soon/page.md"), "# Notice soon\n\nNOTICE SOON\n").unwrap();
    std::fs::copy(gate.join("notice/layout.tsx"), gate.join("turn/layout.tsx")).unwrap();
    std::fs::write(gate.join("late/doc/page.md"), "# Late doc\n\nNOTICE LATER\n").unwrap();
    std::fs::write(
        gate.join("late/layout.tsx"),
        r#"import { notFound, type LayoutProps } from "spacepress/app";
import { db } from "spacepress/server";

export default async function Late({ children, user }: LayoutProps) {
  await db.signatures.list({});
  if (!user) notFound();
  return <section>{children}</section>;
}
"#,
    )
    .unwrap();
    // One layout reads a Page this build stores after the Page it decides about.
    std::fs::write(gate.join("ask/doc/page.md"), "# Ask doc\n\nNOTICE ASK\n").unwrap();
    std::fs::write(gate.join("ask/sign/page.md"), "# Ask closed\n\nNOTICE SIGN\n").unwrap();
    std::fs::write(
        gate.join("ask/layout.tsx"),
        r#"import { notFound, type LayoutProps } from "spacepress/app";
import { get_option, get_post } from "spacepress/server/wp";

export default function Ask({ children }: LayoutProps) {
  if (get_post(Number(get_option("test_sign")))?.post_title === "Ask closed") notFound();
  return <section>{children}</section>;
}
"#,
    )
    .unwrap();
    build(&second);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/live_regions.php"))
        .arg(project.join("sp/dist/wp-content"))
        .arg(second.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    for dir in [&project, &second] {
        let _ = std::fs::remove_dir_all(dir);
    }
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let mut seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    // What a layout keeps back shows at no other address: a Markdown copy, a listing, the REST API,
    // search or a region's own answer.
    let mut take = |key: &str| seen.as_object_mut().unwrap().remove(key).unwrap();
    assert_eq!(
        take("layout keeps back"),
        serde_json::json!({
            "/gate/redirect/": [302, []],
            "/gate/redirect.md": [404, []],
            "/gate/redirect/doc/": [302, []],
            "/gate/redirect/doc.md": [404, []],
            "/gate/swap/": [200, []],
            "/gate/swap.md": [404, []],
            "/gate/swap/doc/": [200, []],
            "/gate/swap/doc.md": [404, []],
            "/hello-world/": [200, []],
            "/hello-world.md": [404, []],
            // The app has a page at `/`, which answers here.
            "/index.md?p=1": [200, []],
            "/hello-world/embed/": [404, []],
            "/gate/meta/doc/": [404, []],
            "/gate/meta/doc.md": [404, []],
            "/llms.txt": [200, []],
            "/markdown-export.json": [200, []],
            "/wp-json/wp/v2/pages?per_page=100": [200, []],
            "/?s=MEMBERS": [200, []],
            "region redirect": "error 404 not_found",
            "region swap": "error 404 not_found",
        })
    );
    assert_eq!(
        take("layout lets in"),
        serde_json::json!({
            "redirect": [[200, ["MEMBERS PAGE", "MEMBERS REGION"]], [200, ["MEMBERS DOC"]], "changed"],
            "swap": [[200, ["MEMBERS PAGE", "MEMBERS REGION"]], [200, ["MEMBERS DOC"]], "changed"],
        })
    );
    assert_eq!(take("layout llms"), false);
    // Status in WordPress, the page, its Markdown copy, shown by the REST API, the layout's script elsewhere.
    assert_eq!(
        take("layout changes"),
        serde_json::json!({
            "hidden": ["private", 404, 404, false, false],
            "shown": ["publish", 200, 200, true, false],
            "hidden again": ["private", 404, 404, false, false],
            "shown again": ["publish", 200, 200, true, false],
            "failing": ["publish", 500, 500, true, false],
            "recovered": ["publish", 200, 200, true, false],
            "editor private, hidden": ["private", 404, 404, false, false],
            "editor private, shown": ["private", 404, 404, false, false],
        })
    );
    assert_eq!(
        take("layout edits"),
        serde_json::json!({
            // WordPress drops the password of a private Page, so this one stays as it is.
            "password, hidden": ["publish", 404, 404, false, false],
            "password, shown": ["publish", 200, 200, false, false],
            "password, locked": [[200, []], [200, []]],
            // Held as soon as it is published, not at the next install check.
            "published while hidden": ["private", 404, 404, false, false],
            "cached while hiding": "private",
            "published, shown": ["publish", 200, 200, true, false],
            "draft file published while hidden": ["private", 404, 404, false, false],
            "draft file, shown": ["publish", 200, 200, true, false],
            "draft file, hidden": ["private", 404, 404, false, false],
            "editor private, shown": ["private", 404, 404, false, false],
            "editor private, new version": ["private", 500, 500, false, false],
            "hidden by a page stored after it": ["private", 404, 404, false, false],
            "checked by an editor": ["private", 404, 404, false, false],
            // The install check had decided to publish it.
            "drafted meanwhile": ["draft", 404, 404, false, false],
            "guarded": ["private", 302, 404, false, false],
            "guard gone, layout fails": ["private", 500, 500, false, false],
            "guard gone, layout shows": ["publish", 200, 200, true, false],
            // Its new layout hides it, and it keeps the password it got while that layout ran.
            "password set meanwhile": [["publish", 404, 404, false, false], "hunter"],
            "no longer a draft, fails": ["private", 500, 500, false, false],
            "no longer a draft, shown": ["publish", 200, 200, true, false],
        })
    );
    assert_eq!(take("layout by params"), serde_json::json!([false, true]));
    assert_eq!(take("layout in a copy"), serde_json::json!([200, []]));
    assert_eq!(
        take("layout after a seed"),
        "The seed is stored, but not the status of its pages"
    );
    assert_eq!(
        seen,
        serde_json::json!({
            // The region's own HTML, not the page's.
            // The kinds the render read come back, by the client's schema key, for its deps.
            "page seed": [0, ["notes"]],
            "page seed other viewer": "changed",
            "first poll": ["unchanged", 1],
            "unsealed page seed": [false, ["notes"], "changed", ["One"]],
            "write before first poll": ["changed", ["One", "Two"]],
            "first": ["changed", ["One"], false, ["notes"]],
            // Asked again, unchanged: answered by counter, with no render.
            "again": { "0": "unchanged", "rendered": 0 },
            // Two renders of the same data hash the same.
            "same hash": true,
            "after write": ["changed", ["One", "Two"]],
            // A draft an anonymous visitor can't read is no change for them.
            "after draft": "unchanged",
            // A page that read nothing has no counters: it renders and compares.
            "no reads": { "0": "changed", "1": "unchanged", "rendered": 1 },
            "picture": ["unchanged", true],
            "guarded anonymous": "error 401 unauthenticated",
            "missing region": "error 404 not_found",
            "not a page": "error 404 not_found",
            "host": "error 422 invalid_input",
            "scheme": "error 422 invalid_input",
            "bad region": "error 422 invalid_input",
            "cap": [["changed", "changed", "changed", "changed", "pending"], "changed"],
            // An editor reads the guarded page and the drafts; their renders record nothing for the
            // shared page cache, while an anonymous GET does.
            "editor": ["changed", 3, ["One", "Two", "Draft"]],
            "records nothing": 0,
            "a GET records": true,
            // `<Live>` around `<Comments>`: core's comment query has no counter, so the page renders
            // on every poll and a new approved comment shows on the next one.
            // Its kinds name `wp:comments`, so a notice for a comment's approval asks again at once.
            "comments": { "0": "changed", "1": false, "2": "changed", "3": true, "rendered": 1, "kinds": ["notes", "wp:comments"] },
            // The visitor key includes the post-password cookie: a protected note shows only with
            // it, and neither visitor's token is "not modified" for the other.
            "password": {
                "without": false,
                "with": true,
                "without token, with cookie": ["changed", true],
                "with token, without cookie": ["changed", false],
            },
            // A seed older than the counters' trust window (a cached page): rendered and compared, unchanged.
            "aged seed": { "0": "unchanged", "rendered": 1 },
            // Saved text shows on the next poll, and is answered without a render after that.
            "text edit": [0, "changed", true, "unchanged", 0],
            // Same data, new build: the region renders again.
            "new build": ["changed", true],
            // Targeted fragment endpoint: 200 with only the region's HTML, then 304 without re-rendering.
            "region endpoint": {
                "first": [200, "notes", false, ["notes"]],
                "second": [304, null],
                "rendered": 0,
            },
        })
    );
}

/// Builds the `live-regions` fixture, serves it, and runs a Chromium script from
/// tests/differential/client against it: the JSON the script prints.
fn drive_live_regions(tag: &str, script: &str, args: &[&str]) -> serde_json::Value {
    require_playwright();
    let project = fixture("live-regions", tag);
    build(&project);
    serve_live_regions(project, script, args)
}

/// Serves a built copy of the live-regions fixture to `script`, and what the script printed.
fn serve_live_regions(project: PathBuf, script: &str, args: &[&str]) -> serde_json::Value {
    let mut server = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/serve_built.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .env("SP_WP_SCRIPT_DEBUG", "1")
        .env(
            "SP_SERVE_MU",
            root().join("tests/differential/client/live-regions-mu.php"),
        )
        .stdout(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    let mut line = String::new();
    std::io::BufRead::read_line(&mut std::io::BufReader::new(server.stdout.take().unwrap()), &mut line).unwrap();
    let url = serde_json::from_str::<serde_json::Value>(&line).unwrap_or_else(|_| panic!("serve: {line}"))["url"]
        .as_str()
        .unwrap()
        .to_string();
    let out = Command::new("node")
        .arg(root().join("tests/differential/client").join(script))
        .arg(&url)
        .args(args)
        .output()
        .unwrap();
    let _ = Command::new("kill").arg(server.id().to_string()).output();
    let _ = server.wait();
    let _ = std::fs::remove_dir_all(project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    serde_json::from_slice(&out.stdout).unwrap()
}

/// `<Live>` regions in Chromium (tests/differential/client/live-regions.mjs): after load exactly
/// one request to the subscription endpoint, carrying the page's region and answered unchanged; another
/// visitor's write shows on the next poll with no reload, and a client component's state, its node and
/// an input's text inside the region survive the update. With a realtime transport live, a comment
/// approved on the server shows at once on the `wp:comments` notice, not after the safety poll.
#[test]
fn live_regions_update_in_the_browser() {
    let seen = drive_live_regions("browser", "live-regions.mjs", &[]);
    assert_eq!(seen["errors"], serde_json::json!([]), "{seen}");
    // The GET supplies the HTML. Its first subscription request checks the seed by hash once.
    assert_eq!(
        seen["first"],
        serde_json::json!({ "requests": 1, "regions": ["board"], "answer": ["unchanged"], "beforePoll": true, "rendered": 1 }),
        "{seen}"
    );
    // A cached copy taken before a write: its first request brings the region current, no poll.
    assert_eq!(
        (&seen["stale"]["cachedHasAda"], &seen["stale"]["requests"]),
        (&serde_json::json!(false), &serde_json::json!(1)),
        "{seen}"
    );
    assert_eq!(
        (&seen["write"], &seen["after"]),
        (
            &serde_json::json!(201),
            &serde_json::json!({ "signatures": ["Grace"], "counter": "clicked 1", "sameCounterNode": "same node", "draft": "half a sentence", "reloaded": 1 })
        ),
        "{seen}"
    );
    let answers = seen["answers"].as_array().unwrap();
    assert!(
        answers.len() >= 2
            && answers.last() == Some(&serde_json::json!(["changed"]))
            && answers[..answers.len() - 1]
                .iter()
                .all(|answer| *answer == serde_json::json!(["unchanged"])),
        "unchanged polls swap nothing before the write arrives: {seen}"
    );
    // A background tab costs nothing until it is shown; then one request carries its region and a
    // stale region updates.
    assert_eq!(
        seen["background"],
        serde_json::json!({ "whileHidden": 0, "afterShown": 1, "regions": 1 }),
        "{seen}"
    );
    // A prerendered page asks nothing until activated; a page restored from the back/forward cache
    // (the old HTML, the old seed) asks once on `pageshow` and its stale region updates.
    assert_eq!(
        seen["prerendered"],
        serde_json::json!({ "beforeActivation": 0, "afterActivation": 1, "regions": 1 }),
        "{seen}"
    );
    assert_eq!(seen["restored"], serde_json::json!({ "asked": 1 }), "{seen}");
    // Signing in through WordPress's login: the region is the signed-in visitor's (a draft only an
    // editor reads), and its first ask is answered for that visitor.
    assert_eq!(
        (&seen["draft"], &seen["signIn"]["out"], &seen["signIn"]["in"]),
        (
            &serde_json::json!(204),
            &serde_json::json!(false),
            &serde_json::json!(true)
        ),
        "{seen}"
    );
    let transport = &seen["transport"];
    assert_eq!(
        (&transport["before"], &transport["after"], &transport["asked"]),
        (
            &serde_json::json!([]),
            &serde_json::json!(["Approved live"]),
            &serde_json::json!(1)
        ),
        "{seen}"
    );
    assert!(
        transport["ms"].as_u64().unwrap() < 10_000,
        "on the notice, not the 60 s safety poll: {seen}"
    );
}

/// What every kind of row leaves on the page in tests/differential/client/live-rows.mjs, plus `more`.
/// Rows of records inside `<Live>`, each with a `<Link>` and two forms, after another visitor renames,
/// removes and adds records: every row is about one record, as on a fresh load. Typed text, focus and
/// a failed submit's message stay with their record and go when it goes. An update neither cancels a
/// clicked link nor scrolls the page.
#[test]
fn live_rows_follow_their_records() {
    assert_eq!(
        drive_live_regions("plain", "live-rows.mjs", &["/plain"]),
        serde_json::json!({
            "errors": [],
            "rows": { "named": true, "renamed": true, "removed": true, "added": true, "left": "C,D" },
            "a form sent after rows came and went": true,
            "typed text and caret follow the record": ["for B", "for C", "B2 note"],
            "a record added above": [true, "", "for A", "for C", "A note"],
            "a focused link": "B B",
            "typed text goes with its record": ["", "BODY"],
            "a field left after typing, and one nobody edited": ["A2", "mine"],
            "a field outside the forms": "typed",
            "a focused button": ["B Remove B", "BODY"],
            "a form that failed to send": ["B", "B"],
            "a link clicked during an update": true,
            "the scroll position at a fragment": 0,
            "a record whose text looks like a component": "for B",
            "a record named by the button": "for C",
        })
    );
}

/// Rows in a region a layout keeps while its page changes. What the visitor types is saved to the record
/// they typed it for; a form that names no record keeps its text when its hidden field changes; an update
/// waits for the page of the last link clicked, still shows on it, and never takes the focus back.
#[test]
fn live_rows_keep_what_a_visitor_is_doing() {
    assert_eq!(
        drive_live_regions("panels", "live-rows.mjs", &["/panels"]),
        serde_json::json!({
            "errors": [],
            "typing in a row's form": [[true, false], "mine, still,C"],
            "a form whose hidden field follows the list": ["half a message", "note"],
            "two links clicked in turn": ["/panels/2/", "A,B,C,D"],
            "a record that goes while a link loads": "B2,C",
            "focus moved on during an update": "hello",
        })
    );
}

/// Rows keyed by their place, rows with no key, and a form about the newest record: what a visitor
/// typed for one record is saved to that record after others come and go, also when the button or a select
/// names it, or the action refused it first. Ticks stay on their records. A form nothing waits in any more
/// is about the newest record again.
#[test]
fn live_forms_save_to_the_record_they_were_typed_for() {
    assert_eq!(
        drive_live_regions("turns", "live-rows.mjs", &["/turns"]),
        serde_json::json!({
            "errors": [],
            "typed for B in .placed, A removed": "mine,C",
            "typed for B in .shown, A removed": "mine,C",
            "a reply to the newest, and a newer one arrives": ["A,B,mine,D", "A,B,mine,next"],
            "a form nobody filled in follows the newest": "A,B,C,for D",
            "a reply whose button names the record": "A,B,mine,D",
            "a reply to a chosen record that goes": "A,B",
            "a refused reply, corrected after a newer record": ["A,B,C", "A,B,mine,D"],
            "refused text after another record's change, then cleared": ["much too long", "A2,B,C,for D"],
            "records ticked in a list": true,
            "a field outside its form": "A,B,mine,D",
            "typed in a region of its own, two records arrive": "A,B,mine,D,E",
            "a kept form and a click on a fragment": "A,B,mine,D",
            "a reply, a newer record and Back from a fragment": "A,B,mine,D",
            "a name typed over another, a rename and Back from a fragment": "mine,B,C",
            "a refused reply after a link and Back": ["much too long", "error"],
            "a kept form after a link and Back": "A,B,C,for D",
            "a kept form after two quick clicks and Back": "A,B,C,for D",
            "a kept form that is emptied": "A,B,C,for D",
            "a kept form that is cleared": "A,B,C,for D",
            "three messages in turn": ["", "", ""],
            "a sent form that changes nothing": ["Report C", "Report D"],
            "the cursor in a name, and the row above goes": "Bx,C",
            "a switch another visitor turned on, turned off": ["Turn off, off", "off,B,C", "Turn on, on"],
            "a field beside its form, and the row above goes": "mine,C",
            "rows told apart by their id": ["Save B: for B", "Save C: for C"],
            "a form with a field named elements": true,
        })
    );
}

/// A submit after an update: a component about the record it changed still works, an open dialog stays open,
/// refused or not. A region updates whatever the fields of its forms are named, and a component
/// in a row still starts, opens and goes.
#[test]
fn live_forms_draw_over_an_update() {
    assert_eq!(
        drive_live_regions("sent", "live-rows.mjs", &["/sent"]),
        serde_json::json!({
            "errors": [],
            "a component whose record a form renames": ["D 1", "D2 1", "E 1"],
            "the same, when the update before only changed a name": "C2 1",
            "a dialog opened with show, whose form is refused, then sent": [true, true, "A,B,C,D2"],
            "a dialog opened with showModal, whose form is refused, then sent": [true, true, "A,B,C,D2"],
            "a text typed over another, when a form beside it is sent": ["A2,B,C,D,E", "mine"],
            "what is beside a region whose rows come and go": [3, "tiles"],
            "what is beside rows with a component the server numbers": [4, "tiles", "false true,true true"],
            "rows that get a component and lose it": [["A,B,C,D", "A,xB+,C,D", "A,B,C,D", "B,C,D"], true],
            "a text in another row, when a submit brings the first component": ["mine", "xA,B,mine"],
            "a text in another row, when a submit takes the last component": ["mine", "A,B,mine"],
            "the rows after a component went and two submits": ["B|Save B,C3|Save C3", "B,C3"],
            "a text in a row with a key of the page's own, and a record above": "A,mine,C,D",
            "a text in a region inside one with a component": "A2:,B:mine,C:",
            "the forms after a kept one, a first component and a submit": "xB2|Save xB2,C|Save C",
            "a text whose record goes to another list": ["", "", "for B"],
            "another page's content after Back, Forward and a failed poll": ["Room 2", "2"],
            "typing in a row whose place changes": [["hello you", true]],
            "a text whose form goes while a record with the same forms comes": "",
            "fields named like something of their form": ["D,D,D", "E,E,E"],
        })
    );
}

/// A region inside a React component keeps what is typed in it, and so do components beside a region that
/// updates or sends a form.
#[test]
fn live_regions_beside_react_components() {
    require_playwright();
    let project = fixture("live-regions", "react");
    for file in ["package.json", "package-lock.json"] {
        std::fs::copy(
            root().join("tests/fixtures/react-islands").join(file),
            project.join(file),
        )
        .unwrap();
    }
    std::fs::write(
        project.join("sp/components/Box.tsx"),
        r#""use client";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
export const islandRuntime = "react";
export function Box({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return <section className="box" data-ready={ready || undefined}><button type="button" className="count" onClick={() => setCount(count + 1)}>{`used ${count}`}</button>{children}</section>;
}
"#,
    )
    .unwrap();
    std::fs::write(
        project.join("sp/components/Target.tsx"),
        r#""use client";
export const islandRuntime = "react";
export function Target({ to }: { to: number }) {
  return <input type="hidden" name="id" value={to} />;
}
"#,
    )
    .unwrap();
    std::fs::write(
        project.join("sp/components/Dialog.tsx"),
        r#""use client";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
export const islandRuntime = "react";
export function Dialog({ children }: { children: ReactNode }) {
  const [at, setAt] = useState<HTMLElement | null>(null);
  useEffect(() => setAt(document.body), []);
  return at && createPortal(<div role="dialog">{children}</div>, at);
}
"#,
    )
    .unwrap();
    std::fs::create_dir_all(project.join("sp/app/react")).unwrap();
    std::fs::write(
        project.join("sp/app/react/page.tsx"),
        r#"import { db } from "spacepress/server";
import { Link, Live } from "spacepress/app";
import { rename } from "../../actions";
import { Box } from "../../components/Box";
export default async function Page() {
  const all = await db.signatures.list({ orderBy: { id: "asc" } });
  return (
    <main>
      <Live id="react"><ul>{all.map((s) => <li key={s.id}>{s.name}</li>)}</ul></Live>
      <p>{all.slice(0, 1).map((s) => <Link href={`/panels/${s.id}`}>{s.name}</Link>)}</p>
      <Box>
        <Live id="inside">
          <form action={rename} className="inside">
            <input type="hidden" name="id" value={all.at(-1)?.id ?? 0} />
            <textarea name="name" />
            <button type="submit">Reply</button>
          </form>
        </Live>
      </Box>
    </main>
  );
}
"#,
    )
    .unwrap();
    std::fs::write(
        project.join("sp/components/Reply.tsx"),
        r#""use client";
import { useState } from "react";
export const islandRuntime = "react";
export function Reply({ to }: { to: string }) {
  const [text, setText] = useState("");
  return <div className="own"><textarea value={text} onChange={(event) => setText(event.target.value)} /><button type="button">{`Reply to ${to}`}</button></div>;
}
"#,
    )
    .unwrap();
    for (name, imports, body) in [
        (
            "two",
            r#"import { Link, Live } from "spacepress/app";
import { Reply } from "../../components/Reply";"#,
            r#"<Live id="one"><ul>{all.map((s) => <li key={s.id}><Link href={`/panels/${s.id}`}>{s.name}</Link></li>)}</ul></Live><Live id="two"><p>{all.length}</p><Reply to="all" /><form action={rename} className="two"><input type="hidden" name="id" value={all[2]?.id ?? 0} /><input name="name" /><button type="submit">Save {all[2]?.name}</button></form></Live>"#,
        ),
        (
            "still",
            r#"import { Live } from "spacepress/app";
import { Dialog } from "../../components/Dialog";
import { Target } from "../../components/Target";"#,
            r#"<Live id="still"><ul>{all.map((s) => <li key={s.id}>{s.name}</li>)}</ul></Live><section className="still"><Target to={7} /></section><Dialog><form action={rename} className="dialog"><input type="hidden" name="id" value={1} /><textarea name="name" /></form></Dialog>"#,
        ),
    ] {
        std::fs::create_dir_all(project.join("sp/app").join(name)).unwrap();
        std::fs::write(
            project.join("sp/app").join(name).join("page.tsx"),
            format!(
                r#"import {{ db }} from "spacepress/server";
import {{ rename }} from "../../actions";
{imports}
export default async function Page() {{
  const all = await db.signatures.list({{ orderBy: {{ id: "asc" }} }});
  return <main>{body}</main>;
}}
"#
            ),
        )
        .unwrap();
    }
    let installed = Command::new(if cfg!(windows) { "npm.cmd" } else { "npm" })
        .args(["ci", "--ignore-scripts", "--no-audit", "--no-fund"])
        .current_dir(&project)
        .output()
        .unwrap();
    assert!(
        installed.status.success(),
        "{}",
        String::from_utf8_lossy(&installed.stderr)
    );
    let out = first()
        .arg("build")
        .arg(&project)
        .env("SP_FRONTEND_CACHE", root().join("target/sp-frontend"))
        .output()
        .unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    assert_eq!(
        serve_live_regions(project, "live-rows.mjs", &["/react"]),
        serde_json::json!({
            "errors": [],
            "a region in a component": ["mine, still", "A,B,mine, still,D"],
            "components outside the region": ["mine", 1],
            "a component's text, when a form in its region is sent": "mine",
        })
    );
}

/// `<Live>` without a literal id, or inside a client component, is a build error at the element.
#[test]
fn refuses_live_regions_it_cannot_name() {
    let dir = std::env::temp_dir().join(format!("spacepress-live-reject-{}", std::process::id()));
    let page = |body: &str| {
        format!("import {{ Live }} from \"spacepress/app\";\nexport default function Home() {{\n  return {body};\n}}\n")
    };
    rejects(
        &dir,
        &[("sp/app/page.tsx", &page("<Live><p>x</p></Live>"))],
        "`<Live>` needs an `id`",
        "sp/app/page.tsx:3:",
    );
    rejects(
        &dir,
        &[("sp/app/page.tsx", &page("<Live id=\"Not Ok\"><p>x</p></Live>"))],
        "`<Live id>` is a literal id",
        "sp/app/page.tsx:3:",
    );
    let _ = std::fs::remove_dir_all(dir);
}

/// `<Pagination>` without the numbers it needs, or with the wrong types, is a build error at the prop.
#[test]
fn refuses_pagination_without_its_numbers() {
    let dir = std::env::temp_dir().join(format!("spacepress-pagination-reject-{}", std::process::id()));
    let page = |body: &str| {
        format!(
            "import {{ Pagination }} from \"spacepress/app\";\nexport default function Home() {{\n  return {body};\n}}\n"
        )
    };
    rejects(
        &dir,
        &[("sp/app/page.tsx", &page("<Pagination page={1} />"))],
        "`<Pagination>` needs `pages`",
        "sp/app/page.tsx:3:",
    );
    rejects(
        &dir,
        &[("sp/app/page.tsx", &page("<Pagination page={\"2\"} pages={4} />"))],
        "`<Pagination page>` takes a number",
        "sp/app/page.tsx:3:",
    );
    rejects(
        &dir,
        &[(
            "sp/app/page.tsx",
            &page("<Pagination page={1} pages={4} href=\"/x\" />"),
        )],
        "`<Pagination>` has no prop `href`",
        "sp/app/page.tsx:3:",
    );
    let _ = std::fs::remove_dir_all(dir);
}

/// A React component PHP renders as nothing doesn't stop a page that works: one it is hidden on, one
/// that redirects first, one whose layout replaces it, and one a React entry renders in full, also
/// through a file that compiles for PHP too.
#[test]
fn pages_answer_with_a_react_component_php_renders_as_nothing() {
    let project = fixture("react-islands", "blank");
    for dir in ["browser", "sp"] {
        std::fs::remove_dir_all(project.join(dir)).unwrap();
    }
    write_files(
        &project,
        &[
            (
                "spacepress.config.ts",
                "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"sandbox\" });\n",
            ),
            (
                "sp/components/Zebra.tsx",
                "\"use client\";\nimport React, { useState } from \"react\";\nexport default function Zebra({ show = true }: { show?: boolean }) { const [n, setN] = useState(8); if (!show) return null; return <button onClick={() => setN(n + 1)}>Zebra{n}</button>; }\n",
            ),
            (
                "sp/components/Apple.tsx",
                "/** @jsxImportSource react */\nimport Zebra from \"./Zebra\";\nexport function Apple() { return <div>Wrapper<Zebra /></div>; }\n",
            ),
            (
                "sp/components/Stage.tsx",
                "\"use client\";\nimport React from \"react\";\nimport { Apple } from \"./Apple\";\nimport Zebra from \"./Zebra\";\nexport function Stage() { return <section>Parent<Apple /><Zebra /></section>; }\n",
            ),
            (
                "sp/app/page.tsx",
                "import { Stage } from \"../components/Stage\";\nimport Zebra from \"../components/Zebra\";\nexport default function Page() { return <main><h1>Working</h1><Stage /><Zebra show={false} /></main>; }\n",
            ),
            (
                "sp/app/moved/page.tsx",
                "import { redirect } from \"spacepress/app\";\nimport Zebra from \"../../components/Zebra\";\nconst moved = true;\nexport default function Moved() { if (moved) redirect(\"/\"); return <main><Zebra /></main>; }\n",
            ),
            (
                "sp/app/closed/layout.tsx",
                "export default function Closed() { return <main>Maintenance</main>; }\n",
            ),
            (
                "sp/app/closed/page.tsx",
                "import Zebra from \"../../components/Zebra\";\nexport default function Page() { return <main><Zebra /></main>; }\n",
            ),
        ],
    );
    let installed = Command::new(if cfg!(windows) { "npm.cmd" } else { "npm" })
        .args(["ci", "--ignore-scripts", "--no-audit", "--no-fund"])
        .current_dir(&project)
        .output()
        .unwrap();
    assert!(
        installed.status.success(),
        "{}",
        String::from_utf8_lossy(&installed.stderr)
    );
    let types = root().join("tests/host-types/node_modules/@types/react");
    assert!(types.is_dir(), "run npm ci --prefix tests/host-types");
    for package in ["@types/react", "csstype"] {
        let from = root().join("tests/host-types/node_modules").join(package);
        common::copy_tree(&from, &project.join("node_modules").join(package), &[]);
    }
    for command in ["build", "check"] {
        let out = first()
            .arg(command)
            .arg(&project)
            .env("SP_FRONTEND_CACHE", root().join("target/sp-frontend"))
            .output()
            .unwrap();
        let stderr = String::from_utf8_lossy(&out.stderr);
        let hint = "hint: sp/components/Zebra.tsx: `Zebra` renders nothing on the server";
        assert!(
            out.status.success() && stderr.matches(hint).count() == 1,
            "{command}: {stderr}"
        );
    }
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M", "-r"])
        .arg("require $argv[1]; $site = wpSite('react-blank', array('wpContent' => $argv[2])); $site->startServer(); $out = array(); foreach (array('/', '/moved/', '/closed/') as $path) { $page = wpGet($site->url() . $path); preg_match('~<main.*</main>~s', $page['body'], $main); $out[] = array($page['status'], str_replace($site->url(), '', (string) $page['location']), $main[0] ?? ''); } echo json_encode($out, JSON_UNESCAPED_SLASHES); $site->destroy();")
        .arg(root().join("tests/php/wp.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(project);
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap_or_else(|_| {
        panic!(
            "{}{}",
            String::from_utf8_lossy(&out.stdout),
            String::from_utf8_lossy(&out.stderr)
        )
    });
    use serde_json::json;
    let home = seen[0][2].as_str().unwrap();
    assert_eq!(seen[0][0], 200, "{seen}");
    assert!(home.starts_with("<main><h1>Working</h1>"), "{seen}");
    assert!(
        home.contains(
            "<section>Parent<div>Wrapper<button>Zebra<!-- -->8</button></div><button>Zebra<!-- -->8</button></section>"
        ),
        "{seen}"
    );
    assert_eq!(home.matches("<button>").count(), 2, "{seen}");
    assert_eq!(seen[1], json!([302, "/", ""]), "{seen}");
    assert_eq!(seen[2], json!([200, "", "<main>Maintenance</main>"]), "{seen}");
}

/// What the build drew without a visitor or the network (packages/frontend/src/draw.mjs) reaches only a visitor whose
/// own page shows it: not one who is redirected, refused or told that there is nothing, nor one whose request says more.
/// Text from a page that the proxy refuses doesn't reach a public one through a module both use.
#[test]
fn a_drawing_never_says_more_than_the_visitors_own_page() {
    let project = fixture("react-islands", "drawn");
    for dir in ["browser", "sp"] {
        std::fs::remove_dir_all(project.join(dir)).unwrap();
    }
    let page = |first: &str, who: &str| {
        format!(
            "\"use javascript\";\nimport {{ notFound, redirect }} from \"spacepress/app\";\nimport {{ cookies, headers }} from \"spacepress/server\";\nimport {{ Card }} from \"../../components/Card\";\nasync function load() {{ try {{ return await (await fetch(\"https://api.invalid/data\")).json(); }} catch {{ return undefined; }} }}\nexport default async function Page() {{ {first} const got = headers().get(\"x-data\"); const data = got ? {{ text: got }} : await load(); return <Card json={{JSON.stringify({{ data, who: {who} }})}} />; }}\n"
        )
    };
    let pages = [
        ("open", page("", "\"all\"")),
        ("header", page("", "headers().get(\"x-who\") ?? \"nobody\"")),
        (
            "moved",
            page(
                "if (cookies().get(\"in\")?.value !== \"yes\") redirect(\"/open\", 307);",
                "\"all\"",
            ),
        ),
        (
            "gone",
            page("if (cookies().get(\"in\")?.value !== \"yes\") notFound();", "\"all\""),
        ),
    ];
    write_files(
        &project,
        &[
            (
                "spacepress.config.ts",
                "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"drawn\", reactApp: \"next\", trailingSlash: false });\n",
            ),
            (
                "sp/components/Card.tsx",
                "/** @jsxImportSource react */\n\"use client\";\nexport const islandRuntime = \"react\";\nfunction View({ data, who }: { data?: { text: string }; who: string }) { return <section><h2>Plan for {who}</h2>{data ? <p>{data.text}</p> : <p>Sign in first</p>}</section>; }\nexport function Card({ json }: { json: string }) { return <View {...JSON.parse(json)} />; }\n",
            ),
            (
                "sp/app/proxy.ts",
                "import type { ProxyResult, RouteRequest } from \"spacepress/app\";\nexport const matcher = [\"/closed\"];\nexport default async function proxy(request: RouteRequest): Promise<ProxyResult> { return (request.headers[\"cookie\"] ?? \"\").includes(\"in=yes\") ? {} : new Response(\"Not for you\", { status: 403 }); }\n",
            ),
            ("sp/lib/store.ts", "export const store: { title?: string } = {};\n"),
            (
                "sp/components/Announce.tsx",
                "/** @jsxImportSource react */\n\"use client\";\nimport { store } from \"../lib/store\";\nexport const islandRuntime = \"react\";\nexport function Announce({ text }: { text: string }) { store.title = text; return <h2>{text}</h2>; }\n",
            ),
            (
                "sp/components/Crumb.tsx",
                "/** @jsxImportSource react */\n\"use client\";\nimport { store } from \"../lib/store\";\nexport const islandRuntime = \"react\";\nexport function Crumb({ at }: { at: string }) { return <h2>{at} {store.title ?? \"nothing\"}</h2>; }\n",
            ),
            (
                "sp/app/closed/page.tsx",
                "import { Announce } from \"../../components/Announce\";\nexport default function Page() { return <Announce text=\"BOARD-LAYOFFS\" />; }\n",
            ),
            // A provider around every page, with a value from the request, and one of a page's own.
            (
                "sp/app/(plan)/layout.tsx",
                "\"use javascript\";\nimport type { ReactNode } from \"spacepress/app\";\nimport { cookies } from \"spacepress/server\";\nimport { Give } from \"../../components/Plan\";\nexport default function Layout({ children }: { children: ReactNode }) { return <main><Give plan={cookies().get(\"plan\")?.value ?? \"none\"}>{children}</Give></main>; }\n",
            ),
            (
                "src/plan.ts",
                "import { createContext } from \"react\";\nexport const Plan = createContext(\"default\");\n",
            ),
            (
                "sp/components/Plan.tsx",
                "/** @jsxImportSource react */\n\"use client\";\nimport type { ReactNode } from \"spacepress/app\";\nimport { Plan } from \"../../src/plan\";\nexport const islandRuntime = \"react\";\nexport function Give({ plan, children }: { plan: string; children?: ReactNode }) { return <Plan.Provider value={plan}>{children as any}</Plan.Provider>; }\n",
            ),
            (
                "sp/components/Door.tsx",
                "/** @jsxImportSource react */\n\"use client\";\nimport { useContext } from \"react\";\nimport { Plan } from \"../../src/plan\";\nexport const islandRuntime = \"react\";\nexport function Door({ children }: { children?: string }) { const plan = useContext(Plan); return <h2>{plan === \"pro\" ? \"ARTICLE\" : \"Subscribe\"} {plan} {children}</h2>; }\n",
            ),
            (
                "sp/app/(plan)/root/page.tsx",
                "import { Door } from \"../../../components/Door\";\nexport default function Page() { return <Door>text</Door>; }\n",
            ),
            (
                "sp/app/(plan)/fixed/page.tsx",
                "import { Give } from \"../../../components/Plan\";\nimport { Door } from \"../../../components/Door\";\nexport default function Page() { return <Give plan=\"pro\"><p><Door>text</Door></p></Give>; }\n",
            ),
            // Two that share a variable, and two that share a package's store. What they write can depend on a cookie.
            (
                "src/session.ts",
                "export const session: { member: boolean } = { member: true };\n",
            ),
            (
                "sp/components/Session.tsx",
                "/** @jsxImportSource react */\n\"use client\";\nimport { session } from \"../../src/session\";\nimport { set } from \"keeper\";\nexport const islandRuntime = \"react\";\nexport function Session({ kind, member }: { kind: string; member: boolean }) { if (kind === \"file\") session.member = member; else set(member); return null; }\n",
            ),
            (
                "sp/components/Report.tsx",
                "/** @jsxImportSource react */\n\"use client\";\nimport { session } from \"../../src/session\";\nimport { get } from \"keeper\";\nexport const islandRuntime = \"react\";\nexport function Report({ kind }: { kind: string }) { return <h2>{(kind === \"file\" ? session.member : get()) ? \"OPEN THE REPORT\" : \"SIGN UP FIRST\"}</h2>; }\n",
            ),
            (
                "sp/app/shares/file/page.tsx",
                "import { Session } from \"../../../components/Session\";\nimport { Report } from \"../../../components/Report\";\nexport default function Page() { return <><Session kind=\"file\" member={false} /><Report kind=\"file\" /></>; }\n",
            ),
            (
                "sp/app/shares/package/page.tsx",
                "\"use javascript\";\nimport { cookies } from \"spacepress/server\";\nimport { Session } from \"../../../components/Session\";\nimport { Report } from \"../../../components/Report\";\nexport default function Page() { return <><Session kind=\"package\" member={cookies().get(\"in\") !== undefined} /><Report kind=\"package\" /></>; }\n",
            ),
            (
                "sp/app/shares/none/page.tsx",
                "import { Report } from \"../../../components/Report\";\nexport default function Page() { return <Report kind=\"file\" />; }\n",
            ),
            (
                "sp/app/(plan)/member/page.tsx",
                "\"use javascript\";\nimport { cookies } from \"spacepress/server\";\nimport { Give } from \"../../../components/Plan\";\nimport { Door } from \"../../../components/Door\";\nexport default function Page() { return <Give plan={cookies().get(\"in\") ? \"free\" : \"pro\"}><Door>text</Door></Give>; }\n",
            ),
            // The same without a request: one file made ahead, and one page that shared caches may keep.
            (
                "sp/app/kept/layout.tsx",
                "import type { ReactNode } from \"spacepress/app\";\nimport { Give } from \"../../components/Plan\";\nexport default function Layout({ children }: { children: ReactNode }) { return <Give plan=\"pro\">{children}</Give>; }\n",
            ),
            (
                "sp/app/kept/file/page.tsx",
                "import { Door } from \"../../../components/Door\";\nexport const prerender = true;\nexport default function Page() { return <Door>file</Door>; }\n",
            ),
            (
                "sp/app/kept/shared/page.tsx",
                "import { Give } from \"../../../components/Plan\";\nimport { Door } from \"../../../components/Door\";\nexport default function Page() { return <Give plan=\"free\"><Door>shared</Door></Give>; }\n",
            ),
            (
                "sp/app/before/page.tsx",
                "import { Crumb } from \"../../components/Crumb\";\nexport default function Page() { return <Crumb at=\"before\" />; }\n",
            ),
            (
                "sp/app/(plan)/public/page.tsx",
                "import { Crumb } from \"../../../components/Crumb\";\nexport default function Page() { return <Crumb at=\"public\" />; }\n",
            ),
            (
                "sp/app/members/page.tsx",
                "import { Card } from \"../../components/Card\";\nexport const access = \"subscriber\";\nexport default function Page() { return <Card json={JSON.stringify({ who: \"members\" })} />; }\n",
            ),
        ],
    );
    for (name, text) in &pages {
        write_files(&project, &[(&format!("sp/app/{name}/page.tsx"), text)]);
    }
    let installed = Command::new(if cfg!(windows) { "npm.cmd" } else { "npm" })
        .args(["ci", "--ignore-scripts", "--no-audit", "--no-fund"])
        .current_dir(&project)
        .output()
        .unwrap();
    assert!(
        installed.status.success(),
        "{}",
        String::from_utf8_lossy(&installed.stderr)
    );
    // `npm ci` would remove it.
    write_files(
        &project,
        &[
            (
                "node_modules/keeper/package.json",
                "{\"name\":\"keeper\",\"version\":\"1.0.0\",\"type\":\"module\",\"main\":\"index.js\"}\n",
            ),
            (
                "node_modules/keeper/index.js",
                "let member = true;\nexport const set = (next) => { member = next; };\nexport const get = () => member;\n",
            ),
        ],
    );
    let out = first()
        .arg("build")
        .arg(&project)
        .env("SP_FRONTEND_CACHE", root().join("target/sp-frontend"))
        .output()
        .unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    let asked = [
        ("/open", ""),
        ("/open", "X-Data: secret"),
        ("/header", ""),
        ("/header", "X-Who: Ada"),
        ("/moved", ""),
        ("/moved", "Cookie: in=yes"),
        ("/gone", ""),
        ("/gone", "Cookie: in=yes"),
        ("/members", ""),
        ("/closed", ""),
        ("/closed", "Cookie: in=yes"),
        ("/before", ""),
        ("/public", ""),
        ("/public", "Cookie: plan=pro"),
        ("/root", ""),
        ("/root", "Cookie: plan=pro"),
        ("/fixed", ""),
        ("/fixed", "Cookie: plan=pro"),
        ("/member", ""),
        ("/member", "Cookie: in=yes"),
        ("/kept/file", ""),
        ("/kept/shared", ""),
        ("/kept/shared", "Cookie: plan=free"),
        ("/shares/file", ""),
        ("/shares/package", ""),
        ("/shares/package", "Cookie: in=yes"),
        ("/shares/none", ""),
        // From here on the prebuilt file answers.
        ("/kept/file", "X-Again: 1"),
    ];
    let seen = ask(
        &project,
        &asked
            .iter()
            .flat_map(|(path, header)| {
                let build = (*header == "X-Again: 1").then(|| serde_json::json!(["/prebuild", "", "GET"]));
                build.into_iter().chain([serde_json::json!([path, header, "GET"])])
            })
            .collect(),
    );
    let _ = std::fs::remove_dir_all(&project);
    // A copy that others get holds what this render chose. One that depends on a cookie is never such a copy.
    let head = |what: &str, name: &str| seen[what]["headers"][name].as_str().unwrap_or("").to_string();
    assert_eq!(head("/kept/file", "x-spacepress-prebuilt"), "");
    assert_ne!(head("/kept/file X-Again: 1", "x-spacepress-prebuilt"), "");
    assert!(
        head("/kept/shared", "cache-control").contains("s-maxage"),
        "{}",
        seen["/kept/shared"]["headers"]
    );
    for path in ["/root", "/member"] {
        assert!(
            !head(path, "cache-control").contains("s-maxage"),
            "{path}: {}",
            seen[path]["headers"]
        );
    }
    let got = asked.map(|(path, header)| {
        let one = &seen[format!("{path} {header}").trim()];
        let body = one["body"].as_str().unwrap();
        // Drawn for a visitor whose own request failed as the build's did, and for no other.
        let failed = body.contains("<p>Sign in first");
        assert!(!failed || !header.starts_with("X-"), "{path} {header}: {body}");
        assert_eq!(
            path == "/open" && header.is_empty(),
            failed && path == "/open",
            "{path} {header}: {body}"
        );
        // React puts a comment between two texts.
        let drawn = body.replace("<!-- -->", "");
        (
            one["status"].as_u64().unwrap(),
            drawn
                .split("<h2>")
                .nth(1)
                .and_then(|rest| rest.split("</h2>").next())
                .unwrap_or("")
                .to_string(),
        )
    });
    let shown = |status: u64, text: &str| (status, text.to_string());
    assert_eq!(
        got,
        [
            shown(200, "Plan for all"),
            shown(200, ""),
            shown(200, "Plan for nobody"),
            shown(200, ""),
            shown(307, ""),
            shown(200, "Plan for all"),
            shown(404, ""),
            shown(200, "Plan for all"),
            shown(302, ""),
            shown(403, ""),
            shown(200, "BOARD-LAYOFFS"),
            shown(200, "before nothing"),
            shown(200, "public nothing"),
            // Another value around it could change what it shows.
            shown(200, ""),
            shown(200, "Subscribe none text"),
            shown(200, ""),
            shown(200, "ARTICLE pro text"),
            shown(200, ""),
            shown(200, "ARTICLE pro text"),
            shown(200, ""),
            shown(200, "ARTICLE pro file"),
            shown(200, "Subscribe free shared"),
            shown(200, "Subscribe free shared"),
            shown(200, "SIGN UP FIRST"),
            shown(200, "SIGN UP FIRST"),
            shown(200, ""),
            shown(200, "OPEN THE REPORT"),
            shown(200, "ARTICLE pro file"),
        ]
    );
}

/// A React island over a page PHP renders (G4 of the spacefast.com rebuild): `browser` in the
/// config builds the entry with the Vite the compiler ships, with no `@spacepress/frontend` in the
/// project, and bundles the project's own npm dependency (Motion). The page prints a pure view
/// (`Counter.view.tsx`) in PHP; that markup is React's `renderToStaticMarkup` of the same view and
/// props byte for byte; `hydrateRoot` adopts it with no recoverable error, keeps the server's
/// nodes, and the island responds to a click. A React component registered as a block also
/// mounts in SpacePress Admin, accepts inspector edits and reopens without a validation error.
#[test]
fn react_islands_hydrate_server_rendered_views() {
    require_playwright();
    let project = fixture("react-islands", "hydrate");
    // The project's own dependencies (React, Motion); the build tools come with the compiler.
    let installed = Command::new(if cfg!(windows) { "npm.cmd" } else { "npm" })
        .args(["ci", "--ignore-scripts", "--no-audit", "--no-fund"])
        .current_dir(&project)
        .output()
        .unwrap();
    assert!(
        installed.status.success(),
        "{}",
        String::from_utf8_lossy(&installed.stderr)
    );
    assert!(!project.join("node_modules/@spacepress").exists());
    // One toolchain install for every run on this checkout.
    let cache = root().join("target/sp-frontend");
    let out = first()
        .arg("build")
        .arg(&project)
        .env("SP_FRONTEND_CACHE", &cache)
        .output()
        .unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    let mut server = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/serve_built.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .stdout(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    let mut line = String::new();
    std::io::BufRead::read_line(&mut std::io::BufReader::new(server.stdout.take().unwrap()), &mut line).unwrap();
    let url = serde_json::from_str::<serde_json::Value>(&line).unwrap_or_else(|_| panic!("serve: {line}"))["url"]
        .as_str()
        .unwrap()
        .to_string();
    let out = Command::new("node")
        .arg(root().join("tests/differential/client/react-islands.mjs"))
        .arg(&url)
        .output()
        .unwrap();
    let _ = Command::new("kill").arg(server.id().to_string()).output();
    let _ = server.wait();
    let _ = std::fs::remove_dir_all(project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(
        seen["server"], seen["oracle"],
        "PHP and React render the view differently: {seen}"
    );
    assert!(
        seen["server"]
            .as_str()
            .unwrap()
            .starts_with(r#"<section class="counter" data-count="1""#),
        "{seen}"
    );
    assert_eq!(seen["recoverable"], serde_json::json!([]), "{seen}");
    assert_eq!(seen["console"], serde_json::json!([]), "{seen}");
    assert_eq!(seen["kept"], true, "{seen}");
    assert_eq!(
        seen["embeddedUrl"],
        format!("{url}/oracle/?view=docs#example"),
        "{seen}"
    );
    assert_eq!(seen["keptParent"], true, "{seen}");
    assert_eq!(
        (&seen["before"], &seen["after"], &seen["added"]),
        (
            &serde_json::json!("1"),
            &serde_json::json!("Visits: 2 clicks"),
            &serde_json::json!("Added 1")
        ),
        "{seen}"
    );
    assert_eq!(seen["saveStatus"], 200, "{seen}");
    assert_eq!(
        seen["savedBlock"],
        serde_json::json!({ "label": "Visitors", "valid": true }),
        "{seen}"
    );
    // The page loads only its own entry, from the app plugin.
    let scripts = seen["scripts"].as_array().unwrap();
    assert_eq!(scripts.len(), 1, "{seen}");
    assert!(
        scripts[0]
            .as_str()
            .unwrap()
            .contains("/spacepress-assets/entrypoints/counter-"),
        "{seen}"
    );
}

/// React islands while the WordPress router moves between pages: a page's plain elements never take over
/// an island's element or the reverse, so Back shows the page again; what a layout's island holds
/// stays; an island can ask for a page itself (`sp:navigate`); an address that isn't a page loads in
/// full; and two routes that end in the same name each answer at their own address.
#[test]
fn react_islands_survive_navigation() {
    require_playwright();
    let project = fixture("island-navigation", "navigation");
    let installed = Command::new(if cfg!(windows) { "npm.cmd" } else { "npm" })
        .args(["ci", "--ignore-scripts", "--no-audit", "--no-fund"])
        .current_dir(&project)
        .output()
        .unwrap();
    assert!(
        installed.status.success(),
        "{}",
        String::from_utf8_lossy(&installed.stderr)
    );
    let out = first()
        .arg("build")
        .arg(&project)
        .env("SP_FRONTEND_CACHE", root().join("target/sp-frontend"))
        .output()
        .unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    let mut server = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/serve_built.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .env(
            "SP_SERVE_MU",
            root().join("tests/differential/client/island-moves-mu.php"),
        )
        .stdout(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    let mut line = String::new();
    std::io::BufRead::read_line(&mut std::io::BufReader::new(server.stdout.take().unwrap()), &mut line).unwrap();
    let url = serde_json::from_str::<serde_json::Value>(&line).unwrap_or_else(|_| panic!("serve: {line}"))["url"]
        .as_str()
        .unwrap()
        .to_string();
    let out = Command::new("node")
        .arg(root().join("tests/differential/client/island-navigation.mjs"))
        .arg(&url)
        .output()
        .unwrap();
    let moves = Command::new("node")
        .arg(root().join("tests/differential/client/island-moves.mjs"))
        .arg(&url)
        .output()
        .unwrap();
    let _ = Command::new("kill").arg(server.id().to_string()).output();
    let _ = server.wait();
    let _ = std::fs::remove_dir_all(project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(
        seen,
        serde_json::json!({
            "descriptions": [["Plugin", "Home & garden"], ["Plugin"], ["Plugin", "About \"us\""], ["Plugin", "Home & garden"]],
            "kept": "total 1", "pushed": "#label", "document": "first document", "api": { "hello": "file" },
            "alone": "kept", "items": ["two", "three", "four"], "colors": ["rgb(1, 2, 3)", "rgb(1, 2, 3)"], "drawn": ["kept", 1], "slow": "/words/", "gets": [204, 200],
            "start": [
                [
                    "shared 1, bar 3, kept 1, own 3, item 3, same 5, mine 3, Words 3, inner 3",
                    "shared 3, bar 5, kept 3, own 5, item 5, same 7, mine 5, Words 3, inner 5"
                ],
                [
                    "shared 3, bar 5, kept 3, own 10, item 10, same 5, mine 10, Words 10, inner 10",
                    "shared 5, bar 7, kept 5, own 12, item 12, same 7, mine 12, Words 10, inner 12"
                ],
                [
                    "shared 5, bar 7, kept 5, own 3, item 3, same 5, mine 3, Words 3, inner 3",
                    "shared 7, bar 9, kept 7, own 5, item 5, same 7, mine 5, Words 3, inner 5"
                ],
                [
                    "shared 7, bar 9, kept 7, own 10, item 10, same 5, mine 10, Words 10, inner 10",
                    "shared 9, bar 11, kept 9, own 12, item 12, same 7, mine 12, Words 10, inner 12"
                ]
            ],
            "startKept": ["kept", 9, 0],
            "panel": [
                "drawn 1, built 1, CloseTold 1Remark 1: inside 1, stays 1",
                "drawn 3, built 3, CloseTold 1Remark 1: inside 1, stays 3",
                "Firsttext, Secondtext, CloseTold 2Remark 2: inside 2, stays 3",
                "Firsttext, Secondtext, Open, stays 5!",
                "drawn 1, built 1, CloseTold 1Remark 1: inside 1, stays 1",
                "kept",
                "drawn 1, built 1, CloseTold 1Remark 1: inside 1, stays 1",
                "Firsttext, Secondtext, CloseTold 2Remark 2: inside 2, stays 1"
            ],
            "panelWithoutKeys": [
                "drawn 1, built 1, CloseTold 1Remark 1: inside 1, stays 1",
                "drawn 3, built 3, CloseTold 1Remark 1: inside 1, stays 3",
                "Firsttext, Secondtext, CloseTold 2Remark 2: inside 2, stays 3",
                "Firsttext, Secondtext, Open, stays 5!",
                "drawn 1, built 1, CloseTold 1Remark 1: inside 1, stays 1",
                "kept",
                "drawn 1, built 1, CloseTold 1Remark 1: inside 1, stays 1",
                "Firsttext, Secondtext, CloseTold 2Remark 2: inside 2, stays 1"
            ],
            "/about/": [200, false], "/home/about/": [200, true], "errors": []
        })
    );
    assert!(moves.status.success(), "{}", String::from_utf8_lossy(&moves.stderr));
    let seen: serde_json::Value = serde_json::from_slice(&moves.stdout).unwrap();
    assert_eq!(
        seen,
        serde_json::json!({
            // Stylesheets that scripts added keep the state the scripts gave them.
            "sameByIsland": ["rgb(1, 2, 3)", true], "sameByLink": ["rgb(1, 2, 3)", true], "form": ["rgb(1, 2, 3)", true],
            "theme": ["dark", "dark", "dark"], "themeAfterSlow": ["light", "/styled Styled"], "themeBeforeSlow": ["dark", "/styled Styled"],
            "themeAtOnce": ["dark", "rgb(1, 2, 3)", "/styled Styled"], "themeBackAtOnce": ["dark", "/styled Styled"],
            "themeSwitchedAtOnce": ["light", "/styled Styled"],
            "themeFragmentAtOnce": ["dark", "/styled#part Styled"], "themeFragmentLoading": ["dark", "/words Words"],
            "themeLiveAtOnce": ["dark", true, "/live Live"], "released": true,
            // Back wins until the page is shown, and a new fragment or address isn't Back.
            "fragment": "/words Words", "fragmentBack": "/styled#a Styled", "address": "/words Words", "addressByLink": "/words Words",
            "backByLink": "/styled?t=1 Styled", "backByIsland": ["/styled?t=1 Styled", 1],
            "backAtStyles": "/styled?t=1 Styled", "backAtRouter": "/styled?t=1 Styled",
            // An island that is left before React has taken over its HTML.
            "backAtStart": ["/words Words", ["/waits/", true, 1]], "removedAtStart": ["/waits/", "?now=1", true],
            "wrongAtStart": ["#418"],
            // Plugins act on each address once (`init`, `wp_loaded`). Only app pages stay in the document, and only
            // with query names the app declares.
            "acts": {
                "nothing": [1, 1, false], "handler": [1, 1, false], "archive": [1, 1, false],
                "missing": [1, 1, true], "page": [1, 1, true],
                "unknown": [1, 1, false], "taken": [1, 1, false]
            },
            // The import map comes before the module preloads of an island and of `metadata.links`.
            "importMap": { "/styled/": ["importmap", "modulepreload"], "/preloaded/": ["importmap", "modulepreload"] },
            "oneReact": [true, true], "errors": []
        })
    );
}

/// The record's browser check: compiled client components on a real WordPress page, in Chromium
/// with `SCRIPT_DEBUG` (the Interactivity runtime's development build, the one that warns).
/// Hydration changes nothing in the server HTML, the runtime logs no warnings, a click calls the
/// server action and updates the label, effects and shared state follow state changes, a CSS
/// module's class switches with state and styles the element, and a reactive list and
/// conditionals re-render from their templates, keeping the server's elements.
#[test]
fn client_components_hydrate_in_the_browser() {
    require_playwright();
    let project = fixture("client-components", "browser");
    build(&project);
    let mut server = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/serve_built.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .env("SP_WP_SCRIPT_DEBUG", "1")
        .env("SP_SERVE_MU", root().join("tests/differential/client/browser-mu.php"))
        .stdout(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    let mut line = String::new();
    std::io::BufRead::read_line(&mut std::io::BufReader::new(server.stdout.take().unwrap()), &mut line).unwrap();
    let url = serde_json::from_str::<serde_json::Value>(&line).unwrap_or_else(|_| panic!("serve: {line}"))["url"]
        .as_str()
        .unwrap()
        .to_string();
    let out = Command::new("node")
        .arg(root().join("tests/differential/client/browser.mjs"))
        .arg(format!("{url}/"))
        .output()
        .unwrap();
    let _ = Command::new("kill").arg(server.id().to_string()).output();
    let _ = server.wait();
    let _ = std::fs::remove_dir_all(project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(seen["hydration"], serde_json::json!([]), "{seen}");
    assert_eq!(seen["warnings"], serde_json::json!([]), "{seen}");
    assert_eq!(
        (&seen["before"], &seen["after"]),
        (&serde_json::json!("♥ 1 like"), &serde_json::json!("♥ 141 likes"))
    );
    assert_eq!(
        (&seen["output"], &seen["items"], &seen["seen"]),
        (
            &serde_json::json!("4"),
            &serde_json::json!("2"),
            &serde_json::json!("40")
        )
    );
    // `ref={box}` on the `<output>`: a handler reads that element through `box.current`.
    assert_eq!(seen["ref"], "OUTPUT", "{seen}");
    // Handlers that call each other, on the runtime itself: the click's handler awaits one and
    // calls two more, and the one the mount callback started has finished by then.
    assert_eq!(
        seen["relay"],
        serde_json::json!({ "total": "210", "steps": "start,run,a,b,done", "shown": "105" }),
        "{seen}"
    );
    // The Later store under the real runtime: deferred callbacks keep the handler's scope.
    assert_eq!(seen["later"], "2 2 3,0,3 3 4 3 BUTTON 2 3 13 3", "{seen}");
    // The CSS module's class is renamed on both sides, and the stylesheet the page links applies.
    assert_eq!(
        (&seen["toggleBefore"], &seen["toggleAfter"]),
        (
            &serde_json::json!(["toggle_off", "rgb(10, 20, 30)", "off"]),
            &serde_json::json!(["toggle_on", "rgb(200, 40, 40)", "on"])
        ),
        "{seen}"
    );
    // A reactive list adds and drops items by key, and `&&` and `?:` switch their elements.
    let step = |books: &[&str], open: u64, count: Option<&str>, empty: u64| serde_json::json!({ "books": books, "open": open, "count": count, "empty": empty });
    assert_eq!(
        seen["shelfSteps"],
        serde_json::json!([
            step(&["1:Dune", "2:Emma"], 1, Some("2"), 0),
            step(&["1:Dune", "2:Emma", "3:Book 3"], 1, Some("3"), 0),
            step(&["1:Dune", "2:Emma", "3:Book 3"], 0, Some("3"), 0),
            step(&[], 0, None, 1),
            step(&["1:Book 1"], 1, Some("1"), 0),
        ]),
        "{seen}"
    );
    assert_eq!(
        seen["kept"], true,
        "the server-rendered item is kept, not re-created: {seen}"
    );
    // `useLive`: the server's answer is in the first render (not loading), and another visitor's
    // write reaches the page by the typed client's poll, with no reload.
    assert_eq!(
        seen["live"],
        serde_json::json!({ "before": ["Ada"], "loading": "no", "write": 200, "after": ["Ada", "Grace"], "polled": true }),
        "{seen}"
    );
    // A visitor's page runs the component's action as its Ability at core's run route, through
    // the client with no nonce (a signed-out page carries none, and stays cacheable); a
    // schema refusal is the client's typed error.
    assert_eq!(
        seen["abilityRuns"],
        serde_json::json!([
            "POST /wp-abilities/v1/abilities/clients/like/run no nonce",
            "POST /wp-abilities/v1/abilities/clients/like/run no nonce",
        ]),
        "{seen}"
    );
    assert_eq!(
        seen["refused"],
        serde_json::json!({ "typed": true, "status": 422, "code": "invalid_input" }),
        "{seen}"
    );
    // A static page in the same site: the client asks WordPress for the login session, a service
    // worker's cache never answers for another login, and one that replaces it is refused.
    assert_eq!(
        seen["staticPage"],
        serde_json::json!({
            "printed": 0,
            "visitor": null,
            "member": seen["signed"]["me"],
            "before": { "likes": 101 },
            "uploaded": "photo.txt",
            "after": { "status": 409, "code": "session_changed" },
            "refused": { "status": 409, "code": "session_changed" },
            "again": { "likes": 101 },
            "parts": { "size": 3_145_728, "stored": 1 },
            "halfway": { "status": 409, "code": "session_changed", "stored": 0 },
        }),
        "{seen}"
    );
    // Signed in, the page runs it at the same run route with the REST nonce the page prints for
    // the client; nothing lists the site's abilities first.
    assert_eq!(
        seen["signed"],
        serde_json::json!({
            "before": "♥ 1 like", "after": "♥ 141 likes", "me": "admin",
            "runs": [
                "POST /wp-abilities/v1/abilities/clients/like/run nonce",
            ],
        }),
        "{seen}"
    );
    // The typed client is served from the app plugin as a module the browser imports as is.
    assert_eq!(
        seen["client"],
        serde_json::json!([200, "text/javascript; charset=utf-8", "function", "function"]),
        "{seen}"
    );
}

/// A cached page names no account. Where the host lets SpacePress Identity's cookie sign in on the REST
/// API, a component's action keeps to the login the page was opened with, in Chromium with two accounts
/// (tests/differential/client/cached-page.mjs): once another one signs in, its next write is refused.
#[test]
fn a_cached_page_keeps_to_the_login_it_was_opened_with() {
    require_playwright();
    let project = fixture("client-components", "cached-page");
    build(&project);
    let hook = project.join("identity-cookie.php");
    let files = std::fs::read_to_string(root().join("tests/differential/client/browser-mu.php")).unwrap();
    std::fs::write(
        &hook,
        files + "add_filter( 'sp_identity_rest_cookie_auth', '__return_true' );\n",
    )
    .unwrap();
    let mut server = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/serve_built.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .env("SP_WP_IDENTITY", "1")
        .env("SP_SERVE_MU", &hook)
        .stdout(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    let mut line = String::new();
    std::io::BufRead::read_line(&mut std::io::BufReader::new(server.stdout.take().unwrap()), &mut line).unwrap();
    let url = serde_json::from_str::<serde_json::Value>(&line).unwrap_or_else(|_| panic!("serve: {line}"))["url"]
        .as_str()
        .unwrap()
        .to_string();
    let out = Command::new("node")
        .arg(root().join("tests/differential/client/cached-page.mjs"))
        .arg(format!("{url}/"))
        .output()
        .unwrap();
    let _ = Command::new("kill").arg(server.id().to_string()).output();
    let _ = server.wait();
    let _ = std::fs::remove_dir_all(project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(
        seen,
        serde_json::json!({
            "printed": ["api", "root", "session", "sse"],
            // Opening the page asks nothing; the first write asks once.
            "signedOut": { "reading": 0, "asked": [200], "writes": [{ "status": 200, "user": "0" }] },
            "accounts": true,
            "first": { "label": "♥ 141 likes", "writes": [{ "status": 200, "user": "editor" }] },
            // The page that never wrote sends no write at all; the other's is refused by the server.
            "after": { "writes": [{ "status": 409, "user": "editor" }] },
            "again": [{ "status": 200, "user": "author" }],
            "asked": [200, 409, 200],
            "parts": { "size": 3_145_728, "stored": 1 },
            "halfway": { "status": 409, "code": "session_changed", "stored": 0 },
        })
    );
}

/// The generated client outside WordPress (tests/differential/client/outside.mjs): Node with an
/// application password, and a visitor with no credential, against the site. Listing, paging and
/// creating rows and running an action each go to core's ability run route
/// (`/wp-json/wp-abilities/v1/abilities/<app>/…/run`) with the method the ability takes, `me` to the
/// app API's `/me`; a schema
/// refusal and a refused write come back as the client's typed error.
#[test]
fn the_client_outside_wordpress_runs_the_apps_abilities() {
    let project = fixture("client-components", "outside");
    build(&project);
    let mut server = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/wp.php"))
        .arg("serve")
        .arg(project.join("sp/dist/wp-content"))
        .arg("root=admin")
        .stdout(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    let mut line = String::new();
    std::io::BufRead::read_line(&mut std::io::BufReader::new(server.stdout.take().unwrap()), &mut line).unwrap();
    let served: serde_json::Value = serde_json::from_str(&line).unwrap_or_else(|_| panic!("serve: {line}"));
    let url = served["url"].as_str().unwrap().to_string();
    // `user:password`, as `Authorization: Basic` carries it.
    let password = served["users"]["root"]["appPassword"].as_str().unwrap().to_string();
    let out = Command::new("node")
        .arg(root().join("tests/differential/client/outside.mjs"))
        .arg(&url)
        .arg(&password)
        .arg(project.join("sp/_generated/client"))
        .output()
        .unwrap();
    let _ = Command::new("kill").arg(server.id().to_string()).output();
    let _ = server.wait();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(
        (&seen["before"], &seen["made"], &seen["after"], &seen["liked"]),
        (
            &serde_json::json!([]),
            &serde_json::json!("From Node"),
            &serde_json::json!(["From Node"]),
            &serde_json::json!(141)
        ),
        "{seen}"
    );
    assert_eq!(
        seen["page"],
        serde_json::json!({ "rows": ["From Node"], "cursor": null }),
        "{seen}"
    );
    assert_eq!(seen["seek"], seen["page"], "{seen}");
    assert_eq!(
        seen["me"],
        serde_json::json!({ "name": "root", "role": "admin" }),
        "{seen}"
    );
    assert_eq!(
        seen["refused"],
        serde_json::json!({ "typed": true, "status": 422, "code": "invalid_input" }),
        "{seen}"
    );
    assert_eq!(
        seen["visitor"],
        serde_json::json!({
            "read": ["From Node"], "liked": 101, "me": null,
            "update": { "typed": true, "status": 401, "code": "unauthenticated" },
        }),
        "{seen}"
    );
    assert_eq!(seen["caching"], serde_json::json!(["private"]), "{seen}");
    assert_eq!(
        seen["wrong"],
        serde_json::json!({ "typed": true, "status": 401, "code": "incorrect_password" }),
        "{seen}"
    );
    // Every request, by path: the abilities' run route, with the method each ability takes.
    let run = "/wp-json/wp-abilities/v1/abilities/clients";
    assert_eq!(
        seen["paths"],
        serde_json::json!([
            format!("GET {run}/guestbook-list/run"),
            format!("GET {run}/guestbook-list/run"),
            format!("POST {run}/guestbook-create/run"),
            format!("GET {run}/guestbook-list/run"),
            format!("GET {run}/guestbook-list/run"),
            "POST /wp-json/spacepress/v1/_live".to_string(),
            format!("POST {run}/like/run"),
            "GET /wp-json/spacepress/v1/me".to_string(),
            format!("POST {run}/like/run"),
            format!("GET {run}/guestbook-list/run"),
            format!("POST {run}/like/run"),
            "GET /wp-json/spacepress/v1/me".to_string(),
            format!("POST {run}/guestbook-update/run"),
        ]),
        "{seen}"
    );
}

/// rendering.md §6.1 and §6.2 for `sp/app/` pages, on WordPress with a stand-in host listening
/// on `sp_purge_urls`: an anonymous visitor's page is cacheable at the edge, static canonical redirects
/// and shareable custom `not-found.tsx` 404s share the edge cache without filling Batcache, and
/// signed-in, guarded, query-copying, or draft answers stay private; each cacheable render records
/// what it read; an edit to one row purges exactly the URLs that read it or listed its kind, with
/// their `.md` twins.
#[test]
fn app_pages_cache_and_purge_by_what_they_read() {
    let project = fixture("app-router", "cache");
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/app_cache.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .env_remove("SP_APP_STALE_WHILE_REVALIDATE")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    // Batcache's own regex over every policy: a shareable page is kept for its window, the
    // filtered one too, and a private answer for none (max-age=0 means Batcache skips it).
    assert_eq!(
        seen["batcache"],
        serde_json::json!([
            [200, true, false, true, 300],
            [200, false, false, false, 0],
            [200, true, true, false, 0],
            [404, true, false, false, 0],
            [500, true, false, false, 0],
            ["window 60", 60]
        ])
    );
    assert_eq!(
        seen["batcache served"],
        serde_json::json!({ "home": 300, "as editor": 0, "missing": 60, "missing draft": 0 })
    );
    // The fixture registers the edge purge hook, so the default stale window is min(300, 60).
    let shared = "public, max-age=0, stale-while-revalidate=60, s-maxage=300, must-revalidate";
    let not_found_shared = "public, max-age=0, s-maxage=60, must-revalidate";
    let private = "private, no-store, max-age=0";
    let base = seen["base"].as_str().unwrap();
    // WP Cloud's edge stores a PHP response only beside `A8C-Edge-Cache: cache`, and never one
    // marked `no-cache`: the header follows the policy on every answer, and stale 1984 Expires
    // headers from WordPress's WP::handle_404() are stripped on public responses.
    for key in ["home", "note", "other note", "about", "docs deep"] {
        assert_eq!(
            seen[key],
            serde_json::json!({ "status": 200, "cache": shared, "edge": "cache", "expires": null }),
            "{key}"
        );
    }
    // A private page also cancels Batcache, which reads only `max-age` and would keep it otherwise.
    // A cookie a render may answer for makes the page private though WordPress signs no one in
    // (a comment author's name and email, an unlocked post, an Identity session), and so does a
    // response that sets a cookie.
    for key in [
        "as editor",
        "guarded",
        "comment author",
        "post password",
        "identity session",
        "sets a cookie",
    ] {
        assert_eq!(seen[key]["status"], 200, "{key}");
        assert_eq!(seen[key]["cache"], private, "{key}");
        assert_eq!(seen[key]["edge"], "no-cache", "{key}");
        assert_eq!(seen[key]["batcache"], "cancel", "{key}");
    }
    // Shareable custom `not-found.tsx` 404s (missing item and unrouted path) emit the short edge
    // TTL with `A8C-Edge-Cache: cache`, no stale Expires, and cancel Batcache so misses never fill
    // origin Batcache.
    for key in ["missing", "unrouted"] {
        assert_eq!(
            seen[key],
            serde_json::json!({
                "status": 404,
                "cache": not_found_shared,
                "edge": "cache",
                "expires": null,
                "batcache": "cancel"
            }),
            "{key}"
        );
    }
    // Draft, non-canonical, authenticated, viewer-cookie, Set-Cookie, and query-bearing 404s stay
    // strictly private.
    for key in [
        "missing draft",
        "missing bare",
        "missing editor",
        "missing cookie",
        "missing setcookie",
        "missing query",
        "unrouted bare",
    ] {
        assert_eq!(seen[key]["status"], 404, "{key}");
        assert_eq!(seen[key]["cache"], private, "{key}");
        assert_eq!(seen[key]["edge"], "no-cache", "{key}");
        assert_eq!(seen[key]["batcache"], "cancel", "{key}");
    }
    // An item can be unpublished. Its bare URL is outside the canonical purge set.
    assert_eq!(
        seen["note bare"],
        serde_json::json!({
            "status": 301, "cache": private, "edge": "no-cache",
            "expires": "Wed, 11 Jan 1984 05:00:00 GMT",
            "location": format!("{base}/notes/hello/"), "batcache": "cancel"
        })
    );
    // Anonymous, unguarded, query-free redirects without a database read can be shared.
    for (key, target) in [
        ("docs bare", format!("{base}/docs/a/b/")),
        ("about bare", format!("{base}/about/")),
    ] {
        assert_eq!(
            seen[key],
            serde_json::json!({
                "status": 301,
                "cache": shared,
                "edge": "cache",
                "expires": null,
                "location": target,
                "batcache": "cancel"
            }),
            "{key}"
        );
    }
    // Query-copying, authenticated, cookie-setting, or guarded canonical 301s stay strictly private.
    for (key, target) in [
        ("note bare utm", format!("{base}/notes/hello/?utm_source=x")),
        ("note bare editor", format!("{base}/notes/hello/")),
        ("note bare cookie", format!("{base}/notes/hello/")),
        ("notes bare query", format!("{base}/notes/?page=2")),
        ("about bare utm", format!("{base}/about/?utm_source=x")),
        ("account bare", format!("{base}/account/")),
    ] {
        assert_eq!(seen[key]["status"], 301, "{key}");
        assert_eq!(seen[key]["location"], target, "{key}");
        assert_eq!(seen[key]["cache"], private, "{key}");
        assert_eq!(seen[key]["edge"], "no-cache", "{key}");
        assert_eq!(seen[key]["batcache"], "cancel", "{key}");
    }
    // `//notes/other/` renders the note (the router reads the path as WordPress does) but no purge
    // names that URL: private, and filed under no other page (`/other/` on the host `notes`).
    assert_eq!(seen["double slash"]["status"], 200);
    assert_eq!(seen["double slash"]["cache"], private);
    assert_eq!(seen["double slash"]["edge"], "no-cache");
    assert_eq!(seen["double slash"]["batcache"], "cancel");
    assert_eq!(seen["double slash index"], serde_json::json!([]));
    // SpacePress's API and Identity's answer for whoever asks: Batcache never keeps them, signed in
    // by an application password or not, nor Identity's own API, which finds its session from its
    // cookie without WordPress setting the user.
    for (key, status) in [("api anonymous", 200), ("api app password", 200), ("identity api", 401)] {
        assert_eq!(seen[key]["status"], status, "{key}");
        assert_eq!(seen[key]["batcache"], "cancel", "{key}");
    }
    // The fixed home page is in the purge map. Each note page records its own row.
    let index: Vec<String> = seen["index"]
        .as_array()
        .unwrap()
        .iter()
        .map(|v| v.as_str().unwrap().to_string())
        .collect();
    assert!(!index.iter().any(|row| row.ends_with(" /")), "{index:?}");
    // Recorded under the address WordPress links (`/notes/hello/`), though the visit had no slash.
    assert_eq!(
        index.iter().filter(|r| r.ends_with(" /notes/hello/")).count(),
        1,
        "{index:?}"
    );
    assert!(
        !index.iter().any(|r| r.ends_with(" /about") || r.ends_with(" /about/")),
        "{index:?}"
    );
    // The bare spelling redirects to that address (#462), so the page is purged at it alone.
    assert_eq!(
        seen["count reads"],
        serde_json::json!({ "notes": { "ids": [], "listed": true } }),
        "a count depends on every row of its kind"
    );
    let purged_list: Vec<String> = seen["purged"][0]
        .as_array()
        .unwrap()
        .iter()
        .map(|v| v.as_str().unwrap().to_string())
        .collect();
    for expected in ["/", "/index.md", "/notes/hello/", "/notes/hello.md"] {
        assert!(
            purged_list.iter().any(|p| p == expected),
            "missing {expected} in {purged_list:?}"
        );
    }
    assert!(
        !purged_list.iter().any(|p| p.contains("/notes/other")),
        "untouched note purged: {purged_list:?}"
    );
    // The runtime's own listener cleared those paths in Batcache (keyed as `http://`, no query),
    // the VIP edge and Jetpack Boost; `/*` reaches Boost's clear-all.
    let mut cleared: Vec<String> = seen["cleared"]
        .as_array()
        .unwrap()
        .iter()
        .map(|v| v.as_str().unwrap().to_string())
        .collect();
    cleared.sort();
    // Boost clears a URL recursively, so the home page goes to its home action instead.
    let mut want = vec!["boost home".to_string()];
    for cache in ["batcache", "boost", "vip"] {
        for path in &purged_list {
            if !(cache == "boost" && path == "/") {
                want.push(format!("{cache} {path}"));
            }
        }
    }
    // The WP Cloud edge gets every path in one purge call.
    want.push(format!("edge {}", purged_list.join(" ")));
    want.sort();
    assert_eq!(cleared, want);
    // A twin fetched before its page was ever rendered records what it read under its own URL, so
    // a write to the row it shows purges it (and `/`, which lists notes, with its twin).
    assert_eq!(seen["twin only"]["status"], 200, "{}", seen["twin only"]);
    assert_eq!(seen["twin index"], serde_json::json!(["notes third /notes/third.md"]));
    let twin_purged: Vec<String> = seen["twin purged"][0]
        .as_array()
        .unwrap()
        .iter()
        .map(|v| v.as_str().unwrap().to_string())
        .collect();
    for expected in ["/", "/index.md", "/notes/third.md"] {
        assert!(
            twin_purged.iter().any(|p| p == expected),
            "missing {expected} in {twin_purged:?}"
        );
    }
    assert_eq!(seen["cleared all"], serde_json::json!(["vip *", "boost *", "edge *"]));
    // Over VIP's 100 URLs a request: one site ban, and every path still for Batcache.
    assert_eq!(seen["cleared many"], serde_json::json!([1, true, 101]));
    assert_eq!(
        seen["without batcache drop-in"],
        serde_json::json!(["vip /about", "boost /about", "edge /about"])
    );
    // A response made as a signed-in user is never Batcache's to keep, however the user signed in.
    assert_eq!(
        seen["batcache cancelled"],
        serde_json::json!({ "anonymous": false, "signed in": true })
    );
}

/// One committed write, one announcement (docs/runtime-contract.md, "Purges"): a kind with a `url` is
/// purged from two sources, the post hooks and the page cache's read index, and a write names the
/// union once on `sp_purge_urls` and once to the prebuilt pages, under the one address WordPress
/// serves the page at (the other spelling redirects there). A row recorded under the old spelling
/// still purges; a rolled-back write announces nothing; over the limit across both is one `/*`, and
/// then too a prebuilt page the write didn't change keeps its file and its Nginx copy.
#[test]
fn one_write_announces_its_purges_once() {
    let project = fixture("app-purges", "once");
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/app_purges.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value =
        serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)));
    use serde_json::json;
    // One address per page (#462): the bare spelling 301s to the one the permalink structure gives,
    // so a host cache holds one copy and a write purges one URL.
    let base = seen["base"].as_str().unwrap();
    assert_eq!(
        seen["spellings"],
        json!({ "slash": [200, null], "bare": [301, format!("{base}/notes/hello/")] }),
        "{seen}"
    );
    // The kind item still registers its reads at its canonical address. The compiler maps the
    // fixed home page directly to notes, so its listing needs no per-render rows.
    assert_eq!(seen["index"], json!(["/notes/hello.md", "/notes/hello/"]), "{seen}");
    assert_eq!(seen["home reads"], json!([]), "{seen}");
    let once = |key: &str| {
        let calls = seen[key]["calls"].as_array().unwrap_or_else(|| panic!("{key}: {seen}"));
        assert_eq!(calls.len(), 1, "{key}: one call per write: {seen}");
        let paths: Vec<&str> = calls[0]
            .as_array()
            .unwrap()
            .iter()
            .map(|p| p.as_str().unwrap())
            .collect();
        let mut unique = paths.clone();
        unique.sort();
        unique.dedup();
        assert_eq!(unique.len(), paths.len(), "{key}: each path once: {paths:?}");
        // Sent after the commit, never from inside the write's transaction.
        assert_eq!(seen[key]["in transaction"], serde_json::json!([false]), "{key}: {seen}");
        // Prebuilt::stale ran once, with that list: one rebuild of the note's prebuilt page.
        assert_eq!(seen[key]["rebuilds"], 1, "{key}: {seen}");
        paths
    };
    for key in ["edit", "editor edit", "old row"] {
        let paths = once(key);
        // The item at its one address, its twin, its comments feed (the post hooks' part).
        let mut item: Vec<&str> = paths
            .iter()
            .copied()
            .filter(|p| p.starts_with("/notes/hello"))
            .collect();
        item.sort();
        assert_eq!(
            item,
            ["/notes/hello.md", "/notes/hello/", "/notes/hello/feed/"],
            "{key}: {paths:?}"
        );
        for want in ["/", "/index.md", "/llms.txt"] {
            assert!(paths.contains(&want), "{key}: {want} in {paths:?}");
        }
    }
    assert_eq!(
        seen["rolled back"],
        json!({ "calls": [], "in transaction": [], "rebuilds": 0 }),
        "{seen}"
    );
    // Each page as [prebuilt file, Nginx copy].
    let (kept, gone) = (json!([true, true]), json!([false, false]));
    assert_eq!(seen["built"], json!({ "about": kept, "note": kept }), "{seen}");
    assert_eq!(
        seen["limit"],
        json!({
            "index alone": true, "union over": true, "calls": [["/*"]], "in transaction": [false], "rebuilds": 1,
            "about": kept, "note": gone
        }),
        "{seen}"
    );
    // The index alone over it: every prebuilt page it names is found, however many URLs there are.
    assert_eq!(
        seen["index over"],
        json!({ "calls": [["/*"]], "in transaction": [false], "rebuilds": 1, "about": kept, "note": gone }),
        "{seen}"
    );
    assert_eq!(seen["last found"], true, "{seen}");
    // More than one lookup reads: which pages changed is unknown, so all of them go.
    assert_eq!(
        seen["too many"],
        json!({ "calls": [["/*"]], "in transaction": [false], "rebuilds": 0, "about": gone, "note": gone }),
        "{seen}"
    );
    // So many changed prebuilt pages are one full build.
    assert_eq!(seen["many prebuilt"], seen["too many"], "{seen}");
    // The index is read once the write is committed, so it holds what was recorded until then.
    assert!(once("recorded meanwhile").contains(&"/meanwhile/"), "{seen}");
    assert_eq!(
        (&seen["unreadable"], &seen["unreadable title"]),
        (
            &json!({ "calls": [["/*"]], "in transaction": [false], "rebuilds": 0 }),
            &json!("Hello without an index")
        ),
        "{seen}"
    );
}

/// A relation filter returns none of the related rows, but a write to one of them changes its answer,
/// so the write purges the page: with the filter inline, in a variable, or on a route whose URLs only
/// the read index knows.
#[test]
fn a_relation_filter_purges_its_page_when_the_related_row_changes() {
    let project = std::env::temp_dir().join(format!("spacepress-relation-purges-{}", std::process::id()));
    let _ = std::fs::remove_dir_all(&project);
    let page = |rows: &str| {
        format!(
            "import type {{ PageProps }} from \"./$types\";\nexport default async function Page({{ db }}: PageProps) {{\n  {rows}\n  return <ul>{{rows.map((r) => <li key={{r.id}}>{{r.name}}</li>)}}</ul>;\n}}\n"
        )
    };
    let inline = page("const rows = await db.books.list({ where: { writer: { active: true } } });");
    let variable = page("const where = { writer: { active: true } };\n  const rows = await db.books.list({ where });");
    write_files(
        &project,
        &[
            (
                "spacepress.config.ts",
                r#"import { defineConfig, f, query, table } from "spacepress";
export const authors = table({ name: f.text(), active: f.boolean() }, { access: { read: "anyone" } });
export const books = table({ name: f.text(), writer: f.ref(authors).optional() }, { access: { read: "anyone" } });
export const pick = query({ access: "anyone" }, async ({ db }, { mode }: { mode: string }) => {
  const rows = await db.books.list({ where: { name: mode } });
  return rows.map((row) => row.name);
});
export default defineConfig({ name: "relation-purges" });
"#,
            ),
            ("sp/app/inline/page.tsx", &inline),
            ("sp/app/variable/page.tsx", &variable),
            ("sp/app/shelf/[slug]/page.tsx", &inline),
        ],
    );
    build(&project);
    let pages = ["/inline/", "/variable/", "/shelf/a/"];
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/relation_purges.php"))
        .arg(project.join("sp/dist/wp-content"))
        .arg(serde_json::json!(pages).to_string())
        .arg(serde_json::json!([{ "mode": "Emma" }]).to_string())
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap_or_else(|_| {
        panic!(
            "{}{}",
            String::from_utf8_lossy(&out.stdout),
            String::from_utf8_lossy(&out.stderr)
        )
    });
    assert_eq!(seen["answers"], serde_json::json!([[200, ["Emma"]]]), "{seen}");
    for path in pages {
        assert_eq!(seen["pages"][path], serde_json::json!([200, true]), "{path}: {seen}");
        assert!(
            seen["purged"].as_array().unwrap().contains(&path.into()),
            "{path}: {seen}"
        );
    }
}

#[test]
fn check_distinguishes_editing_owners_and_special_screens() {
    let project = fixture("app-router", "editing-owners");
    let output = first().args(["check", "--json"]).arg(&project).output().unwrap();
    assert!(output.status.success(), "{}", String::from_utf8_lossy(&output.stdout));
    let report: serde_json::Value = serde_json::from_slice(&output.stdout).unwrap();
    let routes = report["routePlan"].as_array().expect("routePlan");
    for (pattern, file, owner) in [
        ("/account/terms", "sp/app/account/terms/page.md", "page"),
        ("/notes/:slug", "sp/app/notes/[slug]/page.tsx", "item"),
        ("/about", "sp/app/(site)/about/page.tsx", "tsx"),
        ("/account", "sp/app/account/page.tsx", "code"),
    ] {
        let page = routes.iter().find(|r| r["file"] == file).expect(file);
        assert_eq!(page["pattern"], pattern);
        assert_eq!(page["type"], "page");
        assert_eq!(page["editing"], owner);
        assert!(page.get("special").is_none());
    }
    let missing = routes.iter().find(|r| r["file"] == "sp/app/not-found.tsx").unwrap();
    assert_eq!(missing["special"], "not-found");
    std::fs::remove_dir_all(&project).unwrap();
}

#[test]
fn check_reports_page_cache_plans_from_compiled_calls() {
    let project = fixture("page-caching", "check");
    let output = first().args(["check", "--json"]).arg(&project).output().unwrap();
    assert!(output.status.success(), "{}", String::from_utf8_lossy(&output.stdout));
    let report: serde_json::Value = serde_json::from_slice(&output.stdout).unwrap();
    let routes = report["routePlan"].as_array().expect("routePlan");
    let route = |id: &str| {
        routes
            .iter()
            .find(|route| route["id"] == id)
            .unwrap_or_else(|| panic!("{id}: {report}"))
    };
    use serde_json::json;
    assert_eq!(route("about")["plan"]["class"], "immutable");
    assert_eq!(route("about")["prerender"], true);
    assert_eq!(route("private")["plan"]["class"], "request-private");
    assert_eq!(route("private")["plan"]["window"], 0);
    assert_eq!(route("catalog")["plan"]["class"], "anonymous-public");
    assert_eq!(route("catalog")["plan"]["search"], json!(["media"]));
    assert!(
        route("catalog")["plan"]["dependencies"]
            .as_array()
            .unwrap()
            .contains(&json!({
                "type": "global", "name": "shop", "fields": ["currency"]
            }))
    );
    assert_eq!(route("catalog")["plan"]["window"], 300);
    assert_eq!(
        route("top")["plan"]["dependencies"],
        json!([{"type": "list", "collection": "drives"}])
    );
    assert_eq!(
        route("option")["plan"]["dependencies"],
        json!([{"type": "option", "name": "pagecaching_store_notice"}])
    );
    assert_eq!(route("opaque")["plan"]["class"], "unknown");
    assert_eq!(route("opaque")["plan"]["fixedPurge"], false);
    assert_eq!(
        route("opaque")["plan"]["dependencies"],
        json!([
            {"type": "list", "collection": "drives"}, {"type": "opaque", "call": "Date.now"}
        ])
    );
    let item = routes.iter().find(|route| route["pattern"] == "/drives/:slug").unwrap();
    assert!(item["plan"]["dependencies"].as_array().unwrap().contains(&json!({
        "type": "routeItem", "collection": "drives", "bindings": {"slug": "slug"}
    })));
    std::fs::remove_dir_all(&project).unwrap();
}

/// Each branch of a conditional filter answers on its own, whatever the shapes of its neighbours, and
/// the page is purged by a write to a row only one branch's relation looks at.
#[test]
fn conditional_filters_run_every_branch_and_purge_by_their_relations() {
    use serde_json::json;
    let project = std::env::temp_dir().join(format!("spacepress-conditional-filters-{}", std::process::id()));
    let _ = std::fs::remove_dir_all(&project);
    write_files(
        &project,
        &[
            (
                "spacepress.config.ts",
                r#"import { defineConfig, f, query, table } from "spacepress";
export const authors = table({ name: f.text(), active: f.boolean() }, { access: { read: "anyone" } });
export const books = table({ name: f.text(), writer: f.ref(authors).optional() }, { access: { read: "anyone" } });
export const pick = query({ access: "anyone" }, async ({ db }, { mode, x, y }: { mode: string; x: string; y: string }) => {
  const later = mode === "titled" ? { name: { ne: "Untitled" } } : { writer: { isNull: true as const } };
  const rows = await db.books.list({
    // Two arms of one type beside others: PHP takes no nested ternary without parentheses.
    where: mode === "all" ? {} : mode === "first" ? { name: x } : mode === "second" ? { name: y }
      : mode === "active" ? { writer: { active: true } }
      : mode === "not" ? { NOT: x === "Emma" ? { name: x } : { writer: { active: true } } } : later,
    orderBy: { name: "asc" },
  });
  return rows.map((row) => row.name);
});
export default defineConfig({ name: "conditional-filters" });
"#,
            ),
            (
                "sp/app/conditional/page.tsx",
                r#"import type { PageProps } from "./$types";
export default async function Page({ db }: PageProps) {
  const some = (await db.books.count()) > 0;
  const rows = await db.books.list({ where: some ? { writer: { active: true } } : { name: "nobody" } });
  return <ul>{rows.map((r) => <li key={r.id}>{r.name}</li>)}</ul>;
}
"#,
            ),
        ],
    );
    build(&project);
    let modes = ["all", "first", "second", "active", "not", "titled", "orphaned"];
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/relation_purges.php"))
        .arg(project.join("sp/dist/wp-content"))
        .arg(json!(["/conditional/"]).to_string())
        .arg(json!(modes.map(|mode| json!({ "mode": mode, "x": "Emma", "y": "Untitled" }))).to_string())
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap_or_else(|_| {
        panic!(
            "{}{}",
            String::from_utf8_lossy(&out.stdout),
            String::from_utf8_lossy(&out.stderr)
        )
    });
    assert_eq!(
        seen["answers"],
        json!([
            [200, ["Emma", "Untitled"]],
            [200, ["Emma"]],
            [200, ["Untitled"]],
            [200, ["Emma"]],
            [200, ["Untitled"]],
            [200, ["Emma"]],
            [200, ["Untitled"]]
        ]),
        "{seen}"
    );
    assert_eq!(seen["pages"]["/conditional/"], json!([200, true]), "{seen}");
    assert!(
        seen["purged"].as_array().unwrap().contains(&json!("/conditional/")),
        "{seen}"
    );
}

/// A page's kept answer on WordPress with a stand-in CMS (tests/php/revalidate.php): the build's answer
/// first, an old one while WP-Cron loads the next, the last good one when that fails, one refresh at
/// a time, and a bounded number of answers for paths the build didn't list. Shared caches keep a page
/// no longer than its answer, or than `export const revalidate` says.
#[test]
fn a_page_keeps_its_answer_and_refreshes_it_in_the_background() {
    let project = fixture("revalidate", "cron");
    build(&project);
    let next = fixture("revalidate", "cron-next");
    let load = next.join("sp/components/load.js");
    let source = std::fs::read_to_string(&load).unwrap();
    std::fs::write(
        &load,
        source.replace(
            "{ kind, text, revalidate, seen }",
            "{ kind, text: `second build: ${text}`, revalidate, seen }",
        ),
    )
    .unwrap();
    build(&next);
    // What data/build.mjs changes when nothing else did.
    let again = fixture("revalidate", "cron-again");
    let page = again.join("sp/app/page.tsx");
    let source = std::fs::read_to_string(&page).unwrap();
    std::fs::write(&page, source.replace("built: 1", "built: 2")).unwrap();
    build(&again);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/revalidate.php"))
        .arg(project.join("sp/dist/wp-content"))
        .arg(next.join("sp/dist/wp-content"))
        .arg(again.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    for built in [&project, &next, &again] {
        let _ = std::fs::remove_dir_all(built);
    }
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
}

/// A fixed page is prebuilt by itself, unless `revalidate` limits how long it may be shared.
#[test]
fn a_page_with_a_shared_window_is_not_prebuilt() {
    let project = tempfile::tempdir().unwrap();
    let page = "export default function P() { return <p>x</p>; }\n";
    write_files(
        project.path(),
        &[
            (
                "spacepress.config.ts",
                "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"fixed\" });\n",
            ),
            ("sp/app/a/page.tsx", &format!("export const editable = false;\n{page}")),
            (
                "sp/app/b/page.tsx",
                &format!("export const editable = false;\nexport const revalidate = 20;\n{page}"),
            ),
        ],
    );
    let out = first().args(["check", "--json"]).arg(project.path()).output().unwrap();
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    let plans: Vec<_> = seen["routePlan"]
        .as_array()
        .unwrap()
        .iter()
        .map(|route| (route["prerender"].clone(), route["plan"]["window"].clone()))
        .collect();
    assert_eq!(plans, [(true.into(), 300.into()), (false.into(), 20.into())]);
}

/// A fixed page built from components, props and constants is prebuilt by itself. One whose output can
/// differ between two renders is not, however far from the page the difference is.
#[test]
fn a_page_that_never_changes_is_prebuilt() {
    let project = tempfile::tempdir().unwrap();
    let page =
        |imports: &str, body: &str| format!("{imports}export default function P() {{ return <p>{body}</p>; }}\n");
    let saved = [
        (
            "framed/note",
            "export const editable = false;\nexport default function P() { return <p>Hello</p>; }\n".into(),
        ),
        ("card", page("import { Card } from \"../../components/ui\";\n", "<Card title=\"One\" />")),
        ("list", page("import { plans } from \"../../components/ui\";\n", "{plans.map((plan) => <b>{plan.name}</b>)}")),
        ("shared", page("import { firstPlan } from \"../../components/ui\";\n", "{firstPlan()}")),
        ("island", page("import { Counter } from \"../../components/counter\";\n", "<Counter start={2} />")),
        ("digest", page("import { createHash } from \"node:crypto\";\n", "{createHash(\"sha256\").update(\"a\").digest(\"hex\")}")),
        ("link", page("import { Link } from \"spacepress/app\";\n", "<Link href=\"/card\">Card</Link>")),
        ("day", page("", "{new Intl.DateTimeFormat(\"en\").format(new Date(\"2026-01-02\"))}")),
        (
            "head",
            "import { heading } from \"../../components/ui\";\nexport function metadata() { return { title: heading(\"Head\") }; }\nexport default function P() { return <p>x</p>; }\n".into(),
        ),
    ];
    let rendered = [
        ("clock", page("import { year } from \"../../components/varies\";\n", "{year()}")),
        ("random", page("import { pick } from \"../../components/varies\";\n", "{pick()}")),
        ("env", page("import { flag } from \"../../components/varies\";\n", "{flag()}")),
        ("uuid", page("import { randomUUID } from \"node:crypto\";\n", "{randomUUID()}")),
        ("today", page("", "{new Intl.DateTimeFormat(\"en\").format()}")),
        ("nested", page("import { Footer } from \"../../components/varies\";\n", "<Footer />")),
        ("finder", page("import { Search } from \"spacepress/app\";\n", "<Search />")),
        ("member", page("import { Link } from \"spacepress/app\";\n", "<Link href=\"/card\" requireAuth>Card</Link>")),
        (
            "form",
            "import { useFormState } from \"spacepress/app\";\nimport { join } from \"../../actions\";\nexport default function P() { const state = useFormState(join); return <form action={join}><input name=\"email\" />{state.error ? \"no\" : \"\"}</form>; }\n".into(),
        ),
        (
            "plainform",
            "import { join } from \"../../actions\";\nexport default function P() { return <form action={join}><input name=\"email\" /></form>; }\n".into(),
        ),
        (
            "visitor",
            "import type { PageProps } from \"spacepress/app\";\nexport default function P({ user }: PageProps) { return <p>{user ? \"in\" : \"out\"}</p>; }\n".into(),
        ),
        (
            "wholeprops",
            "import type { PageProps } from \"spacepress/app\";\nexport default function P(props: PageProps) { return <p>{props.user ? \"in\" : \"out\"}</p>; }\n".into(),
        ),
        (
            "headclock",
            "import { year } from \"../../components/varies\";\nexport function metadata() { return { title: String(year()) }; }\nexport default function P() { return <p>x</p>; }\n".into(),
        ),
        ("asked", format!("export const prerender = false;\n{}", page("import { Card } from \"../../components/ui\";\n", "<Card title=\"No\" />"))),
        ("editor", format!("export const editable = true;\n{}", page("import { Card } from \"../../components/ui\";\n", "Text <Card title=\"No\" />"))),
        (
            "opens",
            "import { Slogan } from \"../../components/slogan\";\nexport const editable = true;\nexport default function P() { return <div><p>Own text</p><Slogan /></div>; }\n".into(),
        ),
        ("slogan", page("import { Slogan } from \"../../components/slogan\";\n", "<Slogan />")),
        (
            "banner",
            page("import { banner } from \"../../lib/settings\";\n", "{banner ?? \"Closed\"}"),
        ),
        (
            "alias",
            "export default function P() { const make = Intl.DateTimeFormat; return <p>{String(make(\"en\", { second: \"numeric\" }).format())}</p>; }\n".into(),
        ),
        // The second page to use the object finds it already built for the first.
        ("held", page("import { clock } from \"../../lib/clock\";\n", "{clock.read()}")),
        ("heldtoo", page("import { clock } from \"../../lib/clock\";\n", "{clock.read()}")),
        ("below/fixed", page("import { Card } from \"../../../components/ui\";\n", "<Card title=\"Below\" />")),
    ];
    let mut files: Vec<(String, String)> = vec![
        (
            "spacepress.config.ts".into(),
            "import { defineConfig } from \"spacepress\";\nexport { join } from \"./sp/actions\";\nexport default defineConfig({ name: \"settled\" });\n".into(),
        ),
        (
            "sp/actions.ts".into(),
            "import { f, mutation } from \"spacepress\";\nexport const join = mutation({ access: \"anyone\", input: { email: f.text() } }, async (ctx, input) => ({ email: input.email }));\n".into(),
        ),
        (
            "sp/components/ui.tsx".into(),
            "export const plans = [{ name: \"Go\" }, { name: \"Pro\" }];\nexport function firstPlan() { return plans[0]?.name ?? \"\"; }\nexport function heading(text: string) { return text.toUpperCase(); }\nexport function Card({ title }: { title: string }) { return <article><h2>{heading(title)}</h2></article>; }\n".into(),
        ),
        (
            "sp/components/varies.tsx".into(),
            "export function year() { return new Date().getFullYear(); }\nexport function pick() { return Math.random() > 0.5 ? \"a\" : \"b\"; }\nexport function flag() { return process.env.SITE_FLAG === \"1\" ? \"on\" : \"off\"; }\nfunction Line() { return <small>{year()}</small>; }\nexport function Footer() { return <footer><Line /></footer>; }\n".into(),
        ),
        (
            "sp/components/counter.tsx".into(),
            "\"use client\";\nimport { useState } from \"react\";\nexport function Counter({ start }: { start: number }) { const [n, setN] = useState(start); return <button onClick={() => setN(n + 1)}>{n}</button>; }\n".into(),
        ),
        (
            "sp/lib/settings.ts".into(),
            "import { env } from \"spacepress\";\nexport const banner = env(\"PROMO_BANNER\");\n".into(),
        ),
        (
            "sp/lib/clock.ts".into(),
            "export const clock = { year() { return new Date().getFullYear(); }, read() { return this.year(); } };\n".into(),
        ),
        (
            "sp/components/slogan.tsx".into(),
            "export const editable = true;\nexport function Slogan() { return <b>Shared text</b>; }\n".into(),
        ),
        ("sp/app/written/page.md".into(), "# Written\n\nText.\n".into()),
        (
            "sp/app/framed/layout.tsx".into(),
            "import type { LayoutProps } from \"spacepress/app\";\nexport default function L(props: LayoutProps) { return <main>{props.children}</main>; }\n".into(),
        ),
        (
            "sp/app/below/layout.tsx".into(),
            "import type { LayoutProps } from \"spacepress/app\";\nimport { Footer } from \"../../components/varies\";\nexport default function L({ children }: LayoutProps) { return <div>{children}<Footer /></div>; }\n".into(),
        ),
    ];
    for (name, source) in saved.iter().chain(&rendered) {
        files.push((format!("sp/app/{name}/page.tsx"), source.clone()));
    }
    let files: Vec<(&str, &str)> = files
        .iter()
        .map(|(path, source)| (path.as_str(), source.as_str()))
        .collect();
    write_files(project.path(), &files);
    let out = first().args(["check", "--json"]).arg(project.path()).output().unwrap();
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    let routes = seen["routePlan"].as_array().unwrap_or_else(|| panic!("{seen}"));
    let prebuilt = |name: &str| {
        let route = routes.iter().find(|route| route["pattern"] == format!("/{name}"));
        route.unwrap_or_else(|| panic!("{name}: {seen}"))["prerender"].clone()
    };
    let wrong: Vec<_> = saved
        .iter()
        .map(|(name, _)| (*name, true))
        .chain(rendered.iter().map(|(name, _)| (*name, false)))
        .chain([("written", false)])
        .filter(|(name, want)| prebuilt(name) != *want)
        .collect();
    assert!(wrong.is_empty(), "(page, should be prebuilt): {wrong:?}");
}

/// A static site prebuilds every page because its config says so, not because the compiler chose them:
/// its export stores what each page renders, also what comes from today's date.
#[test]
fn a_static_site_chooses_no_page() {
    let project = tempfile::tempdir().unwrap();
    write_files(
        project.path(),
        &[
            (
                "spacepress.config.ts",
                "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"still\", output: \"static\" });\n",
            ),
            (
                "sp/app/today/page.tsx",
                "export default function P() { return <p>{new Date(\"00:00 GMT 2026\").toISOString()}</p>; }\n",
            ),
        ],
    );
    build(project.path());
    let schema = project
        .path()
        .join("sp/dist/wp-content/plugins/spacepress-app-still/sp/app/schema.php");
    let schema = std::fs::read_to_string(schema).unwrap();
    assert!(schema.contains("'prerender' => true"), "{schema}");
    assert!(!schema.contains("'chosen'"), "{schema}");
}

/// What `export const revalidate` and `kept` refuse at build time. The answer `kept` loads is shown to
/// everyone, so nothing in it, or in a function it calls, may tell one visitor from the next.
#[test]
fn revalidate_refuses_what_it_cannot_keep() {
    let kept = |imports: &str, load: &str| {
        format!(
            "{imports}export const kept = {{ built: 1, until: () => 0, load: {load} }};\nexport default function P({{ kept }}: {{ kept: string | null }}) {{ return <p>{{kept}}</p>; }}\n"
        )
    };
    let shown_to_all = "every visitor gets the same answer";
    let cases = [
        (
            "import { get_current_user_id } from \"spacepress/server/wp\";\n",
            "async () => String(get_current_user_id())",
            "`get_current_user_id`",
        ),
        (
            "import { abilities } from \"spacepress/server/wp\";\n",
            "async () => JSON.stringify(await abilities.call(\"x/me\"))",
            "abilities",
        ),
        (
            "import { db } from \"spacepress/server\";\n",
            "async () => JSON.stringify(await db.notes.list())",
            "`db`",
        ),
        (
            "import { inbox } from \"../server\";\n",
            "async () => await inbox.readText(1)",
            "private files",
        ),
        (
            "import { useFormState } from \"spacepress/app\";\nimport { say } from \"../server\";\n",
            "async () => JSON.stringify(useFormState(say))",
            "`useFormState()`",
        ),
        (
            "import { who } from \"../components/who.js\";\n",
            "async () => String(await who())",
            "`get_current_user_id`",
        ),
    ]
    .map(|(imports, load, what)| (kept(imports, load), vec![what, shown_to_all]))
    .into_iter()
    .chain([
        // The page's props are nowhere near it, and TypeScript says so of any it asks for.
        (kept("", "async ({ user }: { user: { name: string } }) => user.name"), vec!["user"]),
        (kept("", "async () => 1"), vec!["`kept.load` in app/page.tsx returns number, not text"]),
        ("export const kept = 1;\nexport default function P() { return <p>x</p>; }\n".into(), vec!["`kept` needs `built`, a number, and two functions"]),
        (
            format!("export const prerender = true;\n{}", kept("", "async () => \"{}\"")),
            vec!["and it exports `kept`"],
        ),
        (
            "export const revalidate = \"soon\";\nexport default function P() { return <p>x</p>; }\n".into(),
            vec!["not a whole number of seconds"],
        ),
        (
            "export const revalidate = 5;\nexport const prerender = true;\nexport default function P() { return <p>x</p>; }\n".into(),
            vec!["and it exports `revalidate`"],
        ),
    ]);
    let check = |config: &str, source: &str| {
        let project = tempfile::tempdir().unwrap();
        write_files(
            project.path(),
            &[
                ("spacepress.config.ts", config),
                (
                    "sp/server.ts",
                    "import { collection, f, files, mutation } from \"spacepress\";\nexport const notes = collection({ title: f.text() }, { access: { read: \"anyone\" } });\nexport const inbox = files({ accept: [\"text/plain\"], maxBytes: 1000, access: { read: \"authenticated\" } });\nexport const say = mutation({ access: \"anyone\", input: { text: f.text() } }, async (_ctx, { text }) => text);\n",
                ),
                (
                    "sp/components/who.js",
                    "import { get_current_user_id } from \"spacepress/server/wp\";\nexport async function who() { return get_current_user_id(); }\n",
                ),
                ("sp/app/page.tsx", source),
            ],
        );
        let out = first().arg("check").arg(project.path()).output().unwrap();
        (out.status.success(), String::from_utf8_lossy(&out.stderr).into_owned())
    };
    let config = "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"refused\" });\n";
    let fine = kept("", "async () => \"{}\"");
    let (ok, said) = check(config, &fine);
    assert!(ok, "{said}");
    for (source, messages) in cases {
        let (ok, said) = check(config, &source);
        assert!(
            !ok && messages.iter().all(|message| said.contains(message)),
            "{source}\n{said}"
        );
    }
    // A static site is files, which nothing refreshes.
    let (ok, said) = check(&config.replace("name:", "output: \"static\", name:"), &fine);
    assert!(
        !ok && said.contains("prebuilds every page") && said.contains("and it exports `kept`"),
        "{said}"
    );
}

/// What a page cache holds and what a write drops from it, on WordPress with a stand-in host
/// listening on `sp_purge_urls` (tests/php/page_caching.php). Each purge is checked beside the page as
/// the origin renders it after the write, so every expected path is one whose content changed.
///
/// - A list read is a list read whatever it returned: a filtered catalog with one row, and a page
///   that shows the top-ranked row, are purged when a new row joins or outranks it.
/// - A global is a dependency: a write to it (the API, or its options page) purges the pages that
///   printed it.
/// - A query string is shared and recorded only when every parameter is one the page declares, and
///   a path keeps a bounded number of recorded variants.
#[test]
fn page_caches_drop_what_a_write_changed() {
    let project = fixture("page-caching", "writes");
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/page_caching.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value =
        serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)));
    use serde_json::json;
    let shared = "public, max-age=0, s-maxage=300, must-revalidate";
    let private = "private, no-store, max-age=0";
    // Before any write: one nvme drive, so the filtered catalog and the top page each show one row.
    for key in ["catalog", "nvme", "none", "top", "drive", "about"] {
        assert_eq!(seen["warm"][key]["status"], 200, "{key}: {seen}");
        assert_eq!(seen["warm"][key]["cache"], shared, "{key}: {seen}");
    }
    assert_eq!(seen["warm"]["nvme"]["items"], json!(["Alpha"]), "{seen}");
    assert_eq!(seen["warm"]["top"]["line"], "Gamma", "{seen}");
    for fixed in ["top", "catalog", "about", "option"] {
        assert_eq!(seen["warm"][fixed]["read index SQL"], 0, "{fixed}: {seen}");
    }
    assert!(seen["warm"]["nvme"]["read index SQL"].as_u64().unwrap() > 0, "{seen}");
    assert!(seen["warm"]["opaque"]["read index SQL"].as_u64().unwrap() > 0, "{seen}");
    assert_eq!(
        seen["unknown read hook"],
        json!({"line": "Delta GBP", "recorded global": true}),
        "{seen}"
    );
    assert_eq!(
        seen["menu"],
        json!({"before": false, "announced": ["/*"], "after": true}),
        "{seen}"
    );
    assert_eq!(
        seen["menu rollback"],
        json!({"announced": null, "previous": true, "attempted": false}),
        "{seen}"
    );
    assert_eq!(seen["redirect"]["status"], 301, "{seen}");
    assert_eq!(seen["redirect"]["cache"], shared, "{seen}");
    assert_eq!(seen["redirect"]["location"], "/about/", "{seen}");
    assert_eq!(seen["redirect"]["rendered"], false, "{seen}");
    assert_eq!(seen["late cookie"]["cache"], private, "{seen}");
    assert_eq!(seen["late cookie"]["edge"], "no-cache", "{seen}");
    assert_eq!(seen["late cookie"]["cookie"], "fixture_footer=1", "{seen}");
    assert_eq!(seen["late cookie"]["line"], "About this shop", "{seen}");
    assert_eq!(seen["authorization"]["cache"], private, "{seen}");
    let mut paths = seen["literal prebuild"]["paths"].as_array().unwrap().clone();
    paths.sort_by_key(|path| path.to_string());
    assert_eq!(
        paths,
        [json!("/about"), json!("/boundary"), json!("/label"), json!("/stamp")],
        "{seen}"
    );
    assert_eq!(seen["literal prebuild"]["label"]["prebuilt"], "1", "{seen}");
    assert_eq!(seen["literal prebuild"]["label"]["line"], "A saved label", "{seen}");
    // Their text comes from today's date and from a random value. The render reports it, so they are never stored.
    for page in ["stamp", "boundary"] {
        assert_eq!(seen["literal prebuild"][page]["status"], 200, "{page}: {seen}");
        assert_eq!(
            seen["literal prebuild"][page]["prebuilt"],
            json!(null),
            "{page}: {seen}"
        );
    }
    assert_eq!(seen["literal prebuild"]["before"], json!(null), "{seen}");
    assert_eq!(seen["literal prebuild"]["after"]["prebuilt"], "1", "{seen}");
    assert_eq!(seen["literal prebuild"]["after"]["line"], "About this shop", "{seen}");
    assert_eq!(
        seen["literal prebuild"]["authorization"]["prebuilt"],
        json!(null),
        "{seen}"
    );
    assert_eq!(seen["literal prebuild"]["authorization"]["cache"], private, "{seen}");
    assert_eq!(seen["negative"]["before"]["status"], 404, "{seen}");
    assert_eq!(
        seen["negative"]["before"]["cache"], "public, max-age=0, s-maxage=60, must-revalidate",
        "{seen}"
    );
    assert_eq!(seen["negative"]["alternate"]["cache"], private, "{seen}");
    assert_eq!(seen["negative"]["unpublished"]["cache"], private, "{seen}");
    assert_eq!(
        seen["negative"]["announced"],
        json!(["/drives/newly-published/", "/drives/newly-published.md"]),
        "{seen}"
    );
    assert_eq!(seen["negative"]["after"]["status"], 200, "{seen}");
    assert_eq!(
        seen["negative"]["after"]["line"], "Newly-published GBP: 1 GBP, 3 in stock",
        "{seen}"
    );
    assert_eq!(
        seen["option write"],
        json!({"announced": ["/option/", "/option.md"], "line": "Closed now"}),
        "{seen}"
    );
    assert_eq!(
        seen["option rollback"],
        json!({"announced": null, "line": "Closed now"}),
        "{seen}"
    );
    assert_eq!(
        seen["option delete"],
        json!({"announced": ["/option/", "/option.md"], "line": "No notice"}),
        "{seen}"
    );
    let index: Vec<&str> = seen["index"]
        .as_array()
        .unwrap()
        .iter()
        .map(|v| v.as_str().unwrap())
        .collect();
    // Both one-row reads are recorded as listings (`*`), with the row they showed.
    for row in [
        "drives * /catalog/?media=nvme",
        "drives # /catalog/?media=nvme",
        "drives * /catalog.md?media=nvme",
        "drives * /opaque/",
        // A filter that matched nothing still depends on every write to the kind.
        "drives * /catalog/?media=tape",
        // The parameterized drive page still records its global and its row.
        "global:shop * /drives/alpha/",
    ] {
        assert!(index.contains(&row), "{row} in {index:?}");
    }
    // The exact item keeps runtime tracking. The query-free catalog, ranked list and literal
    // page use the fixed map, even though they still render their content at the origin.
    assert!(!index.contains(&"drives * /drives/alpha/"), "{index:?}");
    for path in [" /about/", " /catalog/", " /top/", " /option/"] {
        assert!(!index.iter().any(|row| row.ends_with(path)), "{path}: {index:?}");
    }

    // A second nvme drive, priced above every other: the filtered list grows from 1 to 2 and the
    // top page shows the new drive. Both URLs, the empty filter and the twin are announced.
    assert_eq!(
        seen["grown"],
        json!({
            "announced": ["/catalog/", "/catalog/?media=nvme", "/catalog/?media=tape", "/catalog.md?media=nvme", "/top/"],
            "nvme": ["Alpha", "Delta"],
            "top": "Delta",
            "twin": "# SpacePress test site\n\n- Alpha\n- Delta",
        }),
        "{seen}"
    );
    // A price and stock change: the item's page and every list of its kind, not another item's page.
    assert_eq!(
        seen["priced"],
        json!({
            "announced": ["/catalog/", "/catalog/?media=nvme", "/top/", "/drives/alpha/"],
            "drive": "Alpha: 12.5 USD, 0 in stock",
        }),
        "{seen}"
    );
    // A rolled-back write announces nothing, and the pages still show what they showed.
    assert_eq!(seen["rolled back"]["announced"], json!(null), "{seen}");
    assert_eq!(seen["rolled back"]["drive"], "Alpha: 12.5 USD, 0 in stock", "{seen}");
    assert_eq!(seen["rolled back"]["top"], "Delta", "{seen}");
    // A write to the global purges the pages that printed it (and no other), from the API…
    assert_eq!(
        seen["global"],
        json!({
            "announced": ["/catalog/", "/catalog/?media=nvme", "/drives/alpha/", "/drives/beta/"],
            "catalog": "EUR",
            "drive": "Alpha: 12.5 EUR, 0 in stock",
        }),
        "{seen}"
    );
    // …and from its options page, which saves the option itself.
    assert_eq!(
        seen["global option"],
        json!({ "announced": ["/catalog/", "/drives/alpha/"], "catalog": "GBP" }),
        "{seen}"
    );

    // A parameter the page doesn't declare: answered, never shared, never recorded, never announced.
    for (path, answer) in seen["junk"]["answers"].as_object().unwrap() {
        assert_eq!(answer, &json!([200, private, "no-cache"]), "{path}: {seen}");
    }
    assert_eq!(seen["junk"]["recorded"], json!([]), "{seen}");
    assert_eq!(seen["junk"]["announced"], json!([]), "{seen}");
    // Tracking tags alone (`utm_*`, `fbclid`): the untagged page's shared copy, under its URL, so
    // no tagged URL joins the index and the untagged URL's purge covers the tagged links.
    for (path, answer) in seen["tagged"]["answers"].as_object().unwrap() {
        assert_eq!(answer, &json!([200, shared, "cache"]), "{path}: {seen}");
    }
    assert_eq!(seen["tagged"]["recorded"], json!([]), "{seen}");
    assert_eq!(seen["tagged"]["tagged"], json!([]), "{seen}");
    // Nor does the shared copy hand one visitor's tags to the next: its `Link` header and `<link>`
    // tag name the untagged page's twin.
    assert_eq!(
        seen["tagged"]["twins"],
        json!({
            "/drives/alpha/?utm_source=x&fbclid=1": ["/drives/alpha.md", "/drives/alpha.md"],
            "/catalog/?utm_campaign=y&media=nvme": ["/catalog.md?media=nvme", "/catalog.md?media=nvme"],
        }),
        "{seen}"
    );
    // Declared parameters: 20 recorded variants of one path, the rest private; a write names those
    // 20 (and their twins), not the whole host; a variant unconfirmed for two windows gives way.
    assert_eq!(
        seen["variants"],
        json!({
            "max": 20,
            // `?media=nvme` and `?media=tape` were recorded already: 18 of the 22 new ones fit.
            "shared": 18,
            "private": 4,
            "recorded": 20,
            "announced": 20,
            "whole host": false,
            "recorded one": shared,
            "over the limit": private,
            "after two windows": shared,
            // The 18 stale ones went; `nvme`, `tape` (rendered since) and the new one stay.
            "recorded then": 3,
        }),
        "{seen}"
    );
}

/// Stylesheets and SVGs that pages, layouts and components import (docs/spec/tsx-to-php.md,
/// "Accepted"), on WordPress over HTTP: each page links its layouts' and its own stylesheets once,
/// in import order (the root layout's first), from the app plugin, with content-hashed names; a CSS
/// module's classes are renamed `<stem>_<class>` on the element and in the served file, and an SVG
/// import is its URL.
#[test]
fn imported_stylesheets_and_images_serve_from_the_app_plugin() {
    let project = fixture("app-assets", "serve");
    // An explicit asset import keeps its extension even when a TypeScript module shares its stem.
    for (path, source) in [
        ("sp/app/site.ts", "export {};"),
        (
            "sp/app/about/page.module.ts",
            r#"export default { card: "other-card", title: "other-title" };"#,
        ),
        ("sp/app/about/compass.ts", r#"export default "";"#),
    ] {
        std::fs::write(project.join(path), source).unwrap();
    }
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/app_assets.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    let files = |page: &str| -> Vec<String> {
        seen[page]["links"]
            .as_array()
            .unwrap()
            .iter()
            .map(|l| {
                assert_eq!(l["status"].as_i64(), Some(200), "{l}");
                assert!(l["type"].as_str().unwrap().starts_with("text/css"), "{l}");
                l["file"].as_str().unwrap().split('-').next().unwrap().to_string()
            })
            .collect()
    };
    // The layout's site.css first, then the page's module, then the client component's module.
    assert_eq!(files("about"), ["site", "page", "counter"], "{seen}");
    assert_eq!(files("plain"), ["site"], "{seen}");
    // Theme defaults load before the app's own styles, for TSX and Markdown pages alike.
    for page in ["about", "plain", "colophon"] {
        assert_eq!(
            seen[page]["styleOrder"][0], "global-styles-inline-css",
            "{page}: {seen}"
        );
        assert_eq!(seen[page]["styleOrder"][1], "late-theme-inline-css", "{page}: {seen}");
        assert_eq!(
            seen[page]["styleOrder"].as_array().unwrap().last().unwrap(),
            "owner-override-inline-css",
            "{page}: {seen}"
        );
        assert_eq!(seen[page]["ownerCss"], true, "{page}: {seen}");
        assert_eq!(
            seen[page]["styleOrder"].as_array().unwrap().len(),
            seen[page]["links"].as_array().unwrap().len() + 3,
            "{page}: {seen}"
        );
    }
    // A page.md has no imports of its own: it links what the layouts above it import.
    assert_eq!(seen["colophon"]["status"], 200, "{seen}");
    assert_eq!(files("colophon"), ["site"], "{seen}");
    assert_eq!(seen["colophon"]["classes"]["div"][0], "site", "{seen}");
    let css = |page: &str, i: usize| seen[page]["links"][i]["css"].as_str().unwrap().to_string();
    assert_eq!(
        css("about", 0),
        ":root{--ink:#1d2420}body{margin:0;color:var(--ink)}.site{max-width:48rem}"
    );
    assert_eq!(
        css("about", 1),
        ".page_title{font-size:2rem}.page_card .page_title{color:#1f4d3a}@media (min-width:40rem){.page_card{padding:1rem}}"
    );
    assert_eq!(
        css("about", 2),
        ".counter_button{border:0}.counter_on{background:#1f4d3a}"
    );
    // Small stylesheets (<= 4 KB) are inlined into <head> automatically.
    assert_eq!(seen["about"]["links"][0]["inline"], true);
    // The plain stylesheet's link is the same file on both pages.
    assert_eq!(seen["about"]["links"][0]["file"], seen["plain"]["links"][0]["file"]);
    assert_eq!(
        seen["about"]["classes"],
        serde_json::json!({ "div": ["site"], "section": ["page_card"], "h1": ["page_title"], "button": ["counter_button"] }),
        "{seen}"
    );
    let image = &seen["about"]["images"][0];
    assert_eq!(image["status"].as_i64(), Some(200), "{image}");
    assert!(image["type"].as_str().unwrap().starts_with("image/svg+xml"), "{image}");
    assert!(image["src"].as_str().unwrap().starts_with("compass-"), "{image}");
    assert!(image["body"].as_str().unwrap().contains("<circle"), "{image}");
}

/// Binary static assets (images, fonts, etc.) imported from TSX or referenced by relative `url(...)`
/// in imported stylesheets and CSS modules are copied under content-hashed names in `sp/app/assets/`
/// (served from `wp-content/`), deduplicated by bytes, and round-trip through hosted source bundles.
#[cfg(feature = "host")]
#[test]
fn imported_binary_assets_and_css_urls_bundle_into_app_assets() {
    let project = tempfile::tempdir().unwrap();
    let project = project.path();
    std::fs::create_dir_all(project.join("sp/app/about")).unwrap();
    std::fs::create_dir_all(project.join("sp/app/fonts")).unwrap();
    std::fs::write(
        project.join("spacepress.config.ts"),
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"binassets\", admin: false });\n",
    )
    .unwrap();
    // Non-UTF-8 binary bytes for PNG, WebP, and WOFF2.
    let png_bytes: Vec<u8> = vec![0x89, b'P', b'N', b'G', 0x0d, 0x0a, 0x1a, 0x0a, 0xff, 0x00, 0xfe];
    let webp_bytes: Vec<u8> = vec![b'R', b'I', b'F', b'F', 0xff, 0x80, 0x01, 0x02, b'W', b'E', b'B', b'P'];
    let font_bytes: Vec<u8> = vec![b'w', b'O', b'F', b'2', 0x00, 0xff, 0xde, 0xad, 0xbe, 0xef];
    std::fs::write(project.join("sp/app/about/hero.png"), &png_bytes).unwrap();
    std::fs::write(project.join("sp/app/about/tile.webp"), &webp_bytes).unwrap();
    std::fs::write(project.join("sp/app/fonts/inter.woff2"), &font_bytes).unwrap();
    std::fs::write(
        project.join("sp/app/about/theme.css"),
        "@font-face { font-family: Inter; src: url(\"../fonts/inter.woff2?v=1#f\") format(\"woff2\"); }\n.banner { background: url(./hero.png); }\n.root { background: url(/public-root.png); }\n",
    )
    .unwrap();
    std::fs::write(
        project.join("sp/app/about/card.module.css"),
        ".card { background-image: url('./tile.webp'); }\n",
    )
    .unwrap();
    std::fs::write(
        project.join("sp/app/about/page.tsx"),
        "import \"./theme.css\";\nimport styles from \"./card.module.css\";\nimport hero from \"./hero.png\";\nimport font from \"../fonts/inter.woff2\";\nexport default function About() {\n  return <div className={styles.card} data-font={font}><img src={hero} alt=\"Hero\" /></div>;\n}\n",
    )
    .unwrap();

    build(project);
    let assets_dir = project.join("sp/dist/wp-content/plugins/spacepress-app-binassets/sp/app/assets");
    let entries: std::collections::BTreeMap<String, Vec<u8>> = std::fs::read_dir(&assets_dir)
        .unwrap()
        .filter_map(|e| e.ok())
        .filter(|e| e.file_name() != ".htaccess")
        .map(|e| {
            (
                e.file_name().to_string_lossy().into_owned(),
                std::fs::read(e.path()).unwrap(),
            )
        })
        .collect();
    let find = |prefix: &str, ext: &str| -> (String, Vec<u8>) {
        entries
            .iter()
            .find(|(name, _)| name.starts_with(prefix) && name.ends_with(ext))
            .map(|(k, v)| (k.clone(), v.clone()))
            .unwrap_or_else(|| panic!("missing {prefix}*{ext} in {:?}", entries.keys().collect::<Vec<_>>()))
    };
    let (hero_file, hero_out) = find("hero-", ".png");
    let (tile_file, tile_out) = find("tile-", ".webp");
    let (font_file, font_out) = find("inter-", ".woff2");
    let (_, theme_out) = find("theme-", ".css");
    let (_, card_out) = find("card-", ".css");
    assert_eq!(hero_out, png_bytes);
    assert_eq!(tile_out, webp_bytes);
    assert_eq!(font_out, font_bytes);
    // Deduplicated: only 5 asset files total (hero, tile, inter, theme, card).
    assert_eq!(entries.len(), 5, "{:?}", entries.keys().collect::<Vec<_>>());
    let theme_css = String::from_utf8(theme_out).unwrap();
    assert!(theme_css.contains(&format!("url(./{font_file}?v=1#f)")), "{theme_css}");
    assert!(theme_css.contains(&format!("url(./{hero_file})")), "{theme_css}");
    assert!(theme_css.contains("url(/public-root.png)"), "{theme_css}");
    let card_css = String::from_utf8(card_out).unwrap();
    assert_eq!(card_css, format!(".card_card{{background-image:url(./{tile_file})}}"));
    let functions = std::fs::read_to_string(
        project.join("sp/dist/wp-content/plugins/spacepress-app-binassets/sp/app/functions.php"),
    )
    .unwrap();
    assert!(
        functions.contains(&format!("\\SpacePress\\Assets::url( '{hero_file}' )")),
        "{functions}"
    );
    assert!(
        functions.contains(&format!("\\SpacePress\\Assets::url( '{font_file}' )")),
        "{functions}"
    );

    // Hosted capture + compile round-trips binary assets byte-for-byte identically.
    let work = tempfile::tempdir().unwrap();
    let (sources, store) = (work.path().join("sources"), work.path().join("store"));
    spacepress::host::sources(project, &sources).unwrap();
    let built = spacepress::host::compile_to_store(&sources, &store, project, None).unwrap();
    let manifest: serde_json::Value =
        serde_json::from_str(&std::fs::read_to_string(store.join(format!("build/{}.json", built.build_id))).unwrap())
            .unwrap();
    let hosted_assets = store.join(format!(
        "app/{}/plugins/spacepress-app-binassets/sp/app/assets",
        manifest["app"].as_str().unwrap()
    ));
    for (name, bytes) in &entries {
        assert_eq!(
            &std::fs::read(hosted_assets.join(name)).unwrap(),
            bytes,
            "hosted asset {name}"
        );
    }
}

/// `composes` puts the other class on the element, whichever file it is in, and that file's rules
/// load first so the composing class can override them. `@import` finds an installed package.
#[test]
fn css_modules_compose_across_files_and_import_packages() {
    let project = tempfile::tempdir().unwrap();
    let project = project.path();
    write_files(
        project,
        &[
            (
                "spacepress.config.ts",
                "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"composes\", admin: false });\n",
            ),
            (
                "node_modules/@acme/ui/package.json",
                r#"{"name":"@acme/ui","version":"1.0.0","exports":{".":{"style":"./reset.css"}}}"#,
            ),
            ("node_modules/@acme/ui/reset.css", ".acme-reset { margin: 0 }\n"),
            (
                "sp/app/base.module.css",
                ".surface { color: red }\n.raised { composes: surface; top: 0 }\n",
            ),
            // This file is imported from another folder and composes relative to its own.
            (
                "sp/app/shared/tag.css",
                ".tag { composes: mark from \"./mark.module.css\" }\n",
            ),
            ("sp/app/shared/mark.module.css", ".mark { left: 0 }\n"),
            (
                "sp/app/card.module.css",
                "@import \"@acme/ui\";\n@import \"./shared/tag.css\";\n.card { composes: raised from \"./base.module.css\"; composes: wp-card from global; color: blue }\n.card :global(.wp-icon) { top: 1px }\n",
            ),
            (
                "sp/app/page.tsx",
                "import styles from \"./card.module.css\";\nexport default function P() { return <p className={styles.card}><b className={styles.tag}>Hi</b></p>; }\n",
            ),
        ],
    );
    build(project);
    let app = project.join("sp/dist/wp-content/plugins/spacepress-app-composes/sp/app");
    let functions = std::fs::read_to_string(app.join("functions.php")).unwrap();
    assert!(
        functions.contains("card_card base_raised base_surface wp-card") && functions.contains("card_tag mark_mark"),
        "{functions}"
    );
    let sheet = |prefix: &str| {
        let file = std::fs::read_dir(app.join("assets"))
            .unwrap()
            .map(|entry| entry.unwrap().file_name().into_string().unwrap())
            .find(|name| name.starts_with(prefix) && name.ends_with(".css"))
            .unwrap();
        let css = std::fs::read_to_string(app.join("assets").join(&file)).unwrap();
        (file, css)
    };
    let (base, base_css) = sheet("base-");
    let (card, card_css) = sheet("card-");
    assert_eq!(base_css, ".base_surface{color:red}.base_raised{top:0}");
    assert_eq!(
        card_css,
        ".card_acme-reset{margin:0}.card_card{color:#00f}.card_card .wp-icon{top:1px}"
    );
    let schema = std::fs::read_to_string(app.join("schema.php")).unwrap();
    let position = |file: &str| {
        schema
            .find(file)
            .unwrap_or_else(|| panic!("{file} isn't linked:\n{schema}"))
    };
    assert!(position(&base) < position(&card), "{schema}");

    // A hosted build has only the captured sources: the package's stylesheet must be one of them.
    let work = tempfile::tempdir().unwrap();
    let compiled = compile_sources(project, work.path());
    let hosted = glob_files(&compiled, &card);
    assert_eq!(hosted, [card_css], "{card} in {}", compiled.display());
}

/// An author can't edit a stylesheet in node_modules. What browsers skip in one doesn't stop the
/// build, and a warning says where it is.
#[test]
fn a_package_stylesheet_with_css_browsers_skip_builds_with_a_warning() {
    let project = tempfile::tempdir().unwrap();
    let project = project.path();
    write_files(
        project,
        &[
            (
                "spacepress.config.ts",
                "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"skips\", admin: false });\n",
            ),
            (
                "node_modules/old-ui/package.json",
                r#"{"name":"old-ui","version":"1.0.0"}"#,
            ),
            (
                "node_modules/old-ui/old.css",
                "code { font-family: monospace, monospace }\n@media (min-width: 0\\0) { .ie { top: 0 } }\n.a { *zoom: 1; margin: 10 20 };\n.b { top: 1px }\n.c { top: 2px }\n",
            ),
            (
                "sp/app/site.css",
                "@import \"old-ui/old.css\";\n.site { top: 0 }\n@import \"./late.css\";\n",
            ),
            ("sp/app/late.css", ".late { top: 3px }\n"),
            // Each stylesheet that imports the package reads it. One warning is enough.
            (
                "sp/app/page.tsx",
                "import \"./site.css\";\nimport \"old-ui/old.css\";\nexport default function P() { return <p>Hi</p>; }\n",
            ),
        ],
    );
    let out = first().arg("build").arg(project).output().unwrap();
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert!(out.status.success(), "{stderr}");
    for warning in [
        "warning: node_modules/old-ui/old.css:2:8: `(min-width: 0\\0)` isn't CSS SpacePress knows",
        "warning: node_modules/old-ui/old.css:3:6: `*zoom: 1` isn't a declaration browsers read",
        "warning: node_modules/old-ui/old.css:4:1: `.b` follows a `;`",
    ] {
        assert_eq!(stderr.matches(warning).count(), 1, "{warning} in:\n{stderr}");
    }
    let assets = project.join("sp/dist/wp-content/plugins/spacepress-app-skips/sp/app/assets");
    let site = std::fs::read_dir(assets)
        .unwrap()
        .map(|entry| entry.unwrap().path())
        .find(|path| path.file_name().unwrap().to_str().unwrap().starts_with("site-"))
        .unwrap();
    assert_eq!(
        std::fs::read_to_string(site).unwrap(),
        "code{font-family:monospace,monospace}@media (min-width: 0\\0){.ie{top:0}}.a{margin:10 20}.c{top:2px}.site{top:0}.late{top:3px}"
    );
}

/// Every later stylesheet would fail for the same reason, so there is one error, and it says which
/// stylesheets to look at.
#[test]
fn stylesheets_that_repeat_too_much_are_one_error() {
    let project = tempfile::tempdir().unwrap();
    let nested = |depth: usize| format!(".a {{ {}top: 0{}", "& & {".repeat(depth), "}".repeat(depth + 1));
    let names: Vec<_> = (0..60).map(|i| format!("sp/app/f{i:02}.css")).collect();
    let imports: String = (0..60).map(|i| format!("import \"./f{i:02}.css\";\n")).collect();
    let page = format!("{imports}export default function P() {{ return <p/>; }}\n");
    let (small, large) = (nested(17), nested(20));
    let mut files: Vec<(&str, &str)> = names.iter().map(|name| (name.as_str(), small.as_str())).collect();
    files[3].1 = &large;
    files.push(("sp/app/page.tsx", &page));
    let out = check_project(project.path(), &files);
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert_eq!(out.status.code(), Some(1), "{stderr}");
    assert_eq!(stderr.matches("error: ").count(), 1, "{stderr}");
    assert!(
        stderr.contains("repeat 32 MB of CSS. The largest shares: sp/app/f03.css (1"),
        "{stderr}"
    );
    assert_eq!(stderr.matches("%)").count(), 3, "{stderr}");
    assert!(stderr.contains("--> sp/app/f"), "{stderr}");
}

/// An inline style can use an animation's written name only while the output has it.
#[test]
fn an_inline_style_with_a_renamed_animation_gets_a_warning() {
    let build = |second: &'static str| {
        let project = tempfile::tempdir().unwrap();
        write_files(
            project.path(),
            &[
                (
                    "spacepress.config.ts",
                    "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"spins\", admin: false });\n",
                ),
                (
                    "sp/app/a.module.css",
                    "@keyframes spin { to { rotate: 1turn } }\n.a { top: 0 }\n",
                ),
                ("sp/app/b.module.css", second),
                (
                    "sp/app/page.tsx",
                    "import a from \"./a.module.css\";\nimport b from \"./b.module.css\";\nexport default function P() {\n  return <p className={a.a}><b className={b.b} style={{ animation: \"spin 1s linear infinite\" }}>Hi</b></p>;\n}\n",
                ),
            ],
        );
        let out = first().arg("build").arg(project.path()).output().unwrap();
        let stderr = String::from_utf8_lossy(&out.stderr).into_owned();
        assert!(out.status.success(), "{stderr}");
        stderr
    };
    let same = build("@keyframes spin { to { rotate: 1turn } }\n.b { top: 0 }\n");
    assert!(!same.contains("warning"), "{same}");
    let different = build("@keyframes spin { to { rotate: 2turn } }\n.b { top: 0 }\n");
    assert!(
        different.contains("warning: sp/app/page.tsx:4:68: `@keyframes spin` of sp/app/b.module.css is named `spin2`"),
        "{different}"
    );
}

/// A plugin can't reach the app's styles from CSS, as it can't through an import.
#[test]
fn a_plugin_cannot_use_the_apps_stylesheets() {
    let project = tempfile::tempdir().unwrap();
    for (css, column) in [
        (".w { composes: secret from \"../../sp/app/app.module.css\" }\n", 16),
        ("@import \"../../sp/app/app.module.css\";\n.w {}\n", 1),
    ] {
        rejects(
            project.path(),
            &[
                (
                    "spacepress.config.ts",
                    "import { defineConfig } from \"spacepress\";\nimport widget from \"spacepress-plugin-widget\";\nexport default defineConfig({ name: \"iso\", use: [widget()] });\n",
                ),
                (
                    "node_modules/spacepress-plugin-widget/package.json",
                    r#"{"name":"spacepress-plugin-widget","version":"1.0.0","exports":"./index.ts"}"#,
                ),
                (
                    "node_modules/spacepress-plugin-widget/index.ts",
                    "import { definePlugin } from \"spacepress\";\nimport styles from \"./w.module.css\";\nexport const name = styles.w;\nexport default () => definePlugin({ name: \"widget\" });\n",
                ),
                ("node_modules/spacepress-plugin-widget/w.module.css", css),
                ("sp/app/app.module.css", ".secret { top: 0 }\n"),
            ],
            "plugin \"widget\" can't import \"../../sp/app/app.module.css\": it is one of the app's own modules",
            &format!("node_modules/spacepress-plugin-widget/w.module.css:1:{column}"),
        );
    }
}

/// The text of every file named `name` below `dir`.
fn glob_files(dir: &Path, name: &str) -> Vec<String> {
    let mut found = Vec::new();
    for entry in std::fs::read_dir(dir).unwrap() {
        let path = entry.unwrap().path();
        if path.is_dir() {
            found.extend(glob_files(&path, name));
        } else if path.file_name().is_some_and(|file| file == name) {
            found.push(std::fs::read_to_string(&path).unwrap());
        }
    }
    found
}

/// End-to-end WordPress verification of the full modern asset pipeline:
/// CSS `@import` bundling + minification + small-CSS inlining (<= 4 KB) + large-CSS external linking,
/// `@font-face` + priority `<Image>` preloading, automatic intrinsic image dimensions, Vite query
/// modifiers (`?raw`, `?inline`, `?url`, `?meta`), and `"use client"` component asset imports.
#[test]
fn modern_asset_pipeline_works_end_to_end_on_wordpress() {
    let project = tempfile::tempdir().unwrap();
    let project = project.path();
    std::fs::create_dir_all(project.join("sp/app/fonts")).unwrap();
    std::fs::create_dir_all(project.join("sp/components")).unwrap();
    std::fs::write(
        project.join("spacepress.config.ts"),
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"modernassets\", admin: false });\n",
    )
    .unwrap();
    // A real raster large enough to ship a responsive candidate.
    let pixels = image::RgbImage::from_fn(800, 400, |x, y| image::Rgb([x as u8, y as u8, (x ^ y) as u8]));
    let mut png_bytes = std::io::Cursor::new(Vec::new());
    pixels.write_to(&mut png_bytes, image::ImageFormat::Png).unwrap();
    let png_bytes = png_bytes.into_inner();
    let woff2_bytes: Vec<u8> = vec![b'w', b'O', b'F', b'2', 0x00, 0xff, 0x01, 0x02];
    let ttf_bytes: Vec<u8> = vec![0x00, 0x01, 0x00, 0x00, 0xaa, 0xbb];
    std::fs::write(project.join("sp/app/hero.png"), &png_bytes).unwrap();
    let logo = image::RgbaImage::from_fn(192, 192, |x, y| {
        image::Rgba([x as u8, y as u8, (x ^ y) as u8, if x < 12 { 0 } else { 255 }])
    });
    logo.save(project.join("sp/app/logo.png")).unwrap();
    std::fs::create_dir_all(project.join("public/pictures")).unwrap();
    std::fs::write(project.join("public/pictures/cover.png"), &png_bytes).unwrap();
    std::fs::create_dir_all(project.join("sp/app/story")).unwrap();
    std::fs::write(
        project.join("sp/app/story/page.tsx"),
        r#"import { Content } from "spacepress/app";
import logo from "../logo.png";
const pictures: Record<string, string> = { logo };
const story = (logo: string) => `<!-- wp:image --><figure class="wp-block-image"><img class="cover" src="/pictures/cover.png" alt="Cover"/></figure><!-- /wp:image -->
<p>Words before the next pictures.</p>
<p><img class="imported" src="${logo}" alt=""></p>
<p><img class="authored" src="/pictures/cover.png" width="80" height="40" alt=""></p>
<p><img class="elsewhere" src="https://pictures.example/a.png" alt=""></p>`;
export default function Story() {
  return <main><Content value={story(pictures["logo"] ?? "")} /><Content value={`<p><img class="second" src="/pictures/cover.png" alt=""></p>`} /></main>;
}
"#,
    )
    .unwrap();
    std::fs::write(project.join("sp/app/fonts/inter.woff2"), &woff2_bytes).unwrap();
    std::fs::write(project.join("sp/app/fonts/inter.ttf"), &ttf_bytes).unwrap();
    std::fs::write(project.join("sp/app/note.txt"), "hello raw text").unwrap();
    std::fs::write(
        project.join("sp/app/tokens.css"),
        "@font-face { font-family: Inter; src: url(\"./fonts/inter.woff2\") format(\"woff2\"), url(\"./fonts/inter.ttf\") format(\"truetype\"); }\n:root { --accent: #ffffff; }\n",
    )
    .unwrap();
    std::fs::write(
        project.join("sp/app/small.css"),
        "@import \"./tokens.css\";\n.hero { background: url(./hero.png); color: var(--accent); }\n",
    )
    .unwrap();
    // > 4 KB stylesheet so it links externally instead of inlining.
    let mut big_css = String::new();
    for i in 0..260 {
        big_css.push_str(&format!(".big-rule-{i}{{padding:{i}px;margin:0}}\n"));
    }
    std::fs::write(project.join("sp/app/large.css"), &big_css).unwrap();
    std::fs::write(project.join("sp/app/standalone.css"), ".only-url { color: #aabbcc; }\n").unwrap();
    std::fs::write(project.join("sp/app/client.js"), "export const hydrated = true;\n").unwrap();
    std::fs::write(
        project.join("sp/components/icon.svg"),
        "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\"><rect width=\"16\" height=\"16\"/></svg>",
    )
    .unwrap();
    std::fs::write(
        project.join("sp/components/Badge.tsx"),
        "\"use client\";\nimport { useState } from \"react\";\nimport icon from \"./icon.svg\";\nimport inlineIcon from \"./icon.svg?inline\";\nimport logo from \"../app/logo.png\";\nexport function Badge() {\n  const [alt, setAlt] = useState(false);\n  return <button type=\"button\" onClick={() => setAlt(!alt)}><img className=\"client-img\" src={alt ? inlineIcon : icon} alt=\"Badge\" /><img className=\"bound-logo\" src={alt ? inlineIcon : logo} width={36} height={36} alt=\"\" /><img className=\"bound-width\" src={logo} width={alt ? 192 : 36} alt=\"\" /></button>;\n}\n",
    )
    .unwrap();
    std::fs::write(
        project.join("sp/app/page.tsx"),
        "import { Image } from \"spacepress/app\";\nimport \"./small.css\";\nimport \"./large.css\";\nimport heroUrl from \"./hero.png\";\nimport logo from \"./logo.png\";\nimport heroMeta from \"./hero.png?meta\";\nimport heroInline from \"./hero.png?inline\";\nimport rawNote from \"./note.txt?raw\";\nimport standaloneCssUrl from \"./standalone.css?url\";\nimport clientScriptUrl from \"./client.js?url\";\nimport iconUrl from \"../components/icon.svg\";\nimport { Badge } from \"../components/Badge\";\nexport const metadata = {\n  ogImage: heroUrl,\n  links: [{ rel: \"icon\", href: iconUrl, type: \"image/svg+xml\" }],\n  scripts: [clientScriptUrl],\n};\nexport default function Home() {\n  return (\n    <main data-raw={rawNote} data-css-url={standaloneCssUrl}>\n      <Image className=\"priority-img\" src={heroMeta} alt=\"Hero\" priority />\n      <Image className=\"lazy-img\" src={heroUrl} alt=\"Lazy\" />\n      <img className=\"plain-img\" src={heroUrl} alt=\"Plain\" />\n      <img className=\"inline-img\" src={heroInline} alt=\"Inline\" />\n      <Image className=\"logo\" src={logo} width={36} height={36} alt=\"\" priority />\n      <img className=\"null-logo\" src={logo} width={36} sizes={null} alt=\"\" />\n      <img className=\"undefined-logo\" src={logo} width={36} sizes={undefined} alt=\"\" />\n      <img className=\"responsive-logo\" src={logo} width={36} sizes=\"(max-width: 700px) 40px, 48px\" alt=\"\" />\n      <img className=\"full-logo\" src={logo} alt=\"\" />\n      <img className=\"custom-logo\" src={logo} width={36} srcSet=\"/custom.png 2x\" alt=\"\" />\n      <Badge />\n    </main>\n  );\n}\n",
    )
    .unwrap();

    build(project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/app_assets_modern.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(seen["status"], 200, "{seen}");
    // Small CSS (with bundled @import tokens.css) is minified, inlined, and its relative url(./...) resolved to wp-content/.
    let inlines = seen["inlineStyles"].as_array().unwrap();
    assert_eq!(inlines.len(), 1, "{seen}");
    let inline_css = inlines[0].as_str().unwrap();
    assert!(inline_css.contains("--accent:#fff"), "{inline_css}");
    assert!(
        inline_css.contains("/wp-content/plugins/spacepress-app-modernassets/sp/app/assets/hero-"),
        "{inline_css}"
    );
    assert!(
        inline_css.contains("/wp-content/plugins/spacepress-app-modernassets/sp/app/assets/inter-"),
        "{inline_css}"
    );
    // Large CSS (> 4 KB) is linked externally.
    let externals = seen["externalStyles"].as_array().unwrap();
    assert_eq!(externals.len(), 1, "{seen}");
    assert!(externals[0]["file"].as_str().unwrap().starts_with("large-"), "{seen}");
    assert_eq!(externals[0]["status"], 200);
    // Preloads: woff2 font (NOT ttf) + priority hero and logo images.
    let preloads = seen["preloads"].as_array().unwrap();
    assert_eq!(preloads.len(), 3, "{seen}");
    let font_preload = preloads.iter().find(|p| p["as"] == "font").unwrap();
    assert_eq!(font_preload["type"], "font/woff2");
    assert_eq!(font_preload["crossorigin"], "anonymous");
    assert!(
        font_preload["file"].as_str().unwrap().ends_with(".woff2"),
        "{font_preload}"
    );
    assert_eq!(font_preload["status"], 200);
    let preload_for = |prefix: &str| {
        preloads
            .iter()
            .find(|p| p["as"] == "image" && p["file"].as_str().unwrap().starts_with(prefix))
            .unwrap()
    };
    let img_preload = preload_for("hero-");
    assert_eq!(img_preload["fetchpriority"], "high");
    assert!(
        img_preload["file"].as_str().unwrap().starts_with("hero-"),
        "{img_preload}"
    );
    assert_eq!(img_preload["status"], 200);
    // <Image priority>, <Image lazy>, plain <img> auto-dimensions, ?inline data URI, and client component asset!
    assert_eq!(seen["forcedExternal"], 1, "the site can opt out of CSS inlining");
    let imgs = &seen["imgs"];
    assert_eq!(imgs["priority-img"]["width"], "800");
    assert_eq!(imgs["priority-img"]["height"], "400");
    assert_eq!(imgs["priority-img"]["loading"], "eager");
    assert_eq!(imgs["priority-img"]["decoding"], "async");
    assert_eq!(imgs["priority-img"]["fetchpriority"], "high");
    assert_eq!(imgs["priority-img"]["status"], 200);
    assert_eq!(imgs["lazy-img"]["width"], "800");
    assert_eq!(imgs["lazy-img"]["height"], "400");
    assert_eq!(imgs["lazy-img"]["loading"], "lazy");
    assert_eq!(imgs["plain-img"]["width"], "800");
    assert_eq!(imgs["plain-img"]["height"], "400");
    // Pictures in content: the app's own get their size, and loading stays as WordPress leaves it.
    let story = &seen["story"];
    let picture = |class: &str| {
        let img = &story[class];
        (
            img["width"].as_str().unwrap(),
            img["height"].as_str().unwrap(),
            img["loading"].as_str().unwrap(),
        )
    };
    assert_eq!(picture("cover"), ("800", "400", ""), "{story}");
    assert_eq!(picture("imported"), ("192", "192", ""), "{story}");
    assert_eq!(picture("authored"), ("80", "40", "lazy"), "{story}");
    assert_eq!(picture("elsewhere"), ("", "", ""), "{story}");
    assert_eq!(picture("second"), ("800", "400", ""), "{story}");
    assert!(
        imgs["inline-img"]["src"]
            .as_str()
            .unwrap()
            .starts_with("data:image/png;base64,")
    );
    assert_eq!(imgs["client-img"]["width"], "16");
    assert_eq!(imgs["client-img"]["height"], "16");
    assert_eq!(imgs["client-img"]["status"], 200);
    let srcset = imgs["priority-img"]["srcset"].as_str().unwrap();
    assert!(
        srcset.contains(".webp 480w, ") && srcset.ends_with(".png 800w"),
        "{srcset}"
    );
    assert_eq!(seen["variantStatus"], 200);
    assert_eq!(img_preload["srcset"], srcset);
    assert_eq!(imgs["priority-img"]["sizes"], "");
    // A small slot gets matching image and preload candidates. No extra markup for the same
    // asset at its natural width or when the author supplied a custom source set.
    let logo_set = imgs["logo"]["srcset"].as_str().unwrap();
    assert!(
        logo_set.contains(".webp 48w, ") && logo_set.contains(".webp 80w, ") && logo_set.ends_with(".png 192w"),
        "{logo_set}"
    );
    assert_eq!(seen["logoStatus"], 200);
    assert_eq!(imgs["logo"]["sizes"], "36px");
    assert_eq!(preload_for("logo-")["sizes"], "36px");
    assert_eq!(preload_for("logo-")["srcset"], logo_set);
    for class in ["null-logo", "undefined-logo"] {
        assert_eq!(imgs[class]["srcset"], logo_set);
        assert_eq!(imgs[class]["sizes"], "36px");
    }
    assert_eq!(imgs["responsive-logo"]["srcset"], logo_set);
    assert_eq!(imgs["responsive-logo"]["sizes"], "(max-width: 700px) 40px, 48px");
    assert_eq!(imgs["full-logo"]["srcset"], "");
    assert_eq!(imgs["full-logo"]["sizes"], "");
    assert_eq!(imgs["custom-logo"]["srcset"], "/custom.png 2x");
    assert_eq!(imgs["custom-logo"]["sizes"], "");
    for class in ["bound-logo", "bound-width"] {
        assert_eq!(imgs[class]["src"], imgs["logo"]["src"]);
        assert_eq!(imgs[class]["width"], "36");
        assert_eq!(imgs[class]["srcset"], "");
        assert_eq!(imgs[class]["sizes"], "");
    }
    // ?raw and ?url on CSS (without auto-enqueuing standalone.css).
    assert_eq!(seen["raw"], "hello raw text");
    assert_eq!(seen["cssUrlStatus"], 200);
    assert!(seen["cssUrlFile"].as_str().unwrap().starts_with("standalone-"));
    // Client component Interactivity config carries its imported asset URL.
    let client_icon = seen["clientConfigAssets"]["icon"].as_str().unwrap();
    assert!(
        client_icon.contains("/wp-content/plugins/spacepress-app-modernassets/sp/app/assets/icon-"),
        "{client_icon}"
    );
    // Static metadata asset imports (.js?url in scripts, icon in links, hero in ogImage) resolve to wp-content/.
    let scripts = seen["scripts"].as_array().unwrap();
    assert_eq!(scripts.len(), 1, "{seen}");
    assert!(
        scripts[0]["src"]
            .as_str()
            .unwrap()
            .contains("/wp-content/plugins/spacepress-app-modernassets/sp/app/assets/client-"),
        "{seen}"
    );
    assert_eq!(scripts[0]["status"], 200);
    assert!(scripts[0]["type"].as_str().unwrap().contains("javascript"), "{seen}");
    assert_eq!(scripts[0]["body"], "export const hydrated = true;\n");
    let meta_icons = seen["metaIcons"].as_array().unwrap();
    assert!(
        meta_icons.iter().any(|ic| ic["href"]
            .as_str()
            .unwrap_or_default()
            .contains("/wp-content/plugins/spacepress-app-modernassets/sp/app/assets/icon-")
            && ic["status"] == 200),
        "{seen}"
    );
    assert!(
        seen["ogImage"]
            .as_str()
            .unwrap()
            .contains("/wp-content/plugins/spacepress-app-modernassets/sp/app/assets/hero-"),
        "{seen}"
    );
    assert_eq!(seen["ogImageStatus"], 200);
}

/// `spacepress doctor --site <url> --links` on a served SpacePress site: every link and `#anchor` the docs
/// pages make, from Markdown content, TSX and WordPress, is followed; the broken ones are reported
/// with the page they are on. The crawl starts at `/`, which the docs fixture leaves to WordPress: with a
/// root layout and no front page that is a 404, so this site has a `page.tsx` there.
#[test]
fn doctor_finds_broken_links_and_anchors_on_a_site() {
    let project = fixture("docs-kind", "links");
    std::fs::write(
        project.join("sp/app/page.tsx"),
        "export default function Home() { return <a href=\"/docs/introduction\">Read the docs</a>; }\n",
    )
    .unwrap();
    // A doc whose links are good, broken, or point at a heading that isn't there.
    std::fs::write(
        project.join("content/docs/links.md"),
        "---\ntitle: Links\norder: 9\n---\n\n\
         - [Install](/docs/guides/install), [its heading](/docs/introduction#small-print) and [this page's](#links-here).\n\
         - [A page that isn't there](/docs/nowhere).\n\
         - [A heading that isn't there](/docs/introduction#no-such-heading).\n\
         - [Another site](https://example.invalid/gone) is not fetched.\n\n\
         ## Links here\n\nText.\n",
    )
    .unwrap();
    build(&project);
    let work = tempfile::tempdir().unwrap();
    let compiled = compile_sources(&project, work.path());
    let mut server = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/serve_built.php"))
        .arg(project.join("sp/dist/wp-content"))
        .arg(compiled.join("seed"))
        .env("SP_WP_THEMES", "1")
        .stdout(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    let mut line = String::new();
    std::io::BufRead::read_line(&mut std::io::BufReader::new(server.stdout.take().unwrap()), &mut line).unwrap();
    let url = serde_json::from_str::<serde_json::Value>(&line).unwrap_or_else(|_| panic!("serve: {line}"))["url"]
        .as_str()
        .unwrap()
        .to_string();
    let out = first()
        .args(["doctor", "--json", "--links", "--site"])
        .arg(&url)
        .arg(&project)
        .output()
        .unwrap();
    let _ = Command::new("kill").arg(server.id().to_string()).output();
    let _ = server.wait();
    let _ = std::fs::remove_dir_all(&project);
    let report: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap_or_else(|_| {
        panic!(
            "{}{}",
            String::from_utf8_lossy(&out.stdout),
            String::from_utf8_lossy(&out.stderr)
        )
    });
    let links = report["data"]["checks"]
        .as_array()
        .unwrap()
        .iter()
        .find(|c| c["name"] == "links")
        .unwrap()
        .clone();
    assert_eq!(links["ok"], false, "{report}");
    assert!(!out.status.success());
    // Exactly the two broken links, each on the page that makes it, from the doc's Markdown.
    assert_eq!(
        report["data"]["links"],
        serde_json::json!([
            { "on": "/docs/links", "href": "/docs/introduction#no-such-heading", "problem": "/docs/introduction has no element with id \"no-such-heading\"" },
            { "on": "/docs/links", "href": "/docs/nowhere", "problem": "answers 404" },
        ]),
        "{report}"
    );
}

/// `apiReference()` from "spacepress/content": the app's own OpenAPI document, and one in `public/`,
/// rendered by pages as an API reference, on WordPress over HTTP (tests/php/api_reference.php).
#[test]
fn api_reference_renders_openapi_as_pages() {
    let project = fixture("api-reference", "serve");
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/api_reference.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    // The index: the document's title, this site as its server, a section per tag in the
    // document's order, and a link per operation named by its operationId.
    let index = &seen["index"];
    assert_eq!(index["status"], 200);
    assert_eq!(index["h1"], serde_json::json!(["Apiref API"]));
    assert!(
        index["server"][0].as_str().unwrap().ends_with("/wp-json/spacepress/v1"),
        "{index}"
    );
    assert_eq!(index["tags"][0], "notes");
    assert_eq!(index["tags"][1], "actions");
    assert_eq!(index["tags"][2], "word-press");
    assert_eq!(index["notes"][0], "/api/notes/notes-list/");
    assert_eq!(index["notes"][4], "/api/notes/notes-delete/");
    // The document's Markdown description, as HTML.
    assert_eq!(index["description"], "apiref");
    // One operation: the endpoint, who may call it, each parameter with where it goes and its
    // constraints, the response's fields nested by depth, and a request sample.
    let list = &seen["list"];
    assert_eq!(list["endpoint"], serde_json::json!(["GET /notes"]));
    assert_eq!(list["access"], serde_json::json!(["anyone"]));
    assert_eq!(
        list["limit"],
        serde_json::json!(["integer", "in query", "min 1 · default: 50"])
    );
    assert_eq!(list["response"][0], "depth-0 data Note[]");
    assert_eq!(list["response"][2], "depth-1 title string");
    assert_eq!(list["response"][3], "depth-1 body string | null");
    let response = list["response"].as_array().unwrap();
    assert!(
        response.contains(&serde_json::json!("depth-0 cursor string | null")),
        "{response:?}"
    );
    assert!(
        response.contains(&serde_json::json!("depth-0 total integer")),
        "{response:?}"
    );
    assert!(
        list["curl"][0].as_str().unwrap().starts_with("curl -g -X GET 'http://"),
        "{list}"
    );
    // A write: its JSON body's fields, and samples that send the required ones.
    let create = &seen["create"];
    assert_eq!(create["body type"], serde_json::json!(["application/json"]));
    assert_eq!(create["body"][0], "title string");
    assert!(
        create["curl"][0]
            .as_str()
            .unwrap()
            .contains(r#"-d '{"title":"string"}'"#),
        "{create}"
    );
    assert!(
        create["fetch"][0]
            .as_str()
            .unwrap()
            .contains(r#"body: JSON.stringify({"title":"string"})"#),
        "{create}"
    );
    assert_eq!(seen["missing"], 404);
    // A document in public/: path-level parameters, $refs followed, a schema that refers to
    // itself shown once (the cycle stops), and nested fields one level deeper.
    assert_eq!(
        seen["partner"],
        serde_json::json!({
            "status": 200,
            "h1": ["Partner API"],
            "server": ["https://partner.example/v2"],
            "params": ["id path string required"],
            "fields": [
                "200 d0 id: string required",
                "200 d0 lines: Line[]",
                "200 d1 sku: string (matches ^[A-Z]+$)",
                "200 d1 qty: integer (min 1)",
                "200 d0 parent: Order"
            ],
            "id": ["get-order"]
        })
    );
    // What goes wrong in practice: a description's blocks are text, never the site's dynamic
    // blocks; the operation's parameter replaces the path's; allOf and const; JSON over a form
    // body; slugs that collide get -2; and a quote in the server is quoted in the curl sample.
    assert_eq!(
        seen["edge"],
        serde_json::json!({
            "status": 200,
            "description": "Plain text.",
            "renders blocks": false,
            "sections": ["unicode--items-list", "unicode--items-list-2"],
            "params": ["id: integer"],
            "fields": ["count: Count min 1 required", "kind: \"fixed\" always \"fixed\""],
            "body": ["application/json note!"],
            "curl": "curl -g -X GET 'https://h.example/a'\\''b/x/{id}' \\\n  -H 'Accept: application/json'"
        })
    );
}

/// A docs page whose content is a JSON document tree from an API, as spacefast.com's docs read the
/// control plane's: the page and its `metadata` `fetch()` the tree at request time over HTTPS, and
/// recursive server components (`tests/fixtures/docs-tree/sp/components/`) render every node type,
/// on WordPress (tests/php/docs_tree.php). A tree of about 700 KB renders well inside the 10 s fetch
/// budget; the 1 MiB fetch limit counts the decoded body, so a gzip-encoded tree over 1 MiB is
/// refused too.
#[test]
fn docs_tree_renders_a_fetched_document() {
    let project = fixture("docs-tree", "serve");
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/docs_tree.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value =
        serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)));
    let sizes = &seen["sizes"];
    assert!(sizes["big"]["json"].as_u64().unwrap() > 700_000, "{sizes}");
    assert!(sizes["over"]["json"].as_u64().unwrap() > 1_048_576, "{sizes}");
    assert!(sizes["over"]["gzip"].as_u64().unwrap() < 1_048_576, "{sizes}");
    for page in ["big", "big-gz"] {
        let p = &seen["pages"][page];
        assert_eq!(p["status"], 200, "{page}: {p}");
        // `metadata` read the same tree.
        assert_eq!(p["title"], "Big page", "{page}: {p}");
        assert_eq!(p["description"], true, "{page}: {p}");
        // Every section rendered, every node type at its depth.
        let sections = p["h2"].as_u64().unwrap();
        assert!(sections >= 20, "{page}: {p}");
        for (key, per_section) in [
            ("h3", 1),
            ("tables", 1),
            ("tabs", 1),
            ("tokens", 54),
            ("nestedLists", 9),
        ] {
            assert_eq!(p[key].as_u64().unwrap(), sections * per_section, "{page} {key}: {p}");
        }
        // Inline nodes nest, and text from the API is escaped.
        assert_eq!(
            p["paragraph"],
            "<p>Deploy step 1 writes <strong>the build</strong> with <code class=\"inline-code\">sf publish</code>, see <a href=\"/docs/step-1\" class=\"link\"><em>the guide</em></a>. Press <kbd>Enter</kbd><br><img src=\"/i.png\" alt=\"diagram\"> &lt;script&gt;alert(1)&lt;/script&gt; &amp; done.</p>",
            "{page}: {p}"
        );
        // A highlighted token's colors for both themes.
        assert_eq!(
            p["token"], "<span style=\"--l:#D73A49;--d:#F97583\">const </span>",
            "{page}: {p}"
        );
        // `<Html>` keeps `class` on a `<span>`.
        assert_eq!(
            p["note"], "<div class=\"note\"><span class=\"badge\">New</span></div>",
            "{page}: {p}"
        );
    }
    // Over 1 MiB decoded: refused, plain or gzip-encoded, and the page fails as a 500.
    for page in ["over", "over-gz"] {
        assert_eq!(seen["pages"][page]["status"], 500, "{page}: {}", seen["pages"][page]);
    }
    // Recursion depth: 200 nested blockquotes render to the bottom.
    assert_eq!(seen["pages"]["deep"]["status"], 200);
    assert_eq!(seen["pages"]["deep"]["deepest"], 1, "{}", seen["pages"]["deep"]);
    // The server's own cost for the 700 KB page (both fetches, the render and WordPress): well
    // inside the fetch budget and PHP's default 128 MB.
    for request in seen["server"].as_array().unwrap() {
        if request["uri"] == "/docs/big/" || request["uri"] == "/docs/big-gz/" {
            assert!(request["ms"].as_f64().unwrap() < 5_000.0, "{request}");
            assert!(request["peak"].as_u64().unwrap() < 96 * 1024 * 1024, "{request}");
        }
    }
    // The page and its metadata each fetched the tree, and the gzip pages went over the wire
    // compressed: the over-limit gzip body was small, so the decoded size is what was refused.
    let origin = seen["origin"].as_array().unwrap();
    let sent = |path: &str| -> Vec<serde_json::Value> {
        origin
            .iter()
            .filter(|r| r["path"] == format!("GET /pages/{path} HTTP"))
            .map(|r| r["sent"].clone())
            .collect()
    };
    assert_eq!(sent("big").len(), 2, "{origin:?}");
    assert_eq!(sent("big-gz"), vec![sizes["big"]["gzip"].clone(); 2], "{origin:?}");
    assert_eq!(sent("over-gz"), vec![sizes["over"]["gzip"].clone()], "{origin:?}");
}

/// A hierarchical kind at the site root (`url: "/:path"`), rendered by `sp/app/[...path]` beside the
/// app's own pages, on WordPress over HTTP (tests/php/docs_root.php).
#[test]
fn docs_at_the_site_root() {
    let project = fixture("docs-root", "serve");
    build(&project);
    let work = tempfile::tempdir().unwrap();
    let compiled = compile_sources(&project, work.path());
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/docs_root.php"))
        .arg(project.join("sp/dist/wp-content"))
        .arg(compiled.join("seed"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    let page = |status: u16, h1: &str| serde_json::json!({ "status": status, "h1": h1, "location": null });
    // Each published item at its path, parent by parent; the app's own pages beside them.
    assert_eq!(seen["pages"]["/"], page(200, "Home"));
    assert_eq!(seen["pages"]["/getting-started/"], page(200, "Get started"));
    assert_eq!(seen["pages"]["/reference/"], page(200, "Reference"));
    assert_eq!(seen["pages"]["/reference/config/"], page(200, "Config API"));
    assert_eq!(seen["pages"]["/playground/"], page(200, "Playground"));
    assert_eq!(
        seen["bare"],
        serde_json::json!({ "status": 301, "h1": null, "location": "/reference/config/" })
    );
    // A draft, a path with the wrong parent, the slug alone and an unknown path: the app's 404.
    for path in ["/roadmap/", "/reference/nothing/", "/nothing/", "/config/"] {
        assert_eq!(seen["pages"][path], page(404, "Not here"), "{path}");
    }
    // Links, the tree and the pager all use the root paths, as does WordPress's sitemap.
    assert_eq!(seen["permalink"], "/reference/config/");
    assert_eq!(seen["tree"], serde_json::json!(["/getting-started/", "/reference/"]));
    assert_eq!(seen["next"], "/reference/");
    assert_eq!(
        seen["sitemap"],
        serde_json::json!(["/getting-started/", "/reference/", "/reference/config/"])
    );
    // WordPress's own addresses keep answering, and so do its Pages, posts and their twins: the kind
    // takes a path only when one of its items is there.
    assert_eq!(
        seen["wordpress"],
        serde_json::json!({ "/wp-login.php": 200, "/feed/": 200, "/llms.txt": 200, "/robots.txt": 200, "/getting-started.md": 200, "/reference/config.md": 200 })
    );
    assert_eq!(seen["twin"], true);
    assert_eq!(
        seen["wordpress pages"],
        serde_json::json!({ "/about/": [200, true], "/news/": [200, true], "/about.md": [200, true], "/news.md": [200, true] })
    );
    // Nothing a signed-out visitor may not read reaches them: an item the read rule hides, an item
    // under a draft, a draft, or any of them with its `/` written as %2F, as a page or a twin.
    for (path, answer) in seen["hidden"].as_object().unwrap() {
        assert_eq!(answer, &serde_json::json!([404, false]), "{path}");
    }
    // Neither the bare spelling nor another case of a hidden item's path redirects: a redirect would
    // tell the visitor the item exists.
    assert_eq!(seen["hidden"].as_object().unwrap().len(), 13);
    // An item under a first segment WordPress or SpacePress owns (`/auth`) has no URL of its own.
    assert!(
        seen["reserved permalink"].as_str().unwrap().contains("?post_type="),
        "{seen}"
    );
    // A WordPress Page at an item's path keeps it; a form posting to a Page isn't refused.
    assert_eq!(seen["page wins"], serde_json::json!([200, true, false]));
    assert_eq!(seen["post to a page"], 200);
    // Another case of the path redirects to the item's own.
    assert_eq!(seen["case"], serde_json::json!([301, "/reference/config/"]));
    // A link under the root kind's catch-all carries no template, so a click loads the page.
    assert_eq!(
        seen["link templates"],
        serde_json::json!({ "/about/": null, "/reference/config": null, "/playground": "document" })
    );
}

/// The project's `public/` folder at the site root (spec §1: "static files, served as-is"), on
/// WordPress over HTTP (tests/php/public_root.php): each file at its path with its type; the app's
/// own page over a file of the same name; never a dotfile, PHP, a path out of the folder or one
/// WordPress owns.
#[test]
fn public_files_serve_at_the_site_root() {
    let project = fixture("public-root", "serve");
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/public_root.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(
        seen["packaged"],
        serde_json::json!({
            "env": false,
            "php": false,
            "htaccess": true,
            "indexSymlinked": false,
            "existingPreserved": "real-root-file",
            "logoIsSymlink": true,
            "logoTargetInWpContent": true
        })
    );
    assert_eq!(
        seen["served"],
        serde_json::json!({
            "/compiler.wasm": [200, "application/wasm", 8],
            "/logo.svg": [200, "image/svg+xml", 41],
            "/files/blog.json": [200, "application/json", 11],
            "/files/blobs/0a1b.txt": [200, "text/plain; charset=utf-8", 9],
            "/files/": [200, "text/html; charset=utf-8", 35],
            "/og/index.png": [200, "image/png", 8],
            "/.well-known/ai.json": [200, "application/json", 13],
            "/notes.md": [200, "text/markdown; charset=utf-8", 15],
            "/robots-extra.txt": [200, "text/plain; charset=utf-8", 14],
            "/it's.txt": [200, "text/plain; charset=utf-8", 1],
            "/index.html": [200, "text/html; charset=utf-8", 21]
        })
    );
    assert_eq!(
        seen["wpIndex"],
        serde_json::json!([200, "text/html; charset=utf-8", 21])
    );
    // robots.txt, llms.txt, feeds and SpacePress Identity's discovery document stay WordPress's.
    for (path, kept) in seen["wordpress"].as_object().unwrap() {
        assert_eq!(kept, true, "{path}");
    }
    // A `[slug]` route at the root doesn't take a file's path.
    assert_eq!(seen["beside a dynamic route"], 200);
    assert_eq!(seen["home"], false);
    // `sp/app/about/page.tsx` wins over `public/about`.
    assert_eq!(seen["about"], serde_json::json!([200, true, false]));
    // `<Link>` to a file in `public/` keeps its root path, though the root `[slug]` route also matches it;
    // a link to a page is written at the page's one address.
    assert_eq!(
        seen["about links"],
        serde_json::json!({ "file": "/logo.svg", "nested": "/files/blog.json", "page": "/about/" })
    );
    // Never a file's bytes for a dotfile, PHP (as Windows would read `run.php.`, `run.php `,
    // `run.php::$DATA`, or in capitals), a path out of the folder, or a link that leaves it.
    for (path, answer) in seen["refused"].as_object().unwrap() {
        assert_eq!(answer, &serde_json::json!([true, false]), "{path}");
    }
    assert_eq!(seen["refused"].as_object().unwrap().len(), 15);
    assert_eq!(seen["head"], serde_json::json!([200, "", "11"]));
    // /.well-known/* stays served at the site root through PHP with ETag, 304, cache and CORS headers.
    assert_eq!(
        seen["wellKnown"],
        serde_json::json!({
            "cache": "public, max-age=300",
            "notModified": [304, 304, 304, 304, 200, 200, 200, 200],
            "cors": ["*", "*", null]
        })
    );
    // A POST isn't served a file; the `[slug]` page answers it as pages do (405).
    assert_eq!(seen["post"], 405);
    // PHP without `symlink()`: nothing is linked, pages render and PHP serves the same files.
    assert_eq!(
        seen["without symlink"],
        serde_json::json!({
            "linked": false,
            "about": 200,
            "/logo.svg": [200, "image/svg+xml", 41],
            "/files/blog.json": [200, "application/json", 11],
            "/.env": [404, "text/html; charset=UTF-8", null],
            "/%2eenv": [404, "text/html; charset=UTF-8", null],
            "/files/../.env": [404, "text/html; charset=UTF-8", null],
            "/files/%2e%2e/.env": [404, "text/html; charset=UTF-8", null],
            "/nested/run.php": [404, "text/html; charset=UTF-8", null],
            "/linked.txt": [404, "text/html; charset=UTF-8", null],
            "/missing.png": [404, "text/html; charset=UTF-8", null]
        })
    );
    assert_eq!(
        seen["cleaned"],
        serde_json::json!({
            "logoRemoved": true,
            "filesDirRemoved": true,
            "existingStillThere": "real-root-file"
        })
    );
}

/// A docs section as a kind (docs/decisions/2026-11-13-docs-kind.md): a hierarchical collection
/// seeded from a folder of Markdown by a hosted compile, served by one catch-all page that reads
/// `nav`, `pager` and `headings` from "spacepress/content", on WordPress over HTTP (tests/php/docs_kind.php).
#[test]
fn docs_kind_serves_a_folder_tree_with_navigation() {
    let project = fixture("docs-kind", "serve");
    let components = project.join("sp/components");
    let callout = components.join("Callout.tsx");
    let source = std::fs::read_to_string(&callout).unwrap();
    std::fs::write(callout, format!("import \"./callout.css\";\n{source}")).unwrap();
    std::fs::write(components.join("callout.woff2"), b"wOF2\x00\xff\x01\x02").unwrap();
    std::fs::write(
        components.join("callout.css"),
        r#"@font-face { font-family: Callout; src: url("./callout.woff2"); } .callout { font-family: Callout; }"#,
    )
    .unwrap();
    build(&project);
    let work = tempfile::tempdir().unwrap();
    let compiled = compile_sources(&project, work.path());
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/docs_kind.php"))
        .arg(project.join("sp/dist/wp-content"))
        .arg(compiled.join("seed"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    // The folder tree is stored as WordPress stores Pages: parent and order on the post itself.
    assert_eq!(seen["seed"]["docs"]["created"], 8);
    assert_eq!(seen["type hierarchical"], true);
    assert_eq!(
        seen["stored"],
        serde_json::json!({
            "introduction": [null, 1, "publish"], "guides": [null, 2, "publish"], "reference": [null, 3, "publish"],
            "install": ["guides", 1, "publish"], "setup": ["guides", 1, "publish"], "deploy": ["guides", 3, "publish"],
            "roadmap": ["guides", 2, "draft"], "space": ["deploy", 0, "publish"],
        })
    );
    // What the rest of WordPress is told a doc's URL is (an SEO or breadcrumb plugin, `is_singular()`,
    // `get_queried_object()`): the doc, a singular item of the kind's post type, at the top of the tree
    // or below it. Core prints `single single-<post type> postid-<id>` for it, and sends none of the
    // no-cache headers it sends with a 404.
    let wordpress = &seen["wordpress"];
    assert_eq!(wordpress["type"], "sp_docs");
    let is_doc = |page: &serde_json::Value, what: &str| {
        let id = page["expected id"].as_u64().unwrap();
        assert!(id > 0, "{what}");
        let query = serde_json::json!({ "id": id, "type": "sp_docs", "is_404": false, "is_singular": true });
        assert_eq!(page["status"], 200, "{what}");
        assert_eq!(page["resolved"], query, "{what}: what WordPress resolved the URL to");
        assert_eq!(
            page["query"], query,
            "{what}: what a plugin is told while the page renders"
        );
        assert_eq!(
            page["body"],
            serde_json::json!([
                "wp-singular",
                "sp_docs-template-default",
                "single",
                "single-sp_docs",
                format!("postid-{id}"),
                "spacepress-app"
            ]),
            "{what}"
        );
        assert_eq!(page["expires"], serde_json::Value::Null, "{what}: no `Expires: … 1984`");
        assert_eq!(
            page["cache"], "public, max-age=0, s-maxage=300, must-revalidate",
            "{what}"
        );
    };
    is_doc(&wordpress["install"], "/docs/guides/install");
    is_doc(&wordpress["introduction"], "/docs/introduction");
    is_doc(&wordpress["space"], "/docs/guides/deploy/space");
    // A page argument that shares core's name (`?page=2`, `<!--nextpage-->` paging) is the page's own:
    // the doc, a 200, no 404 headers (core adds its `paged-2` body classes, as for any paged post).
    let paged = &wordpress["paged"];
    let doc =
        serde_json::json!({ "id": paged["expected id"], "type": "sp_docs", "is_404": false, "is_singular": true });
    assert_eq!(
        (&paged["status"], &paged["resolved"], &paged["query"]),
        (&serde_json::json!(200), &doc, &doc),
        "{paged}"
    );
    // The page declares no `page` parameter, so this URL is the visitor's own answer, not a shared one.
    assert_eq!(paged["cache"], "private, no-store, max-age=0", "{paged}");
    assert!(
        !paged["body"]
            .as_array()
            .unwrap()
            .contains(&serde_json::json!("error404")),
        "{paged}"
    );
    // A path with no item is the app's 404, and WordPress's.
    let missing = &wordpress["missing"];
    let not_found = serde_json::json!({ "id": 0, "type": null, "is_404": true, "is_singular": false });
    assert_eq!(missing["status"], 404);
    assert_eq!(missing["resolved"], not_found);
    assert_eq!(missing["query"], not_found);
    assert_eq!(missing["body"], serde_json::json!(["error404", "spacepress-app"]));
    assert_eq!(missing["cache"], "private, no-store, max-age=0");
    // One address per page (#462), the permalink structure's (`/%postname%/`, a trailing slash): the
    // bare spelling 301s there with its query string. The address itself, a `.md` twin, the REST routes
    // (SpacePress's API among them) and WordPress's own paths answer where they are. A path no doc has, and
    // `/docs` (the catch-all with no item), are a 404 where they were asked, as WordPress answers one.
    assert_eq!(
        seen["spellings"],
        serde_json::json!({
            "bare": [301, "/docs/introduction/"],
            "bare nested": [301, "/docs/guides/deploy/space/"],
            "bare with query": [301, "/docs/introduction/?ref=nav&page=2"],
            "bare section": [404, null],
            "canonical": [200, null],
            "twin": [200, null],
            "api": [200, null],
            "api slash": [200, null],
            "rest": [200, null],
            "sitemap": [200, null],
            "missing": [404, null],
        })
    );
    // Another case of the path is the same item: it redirects to the item's one URL.
    assert_eq!(
        wordpress["case"],
        serde_json::json!({ "status": 301, "location": "/docs/guides/install/" })
    );
    // WordPress's sitemap lists the published docs at the kind's URLs.
    assert!(
        seen["sitemap"][0]
            .as_array()
            .unwrap()
            .contains(&serde_json::json!("/wp-sitemap-spacepress-docs-1.xml")),
        "{}",
        seen["sitemap"][0]
    );
    assert_eq!(
        seen["sitemap"][1],
        serde_json::json!([
            "/docs/guides/",
            "/docs/guides/deploy/",
            "/docs/guides/deploy/space/",
            "/docs/guides/install/",
            "/docs/guides/setup/",
            "/docs/introduction/",
            "/docs/reference/"
        ])
    );
    // A site built before the `:path` rule was SpacePress's own holds a rule that hands the path to core's
    // `pagename`, which core skips unless a Page is at that path. It gets the new rule without anyone
    // flushing: a managed build's deploy sees the stored rules are behind and rebuilds them, and a
    // plugin-installed site rebuilds on its next request, which is already answered right.
    let old_rule = "index.php?post_type=sp_docs&sp_kind=docs&pagename=$matches[1]";
    let new_rule = "index.php?post_type=sp_docs&sp_kind=docs&sp_kind_path=$matches[1]";
    let deploy = &seen["stale site"]["deploy"];
    assert_eq!(deploy["rule before"], old_rule);
    assert_eq!(deploy["recorded before"], false);
    assert_eq!(deploy["rebuilt"], true);
    assert_eq!(deploy["rule after"], new_rule);
    assert_eq!(deploy["recorded after"], true);
    let request = &seen["stale site"]["request"];
    assert_eq!(request["rule before"], old_rule);
    is_doc(
        &request["first request"],
        "the first request of a site with the old rule",
    );
    assert_eq!(request["rule after"], new_rule);
    assert_eq!(request["recorded after"], true);
    // nav(): the published tree, siblings by order, the current item and its ancestors marked.
    let tree = |current: &str, open: &[&str]| {
        let mark = |name: &str, path: &str| {
            let label = if name == current {
                format!("{name} [current]")
            } else if open.contains(&name) {
                format!("{name} [open]")
            } else {
                name.to_string()
            };
            (label, serde_json::json!(path))
        };
        let leaf = |name: &str, path: &str| {
            let (k, v) = mark(name, path);
            serde_json::json!({ k: v })
        };
        let branch = |name: &str, path: &str, children: serde_json::Value| {
            let (k, v) = mark(name, path);
            serde_json::json!({ k: v, "children": children })
        };
        serde_json::json!([
            leaf("Introduction", "/docs/introduction/"),
            branch(
                "Guides",
                "/docs/guides/",
                serde_json::json!([
                    // Configure (setup.md, seeded after install.md) and Install share an order: by title.
                    leaf("Configure", "/docs/guides/setup/"),
                    leaf("Install", "/docs/guides/install/"),
                    branch(
                        "Deploy",
                        "/docs/guides/deploy/",
                        serde_json::json!([leaf("To a Space", "/docs/guides/deploy/space/")])
                    ),
                ])
            ),
            leaf("Reference", "/docs/reference/"),
        ])
    };
    assert_eq!(seen["introduction"]["tree"], tree("Introduction", &[]));
    assert_eq!(seen["install"]["tree"], tree("Install", &["Guides"]));
    assert_eq!(seen["space"]["tree"], tree("To a Space", &["Guides", "Deploy"]));
    assert_eq!(seen["guides"]["tree"], tree("Guides", &[]));
    // pager(): reading the tree top to bottom; none before the first or after the last.
    let ends = |key: &str| (seen[key]["prev"].clone(), seen[key]["next"].clone());
    assert_eq!(
        ends("introduction"),
        (serde_json::json!([]), serde_json::json!(["Guides /docs/guides/"]))
    );
    assert_eq!(
        ends("guides"),
        (
            serde_json::json!(["Introduction /docs/introduction/"]),
            serde_json::json!(["Configure /docs/guides/setup/"])
        )
    );
    assert_eq!(
        ends("install"),
        (
            serde_json::json!(["Configure /docs/guides/setup/"]),
            serde_json::json!(["Deploy /docs/guides/deploy/"])
        )
    );
    assert_eq!(
        ends("space"),
        (
            serde_json::json!(["Deploy /docs/guides/deploy/"]),
            serde_json::json!(["Reference /docs/reference/"])
        )
    );
    assert_eq!(
        ends("reference"),
        (
            serde_json::json!(["To a Space /docs/guides/deploy/space/"]),
            serde_json::json!([])
        )
    );
    // headings(): `##` and `###`, with ids unique in the page, and the rendered headings carry them.
    assert_eq!(
        seen["introduction"]["toc"],
        serde_json::json!([
            "#why Why depth-2",
            "#small-print Small print depth-3",
            "#whats-spapp What's sp/app/? depth-3",
            "#why-1 Why depth-2",
            "#step-1---install Step 1 - Install depth-3",
            "#the---force-flag The --force flag depth-3",
            "#why-1-1 Why 1 depth-2",
            "#two--spaces Two spaces depth-2"
        ])
    );
    // Ids follow GitHub's rule (github-slugger): punctuation goes, a repeat gets `-1`.
    assert_eq!(
        seen["introduction"]["anchors"],
        serde_json::json!([
            "h2#why",
            "h3#small-print",
            "h3#whats-spapp",
            "h2#why-1",
            "h3#step-1---install",
            "h3#the---force-flag",
            "h2#why-1-1",
            "h2#two--spaces"
        ])
    );
    assert_eq!(seen["introduction"]["title"], "Introduction · Docs");
    assert_eq!(
        seen["introduction"]["cache"],
        "public, max-age=0, s-maxage=300, must-revalidate"
    );
    // The draft: a 404 and no twin for visitors; in nobody's tree or pager, an editor's included.
    assert_eq!(seen["roadmap"], 404);
    assert_eq!(seen["twin draft"], 404);
    assert_eq!(seen["install as editor"]["tree"], tree("Install", &["Guides"]));
    assert_eq!(seen["roadmap as editor"]["status"], 200);
    assert_eq!(seen["roadmap as editor"]["cache"], "private, no-store, max-age=0");
    // Only an item's own path serves it.
    assert_eq!(seen["wrong parent"], 404);
    assert_eq!(
        seen["landing"], 404,
        "`[[...path]]` with nothing after /docs finds no item"
    );
    assert_eq!(seen["missing"], 404);
    assert_eq!(seen["slug alone"][0], 404);
    assert_eq!(seen["permalink"], "/docs/guides/deploy/space/");
    assert_eq!(seen["twin"][0], 200);
    assert!(seen["twin"][1].as_str().unwrap().contains("Run the installer."));
    // An editor moves Reference under Guides in wp-admin: its URL and the tree follow.
    assert_eq!(seen["moved"]["status"], 200);
    assert_eq!(
        seen["moved"]["tree"][1]["children"][0],
        serde_json::json!({ "Reference [current]": "/docs/guides/reference/" })
    );
    assert_eq!(seen["moved old"], serde_json::json!([404]));
    assert_eq!(
        seen["parent rollback"],
        serde_json::json!({
            "purges": [], "status": 200, "reference": true, "new status": 404,
        }),
        "{seen}"
    );
    assert_eq!(
        seen["parent purge"],
        serde_json::json!([
            "/docs/reference/",
            "/docs/reference.md",
            "/docs/guides/reference/",
            "/docs/guides/reference.md",
        ]),
        "{seen}"
    );
    // A published page under a draft is as hidden as the draft: its path names an unpublished page.
    assert_eq!(seen["under a draft"], serde_json::json!([404, 404]));
    assert_eq!(seen["under a draft moved"], serde_json::json!([404, 404, 404]));
    assert_eq!(seen["under a draft resolved"], not_found);
    // A WordPress Page with a doc's slug doesn't take over the doc's URL.
    assert_eq!(seen["page with a doc slug"], serde_json::json!([200, ["Introduction"]]));
    // Nor do Pages at a nested doc's whole path: the doc is served, with no redirect, and is still
    // what WordPress says the URL is. The Pages keep their own addresses.
    let pages = &seen["pages at a doc path"];
    is_doc(&pages["top"], "/docs/introduction beside a Page `introduction`");
    is_doc(
        &pages["nested"],
        "/docs/guides/install beside a Page at `guides/install`",
    );
    assert_eq!(pages["nested"]["h1"], serde_json::json!(["Install"]));
    assert_eq!(pages["nested"]["location"], serde_json::Value::Null);
    assert_eq!(pages["the page itself"], serde_json::json!([200, true]));
    // Slugs are unique among siblings: two pages named `install` under different parents each serve.
    assert_eq!(
        seen["same slug elsewhere"],
        serde_json::json!([["Install again"], ["Install"]])
    );
    // Every id github-slugger gives the fixture's headings (tests/fixtures/docs-kind/heading-ids.json).
    assert_eq!(seen["heading ids"], serde_json::json!([]));
    assert_eq!(seen["heading id cases"], 17);
    // `## Why`, `<h2 id="why">`, `## Why`: the own id stays, and the generated ones step around it.
    assert_eq!(seen["own ids"], serde_json::json!(["why-1", "why", "why-2"]));
    // A block that renders differently each time doesn't cost the headings their anchors.
    assert_eq!(
        seen["headings beside a gallery"],
        serde_json::json!([
            [
                "#why Why depth-2",
                "#small-print Small print depth-3",
                "#whats-spapp What's sp/app/? depth-3",
                "#why-1 Why depth-2",
                "#step-1---install Step 1 - Install depth-3",
                "#the---force-flag The --force flag depth-3",
                "#why-1-1 Why 1 depth-2",
                "#two--spaces Two spaces depth-2"
            ],
            [
                "h2#why",
                "h3#small-print",
                "h3#whats-spapp",
                "h2#why-1",
                "h3#step-1---install",
                "h3#the---force-flag",
                "h2#why-1-1",
                "h2#two--spaces"
            ]
        ])
    );
    // Components in Markdown (docs/decisions/2026-11-13-components-in-markdown.md): the file's
    // tags are stored as the app's blocks, their Markdown as inner blocks.
    assert_eq!(
        seen["blocks registered"],
        serde_json::json!([
            "docskind/callout",
            "docskind/badge",
            "docskind/status",
            "docskind/plans",
            "docskind/glyph"
        ])
    );
    assert_eq!(
        seen["blocks stored"],
        serde_json::json!([
            ["core/paragraph", [], []],
            ["docskind/callout", { "type": "warning", "title": "Before you start" }, ["core/paragraph", "core/list"]],
            ["docskind/badge", { "label": "New", "count": 3 }, []],
            ["core/paragraph", [], []],
        ])
    );
    // The route renders each block through its component, the inner content as its children.
    assert_eq!(
        seen["blocks rendered"],
        serde_json::json!([
            200,
            "<aside class=\"callout callout-warning\" role=\"note\"><p class=\"callout-title\">Before you start</p><div class=\"callout-body\"> <p class=\"wp-block-paragraph\">Back up the <b>database</b>.</p> <ul class=\"wp-block-list\"> <li>Export it</li> <li>Keep a copy</li> </ul> </div></aside>",
            "<span class=\"badge\">New<b> 3</b></span>",
        ])
    );
    // A listener renders a second page's Markdown twin before the original head is printed.
    // Only the install page contains a Callout, so its stylesheet and font must stay there.
    assert_eq!(
        seen["block assets"],
        serde_json::json!({ "install": ["200", 1, 1], "setup": ["200", 0, 0] })
    );
    // Written back, the blocks are the file's tags again, and an editor's change to a prop is too.
    let file = "Run the installer.\n\n<Callout type=\"warning\" title=\"Before you start\">\nBack up the **database**.\n\n- Export it\n- Keep a copy\n</Callout>\n\n<Badge label=\"New\" count={3} />\n\nThen continue.\n";
    assert_eq!(seen["blocks back"], file);
    assert_eq!(
        seen["blocks cleared back"],
        "<Status />\n\n<Badge label=\"x\" count={3} />\n"
    );
    assert_eq!(
        seen["blocks edited back"],
        file.replace("type=\"warning\"", "type=\"note\"")
    );
    // The Markdown twin is what a reader sees: the components' text, never their tags.
    let twin = seen["blocks twin"].as_str().unwrap();
    assert!(
        twin.contains("Before you start\n\nBack up the **database**.") && !twin.contains("<Callout"),
        "{twin}"
    );
    // What a file can't say about a block is refused with the reason; a tag in a code fence is code.
    assert_eq!(
        seen["blocks refused"],
        serde_json::json!({
            "unknown tag": "<Tabs> isn't a block this site has; list it in its component file's `export const blocks`",
            "unknown prop": "<Callout> has no prop `colour`; it takes type, title",
            "enum": "<Callout type> takes \"note\" | \"warning\"",
            "required": "<Callout> needs `type`",
            "number": "<Badge count> takes number",
            "unclosed": "<Callout> is never closed: put </Callout> on a line of its own",
            "list item": "<Plans tiers> takes a list of an object with name, price (name, price required)",
            "not json": "tiers={[name]} isn't a value a block holds: use \"text\", {true}, {false}, a number, or a list or object as JSON",
        })
    );
    // A list prop round-trips through a tag's JSON, and the component reads it as an array.
    assert_eq!(
        seen["blocks list"],
        serde_json::json!([
            { "heading": "Pick one", "tiers": [{ "name": "Free {beta}", "price": 0 }, { "name": "Pro", "price": 9 }] },
            "<section class=\"plans\"><h2>Pick one</h2><ul><li class=\"tier\"><b>Free {beta}</b> $0</li><li class=\"tier\"><b>Pro</b> $9</li></ul></section>",
            "<Plans heading=\"Pick one\" tiers={[{\"name\":\"Free {beta}\",\"price\":0},{\"name\":\"Pro\",\"price\":9}]} />\n"
        ])
    );
    // The editor's preview marks heading, ctaLabel, ctaHref and the tier's name, and is otherwise
    // the component's HTML; a preview not asking for marks has none.
    assert_eq!(
        seen["blocks preview"],
        serde_json::json!([
            200,
            4,
            true,
            "<section class=\"plans\"><h2>Pick</h2><ul><li class=\"tier\"><b>Pro</b> $9</li></ul><a class=\"cta\" href=\"/go\">Go</a></section>",
            0
        ]),
        "{seen}"
    );
    // `} -->` in a value is escaped in the stored comment (one real `-->` for the opening tag, one for
    // the closing), read back as written, and written to Markdown with the tag's own escaping.
    assert_eq!(
        seen["blocks closer"],
        serde_json::json!([2, true, { "label": "a } --> b" }, "<Badge label=\"a } --&gt; b\" />\n"]),
        "{seen}"
    );
    // A block stored without a now-required field renders, and the registered schema has no `required`.
    assert_eq!(seen["blocks legacy render"], serde_json::json!([true, false]), "{seen}");
    assert_eq!(
        seen["blocks legacy back"], "<Plans heading=\"Old\" tiers={[{\"name\":\"Pro\",\"price\":0}]} />\n",
        "{seen}"
    );
    // `ICONS[name]` can't read a marked `name`: the preview renders the component unmarked.
    assert_eq!(
        seen["blocks key preview"],
        serde_json::json!([200, "<span class=\"glyph\">★</span>"]),
        "{seen}"
    );
    assert!(seen["blocks fenced"].as_str().unwrap().starts_with("<!-- wp:code"));
    // [callouts opened, callouts closed, a </Callout> kept as code]
    assert_eq!(
        seen["blocks fence cases"],
        serde_json::json!({
            "info string": [1, 1, true],
            "not a fence": [1, 1, false],
            "indented": [1, 1, false],
            "unclosed fence": "<Callout> holds a ``` code fence that is never closed: close it before </Callout>",
        })
    );
    let inside = seen["blocks fenced inside"].as_str().unwrap();
    assert!(
        inside.starts_with("<!-- wp:docskind/callout")
            && inside.contains("&lt;Shell search={entries()}&gt;<br>&lt;/Callout&gt;")
            && inside.contains("After."),
        "{inside}"
    );
    // Code blocks: highlighted on the route, titled, line 2 marked, the `install` pair as tabs,
    // plain text escaped and unhighlighted, one stylesheet with a dark theme, and no script.
    let code = &seen["code"];
    assert_eq!(code["status"], 200);
    assert_eq!(code["titles"], serde_json::json!(["spacepress.config.ts", "pnpm"]));
    assert_eq!(
        code["keywords"],
        serde_json::json!(["import", "from", "export", "default"])
    );
    assert_eq!(
        code["marked"],
        serde_json::json!(["export default defineConfig({ name: \"docs\" });"])
    );
    assert_eq!(code["tabs"], serde_json::json!(["sh", "pnpm"]));
    assert_eq!(code["tab inputs"], 2);
    assert_eq!(
        code["panels"],
        serde_json::json!(["npm install first", "pnpmpnpm add first"])
    );
    assert_eq!(code["plain"], "plain <b>text</b>");
    assert_eq!(code["plain spans"], 0);
    assert_eq!(code["stylesheet"], 1);
    assert_eq!(code["scripts"], serde_json::json!([]));
    assert_eq!(seen["code css"], serde_json::json!([200, true, true, true]));
    // Written back, each fence keeps its title, marked lines and group.
    assert_eq!(
        seen["code back"],
        "Edit the config.\n\n```ts title=\"spacepress.config.ts\" {2}\nimport { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"docs\" });\n```\n\n```sh group=\"install\"\nnpm install first\n```\n\n```sh title=\"pnpm\" group=\"install\"\npnpm add first\n```\n\n```text\nplain <b>text</b>\n```\n"
    );
    // The query API reads parent and order like any field.
    assert_eq!(
        seen["api"],
        serde_json::json!([["introduction", null, 1], ["guides", null, 2]])
    );
}

/// The file named `name` in a `seed` folder below `dir`.
fn find_seed(dir: &Path, name: &str) -> PathBuf {
    let mut pending = vec![dir.to_path_buf()];
    while let Some(folder) = pending.pop() {
        for entry in std::fs::read_dir(folder).unwrap() {
            let path = entry.unwrap().path();
            if path.is_dir() {
                pending.push(path);
            } else if path.ends_with(Path::new("seed").join(name)) {
                return path;
            }
        }
    }
    panic!("no seed/{name} below {}", dir.display());
}

/// A folder-tree sync and a hierarchical kind refuse what they can't serve, at the line.
#[test]
fn docs_kind_refuses_what_a_folder_tree_cannot_hold() {
    let dir = std::env::temp_dir().join(format!("spacepress-docs-reject-{}", std::process::id()));
    let kind = |fields: &str, options: &str| {
        format!(
            "import {{ collection, table, f }} from \"spacepress\";\nexport const docs = collection({{ title: f.text(), body: f.richText().optional(), {fields} }}, {{ content: \"body\", {options} }});\n"
        )
    };
    let cases = [
        (kind("slug: f.slug({ source: \"title\" })", "sync: \"content/docs/**/*.md\""), "a `**` sync pattern needs a hierarchical kind"),
        (kind("summary: f.text().optional()", "hierarchical: true, sync: \"content/docs/**/*.md\""), "a folder tree of files needs a slug field"),
        (kind("parent: f.text().optional()", "hierarchical: true"), "`parent` is reserved: hierarchical kinds add `parent` and `order`"),
        (
            "import { table, f } from \"spacepress\";\nexport const docs = table({ title: f.text() }, { hierarchical: true });\n".to_string(),
            "only collection() kinds can be hierarchical",
        ),
    ];
    for (schema, message) in cases {
        rejects(&dir, &[("sp/schema.ts", &schema)], message, "sp/schema.ts:");
    }
    // At capture: two files with one slug, and a folder without its index file. Drafts have no slug
    // yet, so two of them are not two files with one slug.
    for (files, message) in [
        (
            &[
                ("content/docs/a/install.md", "# A"),
                ("content/docs/a/index.md", "# A"),
                ("content/docs/b/install.md", "# B"),
                ("content/docs/b/index.md", "# B"),
            ][..],
            "both have the slug `install`",
        ),
        (
            &[("content/docs/guides/install.md", "Install")][..],
            "its folder has no guides/index.md",
        ),
        (
            &[
                (
                    "content/docs/zr_0123456789abcdef0123.md",
                    "Draft zr_0123456789abcdef0123",
                ),
                (
                    "content/docs/zr_0123456789abcdef4567/index.md",
                    "Draft zr_0123456789abcdef4567",
                ),
                ("content/docs/zr_0123456789abcdef4567/install.md", "Install"),
            ][..],
            "",
        ),
    ] {
        let _ = std::fs::remove_dir_all(&dir);
        std::fs::create_dir_all(dir.join("sp")).unwrap();
        std::fs::write(
            dir.join("spacepress.config.ts"),
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"docsreject\" });\n",
        )
        .unwrap();
        std::fs::write(
            dir.join("sp/schema.ts"),
            kind(
                "slug: f.slug({ source: \"title\" })",
                "hierarchical: true, sync: \"content/docs/**/*.md\"",
            ),
        )
        .unwrap();
        for (path, text) in files {
            let path = dir.join(path);
            std::fs::create_dir_all(path.parent().unwrap()).unwrap();
            // A draft's file or folder is named by its uid, which its front matter holds too.
            let uid = ["zr_0123456789abcdef0123", "zr_0123456789abcdef4567"]
                .into_iter()
                .find(|uid| text.ends_with(uid))
                .map(|uid| format!("uid: {uid}\nstatus: draft\n"))
                .unwrap_or_default();
            std::fs::write(path, format!("---\n{uid}title: {text}\n---\n")).unwrap();
        }
        let work = tempfile::tempdir().unwrap();
        let sources = work.path().join("sources");
        let out = first()
            .arg("sources")
            .arg(&dir)
            .arg("--out")
            .arg(&sources)
            .output()
            .unwrap();
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
        let out = first()
            .arg("compile-sources")
            .arg(&sources)
            .arg(work.path().join("out"))
            .arg(&dir)
            .output()
            .unwrap();
        let stderr = String::from_utf8_lossy(&out.stderr);
        assert!(
            out.status.success() == message.is_empty() && stderr.contains(message),
            "expected {message:?} in:\n{stderr}"
        );
        if message.is_empty() {
            let seed = std::fs::read_to_string(find_seed(&work.path().join("out"), "docs.json")).unwrap();
            let records: serde_json::Value = serde_json::from_str(&seed).unwrap();
            let records: Vec<_> = records["records"]
                .as_array()
                .unwrap()
                .iter()
                .map(|r| {
                    (
                        r["uid"].as_str().unwrap(),
                        r["fields"]["slug"].as_str().unwrap(),
                        r["fields"]["parent"].as_str(),
                    )
                })
                .collect();
            assert_eq!(
                records[..2],
                [
                    ("zr_0123456789abcdef0123", "", None),
                    ("zr_0123456789abcdef4567", "", None)
                ]
            );
            assert_eq!(
                (records[2].1, records[2].2),
                ("install", Some("zr_0123456789abcdef4567"))
            );
        }
    }
    let _ = std::fs::remove_dir_all(&dir);
}

/// A root catch-all answers every path of the app, and never one WordPress, SpacePress or the host
/// owns: on Spacefast `/__spacefast/connectors/*` and `/__spacefast/client.js` are the host's.
#[test]
fn a_root_catch_all_leaves_reserved_paths_alone() {
    let project = fixture("app-router-reserved", "serve");
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/app_router_reserved.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value =
        serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)));
    assert_eq!(seen["app path"], serde_json::json!([200, "app"]), "{seen}");
    assert_eq!(seen["app path POST"], serde_json::json!([200, "app"]), "{seen}");
    for reserved in ["connector GET", "connector POST", "space client", "first", "rest"] {
        assert_eq!(seen[reserved][1], "not the app", "{reserved}: {seen}");
    }
}

/// Serves a built project on WordPress and asks it. `requests` are [path, header, method].
fn ask(project: &Path, requests: &serde_json::Value) -> serde_json::Value {
    use std::io::Write;
    let mut child = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/ask.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .stdin(std::process::Stdio::piped())
        .stdout(std::process::Stdio::piped())
        .stderr(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    child
        .stdin
        .take()
        .unwrap()
        .write_all(requests.to_string().as_bytes())
        .unwrap();
    let out = child.wait_with_output().unwrap();
    let stdout = String::from_utf8_lossy(&out.stdout);
    assert!(out.status.success(), "{stdout}{}", String::from_utf8_lossy(&out.stderr));
    serde_json::from_str(&stdout).unwrap_or_else(|_| panic!("{stdout}"))
}

/// `headers`, `redirects`, `rewrites` and `trailingSlash` in the config, in Next.js's order. The status,
/// address and values are what Next.js 16.4.5 answered for the same rules and pages.
#[test]
fn request_rules_answer_as_nextjs_does() {
    let project = fixture("request-rules", "serve");
    build(&project);
    let cases = [
        // path, header, status, location, X-Slug, the page's text
        ("/", "", 200, "", "", "home <a href=\"/fixed\""),
        ("/blog/x", "", 200, "", "is-x", "blog x any=null"),
        ("/blog/x/", "", 308, "/blog/x", "", ""),
        ("/blog//x", "", 308, "/blog/x", "", ""),
        ("/\\evil.example", "", 308, "/evil.example", "", ""),
        ("//evil.example/a", "", 308, "/evil.example/a", "", ""),
        ("/Old/Bean", "", 308, "/blog/Bean", "", "/blog/Bean"),
        ("/OLD/bean?q=a%20b", "", 308, "/blog/bean?q=a%20b", "", ""),
        ("/%4Fld/bean", "", 308, "/blog/bean", "", ""),
        ("/ad?gclid=1", "", 308, "/fixed?gclid=1", "", ""),
        ("/?utm_source=old", "", 308, "/fixed?utm_source=old", "", ""),
        ("/?utm_source=new", "", 200, "", "", "home <a href=\"/fixed\""),
        ("/ext", "", 307, "https://garden.example/", "", ""),
        ("/ext?a=1", "", 307, "https://garden.example/?a=1", "", ""),
        ("/deep/a/b", "", 307, "/docs/a/b?from=deep", "", ""),
        ("/deep/a/b?x=1&from=me", "", 307, "/docs/a/b?x=1&from=deep", "", ""),
        ("/deep", "", 307, "/docs?from=deep", "", ""),
        ("/who?name=ada", "", 307, "/blog/ada?name=ada", "", ""),
        ("/who", "", 200, "", "", "blog fallback any=who"),
        ("/tea.txt", "", 200, "", "", "blog tea any=null"),
        ("/tea.txt?z=1", "", 200, "", "", "blog tea any=null kind=null z=1"),
        ("/leaf.txt?raw=1", "", 200, "", "", "leaf"),
        ("/leaf.txt", "", 200, "", "", "blog leaf"),
        ("/list/roses", "", 200, "", "", "blog list any=null kind=roses"),
        ("/fixed", "", 200, "", "", "fixed"),
        ("/fixed", "X-Gate: 1", 303, "/", "", ""),
        ("/fixed.md", "", 200, "", "", "docs markdown|fixed"),
        ("/fixed", "Accept: text/markdown", 200, "", "", "docs markdown|fixed"),
        // An app that keeps WordPress's addresses gets no slash inside one part of an address.
        ("/blog/a%2Fb", "", 404, "", "is-a%2Fb", "Page not found"),
        (
            "/blog/..%2F..%2Fadmin",
            "",
            404,
            "",
            "is-..%2F..%2Fadmin",
            "Page not found",
        ),
        ("/blog/x.md", "", 200, "", "is-x.md", "docs markdown|blog|x"),
        ("/nothing", "", 200, "", "", "blog fallback any=nothing"),
        // Next.js never shows this page, so no copy of it may show here.
        ("/plans/hidden", "", 307, "/fixed", "", ""),
        ("/plans/HIDDEN", "", 307, "/fixed", "", ""),
        ("/plans/hidden.md", "", 307, "/fixed", "", ""),
        ("/plans/%68idden.md", "", 307, "/fixed", "", ""),
        ("/plans/hidden", "Accept: text/markdown", 307, "/fixed", "", ""),
        ("/plans/hidden", "X-SP-Navigate: 1", 307, "/fixed", "", ""),
        ("/nothing/else", "", 404, "", "", "Page not found"),
    ];
    let lists = [
        "/llms.txt",
        "/wp-sitemap.xml",
        "/wp-sitemap-spacepress-app-pages-1.xml",
        "/markdown-export.json",
        "/wp-json/wp/v2/search?search=hidden",
        "/wp-json/wp/v2/pages?per_page=100",
    ];
    let asked = cases.iter().map(|case| serde_json::json!([case.0, case.1, "GET"]));
    let asked = asked.chain(
        lists
            .iter()
            .chain(&["/index.md"])
            .map(|path| serde_json::json!([path, "", "GET"])),
    );
    let seen = ask(&project, &asked.collect());
    for (path, header, status, location, slug, text) in cases {
        let got = &seen[format!("{path} {header}").trim()];
        let sent = |name: &str| got["headers"][name].as_str().unwrap_or_default();
        assert_eq!(got["status"], status, "{path} {header}: {got}");
        assert_eq!(
            (sent("location"), sent("x-slug")),
            (location, slug),
            "{path} {header}: {got}"
        );
        assert!(got["text"].as_str().unwrap().contains(text), "{path} {header}: {got}");
        // Next.js answers a redirect from its rules without the headers other rules set.
        let framed = if location.is_empty() { "DENY" } else { "" };
        assert_eq!(sent("x-frame-options"), framed, "{path} {header}: {got}");
    }
    // A copy is read away from the page, so its links say which site they lead to.
    let home = seen["/index.md"]["body"].as_str().unwrap();
    assert!(
        home.contains("](http://127.0.0.1:") && home.contains("/fixed)"),
        "{home}"
    );
    // A page whose rules read a header, a cookie or a tracking tag is one visitor's. Others stay shared.
    let cache = |path: &str| {
        seen[path]["headers"]["cache-control"]
            .as_str()
            .unwrap()
            .split(',')
            .next()
            .unwrap()
    };
    assert_eq!(
        [
            cache("/fixed"),
            cache("/blog/x"),
            cache("/"),
            cache("/tea.txt?z=1"),
            cache("/ad?gclid=1"),
            cache("/?utm_source=old")
        ],
        ["private", "private", "private", "private", "private", "private"]
    );
    assert_eq!(seen["/fixed"]["canonical"], "/fixed");
    let listed: String = lists.iter().map(|path| seen[path]["body"].as_str().unwrap()).collect();
    assert!(listed.contains("/fixed"), "{listed}");
    assert!(
        !listed.contains("plans/hidden") && !listed.contains("hidden plan"),
        "{listed}"
    );
    let _ = std::fs::remove_dir_all(&project);
}

/// The 404 page of an app from Next.js, as Next.js 16.4.5 shows it: a page that calls `notFound()` keeps the layout of its
/// outermost route group around `not-found.tsx`, and no other. The root layout reads what the proxy set either way.
#[test]
fn a_missing_page_keeps_the_layout_of_its_route_group() {
    let layout = |name: &str, first: &str| {
        format!(
            "import {{ notFound }} from \"spacepress/app\";\nimport type {{ ReactNode }} from \"spacepress/app\";\nexport default function L({{ children }}: {{ children: ReactNode }}) {{ {first} return <div>[{name} {{children}}]</div>; }}\n"
        )
    };
    let missing = "import { notFound } from \"spacepress/app\";\nexport default function P() { notFound(); return <p>secret</p>; }\n";
    let run = |react_app: &str| {
        let project = tempfile::tempdir().unwrap();
        let group = layout("GROUP", "if (false) notFound();");
        let (plain, deep, guard) = (
            layout("PLAIN", "if (false) notFound();"),
            layout("DEEP", "if (false) notFound();"),
            layout("GUARD", "if (true) notFound();"),
        );
        let config = format!(
            "import {{ defineConfig }} from \"spacepress\";\nexport default defineConfig({{ name: \"gone\"{react_app} }});\n"
        );
        let files = [
            ("spacepress.config.ts", config.as_str()),
            (
                "sp/app/proxy.ts",
                "import type { ProxyResult, RouteRequest } from \"spacepress/app\";\nexport const matcher = [\"/(.*)\"];\nexport default async function proxy(request: RouteRequest): Promise<ProxyResult> { return { headers: [], requestHeaders: { ...request.headers, \"x-theme\": \"light\" } }; }\n",
            ),
            (
                "sp/app/layout.tsx",
                "import { headers } from \"spacepress/server\";\nimport type { ReactNode } from \"spacepress/app\";\nexport default function L({ children }: { children: ReactNode }) { return <main>[ROOT {children}]</main>; }\nexport async function metadata() { return { htmlClass: `theme-${headers().get(\"x-theme\") ?? \"none\"}` }; }\n",
            ),
            (
                "sp/app/not-found.tsx",
                "export default function N() { return <p>gone</p>; }\n",
            ),
            ("sp/app/(g)/layout.tsx", group.as_str()),
            ("sp/app/(g)/a/page.tsx", missing),
            ("sp/app/(g)/deep/layout.tsx", deep.as_str()),
            ("sp/app/(g)/deep/page.tsx", missing),
            ("sp/app/plain/layout.tsx", plain.as_str()),
            ("sp/app/plain/page.tsx", missing),
            ("sp/app/(k)/layout.tsx", guard.as_str()),
            (
                "sp/app/(k)/kept/page.tsx",
                "export default function P() { return <p>secret</p>; }\n",
            ),
        ];
        write_files(project.path(), &files);
        build(project.path());
        let paths = ["/a", "/deep", "/plain", "/kept", "/nope"];
        let seen = ask(
            project.path(),
            &paths.iter().map(|path| serde_json::json!([path, "", "GET"])).collect(),
        );
        paths.map(|path| {
            let body = seen[path]["body"].as_str().unwrap().to_string();
            assert_eq!(seen[path]["status"], 404, "{path}: {body}");
            assert!(!body.contains("secret"), "{path}: {body}");
            assert!(body.contains("theme-light"), "{path} loses what the proxy set: {body}");
            ["ROOT", "GROUP", "DEEP", "PLAIN", "GUARD", "gone"]
                .into_iter()
                .filter(|name| body.contains(name))
                .collect::<Vec<_>>()
                .join(" ")
        })
    };
    assert_eq!(
        run(", reactApp: \"next\""),
        [
            "ROOT GROUP gone",
            "ROOT GROUP gone",
            "ROOT gone",
            "ROOT gone",
            "ROOT gone"
        ]
    );
    assert_eq!(
        run(""),
        ["ROOT gone"; 5],
        "an app written for SpacePress keeps its 404 page"
    );
}

/// `app/proxy.ts` may be where an app checks who sees a page. A page it keeps closed must not leave by any other
/// address, copy or list, and what it changes reaches the pages it lets through.
#[test]
fn a_proxy_runs_for_every_way_a_page_leaves() {
    let project = fixture("proxy", "serve");
    build(&project);
    let closed = [
        ("/members", ""),
        ("/members/", ""),
        ("//members", ""),
        ("/%6Dembers", ""),
        ("/MEMBERS", ""),
        ("/index.php/members", ""),
        ("/first", ""),
        ("/members.md", ""),
        ("/%6dembers.md", ""),
        ("/m.md", ""),
        ("/members", "Accept: text/markdown"),
        ("/members", "X-SP-Navigate: 1"),
        ("/members", "X-Original-URL: /open"),
        ("/members?preview=true", ""),
        ("/members/feed", ""),
        ("/members/embed", ""),
        ("/members/page/2", ""),
        ("/members/notes", ""),
        ("/members/notes.md", ""),
        ("/members/list.txt", ""),
        ("/members/list.txt?rest_route=/", ""),
        ("/members/list.txt?rest_route[]=x", ""),
        ("/members/plan.pdf", ""),
        ("/members/plan.pdf", "Range: bytes=0-20"),
        ("/members/My%20plan.pdf", ""),
        ("/%6dembers/My%20plan.pdf", ""),
        ("/members/index.html", ""),
        ("/wp-content/uploads/c/members/plan.pdf", ""),
        ("/wp-content/uploads/sp/c/members/plan.pdf", ""),
        ("/members/plan.pdf", "X-Middleware-Next: 1"),
        ("/wp-content/plugins/spacepress-app-gate/public/members/plan.pdf", ""),
        ("/?pagename=members", ""),
        ("/?page_id={id}", ""),
        ("/?p={id}", ""),
        ("/?p={id}&embed=1", ""),
        ("/?s=secret", ""),
        ("/?feed=rss2&s=secret", ""),
        ("/feed", ""),
        ("/llms.txt", ""),
        ("/robots.txt", ""),
        ("/wp-sitemap.xml", ""),
        ("/wp-sitemap-spacepress-app-pages-1.xml", ""),
        ("/wp-sitemap-posts-page-1.xml", ""),
        ("/markdown-export.json", ""),
        ("/wp-json/wp/v2/pages?per_page=100", ""),
        ("/wp-json/wp/v2/pages/{id}", ""),
        ("/wp-json/wp/v2/pages/{id}?format=md", ""),
        ("/wp-json/wp/v2/search?search=secret", ""),
        ("/wp-json/oembed/1.0/embed?url=http%3A%2F%2F127.0.0.1%2Fmembers", ""),
        ("/__sp/og/members", ""),
        ("/teams?team=red", ""),
        ("/teams?team=red", "X-SP-Navigate: 1"),
        // A live region is asked for by its page's address, with the query.
        (
            r#"/wp-json/spacepress/v1/_live {"op":"page","args":{"url":"/teams?team=red","region":"team"}}"#,
            "",
        ),
    ];
    let open = [
        // path, header, method, status, the text, and one header the answer has
        (
            "/members",
            "Cookie: x=1; pass=yes",
            "GET",
            200,
            "secret plan",
            ("x-both", "proxy"),
        ),
        (
            "/members/notes",
            "Cookie: pass=yes",
            "GET",
            200,
            "Secret notes",
            ("x-rule", "1"),
        ),
        (
            "/members/list.txt",
            "Cookie: pass=yes",
            "GET",
            200,
            "secret file",
            ("cache-control", "private, no-store, max-age=0"),
        ),
        // A file as the web server sends one, with a visitor's cookie.
        (
            "/members/plan.pdf",
            "Cookie: pass=yes",
            "GET",
            200,
            "secret plan, on paper: 0123456789",
            ("content-type", "application/pdf"),
        ),
        (
            "/members/My%20plan.pdf",
            "Cookie: pass=yes",
            "GET",
            200,
            "secret plan with a space",
            ("content-length", "24"),
        ),
        (
            "/files/open.pdf",
            "",
            "GET",
            200,
            "open paper",
            ("accept-ranges", "bytes"),
        ),
        (
            "/files/open.pdf",
            "Range: bytes=5-7",
            "GET",
            206,
            "pap",
            ("content-range", "bytes 5-7/10"),
        ),
        (
            "/files/open.pdf",
            "Range: bytes=-4",
            "GET",
            206,
            "aper",
            ("content-length", "4"),
        ),
        (
            "/files/open.pdf",
            "Range: bytes=99-",
            "GET",
            416,
            "",
            ("content-range", "bytes */10"),
        ),
        (
            "/files/open.pdf",
            "X-Head: 1",
            "HEAD",
            200,
            "",
            ("content-length", "10"),
        ),
        ("/files/film.mp4", "", "GET", 200, "film", ("content-type", "video/mp4")),
        (
            "/.well-known/security.txt",
            "",
            "GET",
            200,
            "contact us",
            ("content-type", "text/plain; charset=utf-8"),
        ),
        ("/logo.svg", "", "GET", 200, "", ("content-type", "image/svg+xml")),
        ("/", "", "GET", 200, "front", ("x-both", "proxy")),
        // The proxy runs before the config's rewrites, as in Next.js, so it decides for /m here.
        ("/m", "", "GET", 200, "secret plan", ("x-both", "proxy")),
        (
            "/open",
            "",
            "GET",
            200,
            "open",
            ("set-cookie", "a=1; Path=/ + b=2; Path=/"),
        ),
        ("/open.txt", "", "GET", 200, "open file", ("x-both", "rule")),
        ("/saved", "", "GET", 200, "saved", ("x-both", "proxy")),
        (
            "/seen",
            "Cookie: c=caf%C3%A9; a=old",
            "GET",
            200,
            "theme=light a=1 c=café d=false n=3 from=null",
            ("x-rule", "1"),
        ),
        ("/alias", "", "GET", 200, "from=alias", ("x-rule", "1")),
        // The last cookie of a name counts, for the proxy and the page alike, as in Next.js.
        (
            "/teams?team=blue",
            "Cookie: who=admin; who=ada",
            "GET",
            200,
            "who=ada",
            ("x-both", "proxy"),
        ),
        ("/teapot", "", "GET", 418, "no coffee", ("x-pot", "1")),
        ("/broken", "", "GET", 500, "Internal Server Error", ("x-rule", "1")),
        ("/nowhere", "", "GET", 404, "Page not found", ("x-both", "proxy")),
        ("/api/echo", "", "GET", 200, "{\"theme\":null}", ("x-both", "rule")),
        // redirect() and notFound() answer in a handler, also through a helper.
        ("/api/go?to=open", "", "GET", 307, "", ("location", "/open")),
        ("/api/go?to=gone", "", "GET", 404, "", ("location", "")),
        ("/api/go", "", "GET", 200, "{\"stayed\":true}", ("location", "")),
        ("/wp-login.php", "", "GET", 200, "", ("x-both", "")),
    ];
    let asked = closed
        .iter()
        .map(|(path, header)| serde_json::json!([path, header, "GET"]));
    let blue = r#"/wp-json/spacepress/v1/_live {"op":"page","args":{"url":"/teams?team=blue","region":"team"}}"#;
    let asked = asked
        .chain(open.iter().map(|c| serde_json::json!([c.0, c.1, c.2])))
        .chain([serde_json::json!([blue, "", "GET"])]);
    let seen = ask(&project, &asked.collect());
    let live = |team: &str| {
        let query = format!(r#"{{"op":"page","args":{{"url":"/teams?team={team}","region":"team"}}}}"#);
        seen[format!("/wp-json/spacepress/v1/_live {query}")]["body"]
            .as_str()
            .unwrap()
            .to_string()
    };
    assert!(live("blue").contains("plans of blue team"), "{}", live("blue"));
    let secrets = ["secret plan", "secret notes", "secret file", "plans of red team"];
    let leaks: Vec<String> = closed
        .iter()
        .map(|(path, header)| format!("{path} {header}").trim().to_string())
        .filter(|name| {
            let body = seen[name]["body"].as_str().unwrap().to_lowercase();
            secrets.iter().any(|secret| body.contains(secret))
        })
        .collect();
    assert!(leaks.is_empty(), "these show a closed page: {leaks:#?}");
    let gate = &seen["/members"];
    assert_eq!(
        (&gate["status"], &gate["headers"]["location"]),
        (&307.into(), &"/open?next=%2Fmembers".into())
    );
    for (path, header, _, status, text, (name, value)) in open {
        let got = &seen[format!("{path} {header}").trim()];
        assert_eq!(got["status"], status, "{path}: {got}");
        assert!(got["text"].as_str().unwrap().contains(text), "{path}: {got}");
        assert_eq!(
            got["headers"][name].as_str().unwrap_or_default(),
            value,
            "{path} {name}: {got}"
        );
        // What the proxy answers depends on the visitor, whatever it says itself.
        let shared = got["headers"]["cache-control"]
            .as_str()
            .is_some_and(|cache| cache.starts_with("public"));
        assert!(!shared || path == "/open.txt", "{path}: {got}");
    }
    let found = &seen["/files/open.pdf"]["headers"];
    let known = |header: &str, value: &str| serde_json::json!(["/files/open.pdf", format!("{header}: {value}"), "GET"]);
    let etag = found["etag"].as_str().unwrap();
    assert!(found["last-modified"].is_string());
    // Each `ask` copies the site, so its files are newer than the ones before.
    let conditions = [
        ("If-None-Match", etag, 304),
        ("If-Modified-Since", "Fri, 01 Jan 2038 00:00:00 GMT", 304),
        ("If-Modified-Since", "Thu, 01 Jan 1998 00:00:00 GMT", 200),
        ("If-None-Match", "\"other\"", 200),
    ];
    let again = ask(
        &project,
        &conditions
            .iter()
            .map(|(header, value, _)| known(header, value))
            .collect(),
    );
    for (header, value, status) in conditions {
        assert_eq!(
            again[format!("/files/open.pdf {header}: {value}")]["status"],
            status,
            "{header}: {value}"
        );
    }

    // Nothing the web server can hand out holds a file the proxy could keep from someone, or names it.
    let content = project.join("sp/dist/wp-content");
    let app = content.join("plugins/spacepress-app-gate");
    let mut private = 0;
    for file in files_below(&content) {
        let bytes = std::fs::read(&file).unwrap();
        let holds = |text: &str| bytes.windows(text.len()).any(|part| part == text.as_bytes());
        if file.starts_with(app.join("sp/app/files")) {
            private += 1;
            assert!(
                file.extension().is_some_and(|e| e == "php") && bytes.starts_with(b"<?php __halt_compiler();"),
                "{file:?}"
            );
            let shown = Command::new("php").arg(&file).output().unwrap();
            assert_eq!(
                (shown.stdout.as_slice(), shown.status.success()),
                (&b""[..], true),
                "{file:?}"
            );
        } else if file.extension().is_none_or(|e| e != "php") {
            assert!(
                !holds("on paper") && !holds("plan.pdf") && !holds("secret file"),
                "{file:?}"
            );
        }
    }
    assert_eq!(private, 8);
    let mut archive = zip::ZipArchive::new(std::fs::File::open(app.with_extension("zip")).unwrap()).unwrap();
    for i in 0..archive.len() {
        let mut text = Vec::new();
        std::io::Read::read_to_end(&mut archive.by_index(i).unwrap(), &mut text).unwrap();
        let name = archive.by_index(i).unwrap().name().unwrap().to_string();
        assert!(
            !text.windows(8).any(|part| part == b"on paper") && !name.ends_with("private-files.php"),
            "{name} of the ZIP"
        );
    }

    // An import would give such a file an address of its own.
    std::fs::write(project.join("sp/app/open/paper.pdf"), "a paper").unwrap();
    std::fs::write(
        project.join("sp/app/open/page.tsx"),
        r#"import paper from "./paper.pdf?url"; export default function Page() { return <a href={paper}>paper</a>; }"#,
    )
    .unwrap();
    let out = first().arg("build").arg(&project).output().unwrap();
    let errors = String::from_utf8_lossy(&out.stderr);
    assert!(
        !out.status.success() && errors.contains("sp/app/open/paper.pdf") && errors.contains("Put the file in public/"),
        "{errors}"
    );
    std::fs::remove_file(project.join("sp/app/open/paper.pdf")).unwrap();
    std::fs::copy(
        root().join("tests/fixtures/proxy/sp/app/open/page.tsx"),
        project.join("sp/app/open/page.tsx"),
    )
    .unwrap();
    // A redirect or a rewrite before the files is enough, and a config without them leaves the web server its files.
    std::fs::remove_file(project.join("sp/app/proxy.ts")).unwrap();
    let config = |rules: &str| {
        std::fs::write(
            project.join("spacepress.config.ts"),
            format!(r#"import {{ defineConfig }} from "spacepress"; export default defineConfig({{ name: "gate", {rules} }});"#),
        )
        .unwrap();
        build(&project);
        let private = app.join("sp/app/files").exists();
        assert_ne!(private, app.join("public/members/plan.pdf").is_file(), "{rules}");
        private
    };
    assert!(config(
        r#"redirects: [{ source: "/members/:path*", destination: "/open", permanent: false }]"#
    ));
    let seen = ask(
        &project,
        &serde_json::json!([["/members/plan.pdf", "", "GET"], ["/files/open.pdf", "", "GET"]]),
    );
    assert_eq!(seen["/members/plan.pdf"]["status"], 307);
    assert_eq!(seen["/files/open.pdf"]["text"], "open paper");
    // A folder's address isn't its index.html's: a rule about the file's own name wouldn't see it. Without rules it is.
    std::fs::create_dir(project.join("public/papers")).unwrap();
    std::fs::write(project.join("public/papers/index.html"), "secret papers").unwrap();
    let papers = |guarded: bool| {
        let seen = ask(
            &project,
            &serde_json::json!([["/papers/", "", "GET"], ["/papers/index.html", "", "GET"]]),
        );
        let answer = |path: &str| {
            (
                seen[path]["status"].as_u64().unwrap(),
                seen[path]["body"].as_str().unwrap().contains("secret"),
            )
        };
        assert_eq!(
            answer("/papers/index.html"),
            if guarded { (307, false) } else { (200, true) }
        );
        answer("/papers/")
    };
    for slash in ["", ", trailingSlash: true"] {
        let rule = r#"redirects: [{ source: "/papers/:file.html", destination: "/open", permanent: false }]"#;
        assert!(config(&format!("{rule}{slash}")));
        assert_eq!(papers(true), (404, false), "{slash}");
    }
    assert!(!config("trailingSlash: true"));
    assert_eq!(papers(false), (200, true));
    assert!(config(
        r#"rewrites: { beforeFiles: [{ source: "/m", destination: "/members" }] }"#
    ));
    assert!(!config(
        r#"rewrites: { afterFiles: [{ source: "/m", destination: "/members" }] }, trailingSlash: false"#
    ));
    let _ = std::fs::remove_dir_all(&project);
}

/// What a proxy checks is what is shown. `Host: x?` used to turn the path into a part of the query for the proxy alone,
/// `/members//notes` was another page to it than to the router, and `?token=` reached it without its value.
#[test]
fn a_proxy_decides_about_the_address_that_is_shown() {
    use std::io::Write;
    let project = std::env::temp_dir().join(format!("spacepress-proxy-address-{}", std::process::id()));
    let _ = std::fs::remove_dir_all(&project);
    write_files(
        &project,
        &[
            (
                "spacepress.config.ts",
                r#"import { defineConfig } from "spacepress"; export default defineConfig({ name: "gate" });"#,
            ),
            (
                "sp/app/proxy.ts",
                r#"import type { ProxyResult, RouteRequest } from "spacepress/app";
export default async function proxy(request: RouteRequest): Promise<ProxyResult> {
  const url = new URL(request.url);
  if (url.pathname === "/lang") return { status: 307, headers: { location: "/open/" + url.search } };
  if (url.pathname === "/moved") return { rewrite: "/open/" + url.search };
  if (url.pathname === "/share") return { rewrite: "/open/?a=" + (url.searchParams.has("__") || request.url.includes("sfl_") || request.query.has("__")) };
  if (url.pathname === "/astray") return { rewrite: "/x/../members/" };
  const closed = url.pathname.startsWith("/members") || url.pathname.startsWith("/plan") || /^\/inner\/notes\/?$/.test(url.pathname);
  if (closed && request.headers["x-vip"] !== "1" && url.searchParams.get("token") !== "s3cret") return new Response("no", { status: 403 });
  return null;
}
"#,
            ),
            (
                "sp/app/page.tsx",
                "export default function Page() { return <p>front</p>; }",
            ),
            (
                "sp/app/open/page.tsx",
                r#"import { f } from "spacepress";
export const search = { token: f.text().optional(), a: f.text().optional() };
export default function Page({ search }: { search: { token: string | null; a: string | null } }) { return <p>{`token=${search.token} a=${search.a}`}</p>; }
"#,
            ),
            (
                "sp/app/members/page.tsx",
                "export default function Page() { return <p>hushed members</p>; }",
            ),
            (
                "sp/app/inner/notes/page.tsx",
                r#"import { Live } from "spacepress/app"; export default function Page() { return <Live id="list"><b>hushed notes</b></Live>; }"#,
            ),
            (
                "sp/app/members/notes/page.tsx",
                r#"import { Live } from "spacepress/app"; export default function Page() { return <Live id="list"><b>hushed notes</b></Live>; }"#,
            ),
            ("public/members/plan.pdf", "hushed paper"),
        ],
    );
    build(&project);
    let get = |target: &str, host: &str, more: &str| {
        format!("GET {target} HTTP/1.1\r\n{host}{more}Connection: close\r\n\r\n")
    };
    let mut requests: Vec<(String, u16, &str, bool, &str)> = Vec::new();
    let mut expect = |request: String, status: u16, location: &'static str, secret: bool, text: &'static str| {
        requests.push((request, status, location, secret, text));
    };
    let ours = "Host: @host\r\n";
    for path in ["/members/", "/members/plan.pdf"] {
        // Only a host with an optional port has one clear meaning.
        for host in [
            "x?",
            "x#",
            "x/",
            "x\\y",
            "site.test:80?",
            "site.test:99999",
            "a, b",
            "me@site.test",
            "",
        ] {
            expect(get(path, &format!("Host: {host}\r\n"), ""), 400, "", false, "");
        }
        expect(get(path, "Host: @host\r\nHost: x?\r\n", ""), 400, "", false, "");
        for host in ["site.test", "SITE.test.:80", "[::1]:8080"] {
            expect(get(path, &format!("Host: {host}\r\n"), ""), 403, "", false, "");
        }
        expect(
            get(path, ours, "X-Vip: 1\r\n"),
            200,
            "",
            true,
            if path.ends_with('/') { "hushed members" } else { "" },
        );
        // nginx drops a header with an underscore, and PHP gives both one name.
        expect(get(path, ours, "x_vip: 1\r\n"), 403, "", false, "");
        expect(
            get(&format!("{path}?token=s3cret"), ours, ""),
            200,
            "",
            true,
            if path.ends_with('/') { "hushed members" } else { "" },
        );
        for target in [
            path.replace("/members", "/%%36Dembers"),
            path.replace("/members", "/x/../members"),
            path.replace("/members", "/x/%2e%2E/members"),
            format!("{path}#x"),
            format!("{path}%00"),
            format!("http://@host{path}"),
        ] {
            expect(get(&target, ours, ""), 400, "", false, "");
        }
        expect(get(&path.replace('m', "%6D"), ours, ""), 403, "", false, "");
    }
    // A region is as open as its page, however the page's address is written.
    for door in [
        "/wp-json/spacepress/v1/_live/region?",
        "/?rest_route=/spacepress/v1/_live/region&",
    ] {
        for page in [
            "/members/notes",
            "/members//notes",
            "/members///notes",
            "/%256Dembers/notes",
            "/x/../members/notes",
            "/members/%252e/notes",
            "/members%5Cnotes",
            "/members/notes%3Fa=1",
            "/inner/notes",
            "/inner//notes",
            "/inner///notes",
            "/inner/./notes",
            "/inner/%256Eotes",
        ] {
            expect(
                get(&format!("{door}region=list&url={page}"), ours, ""),
                404,
                "",
                false,
                "",
            );
        }
        expect(
            get(&format!("{door}region=list&url=/members/notes"), ours, "X-Vip: 1\r\n"),
            200,
            "",
            true,
            "",
        );
        expect(
            get(
                &format!("{door}region=list&url=/members/notes%3Ftoken=s3cret"),
                ours,
                "",
            ),
            200,
            "",
            true,
            "",
        );
    }
    // The proxy gets the query as it is, but for the host's share link, which goes on with the visitor.
    expect(
        get("/lang?token=abc&a=1&__=sfl_x", ours, ""),
        307,
        "/open/?token=abc&a=1&__=sfl_x",
        false,
        "",
    );
    expect(
        get("/moved?token=abc&a=1&__=sfl_x", ours, ""),
        200,
        "",
        false,
        "token=abc a=1",
    );
    expect(get("/share?__=sfl_x", ours, ""), 200, "", false, "token=null a=false");
    expect(
        get("/share?%5F%5f=sfl_x", ours, ""),
        200,
        "",
        false,
        "token=null a=false",
    );
    expect(get("/astray", ours, ""), 400, "", false, "");
    // WordPress finds what is written there by other addresses than its own, which the proxy never saw.
    for target in [
        "/plan/",
        "/PLAN/",
        "/pl%61n/",
        "/?pagename=plan",
        "/?p={id}",
        "/?page_id={id}",
        "/?p={id}&feed=rss2",
        "/?s=words",
        "/?p={id}&embed=1",
        "/index.php/plan/",
        "/plan.md",
        "/wp-json/wp/v2/pages",
        "/wp-json/wp/v2/pages/{id}",
        "/wp-json/wp/v2/pages/{id}?_fields=title",
        "/?rest_route=/wp/v2/pages/{id}",
        "/wp-json/wp/v2/search?search=plan",
        "/wp-json/oembed/1.0/embed?url=http%3A%2F%2F@host%2Fplan%2F",
    ] {
        expect(get(target, ours, ""), 0, "", false, "");
    }
    for method in ["PUT", "PATCH", "DELETE", "PURGE"] {
        for target in ["/open/?pagename=plan", "/open/?page_id={id}", "/?p={id}", "/plan/"] {
            expect(get(target, ours, "").replacen("GET", method, 1), 0, "", false, "");
        }
    }
    expect(get("/plan/", ours, "X-Vip: 1\r\n"), 200, "", true, "hushed words");
    expect(get("/?pagename=plan", ours, "X-Vip: 1\r\n"), 0, "", true, "");
    expect(
        get("/wp-json/wp/v2/pages/{id}", ours, "X-Vip: 1\r\n"),
        200,
        "",
        true,
        "",
    );

    let mut child = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/raw_requests.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .stdin(std::process::Stdio::piped())
        .stdout(std::process::Stdio::piped())
        .stderr(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    let sent = serde_json::json!(requests.iter().map(|one| &one.0).collect::<Vec<_>>()).to_string();
    child.stdin.take().unwrap().write_all(sent.as_bytes()).unwrap();
    let out = child.wait_with_output().unwrap();
    let text = String::from_utf8_lossy(&out.stdout);
    let seen: Vec<(u16, String, bool, String)> =
        serde_json::from_str(&text).unwrap_or_else(|_| panic!("{text}{}", String::from_utf8_lossy(&out.stderr)));
    let mut wrong = Vec::new();
    for ((request, status, location, secret, text), got) in requests.iter().zip(&seen) {
        let same = (*status == 0 || got.0 == *status)
            && (location.is_empty() || got.1 == *location)
            && got.2 == *secret
            && (text.is_empty() || got.3.contains(text));
        if !same {
            wrong.push(format!(
                "{request:?}\n  {got:?}, and not {status} {location} {secret} {text}"
            ));
        }
    }
    assert!(wrong.is_empty(), "{}", wrong.join("\n"));
    assert_eq!(seen.len(), requests.len());
    let _ = std::fs::remove_dir_all(&project);
}

/// A page that the proxy leads somewhere else gets no file: its address would answer everyone with that. Nor does
/// a visitor with the cookie get what others see.
#[test]
fn a_rewrite_never_ends_up_in_a_prebuilt_file() {
    let project = fixture("proxy", "prebuilt");
    let proxy = project.join("sp/app/proxy.ts");
    let code = std::fs::read_to_string(&proxy).unwrap().replace(
        r#"  if (request.path === "/alias")"#,
        r#"  if (request.path === "/saved" && !cookies.includes("pass=yes")) return { rewrite: "/open" };
  if (request.path === "/saved" || request.path === "/kept") return null;
  if (request.path === "/alias")"#,
    );
    std::fs::write(&proxy, code).unwrap();
    std::fs::create_dir(project.join("sp/app/kept")).unwrap();
    std::fs::write(
        project.join("sp/app/kept/page.tsx"),
        "export const prerender = true; export default function Page() { return <p>kept</p>; }",
    )
    .unwrap();
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/ruled_pages.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let text = String::from_utf8_lossy(&out.stdout);
    let seen: serde_json::Value =
        serde_json::from_str(&text).unwrap_or_else(|_| panic!("{text}{}", String::from_utf8_lossy(&out.stderr)));
    assert_eq!(seen["files"], serde_json::json!(["kept.html", "kept.md"]));
    let answer = |text: &str, file: bool| serde_json::json!([text, "private, no-store, max-age=0", file]);
    for query in ["", "?gclid=1"] {
        assert_eq!(seen[format!("/saved{query}")], answer("open", false), "{query}");
        assert_eq!(
            seen[format!("/saved{query} pass=yes")],
            answer("saved", false),
            "{query}"
        );
    }
    assert_eq!(seen["/kept"], answer("kept", true));
    assert_eq!(seen["/kept pass=yes"], answer("kept", true));
    let _ = std::fs::remove_dir_all(&project);
}

/// The links to the last build's files go on the first request that reaches PHP, whoever answers it. What lies in a plugin folder that
/// was copied over stays, as nobody can tell whose it is, so the build and the guide say to replace the folder.
#[test]
fn a_build_with_rules_closes_the_files_of_the_one_before() {
    let project = fixture("proxy", "upgrade");
    // Beside no page, so the web server gets a link to it while the app has no rules.
    std::fs::create_dir(project.join("public/papers")).unwrap();
    std::fs::write(project.join("public/papers/plan.pdf"), "a plan on paper").unwrap();
    std::fs::write(project.join("public/papers/moved.pdf"), "a plan that moved").unwrap();
    std::fs::write(
        project.join("sp/lib/closed.ts"),
        r"export const isClosed = (path: string) => /^\/(members|papers)(\/|$)/i.test(path);",
    )
    .unwrap();
    build(&project);
    let after = project.join("after");
    std::fs::rename(project.join("sp/dist"), &after).unwrap();
    std::fs::remove_file(project.join("sp/app/proxy.ts")).unwrap();
    std::fs::write(
        project.join("spacepress.config.ts"),
        r#"import { defineConfig } from "spacepress"; export default defineConfig({ name: "gate" });"#,
    )
    .unwrap();
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/guarded_upgrade.php"))
        .args([project.join("sp/dist/wp-content"), after.join("wp-content")])
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let text = String::from_utf8_lossy(&out.stdout);
    let seen: serde_json::Value =
        serde_json::from_str(&text).unwrap_or_else(|_| panic!("{text}{}", String::from_utf8_lossy(&out.stderr)));
    let look = |file: u16, link: bool, folder: u16| serde_json::json!({"file": file, "link": link, "folder": folder, "theirs": true, "logo": 200});
    assert_eq!(seen["before"], look(200, true, 200));
    assert_eq!(seen["first answer"], 418);
    assert_eq!(seen["copied over"], look(307, false, 200));
    assert_eq!(seen["replaced"], look(307, false, 404));
    let _ = std::fs::remove_dir_all(&project);
}

/// `wordpressUrls: false`: feeds, archives, search, sitemaps, copies and WordPress's query names give way to the
/// app's own pages and files, or to its 404. The dashboard, REST and pages written in WordPress stay.
#[test]
fn wordpress_urls_leave_the_app_its_addresses() {
    let project = fixture("own-urls", "serve");
    build(&project);
    let cases = [
        // path, status, type, text
        (
            "/robots.txt",
            200,
            "text/plain;charset=UTF-8",
            "User-agent: *\nDisallow: /private",
        ),
        ("/llms.txt", 200, "text/plain;charset=UTF-8", "# Garden"),
        ("/sitemap.xml", 200, "application/xml", ""),
        ("/favicon.ico", 200, "image/x-icon", "icon"),
        ("/site.webmanifest", 200, "application/manifest+json", "Garden"),
        ("/feed", 200, "text/html; charset=UTF-8", "our feed"),
        ("/tag/red", 200, "text/html; charset=UTF-8", "our tag red"),
        (
            "/?s=beans&page=2",
            200,
            "text/html; charset=UTF-8",
            "front s=beans page=2",
        ),
        ("/?p=1", 200, "text/html; charset=UTF-8", "front s=null"),
        ("/?page_id=2", 200, "text/html; charset=UTF-8", "front s=null"),
        ("/?feed=rss2", 200, "text/html; charset=UTF-8", "front s=null"),
        ("/?author=1", 200, "text/html; charset=UTF-8", "front s=null"),
        ("/?pagename=a", 200, "text/html; charset=UTF-8", "front s=null"),
        ("/?attachment_id=1", 200, "text/html; charset=UTF-8", "front s=null"),
        ("/a/b?name=x&embed=1", 200, "text/html; charset=UTF-8", "a and b"),
        ("/plots/a%2Fb", 200, "text/html; charset=UTF-8", "plot a/b"),
        ("/plots/50%25", 200, "text/html; charset=UTF-8", "plot 50%"),
        ("/docs/a%2Fb/c", 200, "text/html; charset=UTF-8", "docs a/b|c"),
        ("/a%2Fb", 404, "text/html; charset=UTF-8", "Page not found"),
        ("/a/b.md", 404, "text/html; charset=UTF-8", "Page not found"),
        ("/index.md", 404, "text/html; charset=UTF-8", "Page not found"),
        ("/a/b/feed", 404, "text/html; charset=UTF-8", "Page not found"),
        ("/a/b/embed", 404, "text/html; charset=UTF-8", "Page not found"),
        ("/a/b/page/2", 404, "text/html; charset=UTF-8", "Page not found"),
        ("/comments/feed", 404, "text/html; charset=UTF-8", "Page not found"),
        ("/author/admin", 404, "text/html; charset=UTF-8", "Page not found"),
        (
            "/category/uncategorized",
            404,
            "text/html; charset=UTF-8",
            "Page not found",
        ),
        ("/search/beans", 404, "text/html; charset=UTF-8", "Page not found"),
        ("/2026", 404, "text/html; charset=UTF-8", "Page not found"),
        ("/2026/12", 404, "text/html; charset=UTF-8", "Page not found"),
        ("/hello-world", 404, "text/html; charset=UTF-8", "Page not found"),
        ("/wp-sitemap.xml", 404, "text/html; charset=UTF-8", "Page not found"),
        (
            "/wp-sitemap-posts-page-1.xml",
            404,
            "text/html; charset=UTF-8",
            "Page not found",
        ),
        (
            "/markdown-export.json",
            404,
            "text/html; charset=UTF-8",
            "Page not found",
        ),
        ("/wp-login.php", 200, "text/html; charset=UTF-8", ""),
        (
            "/wp-json/wp/v2/types/post",
            200,
            "application/json; charset=UTF-8",
            "Posts",
        ),
        (
            "/?rest_route=/wp/v2/types/post",
            200,
            "application/json; charset=UTF-8",
            "Posts",
        ),
        (
            "/note-from-wordpress",
            200,
            "text/html; charset=UTF-8",
            "Note from WordPress",
        ),
        ("/draft-preview", 200, "text/html; charset=UTF-8", "Draft"),
    ];
    let asked = cases.iter().map(|case| serde_json::json!([case.0, "", "GET"]));
    let seen = ask(&project, &asked.collect());
    let off: Vec<String> = cases
        .iter()
        .filter(|(path, status, kind, text)| {
            let got = &seen[path];
            got["status"] != *status
                || got["headers"]["content-type"] != *kind
                || !got["text"].as_str().unwrap().contains(text)
        })
        .map(|(path, ..)| {
            let got = &seen[path];
            format!(
                "{path}: {} {} {}",
                got["status"], got["headers"]["content-type"], got["text"]
            )
        })
        .collect();
    assert!(off.is_empty(), "{off:#?}");
    let head = &seen["/a/b?name=x&embed=1"]["body"];
    for made in [
        "text/markdown",
        "application/rss+xml",
        "oembed",
        "generator",
        "api.w.org",
    ] {
        assert!(!head.as_str().unwrap().contains(made), "{made}: {head}");
    }
    let _ = std::fs::remove_dir_all(&project);
}

/// A proxy runs before WordPress is there, so what it can't use is refused, and so is a second one.
#[test]
fn refuses_a_proxy_it_cannot_run() {
    let dir = std::env::temp_dir().join(format!("spacepress-proxy-reject-{}", std::process::id()));
    let config = (
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\"; export default defineConfig({ name: \"x\" });",
    );
    let page = ("sp/app/page.tsx", "export default function Page() { return <p>x</p>; }");
    for (file, text, message) in [
        (
            "sp/app/a/proxy.ts",
            "export default function proxy() {}",
            "works only at the root",
        ),
        (
            "sp/app/proxy.ts",
            "export const matcher = \"/a\";",
            "needs a function as its default export",
        ),
        ("sp/app/proxy.ts", "export default () => ({ rewrite: 1 });", "returns"),
        (
            "sp/app/proxy.ts",
            "export const matcher = \"a\"; export default function proxy() {}",
            "must start with `/`",
        ),
        (
            "sp/app/proxy.ts",
            "export const config = {}; export default function proxy() {}",
            "can't export `config`",
        ),
        (
            "sp/app/proxy.ts",
            "import { headers } from \"spacepress/server\"; export default function proxy() { headers(); }",
            "can't use `headers()`",
        ),
        (
            "sp/app/proxy.ts",
            "import { db } from \"spacepress/server\"; export default async function proxy() { await db.posts.list(); }",
            "can't use `db`",
        ),
        (
            "sp/app/middleware.ts",
            "export default function middleware() {}",
            "name it proxy.ts",
        ),
    ] {
        rejects(&dir, &[config, page, (file, text)], message, file);
    }
}

/// A query name the front page declares in `search` is the page's, even one WordPress also reads
/// (`?tag=`, `?page=`). WordPress keeps the names the page doesn't declare.
#[test]
fn the_front_page_owns_the_query_names_it_declares() {
    for public in [false, true] {
        let project = fixture("home-search", if public { "public" } else { "serve" });
        if public {
            let page = project.join("sp/app/page.tsx");
            let source = std::fs::read_to_string(&page).unwrap();
            std::fs::write(&page, source.replace("\"authenticated\"", "\"anyone\"")).unwrap();
        }
        build(&project);
        let out = Command::new("php")
            .args(["-d", "memory_limit=512M"])
            .arg(root().join("tests/php/home_search.php"))
            .arg(project.join("sp/dist/wp-content"))
            .env("SP_WP_THEMES", "1")
            .output()
            .unwrap();
        let _ = std::fs::remove_dir_all(&project);
        assert!(
            out.status.success(),
            "{}{}",
            String::from_utf8_lossy(&out.stdout),
            String::from_utf8_lossy(&out.stderr)
        );
        let seen: serde_json::Value =
            serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)));
        for (query, expected) in [
            ("plain", "home none none none none"),
            ("tag", "home a none none none"),
            ("page", "home none 2 none none"),
            ("both", "home a 2 none none"),
            ("type name", "home none none none dune"),
            ("other name", "home a none none none"),
            ("feed", "Native"),
            ("rest", "post"),
            ("rest and name", "post"),
            ("rest in body", "rest_no_route"),
            ("double slash", "Native"),
            ("deep slashes", "wordpress"),
        ] {
            assert_eq!(seen[query], expected, "{query}, public {public}: {seen}");
        }
        assert!(
            seen["post name"].as_str().unwrap().starts_with("home none none "),
            "{seen}"
        );
        assert!(seen["whole feed"].as_str().unwrap().contains("Untagged"), "{seen}");
        for query in ["author", "tag + author"] {
            assert!(!seen[query].as_str().unwrap().starts_with("home"), "{query}: {seen}");
        }
        assert_eq!(
            seen["signed out"].as_str().unwrap().starts_with("home"),
            public,
            "{seen}"
        );
    }
}

/// A component listed as a block must have props a block can hold (text, choices, numbers, booleans,
/// and lists and objects of those), and the list must name
/// the file's own components; each refusal is at the component file.
#[test]
fn content_blocks_refuse_props_a_tag_cannot_write() {
    let dir = std::env::temp_dir().join(format!("spacepress-blocks-reject-{}", std::process::id()));
    for (component, message) in [
        (
            "export const blocks = [\"Card\"];\nexport function Card({ onPick }: { onPick: () => void }) { return <div />; }\n",
            "<Card>'s prop `onPick` is a function, which a block can't hold",
        ),
        (
            "export const blocks = [\"Card\"];\nexport function Card({ items }: { items: { at: Date }[] }) { return <div>{items.length}</div>; }\n",
            "<Card>'s prop `items[].at` is Date, which a block can't hold",
        ),
        (
            "export const blocks = [\"Missing\"];\nexport function Card() { return <div />; }\n",
            "`blocks` names `Missing`, which components/Card.tsx doesn't export as a component",
        ),
        (
            "export const blocks = \"Card\";\nexport function Card() { return <div />; }\n",
            "`blocks` is a list of this file's component names",
        ),
    ] {
        rejects(
            &dir,
            &[("sp/components/Card.tsx", component)],
            message,
            "sp/components/Card.tsx",
        );
    }
    let _ = std::fs::remove_dir_all(&dir);
}

/// Components in Markdown in the block editor, in Chromium: the runtime's script registers every
/// component block and edits it on its server-rendered preview (text typed in place, a list item's
/// controls, a link's URL popover, every prop in the sidebar too), with a `children` component's
/// inner blocks where it places them; all save as the app's blocks and render through their components
/// (tests/differential/client/editor-blocks.mjs).
#[test]
fn component_blocks_edit_in_the_block_editor() {
    require_playwright();
    let project = fixture("docs-kind", "editor");
    build(&project);
    let mut server = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/serve_built.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .stdout(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    let mut line = String::new();
    std::io::BufRead::read_line(&mut std::io::BufReader::new(server.stdout.take().unwrap()), &mut line).unwrap();
    let url = serde_json::from_str::<serde_json::Value>(&line).unwrap_or_else(|_| panic!("serve: {line}"))["url"]
        .as_str()
        .unwrap()
        .to_string();
    let out = Command::new("node")
        .arg(root().join("tests/differential/client/editor-blocks.mjs"))
        .arg(&url)
        .output()
        .unwrap();
    let _ = Command::new("kill").arg(server.id().to_string()).output();
    let _ = server.wait();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(seen["errors"], serde_json::json!([]), "{seen}");
    // Every component block is the runtime's: its attributes are the component's props, and the colors
    // that Gutenberg adds for a section people can restyle.
    assert_eq!(
        seen["types"],
        serde_json::json!({
            "docskind/badge": ["backgroundColor", "count", "label", "textColor"],
            "docskind/callout": ["backgroundColor", "textColor", "title", "type"],
            "docskind/plans": ["backgroundColor", "ctaHref", "ctaLabel", "heading", "image", "textColor", "tiers"]
        }),
        "{seen}"
    );
    // The preview is the component's HTML, its text props marked where they show.
    assert_eq!(
        seen["badgePreview"],
        "<span class=\"badge\"><sp-text data-sp-edit=\"label\">New</sp-text><b> 3</b></span>"
    );
    assert_eq!(seen["badgeFields"], serde_json::json!([1, 1]), "{seen}");
    assert_eq!(seen["badgeTyped"], "Fresh", "{seen}");
    assert_eq!(
        seen["badgeEdited"],
        "<span class=\"badge\"><sp-text data-sp-edit=\"label\">Fresh</sp-text><b> 4</b></span>"
    );
    assert_eq!(seen["calloutInner"], "Mind the gap.");
    assert_eq!(seen["calloutFields"], serde_json::json!([1, 1]), "{seen}");
    assert_eq!(seen["calloutPlaced"], 1, "{seen}");
    // A block that renders nothing still has a box to select; an optional choice starts unset, and
    // can be set and unset again; a cleared text field unsets its prop.
    assert_eq!(seen["statusEmpty"], "<Status />");
    assert_eq!(seen["statusKind"], serde_json::json!(["", "live", null]));
    assert_eq!(seen["statusCleared"], serde_json::Value::Null);
    // Plans: each tier is an item of the list, its name typed in place; the tier moved up; the link's
    // label and URL are one link.
    assert_eq!(
        seen["plansMarked"],
        serde_json::json!([
            ["h2", "heading"],
            ["ul", "tiers"],
            ["li", "tiers.0"],
            ["b", "tiers.0.name"],
            ["li", "tiers.1"],
            ["b", "tiers.1.name"],
            ["a", "ctaLabel"]
        ]),
        "{seen}"
    );
    assert_eq!(
        seen["plansAttributes"],
        serde_json::json!({
            "heading": "Pick",
            "ctaLabel": "Join",
            "ctaHref": "/signup",
            "tiers": [{ "name": "Team", "price": 9 }, { "name": "Free", "price": 0 }]
        }),
        "{seen}"
    );
    assert_eq!(seen["plansShown"], serde_json::json!(["Team $9", "Free $0"]), "{seen}");
    let saved = seen["saved"].as_str().unwrap();
    assert!(
        saved.contains("<!-- wp:docskind/badge {\"label\":\"Fresh\",\"count\":4} /-->")
            && saved.contains("<!-- wp:docskind/callout {\"type\":\"warning\"} -->")
            && saved.contains("<p>Mind the gap.</p>"),
        "{saved}"
    );
    assert_eq!(
        seen["rendered"],
        serde_json::json!([
            "<span class=\"badge\">Fresh<b> 4</b></span>",
            "<aside class=\"callout callout-warning\" role=\"note\"><div class=\"callout-body\"> <p class=\"wp-block-paragraph\">Mind the gap.</p> </div></aside>",
            "<section class=\"plans\"><h2>Pick</h2><ul><li class=\"tier\"><b>Team</b> $9</li><li class=\"tier\"><b>Free</b> $0</li></ul><a class=\"cta\" href=\"/signup\">Join</a></section>"
        ]),
        "{seen}"
    );
}

/// The docs example (examples/docs), every content feature at once, read in Chromium as an
/// anonymous visitor: the site is the example as built, seeded from the records a hosted compile
/// writes for its content/docs/ folder tree (tests/differential/client/docs.mjs).
#[test]
fn docs_example_reads_in_the_browser() {
    require_playwright();
    let work = tempfile::tempdir().unwrap();
    let project = work.path().join("docs");
    common::copy_tree(&root().join("examples/docs"), &project, &[]);
    build(&project);
    let compiled = compile_sources(&project, work.path());
    let mut server = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/serve_built.php"))
        .arg(project.join("sp/dist/wp-content"))
        .arg(compiled.join("seed"))
        .env("SP_WP_THEMES", "1")
        .stdout(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    let mut line = String::new();
    std::io::BufRead::read_line(&mut std::io::BufReader::new(server.stdout.take().unwrap()), &mut line).unwrap();
    let url = serde_json::from_str::<serde_json::Value>(&line).unwrap_or_else(|_| panic!("serve: {line}"))["url"]
        .as_str()
        .unwrap()
        .to_string();
    let seen = read_docs(&url, false);
    let _ = Command::new("kill").arg(server.id().to_string()).output();
    let _ = server.wait();
    docs_read_as_published(&seen, &url, &url, "/");
}

/// `spacepress export` (docs/decisions/2026-11-13-static-output.md): examples/docs (`output: "static"`),
/// its content from content/docs/, rendered by a throwaway WordPress on SQLite, written as files and
/// read in Chromium from a plain static server: the same pages a visitor reads on WordPress, with no
/// WordPress at all. The draft is in no file, Markdown twins sit beside their pages, and llms.txt,
/// the sitemap and robots.txt name the address given.
#[test]
fn docs_example_exports_to_a_static_site() {
    require_playwright();
    let work = tempfile::tempdir().unwrap();
    let project = work.path().join("docs");
    common::copy_tree(&root().join("examples/docs"), &project, &[]);
    // Exercise both faces of a composite font in the real export. Ahem includes the CJK test glyph.
    std::fs::write(project.join("sp/app/font-test.ttf"), font_test_data::AHEM).unwrap();
    let sheet = project.join("sp/app/site.css");
    let css = std::fs::read_to_string(&sheet).unwrap();
    std::fs::write(&sheet, format!("{css}\n@font-face {{ font-family: ExportFont; src: url('./font-test.ttf') }} .home h1 {{ font-family: ExportFont }}")).unwrap();
    let out = first()
        .args([
            "export".as_ref(),
            project.as_os_str(),
            "--subset-fonts".as_ref(),
            "--site-url".as_ref(),
            "https://docs.example.test".as_ref(),
        ])
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let dist = project.join("sp/dist/static");
    let mut files: Vec<String> = Vec::new();
    fn walk(dir: &Path, root: &Path, out: &mut Vec<String>) {
        for entry in std::fs::read_dir(dir).unwrap() {
            let path = entry.unwrap().path();
            if path.is_dir() {
                walk(&path, root, out);
            } else {
                out.push(path.strip_prefix(root).unwrap().to_string_lossy().replace('\\', "/"));
            }
        }
    }
    walk(&dist, &dist, &mut files);
    files.sort();
    let pages: Vec<&str> = files
        .iter()
        .map(String::as_str)
        .filter(|f| !f.starts_with("wp-") && !f.starts_with("sp-font-"))
        .collect();
    // `.spacepress-export` marks the folder as an export, the only kind of folder a later export replaces.
    assert_eq!(
        pages,
        [
            ".spacepress-export",
            "404.html",
            "about.html",
            "about.md",
            "docs/guides.html",
            "docs/guides.md",
            "docs/guides/deploy.html",
            "docs/guides/deploy.md",
            "docs/guides/deploy/space.html",
            "docs/guides/deploy/space.md",
            "docs/guides/install.html",
            "docs/guides/install.md",
            "docs/introduction.html",
            "docs/introduction.md",
            "index.html",
            "index.md",
            "llms.txt",
            "robots.txt",
            "sitemap.xml"
        ]
    );
    // The Interactivity API runtime and the router are files of the export, not WordPress's.
    for module in [
        "wp-includes/js/dist/script-modules/interactivity/index.min.js",
        "wp-includes/js/dist/script-modules/interactivity-router/index.min.js",
        "wp-content/plugins/spacepress-runtime/sp/Render/client/router.js",
    ] {
        assert!(files.iter().any(|f| f == module), "{module} in {files:?}");
    }
    let read = |f: &str| std::fs::read_to_string(dist.join(f)).unwrap();
    let sitemap = read("sitemap.xml");
    assert!(
        sitemap.contains("<loc>https://docs.example.test/docs/guides/install</loc>"),
        "{sitemap}"
    );
    assert!(!sitemap.contains("roadmap") && !sitemap.contains("404"), "{sitemap}");
    assert_eq!(
        read("robots.txt"),
        "User-agent: *\nAllow: /\n\nSitemap: https://docs.example.test/sitemap.xml\n"
    );
    let intro = read("docs/introduction.html");
    assert!(
        intro.contains(r#"<link rel="canonical" href="https://docs.example.test/docs/introduction">"#),
        "{intro}"
    );
    // Nothing points back at the WordPress that rendered it: no host, no feed, no REST link, in any
    // file (the export refuses to finish otherwise, so this checks every page and asset).
    for file in files
        .iter()
        .filter(|f| f.ends_with(".html") || f.ends_with(".md") || f.ends_with(".css"))
    {
        let text = read(file);
        assert!(!text.contains("localhost:") && !text.contains("127.0.0.1"), "{file}");
    }
    for page in ["index.html", "docs/introduction.html", "404.html"] {
        let html = read(page);
        assert!(!html.contains("/feed") && !html.contains("wp-json"), "{page}");
    }
    // The exported 404 has the app's header and all the scripts its navigation needs.
    let not_found = read("404.html");
    let urls: Vec<String> = regex::Regex::new(r#"(?:src="|":")(/[^"?]+\.js)"#)
        .unwrap()
        .captures_iter(&not_found)
        .map(|c| c[1].replace("\\/", "/"))
        .collect();
    assert!(not_found.contains(r#"<header class="masthead">"#));
    assert!(
        urls.iter().any(|u| u.ends_with("/sp/Render/client/router.js")),
        "{urls:?}"
    );
    for url in &urls {
        assert!(
            files.iter().any(|f| format!("/{f}") == *url),
            "404.html loads {url}, missing from {files:?}"
        );
    }
    // JSON in a script element can never close it: `<` stays escaped as WordPress wrote it.
    for page in ["index.html", "docs/introduction.html"] {
        let html = read(page);
        for block in html.split("type=\"application/json\">").skip(1) {
            let json = block.split("</script>").next().unwrap();
            assert!(!json.contains('<'), "{page}: {json}");
        }
    }
    let mut server = Command::new("node")
        .arg(root().join("tests/differential/client/serve-static.mjs"))
        .arg(&dist)
        .stdout(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    let mut line = String::new();
    std::io::BufRead::read_line(&mut std::io::BufReader::new(server.stdout.take().unwrap()), &mut line).unwrap();
    let url = serde_json::from_str::<serde_json::Value>(&line).unwrap()["url"]
        .as_str()
        .unwrap()
        .to_string();
    let seen = read_docs(&url, true);
    let _ = server.kill();
    let _ = server.wait();
    assert_eq!(seen["fontSubset"], serde_json::json!([true, false, true]), "{seen}");
    docs_read_as_published(&seen, &url, "https://docs.example.test", "");
    // Below a path, as a GitHub Pages project site serves it: every same-site URL starts with it.
    let base = work.path().join("base");
    let out = first()
        .args([
            "export".as_ref(),
            project.as_os_str(),
            "--base".as_ref(),
            "/docs-site".as_ref(),
            "--out".as_ref(),
            base.as_os_str(),
        ])
        .output()
        .unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    let intro = std::fs::read_to_string(base.join("docs/introduction.html")).unwrap();
    assert!(intro.contains(r#"href="/docs-site/docs/guides""#), "{intro}");
    assert!(
        intro.contains(r#""@wordpress/interactivity":"/docs-site/wp-includes/"#),
        "{intro}"
    );
    assert!(!intro.contains(r#"href="/docs/"#), "a link without the base: {intro}");
    // A second export replaces the first (it carries the export marker).
    let again = first()
        .args([
            "export".as_ref(),
            project.as_os_str(),
            "--base".as_ref(),
            "/docs-site".as_ref(),
            "--out".as_ref(),
            base.as_os_str(),
        ])
        .output()
        .unwrap();
    assert!(again.status.success(), "{}", String::from_utf8_lossy(&again.stderr));
}

/// `spacepress export --site` (docs/decisions/2026-11-13-static-output.md): WordPress as the CMS somewhere
/// else. The hosted site (WordPress on SQLite, `tests/php/wp.php serve`) has a published and a draft
/// note; the export renders its published content with an editor's application password, and the
/// static page's client component calls the hosted site's public action across origins. The sign-in
/// link points at the hosted site. A site running another build of the app is refused.
#[test]
fn static_export_from_a_hosted_site() {
    require_playwright();
    let project = fixture("app-export-site", "site");
    build(&project);
    // A host whose Identity cookie signs in on the REST API: its pages say where to ask who that is.
    let hooks = project.join("sp/dist/wp-content/mu-plugins");
    std::fs::create_dir_all(&hooks).unwrap();
    std::fs::write(
        hooks.join("identity-cookie.php"),
        "<?php\nadd_filter( 'sp_identity_rest_cookie_auth', '__return_true' );\n",
    )
    .unwrap();
    let mut cms = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/wp.php"))
        .arg("serve")
        .arg(project.join("sp/dist/wp-content"))
        .arg("chief=editor")
        .env("SP_WP_THEMES", "1")
        .env("SP_WP_IDENTITY", "1")
        .stdout(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    let mut line = String::new();
    std::io::BufRead::read_line(&mut std::io::BufReader::new(cms.stdout.take().unwrap()), &mut line).unwrap();
    let served: serde_json::Value = serde_json::from_str(&line).unwrap_or_else(|_| panic!("serve: {line}"));
    let site = served["url"].as_str().unwrap().to_string();
    let editor = served["users"]["chief"]["appPassword"].as_str().unwrap().to_string();
    let call = |method: &str, path: &str, body: serde_json::Value| {
        let out = Command::new("curl")
            .args([
                "-s",
                "-X",
                method,
                "-u",
                &editor,
                "-H",
                "content-type: application/json",
                "-d",
            ])
            .arg(body.to_string())
            .arg(format!("{site}/wp-json/spacepress/v1{path}"))
            .output()
            .unwrap();
        String::from_utf8_lossy(&out.stdout).into_owned()
    };
    call(
        "POST",
        "/notes",
        serde_json::json!({ "title": "Hello", "status": "published" }),
    );
    call(
        "POST",
        "/notes",
        serde_json::json!({ "title": "Secret", "status": "draft" }),
    );
    let export = |site_arg: &str| {
        first()
            .arg("export")
            .arg(&project)
            .args(["--site", site_arg])
            .env("SP_APP_PASSWORD", &editor)
            .output()
            .unwrap()
    };
    let out = export(&site);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let dist = project.join("sp/dist/static");
    let hosted = Command::new("curl")
        .args(["-sL", &format!("{site}/notes/hello")])
        .output()
        .unwrap();
    assert!(String::from_utf8_lossy(&hosted.stdout).contains("action=spacepress_client"));
    let exported = std::fs::read_to_string(dist.join("notes/hello.html")).unwrap();
    assert!(
        exported.contains("action=spacepress_client"),
        "served on the hosted site's origin, the page asks there who its visitor is: {exported}"
    );
    assert!(!dist.join("notes/secret.html").exists(), "the draft is never exported");
    let mut server = Command::new("node")
        .arg(root().join("tests/differential/client/serve-static.mjs"))
        .arg(&dist)
        .stdout(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    let mut line = String::new();
    std::io::BufRead::read_line(&mut std::io::BufReader::new(server.stdout.take().unwrap()), &mut line).unwrap();
    let url = serde_json::from_str::<serde_json::Value>(&line).unwrap()["url"]
        .as_str()
        .unwrap()
        .to_string();
    let browsed = Command::new("node")
        .arg(root().join("tests/differential/client/export-site.mjs"))
        .arg(&url)
        .output()
        .unwrap();
    let _ = server.kill();
    let _ = server.wait();
    // The count is stored on the hosted site.
    let counted = call("GET", "/cheers", serde_json::json!({}));
    // A checkout that differs from what the site runs is refused before anything is written, even
    // when only markup changed (the schema is the same; the compiled page is not).
    let page = std::fs::read_to_string(project.join("sp/app/page.tsx")).unwrap();
    std::fs::write(
        project.join("sp/app/page.tsx"),
        page.replace("className=\"notes\"", "className=\"notes changed\""),
    )
    .unwrap();
    let stale = export(&site);
    let _ = Command::new("kill").arg(cms.id().to_string()).output();
    let _ = cms.wait();
    assert!(
        browsed.status.success(),
        "{}{}",
        String::from_utf8_lossy(&browsed.stdout),
        String::from_utf8_lossy(&browsed.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&browsed.stdout).unwrap();
    assert_eq!(seen["errors"], serde_json::json!([]), "{seen}");
    assert_eq!(seen["home"], serde_json::json!([["Hello", "/notes/hello"]]));
    assert_eq!(seen["signIn"], format!("{site}/wp-login.php"));
    assert_eq!(seen["note"], serde_json::json!(["/notes/hello", "Hello", "0 cheers"]));
    assert_eq!(seen["cheered"], "2 cheers");
    assert_eq!(
        seen["actions"],
        serde_json::json!([["POST", site, 200], ["POST", site, 200]])
    );
    assert!(counted.contains("\"count\":2"), "{counted}");
    assert_eq!(stale.status.code(), Some(1));
    assert!(
        String::from_utf8_lossy(&stale.stderr).contains("runs another build of this app"),
        "{}",
        String::from_utf8_lossy(&stale.stderr)
    );
}

/// A static site has no server: an action call from a client component, a page that asks who the
/// visitor is, and a link to a page the export doesn't contain are each refused with the fix.
#[test]
fn static_export_refuses_what_needs_a_server() {
    let work = tempfile::tempdir().unwrap();
    let project = work.path();
    let write = |path: &str, source: &str| write_files(project, &[(path, source)]);
    write(
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"refused\", output: \"static\" });\n",
    );
    write(
        "sp/actions.ts",
        "import { mutation } from \"spacepress\";\nexport const ping = mutation({ access: \"anyone\" }, async () => { return 1; });\n",
    );
    write(
        "sp/components/Ping.tsx",
        "\"use client\";\nimport { useState } from \"react\";\nimport { ping } from \"../actions\";\nexport function Ping() { const [n, setN] = useState(0); return <button type=\"button\" onClick={async () => setN(await ping({}))}>{n}</button>; }\n",
    );
    write(
        "sp/app/page.tsx",
        "import { Ping } from \"../components/Ping\";\nexport default function Home() { return <main><Ping /></main>; }\n",
    );
    let out = first().arg("export").arg(project).output().unwrap();
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert_eq!(out.status.code(), Some(1), "{stderr}");
    assert!(
        stderr.contains("/: the client component refused/Ping calls the action `ping`, and a static site has no server to run it. Export with --site <url> to call it on the hosted site, or remove the call"),
        "{stderr}"
    );
    assert!(
        !project.join("sp/dist/static").exists(),
        "a refused export writes nothing"
    );
    // A link to a page the export doesn't contain.
    write(
        "sp/app/page.tsx",
        "import { Link } from \"spacepress/app\";\nexport default function Home() { return <main><Link href=\"/elsewhere\">x</Link></main>; }\n",
    );
    let out = first().arg("export").arg(project).output().unwrap();
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert_eq!(out.status.code(), Some(1), "{stderr}");
    assert!(
        stderr.contains("/: it links to /elsewhere, which isn't in the export"),
        "{stderr}"
    );
    // A page that asks WordPress who the visitor is: refused at build, at the call.
    write(
        "sp/app/page.tsx",
        "import { is_user_logged_in } from \"spacepress/server/wp\";\nexport default function Home() { return <main>{is_user_logged_in() ? \"you\" : \"guest\"}</main>; }\n",
    );
    let out = first().arg("export").arg(project).output().unwrap();
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert_eq!(out.status.code(), Some(1), "{stderr}");
    assert!(
        stderr.contains("`is_user_logged_in` asks who the visitor is"),
        "{stderr}"
    );
    // A page that redirects.
    write(
        "sp/app/page.tsx",
        "import { redirect } from \"spacepress/app\";\nexport default function Home() { redirect(\"/elsewhere\"); }\n",
    );
    let out = first().arg("export").arg(project).output().unwrap();
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert_eq!(out.status.code(), Some(1), "{stderr}");
    assert!(stderr.contains("/ (app//) redirects to"), "{stderr}");
    // --out never replaces the project, its sources, or a folder that isn't an export.
    for (out_dir, message) in [
        (project.to_path_buf(), "holds the project"),
        (project.join("sp"), "is inside the project"),
        (project.join("sp/dist"), "is where `spacepress build` writes"),
    ] {
        let out = first()
            .arg("export")
            .arg(project)
            .arg("--out")
            .arg(&out_dir)
            .output()
            .unwrap();
        let stderr = String::from_utf8_lossy(&out.stderr);
        assert_eq!(out.status.code(), Some(1), "{stderr}");
        assert!(stderr.contains(message), "{message}: {stderr}");
    }
    let elsewhere = tempfile::tempdir().unwrap();
    std::fs::write(elsewhere.path().join("notes.txt"), "mine").unwrap();
    let out = first()
        .arg("export")
        .arg(project)
        .arg("--out")
        .arg(elsewhere.path())
        .output()
        .unwrap();
    assert!(String::from_utf8_lossy(&out.stderr).contains("already holds files that aren't an export"));
    assert_eq!(
        std::fs::read_to_string(elsewhere.path().join("notes.txt")).unwrap(),
        "mine"
    );
    assert!(project.join("spacepress.config.ts").is_file() && project.join("sp/app").is_dir());
    // `output: "server"` is told what export is for.
    write(
        "spacepress.config.ts",
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"refused\" });\n",
    );
    let out = first().arg("export").arg(project).output().unwrap();
    assert!(
        String::from_utf8_lossy(&out.stderr).contains("set `output: \"static\"` in spacepress.config.ts"),
        "{}",
        String::from_utf8_lossy(&out.stderr)
    );
}

/// WordPress renders the checked-in drive store over its native Woo products and orders.
#[test]
fn drive_store_example_sells_on_wordpress() {
    let work = tempfile::tempdir().unwrap();
    let project = work.path().join("drive-store");
    let source = root().join("examples/drive-store");
    std::fs::create_dir_all(project.join("sp")).unwrap();
    std::fs::copy(
        source.join("spacepress.config.ts"),
        project.join("spacepress.config.ts"),
    )
    .unwrap();
    for name in ["content", "public", "sp/app", "sp/lib", "sp/_generated"] {
        common::copy_tree(&source.join(name), &project.join(name), &[]);
    }
    for name in ["schema.ts", "server.ts"] {
        std::fs::copy(source.join("sp").join(name), project.join("sp").join(name)).unwrap();
    }
    build(&project);
    let init_dir = std::fs::read_dir(project.join("sp/_generated/migrations"))
        .unwrap()
        .map(|e| e.unwrap().path())
        .find(|p| p.is_dir())
        .expect("init migration folder");
    let ops: serde_json::Value = serde_json::from_slice(&std::fs::read(init_dir.join("ops.json")).unwrap()).unwrap();
    let tables: Vec<&str> = ops["ops"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|op| op["op"] == "createTable" && op["table"] != "sp__revisions")
        .filter_map(|op| op["table"].as_str())
        .collect();
    assert_eq!(tables, ["stock_movements"]);

    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/drive_store.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    println!("{}", String::from_utf8_lossy(&out.stdout));
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
}

/// examples/docs in Chromium as an anonymous visitor (tests/differential/client/docs.mjs).
fn read_docs(url: &str, check_font_subset: bool) -> serde_json::Value {
    let out = Command::new("node")
        .arg(root().join("tests/differential/client/docs.mjs"))
        .arg(url)
        .args(check_font_subset.then_some("--font-subset"))
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    serde_json::from_slice(&out.stdout).unwrap()
}

/// What a visitor reads in examples/docs, wherever it is served: the same on WordPress and in its
/// static export.
/// `url` is where the browser read the site, `canonical` the address the pages name as their own,
/// `slash` what ends a page's address: `/` on WordPress (its permalink structure), nothing in the export.
fn docs_read_as_published(seen: &serde_json::Value, url: &str, canonical: &str, slash: &str) {
    assert_eq!(seen["errors"], serde_json::json!([]), "{seen}");
    // Home → the docs, by the reader's click; the doc has its title and the published tree.
    assert_eq!(seen["home"], "SpacePress docs");
    // The router region is processed as core processes a block theme's: core/router's state.url
    // comes from the server, follows a <Link> click that swapped the region in the same document,
    // and core's loading bar is in the footer with its styles.
    assert_eq!(seen["serverUrl"], format!("{canonical}/"), "{seen}");
    assert_eq!(
        seen["navigation"],
        serde_json::json!({
            "sameDocument": true,
            "url": format!("{url}/docs/introduction{slash}"),
            "loadingBar": [["core/router/private", "fixed"]]
        })
    );
    assert_eq!(
        seen["intro"],
        serde_json::json!({ "path": format!("/docs/introduction{slash}"), "title": "Introduction · SpacePress docs", "h1": "Introduction" })
    );
    assert_eq!(
        seen["tree"],
        serde_json::json!([["Introduction", "current", []], ["Guides", "", ["Install", "Deploy"]]])
    );
    // The table of contents links land on the doc's headings; a component block renders.
    assert_eq!(
        seen["toc"],
        serde_json::json!([
            ["What you get", "#what-you-get", true],
            ["How these docs work", "#how-these-docs-work", true]
        ])
    );
    assert_eq!(seen["badge"], "New");
    // Next, next: the pager walks the tree, and the open section follows the reader.
    assert_eq!(
        seen["install"],
        serde_json::json!({ "path": format!("/docs/guides/install{slash}"), "prev": "← Guides", "next": "Deploy →", "open": "Guides", "current": "Install" })
    );
    assert_eq!(seen["space"], serde_json::json!(["Guides", "Deploy", "To a Space"]));
    assert_eq!(
        seen["callout"],
        serde_json::json!(["callout callout-tip", "Before you start", "Node 22"])
    );
    // A code group's tabs switch with no script; the code is highlighted in light and dark.
    assert_eq!(seen["tabs"], serde_json::json!(["sh", "pnpm"]));
    assert_eq!(
        (&seen["tabsBefore"], &seen["tabsAfter"]),
        (&serde_json::json!([true, false]), &serde_json::json!([false, true]))
    );
    assert_eq!(seen["title"], "pnpm");
    assert_eq!(
        seen["marked"],
        serde_json::json!(["export default defineConfig({ name: \"docs\" });"])
    );
    assert_ne!(
        seen["light"], seen["dark"],
        "the keyword colour follows the colour scheme"
    );
    // Navigation and Gutenberg blocks can load their own scripts. Code samples need none.
    for script in seen["scripts"].as_array().unwrap() {
        let script = script.as_str().unwrap();
        assert!(
            script.contains("interactivity")
                || script.contains("router.js")
                || script.contains("a11y")
                || script.ends_with("/block-editor/utils/fit-text-frontend.min.js")
                || script.starts_with("/wp-includes/js/dist/script-modules/block-library/"),
            "{script}"
        );
    }
    // The draft is a 404 and in no tree; the Markdown page is a page.
    assert_eq!(seen["draft"], 404);
    assert_eq!(seen["draftInTree"], false);
    assert_eq!(
        seen["about"],
        serde_json::json!(["About · SpacePress docs", "SpacePress"])
    );
    // Every page's Markdown twin; none for the draft, and it isn't listed.
    assert_eq!(seen["twins"]["install"][0], 200);
    assert!(
        seen["twins"]["install"][2]
            .as_str()
            .unwrap()
            .contains("You need **Node 22** and a WordPress site.")
    );
    assert_eq!(seen["twins"]["about"][0], 200);
    assert_eq!(seen["twins"]["draft"][0], 404);
    let llms = seen["llms"].as_str().unwrap();
    assert!(llms.contains("/about.md") && !llms.contains("Roadmap"), "{llms}");
}

/// Issue #311: every read a `sp/app/` page can make runs as the visitor, on WordPress over
/// HTTP. A collection whose read rule shows drafts to staff only, read through each path a page
/// has (tests/php/page_reads.php): a page's and a layout's `db.query`, the `"spacepress/server/db"` kind API,
/// the Markdown twin, a `route.ts` handler, and the two kinds of read in an action a `"use client"`
/// component calls. A signed-out visitor never sees the draft; an editor does. An editor's render
/// is never shared, so the anonymous page after it is still the anonymous one.
#[test]
fn page_reads_run_as_the_visitor() {
    let project = fixture("page-reads", "serve");
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/page_reads.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    let public = serde_json::json!(["Public one"]);
    let both = serde_json::json!(["Public one", "Secret draft"]);
    // Both the page and its custom 404 read the same editor-only global. A second denial
    // must end in a plain 404, without retrying the custom page or exposing the notice.
    assert_eq!(
        seen["anonymous"]["desk"],
        serde_json::json!({ "status": 404, "plain": true, "notice": false })
    );
    assert_eq!(
        seen["editor"]["desk"],
        serde_json::json!({ "status": 200, "plain": false, "notice": true })
    );
    for surface in ["page", "kind api", "route"] {
        assert_eq!(seen["anonymous"][surface], public, "{surface}: {seen}");
        assert_eq!(seen["editor"][surface], both, "{surface}: {seen}");
    }
    assert_eq!(
        (&seen["anonymous"]["layout"], &seen["editor"]["layout"]),
        (&serde_json::json!(1), &serde_json::json!(2))
    );
    // The twin renders as an anonymous visitor for everyone (rendering.md §5).
    assert_eq!(
        (&seen["anonymous"]["twin"], &seen["editor"]["twin"]),
        (&public, &public)
    );
    // An action reached from a client component: the kind API reads as its caller, `db` is trusted.
    assert_eq!(
        seen["anonymous"]["action kind api"],
        serde_json::json!([200, ["Public one"]])
    );
    assert_eq!(
        seen["editor"]["action kind api"],
        serde_json::json!([200, ["Public one", "Secret draft"]])
    );
    assert_eq!(
        seen["anonymous"]["action db"],
        serde_json::json!([200, ["Public one", "Secret draft"]])
    );
    // Only the anonymous render is shared; an editor's is private, and doesn't replace it.
    assert_eq!(
        seen["anonymous"]["page cache"],
        "public, max-age=0, s-maxage=300, must-revalidate"
    );
    assert_eq!(seen["editor"]["page cache"], "private, no-store, max-age=0");
    assert_eq!(seen["anonymous after editor"], public);
}

/// docs/spec/rendering.md §7, "Kept from today": each static `page.tsx` route has a hidden,
/// code-owned WordPress Page (tests/php/route_pages.php). WordPress, menus and SEO plugins see a
/// normal Page whose link is the route URL; wp-admin, its counts and REST edit lists don't list it;
/// nobody may edit or delete it; WordPress's own addresses for it redirect to the route.
#[test]
fn static_routes_have_code_owned_pages() {
    let project = fixture("app-router", "route-pages");
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/route_pages.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen = json_after_notices(&String::from_utf8_lossy(&out.stdout));
    let url = |path: &str| -> String {
        let link = seen["pages"]["/"]["link"].as_str().unwrap();
        format!("{}{path}", link.trim_end_matches('/'))
    };
    // One Page per static page.tsx route: `page.md` routes own their own, parameterised routes none.
    let routes: Vec<&String> = seen["pages"].as_object().unwrap().keys().collect();
    assert_eq!(
        routes,
        ["(site)/about", "/", "account", "broken", "downloads", "notes"],
        "{seen}"
    );
    // Each Page's permalink is its route's one address (`/about/`).
    for (route, path) in [
        ("(site)/about", "/about/"),
        ("/", "/"),
        ("downloads", "/downloads/"),
        ("notes", "/notes/"),
    ] {
        let page = &seen["pages"][route];
        assert_eq!(
            (page["status"].as_str(), page["link"].as_str(), page["meta"].as_str()),
            (Some("publish"), Some(url(path).as_str()), Some(route)),
            "{route}"
        );
    }
    // A route under a guard stores its Page private; the root is the front page.
    assert_eq!(seen["pages"]["account"]["status"], "private");
    assert_eq!(seen["pages"]["/"]["title"], "Home");
    assert_eq!(seen["front"], serde_json::json!(["page", true]));
    assert_eq!(seen["canonical"], url("/notes/"));
    assert_eq!(
        seen["editor"],
        serde_json::json!({
            "current": "sp_tsx_page", "private": "private",
            "identity": "page", "content": "", "canEdit": false
        })
    );
    // Hidden from wp-admin, its counts and REST edit lists; a public REST list has them like any page.
    for title in ["Home", "Notes", "About", "Account", "Broken", "Downloads"] {
        assert!(
            !seen["admin list"].as_array().unwrap().iter().any(|t| t == title),
            "{title}: {seen}"
        );
        assert!(
            !seen["rest edit"].as_array().unwrap().iter().any(|t| t == title),
            "{title}: {seen}"
        );
    }
    assert!(
        seen["rest view"].as_array().unwrap().iter().any(|t| t == "About"),
        "{seen}"
    );
    assert_eq!(
        seen["admin count publish"], 4,
        "Native, Colophon, Field guide, Sample Page"
    );
    // Locked: no edit or delete, and a write that skips capability checks changes nothing.
    assert_eq!(seen["can edit"], serde_json::json!([false, false, true]));
    assert_eq!(seen["after bypass"], serde_json::json!(["Notes", "publish"]));
    // Menus link the route; a lost record finds the same Pages again, so menu items keep working.
    assert_eq!(seen["menu"], serde_json::json!([url("/about/")]));
    assert_eq!(seen["adopted"], true);
    // WordPress's own addresses for a code Page go to the route; a site's own Page is untouched.
    assert_eq!(seen["page_id redirect"], serde_json::json!([301, url("/about/")]));
    assert_eq!(seen["slug redirect"], serde_json::json!([301, url("/")]));
    assert_eq!(
        (&seen["about"], &seen["native"]),
        (&serde_json::json!(200), &serde_json::json!(200))
    );
    // The route renders with its Page as the queried object, as the page template would have it.
    assert_eq!(
        (&seen["body class"], &seen["home body class"]),
        (&serde_json::json!(true), &serde_json::json!(true))
    );
    // The sitemap lists each route once, the home page included, from the app's pages; core's page
    // sitemap leaves out code Pages and the installer's untouched sample page.
    assert_eq!(
        (&seen["sitemap pages"], &seen["sitemap app"], &seen["sitemap home"]),
        (&serde_json::json!(3), &serde_json::json!(5), &serde_json::json!(1))
    );
}

/// A home page keeps answering whatever its access rule was in the build before. WordPress gives a private
/// front page to nobody else, so a guarded `/` is no front page. The site's posts page keeps its posts.
#[test]
fn a_home_page_keeps_answering_when_its_access_changes() {
    let builds = [
        ("public", ""),
        ("signed in", "export const access = \"authenticated\";\n"),
        ("anyone", "export const access = \"anyone\";\n"),
        ("signed in again", "export const access = \"authenticated\";\n"),
        ("public again", ""),
        ("posts page", ""),
        ("posts page, signed in", "export const access = \"authenticated\";\n"),
        ("no home page", ""),
    ]
    .map(|(name, access)| {
        std::thread::spawn(move || {
        let project = tempfile::tempdir().unwrap();
        let page = format!("{access}export default function Home() {{ return <p>The home page</p>; }}");
        let file = if name == "no home page" { "sp/app/about/page.tsx" } else { "sp/app/page.tsx" };
        write_files(
            project.path(),
            &[
                (
                    "spacepress.config.ts",
                    "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"homeaccess\", admin: false });",
                ),
                ("sp/app/layout.tsx", "import type { LayoutProps } from \"spacepress/app\";\nexport default function Layout({ children }: LayoutProps) { return <main>{children}</main>; }"),
                (file, &page),
            ],
        );
        build(project.path());
        (name, project)
        })
    })
    .map(|built| built.join().unwrap());
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/home_access.php"))
        .args(
            builds
                .iter()
                .map(|(name, project)| format!("{name}={}", project.path().join("sp/dist/wp-content").display())),
        )
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let stdout = String::from_utf8_lossy(&out.stdout);
    assert!(out.status.success(), "{stdout}{}", String::from_utf8_lossy(&out.stderr));
    use serde_json::json;
    let answers = |guest: serde_json::Value, reader: serde_json::Value, front: serde_json::Value| json!({ "guest": guest, "reader": reader, "front": front, "sitemap": true });
    let open = answers(
        json!([200, true, false]),
        json!([200, true]),
        json!(["page", "publish"]),
    );
    let guarded = answers(json!([302, false, true]), json!([200, true]), json!(["posts", null]));
    let with_news = |mut state: serde_json::Value, front: serde_json::Value| {
        // WordPress itself lists the site's address while it has no posts page.
        state["sitemap"] = json!(front == json!(["page", "publish"]));
        state["front"] = front;
        state["news"] = json!(3);
        state
    };
    let mut gone = with_news(guarded.clone(), json!(["page", null]));
    gone["guest"] = json!([404, false, false]);
    gone["reader"] = json!([404, false]);
    gone["plain"] = json!([301, "/news/"]);
    assert_eq!(
        json_after_notices(&stdout),
        json!({
            "public": open, "signed in": guarded, "anyone": answers(json!([200, true, false]), json!([200, true]), json!(["posts", null])),
            "signed in again": guarded, "public again": open,
            "posts page": with_news(open.clone(), json!(["page", "publish"])),
            "posts page, signed in": with_news(guarded.clone(), json!(["page", null])),
            "no home page": gone,
        })
    );
}

/// An explicit route id (`export const route = { id }` on a page.tsx, `id:` in a page.md's front
/// matter) keeps the page's WordPress Page when its file moves to another URL: the second build
/// moves both files under `company/`, and both Pages keep their IDs with the new URL as their link,
/// while the old URLs redirect there. Without an id the route id is the folder path.
#[test]
fn route_ids_keep_pages_when_files_move() {
    let first = fixture("route-ids", "first");
    build(&first);
    let second = fixture("route-ids", "second");
    let app = second.join("sp/app");
    std::fs::create_dir_all(app.join("company")).unwrap();
    for page in ["about", "colophon"] {
        std::fs::rename(app.join(page), app.join("company").join(page)).unwrap();
    }
    build(&second);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/route_ids.php"))
        .arg(first.join("sp/dist/wp-content"))
        .arg(second.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&first);
    let _ = std::fs::remove_dir_all(&second);
    let stdout = String::from_utf8_lossy(&out.stdout);
    assert!(out.status.success(), "{stdout}{}", String::from_utf8_lossy(&out.stderr));
    let seen = json_after_notices(&stdout);
    assert_eq!(seen["first served"], serde_json::json!([200, 200]));
    assert_eq!(
        seen["second served"],
        serde_json::json!([200, 200, 301, 301]),
        "the old URLs redirect"
    );
    for (title, before, after) in [
        ("About", "/about/", "/company/about/"),
        ("Colophon", "/colophon/", "/company/colophon/"),
    ] {
        assert_eq!(seen["first"][title]["link"], before, "{title}: {seen}");
        assert_eq!(
            seen["second"][title]["id"], seen["first"][title]["id"],
            "{title} keeps its Page"
        );
        assert_eq!(seen["second"][title]["link"], after, "{title}: {seen}");
        assert_eq!(seen["second"][title]["status"], "publish");
    }
    let titles: Vec<&String> = seen["second"].as_object().unwrap().keys().collect();
    assert_eq!(titles, ["About", "Colophon", "Home"], "one Page each, none duplicated");
}

/// A route id is a literal, and two pages can't share one; the error is at the export.
#[test]
fn refuses_route_ids_it_cannot_keep() {
    let dir = std::env::temp_dir().join(format!("spacepress-route-ids-{}", std::process::id()));
    let page =
        |id: &str| format!("export const route = {{ id: {id} }};\nexport default function P() {{ return <p/>; }}\n");
    rejects(
        &dir,
        &[
            ("sp/app/a/page.tsx", &page("\"site.page\"")),
            ("sp/app/b/page.tsx", &page("\"site.page\"")),
        ],
        "route id `site.page` is already app/a/page.tsx's",
        "sp/app/b/page.tsx:1:14",
    );
    rejects(
        &dir,
        &[("sp/app/a/page.tsx", &page("\"site page\""))],
        "`route` must be `{ id: \"…\" }` with a literal id",
        "sp/app/a/page.tsx:1:14",
    );
    rejects(
        &dir,
        &[
            ("sp/app/a/page.tsx", &page("\"site.page\"")),
            ("sp/app/b/page.md", "---\nid: site.page\ntitle: B\n---\n\nText.\n"),
        ],
        "id `site.page` is already app/a/page.tsx's",
        "sp/app/b/page.md:2:",
    );
    let _ = std::fs::remove_dir_all(&dir);
}

/// `sp/app/login.tsx` is wp-login.php's sign-in view (docs/decisions/2026-11-15-one-sign-in-page.md):
/// accepted at the root only, typed with `LoginProps`, compiled into the route table as `login` with
/// the root layout and its stylesheets, and `<LoginForm>` checks its props.
#[test]
fn login_tsx_is_the_sign_in_page() {
    let project = fixture("login-page", "compile");
    build(&project);
    let schema =
        std::fs::read_to_string(project.join("sp/dist/wp-content/plugins/spacepress-app-loginpage/sp/app/schema.php"))
            .unwrap();
    let login = schema
        .lines()
        .find(|l| l.trim_start().starts_with("'login' =>"))
        .unwrap_or_else(|| panic!("no login route in schema.php:\n{schema}"));
    assert!(login.contains("'page' => 'app/login.tsx'"), "{login}");
    assert!(login.contains("'layouts' => ['app/layout.tsx']"), "{login}");
    assert!(login.contains("'styles' => ['site-"), "{login}");
    let functions = std::fs::read_to_string(
        project.join("sp/dist/wp-content/plugins/spacepress-app-loginpage/sp/app/functions.php"),
    )
    .unwrap();
    let form_args = functions
        .split_once("\\SpacePress\\Render\\LoginView::form(")
        .and_then(|(_, call)| call.split_once(')'))
        .map(|(args, _)| args.trim());
    assert_eq!(form_args, Some("'signin-form', 'Sign in', false, null"), "{functions}");
    // login.tsx is not a URL of its own: no route, no Page, nothing in routes.d.ts.
    assert!(!schema.contains("'pattern' => '/login'"), "{schema}");
    let _ = std::fs::remove_dir_all(&project);

    let dir = std::env::temp_dir().join(format!("sp-login-reject-{}", std::process::id()));
    let page = "export default function P() { return <p/>; }\n";
    rejects(
        &dir,
        &[("sp/app/page.tsx", page), ("sp/app/account/login.tsx", page)],
        "login.tsx works only at the root of sp/app/",
        "sp/app/account/login.tsx",
    );
    rejects(
        &dir,
        &[(
            "sp/app/login.tsx",
            "export const access = \"admin\";\nexport default function P() { return <p/>; }\n",
        )],
        "app/login.tsx can't export `access`",
        "sp/app/login.tsx",
    );
    rejects(
        &dir,
        &[(
            "sp/app/login.tsx",
            "import { LoginForm } from \"spacepress/app\";\nexport default function P() { return <LoginForm action=\"/x\" />; }\n",
        )],
        "`<LoginForm>` has no prop `action`",
        "sp/app/login.tsx",
    );
    rejects(
        &dir,
        &[(
            "sp/app/login.tsx",
            "import { LoginForm } from \"spacepress/app\";\nexport default function P() { return <LoginForm links={1} />; }\n",
        )],
        "`<LoginForm links>` takes",
        "sp/app/login.tsx",
    );
    let _ = std::fs::remove_dir_all(&dir);
}

/// wp-login.php renders `login.tsx` and still runs WordPress's sign-in; an account with Identity MFA
/// signs in through Two Factor's second step there; `/identity` sends a browser to wp-login.php and
/// treats its WordPress sign-in as signed in (tests/php/login_page.php).
#[test]
fn one_sign_in_page_on_wordpress() {
    use serde_json::json;
    let project = fixture("login-page", "serve");
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/login_page.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value =
        serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)));
    let generic = "Error: Invalid username, email address or incorrect password.";
    // (a) The app's page, in its root layout and stylesheet, posting to wp-login.php; never cached or indexed.
    let get = &seen["get"];
    assert_eq!(get["status"], 200, "{seen}");
    assert_eq!(get["app"], "Sign in to Field Notes", "{seen}");
    assert_eq!(get["title"], "Sign in · Field Notes", "{seen}");
    assert_eq!(get["wordpress"], false, "{seen}");
    assert!(get["action"].as_str().unwrap().ends_with("/wp-login.php"), "{seen}");
    assert_eq!(
        get["inputs"].as_object().unwrap().keys().collect::<Vec<_>>(),
        ["log", "pwd", "probe", "rememberme", "redirect_to", "testcookie"],
        "{seen}"
    );
    assert_eq!(
        (&get["stylesheet"], &get["robots"]),
        (&json!(true), &json!(true)),
        "{seen}"
    );
    assert_eq!(get["cache"], "private, no-store, max-age=0", "{seen}");
    // A failed attempt: WordPress's answer (the loginErrors hardening's one message), the login kept
    // after a wrong password, and the same answer for an unknown user.
    assert_eq!(seen["wrong password"]["errors"], json!([generic]), "{seen}");
    assert_eq!(seen["wrong password"]["inputs"]["log"], "ana", "{seen}");
    assert!(
        seen["wrong password"]["inputs"]["redirect_to"]
            .as_str()
            .unwrap()
            .ends_with("/account/"),
        "{seen}"
    );
    assert_eq!(seen["unknown user"]["errors"], json!([generic]), "{seen}");
    // The right password signs in where it was going.
    assert_eq!(seen["sign in"]["status"], 302, "{seen}");
    assert!(
        seen["sign in"]["location"].as_str().unwrap().ends_with("/account/"),
        "{seen}"
    );
    assert_eq!(seen["sign in"]["signed in"], true, "{seen}");
    assert_eq!(seen["account after sign in"], 200, "{seen}");
    // wp-login.php's own messages reach the page; other actions keep WordPress's screens.
    assert_eq!(seen["logout"]["signed in"], false, "{seen}");
    assert_eq!(seen["loggedout"]["app"], "Sign in to Field Notes", "{seen}");
    assert_eq!(
        seen["loggedout"]["notices"],
        json!(["Members only", "You are now logged out."]),
        "{seen}"
    );
    assert!(
        seen["checkemail"]["notices"][1]
            .as_str()
            .unwrap()
            .starts_with("If there is an account"),
        "{seen}"
    );
    assert_eq!(seen["lost password"]["wordpress"], true, "{seen}");
    let elsewhere = &seen["form elsewhere"];
    assert!(
        elsewhere["action"].as_str().unwrap().ends_with("/wp-login.php"),
        "{seen}"
    );
    assert!(
        elsewhere["redirect_to"].as_str().unwrap().ends_with("/?from=home"),
        "{seen}"
    );
    // What plugins add to the form (here a nonce) is per request: that page is never shared. Its
    // form carries no `testcookie`, which only wp-login.php's own page may ask for, so a first-time
    // visitor signs in from it on the first try.
    assert_eq!(elsewhere["cache"], "private, no-store, max-age=0", "{seen}");
    assert_eq!(elsewhere["probe field"], true, "{seen}");
    assert_eq!(elsewhere["testcookie field"], false, "{seen}");
    assert_eq!(seen["get"]["testcookie field"], true, "{seen}");
    assert_eq!(seen["form elsewhere sign in"]["signed in"], true, "{seen}");
    assert!(
        seen["form elsewhere sign in"]["location"]
            .as_str()
            .unwrap()
            .ends_with("/?from=home"),
        "{seen}"
    );
    // Captcha-style plugins work on the app's sign-in page: their field, head and foot scripts, and
    // their `login_message` notice, which the page receives with WordPress's own messages.
    assert_eq!(
        seen["get"]["probes"],
        serde_json::json!({ "field": true, "head": true, "foot": true, "notice": true }),
        "{seen}"
    );
    assert_eq!(
        seen["guard"],
        serde_json::json!({ "status": 302, "to login": true }),
        "{seen}"
    );
    // The bare spelling of a guarded page sends a signed-out visitor to sign in, not to the page's
    // address first.
    assert_eq!(
        seen["guard bare"],
        serde_json::json!({ "status": 302, "to login": true }),
        "{seen}"
    );

    // (b) Identity MFA through Two Factor: the password leads to the second step, never a cookie.
    let step = &seen["mfa password step"];
    assert_eq!(
        (&step["second step"], &step["signed in"]),
        (&json!(true), &json!(false)),
        "{seen}"
    );
    assert_eq!(step["provider"], "SpacePress_Identity_TwoFactorProvider", "{seen}");
    assert_eq!(
        seen["mfa wrong code"],
        serde_json::json!({ "status": 200, "signed in": false, "asks again": true }),
        "{seen}"
    );
    assert_eq!(seen["mfa recovery code"]["status"], 302, "{seen}");
    assert!(
        seen["mfa recovery code"]["location"]
            .as_str()
            .unwrap()
            .ends_with("/account/"),
        "{seen}"
    );
    assert_eq!(seen["mfa recovery code"]["signed in"], true, "{seen}");
    assert_eq!(seen["mfa recovery code reused"]["signed in"], false, "{seen}");
    assert_eq!(
        seen["mfa identity"], 200,
        "a sign-in that passed Identity's factor opens /identity: {seen}"
    );
    assert_eq!(seen["mfa elsewhere"], "identity_mfa_required", "{seen}");
    assert_eq!(seen["mfa wrong password"]["second step"], false, "{seen}");
    assert_eq!(seen["mfa wrong password"]["errors"], json!([generic]), "{seen}");

    // (c) /identity signs in on wp-login.php, and a WordPress sign-in is an identity sign-in.
    assert_eq!(seen["identity signed out"]["status"], 302, "{seen}");
    assert!(
        seen["identity signed out"]["location"]
            .as_str()
            .unwrap()
            .contains("/wp-login.php?redirect_to="),
        "{seen}"
    );
    assert_eq!(
        seen["identity methods"],
        serde_json::json!({ "status": 200, "app": true }),
        "{seen}"
    );
    assert_eq!(seen["authorize signed out"]["status"], 302, "{seen}");
    assert!(
        seen["authorize signed out"]["location"]
            .as_str()
            .unwrap()
            .contains("/wp-login.php?redirect_to="),
        "{seen}"
    );
    let page = &seen["authorize login page"];
    assert_eq!(page["app"], "Sign in to Field Notes", "{seen}");
    assert!(
        page["inputs"]["redirect_to"]
            .as_str()
            .unwrap()
            .contains("/identity/authorize?"),
        "{seen}"
    );
    assert!(
        page["methods link"].as_str().is_some(),
        "Identity's other ways in are offered: {seen}"
    );
    assert_eq!(
        seen["get"]["methods link"],
        json!(null),
        "only on a sign-in for Identity: {seen}"
    );
    assert!(
        seen["authorize sign in"]["location"]
            .as_str()
            .unwrap()
            .contains("/identity/authorize?"),
        "{seen}"
    );
    assert_eq!(
        seen["consent"],
        serde_json::json!({ "status": 200, "csrf": true, "identity cookie": true }),
        "{seen}"
    );
    assert_eq!(
        seen["approved"],
        serde_json::json!({ "status": 302, "callback": true, "state": true }),
        "{seen}"
    );
    assert_eq!(seen["token"]["status"], 200, "{seen}");
    assert_eq!(seen["token"]["sub"], seen["token"]["ana"], "{seen}");
    assert_eq!(
        seen["identity signed in"],
        serde_json::json!({ "status": 200, "app": true }),
        "{seen}"
    );
    assert_eq!(seen["identity rest"]["status"], 200, "{seen}");
    assert_eq!(
        seen["identity rest"]["id"].as_str().unwrap(),
        seen["token"]["ana"].as_str().unwrap(),
        "{seen}"
    );
    let fresh = seen["prompt login"]["location"].as_str().unwrap();
    assert!(fresh.contains("/wp-login.php?") && fresh.contains("reauth=1"), "{seen}");
    assert_eq!(seen["prompt login"]["identity cookie"], false, "{seen}");
    assert_eq!(
        seen["identity sign-out"],
        serde_json::json!({ "status": 200, "wordpress signed in": false, "identity cookie": false }),
        "{seen}"
    );
    assert_eq!(
        seen["after sign-out"],
        serde_json::json!({ "status": 302, "to login": true }),
        "{seen}"
    );

    // H1: an account with Identity MFA is asked for Identity's factor only, and a WordPress session
    // that didn't pass it (another Two Factor method, wp_set_auth_cookie alone) is no identity session.
    assert_eq!(
        seen["mfa methods"],
        serde_json::json!({ "provider": "SpacePress_Identity_TwoFactorProvider", "emailed": false }),
        "{seen}"
    );
    assert_eq!(
        seen["bridge"],
        serde_json::json!({
            "other method": 401, "other method page": true, "cookie only": 401,
            "identity factor": 200, "identity factor, former name": 200, "no factor, no password": true
        }),
        "{seen}"
    );
    // H2 and L3: one identity session per WordPress session, linked to it; ending the WordPress session
    // ends the identity session and the application's tokens, and revoking the identity session ends
    // the WordPress session.
    assert_eq!(
        seen["reuse"],
        serde_json::json!({ "rows": 1, "same": true, "linked": true }),
        "{seen}"
    );
    assert_eq!(
        seen["h2 tokens"],
        serde_json::json!({ "access": true, "refresh": true }),
        "{seen}"
    );
    assert_eq!(
        seen["destroy others"],
        serde_json::json!({ "identity rest": 401, "userinfo": 401, "refresh": 400, "session revoked": true }),
        "{seen}"
    );
    assert_eq!(
        seen["revoke identity"],
        serde_json::json!({ "wordpress session": false, "page": true }),
        "{seen}"
    );
    // M5: an identity cookie for another user (a planted guest session) gives way to the WordPress sign-in.
    assert_eq!(seen["mismatch"]["page"], 200, "{seen}");
    assert_eq!(seen["mismatch"]["account"], seen["mismatch"]["wu"], "{seen}");
    // M3: a bare logout link asks; a forged confirmation is refused; a confirmed one ends both sessions.
    assert_eq!(
        seen["logout link"],
        serde_json::json!({ "status": 200, "asks": true, "still signed in": true }),
        "{seen}"
    );
    assert_eq!(
        seen["logout forged"],
        serde_json::json!({ "status": 403, "still signed in": true }),
        "{seen}"
    );
    assert_eq!(
        seen["logout confirmed"],
        serde_json::json!({ "status": 303, "wordpress session": false, "identity revoked": true }),
        "{seen}"
    );
    // N1: an expired hint on a GET (an image on another site) only asks; a current hint naming the
    // browser's user signs out at once.
    assert_eq!(
        seen["expired hint"],
        serde_json::json!({ "status": 200, "asks": true, "wordpress session": true, "identity revoked": false }),
        "{seen}"
    );
    assert_eq!(
        seen["named hint"],
        serde_json::json!({ "status": 303, "wordpress session": false }),
        "{seen}"
    );
    // N2: refresh needs the WordPress session alive, not the identity cookie's 24 hours.
    assert_eq!(
        seen["refresh after 24h"],
        serde_json::json!({ "refresh": 200, "expired secret": true, "browser": 200, "new cookie": true }),
        "{seen}"
    );
    // N3: a second first request rotates the secret, and the earlier cookie keeps working.
    assert_eq!(
        seen["parallel first requests"],
        serde_json::json!({ "rotated": true, "earlier cookie": 200, "later cookie": 200 }),
        "{seen}"
    );
    // M5 on REST: a planted guest cookie gives way to the WordPress sign-in there too.
    assert_eq!(seen["rest mismatch"]["account"], seen["rest mismatch"]["wu"], "{seen}");
    // N4: turning MFA on ends the other WordPress sessions and keeps this browser's.
    assert_eq!(
        seen["mfa enable"],
        serde_json::json!({ "status": 200, "this browser": true, "other session": false, "still signed in": 200 }),
        "{seen}"
    );
    // N1 without cookies: an expired hint ends nothing; a current one ends only the identity session,
    // never the WordPress sign-in it came from.
    assert_eq!(
        seen["cookieless expired hint"],
        serde_json::json!({ "status": 303, "wordpress session": true, "identity revoked": false }),
        "{seen}"
    );
    assert_eq!(
        seen["cookieless current hint"],
        serde_json::json!({ "status": 303, "wordpress session": true, "identity revoked": true }),
        "{seen}"
    );
    // REST opens an identity session from the WordPress cookie for the site's own pages only: an
    // application origin, or a request that says nothing of where it comes from, needs zi_session.
    assert_eq!(
        seen["rest from an app origin"],
        serde_json::json!({ "status": 401, "csrf": false, "identity cookie": false }),
        "{seen}"
    );
    assert_eq!(seen["rest without fetch metadata"], 401, "{seen}");
    assert_eq!(
        seen["rest from the site"],
        serde_json::json!({ "status": 200, "identity cookie": true }),
        "{seen}"
    );
    // Before identity storage reaches schema 4 (a managed build before initialize), a WordPress user
    // gets a 503 with Retry-After, not a round trip through wp-login.php; a signed-out one still signs in.
    assert_eq!(
        seen["before schema 4"],
        serde_json::json!({ "status": 503, "retry after": "30", "to login": false, "authorize": 503, "identity cookie": false, "signed out still to login": true }),
        "{seen}"
    );
}

/// L1: on a site below `/blog`, `/identity` sends a signed-out browser to wp-login.php and back to
/// the page it was on, with the subdirectory in its URL once.
#[test]
fn one_sign_in_page_under_a_subdirectory() {
    let project = fixture("login-page", "subdir");
    // login.tsx redirects when asked (`redirect_to` naming `/go-account`), to check where its own
    // `redirect()` goes.
    let login = project.join("sp/app/login.tsx");
    let source = std::fs::read_to_string(&login).unwrap();
    std::fs::write(
        &login,
        source
            .replace(
                "import { LoginForm, type LoginProps } from \"spacepress/app\";",
                "import { LoginForm, redirect, type LoginProps } from \"spacepress/app\";",
            )
            .replace(
                "export default function Login({ errors, messages, registerUrl }: LoginProps) {",
                "export default function Login({ errors, messages, registerUrl, redirectTo }: LoginProps) {\n  if (redirectTo.includes(\"go-account\")) redirect(\"/account\");",
            ),
    )
    .unwrap();
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/login_page.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .env("LOGIN_PAGE_BASE", "/blog")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value =
        serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)));
    let sub = &seen["subdirectory"];
    let url = sub["url"].as_str().unwrap();
    assert_eq!(sub["status"], 302, "{seen}");
    assert_eq!(sub["login"], format!("{url}/wp-login.php"), "{seen}");
    assert_eq!(sub["back"], format!("{url}/identity/account?tab=1"), "{seen}");
    // An app page's guard: back to the page's one address, the subdirectory once, at either spelling.
    for key in ["guard", "guard slash"] {
        assert_eq!(
            seen[key],
            serde_json::json!({ "status": 302, "back": format!("{url}/account/?tab=1") }),
            "{key}: {seen}"
        );
    }
    assert_eq!(seen["login redirect"], format!("{url}/account/"), "{seen}");
}

/// Blank templates migrate directly. Other block templates and `<TemplatePart>` are rejected with
/// actionable errors, and `export const pageLayout` is validated (boolean, at most one layout,
/// never under a dynamic `[...]` segment).
#[test]
fn legacy_templates_and_page_layout_are_validated() {
    let dir = tempfile::tempdir().unwrap();
    let check = |name: &str, files: &[(&str, &str)]| -> (bool, String) {
        let project = dir.path().join(name);
        std::fs::create_dir_all(&project).unwrap();
        std::fs::write(
            project.join("spacepress.config.ts"),
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({});\n",
        )
        .unwrap();
        for (path, source) in files {
            let path = project.join(path);
            std::fs::create_dir_all(path.parent().unwrap()).unwrap();
            std::fs::write(path, source).unwrap();
        }
        let out = first().arg("check").arg(&project).output().unwrap();
        (out.status.success(), String::from_utf8_lossy(&out.stderr).to_string())
    };
    let page = (
        "sp/app/page.tsx",
        "export default function Home() { return <h1>Home</h1>; }\n",
    );

    // A blank template already renders without theme chrome. A named template needs migration.
    let layout = r#"import type { LayoutProps } from "spacepress/app";
export const template = "blank";
export default function Root({ children }: LayoutProps) { return <div>{children}</div>; }
"#;
    let (ok, err) = check("blank-template", &[("sp/app/layout.tsx", layout), page]);
    assert!(ok && err.contains("export const template"), "{err}");
    let (ok, err) = check(
        "custom-template",
        &[("sp/app/layout.tsx", &layout.replace("blank", "custom")), page],
    );
    assert!(!ok && err.contains("export const template"), "{err}");

    // 2. `<TemplatePart>` import from `spacepress/app` is refused.
    let (ok, err) = check(
        "removed-template-part",
        &[
            (
                "sp/app/layout.tsx",
                "import { TemplatePart, type LayoutProps } from \"spacepress/app\";\nexport default function Root({ children }: LayoutProps) { return <div><TemplatePart slug=\"header\" />{children}</div>; }\n",
            ),
            page,
        ],
    );
    assert!(!ok, "expected failure for removed TemplatePart: {err}");
    assert!(err.contains("TemplatePart"), "{err}");

    // 3. Duplicate `pageLayout = true` across two layouts is refused.
    let (ok, err) = check(
        "duplicate-page-layout",
        &[
            (
                "sp/app/(a)/layout.tsx",
                "import type { LayoutProps } from \"spacepress/app\";\nexport const pageLayout = true;\nexport default function A({ children }: LayoutProps) { return <div>{children}</div>; }\n",
            ),
            (
                "sp/app/(a)/page.tsx",
                "export default function APage() { return <h1>A</h1>; }\n",
            ),
            (
                "sp/app/(b)/layout.tsx",
                "import type { LayoutProps } from \"spacepress/app\";\nexport const pageLayout = true;\nexport default function B({ children }: LayoutProps) { return <div>{children}</div>; }\n",
            ),
            (
                "sp/app/(b)/other/page.tsx",
                "export default function BPage() { return <h1>B</h1>; }\n",
            ),
        ],
    );
    assert!(!ok, "expected failure for duplicate pageLayout: {err}");
    assert!(err.contains("pageLayout"), "{err}");

    // 4. `pageLayout = true` inside a dynamic `[slug]` folder is refused.
    let (ok, err) = check(
        "dynamic-page-layout",
        &[
            (
                "sp/app/posts/[slug]/layout.tsx",
                "import type { LayoutProps } from \"spacepress/app\";\nexport const pageLayout = true;\nexport default function PostLayout({ children }: LayoutProps<\"posts/[slug]\">) { return <div>{children}</div>; }\n",
            ),
            (
                "sp/app/posts/[slug]/page.tsx",
                "export default function PostPage() { return <h1>Post</h1>; }\n",
            ),
        ],
    );
    assert!(!ok, "expected failure for pageLayout under dynamic segment: {err}");
    assert!(err.contains("pageLayout"), "{err}");

    // 5. Valid `export const pageLayout = true` on a static route group succeeds.
    let (ok, err) = check(
        "valid-page-layout",
        &[
            (
                "sp/app/layout.tsx",
                "import type { LayoutProps } from \"spacepress/app\";\nexport default function Root({ children }: LayoutProps) { return <>{children}</>; }\n",
            ),
            (
                "sp/app/(site)/layout.tsx",
                "import type { LayoutProps } from \"spacepress/app\";\nexport const pageLayout = true;\nexport default function Site({ children }: LayoutProps) { return <div className=\"site-shell\">{children}</div>; }\n",
            ),
            (
                "sp/app/(site)/page.tsx",
                "export default function Home() { return <h1>Home</h1>; }\n",
            ),
        ],
    );
    assert!(ok, "expected valid pageLayout to pass check: {err}");
}

/// Native WordPress Pages (both `/slug/` and `/?page_id=N`) and unrouted 404s render inside the
/// app's React layout (`sp/app/layout.tsx` by default, or the opted-in route-group layout with
/// `export const pageLayout = true`), with zero WordPress block-theme chrome, while
/// `Editing::pages_relevant()` ignores unedited WordPress starter pages.
#[test]
fn native_wordpress_pages_render_inside_react_layouts() {
    let dir = tempfile::tempdir().unwrap();
    let root_app = dir.path().join("root-app");
    for (file, source) in [
        (
            "spacepress.config.ts",
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"nativeroot\", admin: false });\n",
        ),
        (
            "sp/app/layout.tsx",
            "import type { LayoutProps } from \"spacepress/app\";\nexport default function Root({ children }: LayoutProps) {\n  return <div className=\"app-shell\"><header>ROOT-CHROME</header><main>{children}</main><footer>ROOT-FOOTER</footer></div>;\n}\n",
        ),
        (
            "sp/app/page.tsx",
            "export default function Home() { return <h1>Root Home</h1>; }\n",
        ),
    ] {
        let p = root_app.join(file);
        std::fs::create_dir_all(p.parent().unwrap()).unwrap();
        std::fs::write(p, source).unwrap();
    }
    build(&root_app);

    let group_app = dir.path().join("group-app");
    for (file, source) in [
        (
            "spacepress.config.ts",
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"nativegroup\", admin: false });\n",
        ),
        (
            "sp/schema.ts",
            "import { extend, f } from \"spacepress\";\nexport const posts = extend(\"posts\", { fields: { note: f.text().optional() }, access: { read: \"authenticated\" } });\n",
        ),
        (
            "sp/app/layout.tsx",
            "import type { LayoutProps } from \"spacepress/app\";\nexport default function Root({ children }: LayoutProps) {\n  return <div className=\"outer-root\">{children}</div>;\n}\n",
        ),
        (
            "sp/app/(site)/layout.tsx",
            "import type { LayoutProps } from \"spacepress/app\";\nexport const pageLayout = true;\nexport default function SiteLayout({ children }: LayoutProps) {\n  return <section className=\"site-group\"><nav>GROUP-CHROME</nav>{children}</section>;\n}\n",
        ),
        (
            "sp/app/(site)/page.tsx",
            "export default function Home() { return <h1>Group Home</h1>; }\n",
        ),
    ] {
        let p = group_app.join(file);
        std::fs::create_dir_all(p.parent().unwrap()).unwrap();
        std::fs::write(p, source).unwrap();
    }
    build(&group_app);

    let run_app = |label: &str, app_dir: &Path| -> serde_json::Value {
        let out = Command::new("php")
            .args(["-d", "memory_limit=512M"])
            .arg(root().join("tests/php/native_page_layouts.php"))
            .arg(label)
            .arg(app_dir.join("sp/dist/wp-content"))
            .env("SP_WP_THEMES", "1")
            .output()
            .unwrap();
        assert!(
            out.status.success(),
            "{label}: {}{}",
            String::from_utf8_lossy(&out.stdout),
            String::from_utf8_lossy(&out.stderr)
        );
        serde_json::from_slice(&out.stdout)
            .unwrap_or_else(|_| panic!("{label}: {}", String::from_utf8_lossy(&out.stdout)))
    };
    let layout_only = dir.path().join("layout-only");
    std::fs::create_dir_all(layout_only.join("sp/app")).unwrap();
    std::fs::write(
        layout_only.join("spacepress.config.ts"),
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"nativelayout\", admin: false, permalinks: { notes: \"/notes/:slug\", memos: \"/memos/:slug\" } });\n",
    )
    .unwrap();
    std::fs::write(
        layout_only.join("sp/schema.ts"),
        "import { collection, extend, f } from \"spacepress\";\nexport const posts = extend(\"posts\", { fields: { note: f.text().optional() } });\nexport const notes = collection({ title: f.text(), slug: f.slug({ source: \"title\" }).optional(), body: f.richText().optional() }, { title: \"title\", content: \"body\", drafts: true, access: { create: \"author\", update: \"author\" } });\nexport const memos = collection({ title: f.text(), slug: f.slug({ source: \"title\" }).optional(), body: f.richText().optional() }, { title: \"title\", content: \"body\", drafts: true, access: { read: \"authenticated\", create: \"author\", update: \"author\" } });\n",
    )
    .unwrap();
    // This layout's metadata asks WordPress who is signed in, so no page inside it is shared.
    std::fs::write(
        layout_only.join("sp/app/layout.tsx"),
        "import type { LayoutProps } from \"spacepress/app\";\nimport { is_user_logged_in } from \"spacepress/server/wp\";\nexport function metadata() {\n  return { description: is_user_logged_in() ? \"Hello\" : \"Sign in\" };\n}\nexport default function Root({ children }: LayoutProps) {\n  return <div className=\"app-shell\"><header>ROOT-CHROME</header><main>{children}</main></div>;\n}\n",
    )
    .unwrap();
    build(&layout_only);
    // Posts whose read rule returns a filter for everyone but editors.
    let filter_app = dir.path().join("filter-app");
    write_files(
        &filter_app,
        &[
            (
                "spacepress.config.ts",
                "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"nativefilter\", admin: false });\n",
            ),
            (
                "sp/schema.ts",
                "import { collection, extend, f, table } from \"spacepress\";\nexport const projects = table({ name: f.text(), open: f.boolean().default(true) });\n// A filter without its value: nobody reads these, and other lists still answer.\nexport const memos = collection({ title: f.text() }, { title: \"title\", access: { read: ({ user }) => { const ids: number[] = user ? [] : []; return { author: ids[0]! }; } } });\nexport const posts = extend(\"posts\", { fields: { note: f.text().optional(), project: f.ref(projects).optional() }, access: { read: ({ user }) => user?.role === \"editor\" ? true : { title: { ne: \"Hidden by app\" }, OR: [{ project: { isNull: true } }, { project: { open: true } }] } } });\n",
            ),
            (
                "sp/app/layout.tsx",
                "import type { LayoutProps } from \"spacepress/app\";\nexport default function Root({ children }: LayoutProps) {\n  return <main>{children}</main>;\n}\n",
            ),
        ],
    );
    build(&filter_app);
    // An app with pages and no layout: each WordPress page is a document by itself.
    let bare_app = dir.path().join("bare-app");
    write_files(
        &bare_app,
        &[
            (
                "spacepress.config.ts",
                "import { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"nativebare\", admin: false });\n",
            ),
            (
                "sp/app/page.tsx",
                "export default function Home() { return <h1>Bare Home</h1>; }\n",
            ),
        ],
    );
    build(&bare_app);
    let (native, root_seen, group_seen, filter_seen, bare_seen) = std::thread::scope(|scope| {
        let first = scope.spawn(|| {
            (
                run_app("layout-only", &layout_only),
                run_app("native-root", &root_app),
                run_app("native-bare", &bare_app),
            )
        });
        let second = scope.spawn(|| {
            (
                run_app("native-group", &group_app),
                run_app("native-filter", &filter_app),
            )
        });
        let ((native, root, bare), (group, filter)) = (first.join().unwrap(), second.join().unwrap());
        (native, root, group, filter, bare)
    });
    // No layout leaves only the page itself to decide who may keep it.
    assert_eq!(bare_seen["native_slug"]["status"], 200);
    assert_eq!(
        bare_seen["native_slug"]["cache"],
        "public, max-age=0, s-maxage=300, must-revalidate"
    );
    for private in [
        "native_other_query",
        "native_viewer_cookie",
        "native_opted_out",
        "native_opted_out_late",
    ] {
        assert_eq!(bare_seen[private], "private, no-store, max-age=0", "{private}");
    }
    for private in ["protected", "wrong_password", "unlocked"] {
        assert_eq!(bare_seen[private]["cache"], "private, no-store, max-age=0", "{private}");
    }
    assert_eq!(bare_seen["purged"]["parent renamed"], serde_json::json!([true, true]));
    assert_eq!(native["native_slug"]["cache"], "private, no-store, max-age=0");
    // An app without a page at `/`: a new front page purges the whole site.
    assert_eq!(native["purged"]["front page"], true);
    assert_eq!(native["home"]["status"], 404);
    assert!(native["home"]["body"].as_str().unwrap().contains("ROOT-CHROME"));
    assert_eq!(native["native_slug"]["status"], 200);
    assert!(native["native_slug"]["body"].as_str().unwrap().contains("ROOT-CHROME"));

    let seen = serde_json::json!({
        "layout-only": native,
        "root": root_seen,
        "group": group_seen,
    });

    // WordPress's own lists follow the read rule for each visitor. A post with a password stays
    // listed; feeds, /llms.txt and Markdown copies are a signed-out visitor's, whoever asks.
    let all = serde_json::json!(["Hidden by app", "Open entry", "Sealed entry"]);
    let allowed = serde_json::json!(["Open entry", "Sealed entry"]);
    let none = serde_json::json!([]);
    for (app, lists, readers) in [
        (
            "group",
            &seen["group"]["lists"],
            ["reader", "writer", "chief"].as_slice(),
        ),
        ("filter", &filter_seen["lists"], ["chief"].as_slice()),
    ] {
        // What a visitor the rule refuses still sees: nothing, or what the filter leaves.
        let rest = if app == "group" { &none } else { &allowed };
        for who in ["visitor", "reader", "writer", "chief"] {
            let seen = &lists[who];
            let reads = readers.contains(&who);
            for surface in ["latest", "loop"] {
                assert_eq!(
                    seen[surface],
                    if reads { all.clone() } else { rest.clone() },
                    "{app} {who} {surface}: {lists}"
                );
            }
            for surface in [
                "category",
                "month",
                "search",
                "embedding",
                "elsewhere",
                "comments",
                "own page",
                "embed page",
            ] {
                let shown = seen[surface]
                    .as_array()
                    .unwrap()
                    .iter()
                    .any(|text| text.as_str().unwrap().starts_with("Hidden"));
                assert_eq!(shown, reads, "{app} {who} {surface}: {lists}");
            }
            for surface in ["feed", "llms", "markdown"] {
                let shown = seen[surface].as_array().unwrap();
                assert!(
                    !shown.iter().any(|text| text.as_str().unwrap().starts_with("Hidden")),
                    "{app} {who} {surface}: {lists}"
                );
                assert_eq!(
                    shown.contains(&serde_json::json!("Open entry")),
                    app == "filter",
                    "{app} {who} {surface}: {lists}"
                );
            }
            // A visitor who may not read posts can't open the post that runs these.
            if app == "group" && !reads {
                assert_eq!(seen["queries"], serde_json::Value::Null, "{lists}");
                continue;
            }
            let titles = if reads {
                serde_json::json!(["Digest", "Hidden by app", "Open entry", "Protected: Sealed entry"])
            } else {
                serde_json::json!(["Digest", "Open entry", "Protected: Sealed entry"])
            };
            let count = titles.as_array().unwrap().len();
            assert_eq!(
                seen["queries"],
                serde_json::json!({
                    "get_posts": titles, "ids": titles, "any": titles,
                    "named": if reads { serde_json::json!(["Hidden by app"]) } else { none.clone() },
                    "counted": [count, count],
                    "archives": reads,
                    "beside": [if reads { "Hidden by app" } else { "Open entry" }],
                    "comments": i32::from(reads),
                    "oembed": reads,
                }),
                "{app} {who}: {lists}"
            );
        }
        assert_eq!(lists["outside"], 4, "{app}: {lists}");
    }
    assert_eq!(filter_seen["lists"]["purged"], serde_json::json!([true, true, true]));
    assert_eq!(filter_seen["lists"]["after"], false);
    assert_eq!(
        filter_seen["lists"]["empty listing"],
        serde_json::json!([false, true, true])
    );

    for (kind, marker) in [("root", "ROOT-CHROME"), ("group", "GROUP-CHROME")] {
        let app = &seen[kind];
        assert_eq!(app["stylesheet"], "spacepress-default", "{kind}: {app}");
        assert_eq!(
            app["relevant_fresh"], false,
            "unedited WP starter pages must not show Pages menu ({kind}): {app}"
        );
        assert_eq!(
            app["relevant_after_custom"], true,
            "user-created Page must show Pages menu ({kind}): {app}"
        );
        let canvas = app["draft_layout"]
            .as_str()
            .expect("a new draft opens in the site layout");
        assert!(
            canvas.contains(marker) && canvas.contains("data-sp-page-slot"),
            "{canvas}"
        );
        assert_eq!(app["draft_layout"], app["saved_layout"], "{kind}");
        for route in ["home", "native_slug", "native_id"] {
            assert_eq!(app[route]["status"], 200, "{kind} {route}: {app}");
            assert_eq!(app[route]["hasThemeParts"], false, "{kind} {route}: {app}");
            assert_eq!(app[route]["template"], "document", "{kind} {route}: {app}");
            let body = app[route]["body"].as_str().unwrap();
            assert!(
                body.contains(marker),
                "{kind} {route} missing layout chrome {marker}: {body}"
            );
            if route != "home" {
                assert!(
                    body.contains("Native WordPress page content."),
                    "{kind} {route} missing native content: {body}"
                );
            }
        }
        assert_eq!(
            app["sample_untouched"],
            serde_json::json!({ "page": 404, "id": 404, "twin": 404, "sitemap": false, "listed": true }),
            "the installer's sample page is not public until someone edits it ({kind}): {app}"
        );
        assert_eq!(
            app["sample_imported"],
            serde_json::json!({ "page": 200, "id": 200, "twin": 200, "sitemap": true, "listed": true }),
            "someone's own page under the installer's title stays public ({kind}): {app}"
        );
        assert_eq!(app["sample_chosen"], true, "{kind}: {app}");
        assert_eq!(
            app["sample_edited"],
            serde_json::json!({ "page": 200, "id": 200, "twin": 200, "sitemap": true, "listed": true }),
            "an edited sample page is a page like any other ({kind}): {app}"
        );
        for route in ["protected", "wrong_password", "unlocked"] {
            let body = app[route]["body"].as_str().unwrap();
            let cache = app[route]["cache"].as_str().unwrap();
            assert_eq!(app[route]["status"], 200, "{kind} {route}");
            assert!(cache.contains("private") && cache.contains("no-store"), "{cache}");
            assert!(
                body.contains(marker) && !body.contains("Unpublished excerpt"),
                "{kind} {route}"
            );
            let locked = route != "unlocked";
            assert_eq!(body.contains("wp-login.php?action=postpass"), locked, "{kind} {route}");
            assert_eq!(body.contains("name=\"post_password\""), locked, "{kind} {route}");
            assert_eq!(body.contains("Unpublished body"), !locked, "{kind} {route}");
        }
        // A save purges the permalink, so only that address of a public page may be shared.
        let shared = "public, max-age=0, s-maxage=300, must-revalidate";
        let private = "private, no-store, max-age=0";
        assert_eq!(app["native_slug"]["cache"], shared, "{kind}: {app}");
        for other in [
            &app["native_other_query"],
            &app["native_viewer_cookie"],
            &app["native_cart_cookie"],
            &app["native_opted_out"],
            &app["native_opted_out_late"],
        ] {
            assert_eq!(other, private, "{kind}: {app}");
        }
        // Shared, and purged at the address it was cached under.
        assert_eq!(
            app["purged"],
            serde_json::json!({
                "parent renamed": [true, true],
                "then hidden": true,
                "parent deleted": [true, true],
                "comment spam": [kind == "root", true],
            }),
            "{kind}: {app}"
        );
        assert_eq!(app["missing"]["status"], 404, "{kind} missing: {app}");
        assert_eq!(app["missing"]["hasThemeParts"], false, "{kind} missing: {app}");
        let missing_body = app["missing"]["body"].as_str().unwrap();
        assert!(
            missing_body.contains(marker),
            "{kind} missing should render inside React layout: {missing_body}"
        );
        assert!(
            missing_body.contains("Page not found"),
            "{kind} missing: {missing_body}"
        );
    }
    // The group app's posts are for signed-in readers.
    let shared = "public, max-age=0, s-maxage=300, must-revalidate";
    let private = "private, no-store, max-age=0";
    // Without a rule, and in an extended collection anyone may read, a locked post asks for its password.
    for kind in ["root", "layout-only"] {
        assert_eq!(
            seen[kind]["rules"],
            serde_json::json!({
                "Members note": { "visitor": [200, if kind == "root" { shared } else { private }, true, false], "unlocked": [200, private, true, false], "reader": [200, private, true, false] },
                "Locked note": { "visitor": [200, private, false, true], "unlocked": [200, private, true, false], "reader": [200, private, false, true] },
            }),
            "{kind}"
        );
    }
    let hidden = serde_json::json!([404, private, false, false]);
    assert_eq!(
        seen["group"]["rules"],
        serde_json::json!({
            "Members note": { "visitor": hidden, "unlocked": hidden, "reader": [200, private, true, false] },
            "Locked note": { "visitor": hidden, "unlocked": hidden, "reader": [200, private, false, true] },
        })
    );
    for kind in ["notes", "memos"] {
        assert_eq!(
            seen["layout-only"]["previews"][kind]["writer"],
            serde_json::json!([200, true]),
            "{kind}"
        );
        for other in ["reader", "visitor"] {
            assert_eq!(seen["layout-only"]["previews"][kind][other][1], false, "{kind} {other}");
        }
    }
    // Multi-group app nests outer root layout around the `(site)` pageLayout.
    let group_native = seen["group"]["native_slug"]["body"].as_str().unwrap();
    assert!(group_native.contains("outer-root"), "{group_native}");
    assert!(group_native.contains("site-group"), "{group_native}");
}

#[cfg(feature = "host")]
#[test]
fn public_metadata_scripts_carry_a_content_version() {
    let project = tempfile::tempdir().unwrap();
    let project = project.path();
    std::fs::create_dir_all(project.join("sp/app/plain")).unwrap();
    std::fs::create_dir_all(project.join("public/scripts")).unwrap();
    std::fs::write(
        project.join("spacepress.config.ts"),
        r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "publicmodules", admin: false });"#,
    )
    .unwrap();
    let stylesheet: String = (0..100).map(|i| format!(".item-{i} {{ width: {i}px }}\n")).collect();
    std::fs::write(project.join("sp/app/site.css"), stylesheet).unwrap();
    std::fs::write(
        project.join("sp/app/page.tsx"),
        r#"import "./site.css";
export const metadata = () => ({ scripts: [
  "/scripts/module%20name.mjs?mode=one&mode=two#ready",
  "https://cdn.example/remote.js?mode=one#ready",
] });
export default function Page() { return <p>With scripts</p>; }"#,
    )
    .unwrap();
    std::fs::write(
        project.join("sp/app/plain/page.tsx"),
        "export default function Plain() { return <p>Without scripts</p>; }",
    )
    .unwrap();

    let content = project.join("sp/dist/wp-content");
    let schema = content.join("plugins/spacepress-app-publicmodules/sp/app/schema.php");
    let scripts = |body: &str, stale: Option<&str>| {
        std::fs::write(project.join("public/scripts/module name.mjs"), body).unwrap();
        std::fs::write(project.join("public/notes.txt"), body).unwrap();
        build(project);
        let package = tempfile::tempdir().unwrap();
        let sources = package.path().join("sources");
        let store = package.path().join("store");
        spacepress::host::sources(project, &sources).unwrap();
        let built = spacepress::host::compile_to_store(&sources, &store, project, None).unwrap();
        let out = Command::new("php")
            .args(["-d", "memory_limit=512M"])
            .arg(root().join("tests/php/public_script_versions.php"))
            .arg(&content)
            .arg(&store)
            .arg(&built.runtime_revision)
            .arg(&built.build_id)
            .arg(stale.unwrap_or_default())
            .env("SP_WP_THEMES", "1")
            .output()
            .unwrap();
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
        let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
        let base = seen["base"].as_str().unwrap();
        let app_hash = seen["appHash"].as_str().unwrap();
        let version = short_hash(body);
        let expected_loose = serde_json::json!([
            format!(
                "{base}/wp-content/plugins/spacepress-app-publicmodules/public/scripts/module%20name.mjs?mode=one&mode=two&spv={version}#ready"
            ),
            "https://cdn.example/remote.js?mode=one#ready",
        ]);
        let expected_managed = serde_json::json!([
            format!(
                "{base}/wp-content/spacepress-assets/app/{app_hash}/plugins/spacepress-app-publicmodules/public/scripts/module%20name.mjs?mode=one&mode=two&spv={version}#ready"
            ),
            "https://cdn.example/remote.js?mode=one#ready",
        ]);
        assert_eq!(seen["scripts"], expected_loose);
        assert_eq!(seen["managedScripts"], expected_managed);
        assert_eq!(seen["plain"], serde_json::json!([]));
        assert_eq!(seen["body"], body);
        version
    };
    let first = scripts("export const value = 1;\n", None);
    let original_schema = std::fs::read(&schema).unwrap();
    let second = scripts("export const value = 2;\n", Some(&first));
    assert_ne!(first, second);
    assert_eq!(std::fs::read(schema).unwrap(), original_schema);
}

/// The script modules with fixed names (`spacepress-client.js`, the runtime's `live.js` and
/// `router.js`) carry a version that changes with what they are, so a browser never keeps one
/// from an earlier build; the content-hashed client files are served with an immutable cache header
/// (tests/php/script_versions.php).
#[test]
fn fixed_script_modules_carry_a_build_version() {
    let project = fixture("client-components", "versions");
    let page = project.join("sp/app/page.tsx");
    let source = std::fs::read_to_string(&page).unwrap();
    std::fs::write(
        &page,
        source
            .replacen("import ", "import { Link } from \"spacepress/app\";\nimport ", 1)
            .replace("<main>", "<main>\n      <Link href=\"/\">home</Link>"),
    )
    .unwrap();
    build(&project);
    let content = project.join("sp/dist/wp-content");
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/script_versions.php"))
        .arg(&content)
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    let plugins = content.join("plugins");
    let runtime = std::fs::read_to_string(plugins.join("spacepress-runtime/spacepress-runtime.php")).unwrap();
    let runtime_hash = regex::Regex::new(r"define\s*\(\s*'SP_RUNTIME_HASH'\s*,\s*'([0-9a-f]+)'")
        .unwrap()
        .captures(&runtime)
        .expect("the runtime plugin declares its build hash")[1]
        .to_string();
    let client = std::fs::read(plugins.join("spacepress-app-clients/sp/app/client/spacepress-client.js")).unwrap();
    let client_hash = short_hash(&client);
    assert_eq!(seen["router.js"], runtime_hash.as_str(), "{seen}");
    assert_eq!(seen["live.js"], runtime_hash.as_str(), "{seen}");
    assert_eq!(seen["spacepress-client.js"], client_hash.as_str(), "{seen}");
    // Content-hashed island stores need no version.
    assert!(
        seen.as_object()
            .unwrap()
            .iter()
            .filter(|(name, _)| name.matches('.').count() == 2)
            .all(|(_, ver)| ver.is_null()),
        "{seen}"
    );
    // The shipped modules are minified; the local client stays readable.
    let unminified = std::fs::read(project.join("sp/_generated/client/client.js")).unwrap();
    assert!(
        client.len() * 2 < unminified.len(),
        "{} vs {}",
        client.len(),
        unminified.len()
    );
    assert!(
        !String::from_utf8_lossy(&client).contains("\n  "),
        "spacepress-client.js is minified"
    );
    let stores: Vec<&String> = seen
        .as_object()
        .unwrap()
        .keys()
        .filter(|name| name.matches('.').count() == 2)
        .collect();
    assert!(stores.len() >= 6, "{seen}");
    for name in stores {
        let store = std::fs::read(plugins.join("spacepress-app-clients/sp/app/client").join(name)).unwrap();
        assert!(
            !String::from_utf8_lossy(&store).contains("// Generated by"),
            "{name} is minified"
        );
        // The name is immutable: its 12 hex digits are the SHA-256 of exactly the bytes served.
        let digest = short_hash(&store);
        assert_eq!(name.split('.').nth(1), Some(digest.as_str()), "{name}");
    }
    // The hashed client files get the assets' immutable cache header; spacepress-client.js has none.
    let htaccess = std::fs::read_to_string(plugins.join("spacepress-app-clients/sp/app/client/.htaccess")).unwrap();
    assert!(htaccess.contains("immutable"), "{htaccess}");
    assert!(htaccess.contains(r#"<FilesMatch "\.[0-9a-f]{12}\.js$">"#), "{htaccess}");
    let version = std::fs::read_to_string(plugins.join("spacepress-app-clients/sp/app/client-version.php")).unwrap();
    assert!(version.contains(&format!("return '{client_hash}';")), "{version}");
    let _ = std::fs::remove_dir_all(project);
}

/// Generated frontend asset directories in `public/` (`spacepress-assets/`, `spacepress-styles/`,
/// `typedpress-styles/`) are never symlinked into the document root, stale links left by an older
/// runtime are cleaned up on a runtime-only upgrade via the symlink policy fingerprint, and cached
/// HTML or saved links requesting those older root URLs still receive HTTP 200 through
/// `PublicFiles::serve_fallback()` (tests/php/public_generated_fallback.php).
#[test]
fn generated_public_asset_dirs_skip_symlinks_and_fallback_cleanly() {
    let project = tempfile::tempdir().unwrap();
    let project = project.path();
    std::fs::create_dir_all(project.join("sp/app/[...slug]")).unwrap();
    std::fs::create_dir_all(project.join("public/spacepress-styles/assets/child")).unwrap();
    std::fs::create_dir_all(project.join("public/spacepress-styles/assets/public/spacepress-styles/assets")).unwrap();
    std::fs::create_dir_all(project.join("public/spacepress-styles/custom")).unwrap();
    std::fs::create_dir_all(project.join("public/spacepress-assets/assets")).unwrap();
    std::fs::create_dir_all(project.join("public/spacepress-islands/assets")).unwrap();
    std::fs::create_dir_all(project.join("public/typedpress-styles/assets")).unwrap();
    std::fs::write(
        project.join("spacepress.config.ts"),
        r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "legacyassets", admin: false });"#,
    )
    .unwrap();
    std::fs::write(
        project.join("sp/app/page.tsx"),
        "export default function Home() { return <h1>Home</h1>; }\n",
    )
    .unwrap();
    std::fs::write(
        project.join("sp/app/[...slug]/page.tsx"),
        "export default function CatchAll() { return <p>catch-all</p>; }\n",
    )
    .unwrap();
    let style_body = "body{color:rebeccapurple}\n";
    let unhashed_style_body = "body{color:tomato}\n";
    let default2_style_body = "body{color:navy}\n";
    let descendant_style_body = "body{color:teal}\n";
    let nested_public_style_body = "body{color:coral}\n";
    let sibling_style_body = "body{color:olive}\n";
    let asset_body = "export const legacy = true;\n";
    let unhashed_asset_body = "export const custom = true;\n";
    let mobilev2_asset_body = "export const mobile = true;\n";
    let island_body = "export const counter = 1;\n";
    let typed_style_body = "main{margin:0}\n";
    std::fs::write(
        project.join("public/logo.svg"),
        "<svg xmlns=\"http://www.w3.org/2000/svg\"/>\n",
    )
    .unwrap();
    std::fs::write(
        project.join("public/spacepress-styles/.spacepress-immutable.json"),
        r#"{"version":1,"files":["assets/app-a1b2c3d4.css"]}"#,
    )
    .unwrap();
    std::fs::write(
        project.join("public/spacepress-styles/assets/app-a1b2c3d4.css"),
        style_body,
    )
    .unwrap();
    std::fs::write(
        project.join("public/spacepress-styles/assets/app.css"),
        unhashed_style_body,
    )
    .unwrap();
    std::fs::write(
        project.join("public/spacepress-styles/assets/app-default2.css"),
        default2_style_body,
    )
    .unwrap();
    std::fs::write(
        project.join("public/spacepress-styles/assets/child/app-a1b2c3d4.css"),
        descendant_style_body,
    )
    .unwrap();
    std::fs::write(
        project.join("public/spacepress-styles/assets/public/spacepress-styles/assets/app-a1b2c3d4.css"),
        nested_public_style_body,
    )
    .unwrap();
    std::fs::write(
        project.join("public/spacepress-styles/custom/app-a1b2c3d4.css"),
        sibling_style_body,
    )
    .unwrap();
    std::fs::write(
        project.join("public/spacepress-assets/.spacepress-immutable.json"),
        r#"{"version":1,"files":["assets/main-Bx7kP9_2.js"]}"#,
    )
    .unwrap();
    std::fs::write(
        project.join("public/spacepress-assets/assets/main-Bx7kP9_2.js"),
        asset_body,
    )
    .unwrap();
    std::fs::write(
        project.join("public/spacepress-assets/assets/my-custom-component.js"),
        unhashed_asset_body,
    )
    .unwrap();
    std::fs::write(
        project.join("public/spacepress-assets/assets/ui-mobilev2.js"),
        mobilev2_asset_body,
    )
    .unwrap();
    std::fs::write(
        project.join("public/spacepress-islands/.spacepress-immutable.json"),
        r#"{"version":1,"files":["assets/counter-Bx7kP9_2.js"]}"#,
    )
    .unwrap();
    std::fs::write(
        project.join("public/spacepress-islands/assets/counter-Bx7kP9_2.js"),
        island_body,
    )
    .unwrap();
    std::fs::write(
        project.join("public/typedpress-styles/.spacepress-immutable.json"),
        r#"{"version":1,"files":["assets/theme-7890abcd.css"]}"#,
    )
    .unwrap();
    std::fs::write(
        project.join("public/typedpress-styles/assets/theme-7890abcd.css"),
        typed_style_body,
    )
    .unwrap();

    build(project);
    let built_public = project.join("sp/dist/wp-content/plugins/spacepress-app-legacyassets/public");
    for (dir, expected_pattern) in [
        (
            "spacepress-styles/assets",
            r#"<If "%{REQUEST_FILENAME} =~ m#/public/spacepress-styles/assets/(?:app-a1b2c3d4\.css)$# && !(%{REQUEST_FILENAME} =~ m#/public/spacepress-styles/assets/.+/#)">"#,
        ),
        (
            "spacepress-assets/assets",
            r#"<If "%{REQUEST_FILENAME} =~ m#/public/spacepress-assets/assets/(?:main-Bx7kP9_2\.js)$# && !(%{REQUEST_FILENAME} =~ m#/public/spacepress-assets/assets/.+/#)">"#,
        ),
        (
            "spacepress-islands/assets",
            r#"<If "%{REQUEST_FILENAME} =~ m#/public/spacepress-islands/assets/(?:counter-Bx7kP9_2\.js)$# && !(%{REQUEST_FILENAME} =~ m#/public/spacepress-islands/assets/.+/#)">"#,
        ),
        (
            "typedpress-styles/assets",
            r#"<If "%{REQUEST_FILENAME} =~ m#/public/typedpress-styles/assets/(?:theme-7890abcd\.css)$# && !(%{REQUEST_FILENAME} =~ m#/public/typedpress-styles/assets/.+/#)">"#,
        ),
    ] {
        let htaccess = std::fs::read_to_string(built_public.join(dir).join(".htaccess")).unwrap();
        assert!(
            htaccess.contains(expected_pattern) && htaccess.contains("public, max-age=31536000, immutable"),
            "expected directory-scoped <If> immutable cache header in public/{dir}/.htaccess: {htaccess}"
        );
    }
    assert!(
        !built_public
            .join("spacepress-styles/.spacepress-immutable.json")
            .exists(),
        ".spacepress-immutable.json must not be shipped publicly"
    );
    assert!(
        !built_public.join("spacepress-styles/custom/.htaccess").exists(),
        "sibling directory with unrecorded same-named file must not get immutable .htaccess"
    );
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/public_generated_fallback.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(
        seen["initial"],
        serde_json::json!({
            "logoSymlinked": true,
            "stylesSymlinked": false,
            "assetsSymlinked": false,
            "typedStylesSymlinked": false,
            "stylesDirExists": false,
            "assetsDirExists": false,
            "typedStylesDirExists": false,
            "policyPresent": true,
            "recordedLinks": ["logo.svg"],
        })
    );
    assert_eq!(
        seen["plantedBeforeUpgrade"],
        serde_json::json!({
            "stylesSymlinked": true,
            "assetsSymlinked": true,
            "typedStylesSymlinked": true,
        })
    );
    assert_eq!(
        seen["afterRuntimeUpgrade"],
        serde_json::json!({
            "homeStatus": 200,
            "stylesRemoved": true,
            "assetsRemoved": true,
            "typedStylesRemoved": true,
            "stylesDirRemoved": true,
            "assetsDirRemoved": true,
            "typedStylesDirRemoved": true,
            "logoStillSymlinked": true,
            "policyRestored": true,
            "recordedLinks": ["logo.svg"],
        })
    );
    assert_eq!(
        seen["fallback"],
        serde_json::json!({
            "style": {
                "status": 200,
                "type": "text/css; charset=utf-8",
                "body": style_body,
                "cache": "public, max-age=31536000, immutable",
                "nosniff": "nosniff",
                "cors": "*",
                "hasEtag": true,
            },
            "unhashedStyle": {
                "status": 200,
                "type": "text/css; charset=utf-8",
                "body": unhashed_style_body,
                "cache": "public, max-age=300",
                "nosniff": "nosniff",
            },
            "default2Style": {
                "status": 200,
                "type": "text/css; charset=utf-8",
                "body": default2_style_body,
                "cache": "public, max-age=300",
                "nosniff": "nosniff",
            },
            "descendantStyle": {
                "status": 200,
                "type": "text/css; charset=utf-8",
                "body": descendant_style_body,
                "cache": "public, max-age=300",
                "nosniff": "nosniff",
            },
            "nestedPublicStyle": {
                "status": 200,
                "type": "text/css; charset=utf-8",
                "body": nested_public_style_body,
                "cache": "public, max-age=300",
                "nosniff": "nosniff",
            },
            "siblingStyle": {
                "status": 200,
                "type": "text/css; charset=utf-8",
                "body": sibling_style_body,
                "cache": "public, max-age=300",
                "nosniff": "nosniff",
            },
            "asset": {
                "status": 200,
                "type": "text/javascript; charset=utf-8",
                "body": asset_body,
                "cache": "public, max-age=31536000, immutable",
                "nosniff": "nosniff",
            },
            "unhashedAsset": {
                "status": 200,
                "type": "text/javascript; charset=utf-8",
                "body": unhashed_asset_body,
                "cache": "public, max-age=300",
                "nosniff": "nosniff",
            },
            "mobilev2Asset": {
                "status": 200,
                "type": "text/javascript; charset=utf-8",
                "body": mobilev2_asset_body,
                "cache": "public, max-age=300",
                "nosniff": "nosniff",
            },
            "island": {
                "status": 200,
                "type": "text/javascript; charset=utf-8",
                "body": island_body,
                "cache": "public, max-age=31536000, immutable",
                "nosniff": "nosniff",
            },
            "typedStyle": {
                "status": 200,
                "type": "text/css; charset=utf-8",
                "body": typed_style_body,
                "cache": "public, max-age=31536000, immutable",
                "nosniff": "nosniff",
            },
            "htaccessMatches": {
                "/public/spacepress-styles/assets/app-a1b2c3d4.css": true,
                "/public/spacepress-styles/assets/child/app-a1b2c3d4.css": false,
                "/public/spacepress-styles/assets/public/spacepress-styles/assets/app-a1b2c3d4.css": false,
                "/public/spacepress-styles/assets/app.css": false,
                "/public/spacepress-styles/assets/app-default2.css": false,
                "/public/spacepress-styles/assets/ui-mobilev2.js": false,
                "/public/spacepress-styles/assets/my-custom-component.js": false,
                "/public/spacepress-styles/assets/app-a1b2c3d4.css.map": false,
            },
            "head": {
                "status": 200,
                "body": "",
                "length": style_body.len().to_string(),
            },
            "notModified": 304,
            "missingIsCss": false,
            "missingBody": true,
        })
    );
}

#[test]
fn app_router_feed_reservation_depends_on_native_posts() {
    let write_project = |files: &[(&str, &str)]| {
        let dir = tempfile::tempdir().unwrap();
        write_files(dir.path(), files);
        dir
    };

    // Custom collections only: sp/app/feed/route.ts and sp/app/feed/page.tsx are both allowed,
    // and app.reserved omits "feed" while keeping genuine WordPress/SpacePress boundaries.
    let custom_route = write_project(&[
        (
            "spacepress.config.ts",
            r#"import { collection, defineConfig, f } from "spacepress";
export const notes = collection({ title: f.text() });
export default defineConfig({ name: "customfeed", admin: false });"#,
        ),
        (
            "sp/app/page.tsx",
            r#"export default function Home() { return <main>Home</main>; }"#,
        ),
        (
            "sp/app/feed/route.ts",
            r#"export const access = "anyone";
export async function GET() {
  return { status: 200, headers: { "Content-Type": "application/rss+xml" }, body: "<rss/>" };
}"#,
        ),
    ]);
    build(custom_route.path());
    let schema = schema_json(
        &custom_route
            .path()
            .join("sp/dist/wp-content/plugins/spacepress-app-customfeed/sp/app/schema.php"),
    );
    let reserved: Vec<&str> = schema["app"]["reserved"]
        .as_array()
        .unwrap()
        .iter()
        .map(|v| v.as_str().unwrap())
        .collect();
    assert!(!reserved.contains(&"feed"), "{reserved:?}");
    for boundary in [
        "wp-admin",
        "wp-json",
        "wp-login.php",
        "identity",
        "wp-content",
        "wp-includes",
    ] {
        assert!(reserved.contains(&boundary), "missing {boundary} in {reserved:?}");
    }

    let custom_page = write_project(&[
        (
            "spacepress.config.ts",
            r#"import { collection, defineConfig, f } from "spacepress";
export const notes = collection({ title: f.text() });
export default defineConfig({ name: "customfeedpage", admin: false });"#,
        ),
        (
            "sp/app/feed/page.tsx",
            r#"export default function FeedPage() { return <main>Custom feed page</main>; }"#,
        ),
    ]);
    build(custom_page.path());

    // Explicit native posts (`extend("posts", ...)`): sp/app/feed/route.ts is rejected.
    let native_explicit = write_project(&[
        (
            "spacepress.config.ts",
            r#"import { defineConfig, extend } from "spacepress";
export const posts = extend("posts", {});
export default defineConfig({ name: "nativefeed", admin: false });"#,
        ),
        (
            "sp/app/feed/route.ts",
            r#"export const access = "anyone";
export async function GET() { return { status: 200, body: "<rss/>" }; }"#,
        ),
    ]);
    let out = first().arg("build").arg(native_explicit.path()).output().unwrap();
    assert!(
        !out.status.success(),
        "expected sp/app/feed/route.ts to fail with native posts"
    );
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert!(
        stderr.contains("would shadow /feed") && stderr.contains("native posts"),
        "{stderr}"
    );

    // Implicit native posts (`db.posts` in a page): sp/app/feed/page.tsx is also rejected.
    let native_implicit = write_project(&[
        (
            "spacepress.config.ts",
            r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "implicitfeed", admin: false });"#,
        ),
        (
            "sp/app/page.tsx",
            r#"import { db } from "spacepress/server";
export default async function Home() {
  const { rows } = await db.posts.list({ limit: 5 });
  return <main>{rows.length}</main>;
}"#,
        ),
        (
            "sp/app/feed/page.tsx",
            r#"export default function FeedPage() { return <main>Feed</main>; }"#,
        ),
    ]);
    let out = first().arg("build").arg(native_implicit.path()).output().unwrap();
    assert!(
        !out.status.success(),
        "expected sp/app/feed/page.tsx to fail with implicit db.posts"
    );
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert!(
        stderr.contains("would shadow /feed") && stderr.contains("native posts"),
        "{stderr}"
    );

    // Genuine control boundaries (e.g. wp-admin) stay refused even without native posts.
    let boundary = write_project(&[
        (
            "spacepress.config.ts",
            r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "boundary", admin: false });"#,
        ),
        (
            "sp/app/wp-admin/route.ts",
            r#"export const access = "anyone";
export async function GET() { return { status: 200, body: "nope" }; }"#,
        ),
    ]);
    let out = first().arg("build").arg(boundary.path()).output().unwrap();
    assert!(!out.status.success(), "expected sp/app/wp-admin to be refused");
    assert!(
        String::from_utf8_lossy(&out.stderr).contains("would shadow /wp-admin"),
        "{}",
        String::from_utf8_lossy(&out.stderr)
    );
}

#[test]
fn app_router_head_hygiene_and_custom_feed_on_wordpress() {
    let run_case = |files: &[(&str, &str)]| -> serde_json::Value {
        let project = tempfile::tempdir().unwrap();
        write_files(project.path(), files);
        build(project.path());
        let out = Command::new("php")
            .args(["-d", "memory_limit=512M"])
            .arg(root().join("tests/php/app_router.php"))
            .arg(project.path().join("sp/dist/wp-content"))
            .arg("head-hygiene")
            .env("SP_WP_THEMES", "1")
            .output()
            .unwrap();
        assert!(
            out.status.success(),
            "{}{}",
            String::from_utf8_lossy(&out.stdout),
            String::from_utf8_lossy(&out.stderr)
        );
        serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)))
    };

    // 1. Custom collections only (no native posts, no comments) + custom sp/app/feed/route.ts.
    let custom_route = run_case(&[
        (
            "spacepress.config.ts",
            r#"import { collection, defineConfig, f } from "spacepress";
export const notes = collection({ title: f.text() });
export default defineConfig({ name: "headcustom", admin: false });"#,
        ),
        (
            "sp/app/page.tsx",
            r#"export default function Home() { return <main><h1>Custom Home</h1></main>; }"#,
        ),
        (
            "sp/app/feed/route.ts",
            r#"export const access = "anyone";
export async function GET() {
  return {
    status: 200,
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
    body: "<rss><channel><title>Custom Notes Feed</title></channel></rss>",
  };
}"#,
        ),
    ]);
    assert_eq!(custom_route["homeStatus"], 200, "{custom_route}");
    assert_eq!(custom_route["rssHrefs"], serde_json::json!([]), "{custom_route}");
    assert_eq!(custom_route["hasRsd"], false, "{custom_route}");
    assert_eq!(custom_route["hasShortlink"], false, "{custom_route}");
    assert_eq!(custom_route["feedSlash"]["status"], 200, "{custom_route}");
    assert_eq!(
        custom_route["feedSlash"]["body"], "<rss><channel><title>Custom Notes Feed</title></channel></rss>",
        "{custom_route}"
    );
    assert_eq!(custom_route["feedBare"]["status"], 200, "{custom_route}");
    assert_eq!(
        custom_route["feedBare"]["body"], "<rss><channel><title>Custom Notes Feed</title></channel></rss>",
        "{custom_route}"
    );

    // 1b. A discovered `.ico` favicon is the 32x32 browser icon only: no touch icon or tile image.
    let favicon = run_case(&[
        (
            "spacepress.config.ts",
            r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "headfavicon", admin: false });"#,
        ),
        (
            "sp/app/page.tsx",
            r#"export default function Home() { return <main><h1>Home</h1></main>; }"#,
        ),
        ("public/favicon.ico", "ico"),
    ]);
    assert_eq!(favicon["homeStatus"], 200, "{favicon}");
    let icons = favicon["icons"].as_array().unwrap();
    assert_eq!(icons.len(), 1, "{favicon}");
    let icon = icons[0].as_str().unwrap();
    assert!(
        icon.starts_with("icon /") && icon.contains("/meta-favicon-") && icon.ends_with(".ico 32x32"),
        "{favicon}"
    );
    assert_eq!(favicon["tileImage"], false, "{favicon}");

    // 1c. A layout that declares its icons prints only its own, not the site icon too.
    let declared_icons = run_case(&[
        (
            "spacepress.config.ts",
            r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "headicons", admin: false });"#,
        ),
        (
            "sp/app/layout.tsx",
            r#"import type { LayoutProps } from "spacepress/app";
export const metadata = { links: [
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
] };
export default function Layout({ children }: LayoutProps) { return <main>{children}</main>; }"#,
        ),
        (
            "sp/app/page.tsx",
            r#"export default function Home() { return <h1>Home</h1>; }"#,
        ),
        ("public/favicon.ico", "ico"),
    ]);
    assert_eq!(declared_icons["homeStatus"], 200, "{declared_icons}");
    assert_eq!(
        declared_icons["icons"],
        serde_json::json!([
            "icon /favicon.svg any",
            "apple-touch-icon /apple-touch-icon.png 180x180"
        ]),
        "{declared_icons}"
    );
    assert_eq!(declared_icons["tileImage"], false, "{declared_icons}");

    // 1d. The error page under that layout fails too: the generic document has no icon links of
    // its own, so WordPress's site icon comes back.
    let failed_icons = run_case(&[
        (
            "spacepress.config.ts",
            r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "headiconsfailed", admin: false });"#,
        ),
        (
            "sp/app/layout.tsx",
            r#"import type { LayoutProps } from "spacepress/app";
export const metadata = { links: [{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" }] };
export default function Layout({ children }: LayoutProps) { return <main>{children}</main>; }"#,
        ),
        (
            "sp/app/page.tsx",
            r#"export default function Home(): never { throw new Error("Page failed"); }"#,
        ),
        (
            "sp/app/error.tsx",
            r#"export default function Failed(): never { throw new Error("Custom error failed"); }"#,
        ),
        ("public/favicon.ico", "ico"),
    ]);
    assert_eq!(failed_icons["homeStatus"], 500, "{failed_icons}");
    assert_eq!(failed_icons["genericError"], true, "{failed_icons}");
    let icons = failed_icons["icons"].as_array().unwrap();
    assert_eq!(icons.len(), 1, "{failed_icons}");
    assert!(icons[0].as_str().unwrap().contains("/meta-favicon-"), "{failed_icons}");

    // 2. Custom collections only + custom sp/app/feed/page.tsx.
    let custom_page = run_case(&[
        (
            "spacepress.config.ts",
            r#"import { collection, defineConfig, f } from "spacepress";
export const notes = collection({ title: f.text() });
export default defineConfig({ name: "headfeedpage", admin: false });"#,
        ),
        (
            "sp/app/page.tsx",
            r#"export default function Home() { return <main><h1>Home</h1></main>; }"#,
        ),
        (
            "sp/app/feed/page.tsx",
            r#"export default function FeedPage() { return <main><h1>Author Feed Page</h1></main>; }"#,
        ),
    ]);
    assert_eq!(custom_page["homeStatus"], 200, "{custom_page}");
    assert_eq!(custom_page["rssHrefs"], serde_json::json!([]), "{custom_page}");
    assert_eq!(custom_page["feedSlash"]["status"], 200, "{custom_page}");
    assert!(
        custom_page["feedSlash"]["body"]
            .as_str()
            .unwrap()
            .contains("Author Feed Page"),
        "{custom_page}"
    );

    // 3. Native posts with comments disabled: emits /feed/ and NO /comments/feed/.
    let posts_no_comments = run_case(&[
        (
            "spacepress.config.ts",
            r#"import { defineConfig, extend } from "spacepress";
export const posts = extend("posts", { comments: false });
export default defineConfig({ name: "headposts", admin: false });"#,
        ),
        (
            "sp/app/page.tsx",
            r#"import "./fonts.css";
export const metadata = { links: [{ rel: "alternate", href: "/fr/", hreflang: "fr" }] };
export default function Home() { return <main><h1>Blog</h1></main>; }"#,
        ),
        (
            "sp/app/fonts.css",
            r#"@font-face { font-family: Text; src: url(./latin.woff2); unicode-range: U+0000-00FF }
@font-face { font-family: Text; src: url(./extended.woff2); unicode-range: U+0100-024F }
@font-face { font-family: Code; src: url(./mono.woff2) }"#,
        ),
        ("sp/app/latin.woff2", "latin"),
        ("sp/app/extended.woff2", "extended"),
        ("sp/app/mono.woff2", "mono"),
    ]);
    assert_eq!(posts_no_comments["homeStatus"], 200, "{posts_no_comments}");
    assert_eq!(
        posts_no_comments["rssHrefs"],
        serde_json::json!(["/feed/"]),
        "{posts_no_comments}"
    );
    // Let CSS select the applicable face and Unicode subset.
    assert_eq!(
        posts_no_comments["fontHrefs"],
        serde_json::json!([]),
        "{posts_no_comments}"
    );
    assert_eq!(posts_no_comments["hasRsd"], false, "{posts_no_comments}");
    assert_eq!(posts_no_comments["hasShortlink"], false, "{posts_no_comments}");

    // 4. Native posts with comments enabled: emits both /feed/ and /comments/feed/.
    let posts_with_comments = run_case(&[
        (
            "spacepress.config.ts",
            r#"import { defineConfig, extend } from "spacepress";
export const posts = extend("posts", { comments: true });
export default defineConfig({ name: "headpostscomments", admin: false });"#,
        ),
        (
            "sp/app/page.tsx",
            r#"export default function Home() { return <main><h1>Blog With Comments</h1></main>; }"#,
        ),
    ]);
    assert_eq!(posts_with_comments["homeStatus"], 200, "{posts_with_comments}");
    assert_eq!(
        posts_with_comments["rssHrefs"],
        serde_json::json!(["/feed/", "/comments/feed/"]),
        "{posts_with_comments}"
    );
    assert_eq!(posts_with_comments["hasRsd"], false, "{posts_with_comments}");
    assert_eq!(posts_with_comments["hasShortlink"], false, "{posts_with_comments}");

    // 5. Explicit layout hints replace the automatic posts feed and font, leaving comments and feed URLs alone.
    let declared = run_case(&[
        (
            "spacepress.config.ts",
            r#"import { defineConfig, extend } from "spacepress";
export const posts = extend("posts", { comments: true });
export default defineConfig({ name: "headdeclared", admin: false });"#,
        ),
        (
            "sp/app/layout.tsx",
            r#"import type { LayoutProps } from "spacepress/app";
import "./fonts.css";
export const metadata = { links: [
  { rel: "alternate", href: "/news.xml", type: "application/rss+xml" },
  { rel: "preload", as: "font", href: "/brand.woff2", type: "font/woff2", crossorigin: "" },
] };
export default function Layout({ children }: LayoutProps) { return <main>{children}</main>; }"#,
        ),
        (
            "sp/app/fonts.css",
            "@font-face { font-family: Code; src: url(./mono.woff2) }",
        ),
        ("sp/app/mono.woff2", "mono"),
        (
            "sp/app/page.tsx",
            "export default function Home() { return <h1>News</h1>; }",
        ),
    ]);
    assert_eq!(declared["homeStatus"], 200, "{declared}");
    assert_eq!(declared["fontHrefs"], serde_json::json!(["/brand.woff2"]), "{declared}");
    let mut feeds = declared["rssHrefs"]
        .as_array()
        .unwrap()
        .iter()
        .map(|v| v.as_str().unwrap())
        .collect::<Vec<_>>();
    feeds.sort_unstable();
    assert_eq!(feeds, ["/comments/feed/", "/news.xml"], "{declared}");
    assert_eq!(declared["feedSlash"]["status"], 200, "{declared}");

    // The error template throws after contributing a different font. Only the generic
    // document's posts feed and the original route's font should reach the browser.
    let retry = run_case(&[
        (
            "spacepress.config.ts",
            r#"import { defineConfig, extend } from "spacepress";
export const posts = extend("posts", { comments: false });
export default defineConfig({ name: "headretry", admin: false });"#,
        ),
        (
            "sp/app/page.tsx",
            r#"import "./fonts.css";
export default function Home(): never { throw new Error("Page failed"); }"#,
        ),
        (
            "sp/app/fonts.css",
            "@font-face { font-family: Text; src: url(./text.woff2) }",
        ),
        ("sp/app/text.woff2", "text"),
        (
            "sp/app/error.tsx",
            r#"export const metadata = { links: [
  { rel: "alternate", href: "/error.xml", type: "application/rss+xml" },
  { rel: "preload", as: "font", href: "/abandoned.woff2", type: "font/woff2", crossorigin: "" },
] };
export default function Failed(): never { throw new Error("Custom error failed"); }"#,
        ),
    ]);
    assert_eq!(retry["homeStatus"], 500, "{retry}");
    assert_eq!(retry["genericError"], true, "{retry}");
    assert_eq!(retry["rssHrefs"], serde_json::json!(["/feed/"]), "{retry}");
    let fonts = retry["fontHrefs"].as_array().unwrap();
    assert_eq!(fonts.len(), 1, "{retry}");
    assert!(fonts[0].as_str().unwrap().ends_with(".woff2"), "{retry}");
    assert!(!fonts[0].as_str().unwrap().ends_with("abandoned.woff2"), "{retry}");

    // `preload: true` bundled faces: preloaded on every app page, replacing the inferred font,
    // beside a page's own font links, and kept when a failed error template is discarded.
    let chosen = run_case(&[
        (
            "spacepress.config.ts",
            r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "headchosen", admin: false, style: { fonts: {
  sans: "Brand, sans-serif",
  bundle: [
    { family: "Brand", src: "./fonts/brand.woff2", weight: 400, preload: true },
    { family: "Brand", src: "./fonts/brand-bold.woff2", weight: 700 },
  ],
} } });"#,
        ),
        ("fonts/brand.woff2", "brand regular"),
        ("fonts/brand-bold.woff2", "brand bold"),
        (
            "sp/app/layout.tsx",
            r#"import type { LayoutProps } from "spacepress/app";
import "./fonts.css";
export const metadata = { links: [{ rel: "preload", as: "font", href: "/hero.woff2", type: "font/woff2", crossorigin: "" }] };
export default function Layout({ children }: LayoutProps) { return <main>{children}</main>; }"#,
        ),
        // One font file in the page's styles: inferred without a bundled preload.
        (
            "sp/app/fonts.css",
            "@font-face { font-family: Code; src: url(./mono.woff2) }",
        ),
        ("sp/app/mono.woff2", "mono"),
        (
            "sp/app/page.tsx",
            "export default function Home() { return <h1>Chosen</h1>; }",
        ),
    ]);
    assert_eq!(chosen["homeStatus"], 200, "{chosen}");
    let hrefs: Vec<&str> = chosen["fontHrefs"]
        .as_array()
        .unwrap()
        .iter()
        .map(|v| v.as_str().unwrap())
        .collect();
    assert_eq!(hrefs.len(), 2, "{chosen}");
    assert!(
        hrefs[0].contains("/sp/app/assets/font-brand-") && hrefs[0].ends_with(".woff2"),
        "the bundled face prints first: {chosen}"
    );
    assert_eq!(hrefs[1], "/hero.woff2", "{chosen}");

    let chosen_retry = run_case(&[
        (
            "spacepress.config.ts",
            r#"import { defineConfig, extend } from "spacepress";
export const posts = extend("posts", { comments: false });
export default defineConfig({ name: "headchosenretry", admin: false, style: { fonts: {
  bundle: [{ family: "Brand", src: "./fonts/brand.woff2", preload: true }],
} } });"#,
        ),
        ("fonts/brand.woff2", "brand regular"),
        (
            "sp/app/page.tsx",
            r#"import "./fonts.css";
export default function Home(): never { throw new Error("Page failed"); }"#,
        ),
        (
            "sp/app/fonts.css",
            "@font-face { font-family: Text; src: url(./text.woff2) }",
        ),
        ("sp/app/text.woff2", "text"),
        (
            "sp/app/error.tsx",
            r#"export default function Failed(): never { throw new Error("Custom error failed"); }"#,
        ),
    ]);
    assert_eq!(chosen_retry["homeStatus"], 500, "{chosen_retry}");
    assert_eq!(chosen_retry["genericError"], true, "{chosen_retry}");
    let fonts = chosen_retry["fontHrefs"].as_array().unwrap();
    assert_eq!(fonts.len(), 1, "only the bundled face, no inferred one: {chosen_retry}");
    assert!(fonts[0].as_str().unwrap().contains("/font-brand-"), "{chosen_retry}");
}

#[test]
fn edit_static_tsx_in_gutenberg_and_serve_the_saved_page() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path();
    for (name, source) in [
        (
            "spacepress.config.ts",
            r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "workshop" });
"#,
        ),
        (
            "sp/app/layout.tsx",
            r#"import type { LayoutProps } from "spacepress/app";
import "./site.css";
export default function Layout({children}: LayoutProps) {
  return <div className="workshop"><header>Northbank Print Studio</header>{children}</div>;
}
"#,
        ),
        (
            "sp/app/page.tsx",
            r#"export const editable = true;
const workshops = [{ title: "Screen printing" }, { title: "Letterpress" }];
export default function Home() {
  return <main>
    <h1>Open studio</h1>
    <p>Drop in on Saturdays to print a poster or bind a book.</p>
    <ul>{workshops.map((item) => <li>{item.title}</li>)}</ul>
    <a href="/studio">See studio hours</a>
    <small>{["Open", "every", "week"].join(" ")}</small>
  </main>;
}
"#,
        ),
        (
            "sp/app/code/page.tsx",
            r#"export default function Code() { return <main><h1>{["Set", "in", "code"].join(" ")}</h1></main>; }"#,
        ),
        (
            "sp/app/studio/hours/page.tsx",
            r#"export const editable = true; export default function Hours() { return <main><h1>Studio hours</h1></main>; }"#,
        ),
        (
            "sp/app/site.css",
            r#".workshop { max-width: 760px; margin: auto; padding: 48px; color: #172343; font: 20px/1.5 system-ui; }
.workshop header { font-size: 24px; font-weight: 700; border-bottom: 3px solid currentColor; padding-bottom: 16px; }
.workshop h1 { font: 600 72px/1.1 Georgia; margin: 48px 0 24px; color: #2243b4; letter-spacing: -3px; }
.workshop ul { list-style: none; padding: 0; margin: 32px 0; }
.workshop li { padding: 14px 0; border-top: 1px solid #c0c6d6; }
.workshop a { color: #2243b4; font-weight: 600; }
"#,
        ),
        ("dev-bar.php", "<?php define( 'SP_DEV_BAR', true );"),
    ] {
        let path = project.join(name);
        std::fs::create_dir_all(path.parent().unwrap()).unwrap();
        std::fs::write(path, source).unwrap();
    }
    build(project);
    let mut server = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/serve_built.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .env("SP_SERVE_MU", project.join("dev-bar.php"))
        .stdout(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    let mut line = String::new();
    std::io::BufRead::read_line(&mut std::io::BufReader::new(server.stdout.take().unwrap()), &mut line).unwrap();
    let site: serde_json::Value = serde_json::from_str(&line).unwrap();
    let out = Command::new("node")
        .arg(root().join("tests/differential/client/editor-tsx.mjs"))
        .arg(site["url"].as_str().unwrap())
        .output();
    let _ = Command::new("kill").arg(server.id().to_string()).output();
    let _ = server.wait();
    let out = out.unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
}

#[test]
fn editing_describes_only_the_viewers_canonical_record() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path();
    let files = [
        (
            "spacepress.config.ts",
            r#"import { collection, defineConfig, f, table } from "spacepress";
export const notes = collection({ title: f.text(), slug: f.slug({ source: "title" }).optional() }, {
  title: "title", label: "Notes", access: { read: "anyone", create: "editor", update: "editor" },
});
export const memos = collection({
  title: f.text(), slug: f.slug({ source: "title" }).optional(), body: f.richText().optional(),
  section: f.text(), internal: f.text().optional().access({ read: "admin" }),
}, { title: "title", content: "body", access: { read: "editor", create: "editor", update: "editor" } });
export const restricted = table({ title: f.text() }, { access: { read: ({user}) => user?.role === "admin" } });
export default defineConfig({ name: "journal", admin: false, permalinks: { memos: "/memos/:section/:slug" } });"#,
        ),
        (
            "sp/app/page.tsx",
            r#"import { db } from "spacepress/server";
export default async function Index() { const note = await db.notes.get({ slug: "first" }); return <p>{note?.title}</p>; }"#,
        ),
        (
            "sp/app/studio/page.tsx",
            r#"export const editable = true;
const ICONS: Record<string, { mark: string }> = { Open: { mark: "*" }, Closed: { mark: "-" } };
function Notice({ heading }: { heading: string }) { return <h2>{heading}</h2>; }
function Offer({ kindLabel }: { kindLabel: string }) { return <i>{kindLabel === "sale" ? "On sale" : "Regular"}</i>; }
function Visit({ visitHref, statusLabel }: { visitHref: string; statusLabel: string }) {
  return <a href={visitHref}>{ICONS[statusLabel]!.mark}</a>;
}
export default function Studio() {
  const sessions = ["Print", "Bind"];
  return <main><h1>Studio hours</h1><p>Visit on Saturday</p><a href="/about">About</a>
    <Notice heading="Upcoming classes" /><img src="/poster.png" alt="Class poster" />
    <Visit visitHref="/visit" statusLabel="Open" /><Offer kindLabel="sale" />
    {sessions.map(session => <p>{session}</p>)}
  </main>;
}"#,
        ),
        (
            "sp/app/short/page.tsx",
            r#"import { get_option } from "spacepress/server/wp";
export const editable = true;
function Short({ title, noteLabel }: { title: string; noteLabel: string }) { return <p><i>{title.slice(0, 5)}</i><b>{noteLabel}</b></p>; }
export default function Page() { return <main>{String(get_option("journal_short") || "")}<Short title="A long title" noteLabel="Note" /></main>; }"#,
        ),
        (
            "sp/app/internal/page.tsx",
            r#"export default function Internal() { return <p>Code only</p>; }"#,
        ),
        ("sp/app/about/page.md", "---\nid: company.about\n---\n# About\n"),
        (
            "sp/app/staff/layout.tsx",
            r#"import type { LayoutProps } from "spacepress/app";
export const access = "admin";
export default function Staff({ children }: LayoutProps) { return <article>{children}</article>; }"#,
        ),
        (
            "sp/components/notices.tsx",
            r#"import type { ReactNode } from "spacepress/app";
export const blocks = ["Notice", "Tinted"];
export function Notice({ title, extra, children }: { title: string; extra?: { style: string }; children?: ReactNode }) { return <section><h2>{title}</h2><p>{extra?.style}</p>{children}</section>; }
export function Tinted({ title, backgroundColor }: { title: string; backgroundColor: string }) { return <section><h2>{title}</h2><p>{backgroundColor}</p></section>; }"#,
        ),
        ("sp/app/staff/contact/page.md", "# Contact\n"),
        (
            "sp/app/staff/manual/page.tsx",
            "export default function Manual() { return <p>Staff manual</p>; }",
        ),
        (
            "sp/app/memos/[section]/[slug]/layout.tsx",
            r#"import type { LayoutProps } from "spacepress/app";
export default async function Layout({ children, params, db }: LayoutProps<"memos/[section]/[slug]">) {
  const memo = await db.memos.get({ slug: params.slug });
  const published = await db.memos.get({ slug: params.slug, status: "published" });
  return <article><h1>{memo?.title}</h1><p>{memo?.internal ?? "masked"}</p><p>{published?.title ?? "unlisted"}</p>{children}</article>;
}"#,
        ),
        (
            "sp/app/memos/[section]/[slug]/page.tsx",
            r#"export const canonical = "memos";
export default function Memo() { return <p>Page body</p>; }"#,
        ),
        (
            "sp/app/memos/[section]/new/page.tsx",
            "export default function Reserved() { return <p>Reserved</p>; }",
        ),
        (
            "sp/app/notes/[slug]/page.tsx",
            r#"import { db } from "spacepress/server";
import type { PageProps } from "spacepress/app";
export default async function Note({ params }: PageProps<"notes/[slug]">) {
  const item = await db.notes.get({ slug: params.slug });
  return <p>{item?.title}</p>;
}"#,
        ),
    ];
    write_files(project, &files);
    build(project);
    let out = Command::new("php")
        .arg(root().join("tests/php/editing.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    println!("{}", String::from_utf8_lossy(&out.stdout));
}

#[test]
fn component_text_is_edited_only_where_it_is_shown() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path();
    common::copy_tree(&root().join("tests/fixtures/component-text"), project, &[]);
    build(project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/component_text.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
}

#[test]
fn a_page_review_is_published_whole_or_not_at_all() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path();
    common::copy_tree(&root().join("tests/fixtures/component-text"), project, &[]);
    build(project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/page_reviews.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
}

#[test]
fn managed_cards_follow_the_page_and_track_card_only_reads() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path();
    let files = [
        ("public/cards/custom/image", "static collision"),
        ("public/cards/nested/image/notes.txt", "public notes"),
        (
            "spacepress.config.ts",
            r#"import { defineConfig } from "spacepress";
export default defineConfig({ name: "cardtest", admin: false, meta: { title: "Test" } });"#,
        ),
        (
            "sp/app/notes/[slug]/page.tsx",
            r#"import { notFound, type PageProps } from "spacepress/app";
export default function Page({ params }: PageProps<"notes/[slug]">) {
  if (params.slug === "missing") notFound();
  return <main>{params.slug}</main>;
}"#,
        ),
        (
            "sp/app/notes/page.tsx",
            "export default function Notes() { return <main>Notes</main>; }",
        ),
        (
            "sp/app/notes/notice.ts",
            r#"import { get_option } from "spacepress/server/wp";
export function notice() { return String(get_option("cardtest_notice") || "No notice"); }"#,
        ),
        (
            "sp/app/notes/opengraph-image.tsx",
            r#"import { notice } from "./notice";
import type { ImageProps } from "spacepress/app";
export default function Card({ params, path }: ImageProps<"notes" | "notes/[slug]" | "notes/manual" | "notes/private">) {
  const title = params.slug ?? (path === "/notes/" ? "all" : path);
  return <div style={{width:"100%",height:"100%",fontSize:64}}>{notice()} {title}</div>;
}"#,
        ),
        (
            "sp/app/news/[slug]/page.tsx",
            "export default function Page() { return <main>News</main>; }",
        ),
        (
            "sp/app/news/[slug]/opengraph-image.tsx",
            r#"import type { ImageProps } from "spacepress/app";
export default function Card({ params }: ImageProps<"news/[slug]">) {
  return <div>{params.slug}</div>;
}"#,
        ),
        (
            "sp/app/notes/manual/page.tsx",
            r#"export const metadata = { ogImage: "/custom.png" };
export default function Page() { return <main>Explicit</main>; }"#,
        ),
        (
            "sp/app/notes/private/page.tsx",
            r#"export const access = "subscriber";
export default function Page() { return <main>Members</main>; }"#,
        ),
    ];
    write_files(project, &files);
    build(project);
    let output = Command::new("php")
        .arg(root().join("tests/php/managed_cards.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_TEST_RENDERER", env!("CARGO_BIN_EXE_spacepress-image"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    assert!(
        output.status.success(),
        "{}{}",
        String::from_utf8_lossy(&output.stdout),
        String::from_utf8_lossy(&output.stderr)
    );
}

#[test]
fn document_queries_and_content_components_compile_and_render_on_wordpress() {
    let dir = tempfile::tempdir().unwrap();
    let project = dir.path();
    let files = [
        (
            "spacepress.config.ts",
            r#"import { collection, defineConfig, f } from "spacepress";
export const guides = collection(
  {
    title: f.text(),
    slug: f.slug({ source: "title" }),
    content: f.richText().optional(),
  },
  {
    title: "title",
    content: "content",
    access: { read: "anyone", create: "editor", update: "editor" },
  },
);
export const secrets = collection(
  {
    title: f.text(),
    slug: f.slug({ source: "title" }),
    content: f.richText().optional().access({ read: "editor" }),
  },
  {
    title: "title",
    content: "content",
    access: { read: "anyone", create: "editor", update: "editor" },
  },
);
export default defineConfig({ name: "docsite", admin: false, permalinks: { guides: "/guides/:slug" } });
"#,
        ),
        (
            "sp/components/Faq.tsx",
            r#"export const blocks = ["Faq", "DefaultedFaq"];
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <dl className="faq-block">
      {items.map((item) => (
        <div>
          <dt>{item.q}</dt>
          <dd>{item.a}</dd>
        </div>
      ))}
    </dl>
  );
}
export function DefaultedFaq({ heading = "Default", items = [] }: { heading?: string; items?: { q: string; a: string }[] } = {}) {
  return (
    <section className="defaulted-faq">
      <h4>{heading}</h4>
      <p>{items.length}</p>
    </section>
  );
}
"#,
        ),
        (
            "sp/components/Callout.tsx",
            r#"import type { ReactNode } from "spacepress/app";
export const blocks = ["Callout"];
export function Callout({ type, title, children }: { type: "note" | "warning"; title?: string; children?: ReactNode }) {
  return (
    <aside className={`callout-${type}`}>
      {title ? <strong>{title}</strong> : null}
      <div>{children}</div>
    </aside>
  );
}
"#,
        ),
        (
            "sp/components/CodeCard.tsx",
            r#"import type { CodeComponentProps } from "spacepress/app";
export function CodeCard({ code, language, title, highlight, group }: CodeComponentProps) {
  return (
    <div className="sp-custom-code" data-lang={language} data-title={title ?? ""} data-highlight={highlight ?? ""} data-group={group ?? ""}>
      <button type="button" className="copy-button" aria-label="Copy">
        <svg viewBox="0 0 16 16" width="16" height="16"><path d="M2 2h12v12H2z" /></svg>
      </button>
      <span className="raw-marker">[sp_e2e_sc] "straight" -- 'raw'</span>
      <pre><code>{code}</code></pre>
    </div>
  );
}
"#,
        ),
        (
            "sp/app/guides/[slug]/page.tsx",
            r#"import {
  Content,
  Html,
  blocks,
  footnotes,
  notFound,
  type PageProps,
  type AccordionBlock,
  type CodeBlock,
  type ParsedBlock,
  type Footnote,
} from "spacepress/app";
import * as FaqModule from "../../../components/Faq";
import { DefaultedFaq } from "../../../components/Faq";
import { Callout } from "../../../components/Callout";
import { CodeCard } from "../../../components/CodeCard";

export const canonical = "guides";

export default async function GuidePage({ params, db }: PageProps<"guides/[slug]">) {
  const guide = await db.guides.get({ slug: params.slug });
  if (!guide) notFound();
  const second = await db.guides.get({ slug: "second" });
  const secret = await db.secrets.get({ slug: "memo" });

  const faqs = blocks(guide, FaqModule.Faq);
  const defaultedFaqs = blocks(guide, DefaultedFaq);
  const callouts = blocks(guide, Callout);
  const accordions: AccordionBlock[] = blocks(guide, "core/accordion");
  const codes: CodeBlock[] = blocks(guide, "core/code");
  const badges: ParsedBlock[] = blocks(guide, "vendor/badge");
  const notes: Footnote[] = footnotes(guide);
  const secretNotes: Footnote[] = footnotes(secret);

  const firstFaq = faqs[0]?.items?.[0];
  const firstDefaulted = defaultedFaqs[0];
  const firstDefaultedItem = firstDefaulted?.items?.[0];
  const firstCallout = callouts[0];
  const firstAcc = accordions[0]?.items?.[0];
  const firstCode = codes[0];
  const firstBadge = badges[0];
  const firstNote = notes[0];

  return (
    <article>
      <section data-section="queries">
        <p data-faq-q={firstFaq?.q ?? ""}>{firstFaq?.a ?? ""}</p>
        <p data-defaulted-heading={firstDefaulted?.heading ?? ""}>{firstDefaultedItem?.a ?? ""}</p>
        <p data-callout-type={firstCallout?.type ?? ""} data-callout-title={firstCallout?.title ?? ""}>
          <Html value={firstCallout?.innerHtml ?? ""} />
        </p>
        <p data-acc-id={firstAcc?.id ?? ""} data-acc-heading={firstAcc?.heading ?? ""}>
          <Html value={firstAcc?.content ?? ""} />
        </p>
        <p data-code-lang={firstCode?.language ?? ""} data-code-title={firstCode?.title ?? ""}>
          {firstCode?.code ?? ""}
        </p>
        <p data-badge-name={firstBadge?.name ?? ""} data-badge-label={String(firstBadge?.attrs?.["label"] ?? "")} />
        <p data-fn-id={firstNote?.id ?? ""}>
          <Html value={firstNote?.content ?? ""} />
        </p>
        <p data-secret-fn-count={String(secretNotes.length)} />
      </section>
      <section data-section="overridden">
        <Content
          value={guide.content}
          components={{
            code: CodeCard,
            accordion: ({ items }) => (
              <div className="mdx-accordion">
                {items.map((it) => (
                  <details id={it.id}>
                    <summary>{it.heading}</summary>
                    <Html value={it.content} />
                  </details>
                ))}
              </div>
            ),
            footnotes: ({ items }) => (
              <footer className="mdx-footnotes">
                <ol>
                  {items.map((fn) => (
                    <li id={`mdx-${fn.id}`}><Html value={fn.content} /></li>
                  ))}
                </ol>
              </footer>
            ),
            quote: ({ html, citation }) => (
              <figure className="mdx-quote" data-cite={citation ?? ""}>
                <Html value={html} />
              </figure>
            ),
            table: ({ html, caption }) => (
              <div className="mdx-table" data-caption={caption ?? ""}>
                <Html value={html} />
              </div>
            ),
            "vendor/badge": ({ name, attrs }) => (
              <span className="mdx-badge" data-block={name}>{String(attrs["label"] ?? "")}</span>
            ),
          }}
        />
      </section>
      <section data-section="cross-post">
        <Content
          value={second?.content}
          components={{
            footnotes: ({ items }) => (
              <ol className="cross-post-fn">
                {items.map((fn) => (
                  <li data-cross-fn={fn.id}><Html value={fn.content} /></li>
                ))}
              </ol>
            ),
          }}
        />
      </section>
      <section data-section="default">
        <Content value={guide.content} />
      </section>
    </article>
  );
}
"#,
        ),
        (
            "sp/app/overview/page.tsx",
            r#"import { Content, Html, type PageProps } from "spacepress/app";

export default async function OverviewPage({ db }: PageProps) {
  const first = await db.guides.get({ slug: "welcome" });
  const second = await db.guides.get({ slug: "second" });
  const secondBody = second?.content ?? "";
  return (
    <main>
      <div data-overview="first">
        <Content
          value={first?.content}
          components={{
            footnotes: ({ items }) => (
              <ol className="ov-first">
                {items.map((fn) => (
                  <li data-ov-fn={fn.id}><Html value={fn.content} /></li>
                ))}
              </ol>
            ),
          }}
        />
      </div>
      <div data-overview="second">
        <Content
          value={secondBody}
          for={second}
          components={{
            footnotes: ({ items }) => (
              <ol className="ov-second">
                {items.map((fn) => (
                  <li data-ov-fn={fn.id}><Html value={fn.content} /></li>
                ))}
              </ol>
            ),
          }}
        />
      </div>
    </main>
  );
}
"#,
        ),
    ];
    write_files(project, &files);

    build(project);

    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/document_blocks_e2e.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value =
        serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)));
    assert_eq!(seen["guide"]["status"], 200, "{seen}");
    let body = seen["guide"]["body"].as_str().unwrap();

    // 1. Typed document queries (`blocks()` with namespace member + defaulted props + `footnotes()` + field access).
    assert!(
        body.contains(r#"data-faq-q="Does blocks() work?">Yes, typed end to end.</p>"#),
        "{body}"
    );
    assert!(
        body.contains(r#"data-defaulted-heading="Quick FAQ">Preserved.</p>"#),
        "{body}"
    );
    assert!(
        body.contains(r#"data-callout-type="warning" data-callout-title="Watch out""#),
        "{body}"
    );
    assert!(body.contains("Check your <strong>config</strong>."), "{body}");
    assert!(
        body.contains(r#"data-acc-id="setup-faq" data-acc-heading="How to start?""#),
        "{body}"
    );
    assert!(body.contains("Run the build command."), "{body}");
    assert!(
        body.contains(r#"data-code-lang="ts" data-code-title="index.ts">export const ready = &quot;[sp_e2e_sc] -- &#x27;ok&#x27;&quot;;</p>"#),
        "{body}"
    );
    assert!(
        body.contains(r#"data-badge-name="vendor/badge" data-badge-label="Beta""#),
        "{body}"
    );
    assert!(
        body.contains(r#"data-fn-id="fn-1">Backed by <strong>WordPress</strong> meta.</p>"#),
        "{body}"
    );
    assert!(
        body.contains(r#"data-secret-fn-count="0""#),
        "secret footnotes must not leak: {body}"
    );
    assert!(
        !body.contains("LEAKED_SECRET_FOOTNOTE"),
        "secret footnote leaked: {body}"
    );

    // 2. Overridden `<Content components={{ ... }} />` section.
    let (_, after_overridden) = body
        .split_once(r#"data-section="overridden">"#)
        .expect("overridden section");
    let (overridden, after_cross) = after_overridden
        .split_once(r#"data-section="cross-post">"#)
        .expect("cross-post section");
    let (cross_post, after_default) = after_cross
        .split_once(r#"data-section="default">"#)
        .expect("default section");

    assert!(overridden.contains("Outside shortcode: SC_EXPANDED"), "{overridden}");
    assert!(
        overridden.contains(
            r#"<div class="sp-custom-code" data-lang="ts" data-title="index.ts" data-highlight="1" data-group="start">"#
        ),
        "{overridden}"
    );
    assert!(
        overridden.contains(r#"<svg viewBox="0 0 16 16" width="16" height="16"><path d="M2 2h12v12H2z"></path></svg>"#),
        "{overridden}"
    );
    assert!(
        overridden.contains(r#"<span class="raw-marker">[sp_e2e_sc] &quot;straight&quot; -- &#x27;raw&#x27;</span>"#),
        "override HTML must not be mutated by do_shortcode or wptexturize: {overridden}"
    );
    assert!(
        overridden
            .contains(r#"<pre><code>export const ready = &quot;[sp_e2e_sc] -- &#x27;ok&#x27;&quot;;</code></pre>"#),
        "{overridden}"
    );
    assert!(
        !overridden.contains("spacepress-code-block"),
        "code override must not double-wrap: {overridden}"
    );
    assert!(
        overridden.contains(r#"<div class="mdx-accordion"><details id="setup-faq"><summary>How to start?</summary>"#),
        "{overridden}"
    );
    assert!(overridden.contains(r#"<footer class="mdx-footnotes"><ol><li id="mdx-fn-1">Backed by <strong>WordPress</strong> meta.</li></ol></footer>"#), "{overridden}");
    assert!(
        overridden.contains(r#"<figure class="mdx-quote" data-cite="Ada Lovelace">"#),
        "{overridden}"
    );
    assert!(
        overridden.contains(r#"<div class="mdx-table" data-caption="Key Metrics">"#),
        "{overridden}"
    );
    assert!(
        overridden.contains(r#"<span class="mdx-badge" data-block="vendor/badge">Beta</span>"#),
        "{overridden}"
    );

    // 3. Cross-post `<Content value={second?.content} />` inside canonical `/guides/welcome/` uses `second`'s footnotes!
    assert!(
        cross_post
            .contains(r#"<ol class="cross-post-fn"><li data-cross-fn="fn-second">Note from second guide.</li></ol>"#),
        "cross-post Content must resolve target post footnotes: {cross_post}"
    );
    assert!(
        !cross_post.contains("fn-1"),
        "must not read main-loop post footnotes: {cross_post}"
    );

    // 4. Subsequent default `<Content value={guide.content} />` has NO leftover overrides and sees `guide`'s restored post context.
    assert!(
        after_default.contains("spacepress-code-block"),
        "default Content should use Code::render: {after_default}"
    );
    assert!(
        !after_default.contains("sp-custom-code"),
        "override must not leak into default Content: {after_default}"
    );
    assert!(
        after_default.contains(r#"id="fn-1""#),
        "restored post context renders guide's footnotes: {after_default}"
    );

    // 5. Non-canonical `/overview/` page (no WP main-loop `$post`): both inferred `value={first?.content}` and explicit `for={second}` work!
    assert_eq!(seen["overview"]["status"], 200, "{seen}");
    let overview = seen["overview"]["body"].as_str().unwrap();
    assert!(
        overview.contains(
            r#"<ol class="ov-first"><li data-ov-fn="fn-1">Backed by <strong>WordPress</strong> meta.</li></ol>"#
        ),
        "non-canonical Content with inferred post ID: {overview}"
    );
    assert!(
        overview.contains(r#"<ol class="ov-second"><li data-ov-fn="fn-second">Note from second guide.</li></ol>"#),
        "non-canonical Content with explicit `for` prop: {overview}"
    );
}

#[test]
fn document_queries_and_content_components_reject_invalid_usage() {
    let dir = tempfile::tempdir().unwrap();
    let base_config = r#"import { collection, defineConfig, f, table } from "spacepress";
export const guides = collection(
  { title: f.text(), slug: f.slug({ source: "title" }), content: f.richText().optional() },
  { title: "title", content: "content", access: { read: "anyone" } },
);
export const tags = collection(
  { name: f.text() },
  { title: "name", access: { read: "anyone" } },
);
export const logs = table(
  { title: f.text(), body: f.richText().optional() },
  { access: { read: "anyone" } },
);
export default defineConfig({ name: "checkdoc", admin: false });
"#;
    let plain_component = r#"export function Plain({ label }: { label: string }) { return <span>{label}</span>; }
export function BadCode({ bogus }: { bogus: number }) { return <span>{bogus}</span>; }
export async function AsyncCode({ code }: { code: string }) { return <pre>{code}</pre>; }
export function GoodCode({ code }: { code: string }) { return <pre>{code}</pre>; }
"#;

    let cases: &[(&str, &str)] = &[
        (
            r#"import { blocks, type PageProps } from "spacepress/app";
import { Plain } from "../components/Plain";
export default async function Page({ db }: PageProps) {
  const g = await db.guides.get({ slug: "x" });
  return <div>{blocks(g, Plain).length}</div>;
}"#,
            "`Plain` isn't registered as a content block",
        ),
        (
            r#"import { blocks, type PageProps } from "spacepress/app";
export default async function Page({ db }: PageProps) {
  const g = await db.guides.get({ slug: "x" });
  return <div>{blocks(g, "accordion").length}</div>;
}"#,
            "`accordion` isn't a valid block name",
        ),
        (
            r#"import { blocks, type PageProps } from "spacepress/app";
export default async function Page({ db }: PageProps) {
  const t = await db.tags.get({ id: 1 });
  return <div>{blocks(t, "core/code").length}</div>;
}"#,
            "`blocks()` takes an item with a richText content field",
        ),
        (
            r#"import { footnotes, type PageProps } from "spacepress/app";
export default async function Page({ db }: PageProps) {
  const t = await db.tags.get({ id: 1 });
  return <div>{footnotes(t).length}</div>;
}"#,
            "`footnotes()` takes an item with a richText content field",
        ),
        (
            r#"import { footnotes, type PageProps } from "spacepress/app";
export default async function Page({ db }: PageProps) {
  const row = await db.logs.get({ id: 1 });
  return <div>{footnotes(row).length}</div>;
}"#,
            "`footnotes()` takes an item with a richText content field",
        ),
        (
            r#"import { Content, type PageProps } from "spacepress/app";
export default async function Page({ db }: PageProps) {
  const row = await db.logs.get({ id: 1 });
  return <Content value={row?.body} for={row} />;
}"#,
            "`<Content for>` takes a post-backed collection item, not custom table `logs`",
        ),
        (
            r#"import { Content, type PageProps } from "spacepress/app";
export default async function Page({ db }: PageProps) {
  const g = await db.guides.get({ slug: "x" });
  const map = {};
  return <Content value={g?.content} components={map} />;
}"#,
            "`<Content components>` must be an object literal",
        ),
        (
            r#"import { Content, type PageProps } from "spacepress/app";
export default async function Page({ db }: PageProps) {
  const g = await db.guides.get({ slug: "x" });
  return <Content value={g?.content} components={{ bogus: () => <div /> }} />;
}"#,
            "`<Content components>` doesn't recognize `bogus`",
        ),
        (
            r#"import { Content, type PageProps } from "spacepress/app";
import { GoodCode } from "../components/Plain";
export default async function Page({ db }: PageProps) {
  const g = await db.guides.get({ slug: "x" });
  return <Content value={g?.content} components={{ code: GoodCode, "core/code": GoodCode }} />;
}"#,
            "`<Content components>` overrides `core/code` more than once",
        ),
        (
            r#"import { Content, type PageProps } from "spacepress/app";
import { AsyncCode } from "../components/Plain";
export default async function Page({ db }: PageProps) {
  const g = await db.guides.get({ slug: "x" });
  return <Content value={g?.content} components={{ code: AsyncCode }} />;
}"#,
            "`<Content components>` renderer for `code` can't be async",
        ),
        (
            r#"import { Content, type PageProps } from "spacepress/app";
import { BadCode } from "../components/Plain";
export default async function Page({ db }: PageProps) {
  const g = await db.guides.get({ slug: "x" });
  return <Content value={g?.content} components={{ code: BadCode }} />;
}"#,
            "bogus",
        ),
        (
            r#"import { Content, type PageProps } from "spacepress/app";
export default async function Page({ db }: PageProps) {
  const g = await db.guides.get({ slug: "x" });
  return <Content value={g?.content} components={{ code: "not-a-fn" }} />;
}"#,
            "expected a function",
        ),
    ];

    for (idx, (page_src, expected)) in cases.iter().enumerate() {
        let case_dir = dir.path().join(format!("case-{idx}"));
        std::fs::create_dir_all(case_dir.join("sp/components")).unwrap();
        std::fs::create_dir_all(case_dir.join("sp/app")).unwrap();
        std::fs::write(case_dir.join("spacepress.config.ts"), base_config).unwrap();
        std::fs::write(case_dir.join("sp/components/Plain.tsx"), plain_component).unwrap();
        std::fs::write(case_dir.join("sp/app/page.tsx"), page_src).unwrap();

        let out = first().arg("check").arg(&case_dir).output().unwrap();
        let stderr = String::from_utf8_lossy(&out.stderr);
        assert_eq!(
            out.status.code(),
            Some(1),
            "case {idx} ({expected}) should fail:\n{stderr}"
        );
        assert!(
            stderr.contains(expected),
            "case {idx}: expected {expected:?} in:\n{stderr}"
        );
    }
}

#[test]
fn content_queries_accept_rows_loaded_with_populated_relations() {
    let dir = tempfile::tempdir().unwrap();
    std::fs::create_dir_all(dir.path().join("sp/components")).unwrap();
    std::fs::create_dir_all(dir.path().join("sp/app")).unwrap();
    std::fs::write(
        dir.path().join("spacepress.config.ts"),
        r#"import { collection, defineConfig, f, table } from "spacepress";
export const people = collection({ name: f.text(), slug: f.slug({ source: "name" }) }, { title: "name" });
export const guides = collection(
  {
    title: f.text(),
    slug: f.slug({ source: "title" }).optional(),
    content: f.richText().optional(),
    authors: f.ref(people).many().optional(),
    factChecked: f.attestation({ by: people, tracks: ["title", "content"] }).optional(),
  },
  { comments: true },
);
export const logs = table({
  title: f.text(),
  author: f.ref(people).optional(),
});
export default defineConfig({ name: "demo" });
"#,
    )
    .unwrap();
    std::fs::write(
        dir.path().join("sp/components/Faq.tsx"),
        r#"export const blocks = ["Faq"];
export function Faq({ question }: { question: string }) {
  return <details><summary>{question}</summary></details>;
}
"#,
    )
    .unwrap();
    std::fs::write(
        dir.path().join("sp/app/page.tsx"),
        r#"import { Comments, Content, blocks, footnotes, headings, type PageProps } from "spacepress/app";
import { Faq } from "../components/Faq";
export default async function Page({ db }: PageProps) {
  const guide = await db.guides.get(
    { slug: "intro" },
    { with: { authors: true, factChecked: true } },
  );
  if (!guide) return <p>Missing</p>;
  return (
    <div>
      {headings(guide).length}
      {blocks(guide, Faq).length}
      {footnotes(guide).length}
      <Content value={guide.content} />
      <Content value={guide.content ?? ""} for={guide} />
      <Comments for={guide} />
    </div>
  );
}
"#,
    )
    .unwrap();

    let out = first().arg("check").arg(dir.path()).output().unwrap();
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert!(
        out.status.success(),
        "expected `spacepress check` to accept with-populated rows in headings/blocks/footnotes/Content/Comments:\n{stderr}"
    );

    // Negative check: custom table loaded via `with:` must STILL be rejected by `<Content for>`.
    let neg_dir = tempfile::tempdir().unwrap();
    std::fs::create_dir_all(neg_dir.path().join("sp/app")).unwrap();
    std::fs::write(
        neg_dir.path().join("spacepress.config.ts"),
        std::fs::read_to_string(dir.path().join("spacepress.config.ts")).unwrap(),
    )
    .unwrap();
    std::fs::write(
        neg_dir.path().join("sp/app/page.tsx"),
        r#"import { Content, type PageProps } from "spacepress/app";
export default async function Page({ db }: PageProps) {
  const row = await db.logs.get({ id: 1 }, { with: { author: true } });
  return <Content value="hi" for={row} />;
}
"#,
    )
    .unwrap();
    let neg_out = first().arg("check").arg(neg_dir.path()).output().unwrap();
    let neg_stderr = String::from_utf8_lossy(&neg_out.stderr);
    assert!(
        !neg_out.status.success() && neg_stderr.contains("custom table `logs`"),
        "expected `<Content for>` to still reject with-populated custom table row:\n{neg_stderr}"
    );
}

#[test]
fn cacheable_redirects_not_found_expires_and_error_layouts() {
    let project = tempfile::tempdir().unwrap();
    let root_dir = project.path();
    let files = [
        (
            "spacepress.config.ts",
            r#"import { collection, defineConfig, f } from "spacepress";
export const items = collection({ title: f.text(), slug: f.slug({ source: "title" }).optional() }, {
  title: "title",
});
export default defineConfig({ name: "cacheredirects", admin: false });"#,
        ),
        (
            "sp/app/layout.tsx",
            r#"import type { LayoutProps } from "spacepress/app";
export default function Root({ children }: LayoutProps) {
  return <div className="root"><span>ROOT-SHELL</span>{children}</div>;
}"#,
        ),
        (
            "sp/app/not-found.tsx",
            r#"export const metadata = { title: "Missing" };
export default function NotFound() {
  return <h1>Custom Not Found</h1>;
}"#,
        ),
        (
            "sp/app/error.tsx",
            r#"export const metadata = { title: "Error" };
export default function Failed() {
  return <h1 className="err">Custom Error Page</h1>;
}"#,
        ),
        (
            "sp/app/page.tsx",
            r#"export default function Home() { return <h1>Home</h1>; }"#,
        ),
        (
            "sp/app/static/page.tsx",
            r#"export const editable = false;
export default function StaticPage() { return <p>Static</p>; }"#,
        ),
        (
            "sp/app/docs/[[...path]]/page.tsx",
            r#"import type { PageProps } from "spacepress/app";
export default function Docs({ params }: PageProps<"docs/[[...path]]">) {
  return <p>Docs: {params.path.join("/")}</p>;
}"#,
        ),
        (
            "sp/app/items/[slug]/page.tsx",
            r#"import { db } from "spacepress/server";
import { notFound, type PageProps } from "spacepress/app";
export default async function Item({ params }: PageProps<"items/[slug]">) {
  const item = await db.items.get({ slug: params.slug });
  if (!item) notFound();
  return <h1>{item.title}</h1>;
}"#,
        ),
        (
            "sp/app/guest/page.tsx",
            r#"export const access = ({ user }) => user === null;
export default function Guest() { return <p>Guest only</p>; }"#,
        ),
        (
            "sp/app/move-301/page.tsx",
            r#"import { redirect } from "spacepress/app";
export default function Move301(): never { redirect("/static/", 301); }"#,
        ),
        (
            "sp/app/move-308/page.tsx",
            r#"import { redirect } from "spacepress/app";
export default function Move308(): never { redirect("/static/", 308); }"#,
        ),
        (
            "sp/app/move-302/page.tsx",
            r#"import { redirect } from "spacepress/app";
export default function Move302(): never { redirect("/static/", 302); }"#,
        ),
        (
            "sp/app/move-307/page.tsx",
            r#"import { redirect } from "spacepress/app";
export default function Move307(): never { redirect("/static/", 307); }"#,
        ),
        (
            "sp/app/move-301-query/page.tsx",
            r#"import { redirect } from "spacepress/app";
export default function Move301Query(): never { redirect("/static/?from=old", 301); }"#,
        ),
        (
            "sp/app/guarded-move-301/page.tsx",
            r#"import { redirect } from "spacepress/app";
export const access = ({ user }) => user === null;
export default function GuardedMove301(): never { redirect("/static/", 301); }"#,
        ),
        (
            "sp/app/guarded-miss/page.tsx",
            r#"import { notFound } from "spacepress/app";
export const access = ({ user }) => user === null;
export default function GuardedMiss(): never { notFound(); }"#,
        ),
        (
            "sp/app/guides/[slug]/layout.tsx",
            r#"import type { LayoutProps } from "spacepress/app";
export default function GuideLayout({ params, children }: LayoutProps<"guides/[slug]">) {
  return <section data-guide={params.slug}><span>GUIDE-LAYOUT:{params.slug.toUpperCase()}</span>{children}</section>;
}"#,
        ),
        (
            "sp/app/guides/[slug]/page.tsx",
            r#"import type { PageProps } from "spacepress/app";
export default function GuidePage({ params }: PageProps<"guides/[slug]">): never {
  throw new Error(`guide ${params.slug} failed`);
}"#,
        ),
        (
            "sp/app/crash-layout/[slug]/layout.tsx",
            r#"import type { LayoutProps } from "spacepress/app";
export default function CrashLayout({ params }: LayoutProps<"crash-layout/[slug]">): never {
  throw new Error(`layout ${params.slug} failed`);
}"#,
        ),
        (
            "sp/app/crash-layout/[slug]/page.tsx",
            r#"export default function CrashPage() { return <p>Unreachable</p>; }"#,
        ),
    ];
    write_files(root_dir, &files);
    build(root_dir);

    let guarded = tempfile::tempdir().unwrap();
    let guarded_dir = guarded.path();
    let files = [
        (
            "spacepress.config.ts",
            r#"import { collection, defineConfig, f } from "spacepress";
export const items = collection({ title: f.text(), slug: f.slug({ source: "title" }).optional() }, {
  title: "title",
});
export default defineConfig({ name: "guardednotfound", admin: false });"#,
        ),
        (
            "sp/app/layout.tsx",
            r#"import type { LayoutProps } from "spacepress/app";
export const access = ({ user }) => user === null;
export default function Root({ children }: LayoutProps) {
  return <div className="guarded-root">{children}</div>;
}"#,
        ),
        (
            "sp/app/not-found.tsx",
            r#"export default function NotFound() {
  return <h1>Guarded Not Found</h1>;
}"#,
        ),
        (
            "sp/app/page.tsx",
            r#"export default function Home() { return <h1>Home</h1>; }"#,
        ),
        (
            "sp/app/items/[slug]/page.tsx",
            r#"import { db } from "spacepress/server";
import { notFound, type PageProps } from "spacepress/app";
export default async function Item({ params }: PageProps<"items/[slug]">) {
  const item = await db.items.get({ slug: params.slug });
  if (!item) notFound();
  return <h1>{item.title}</h1>;
}"#,
        ),
    ];
    write_files(guarded_dir, &files);
    build(guarded_dir);

    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/cache_redirects_and_errors.php"))
        .arg(root_dir.join("sp/dist/wp-content"))
        .arg(guarded_dir.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .env_remove("SP_APP_STALE_WHILE_REVALIDATE")
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value =
        serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)));
    let base = seen["base"].as_str().unwrap();
    let shared = "public, max-age=0, stale-while-revalidate=60, s-maxage=300, must-revalidate";
    let not_found_shared = "public, max-age=0, s-maxage=60, must-revalidate";
    let private = "private, no-store, max-age=0";
    // A response no cache keeps: private to the browser, past the edge, and cancelled for Batcache.
    let private_entry = |entry: &serde_json::Value, key: &str, status: u64| {
        assert_eq!(entry["status"], status, "{key}: {entry}");
        assert_eq!(entry["cache"], private, "{key}: {entry}");
        assert_eq!(entry["edge"], "no-cache", "{key}: {entry}");
        assert_eq!(entry["batcache"], "cancel", "{key}: {entry}");
    };

    // 1. Canonical trailing-slash 301s
    assert_eq!(
        seen["canonical"]["immutable"],
        serde_json::json!({
            "status": 301, "cache": shared, "edge": "cache", "expires": null,
            "location": format!("{base}/static/"), "batcache": "cancel"
        })
    );
    assert_eq!(
        seen["canonical"]["dynamic"],
        serde_json::json!({
            "status": 301, "cache": shared, "edge": "cache", "expires": null,
            "location": format!("{base}/docs/getting-started/"), "batcache": "cancel"
        })
    );
    for (key, target) in [
        ("immutable_utm", format!("{base}/static/?utm_source=x")),
        ("dynamic_utm", format!("{base}/docs/getting-started/?utm_source=x")),
        ("dynamic_query", format!("{base}/docs/getting-started/?ref=1")),
        ("dynamic_editor", format!("{base}/docs/getting-started/")),
        ("dynamic_cookie", format!("{base}/docs/getting-started/")),
        ("guarded_anon", format!("{base}/guest/")),
        ("db_item", format!("{base}/items/published-item/")),
        ("filtered_query", format!("{base}/static/?filtered=1")),
    ] {
        let entry = &seen["canonical"][key];
        private_entry(entry, key, 301);
        assert_eq!(entry["location"], target, "{key}: {entry}");
    }
    assert_eq!(
        seen["canonical"]["filtered_302"],
        serde_json::json!({
            "status": 302, "cache": private, "edge": "no-cache", "expires": "Wed, 11 Jan 1984 05:00:00 GMT",
            "location": format!("{base}/docs/getting-started/"), "batcache": "cancel"
        })
    );

    // 2. Programmatic redirects (301/308 public; 302/307/query/guarded/auth/cookie private)
    for (key, status) in [("move_301", 301), ("move_308", 308)] {
        assert_eq!(
            seen["programmatic"][key],
            serde_json::json!({
                "status": status, "cache": shared, "edge": "cache", "expires": null,
                "location": format!("{base}/static/"), "batcache": "cancel"
            }),
            "{key}"
        );
    }
    for (key, status, target) in [
        ("move_302", 302, format!("{base}/static/")),
        ("move_307", 307, format!("{base}/static/")),
        ("move_301_utm", 301, format!("{base}/static/")),
        ("move_301_query", 301, format!("{base}/static/")),
        ("move_301_dest_q", 301, format!("{base}/static/?from=old")),
        ("move_301_editor", 301, format!("{base}/static/")),
        ("move_301_setcookie", 301, format!("{base}/static/")),
        ("move_301_guarded", 301, format!("{base}/static/")),
        ("move_301_filtered_302", 302, format!("{base}/static/")),
    ] {
        let entry = &seen["programmatic"][key];
        private_entry(entry, key, status);
        assert_eq!(entry["location"], target, "{key}: {entry}");
    }

    // 3. Custom not-found.tsx 404s
    for key in ["item_miss", "unrouted"] {
        assert_eq!(
            seen["not_found"][key],
            serde_json::json!({
                "status": 404, "cache": not_found_shared, "edge": "cache",
                "expires": null, "location": null, "batcache": "cancel", "custom": true
            }),
            "{key}"
        );
    }
    for key in [
        "item_draft",
        "item_bare",
        "item_editor",
        "item_setcookie",
        "item_query",
        "unrouted_bare",
        "guarded_notfound",
    ] {
        private_entry(&seen["not_found"][key], key, 404);
    }
    for key in ["unrouted", "item_miss"] {
        let entry = &seen["guarded_root_not_found"][key];
        private_entry(entry, key, 404);
        assert_eq!(entry["custom"], true, "{key}: {entry}");
    }

    // 4. Stale 1984 Expires stripped on public parameterized 200 (kept private for signed-in)
    assert_eq!(
        seen["expires"]["docs_200"],
        serde_json::json!({
            "status": 200, "cache": shared, "edge": "cache",
            "expires": null, "location": null, "batcache": null
        })
    );
    private_entry(&seen["expires"]["docs_200_editor"], "docs_200_editor", 200);

    // 5. Safe AppRouter::failed() error layout rendering
    assert_eq!(
        seen["errors"]["dynamic_layout_params"],
        serde_json::json!({
            "status": 500, "cache": private, "edge": "no-cache", "batcache": "cancel",
            "has_layout": true, "has_error_ui": true, "has_fallback": false
        })
    );
    assert_eq!(
        seen["errors"]["crashing_nested_layout"],
        serde_json::json!({
            "status": 500, "cache": private, "edge": "no-cache", "batcache": "cancel",
            "has_root": true, "has_error_ui": true, "has_fallback": false
        })
    );
}

/// The generated client's uploads in Chromium (tests/differential/client/uploads.mjs): a file continues
/// after the network drops, after a lost answer and after a page reload, each time stored once, and is never stored for
/// another account.
#[test]
fn uploads_continue_in_the_browser() {
    require_playwright();
    let project = fixture("client-uploads", "browser");
    build(&project);
    let mut server = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/serve_built.php"))
        .arg(project.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .env("SP_SERVE_MU", root().join("tests/differential/client/browser-mu.php"))
        .stdout(std::process::Stdio::piped())
        .spawn()
        .unwrap();
    let mut line = String::new();
    std::io::BufRead::read_line(&mut std::io::BufReader::new(server.stdout.take().unwrap()), &mut line).unwrap();
    let url = serde_json::from_str::<serde_json::Value>(&line).unwrap_or_else(|_| panic!("serve: {line}"))["url"]
        .as_str()
        .unwrap()
        .to_string();
    let out = Command::new("node")
        .arg(root().join("tests/differential/client/uploads.mjs"))
        .arg(format!("{url}/"))
        .output()
        .unwrap();
    let _ = Command::new("kill").arg(server.id().to_string()).output();
    let _ = server.wait();
    let _ = std::fs::remove_dir_all(project);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value = serde_json::from_slice(&out.stdout).unwrap();
    let mib = 1_048_576;
    let done = |name: &str, size: u64, owner: Option<u64>| serde_json::json!({ "result": { "filename": name, "size": size, "owner": owner }, "rising": true, "last": size });
    assert_eq!(seen["dropped"], done("tunnel.txt", 6 * mib + 5, None), "{seen}");
    assert_eq!(seen["answerLost"], done("lost.txt", 2 * mib, None), "{seen}");
    assert_eq!(seen["lost"], 1, "{seen}");
    assert_eq!(seen["stopped"]["result"]["message"], "stopped", "{seen}");
    assert_eq!(seen["resumed"], done("reload.txt", 5 * mib, None), "{seen}");
    assert_eq!(seen["resumedFrom"], mib, "{seen}");
    assert_eq!(seen["small"], done("small.txt", 1000, None), "{seen}");
    assert_eq!(seen["attached"], "Attach as-called.txt", "{seen}");
    assert_eq!(seen["member"], done("member.txt", 2 * mib, Some(1)), "{seen}");
    assert_eq!(
        (
            &seen["switched"]["result"]["status"],
            &seen["switched"]["result"]["code"]
        ),
        (&serde_json::json!(409), &serde_json::json!("session_changed")),
        "{seen}"
    );
    let file = |name: &str, size: u64| serde_json::json!({ "name": name, "size": size, "intact": true });
    assert_eq!(
        seen["files"],
        serde_json::json!([
            file("tunnel.txt", 6 * mib + 5),
            file("lost.txt", 2 * mib),
            file("reload.txt", 5 * mib),
            file("small.txt", 1000),
            file("member.txt", 2 * mib),
        ]),
        "{seen}"
    );
    // The files of an action: its form, an island that calls it, and uploads that are steered.
    assert_eq!(
        seen["form"],
        serde_json::json!({
            "refused": { "said": "Choose another title.", "stored": 1, "kept": "posted.txt" },
            "said": true, "stored": 1, "sentAgain": 0, "reference": true, "cleared": true, "progress": 0
        }),
        "{seen}"
    );
    assert_eq!(
        seen["formRefused"],
        serde_json::json!({ "said": "clips accepts text/plain; this file is image/png", "runs": 0, "busy": null }),
        "{seen}"
    );
    assert_eq!(
        seen["island"],
        serde_json::json!({ "shown": ["island.txt stored", "one.txt stored", "two.txt stored"], "stored": 3, "uploads": 3, "ids": true, "alert": false }),
        "{seen}"
    );
    assert_eq!(seen["mark"], serde_json::json!(["true", null]), "{seen}");
    assert_eq!(seen["reset"], serde_json::json!({ "runs": 0, "error": 0 }), "{seen}");
    assert_eq!(
        seen["beforePost"],
        serde_json::json!([["attachment"], ["attachment"], ["attachment"]]),
        "{seen}"
    );
    let unsigned = serde_json::json!({
        "stored": true, "kept": ["Keep this title", "unsigned.txt"], "error": ["true", true], "sent": 0, "valid": true
    });
    assert_eq!(seen["unsigned"], serde_json::json!([unsigned, unsigned]), "{seen}");
    assert_eq!(
        seen["siblings"],
        serde_json::json!({ "legend.txt": "failed", "sibling.txt": "cancelled" }),
        "{seen}"
    );
    assert_eq!(seen["early"], serde_json::json!([0, ["a.txt"], 0]), "{seen}");
    assert!(
        seen["unknown"].as_str().unwrap().contains("Choose the file again"),
        "{seen}"
    );
    assert_eq!(seen["olderClient"], 0, "{seen}");
    assert_eq!(seen["tabs"], serde_json::json!([[true, null], [true, null]]), "{seen}");
    assert_eq!(seen["emptied"], serde_json::json!([true, 1]), "{seen}");
    assert_eq!(seen["removed"], serde_json::json!(["true", null]), "{seen}");
    assert_eq!(
        seen["steered"],
        serde_json::json!({ "paused": "1 clips, idle", "sentOnce": true, "stored": 0, "last": "2 clips, idle" }),
        "{seen}"
    );
    assert_eq!(seen["pageErrors"], serde_json::json!([]), "{seen}");
}
