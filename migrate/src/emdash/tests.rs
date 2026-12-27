use super::*;

fn seed() -> Value {
    json!({
        "version": "1",
        "collections":[{"slug":"posts"}, {"slug":"pages", "urlPattern":"/{slug}"}],
        "content":{
            "posts":[{"id":"post-1","slug":"the-issue","data":{"title":"The issue"}}],
            "pages":[{"id":"page-1","slug":"about","data":{"title":"About us"}}]
        }
    })
}

fn convert(value: &Value, media: Option<&Path>) -> Result<BTreeMap<String, Vec<u8>>, Failure> {
    let dir = tempfile::tempdir().unwrap();
    let source = dir.path().join("seed.json");
    fs::write(&source, value.to_string()).unwrap();
    candidate(&source, media, None, &mut Vec::new())
}

#[test]
fn frontend_links_require_an_origin_accepted_by_the_compiler() {
    assert_eq!(
        frontend_origin("http://localhost:4321/").unwrap(),
        "http://localhost:4321"
    );
    for invalid in [
        "example.org",
        "http://example.org",
        "ftp://example.org",
        "https://user@example.org",
        "https://@example.org",
        "https://example.org/private",
        "https://example.org//",
        "https://example.org?view=1",
        "https://example.org/#intro",
    ] {
        let refusal = frontend_origin(invalid).unwrap_err();
        assert_eq!(refusal.pointer, "/frontend");
        assert!(!refusal.reason.contains(invalid));
    }
}

#[test]
fn official_seeds_reproduce_the_same_editable_records() {
    for name in ["blog", "starter"] {
        let path =
            Path::new(env!("CARGO_MANIFEST_DIR")).join(format!("../tests/emdash/official-sites/{name}/seed/seed.json"));
        let files = candidate(&path, None, None, &mut Vec::new()).unwrap();
        assert_eq!(files, candidate(&path, None, None, &mut Vec::new()).unwrap());
        let page: Value = serde_json::from_slice(&files["content/pages/about.json"]).unwrap();
        assert_eq!(page["title"], "About");
        assert_eq!(page["status"], "published");
    }
}

fn render(blocks: &[Value]) -> Result<String, Failure> {
    blocks::render(
        blocks,
        "/content",
        &mut schema::Values {
            candidate: &mut Candidate::default(),
            media: None,
            published: true,
            entries: &mut Vec::new(),
        },
    )
}

