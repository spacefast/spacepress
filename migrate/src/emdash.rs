//! Convert a version 1 EmDash content seed without opening its database or loading its project.
mod blocks;
mod media;
mod presentation;
mod schema;
#[cfg(test)]
mod tests;

use crate::config::{Entry, Failure, Report, Source, entry, fail, input, io, pointer};
use crate::project;
use serde_json::{Value, json};
use std::collections::{BTreeMap, BTreeSet};
use std::fs;
use std::path::Path;
use std::process::ExitCode;

const USAGE: &str = "usage: spacepress-migrate --from emdash content <seed.json> --out <new-dir> [--media-dir <dir>] [--frontend <url>] [--dry-run]";

pub fn cli(args: &[String]) -> ExitCode {
    let [source, flag, output, options @ ..] = args else {
        eprintln!("{USAGE}");
        return ExitCode::from(2);
    };
    let mut rest = options;
    let mut media = None;
    let mut frontend = None;
    let mut dry = false;
    while let Some((arg, tail)) = rest.split_first() {
        rest = tail;
        match arg.as_str() {
            "--dry-run" if !dry => dry = true,
            "--media-dir" if media.is_none() && rest.first().is_some_and(|s| !s.starts_with('-')) => {
                media = Some(Path::new(&rest[0]));
                rest = &rest[1..];
            }
            "--frontend" if frontend.is_none() && rest.first().is_some_and(|s| !s.starts_with('-')) => {
                frontend = Some(rest[0].as_str());
                rest = &rest[1..];
            }
            _ => {
                eprintln!("{USAGE}");
                return ExitCode::from(2);
            }
        }
    }
    if flag != "--out" || output.starts_with('-') {
        eprintln!("{USAGE}");
        return ExitCode::from(2);
    }
    let out = Path::new(output);
    let mut report = Report::new("emdash");
    match project::unused_output(out)
        .and_then(|()| candidate(Path::new(source), media, frontend, &mut report.entries))
        .and_then(|files| if dry { Ok(()) } else { project::write(out, &files) })
    {
        Ok(()) => report.status = if dry { "dry-run" } else { "written" },
        Err(error) => report.errors.push(error),
    }
    report.emit()
}

fn text<'a>(item: &'a Value, key: &str, at: &str) -> Result<&'a str, Failure> {
    item[key]
        .as_str()
        .ok_or_else(|| fail(&pointer(at, key), "expected a string"))
}

fn list<'a>(item: &'a Value, key: &str, at: &str) -> Result<&'a [Value], Failure> {
    match item.get(key) {
        None => Ok(&[]),
        Some(Value::Array(items)) => Ok(items),
        _ => Err(fail(&pointer(at, key), "expected an array")),
    }
}

fn only(item: &Value, supported: &[&str], at: &str) -> Result<(), Failure> {
    let object = item.as_object().ok_or_else(|| fail(at, "expected an object"))?;
    if let Some(key) = object.keys().find(|k| !supported.contains(&k.as_str())) {
        return Err(fail(
            &pointer(at, key),
            "unsupported in a content import, port this field first",
        ));
    }
    Ok(())
}

fn valid_link(href: &str) -> bool {
    ["/", "#", "https://", "http://", "mailto:", "tel:"]
        .iter()
        .any(|p| href.starts_with(p))
        && !href.starts_with("//")
        && !href.contains('\\')
        && !href.chars().any(char::is_control)
}

#[derive(Default)]
struct Candidate {
    files: BTreeMap<String, String>,
    assets: BTreeMap<String, Vec<u8>>,
    bylines: BTreeMap<String, String>,
}

impl Candidate {
    fn record(&mut self, kind: &str, data: Value, at: &str) -> Result<(), Failure> {
        let slug = text(&data, "slug", at)?;
        if !spacepress::sync::files::valid_slug(slug) {
            return Err(fail(
                &pointer(at, "slug"),
                "use lowercase ASCII words and numbers separated by hyphens, at most 200 bytes",
            ));
        }
        if !matches!(kind, "category" | "tag" | "credits")
            && (slug.bytes().all(|c| c.is_ascii_digit())
                || matches!(slug, "feed" | "rdf" | "rss" | "rss2" | "atom" | "embed")
                || matches!((kind, slug), ("posts", "hello-world") | ("pages", "sample-page")))
        {
            return Err(fail(
                &pointer(at, "slug"),
                "WordPress can rename this slug on import. Rename it and update links before converting.",
            ));
        }
        let path = format!("content/{kind}/{slug}.json");
        if self.files.insert(path, format!("{data:#}\n")).is_some() {
            return Err(fail(&pointer(at, "slug"), "duplicate slug in this collection"));
        }
        Ok(())
    }

