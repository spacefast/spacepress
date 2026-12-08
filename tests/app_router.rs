use std::path::{Path, PathBuf};
use std::process::Command;

fn first() -> Command {
    Command::new(env!("CARGO_BIN_EXE_spacepress"))
}

fn root() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR"))
}

fn copy(from: &Path, to: &Path) {
    std::fs::create_dir_all(to).unwrap();
    for entry in std::fs::read_dir(from).unwrap() {
        let entry = entry.unwrap();
        let target = to.join(entry.file_name());
        if entry.file_type().unwrap().is_dir() {
            copy(&entry.path(), &target);
        } else {
            std::fs::copy(entry.path(), target).unwrap();
        }
    }
}

fn fixture(name: &str, test: &str) -> PathBuf {
    let tmp = std::env::temp_dir().join(format!("spacepress-{name}-{test}-{}", std::process::id()));
    let _ = std::fs::remove_dir_all(&tmp);
    copy(&root().join("tests/fixtures").join(name), &tmp);
    tmp
}

fn build(project: &Path) {
    let out = first().arg("build").arg(project).output().unwrap();
    assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
}

#[test]
fn guarded_home_links_and_item_moves_respect_wordpress_boundaries() {
    let project = tempfile::tempdir().unwrap();
    let project = project.path();
    for (file, source) in [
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
    <Link href="/?feed=rss2" prefetch>Feed</Link>
    <Link href="/?view=compact#section" prefetch>App</Link>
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
    ] {
        let path = project.join(file);
        std::fs::create_dir_all(path.parent().unwrap()).unwrap();
        std::fs::write(path, source).unwrap();
    }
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

#[test]
fn app_router_serves_pages_on_wordpress() {
    let project = fixture("app-router", "serve");
    copy(
        &root().join("tests/fixtures/page-access/sp/app"),
        &project.join("sp/app"),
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
    assert!(downloads.contains(&expected_downloads), "{downloads}");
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
            assert_eq!(
                access["links"][viewer][link],
                serde_json::json!([format!("{}{path}", seen["base"].as_str().unwrap()), true, true])
            );
        }
    }
    for viewer in ["guest", "reader", "admin"] {
        for (link, path) in [
            ("Guests", "/guest/"),
            ("Notes list", "/notes/"),
            ("Onboarding", "/onboarding/"),
        ] {
            assert_eq!(
                access["links"][viewer][link],
                serde_json::json!([format!("{}{path}", seen["base"].as_str().unwrap()), true, true])
            );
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
    ] {
        for (viewer, status) in ["guest", "reader", "admin"].into_iter().zip(statuses) {
            assert_eq!(
                access["pages"][viewer][page],
                serde_json::json!([status, status == 200]),
                "{viewer} {page}"
            );
        }
    }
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
    let (status, title, body) = page("home");
    assert_eq!((status, title.as_str()), (200, "Home · Field Notes"));
    assert!(
        body.contains("<main><h1>Home</h1><ul><li>Hello</li></ul></main>"),
        "{body}"
    );
    assert_eq!(seen["home description"], true);
    assert!(body.contains(r#"/notes/" data-wp-interactive="sp/router" data-wp-on--click="actions.navigate" data-sp-template="sp-blank" data-wp-init---sp-prefetch="callbacks.preparePrefetch" data-wp-on--mouseenter="actions.prefetch">Notes</a>"#), "{body}");
    assert_eq!(seen["router module"], true);
    assert_eq!(page("note").0, 200);
    assert!(
        page("note").2.contains("<article><h1>Hello</h1></article>"),
        "{}",
        page("note").2
    );
    assert_eq!(page("note").1, "Note hello · Field Notes");
    assert_eq!(seen["note canonical"], true);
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
    assert_eq!(
        social["scripts"],
        serde_json::json!([[format!("{base}/note.js"), true], ["https://cdn.example/a.js", true]]),
        "{social}"
    );
    let hint = r#"document.documentElement.dataset.hint = localStorage.getItem("hint") || "none";"#;
    for (key, template) in [("note head", "sp-blank"), ("note plain head", "document")] {
        let head = &seen[key];
        assert_eq!(head["template"], template, "{head}");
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
        assert_eq!(head["printHooks"], 1, "{key}: {head}");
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
    assert_eq!(
        seen["computed head"],
        serde_json::json!({
            "ok": [200, false],
            "comment": [500, false], "close": [500, false], "both": [500, false],
            "deferInline": [500, false], "badSrc": [500, false], "badStrategy": [500, false],
            "jsonFn": [500, false], "jsonNested": [500, false], "robots": [500, false], "graph": [500, false],
            "inherited": true
        })
    );
    assert!(
        page("note as editor")
            .2
            .contains(r#"<aside class="secret">desk only</aside>"#)
    );
    for key in ["draft", "missing", "unrouted"] {
        let (status, title, body) = page(key);
        assert_eq!((status, title.as_str()), (404, "Not found · Field Notes"), "{key}");
        assert!(
            body.contains(r#"<h1 class="missing">No such page</h1>"#),
            "{key}: {body}"
        );
    }
    assert!(page("search").2.contains("page 3 q tea"));
    assert!(page("search defaults").2.contains("page 1 q none"));
    assert_eq!(seen["search noindex"], true);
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
    assert!(page("group").2.contains("<h1>About</h1>"));
    assert!(page("docs index").2.contains(r#"<p class="docs">index</p>"#));
    assert!(page("docs deep").2.contains(r#"<p class="docs">a &gt; b</p>"#));
    assert_eq!(seen["guard anonymous"], serde_json::json!([302, true]));
    assert!(
        page("guard subscriber")
            .2
            .contains(r#"<section class="account"><h1>Your account</h1></section>"#)
    );
    let (status, _, body) = page("broken");
    assert_eq!(status, 500);
    assert!(body.contains("Something broke.") && !body.contains("hunter2"), "{body}");
    assert_eq!(seen["api"], serde_json::json!([200, "[\"Hello\"]"]));
    assert_eq!(seen["api method"], 405);
    assert_eq!(seen["page POST"], serde_json::json!([303, "/notes/hello?sent=1"]));
    assert_eq!(seen["page POST anonymous"], 401, "a page's handlers follow their guard");
    assert_eq!(
        (&seen["webhook unsigned"], &seen["webhook bad"]),
        (&serde_json::json!(401), &serde_json::json!(401))
    );
    assert_eq!(seen["webhook"], serde_json::json!([202, "ping:2"]));
    assert_eq!(seen["HEAD"], serde_json::json!([200, ""]));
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
    let llms = seen["llms"].as_str().unwrap();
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
    assert_eq!(seen["reserved"], false);
    assert_eq!(
        seen["styles"],
        serde_json::json!({ "theme preset": true, "core preset": true, "project preset": true, "global styles": true, "additional css": true, "site icon": true })
    );
    assert_eq!(
        seen["styles export"],
        serde_json::json!([["version", "settings"], ["brand #123456", "code #0000aa"]])
    );
    let _ = std::fs::remove_dir_all(project);
}

#[test]
fn app_router_serves_item_pages_under_a_subdirectory() {
    let project = std::env::temp_dir().join(format!("spacepress-full-site-subdir-{}", std::process::id()));
    let _ = std::fs::remove_dir_all(&project);
    copy(&root().join("examples/full-site"), &project);
    std::fs::create_dir_all(project.join("sp/app/release.v1")).unwrap();
    std::fs::write(
        project.join("sp/app/release.v1/page.tsx"),
        "export default function Release() { return <h1>Release v1</h1>; }\n",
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
    assert_eq!(
        seen["note bare"],
        serde_json::json!([301, format!("{url}/notes/dawn-on-the-ridge/")])
    );
    assert_eq!(seen["dotted"], serde_json::json!([200, "Release v1"]));
    assert_eq!(
        seen["dotted bare"],
        serde_json::json!([301, format!("{url}/release.v1/")])
    );
    assert_eq!(seen["draft"], serde_json::json!([404, "Not found"]));
    assert_eq!(seen["missing"], serde_json::json!([404, "Not found"]));
    assert_eq!(seen["about"], serde_json::json!([200, "About"]));
    for name in ["path", "absolute"] {
        assert_eq!(
            seen["links"][name],
            serde_json::json!({
                "href": format!("{url}/notes/dawn-on-the-ridge/?q=tea%20time#body"),
                "template": "sp-blank", "prefetch": "actions.prefetch"
            }),
            "{name}: {seen}"
        );
    }
    let protected = &seen["auth links"];
    let direct = serde_json::json!([
        format!("{url}/notes/dawn-on-the-ridge/?q=tea%20time&sort=new#body"),
        "actions.navigate",
        "actions.prefetch",
        false
    ]);
    let login = serde_json::json!([seen["login for target"], "", "", false]);
    for name in ["protected path", "protected absolute"] {
        assert_eq!(protected["guest"][name], login, "{name}: {seen}");
        assert_eq!(protected["member"][name], direct, "{name}: {seen}");
    }
    for role in ["guest", "member"] {
        assert_eq!(protected[role]["public path"], direct, "{role}: {seen}");
        assert_eq!(
            protected[role]["external"],
            serde_json::json!(["https://example.test/notes?q=tea#body", "", "", false]),
            "{role}: {seen}"
        );
    }
    assert_eq!(seen["links"]["home"]["href"], format!("{url}/"));
    assert_eq!(
        seen["links"]["without slash"],
        format!("{url}/notes/dawn-on-the-ridge?q=tea#body")
    );
    for (name, expected) in [
        ("file", format!("{url}/logo.svg?size=2#image")),
        ("reserved", format!("{url}/wp-login.php?redirect_to=%2Fnotes#login")),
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

#[test]
fn generated_routes_type_links_and_params() {
    let project = fixture("app-router", "types");
    build(&project);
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
        r#"import { Link, type PageProps } from "spacepress/app";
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

#[test]
fn page_md_is_a_wordpress_page() {
    let project = fixture("app-router", "content");
    build(&project);
    let second = fixture("app-router", "content-second");
    copy(
        &project.join("sp/_generated/migrations"),
        &second.join("sp/_generated/migrations"),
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
    let third = fixture("app-router", "content-third");
    copy(
        &second.join("sp/_generated/migrations"),
        &third.join("sp/_generated/migrations"),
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
    build(&third);
    let fourth = fixture("app-router", "content-fourth");
    copy(
        &third.join("sp/_generated/migrations"),
        &fourth.join("sp/_generated/migrations"),
    );
    std::fs::remove_dir_all(fourth.join("sp/app")).unwrap();
    copy(&third.join("sp/app"), &fourth.join("sp/app"));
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
        body.contains(r#"<pre class="spacepress-code language-sh"><code><span class="spacepress-code-line">spacepress build</span>"#),
        "{body}"
    );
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
    assert!(text(&stored["link"]).ends_with("/guide/"), "{stored}");
    assert_eq!(seen["by id"][0], 301);
    assert!(text(&seen["by id"][1]).ends_with("/guide/"), "{}", seen["by id"]);
    assert_eq!(
        seen["guide twin"],
        serde_json::json!([
            200,
            "# Field guide\n\nNotes are kept in **plain text**, one per walk.\n\n## What to carry\n\n- A pencil\n- A [map](https://example.com/map)\n\n```sh\nspacepress build\n```\n",
            "text/markdown; charset=UTF-8"
        ])
    );
    assert!(text(&seen["guide twin link"][0]).contains("/guide.md>; rel=\"alternate\""));
    let colophon = text(&seen["colophon"]["body"]);
    assert_eq!(seen["colophon"]["title"], "Colophon · Field Notes");
    assert_eq!(colophon.matches("Colophon").count(), 1, "{colophon}");
    assert!(
        colophon.contains("&lt;script&gt;alert(1)&lt;/script&gt;") && !colophon.contains("<script>alert"),
        "{colophon}"
    );
    assert!(text(&seen["colophon"]["canonical"]).ends_with("/colophon/"));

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
    assert_eq!(seen["terms anonymous"], serde_json::json!([302, true]));
    assert_eq!(seen["terms stored"]["status"], "private");
    assert_eq!(seen["terms subscriber"]["status"], 200);
    assert_eq!(seen["terms subscriber"]["cache"], private);
    assert!(
        text(&seen["terms subscriber"]["body"])
            .contains(r#"<section class="account"><h1 class="wp-block-post-title">Member terms</h1>"#)
    );
    assert_eq!(seen["terms twin"], 404);
    assert_eq!(seen["leaks"], serde_json::json!([]));
    let llms = text(&seen["llms"]);
    assert_eq!(llms.matches("[Field guide](").count(), 1, "{llms}");
    assert!(llms.contains("/guide.md)"), "{llms}");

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
    assert!(!purged.contains(&"/guide".to_string()), "{purged:?}");
    assert!(text(&seen["preview as editor"]["body"]).contains("Not saved yet."));
    assert_eq!(seen["preview as editor"]["cache"], private);
    assert_eq!(seen["preview without nonce"], serde_json::json!([403, false]));
    assert_eq!(seen["preview anonymous"], serde_json::json!([403, false]));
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

    assert!(text(&seen["second colophon"]["body"]).contains("Set in a serif."));
    assert_eq!(seen["second colophon stored"]["id"], seen["colophon stored"]["id"]);
    assert!(text(&seen["second news"]["body"]).contains("Nothing yet."));
    assert!(text(&seen["second guide"]["body"]).contains("Edited in the block editor."));
    assert_eq!(seen["second hidden"], 404);
    assert_eq!(seen["second hidden stored"]["id"], seen["hidden stored"]["id"]);
    assert_eq!(seen["third guide"], serde_json::json!([404, 404]));
    assert_eq!(seen["third guide stored"]["id"], seen["guide stored"]["id"]);
    assert_eq!(seen["third guide stored"]["status"], "draft");
    assert_eq!(seen["third guide stored"]["title"], "Field guide, revised");
    assert!(text(&seen["third guide stored"]["content"]).contains("Edited in the block editor."));
    assert_eq!(seen["third colophon anonymous"], 302);
    assert_eq!(seen["third colophon stored"]["status"], "private");
    assert!(text(&seen["third colophon subscriber"]["body"]).contains("For members."));
    assert!(text(&seen["third old colophon"]["content"]).contains("Kept by the site."));
    assert_eq!(seen["third leaks"], serde_json::json!([]));
    assert_eq!(seen["holder"], serde_json::json!(["storing", "stored", 0]));
    assert_eq!(seen["while locked"]["news"], 404, "{}", seen["while locked"]);
    assert_eq!(seen["while locked"]["news stored"], serde_json::json!({ "count": 0 }));
    assert!(text(&seen["while locked"]["colophon stored"]).contains("Set in a system font."));
    assert_eq!(seen["third record"], "draft");
    assert_eq!(seen["fourth guide"], 200);
    assert_eq!(seen["fourth guide stored"]["id"], seen["guide stored"]["id"]);
    assert_eq!(seen["fourth guide stored"]["status"], "publish");
    assert_eq!(seen["fourth colophon route"]["status"], 200);
    assert!(text(&seen["fourth colophon route"]["body"]).contains("Colophon, now code"));
    assert!(
        text(&seen["fourth by id"]).ends_with("/guide/?q=it%27s"),
        "{}",
        seen["fourth by id"]
    );
    assert_eq!(seen["pages"], serde_json::json!([1, 1, 1, 1, 1, 1]));
}

fn rejects(dir: &Path, files: &[(&str, &str)], message: &str, at: &str) {
    let _ = std::fs::remove_dir_all(dir);
    std::fs::create_dir_all(dir).unwrap();
    std::fs::write(
        dir.join("spacepress.config.ts"),
        "import { defineConfig } from \"spacepress\";\nexport default defineConfig({});\n",
    )
    .unwrap();
    for (path, source) in files {
        let path = dir.join(path);
        std::fs::create_dir_all(path.parent().unwrap()).unwrap();
        std::fs::write(path, source).unwrap();
    }
    let out = first().arg("check").arg(dir).output().unwrap();
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert_eq!(out.status.code(), Some(1), "{message}: should fail:\n{stderr}");
    assert!(stderr.contains(message), "expected {message:?} in:\n{stderr}");
    assert!(
        stderr.contains(&format!("--> {at}")),
        "expected location {at} in:\n{stderr}"
    );
}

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
        "`@import \"normalize.css\"` isn't a local relative stylesheet",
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
            ("sp/app/page.tsx", &module),
            ("sp/app/x.module.css", ":global(.a) {}\n"),
        ],
        "`:global` isn't supported in CSS modules",
        "sp/app/x.module.css:1:1",
    );
    rejects(
        &dir,
        &[
            ("sp/app/page.tsx", &module),
            ("sp/app/x.module.css", ".a { composes: b; }\n"),
        ],
        "`composes` isn't supported in CSS modules",
        "sp/app/x.module.css:1:6",
    );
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
            files.push((
                "sp/app/hero/page.tsx",
                "import { frontend } from \"../../_generated/frontend\";\nexport const metadata = { title: \"Hero\", ...frontend.hero, scripts: [...frontend.main.scripts, ...frontend.hero.scripts] };\nexport default function P() { return <div id=\"hero\" />; }\n",
            ));
        }
        for (path, source) in files {
            let path = dir.join(path);
            std::fs::create_dir_all(path.parent().unwrap()).unwrap();
            std::fs::write(path, source).unwrap();
        }
        let json = first().arg("check").arg(&dir).arg("--json").output().unwrap();
        assert!(
            json.status.success(),
            "{variant}: {}",
            String::from_utf8_lossy(&json.stdout)
        );
        assert!(!dir.join("sp/_generated/frontend-styles.json").exists());
        assert!(!dir.join("sp/_generated/frontend.ts").exists());
        assert!(!dir.join("public/spacepress-styles").exists());
        let _ = std::fs::remove_dir_all(&dir);
    }
}

#[test]
fn builds_tailwind_with_the_bundled_frontend_and_no_install() {
    let dir = std::env::temp_dir().join(format!("spacepress-app-bundled-frontend-{}", std::process::id()));
    let _ = std::fs::remove_dir_all(&dir);
    for (path, source) in [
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
    ] {
        let path = dir.join(path);
        std::fs::create_dir_all(path.parent().unwrap()).unwrap();
        std::fs::write(path, source).unwrap();
    }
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

#[cfg(unix)]
#[test]
fn the_frontend_build_cache_is_private_complete_and_checked() {
    use std::os::unix::fs::PermissionsExt;
    let tmp = tempfile::tempdir().unwrap();
    let workspace = tmp.path().join("workspace");
    std::fs::create_dir_all(&workspace).unwrap();
    std::fs::write(
        workspace.join("package.json"),
        r#"{"name":"enclosing","private":true,"workspaces":["*", "cache#1/*", "cache#1/.*"]}"#,
    )
    .unwrap();
    std::fs::write(
        workspace.join(".npmrc"),
        "registry=http://127.0.0.1:9/\nomit=optional\n",
    )
    .unwrap();
    let project = workspace.join("app");
    for (path, source) in [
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
    ] {
        let path = project.join(path);
        std::fs::create_dir_all(path.parent().unwrap()).unwrap();
        std::fs::write(path, source).unwrap();
    }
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
            "`metadata.links` must be a list of { rel: string, href: string, type?, hreflang?, title?, sizes?, as?, crossorigin? }",
        ),
        (
            "{ links: [{ rel: \"alternate\", href: \"/es/\", media: \"print\" }] }",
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
        ("{ openGraph: { imageWidth: 12.5 } }", "`metadata.openGraph` must be"),
        ("{ openGraph: { determiner: \"the\" } }", "`metadata.openGraph` must be"),
        ("{ twitter: { card: 1 } }", "`metadata.twitter` must be { card?, site?"),
        ("{ twitter: { creator: \"@a\" } }", "`metadata.twitter` must be"),
        (
            "{ robots: { maxImagePreview: \"huge\" } }",
            "`metadata.robots` must be { index?: boolean",
        ),
        ("{ robots: { noarchive: true } }", "`metadata.robots` must be"),
        ("{ viewport: 1 }", "`metadata.viewport` must be a string"),
        ("{ themeColor: [\"#000\"] }", "`metadata.themeColor` must be a string"),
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
    let _ = std::fs::remove_dir_all(dir);
}

#[test]
fn refuses_prebuilt_pages_that_depend_on_the_request() {
    let dir = std::env::temp_dir().join(format!("spacepress-app-prerender-{}", std::process::id()));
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
            "sp/app/blog/[slug]/page.tsx",
            "export async function staticParams() { return [{ slug: \"a\" }]; }\nexport default function P() { return <p/>; }\n",
        )],
        "exports `staticParams`, but it isn't prebuilt",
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
    assert_eq!(
        seen["list"],
        json!([200, ["/notes/hello", "/tags/field", "/tags/lab%20notes", "/about"]])
    );
    assert_eq!(
        (&seen["list anonymous"], &seen["list subscriber"]),
        (&json!(401), &json!(403))
    );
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
    assert_eq!((&seen["home"], &seen["live"]), (&json!(false), &json!(false)));
    assert_eq!(seen["draft"], json!([404, false]));
    for key in ["signed in", "query", "forged"] {
        assert_eq!(seen[key], false, "{key}");
    }
    assert_eq!(seen["tagged"], json!([true, true]));
    assert_eq!(seen["after write"], json!([false, "<h1>Hello again"]));
    assert_eq!(seen["about kept"], true);
    assert_eq!(seen["rebuilt"], json!([true, "<h1>Hello again"]));
    assert_eq!(seen["published later"], true);
    assert_eq!(seen["unpublished"], json!([404, false]));
    assert_eq!(seen["unpublished after rebuild"], json!([404, false]));
    assert_eq!(seen["meta field"], json!([false, "Fresh summary"]));
    assert_eq!(seen["meta field rebuilt"], json!([true, "Fresh summary"]));
    assert_eq!(seen["renamed"], json!([false, false]));
    assert_eq!(seen["renamed rebuilt"], true);
    for key in ["too old", "index", "gated"] {
        assert_eq!(seen[key], false, "{key}");
    }
    assert_eq!(
        seen["expired token"],
        "public, max-age=0, s-maxage=300, must-revalidate"
    );
    assert_eq!(seen["fresh token"], "private, no-store, max-age=0");
    assert_eq!(seen["unexpired token"], "private, no-store, max-age=0");
    assert_eq!(seen["dropped value"], json!([false, true]));
    assert_eq!(seen["encoded spelling"], false);
    assert_eq!(seen["coming soon"], false);
    assert_eq!(seen["purge all, no files"], true);
    assert_eq!(seen["race"], json!([true, false, false]));
    assert_eq!(seen["accept markdown"], json!([false, true]));
    assert_eq!(seen["spellings"], json!([false, false, false, false, false]));
    assert_eq!(seen["bare about"], json!([301, false]));
    assert_eq!(seen["forget race"], json!([false, false]));
    assert_eq!(seen["long address"], json!([false, false, 200, false, 200, false]));
    assert_eq!(
        seen["public script updated"],
        json!([true, true, true, 200, false, true])
    );
}

fn modes(variant: &str, frontend: Option<&str>, app: bool) -> serde_json::Value {
    let project = fixture("frontend-modes", variant);
    if app {
        copy(&project.join("app/sp/app"), &project.join("sp/app"));
    }
    let _ = std::fs::remove_dir_all(project.join("app"));
    if let Some(frontend) = frontend {
        let config = project.join("spacepress.config.ts");
        let text = std::fs::read_to_string(&config).unwrap();
        std::fs::write(
            &config,
            text.replace(r#"name: "modes","#, &format!(r#"name: "modes", frontend: {frontend},"#)),
        )
        .unwrap();
    }
    build(&project);
    assert!(
        root()
            .join("tests/differential/client/node_modules/playwright-core")
            .is_dir(),
        "run: npm ci --prefix tests/differential/client && npx --prefix tests/differential/client playwright-core install chromium-headless-shell"
    );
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

#[test]
fn frontend_modes_on_wordpress() {
    let theme = modes("theme", None, false);
    let app = modes("app", None, true);
    let off = modes("off", Some("false"), false);
    let external = modes("external", Some(r#""https://front.example""#), false);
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

    assert_eq!(app["note rendered"]["router"], true, "{app}");
    assert_eq!(app["missing rendered"], by_theme(404), "{app}");
    assert_eq!(
        app["dynamic"],
        serde_json::json!({ "status": 200, "title": app["site name"], "error404": false, "page": true }),
        "{app}"
    );
    assert_eq!(app["missing title"], theme["missing title"], "{app}");
    assert_eq!(app["post rendered"], by_theme(200), "{app}");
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
    assert_eq!(app["journal"], 200);
    assert_eq!(app["renamed"], serde_json::json!([301, "/notes/renamed-note/"]));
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
            "/wp-sitemap-users-1.xml": ["/author/editor/"],
            "/wp-sitemap-spacepress-notes-1.xml": ["/notes/renamed-note/"],
            "/wp-sitemap-spacepress-journal-1.xml": ["/journal/2026/day-one/"],
            "/wp-sitemap-spacepress-briefs-1.xml": ["/briefs/open-brief/"],
            "/wp-sitemap-spacepress-vault-1.xml": ["/members/vault/vault-item/"]
        }),
        "{sitemap}"
    );
    assert_eq!(sitemap["as editor"], serde_json::json!(["/briefs/open-brief/"]));
    assert_eq!(
        sitemap["with a post password"],
        serde_json::json!({
            "/wp-sitemap-spacepress-notes-1.xml": ["/notes/renamed-note/"],
            "/wp-sitemap-posts-post-1.xml": ["/hello-world/", "/by-the-editor/"]
        }),
        "{sitemap}"
    );
    assert_eq!(sitemap["robots"], true);
    assert_eq!(
        (&sitemap["unknown kind"], &sitemap["past the end"]),
        (&serde_json::json!(404), &serde_json::json!(404))
    );
    let briefs_files = serde_json::json!([
        "/wp-sitemap.xml",
        "/wp-sitemap-spacepress-briefs-1.xml",
        "/wp-sitemap-spacepress-briefs-2.xml"
    ]);
    assert_eq!(sitemap["purged"], briefs_files);
    assert_eq!(sitemap["purged by a field"], briefs_files);
    assert_eq!(
        (&sitemap["briefs after"], &sitemap["briefs status after"]),
        (&serde_json::json!([]), &serde_json::json!(404))
    );
    assert_eq!(sitemap["home lastmod"], sitemap["newest public post"], "{sitemap}");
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
    assert_eq!(
        app["sitemap"]["urls"]["/wp-sitemap-spacepress-app-pages-1.xml"],
        serde_json::json!(["/about/"]),
        "{}",
        app["sitemap"]
    );
    assert_eq!(
        app["sitemap"]["urls"]["/wp-sitemap-spacepress-notes-1.xml"],
        sitemap["urls"]["/wp-sitemap-spacepress-notes-1.xml"]
    );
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

#[test]
fn client_components_compile_to_interactivity_stores() {
    let project = fixture("client-components", "stores");
    build(&project);
    let plugin = project.join("sp/dist/wp-content/plugins/spacepress-app-clients");
    let schema = Command::new("php")
        .args(["-r", "echo json_encode(require $argv[1]);"])
        .arg(plugin.join("sp/app/schema.php"))
        .output()
        .unwrap();
    let schema: serde_json::Value = serde_json::from_slice(&schema.stdout).unwrap();
    let islands = &schema["islands"];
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
    assert!(old_visitor.get("nonce").is_none(), "{old_visitor}");
    let drive = |namespace: &str, script: &str| -> serde_json::Value {
        let file = islands[namespace]["file"].as_str().unwrap();
        let out = Command::new("node")
            .arg(root().join("tests/differential/client/drive.mjs"))
            .arg(plugin.join("sp/app/client").join(file))
            .arg(root().join("tests/differential/client").join(script))
            .arg(plugin.join("sp/app/client/spacepress-client.js"))
            .output()
            .unwrap();
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
        serde_json::from_slice(&out.stdout).unwrap()
    };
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
    let relay = drive("clients/Relay", "relay.mjs");
    assert_eq!(
        relay,
        serde_json::json!({ "twice": 8, "loadedAtMount": 0, "loaded": 105, "total": 210,
            "steps": "start,run,a,b,done", "shown": "105" })
    );
    let loops = drive("clients/Loops", "loops.mjs");
    assert_eq!(
        loops,
        serde_json::json!({ "summed": { "total": 10, "kind": "some" }, "fetched": ["/items.json"], "written": ["/docs/next"],
            "title": "/docs/next", "copied": "/docs/next", "href": "/docs/next" })
    );
    let functions = std::fs::read_to_string(plugin.join("sp/app/functions.php")).unwrap();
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
        "'data-wp-bind--disabled' => 'context.busy'",
        "'data-wp-on-window--resize' => 'actions.onResize3'",
        "'data-wp-init---mount2' => 'callbacks.mount2'",
        "'data-wp-on--submit' => 'actions.submit'",
    ] {
        assert!(directives.contains(directive), "{directive}");
    }
    let _ = std::fs::remove_dir_all(project);
}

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
    ] {
        rejects(
            &dir,
            &[("sp/components/A.tsx", &shelf(markup))],
            refusal,
            "sp/components/A.tsx:3:",
        );
    }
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

#[test]
fn forms_work_without_javascript() {
    let project = fixture("forms", "serve");
    std::fs::create_dir_all(project.join("sp/app/join")).unwrap();
    std::fs::write(
        project.join("sp/app/join/page.tsx"),
        std::fs::read_to_string(project.join("sp/app/page.tsx"))
            .unwrap()
            .replace("\"../server\"", "\"../../server\""),
    )
    .unwrap();
    build(&project);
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
    assert_eq!(
        seen["field state"],
        serde_json::json!({
            "initial": { "form": null, "invalid": [], "note": null, "weekly": false, "plan": "free", "password": "" },
            "error": { "form": "error", "invalid": ["email"], "note": "Keep me", "weekly": true, "plan": "pro", "password": "" },
            "success": { "form": "success", "invalid": [], "note": null, "weekly": false, "plan": "free", "password": "" },
        }),
        "{seen}"
    );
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
    assert_eq!(
        seen["password"],
        serde_json::json!(["email must be an email address", "", "p-at-example"]),
        "{seen}"
    );
    assert_eq!(seen["handler error"], serde_json::json!("Five seats at most"));
    assert_eq!(seen["not a number"], serde_json::json!("seats must be a finite number"));
    assert_eq!(seen["open redirect"], serde_json::json!(true));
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

#[test]
fn forms_submit_in_place_in_the_browser() {
    assert!(
        root()
            .join("tests/differential/client/node_modules/playwright-core")
            .is_dir(),
        "run: npm ci --prefix tests/differential/client && npx --prefix tests/differential/client playwright-core install chromium-headless-shell"
    );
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
        serde_json::json!([["Form", true], ["Bare template", false]]),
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
    assert_eq!(
        success["posts"],
        serde_json::json!(["/wp-json/spacepress/v1/actions/subscribe"]),
        "{seen}"
    );
    assert_eq!(
        (&success["marker"], &success["navigations"]),
        (&serde_json::json!("same document"), &serde_json::json!(1)),
        "{seen}"
    );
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
    assert_eq!(
        success["reset"],
        serde_json::json!({ "state": "success", "email": "", "note": "", "weekly": false }),
        "{seen}"
    );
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
    assert_eq!(
        seen["buttons"],
        serde_json::json!({ "maybe": "Voted maybe", "no": "Voted no", "outsidePending": [true, true], "yesPending": false, "after": [false, false] }),
        "{seen}"
    );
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
    assert_eq!(
        seen["link"],
        serde_json::json!({ "url": "/other/", "other": true, "voted": false, "marker": "same document" }),
        "{seen}"
    );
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
    assert_eq!(
        seen["slowLink"],
        serde_json::json!({ "beforeLink": { "url": "/?ref=nav", "voted": false }, "url": "/other/", "other": true, "marker": "same document" }),
        "{seen}"
    );
    assert_eq!(
        seen["overtaken"],
        serde_json::json!({ "done": "Subscribed two@example.test for 2 (weekly: false)", "voted": false, "message": 1 }),
        "{seen}"
    );
    assert_eq!(
        seen["oldFormData"],
        serde_json::json!({ "voted": "Voted maybe", "choices": [["maybe"]] }),
        "{seen}"
    );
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
    assert_eq!(
        seen["errorBox"],
        serde_json::json!({ "afterLive": 1, "afterSubmit": 0 }),
        "{seen}"
    );
    assert_eq!(
        seen["newerRegion"],
        serde_json::json!({ "before": true, "newer": true }),
        "{seen}"
    );
    assert_eq!(
        seen["fallback"],
        serde_json::json!({ "done": "Subscribed lin@example.test for 2 (weekly: false)", "marker": null, "url": "/?ref=nav" }),
        "{seen}"
    );
    assert_eq!(
        seen["otherTemplate"],
        serde_json::json!({ "from": "sp-blank", "to": "sp-page", "voted": "Voted bare", "header": 1, "regions": 1, "url": "/" }),
        "{seen}"
    );
    assert_eq!(
        seen["otherTemplateStaleLink"],
        serde_json::json!({ "url": "/other/", "other": true, "template": "sp-page", "marker": "same document" }),
        "{seen}"
    );
    assert_eq!(
        seen["otherTemplateOvertaken"],
        serde_json::json!({ "url": "/?ref=nav", "done": "Subscribed three@example.test for 1 (weekly: false)", "template": "sp-page", "marker": "same document", "message": 1 }),
        "{seen}"
    );
}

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
    assert_eq!(
        seen["signed out"],
        serde_json::json!({
            "status": 200, "thread": ["SpacePress!"], "forms": 0, "sign in": "Sign in to comment",
            "cache": "public, max-age=0, s-maxage=300, must-revalidate",
        }),
        "{seen}"
    );
    assert_eq!(
        seen["signed out posts"],
        serde_json::json!({ "facade": 401, "form": [303, "Sorry, you must be logged in to comment."], "core": 401, "saved": 0 }),
        "{seen}"
    );
    assert_eq!(
        seen["first comment"],
        serde_json::json!({
            "status": 303, "stored": "unapproved", "notice": "Your comment is awaiting moderation.",
            "ann sees": ["SpacePress!", "Hello from Ann (held)"], "others see": ["SpacePress!"], "bo sees": ["SpacePress!"],
            "page cache": "private, no-store, max-age=0", "nonce": true,
        }),
        "{seen}"
    );
    assert_eq!(seen["second comment"], serde_json::json!([201, "approved"]), "{seen}");
    assert_eq!(seen["core path"], serde_json::json!([302, "unapproved"]), "{seen}");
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
    assert_eq!(
        seen["draft"],
        serde_json::json!({ "page": 404, "page shows": false, "list": 403, "post": 403 }),
        "{seen}"
    );
    assert_eq!(
        seen["authored policy"],
        serde_json::json!({ "guest facade": [201, "approved"], "guest core": [302, "approved"], "reply": 400, "closed": 403 }),
        "{seen}"
    );
    assert_eq!(
        seen["guest identity"],
        serde_json::json!({ "facade": 400, "core": 400, "form": [303, "Please fill the required fields (name, email)."], "saved": 0 }),
        "{seen}"
    );
    assert_eq!(seen["memo"], 403, "a kind without comments takes none: {seen}");
    assert_eq!(
        seen["featured cache"], "public, max-age=0, s-maxage=300, must-revalidate",
        "{seen}"
    );
    assert_eq!(seen["featured purged"], serde_json::json!([true, true]), "{seen}");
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
    assert_eq!(
        seen["form"],
        json!({ "method": "get", "action": "/find", "cache": shared, "robots": null }),
        "{seen}"
    );
    for key in ["empty", "blank q"] {
        assert_eq!(seen[key]["status"], 200, "{key}: {seen}");
        assert_eq!(seen[key]["cache"], shared, "{key}: {seen}");
        assert_eq!(seen[key]["count"], json!(null), "{key}: {seen}");
        assert_eq!(seen[key]["robots meta"], false, "{key}: {seen}");
    }
    assert_eq!(seen["blank q"]["input"], json!(["q", "200", ""]), "{seen}");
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
    assert_eq!(seen["too long"]["status"], 200, "{seen}");
    assert_eq!(
        seen["too long"]["too long"], "Searches are at most 200 characters.",
        "{seen}"
    );
    assert_eq!(seen["recorded"], 0, "{seen}");
    assert_eq!(seen["editor"]["cache"], private, "{seen}");
    assert_eq!(seen["editor"]["count"], "4 results", "{seen}");
    assert_eq!(
        seen["editor"]["results"][0], "Draft about tea /notes/draft-about-tea/",
        "{seen}"
    );
    assert_eq!(
        seen["editor hidden"],
        json!(["Plain note /notes/plain-note/"]),
        "{seen}"
    );
}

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

#[test]
fn live_regions_answer_page_reads() {
    let project = fixture("live-regions", "serve");
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/live_regions.php"))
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
        seen,
        serde_json::json!({
            "page seed": [0, ["notes"]],
            "page seed other viewer": "changed",
            "first poll": ["unchanged", 1],
            "unsealed page seed": [false, ["notes"], "changed", ["One"]],
            "write before first poll": ["changed", ["One", "Two"]],
            "first": ["changed", ["One"], false, ["notes"]],
            "again": { "0": "unchanged", "rendered": 0 },
            "same hash": true,
            "after write": ["changed", ["One", "Two"]],
            "after draft": "unchanged",
            "no reads": { "0": "changed", "1": "unchanged", "rendered": 1 },
            "guarded anonymous": "error 401 unauthenticated",
            "missing region": "error 404 not_found",
            "not a page": "error 404 not_found",
            "host": "error 422 invalid_input",
            "scheme": "error 422 invalid_input",
            "bad region": "error 422 invalid_input",
            "cap": [["changed", "changed", "changed", "changed", "pending"], "changed"],
            "editor": ["changed", 3, ["One", "Two", "Draft"]],
            "records nothing": 0,
            "a GET records": true,
            "comments": { "0": "changed", "1": false, "2": "changed", "3": true, "rendered": 1, "kinds": ["notes", "wp:comments"] },
            "password": {
                "without": false,
                "with": true,
                "without token, with cookie": ["changed", true],
                "with token, without cookie": ["changed", false],
            },
            "aged seed": { "0": "unchanged", "rendered": 1 },
            "new build": ["changed", true],
            "region endpoint": {
                "first": [200, "notes", false, ["notes"]],
                "second": [304, null],
                "rendered": 0,
            },
        })
    );
}

#[test]
fn live_regions_update_in_the_browser() {
    assert!(
        root()
            .join("tests/differential/client/node_modules/playwright-core")
            .is_dir(),
        "run: npm ci --prefix tests/differential/client && npx --prefix tests/differential/client playwright-core install chromium-headless-shell"
    );
    let project = fixture("live-regions", "browser");
    build(&project);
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
        .arg(root().join("tests/differential/client/live-regions.mjs"))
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
        seen["first"],
        serde_json::json!({ "requests": 1, "regions": ["board"], "answer": ["unchanged"], "beforePoll": true, "rendered": 1 }),
        "{seen}"
    );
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
    assert_eq!(
        seen["background"],
        serde_json::json!({ "whileHidden": 0, "afterShown": 1, "regions": 1 }),
        "{seen}"
    );
    assert_eq!(
        seen["prerendered"],
        serde_json::json!({ "beforeActivation": 0, "afterActivation": 1, "regions": 1 }),
        "{seen}"
    );
    assert_eq!(seen["restored"], serde_json::json!({ "asked": 1 }), "{seen}");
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

#[test]
fn react_islands_hydrate_server_rendered_views() {
    assert!(
        root()
            .join("tests/differential/client/node_modules/playwright-core")
            .is_dir(),
        "run: npm ci --prefix tests/differential/client && npx --prefix tests/differential/client playwright-core install chromium-headless-shell"
    );
    let project = fixture("react-islands", "hydrate");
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
    assert_eq!(seen["recoverable"], serde_json::json!([]), "{seen}");
    assert_eq!(seen["console"], serde_json::json!([]), "{seen}");
    assert_eq!(seen["kept"], true, "{seen}");
    assert_eq!(
        (&seen["before"], &seen["after"], &seen["added"]),
        (
            &serde_json::json!("1"),
            &serde_json::json!("Visits: 2 clicks"),
            &serde_json::json!("Added 1")
        ),
        "{seen}"
    );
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

#[test]
fn client_components_hydrate_in_the_browser() {
    assert!(
        root()
            .join("tests/differential/client/node_modules/playwright-core")
            .is_dir(),
        "run: npm ci --prefix tests/differential/client && npx --prefix tests/differential/client playwright-core install chromium-headless-shell"
    );
    let project = fixture("client-components", "browser");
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
    assert_eq!(seen["ref"], "OUTPUT", "{seen}");
    assert_eq!(
        seen["relay"],
        serde_json::json!({ "total": "210", "steps": "start,run,a,b,done", "shown": "105" }),
        "{seen}"
    );
    assert_eq!(seen["later"], "2 2 3,0,3 3 4 3 BUTTON 2 3 13 3", "{seen}");
    assert_eq!(
        (&seen["toggleBefore"], &seen["toggleAfter"]),
        (
            &serde_json::json!(["toggle_off", "rgb(10, 20, 30)", "off"]),
            &serde_json::json!(["toggle_on", "rgb(200, 40, 40)", "on"])
        ),
        "{seen}"
    );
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
    assert_eq!(
        seen["live"],
        serde_json::json!({ "before": ["Ada"], "loading": "no", "write": 200, "after": ["Ada", "Grace"], "polled": true }),
        "{seen}"
    );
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
    assert_eq!(
        seen["client"],
        serde_json::json!([200, "text/javascript; charset=utf-8", "function", "function"]),
        "{seen}"
    );
}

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
    let run = "/wp-json/wp-abilities/v1/abilities/clients";
    assert_eq!(
        seen["paths"],
        serde_json::json!([
            format!("GET {run}/guestbook-list/run"),
            format!("GET {run}/guestbook-list/run"),
            format!("POST {run}/guestbook-create/run"),
            format!("GET {run}/guestbook-list/run"),
            format!("GET {run}/guestbook-list/run"),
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

#[test]
fn app_pages_cache_and_purge_by_what_they_read() {
    let project = fixture("app-router", "cache");
    build(&project);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/app_cache.php"))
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
        serde_json::json!({ "home": 300, "as editor": 0, "missing": 0 })
    );
    let shared = "public, max-age=0, s-maxage=300, must-revalidate";
    let private = "private, no-store, max-age=0";
    for key in ["home", "note", "other note", "about"] {
        assert_eq!(
            seen[key],
            serde_json::json!({ "status": 200, "cache": shared, "edge": "cache" }),
            "{key}"
        );
    }
    for key in [
        "as editor",
        "guarded",
        "comment author",
        "post password",
        "identity session",
        "sets a cookie",
    ] {
        assert_eq!(
            seen[key],
            serde_json::json!({ "status": 200, "cache": private, "edge": "no-cache", "batcache": "cancel" }),
            "{key}"
        );
    }
    assert_eq!(
        seen["missing"],
        serde_json::json!({ "status": 404, "cache": private, "edge": "no-cache", "batcache": "cancel" })
    );
    assert_eq!(
        seen["double slash"],
        serde_json::json!({ "status": 200, "cache": private, "edge": "no-cache", "batcache": "cancel" })
    );
    assert_eq!(seen["double slash index"], serde_json::json!([]));
    for (key, status) in [("api anonymous", 200), ("api app password", 200), ("identity api", 401)] {
        assert_eq!(seen[key]["status"], status, "{key}");
        assert_eq!(seen[key]["batcache"], "cancel", "{key}");
    }
    let index: Vec<String> = seen["index"]
        .as_array()
        .unwrap()
        .iter()
        .map(|v| v.as_str().unwrap().to_string())
        .collect();
    assert!(!index.iter().any(|row| row.ends_with(" /")), "{index:?}");
    assert_eq!(
        index.iter().filter(|r| r.ends_with(" /notes/hello/")).count(),
        1,
        "{index:?}"
    );
    assert!(
        !index.iter().any(|r| r.ends_with(" /about") || r.ends_with(" /about/")),
        "{index:?}"
    );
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
    let mut cleared: Vec<String> = seen["cleared"]
        .as_array()
        .unwrap()
        .iter()
        .map(|v| v.as_str().unwrap().to_string())
        .collect();
    cleared.sort();
    let mut want = vec!["boost home".to_string()];
    for cache in ["batcache", "boost", "vip"] {
        for path in &purged_list {
            if !(cache == "boost" && path == "/") {
                want.push(format!("{cache} {path}"));
            }
        }
    }
    want.push(format!("edge {}", purged_list.join(" ")));
    want.sort();
    assert_eq!(cleared, want);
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
    assert_eq!(seen["cleared many"], serde_json::json!([1, true, 101]));
    assert_eq!(
        seen["without batcache drop-in"],
        serde_json::json!(["vip /about", "boost /about", "edge /about"])
    );
    assert_eq!(
        seen["batcache cancelled"],
        serde_json::json!({ "anonymous": false, "signed in": true })
    );
}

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
    let base = seen["base"].as_str().unwrap();
    assert_eq!(
        seen["spellings"],
        json!({ "slash": [200, null], "bare": [301, format!("{base}/notes/hello/")] }),
        "{seen}"
    );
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
        assert_eq!(seen[key]["in transaction"], serde_json::json!([false]), "{key}: {seen}");
        assert_eq!(seen[key]["rebuilds"], 1, "{key}: {seen}");
        paths
    };
    for key in ["edit", "editor edit", "old row"] {
        let paths = once(key);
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
    assert_eq!(
        seen["limit"],
        json!({ "index alone": true, "union over": true, "calls": [["/*"]], "in transaction": [false], "rebuilds": 0 }),
        "{seen}"
    );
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
    for key in ["catalog", "nvme", "none", "top", "drive", "about"] {
        assert_eq!(seen["warm"][key]["status"], 200, "{key}: {seen}");
        assert_eq!(seen["warm"][key]["cache"], shared, "{key}: {seen}");
    }
    assert_eq!(seen["warm"]["nvme"]["items"], json!(["Alpha"]), "{seen}");
    assert_eq!(seen["warm"]["top"]["line"], "Gamma", "{seen}");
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
        seen["template"],
        json!({"before": false, "announced": ["/*"], "after": true}),
        "{seen}"
    );
    assert_eq!(
        seen["template rollback"],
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
    assert_eq!(seen["literal prebuild"]["paths"], json!(["/about"]), "{seen}");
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
    for row in [
        "drives * /catalog/?media=nvme",
        "drives # /catalog/?media=nvme",
        "drives * /catalog.md?media=nvme",
        "drives * /opaque/",
        "drives * /catalog/?media=tape",
        "global:shop * /drives/alpha/",
    ] {
        assert!(index.contains(&row), "{row} in {index:?}");
    }
    assert!(!index.contains(&"drives * /drives/alpha/"), "{index:?}");
    for path in [" /about/", " /catalog/", " /top/", " /option/"] {
        assert!(!index.iter().any(|row| row.ends_with(path)), "{path}: {index:?}");
    }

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
    assert_eq!(
        seen["priced"],
        json!({
            "announced": ["/catalog/", "/catalog/?media=nvme", "/top/", "/drives/alpha/"],
            "drive": "Alpha: 12.5 USD, 0 in stock",
        }),
        "{seen}"
    );
    assert_eq!(seen["rolled back"]["announced"], json!(null), "{seen}");
    assert_eq!(seen["rolled back"]["drive"], "Alpha: 12.5 USD, 0 in stock", "{seen}");
    assert_eq!(seen["rolled back"]["top"], "Delta", "{seen}");
    assert_eq!(
        seen["global"],
        json!({
            "announced": ["/catalog/", "/catalog/?media=nvme", "/drives/alpha/", "/drives/beta/"],
            "catalog": "EUR",
            "drive": "Alpha: 12.5 EUR, 0 in stock",
        }),
        "{seen}"
    );
    assert_eq!(
        seen["global option"],
        json!({ "announced": ["/catalog/", "/drives/alpha/"], "catalog": "GBP" }),
        "{seen}"
    );

    for (path, answer) in seen["junk"]["answers"].as_object().unwrap() {
        assert_eq!(answer, &json!([200, private, "no-cache"]), "{path}: {seen}");
    }
    assert_eq!(seen["junk"]["recorded"], json!([]), "{seen}");
    assert_eq!(seen["junk"]["announced"], json!([]), "{seen}");
    for (path, answer) in seen["tagged"]["answers"].as_object().unwrap() {
        assert_eq!(answer, &json!([200, shared, "cache"]), "{path}: {seen}");
    }
    assert_eq!(seen["tagged"]["recorded"], json!([]), "{seen}");
    assert_eq!(seen["tagged"]["tagged"], json!([]), "{seen}");
    assert_eq!(
        seen["tagged"]["twins"],
        json!({
            "/drives/alpha/?utm_source=x&fbclid=1": ["/drives/alpha.md", "/drives/alpha.md"],
            "/catalog/?utm_campaign=y&media=nvme": ["/catalog.md?media=nvme", "/catalog.md?media=nvme"],
        }),
        "{seen}"
    );
    assert_eq!(
        seen["variants"],
        json!({
            "max": 20,
            "shared": 18,
            "private": 4,
            "recorded": 20,
            "announced": 20,
            "whole host": false,
            "recorded one": shared,
            "over the limit": private,
            "after two windows": shared,
            "recorded then": 3,
        }),
        "{seen}"
    );
}

#[test]
fn imported_stylesheets_and_images_serve_from_the_app_plugin() {
    let project = fixture("app-assets", "serve");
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
    assert_eq!(files("about"), ["site", "page", "counter"], "{seen}");
    assert_eq!(files("plain"), ["site"], "{seen}");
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
    }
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
    assert_eq!(seen["about"]["links"][0]["inline"], true);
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
    assert_eq!(entries.len(), 5, "{:?}", entries.keys().collect::<Vec<_>>());
    let theme_css = String::from_utf8(theme_out).unwrap();
    assert!(
        theme_css.contains(&format!("url(\"./{font_file}?v=1#f\")")),
        "{theme_css}"
    );
    assert!(theme_css.contains(&format!("url(./{hero_file})")), "{theme_css}");
    assert!(theme_css.contains("url(/public-root.png)"), "{theme_css}");
    let card_css = String::from_utf8(card_out).unwrap();
    assert_eq!(card_css, format!(".card_card{{background-image:url('./{tile_file}')}}"));
    let functions = std::fs::read_to_string(
        project.join("sp/dist/wp-content/plugins/spacepress-app-binassets/sp/app/functions.php"),
    )
    .unwrap();
    assert!(
        functions.contains(&format!("\\SpacePress\\Assets::url( '{font_file}' )")),
        "{functions}"
    );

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
    let pixels = image::RgbImage::from_fn(800, 400, |x, y| image::Rgb([x as u8, y as u8, (x ^ y) as u8]));
    let mut png_bytes = std::io::Cursor::new(Vec::new());
    pixels.write_to(&mut png_bytes, image::ImageFormat::Png).unwrap();
    let png_bytes = png_bytes.into_inner();
    let woff2_bytes: Vec<u8> = vec![b'w', b'O', b'F', b'2', 0x00, 0xff, 0x01, 0x02];
    let ttf_bytes: Vec<u8> = vec![0x00, 0x01, 0x00, 0x00, 0xaa, 0xbb];
    std::fs::write(project.join("sp/app/hero.png"), &png_bytes).unwrap();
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
        "\"use client\";\nimport { useState } from \"react\";\nimport icon from \"./icon.svg\";\nimport inlineIcon from \"./icon.svg?inline\";\nexport function Badge() {\n  const [alt, setAlt] = useState(false);\n  return <button type=\"button\" onClick={() => setAlt(!alt)}><img className=\"client-img\" src={alt ? inlineIcon : icon} alt=\"Badge\" /></button>;\n}\n",
    )
    .unwrap();
    std::fs::write(
        project.join("sp/app/page.tsx"),
        "import { Image } from \"spacepress/app\";\nimport \"./small.css\";\nimport \"./large.css\";\nimport heroUrl from \"./hero.png\";\nimport heroMeta from \"./hero.png?meta\";\nimport heroInline from \"./hero.png?inline\";\nimport rawNote from \"./note.txt?raw\";\nimport standaloneCssUrl from \"./standalone.css?url\";\nimport clientScriptUrl from \"./client.js?url\";\nimport iconUrl from \"../components/icon.svg\";\nimport { Badge } from \"../components/Badge\";\nexport const metadata = {\n  openGraph: { image: heroUrl },\n  links: [{ rel: \"icon\", href: iconUrl, type: \"image/svg+xml\" }],\n  scripts: [clientScriptUrl],\n};\nexport default function Home() {\n  return (\n    <main data-raw={rawNote} data-css-url={standaloneCssUrl}>\n      <Image className=\"priority-img\" src={heroMeta} alt=\"Hero\" priority />\n      <Image className=\"lazy-img\" src={heroUrl} alt=\"Lazy\" />\n      <img className=\"plain-img\" src={heroUrl} alt=\"Plain\" />\n      <img className=\"inline-img\" src={heroInline} alt=\"Inline\" />\n      <Badge />\n    </main>\n  );\n}\n",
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
    let externals = seen["externalStyles"].as_array().unwrap();
    assert_eq!(externals.len(), 1, "{seen}");
    assert!(externals[0]["file"].as_str().unwrap().starts_with("large-"), "{seen}");
    assert_eq!(externals[0]["status"], 200);
    let preloads = seen["preloads"].as_array().unwrap();
    assert_eq!(preloads.len(), 2, "{seen}");
    let font_preload = preloads.iter().find(|p| p["as"] == "font").unwrap();
    assert_eq!(font_preload["type"], "font/woff2");
    assert_eq!(font_preload["crossorigin"], "anonymous");
    assert!(
        font_preload["file"].as_str().unwrap().ends_with(".woff2"),
        "{font_preload}"
    );
    assert_eq!(font_preload["status"], 200);
    let img_preload = preloads.iter().find(|p| p["as"] == "image").unwrap();
    assert_eq!(img_preload["fetchpriority"], "high");
    assert!(
        img_preload["file"].as_str().unwrap().starts_with("hero-"),
        "{img_preload}"
    );
    assert_eq!(img_preload["status"], 200);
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
    assert_eq!(
        seen["preloads"]
            .as_array()
            .unwrap()
            .iter()
            .find(|p| p["as"] == "image")
            .unwrap()["srcset"],
        srcset
    );
    assert_eq!(seen["raw"], "hello raw text");
    assert_eq!(seen["cssUrlStatus"], 200);
    assert!(seen["cssUrlFile"].as_str().unwrap().starts_with("standalone-"));
    let client_icon = seen["clientConfigAssets"]["icon"].as_str().unwrap();
    assert!(
        client_icon.contains("/wp-content/plugins/spacepress-app-modernassets/sp/app/assets/icon-"),
        "{client_icon}"
    );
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

#[test]
fn doctor_finds_broken_links_and_anchors_on_a_site() {
    let project = fixture("docs-kind", "links");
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
    let (sources, compiled) = (work.path().join("sources"), work.path().join("compiled"));
    for args in [
        vec![
            "sources".as_ref(),
            project.as_os_str(),
            "--out".as_ref(),
            sources.as_os_str(),
        ],
        vec![
            "compile-sources".as_ref(),
            sources.as_os_str(),
            compiled.as_os_str(),
            project.as_os_str(),
        ],
    ] {
        let out = first().args(&args).output().unwrap();
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    }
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
    assert_eq!(
        report["data"]["links"],
        serde_json::json!([
            { "on": "/docs/links", "href": "/docs/introduction#no-such-heading", "problem": "/docs/introduction has no element with id \"no-such-heading\"" },
            { "on": "/docs/links", "href": "/docs/nowhere", "problem": "answers 404" },
        ]),
        "{report}"
    );
}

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
    assert_eq!(index["description"], "apiref");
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

#[test]
fn docs_at_the_site_root() {
    let project = fixture("docs-root", "serve");
    build(&project);
    let work = tempfile::tempdir().unwrap();
    let (sources, compiled) = (work.path().join("sources"), work.path().join("compiled"));
    for args in [
        vec![
            "sources".as_ref(),
            project.as_os_str(),
            "--out".as_ref(),
            sources.as_os_str(),
        ],
        vec![
            "compile-sources".as_ref(),
            sources.as_os_str(),
            compiled.as_os_str(),
            project.as_os_str(),
        ],
    ] {
        let out = first().args(&args).output().unwrap();
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    }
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
    assert_eq!(seen["pages"]["/"], page(200, "Home"));
    assert_eq!(seen["pages"]["/getting-started/"], page(200, "Get started"));
    assert_eq!(seen["pages"]["/reference/"], page(200, "Reference"));
    assert_eq!(seen["pages"]["/reference/config/"], page(200, "Config API"));
    assert_eq!(seen["pages"]["/playground/"], page(200, "Playground"));
    assert_eq!(
        seen["bare"],
        serde_json::json!({ "status": 301, "h1": null, "location": "/reference/config/" })
    );
    for path in ["/roadmap/", "/reference/nothing/", "/nothing/", "/config/"] {
        assert_eq!(seen["pages"][path], page(404, "Not here"), "{path}");
    }
    assert_eq!(seen["permalink"], "/reference/config/");
    assert_eq!(seen["tree"], serde_json::json!(["/getting-started/", "/reference/"]));
    assert_eq!(seen["next"], "/reference/");
    assert_eq!(
        seen["sitemap"],
        serde_json::json!(["/getting-started/", "/reference/", "/reference/config/"])
    );
    assert_eq!(
        seen["wordpress"],
        serde_json::json!({ "/wp-login.php": 200, "/feed/": 200, "/llms.txt": 200, "/robots.txt": 200, "/getting-started.md": 200, "/reference/config.md": 200 })
    );
    assert_eq!(seen["twin"], true);
    assert_eq!(
        seen["wordpress pages"],
        serde_json::json!({ "/about/": [200, true], "/news/": [200, true], "/about.md": [200, true], "/news.md": [200, true] })
    );
    for (path, answer) in seen["hidden"].as_object().unwrap() {
        assert_eq!(answer, &serde_json::json!([404, false]), "{path}");
    }
    assert_eq!(seen["hidden"].as_object().unwrap().len(), 13);
    assert!(
        seen["reserved permalink"].as_str().unwrap().contains("?post_type="),
        "{seen}"
    );
    assert_eq!(seen["page wins"], serde_json::json!([200, true, false]));
    assert_eq!(seen["post to a page"], 200);
    assert_eq!(seen["case"], serde_json::json!([301, "/reference/config/"]));
    assert_eq!(
        seen["link templates"],
        serde_json::json!({ "/about/": null, "/reference/config": null, "/playground": "sp-page" })
    );
}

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
    for (path, kept) in seen["wordpress"].as_object().unwrap() {
        assert_eq!(kept, true, "{path}");
    }
    assert_eq!(seen["beside a dynamic route"], 200);
    assert_eq!(seen["home"], false);
    assert_eq!(seen["about"], serde_json::json!([200, true, false]));
    assert_eq!(
        seen["about links"],
        serde_json::json!({ "file": "/logo.svg", "nested": "/files/blog.json", "page": "/about/" })
    );
    for (path, answer) in seen["refused"].as_object().unwrap() {
        assert_eq!(answer, &serde_json::json!([true, false]), "{path}");
    }
    assert_eq!(seen["refused"].as_object().unwrap().len(), 15);
    assert_eq!(seen["head"], serde_json::json!([200, "", "11"]));
    assert_eq!(
        seen["wellKnown"],
        serde_json::json!({
            "cache": "public, max-age=300",
            "notModified": [304, 304, 304, 304, 200, 200, 200, 200],
            "cors": ["*", "*", null]
        })
    );
    assert_eq!(seen["post"], 405);
    assert_eq!(
        seen["cleaned"],
        serde_json::json!({
            "logoRemoved": true,
            "filesDirRemoved": true,
            "existingStillThere": "real-root-file"
        })
    );
}

#[test]
fn docs_kind_serves_a_folder_tree_with_navigation() {
    let project = fixture("docs-kind", "serve");
    build(&project);
    let work = tempfile::tempdir().unwrap();
    let (sources, compiled) = (work.path().join("sources"), work.path().join("compiled"));
    let step = |args: &[&std::ffi::OsStr]| {
        let out = first().args(args).output().unwrap();
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    };
    step(&[
        "sources".as_ref(),
        project.as_os_str(),
        "--out".as_ref(),
        sources.as_os_str(),
    ]);
    step(&[
        "compile-sources".as_ref(),
        sources.as_os_str(),
        compiled.as_os_str(),
        project.as_os_str(),
    ]);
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
                "wp-embed-responsive",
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
    let paged = &wordpress["paged"];
    let doc =
        serde_json::json!({ "id": paged["expected id"], "type": "sp_docs", "is_404": false, "is_singular": true });
    assert_eq!(
        (&paged["status"], &paged["resolved"], &paged["query"]),
        (&serde_json::json!(200), &doc, &doc),
        "{paged}"
    );
    assert_eq!(paged["cache"], "private, no-store, max-age=0", "{paged}");
    assert!(
        !paged["body"]
            .as_array()
            .unwrap()
            .contains(&serde_json::json!("error404")),
        "{paged}"
    );
    let missing = &wordpress["missing"];
    let not_found = serde_json::json!({ "id": 0, "type": null, "is_404": true, "is_singular": false });
    assert_eq!(missing["status"], 404);
    assert_eq!(missing["resolved"], not_found);
    assert_eq!(missing["query"], not_found);
    assert_eq!(
        missing["body"],
        serde_json::json!(["error404", "wp-embed-responsive", "spacepress-app"])
    );
    assert_eq!(missing["cache"], "private, no-store, max-age=0");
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
    assert_eq!(
        wordpress["case"],
        serde_json::json!({ "status": 301, "location": "/docs/guides/install/" })
    );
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
    assert_eq!(seen["roadmap"], 404);
    assert_eq!(seen["twin draft"], 404);
    assert_eq!(seen["install as editor"]["tree"], tree("Install", &["Guides"]));
    assert_eq!(seen["roadmap as editor"]["status"], 200);
    assert_eq!(seen["roadmap as editor"]["cache"], "private, no-store, max-age=0");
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
    assert_eq!(seen["under a draft"], serde_json::json!([404, 404]));
    assert_eq!(seen["under a draft moved"], serde_json::json!([404, 404, 404]));
    assert_eq!(seen["under a draft resolved"], not_found);
    assert_eq!(seen["page with a doc slug"], serde_json::json!([200, ["Introduction"]]));
    let pages = &seen["pages at a doc path"];
    is_doc(&pages["top"], "/docs/introduction beside a Page `introduction`");
    is_doc(
        &pages["nested"],
        "/docs/guides/install beside a Page at `guides/install`",
    );
    assert_eq!(pages["nested"]["h1"], serde_json::json!(["Install"]));
    assert_eq!(pages["nested"]["location"], serde_json::Value::Null);
    assert_eq!(pages["the page itself"], serde_json::json!([200, true]));
    assert_eq!(
        seen["same slug elsewhere"],
        serde_json::json!([["Install again"], ["Install"]])
    );
    assert_eq!(seen["heading ids"], serde_json::json!([]));
    assert_eq!(seen["heading id cases"], 17);
    assert_eq!(seen["own ids"], serde_json::json!(["why-1", "why", "why-2"]));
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
    assert_eq!(
        seen["blocks rendered"],
        serde_json::json!([
            200,
            "<aside class=\"callout callout-warning\" role=\"note\"><p class=\"callout-title\">Before you start</p><div class=\"callout-body\"> <p class=\"wp-block-paragraph\">Back up the <b>database</b>.</p> <ul class=\"wp-block-list\"> <li>Export it</li> <li>Keep a copy</li> </ul> </div></aside>",
            "<span class=\"badge\">New<b> 3</b></span>",
        ])
    );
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
    let twin = seen["blocks twin"].as_str().unwrap();
    assert!(
        twin.contains("Before you start\n\nBack up the **database**.") && !twin.contains("<Callout"),
        "{twin}"
    );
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
    assert_eq!(
        seen["blocks list"],
        serde_json::json!([
            { "heading": "Pick one", "tiers": [{ "name": "Free {beta}", "price": 0 }, { "name": "Pro", "price": 9 }] },
            "<section class=\"plans\"><h2>Pick one</h2><ul><li class=\"tier\"><b>Free {beta}</b> $0</li><li class=\"tier\"><b>Pro</b> $9</li></ul></section>",
            "<Plans heading=\"Pick one\" tiers={[{\"name\":\"Free {beta}\",\"price\":0},{\"name\":\"Pro\",\"price\":9}]} />\n"
        ])
    );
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
    assert_eq!(
        seen["blocks closer"],
        serde_json::json!([2, true, { "label": "a } --> b" }, "<Badge label=\"a } --&gt; b\" />\n"]),
        "{seen}"
    );
    assert_eq!(seen["blocks legacy render"], serde_json::json!([true, false]), "{seen}");
    assert_eq!(
        seen["blocks legacy back"], "<Plans heading=\"Old\" tiers={[{\"name\":\"Pro\",\"price\":0}]} />\n",
        "{seen}"
    );
    assert_eq!(
        seen["blocks key preview"],
        serde_json::json!([200, "<span class=\"glyph\">★</span>"]),
        "{seen}"
    );
    assert!(seen["blocks fenced"].as_str().unwrap().starts_with("<!-- wp:code"));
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
    let code = &seen["code"];
    assert_eq!(code["status"], 200);
    assert_eq!(code["titles"], serde_json::json!(["spacepress.config.ts", "pnpm"]));
    assert_eq!(
        code["keywords"],
        serde_json::json!(["import", "from", "export", "default"])
    );
    assert_eq!(code["tabs"], serde_json::json!(["sh", "pnpm"]));
    assert_eq!(
        code["panels"],
        serde_json::json!(["npm install first", "pnpmpnpm add first"])
    );
    assert_eq!(code["plain"], "plain <b>text</b>");
    assert_eq!(code["plain spans"], 0);
    assert_eq!(code["stylesheet"], 1);
    assert_eq!(code["scripts"], serde_json::json!([]));
    assert_eq!(seen["code css"], serde_json::json!([200, true, true, true]));
    assert_eq!(
        seen["code back"],
        "Edit the config.\n\n```ts title=\"spacepress.config.ts\" {2}\nimport { defineConfig } from \"spacepress\";\nexport default defineConfig({ name: \"docs\" });\n```\n\n```sh group=\"install\"\nnpm install first\n```\n\n```sh title=\"pnpm\" group=\"install\"\npnpm add first\n```\n\n```text\nplain <b>text</b>\n```\n"
    );
    assert_eq!(
        seen["api"],
        serde_json::json!([["introduction", null, 1], ["guides", null, 2]])
    );
}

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
        let _ = std::fs::remove_dir_all(&dir);
        std::fs::create_dir_all(dir.join("sp")).unwrap();
        std::fs::write(
            dir.join("spacepress.config.ts"),
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({});\n",
        )
        .unwrap();
        std::fs::write(dir.join("sp/schema.ts"), &schema).unwrap();
        let out = first().arg("check").arg(&dir).output().unwrap();
        let stderr = String::from_utf8_lossy(&out.stderr);
        assert_eq!(out.status.code(), Some(1), "{message}: should fail:\n{stderr}");
        assert!(stderr.contains(message), "expected {message:?} in:\n{stderr}");
        assert!(stderr.contains("--> sp/schema.ts:"), "{stderr}");
    }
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
            std::fs::write(path, format!("---\ntitle: {text}\n---\n")).unwrap();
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
            !out.status.success() && stderr.contains(message),
            "expected {message:?} in:\n{stderr}"
        );
    }
    let _ = std::fs::remove_dir_all(&dir);
}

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
        let _ = std::fs::remove_dir_all(&dir);
        std::fs::create_dir_all(dir.join("sp/components")).unwrap();
        std::fs::write(
            dir.join("spacepress.config.ts"),
            "import { defineConfig } from \"spacepress\";\nexport default defineConfig({});\n",
        )
        .unwrap();
        std::fs::write(dir.join("sp/components/Card.tsx"), component).unwrap();
        let out = first().arg("check").arg(&dir).output().unwrap();
        let stderr = String::from_utf8_lossy(&out.stderr);
        assert_eq!(out.status.code(), Some(1), "{message}: should fail:\n{stderr}");
        assert!(stderr.contains(message), "expected {message:?} in:\n{stderr}");
        assert!(stderr.contains("--> sp/components/Card.tsx"), "{stderr}");
    }
    let _ = std::fs::remove_dir_all(&dir);
}

#[test]
fn component_blocks_edit_in_the_block_editor() {
    assert!(
        root()
            .join("tests/differential/client/node_modules/playwright-core")
            .is_dir(),
        "run: npm ci --prefix tests/differential/client && npx --prefix tests/differential/client playwright-core install chromium-headless-shell"
    );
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
    assert_eq!(
        seen["types"],
        serde_json::json!({
            "docskind/badge": ["count", "label"],
            "docskind/callout": ["title", "type"],
            "docskind/plans": ["ctaHref", "ctaLabel", "heading", "image", "tiers"]
        }),
        "{seen}"
    );
    assert_eq!(
        seen["badgePreview"],
        "<span class=\"badge\"><span data-sp-edit=\"label\">New</span><b> 3</b></span>"
    );
    assert_eq!(seen["badgeFields"], serde_json::json!([1, 1]), "{seen}");
    assert_eq!(
        seen["badgeEdited"],
        "<span class=\"badge\"><span data-sp-edit=\"label\">Fresh</span><b> 4</b></span>"
    );
    assert_eq!(seen["calloutInner"], "Mind the gap.");
    assert_eq!(seen["calloutFields"], serde_json::json!([1, 1]), "{seen}");
    assert_eq!(seen["calloutPlaced"], 1, "{seen}");
    assert_eq!(seen["statusEmpty"], "<Status />");
    assert_eq!(seen["statusKind"], serde_json::json!(["", "live", null]));
    assert_eq!(seen["statusCleared"], serde_json::Value::Null);
    assert_eq!(
        seen["plansAttributes"],
        serde_json::json!({
            "heading": "Pick",
            "ctaLabel": "Start",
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
            "<section class=\"plans\"><h2>Pick</h2><ul><li class=\"tier\"><b>Team</b> $9</li><li class=\"tier\"><b>Free</b> $0</li></ul><a class=\"cta\" href=\"/signup\">Start</a></section>"
        ]),
        "{seen}"
    );
}

#[test]
fn docs_example_reads_in_the_browser() {
    assert!(
        root()
            .join("tests/differential/client/node_modules/playwright-core")
            .is_dir(),
        "run: npm ci --prefix tests/differential/client && npx --prefix tests/differential/client playwright-core install chromium-headless-shell"
    );
    let work = tempfile::tempdir().unwrap();
    let project = work.path().join("docs");
    copy(&root().join("examples/docs"), &project);
    build(&project);
    let (sources, compiled) = (work.path().join("sources"), work.path().join("compiled"));
    for args in [
        vec![
            "sources".as_ref(),
            project.as_os_str(),
            "--out".as_ref(),
            sources.as_os_str(),
        ],
        vec![
            "compile-sources".as_ref(),
            sources.as_os_str(),
            compiled.as_os_str(),
            project.as_os_str(),
        ],
    ] {
        let out = first().args(&args).output().unwrap();
        assert!(out.status.success(), "{}", String::from_utf8_lossy(&out.stderr));
    }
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

#[test]
fn docs_example_exports_to_a_static_site() {
    assert!(
        root()
            .join("tests/differential/client/node_modules/playwright-core")
            .is_dir(),
        "run: npm ci --prefix tests/differential/client && npx --prefix tests/differential/client playwright-core install chromium-headless-shell"
    );
    let work = tempfile::tempdir().unwrap();
    let project = work.path().join("docs");
    copy(&root().join("examples/docs"), &project);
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
    let not_found = read("404.html");
    let urls: Vec<String> = regex::Regex::new(r#"(?:src="|":")(/[^"?]+\.js)"#)
        .unwrap()
        .captures_iter(&not_found)
        .map(|c| c[1].replace("\\/", "/"))
        .collect();
    assert!(urls.iter().any(|u| u.contains("/block-library/")), "{urls:?}");
    for url in &urls {
        assert!(
            files.iter().any(|f| format!("/{f}") == *url),
            "404.html loads {url}, missing from {files:?}"
        );
    }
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

#[test]
fn static_export_from_a_hosted_site() {
    assert!(
        root()
            .join("tests/differential/client/node_modules/playwright-core")
            .is_dir(),
        "run: npm ci --prefix tests/differential/client && npx --prefix tests/differential/client playwright-core install chromium-headless-shell"
    );
    let project = fixture("app-export-site", "site");
    build(&project);
    let mut cms = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/wp.php"))
        .arg("serve")
        .arg(project.join("sp/dist/wp-content"))
        .arg("chief=editor")
        .env("SP_WP_THEMES", "1")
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
    let counted = call("GET", "/cheers", serde_json::json!({}));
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

#[test]
fn static_export_refuses_what_needs_a_server() {
    let work = tempfile::tempdir().unwrap();
    let project = work.path();
    let write = |path: &str, source: &str| {
        let path = project.join(path);
        std::fs::create_dir_all(path.parent().unwrap()).unwrap();
        std::fs::write(path, source).unwrap();
    };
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
    write(
        "sp/app/page.tsx",
        "import { redirect } from \"spacepress/app\";\nexport default function Home() { redirect(\"/elsewhere\"); }\n",
    );
    let out = first().arg("export").arg(project).output().unwrap();
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert_eq!(out.status.code(), Some(1), "{stderr}");
    assert!(stderr.contains("/ (app//) redirects to"), "{stderr}");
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
        copy(&source.join(name), &project.join(name));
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

fn docs_read_as_published(seen: &serde_json::Value, url: &str, canonical: &str, slash: &str) {
    assert_eq!(seen["errors"], serde_json::json!([]), "{seen}");
    assert_eq!(seen["home"], "SpacePress docs");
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
    assert_eq!(
        seen["toc"],
        serde_json::json!([
            ["What you get", "#what-you-get", true],
            ["How these docs work", "#how-these-docs-work", true]
        ])
    );
    assert_eq!(seen["badge"], "New");
    assert_eq!(
        seen["install"],
        serde_json::json!({ "path": format!("/docs/guides/install{slash}"), "prev": "← Guides", "next": "Deploy →", "open": "Guides", "current": "Install" })
    );
    assert_eq!(seen["space"], serde_json::json!(["Guides", "Deploy", "To a Space"]));
    assert_eq!(
        seen["callout"],
        serde_json::json!(["callout callout-tip", "Before you start", "Node 22"])
    );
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
    assert_eq!(seen["draft"], 404);
    assert_eq!(seen["draftInTree"], false);
    assert_eq!(
        seen["about"],
        serde_json::json!(["About · SpacePress docs", "SpacePress"])
    );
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
    for surface in ["page", "kind api", "route"] {
        assert_eq!(seen["anonymous"][surface], public, "{surface}: {seen}");
        assert_eq!(seen["editor"][surface], both, "{surface}: {seen}");
    }
    assert_eq!(
        (&seen["anonymous"]["layout"], &seen["editor"]["layout"]),
        (&serde_json::json!(1), &serde_json::json!(2))
    );
    assert_eq!(
        (&seen["anonymous"]["twin"], &seen["editor"]["twin"]),
        (&public, &public)
    );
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
    assert_eq!(
        seen["anonymous"]["page cache"],
        "public, max-age=0, s-maxage=300, must-revalidate"
    );
    assert_eq!(seen["editor"]["page cache"], "private, no-store, max-age=0");
    assert_eq!(seen["anonymous after editor"], public);
}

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
    let stdout = String::from_utf8_lossy(&out.stdout);
    let seen: serde_json::Value = serde_json::from_str(
        stdout
            .lines()
            .skip_while(|l| !l.starts_with('{'))
            .collect::<Vec<_>>()
            .join("\n")
            .as_str(),
    )
    .unwrap_or_else(|_| panic!("{stdout}"));
    let url = |path: &str| -> String {
        let link = seen["pages"]["/"]["link"].as_str().unwrap();
        format!("{}{path}", link.trim_end_matches('/'))
    };
    let routes: Vec<&String> = seen["pages"].as_object().unwrap().keys().collect();
    assert_eq!(routes, ["(site)/about", "/", "account", "broken", "notes"], "{seen}");
    for (route, path) in [("(site)/about", "/about/"), ("/", "/"), ("notes", "/notes/")] {
        let page = &seen["pages"][route];
        assert_eq!(
            (page["status"].as_str(), page["link"].as_str(), page["meta"].as_str()),
            (Some("publish"), Some(url(path).as_str()), Some(route)),
            "{route}"
        );
    }
    assert_eq!(seen["pages"]["account"]["status"], "private");
    assert_eq!(seen["pages"]["/"]["title"], "Home");
    assert_eq!(seen["front"], serde_json::json!(["page", true]));
    assert_eq!(seen["canonical"], url("/notes/"));
    for title in ["Home", "Notes", "About", "Account", "Broken"] {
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
    assert_eq!(seen["can edit"], serde_json::json!([false, false, true]));
    assert_eq!(seen["after bypass"], serde_json::json!(["Notes", "publish"]));
    assert_eq!(seen["menu"], serde_json::json!([url("/about/")]));
    assert_eq!(seen["adopted"], true);
    assert_eq!(seen["page_id redirect"], serde_json::json!([301, url("/about/")]));
    assert_eq!(seen["slug redirect"], serde_json::json!([301, url("/")]));
    assert_eq!(
        (&seen["about"], &seen["native"]),
        (&serde_json::json!(200), &serde_json::json!(200))
    );
    assert_eq!(
        (&seen["body class"], &seen["home body class"]),
        (&serde_json::json!(true), &serde_json::json!(true))
    );
    assert_eq!(
        (&seen["sitemap pages"], &seen["sitemap app"]),
        (&serde_json::json!(4), &serde_json::json!(3))
    );
}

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
    let json: String = stdout
        .lines()
        .skip_while(|l| !l.starts_with('{'))
        .collect::<Vec<_>>()
        .join("\n");
    let seen: serde_json::Value = serde_json::from_str(&json).unwrap_or_else(|_| panic!("{stdout}"));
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

#[test]
fn login_tsx_is_the_sign_in_page() {
    let project = fixture("login-page", "compile");
    build(&project);
    let schema =
        std::fs::read_to_string(project.join("sp/dist/wp-content/plugins/spacepress-app-loginpage/sp/app/schema.php"))
            .unwrap();
    let functions = std::fs::read_to_string(
        project.join("sp/dist/wp-content/plugins/spacepress-app-loginpage/sp/app/functions.php"),
    )
    .unwrap();
    let form_args = functions
        .split_once("\\SpacePress\\Render\\LoginView::form(")
        .and_then(|(_, call)| call.split_once(')'))
        .map(|(args, _)| args.trim());
    assert_eq!(form_args, Some("'signin-form', 'Sign in', false, null"), "{functions}");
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

#[test]
fn one_sign_in_page_on_wordpress() {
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
        (&json(true), &json(true)),
        "{seen}"
    );
    assert_eq!(get["cache"], "private, no-store, max-age=0", "{seen}");
    assert_eq!(seen["wrong password"]["errors"], json([generic]), "{seen}");
    assert_eq!(seen["wrong password"]["inputs"]["log"], "ana", "{seen}");
    assert!(
        seen["wrong password"]["inputs"]["redirect_to"]
            .as_str()
            .unwrap()
            .ends_with("/account/"),
        "{seen}"
    );
    assert_eq!(seen["unknown user"]["errors"], json([generic]), "{seen}");
    assert_eq!(seen["sign in"]["status"], 302, "{seen}");
    assert!(
        seen["sign in"]["location"].as_str().unwrap().ends_with("/account/"),
        "{seen}"
    );
    assert_eq!(seen["sign in"]["signed in"], true, "{seen}");
    assert_eq!(seen["account after sign in"], 200, "{seen}");
    assert_eq!(seen["logout"]["signed in"], false, "{seen}");
    assert_eq!(seen["loggedout"]["app"], "Sign in to Field Notes", "{seen}");
    assert_eq!(
        seen["loggedout"]["notices"],
        json(["Members only", "You are now logged out."]),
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
    assert_eq!(elsewhere["cache"], "private, no-store, max-age=0", "{seen}");
    assert_eq!(elsewhere["probe field"], true, "{seen}");
    assert_eq!(elsewhere["testcookie field"], false, "{seen}");
    assert_eq!(seen["form elsewhere sign in"]["signed in"], true, "{seen}");
    assert!(
        seen["form elsewhere sign in"]["location"]
            .as_str()
            .unwrap()
            .ends_with("/?from=home"),
        "{seen}"
    );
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
    assert_eq!(
        seen["guard bare"],
        serde_json::json!({ "status": 302, "to login": true }),
        "{seen}"
    );

    let step = &seen["mfa password step"];
    assert_eq!(
        (&step["second step"], &step["signed in"]),
        (&json(true), &json(false)),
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
    assert_eq!(seen["mfa wrong password"]["errors"], json([generic]), "{seen}");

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
        json(serde_json::Value::Null),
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
    assert_eq!(seen["mismatch"]["page"], 200, "{seen}");
    assert_eq!(seen["mismatch"]["account"], seen["mismatch"]["wu"], "{seen}");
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
    assert_eq!(
        seen["refresh after 24h"],
        serde_json::json!({ "refresh": 200, "expired secret": true, "browser": 200, "new cookie": true }),
        "{seen}"
    );
    assert_eq!(
        seen["parallel first requests"],
        serde_json::json!({ "rotated": true, "earlier cookie": 200, "later cookie": 200 }),
        "{seen}"
    );
    assert_eq!(seen["rest mismatch"]["account"], seen["rest mismatch"]["wu"], "{seen}");
    assert_eq!(
        seen["mfa enable"],
        serde_json::json!({ "status": 200, "this browser": true, "other session": false, "still signed in": 200 }),
        "{seen}"
    );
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
    assert_eq!(
        seen["before schema 4"],
        serde_json::json!({ "status": 503, "retry after": "30", "to login": false, "authorize": 503, "identity cookie": false, "signed out still to login": true }),
        "{seen}"
    );
}

#[test]
fn one_sign_in_page_under_a_subdirectory() {
    let project = fixture("login-page", "subdir");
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
    for key in ["guard", "guard slash"] {
        assert_eq!(
            seen[key],
            serde_json::json!({ "status": 302, "back": format!("{url}/account/?tab=1") }),
            "{key}: {seen}"
        );
    }
    assert_eq!(seen["login redirect"], format!("{url}/account/"), "{seen}");
}

fn json<T: serde::Serialize>(v: T) -> serde_json::Value {
    serde_json::to_value(v).unwrap()
}

#[test]
fn pages_render_in_block_templates() {
    let project = fixture("block-templates", "serve");
    build(&project);
    let without_login = fixture("block-templates", "no-login");
    copy(
        &project.join("sp/_generated/migrations"),
        &without_login.join("sp/_generated/migrations"),
    );
    std::fs::remove_file(without_login.join("sp/app/login.tsx")).unwrap();
    build(&without_login);
    let out = Command::new("php")
        .args(["-d", "memory_limit=512M"])
        .arg(root().join("tests/php/block_templates.php"))
        .arg(project.join("sp/dist/wp-content"))
        .arg(without_login.join("sp/dist/wp-content"))
        .env("SP_WP_THEMES", "1")
        .output()
        .unwrap();
    let _ = std::fs::remove_dir_all(&project);
    let _ = std::fs::remove_dir_all(&without_login);
    assert!(
        out.status.success(),
        "{}{}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let seen: serde_json::Value =
        serde_json::from_slice(&out.stdout).unwrap_or_else(|_| panic!("{}", String::from_utf8_lossy(&out.stdout)));
    assert_eq!(seen["block theme"], true, "{seen}");
    let home = &seen["home"];
    for (key, want) in [
        ("status", json(200)),
        ("title", json("Home · Field Notes")),
        ("titles", json(1)),
        ("description", json("Notes.")),
        ("canonicals", json(1)),
        ("theme header", json(1)),
        ("theme footer", json(1)),
        ("site blocks", json(1)),
        ("region in template", json(1)),
        ("page", json("Home")),
        ("root layout", json(0)),
        ("global styles", json(true)),
        ("router module", json(true)),
        ("cache", json("public, max-age=0, s-maxage=300, must-revalidate")),
    ] {
        assert_eq!(home[key], want, "home {key}: {seen}");
    }
    assert_eq!(seen["home list"], true, "{seen}");
    assert_eq!(
        seen["home query"],
        serde_json::json!({
            "fields": "all",
            "cache_results": true,
            "update_post_term_cache": true,
            "update_post_meta_cache": true
        })
    );
    assert_eq!(
        (&seen["notes"]["title"], &seen["notes"]["theme header"]),
        (&json("Notes · Field Notes"), &json(1)),
        "{seen}"
    );
    let studio = &seen["studio"];
    assert_eq!(
        (
            &studio["theme header"],
            &studio["theme footer"],
            &studio["own footer"],
            &studio["root layout"],
            &studio["region in template"]
        ),
        (&json(1), &json(0), &json(true), &json(1), &json(1)),
        "{seen}"
    );
    let bare = &seen["bare"];
    assert_eq!(
        (
            &bare["theme header"],
            &bare["theme footer"],
            &bare["root layout"],
            &bare["page"]
        ),
        (&json(0), &json(0), &json(1), &json("Bare")),
        "{seen}"
    );
    assert_eq!(seen["guard"]["status"], 302, "{seen}");
    assert!(
        seen["guard"]["location"]
            .as_str()
            .unwrap_or_default()
            .contains("/wp-login.php?redirect_to="),
        "{seen}"
    );
    let missing = &seen["404"];
    assert_eq!(
        (
            &missing["status"],
            &missing["title"],
            &missing["page"],
            &missing["theme header"],
            &missing["theme footer"]
        ),
        (
            &json(404),
            &json("Not found · Field Notes"),
            &json("No such page"),
            &json(1),
            &json(1)
        ),
        "{seen}"
    );
    assert_eq!(
        seen["templates"],
        serde_json::json!({
            "404": { "source": "theme", "page block": true },
            "sp-page": { "source": "plugin", "page block": true },
            "sp-blank": { "source": "plugin", "page block": true },
            "sp-login": { "source": "plugin", "page block": true },
        }),
        "{seen}"
    );
    let login = &seen["login"];
    assert_eq!(
        (
            &login["status"],
            &login["app"],
            &login["wordpress page"],
            &login["theme header"],
            &login["title"]
        ),
        (
            &json(200),
            &json(true),
            &json(false),
            &json(1),
            &json("Sign in · Field Notes")
        ),
        "{seen}"
    );
    assert!(
        login["posts to"]
            .as_str()
            .unwrap_or_default()
            .ends_with("/wp-login.php"),
        "{seen}"
    );
    assert_eq!(
        (
            &seen["login wrong password"]["error"],
            &seen["login wrong password"]["theme header"]
        ),
        (&json(true), &json(1)),
        "{seen}"
    );
    assert_eq!(seen["login saved"], 200, "{seen}");
    let edited = &seen["login edited"];
    assert_eq!(
        (&edited["owner text"], &edited["app"], &edited["theme header"]),
        (&json(true), &json(true), &json(0)),
        "{seen}"
    );
    assert_eq!(
        (
            &seen["login edited wrong password"]["error"],
            &seen["login edited wrong password"]["owner text"]
        ),
        (&json(true), &json(true)),
        "{seen}"
    );
    let block = &seen["login block"];
    assert_eq!(
        (&block["owner text"], &block["app"], &block["button"]),
        (&json(true), &json(false), &json(true)),
        "{seen}"
    );
    assert!(
        block["posts to"]
            .as_str()
            .unwrap_or_default()
            .ends_with("/wp-login.php"),
        "{seen}"
    );
    assert_eq!(seen["login block wrong password"]["error"], true, "{seen}");
    assert_eq!(seen["login block sign in"]["status"], 302, "{seen}");
    assert!(
        seen["login block sign in"]["location"]
            .as_str()
            .unwrap_or_default()
            .ends_with("/account/"),
        "{seen}"
    );
    assert_eq!(
        seen["404 edited"],
        serde_json::json!({ "status": 404, "owner text": true, "page": "No such page" }),
        "{seen}"
    );
    let xss = &seen["xss"];
    assert_eq!(
        (&xss["status"], &xss["script"], &xss["titles"]),
        (&json(200), &json(false), &json(1)),
        "{seen}"
    );
    assert_eq!(
        xss["title"], "Notes </title><script>window.pwned=1</script> · Field Notes",
        "{seen}"
    );
    assert_eq!(
        seen["links"],
        serde_json::json!({ "page": "sp-page", "links": [["/notes/", "sp-page"], ["/bare/", "sp-blank"]] }),
        "{seen}"
    );
    assert_eq!(
        (&seen["studio"]["template"], &seen["bare"]["template"]),
        (&json("sp-blank"), &json("sp-blank")),
        "{seen}"
    );
    let group = &seen["group"];
    assert_eq!(
        (&group["page"], &group["group layout"], &group["theme header"]),
        (&json("Cart"), &json(true), &json(1)),
        "{seen}"
    );
    assert_eq!(
        seen["template part attrs"],
        serde_json::json!({ "tagline": false, "header": true }),
        "{seen}"
    );
    assert_eq!(
        seen["public login form"],
        serde_json::json!({ "status": 200, "form": true, "cache": "private, no-store, max-age=0" }),
        "{seen}"
    );
    assert_eq!(
        seen["trashed template"],
        serde_json::json!({ "login form": false, "theme header": 1, "page": "All notes" }),
        "{seen}"
    );
    assert_eq!(
        seen["template without page"],
        serde_json::json!({ "status": 200, "page": "Bare", "owner text": false, "theme header": 1 }),
        "{seen}"
    );
    assert_eq!(
        seen["page render dropped"],
        serde_json::json!({ "status": 200, "page": "Bare", "template": "sp-page", "dropped text": false, "descriptions": 1, "scripts": false, "hint first": [1, true] }),
        "{seen}"
    );
    assert_eq!(
        seen["no template places the page"],
        serde_json::json!({ "status": 200, "page": "Bare", "template": "document", "titles": 1, "descriptions": 1, "scripts": false, "hint first": [1, true] }),
        "{seen}"
    );
    assert_eq!(seen["render purge"], serde_json::json!([]), "{seen}");
    assert_eq!(seen["design purge"], serde_json::json!(["[\"\\/*\"]"]), "{seen}");
    assert_eq!(
        seen["login without login.tsx"],
        serde_json::json!({ "status": 200, "form": true, "app": false, "wordpress page": false }),
        "{seen}"
    );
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
    std::fs::write(
        project.join("sp/app/page.tsx"),
        r#"export const metadata = () => ({ scripts: [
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
        use sha2::Digest;
        let version: String = sha2::Sha256::digest(body)[..6]
            .iter()
            .map(|b| format!("{b:02x}"))
            .collect();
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
    let client_hash: String = {
        use sha2::Digest;
        sha2::Sha256::digest(&client)[..6]
            .iter()
            .map(|b| format!("{b:02x}"))
            .collect()
    };
    assert_eq!(seen["router.js"], runtime_hash.as_str(), "{seen}");
    assert_eq!(seen["live.js"], runtime_hash.as_str(), "{seen}");
    assert_eq!(seen["spacepress-client.js"], client_hash.as_str(), "{seen}");
    assert!(
        seen.as_object()
            .unwrap()
            .iter()
            .filter(|(name, _)| name.matches('.').count() == 2)
            .all(|(_, ver)| ver.is_null()),
        "{seen}"
    );
    let committed = std::fs::read(project.join("sp/_generated/client/client.js")).unwrap();
    assert!(
        client.len() * 2 < committed.len(),
        "{} vs {}",
        client.len(),
        committed.len()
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
        use sha2::Digest;
        let digest: String = sha2::Sha256::digest(&store)[..6]
            .iter()
            .map(|b| format!("{b:02x}"))
            .collect();
        assert_eq!(name.split('.').nth(1), Some(digest.as_str()), "{name}");
    }
    let htaccess = std::fs::read_to_string(plugins.join("spacepress-app-clients/sp/app/client/.htaccess")).unwrap();
    assert!(htaccess.contains("immutable"), "{htaccess}");
    assert!(htaccess.contains(r#"<FilesMatch "\.[0-9a-f]{12}\.js$">"#), "{htaccess}");
    let _ = std::fs::remove_dir_all(project);
}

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
