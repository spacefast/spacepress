//! Convert a version 1 EmDash content seed without opening its database or loading its project.
mod blocks;
mod media;
#[cfg(test)]
mod tests;

use crate::config::{Entry, Failure, Report, Source, entry, fail, input, io, pointer};
use crate::project;
use serde_json::{Value, json};
use std::collections::{BTreeMap, BTreeSet};
use std::fs;
use std::path::Path;
use std::process::ExitCode;

const USAGE: &str =
    "usage: spacepress-migrate --from emdash content <seed.json> --out <new-dir> [--media-dir <dir>] [--dry-run]";

pub fn cli(args: &[String]) -> ExitCode {
    let [source, flag, output, options @ ..] = args else {
        eprintln!("{USAGE}");
        return ExitCode::from(2);
    };
    let mut rest = options;
    let mut media = None;
    let mut dry = false;
    while let Some((arg, tail)) = rest.split_first() {
        rest = tail;
        match arg.as_str() {
            "--dry-run" if !dry => dry = true,
            "--media-dir" if media.is_none() && rest.first().is_some_and(|s| !s.starts_with('-')) => {
                media = Some(Path::new(&rest[0]));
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
        .and_then(|()| candidate(Path::new(source), media, &mut report.entries))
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
            "unsupported in a posts and pages import, port this field first",
        ));
    }
    Ok(())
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
        if matches!(kind, "posts" | "pages")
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
                return Err(fail(&at, "only the category and tag taxonomies on posts are supported"));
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
    ) -> Result<(), Failure> {
        only(item, &["slug", "id", "status", "data", "taxonomies", "bylines"], at)?;
        let data = &item["data"];
        let fields = if kind == "posts" {
            &["title", "content", "excerpt", "featured_image"][..]
        } else {
            &["title", "content"][..]
        };
        let path = format!("{at}/data");
        only(data, fields, &path)?;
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
        let mut row = json!({"title":title,"slug":item["slug"],"status":status});
        if !data["content"].is_null() {
            row["body"] = blocks::render(list(data, "content", &path)?, &format!("{path}/content"))?.into();
        }
        if !data["excerpt"].is_null() {
            row["excerpt"] = text(data, "excerpt", &path)?.into();
        }
        if !data["featured_image"].is_null() {
            row["featured_image"] = media::image(
                &data["featured_image"],
                &format!("{path}/featured_image"),
                status == "published",
                media,
                &mut self.assets,
                entries,
            )?;
        }
        if let Some(terms) = item.get("taxonomies") {
            only(
                terms,
                if kind == "posts" { &["category", "tag"] } else { &[] },
                &format!("{at}/taxonomies"),
            )?;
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
        self.record(kind, row, at)
    }
}

fn candidate(
    source: &Path,
    media: Option<&Path>,
    entries: &mut Vec<Entry>,
) -> Result<BTreeMap<String, Vec<u8>>, Failure> {
    let seed = input::parse(
        Path::new("seed.json"),
        &fs::read_to_string(source).map_err(io)?,
        Source::Emdash,
    )?;
    if seed["version"] != "1" {
        return Err(fail("/version", "expected EmDash seed version \"1\""));
    }
    let content = &seed["content"];
    if content.as_object().is_none_or(|o| o.is_empty()) {
        return Err(fail(
            "/content",
            "export posts and pages with emdash export-seed --with-content posts,pages",
        ));
    }
    only(content, &["posts", "pages"], "/content")?;
    let mut links = json!({});
    for (i, collection) in list(&seed, "collections", "")?.iter().enumerate() {
        let at = format!("/collections/{i}");
        let name = text(collection, "slug", &at)?;
        if !matches!(name, "posts" | "pages") {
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
    }
    let mut candidate = Candidate::default();
    candidate.terms(&seed)?;
    for (kind, items) in content.as_object().expect("checked above") {
        let at = format!("/content/{kind}");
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
            candidate.article(kind, item, &path, media, entries)?;
        }
        entries.push(entry(
            &at,
            "mapped",
            format!("{} WordPress {kind}, seeded once with editable blocks", ids.len()),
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
    for (name, value) in seed.as_object().expect("seed has content") {
        if !matches!(
            name.as_str(),
            "$schema" | "meta" | "version" | "collections" | "content" | "taxonomies" | "bylines"
        ) && !value.as_array().is_some_and(Vec::is_empty)
        {
            entries.push(entry(
                &pointer("", name),
                "review",
                "outside the content import, keep the source for manual setup",
            ));
        }
    }
    candidate.files.insert(
        "spacepress.config.ts".to_owned(),
        include_str!("emdash/project.ts.in").replace("PERMALINKS", &links.to_string()),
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