    fn terms(&mut self, seed: &Value) -> Result<(), Failure> {
        for (i, tax) in list(seed, "taxonomies", "")?.iter().enumerate() {
            let at = format!("/taxonomies/{i}");
            let kind = text(tax, "name", &at)?;
            if !matches!(kind, "category" | "tag") || tax.get("translationOf").is_some() {
                return Err(fail(&at, "only category and tag taxonomies are supported"));
            }
            for (j, term) in list(tax, "terms", &at)?.iter().enumerate() {
                let at = format!("{at}/terms/{j}");
                only(term, &["slug", "label", "id", "description"], &at)?;
                let mut row = json!({"slug":term["slug"], "name":text(term,"label",&at)?});
                if term.get("description").is_some() {
                    row["body"] = text(term, "description", &at)?.into();
                }
                self.record(kind, row, &at)?;
            }
        }
        for (i, credit) in list(seed, "bylines", "")?.iter().enumerate() {
            let at = format!("/bylines/{i}");
            only(credit, &["slug", "id", "displayName", "isGuest", "bio"], &at)?;
            let id = text(credit, "id", &at)?;
            let slug = text(credit, "slug", &at)?;
            if self.bylines.insert(id.to_owned(), slug.to_owned()).is_some() {
                return Err(fail(&at, "duplicate byline id"));
            }
            let mut row = json!({"slug":slug, "name":text(credit,"displayName",&at)?});
            if credit.get("isGuest").is_some() {
                row["isGuest"] = credit["isGuest"].clone();
            }
            if credit.get("bio").is_some() {
                row["body"] = text(credit, "bio", &at)?.into();
            }
            self.record("credits", row, &at)?;
        }
        Ok(())
    }

    fn article(
        &mut self,
        kind: &str,
        item: &Value,
        at: &str,
        media: Option<&Path>,
        entries: &mut Vec<Entry>,
        fields: &schema::Fields,
    ) -> Result<(), Failure> {
        only(item, &["slug", "id", "status", "data", "taxonomies", "bylines"], at)?;
        let data = &item["data"];
        let path = format!("{at}/data");
        let title = text(data, "title", &path)?;
        if title.trim().is_empty() {
            return Err(fail(&format!("{path}/title"), "missing title"));
        }
        // EmDash applySeed publishes when the status is absent. Never coerce an unknown status.
        let status = match item.get("status") {
            None => "published",
            Some(Value::String(s)) if s == "draft" || s == "published" => s,
            _ => return Err(fail(&format!("{at}/status"), "expected draft or published")),
        };
        let mut row = schema::Values {
            candidate: self,
            media,
            published: status == "published",
            entries,
        }
        .row(data, &path, fields, true)?;
        row["slug"] = item["slug"].clone();
        row["status"] = status.into();
        if let Some(terms) = item.get("taxonomies") {
            only(terms, &["category", "tag"], &format!("{at}/taxonomies"))?;
            for key in ["category", "tag"] {
                if terms.get(key).is_some() {
                    row[key] = terms[key].clone();
                }
            }
        }
        let mut credits = Vec::new();
        let mut roles = BTreeMap::new();
        for (i, byline) in list(item, "bylines", at)?.iter().enumerate() {
            let at = format!("{at}/bylines/{i}");
            only(byline, &["byline", "roleLabel"], &at)?;
            let slug = self
                .bylines
                .get(text(byline, "byline", &at)?)
                .ok_or_else(|| fail(&at, "unknown byline"))?;
            if kind != "posts" || credits.contains(&slug) {
                return Err(fail(&at, "expected a unique byline on a post"));
            }
            credits.push(slug);
            if byline.get("roleLabel").is_some() {
                roles.insert(slug, text(byline, "roleLabel", &at)?);
            }
        }
        if !credits.is_empty() {
            row["credits"] = json!(credits);
        }
        if !roles.is_empty() {
            row["rolesBySlug"] = json!(roles);
        }
        // Seed compares the input to the stored WordPress fields byte for byte. Supply plain
        // text in its saved form so KSES cannot turn an identical replay into a new revision.
        row["title"] = post_text(title.trim_matches([' ', '\t', '\n', '\r', '\0', '\x0b'])).into();
        if matches!(kind, "posts" | "pages")
            && let Some(excerpt) = row["excerpt"].as_str()
        {
            // WpPostStore reads an empty post_excerpt as null.
            row["excerpt"] = if excerpt.is_empty() {
                Value::Null
            } else {
                post_text(excerpt).into()
            };
        }
        self.record(kind, row, at)
    }
}