#[test]
fn spans_stay_text_inside_native_blocks() {
    let bullet = json!({"_type":"block","listItem":"bullet","level":1,"children":[{"_type":"span","text":"One"}]});
    let heading = json!({
        "_type":"block","style":"h3",
        "children":[{"_type":"span","text":"<a> & [gallery]\nnext","marks":["strong","ref"]}],
        "markDefs":[{"_type":"link","_key":"ref","href":"/guide?a=1&b=2"}]
    });
    let body = render(&[bullet.clone(), bullet, heading]).unwrap();
    assert_eq!(body.matches("<!-- wp:list -->").count(), 1);
    assert_eq!(body.matches("<!-- wp:list-item -->").count(), 2);
    assert!(body.contains(r#"<!-- wp:heading {"level":3} -->"#));
    assert!(
        body.contains(r#"<a href="/guide?a=1&amp;b=2"><strong>&lt;a&gt; &amp; &#91;gallery]<br>next</strong></a>"#)
    );
}

#[test]
fn nested_lists_number_only_the_siblings_in_their_scope() {
    // InlinePortableTextEditor emits the same starting number on each item.
    let number = |name, level, start| {
        json!({
            "_type":"block", "listItem":"number", "level":level, "listId":"shared", "listStart":start,
            "children":[{"_type":"span","text":name}]
        })
    };
    let root = number("First", 1, 1);
    let nested = number("Nested", 2, 5);
    let bullet = json!({"_type":"block","listItem":"bullet","level":3,"children":[{"_type":"span","text":"Detail"}]});
    let body = render(&[
        root.clone(),
        nested.clone(),
        bullet.clone(),
        number("Second", 1, 1),
        number("Other", 2, 7),
        json!({"_type":"code","language":"ts","code":"a < b && c\n[gallery]\nhttps://example.org\n"}),
        number("Third", 1, 1),
    ])
    .unwrap();
    assert!(body.starts_with("<!-- wp:list {\"ordered\":true} -->\n<ol class=\"wp-block-list\">"));
    assert!(body.contains("<li>First<!-- wp:list {\"ordered\":true,\"start\":5} -->"));
    assert!(body.contains("<li>Nested<!-- wp:list -->\n<ul class=\"wp-block-list\">"));
    assert!(body.contains("<li>Second<!-- wp:list {\"ordered\":true,\"start\":7} -->"));
    assert!(body.contains("<ol start=\"3\" class=\"wp-block-list\"><!-- wp:list-item -->\n<li>Third</li>"));
    assert!(body.contains("<!-- wp:code {\"className\":\"language-ts\"} -->\n<pre class=\"wp-block-code language-ts\"><code>a &lt; b &amp;&amp; c\n&#91;gallery]\nhttps:&#47;&#47;example.org\n</code></pre>"));
    assert_eq!(render(&[nested]).unwrap_err().pointer, "/content/0/level");
    assert_eq!(render(&[root.clone(), bullet]).unwrap_err().pointer, "/content/1/level");
    assert_eq!(
        render(&[root, number("Broken", 1, 4)]).unwrap_err().pointer,
        "/content/1/listStart"
    );
}

#[test]
fn inline_strike_marks_and_nonstandard_blocks_are_not_silently_discarded() {
    for mark in ["strike", "strikethrough", "strike-through"] {
        let body =
            render(&[json!({"_type":"block","children":[{"_type":"span","text":"Past","marks":[mark]}]})]).unwrap();
        assert!(body.contains("<p><s>Past</s></p>"));
    }
    for block in [
        json!({"_type":"code","language":"ts\" onclick=\"bad","code":"x"}),
        json!({"_type":"code","filename":"x.ts","code":"x"}),
        json!({"_type":"code","code":false}),
        json!({"_type":"block","listItem":"number","listStart":0,"children":[]}),
        json!({"_type":"block","listItem":"number","listStart":2147483648_u64,"children":[]}),
        json!({"_type":"block","listItem":"number","listId":" ","children":[]}),
        json!({"_type":"block","listItem":"bullet","listStart":2,"children":[]}),
        json!({"_type":"block","listItem":"checklist","children":[]}),
    ] {
        assert!(render(&[block]).is_err());
    }
}

#[test]
fn unsupported_or_ambiguous_content_is_refused() {
    for (path, value) in [
        ("/version", json!("2")),
        ("/content/posts/0/status", json!("scheduled")),
        ("/content/posts/0/locale", json!("es")),
        ("/content/posts/0/slug", json!("hello-world")),
        ("/content/posts/0/slug", json!("2025")),
        ("/content/pages/0/slug", json!("wp-json")),
        ("/content/pages/0/slug", json!("feed")),
        ("/content/pages/0/slug", json!("sample-page")),
        ("/content/posts/0/data/custom", json!(5)),
        ("/content/posts/0/data/content", json!([{"_type":"gallery"}])),
        (
            "/content/posts/0/data/content",
            json!([{"_type":"block","children":[],"markDefs":[{"_type":"link","_key":"l","href":"javascript:void(0)"}]}]),
        ),
        ("/content/posts/0/taxonomies", json!({"tag":["missing"]})),
        ("/content/posts/0/bylines", json!([{"byline":"missing"}])),
        ("/content/projects", json!([])),
    ] {
        let mut input = seed();
        let (parent, key) = path.rsplit_once('/').unwrap();
        input.pointer_mut(parent).unwrap()[key] = value;
        assert!(convert(&input, None).is_err(), "{input}");
    }
    let dir = tempfile::tempdir().unwrap();
    let file = dir.path().join("duplicate.json");
    fs::write(&file, r#"{"version":"1","version":"1"}"#).unwrap();
    assert!(
        candidate(&file, None, None, &mut Vec::new())
            .unwrap_err()
            .reason
            .contains("duplicate")
    );
}

#[test]
fn only_public_local_images_are_copied() {
    let dir = tempfile::tempdir().unwrap();
    let data = include_bytes!("../../../tests/fixtures/public-binary/logo.png");
    fs::write(dir.path().join("cover.png"), data).unwrap();
    let mut input = seed();
    input["content"]["posts"][0]["data"]["featured_image"] =
        json!({"$media":{"url":"/_emdash/api/media/file/cover.png","alt":"Daylight"}});
    input["content"]["posts"].as_array_mut().unwrap().push(json!({
        "id":"post-2","slug":"next-issue","status":"draft",
        "data":{"title":"Coming soon","featured_image":{"$media":{"file":"unpublished.png"}}}
    }));
    let files = convert(&input, Some(dir.path())).unwrap();
    let post: Value = serde_json::from_slice(&files["content/posts/the-issue.json"]).unwrap();
    let image = &post["featured_image"];
    assert_eq!(image["alt"], "Daylight");
    assert_eq!(files[&format!("public{}", image["src"].as_str().unwrap())], data);
    assert_eq!(files.keys().filter(|k| k.starts_with("public/")).count(), 1);
    let draft: Value = serde_json::from_slice(&files["content/posts/next-issue.json"]).unwrap();
    assert!(draft["featured_image"].get("src").is_none());
    assert_eq!(draft["status"], "draft");
    assert_eq!(post["status"], "published");
    fs::write(dir.path().join("invalid.png"), b"plain text").unwrap();
    for media in [
        json!({"file":"../cover.png"}),
        json!({"file":"invalid.png"}),
        json!({"url":"https://"}),
        json!({"file":"cover.png","url":false}),
    ] {
        input["content"]["posts"][0]["data"]["featured_image"]["$media"] = media;
        assert!(convert(&input, Some(dir.path())).is_err());
    }
    #[cfg(unix)]
    {
        std::os::unix::fs::symlink(dir.path().join("cover.png"), dir.path().join("linked.png")).unwrap();
        input["content"]["posts"][0]["data"]["featured_image"]["$media"] = json!({"file":"linked.png"});
        assert!(
            convert(&input, Some(dir.path()))
                .unwrap_err()
                .reason
                .contains("symbolic link")
        );
    }
}

#[test]
fn declared_fields_do_not_bypass_status_or_lose_unknown_data() {
    let path = Path::new(env!("CARGO_MANIFEST_DIR")).join("../tests/emdash/official-sites/portfolio/seed/seed.json");
    let seed: Value = serde_json::from_slice(&fs::read(path).unwrap()).unwrap();
    for (path, value) in [
        ("/collections/0/access", json!({"read":false})),
        ("/collections/0/fields/0/access", json!({"read":false})),
        ("/collections/0/fields/2/slug", json!("status")),
        ("/collections/0/fields/2/type", json!("unknown")),
        ("/content/projects/0/data/gallery/0/alt", json!("unmapped")),
        ("/content/projects/0/data/url", json!("javascript:void(0)")),
        ("/content/pages/0/data/layout/0/_version", json!(2)),
        ("/content/pages/0/data/layout/0/_type", json!("unknown")),
        ("/content/projects/0/data/featured", json!("false")),
        ("/content/projects/0/status", json!("private")),
    ] {
        let mut input = seed.clone();
        let (parent, key) = path.rsplit_once('/').unwrap();
        input.pointer_mut(parent).unwrap()[key] = value;
        assert!(convert(&input, None).is_err(), "unexpectedly accepted {path}");
    }
    let mut draft = seed;
    draft["content"]["projects"][0]["status"] = json!("draft");
    draft["content"]["projects"][0]["data"]["gallery"][0]["image"] = json!({"$media":{"file":"draft-image.png"}});
    let dir = tempfile::tempdir().unwrap();
    let files = convert(&draft, Some(dir.path())).unwrap();
    let row: Value = serde_json::from_slice(&files["content/projects/north-bakehouse.json"]).unwrap();
    assert_eq!(row["status"], "draft");
    assert_eq!(row["gallery"][0]["image"]["$media"], json!({"file":"draft-image.png"}));
}

#[test]
fn presentation_keeps_public_settings_and_reports_excluded_groups() {
    let mut input = seed();
    input["settings"] = json!({"title":"Journal", "seo":{"titleSeparator":"·"}, "integration":"private-value"});
    input["menus"] = json!([{"name":"primary","label":"Primary","items":[
        {"type":"custom","label":"Guide","url":"/guide","extra":"private-value"}
    ]}]);
    input["widgetAreas"] = json!([{"name":"sidebar","widgets":[
        {"type":"component","title":"Custom","componentId":"vendor:private","props":{"config":"private-value"}}
    ]}]);
    let dir = tempfile::tempdir().unwrap();
    let source = dir.path().join("seed.json");
    fs::write(&source, input.to_string()).unwrap();
    let mut entries = Vec::new();
    let files = candidate(&source, None, None, &mut entries).unwrap();
    let theme: Value = serde_json::from_slice(&files["content/emdash_theme/main.json"]).unwrap();
    assert_eq!(theme["seo"]["titleSeparator"], "·");
    for key in ["menus", "widgetAreas"] {
        assert!(theme.get(key).is_none());
        assert!(
            entries
                .iter()
                .any(|entry| entry.reason.starts_with(&format!("{key} excluded.")))
        );
    }
    assert!(
        files
            .values()
            .all(|bytes| !String::from_utf8_lossy(bytes).contains("private-value"))
    );
}