fn post_text(value: &str) -> String {
    value.replace('&', "&amp;").replace('<', "&lt;").replace('>', "&gt;")
}

// The compiler also permits a base path. The EmDash templates route from the
// site root, so require a bare origin and never echo rejected credentials.
fn frontend_origin(value: &str) -> Result<String, Failure> {
    let invalid = || {
        fail(
            "/frontend",
            "Use an HTTPS origin without credentials, path, query or fragment. HTTP is allowed only on localhost.",
        )
    };
    let origin = spacepress::kind_url::frontend_url(value).map_err(|_| invalid())?;
    let (_, authority) = value
        .strip_suffix('/')
        .unwrap_or(value)
        .split_once("://")
        .ok_or_else(invalid)?;
    if authority.contains(['/', '@']) {
        return Err(invalid());
    }
    Ok(origin)
}

fn candidate(
    source: &Path,
    media: Option<&Path>,
    frontend: Option<&str>,
    entries: &mut Vec<Entry>,
) -> Result<BTreeMap<String, Vec<u8>>, Failure> {
    let frontend = if let Some(value) = frontend {
        let origin = frontend_origin(value)?;
        entries.push(entry(
            "/frontend",
            "mapped",
            format!("WordPress links to the Astro frontend at {origin}"),
        ));
        format!("frontend: {}, ", json!(origin))
    } else {
        String::new()
    };
    let seed = input::parse(
        Path::new("seed.json"),
        &fs::read_to_string(source).map_err(io)?,
        Source::Emdash,
    )?;
    if seed["version"] != "1" {
        return Err(fail("/version", "expected EmDash seed version \"1\""));
    }
    if seed.get("access").is_some() {
        return Err(fail("/access", "port the source access rules before importing content"));
    }
    let content = &seed["content"];
    if content.as_object().is_none_or(|o| o.is_empty()) {
        return Err(fail(
            "/content",
            "export records with emdash export-seed --with-content and your collection slugs",
        ));
    }
    let mut schemas = BTreeMap::new();
    let mut collections = String::new();
    let mut links = json!({});
    for (i, collection) in list(&seed, "collections", "")?.iter().enumerate() {
        let at = format!("/collections/{i}");
        let name = schema::ident(collection, &at)?;
        if !matches!(name, "posts" | "pages") && content.get(name).is_none() {
            entries.push(entry(&at, "review", "excluded collection schema"));
            continue;
        }
        if links.get(name).is_some() {
            return Err(fail(&at, "duplicate collection"));
        }
        let pattern = match collection.get("urlPattern") {
            None | Some(Value::Null) => format!("/{name}/:slug"),
            Some(Value::String(p)) if name == "pages" && p == "/{slug}" => "/:path".to_owned(),
            Some(Value::String(p)) if p.ends_with("/{slug}") => p.replace("{slug}", ":slug"),
            _ => return Err(fail(&format!("{at}/urlPattern"), "expected a path ending with /{slug}")),
        };
        links[name] = pattern.into();
        let fields = schema::collection(&seed, collection, &at)?;
        if !matches!(name, "posts" | "pages") {
            let label = json!(collection["label"].as_str().unwrap_or(name));
            let columns = schema::declarations(&fields, false);
            let body = if schema::has_body(&fields) {
                r#"content: "body","#
            } else {
                ""
            };
            collections.push_str(&format!(
                r#"
export const {name} = collection({{
  {columns},
  slug: f.slug({{ source: "title" }})
}}, {{
  label: {label}, title: "title", {body} revisions: true, seed: "content/{name}/*.json",
  access: {{
    read: ctx => ["admin", "editor"].includes(ctx.user?.role ?? "") ? true : {{ status: "published" }},
    create: "editor", update: "editor", delete: "editor"
  }}
}});
"#
            ));
        }
        schemas.insert(name, fields);
    }
    let mut targets = BTreeMap::new();
    for (i, tax) in list(&seed, "taxonomies", "")?.iter().enumerate() {
        let path = format!("/taxonomies/{i}");
        let name = text(tax, "name", &path)?;
        if tax.get("access").is_some() {
            return Err(fail(
                &pointer(&path, "access"),
                "port the source taxonomy access rules before importing content",
            ));
        }
        let mut names = BTreeSet::new();
        for kind in list(tax, "collections", &path)? {
            let kind = kind
                .as_str()
                .filter(|v| schemas.contains_key(v))
                .ok_or_else(|| fail(&path, "expected a declared collection"))?;
            if !names.insert(kind) {
                return Err(fail(&path, "duplicate taxonomy collection"));
            }
        }
        if names.is_empty() {
            names.insert("posts");
        }
        if targets
            .insert(name, names.into_iter().collect::<Vec<_>>().join(", "))
            .is_some()
        {
            return Err(fail(&path, "duplicate taxonomy"));
        }
    }
    let mut candidate = Candidate::default();
    candidate.terms(&seed)?;
    for (kind, items) in content.as_object().expect("checked above") {
        let at = pointer("/content", kind);
        if links.get(kind).is_none() {
            return Err(fail(&at, "missing collection declaration"));
        }
        let mut ids = BTreeSet::new();
        for (index, item) in items
            .as_array()
            .ok_or_else(|| fail(&at, "expected an array"))?
            .iter()
            .enumerate()
        {
            let path = format!("{at}/{index}");
            if links[kind] == "/:path" && spacepress::kind_url::is_app_reserved(text(item, "slug", &path)?, true) {
                return Err(fail(
                    &pointer(&path, "slug"),
                    "WordPress or SpacePress already serves this root path",
                ));
            }
            if !ids.insert(text(item, "id", &path)?) {
                return Err(fail(&path, "duplicate entry id"));
            }
            candidate.article(kind, item, &path, media, entries, &schemas[kind.as_str()])?;
        }
        entries.push(entry(
            &at,
            "mapped",
            format!("{} WordPress {kind}, seeded once with editable fields", ids.len()),
        ));
    }
    entries.push(entry(
        "/collections",
        "review",
        "Review permissions, field rules, comments and presentation. EmDash exports omit publication dates, so list order may change.",
    ));
    entries.push(entry(
        "/content",
        "review",
        "Check destination URLs and internal links. WordPress may rename slugs that already exist.",
    ));
    if !list(&seed, "blockTypes", "")?.is_empty() {
        entries.push(entry("/blockTypes","review","Allowed version 1 sections become editable layouts. Check the theme, validation patterns and any unused layouts separately."));
    }
    for (name, value) in seed.as_object().expect("seed has content") {
        if !matches!(
            name.as_str(),
            "$schema"
                | "meta"
                | "version"
                | "collections"
                | "content"
                | "taxonomies"
                | "bylines"
                | "blockTypes"
                | "settings"
                | "menus"
                | "widgetAreas"
        ) && !value.as_array().is_some_and(Vec::is_empty)
        {
            entries.push(entry(
                &pointer("", name),
                "review",
                "outside the content import, keep the source for manual setup",
            ));
        }
    }
    let (meta, presentation) = presentation::import(&seed, entries, &mut candidate)?;
    candidate.files.insert(
        "spacepress.config.ts".to_owned(),
        format!(
            include_str!("emdash/project.ts.in"),
            frontend = frontend,
            post_fields = schemas
                .get("posts")
                .map(|f| schema::declarations(f, true))
                .unwrap_or_default(),
            page_fields = schemas
                .get("pages")
                .map(|f| schema::declarations(f, true))
                .unwrap_or_default(),
            collections = collections,
            presentation = presentation,
            meta = meta,
            category_targets = targets.get("category").map_or("posts", String::as_str),
            tag_targets = targets.get("tag").map_or("posts", String::as_str),
            permalinks = links
        ),
    );
    // Check both the generated project and every seed record, including slug references.
    let request = json!({"files":candidate.files,"checkContent":true});
    let result: Value =
        serde_json::from_str(&spacepress::wasm::operation("sources", &request.to_string())).expect("compiler result");
    if result["app"].is_null() {
        return Err(fail(
            "/content",
            format!("generated project did not compile: {}", result["check"]),
        ));
    }
    candidate
        .assets
        .extend(candidate.files.into_iter().map(|(k, v)| (k, v.into_bytes())));
    Ok(candidate.assets)
}
