//! Map only public template settings. Never embed a whole export in a public record.
use super::{BTreeSet, Entry, Failure, Value, entry, fail, json, list, only, text};

fn menus(seed: &Value) -> Result<Value, Failure> {
    let mut names = BTreeSet::new();
    for (i, menu) in list(seed, "menus", "")?.iter().enumerate() {
        let path = format!("/menus/{i}");
        only(menu, &["name", "label", "items"], &path)?;
        if !names.insert(text(menu, "name", &path)?) {
            return Err(fail(&path, "duplicate menu location"));
        }
        text(menu, "label", &path)?;
        for (j, item) in list(menu, "items", &path)?.iter().enumerate() {
            let at = format!("{path}/items/{j}");
            only(item, &["type", "label", "url", "cssClasses"], &at)?;
            text(item, "label", &at)?;
            if item.get("cssClasses").is_some() {
                text(item, "cssClasses", &at)?;
            }
            let url = text(item, "url", &at)?;
            if item["type"] != "custom" || !super::valid_link(url) {
                return Err(fail(&at, "expected a custom menu link with a public URL"));
            }
        }
    }
    Ok(seed["menus"].clone())
}

fn widgets(seed: &Value) -> Result<Value, Failure> {
    let mut names = BTreeSet::new();
    for (i, area) in list(seed, "widgetAreas", "")?.iter().enumerate() {
        let path = format!("/widgetAreas/{i}");
        only(area, &["name", "label", "description", "widgets"], &path)?;
        if !names.insert(text(area, "name", &path)?) || !area["widgets"].is_array() {
            return Err(fail(&path, "expected a unique widget area with a list of widgets"));
        }
        for key in ["label", "description"] {
            if area.get(key).is_some() {
                text(area, key, &path)?;
            }
        }
        for (j, widget) in list(area, "widgets", &path)?.iter().enumerate() {
            let at = format!("{path}/widgets/{j}");
            text(widget, "title", &at)?;
            match text(widget, "type", &at)? {
                "component" => {
                    only(widget, &["type", "title", "componentId", "props"], &at)?;
                    if !matches!(
                        text(widget, "componentId", &at)?,
                        "core:search" | "core:recent-posts" | "core:categories" | "core:tags" | "core:archives"
                    ) {
                        return Err(fail(&at, "custom widget component"));
                    }
                    if let Some(props) = widget.get("props") {
                        only(props, &["count", "showDate", "limit", "type"], &at)?;
                        if props.get("showDate").is_some_and(|v| !v.is_boolean())
                            || props.get("type").is_some_and(|v| v != "monthly")
                            || ["count", "limit"]
                                .iter()
                                .any(|key| props.get(key).is_some_and(|v| !matches!(v.as_u64(), Some(1..=100))))
                        {
                            return Err(fail(&at, "unsupported widget options"));
                        }
                    }
                }
                "content" => {
                    only(widget, &["type", "title", "content"], &at)?;
                    for block in list(widget, "content", &at)? {
                        only(block, &["_type", "style", "_key", "children"], &at)?;
                        if block["_type"] != "block" || block["style"] != "normal" {
                            return Err(fail(&at, "only plain text widget content is supported"));
                        }
                        for span in list(block, "children", &at)? {
                            only(span, &["_type", "text", "_key"], &at)?;
                            if span["_type"] != "span" {
                                return Err(fail(&at, "expected a text span"));
                            }
                            text(span, "text", &at)?;
                        }
                    }
                }
                _ => return Err(fail(&at, "unsupported widget type")),
            }
        }
    }
    Ok(seed["widgetAreas"].clone())
}

pub(super) fn import(
    seed: &Value,
    entries: &mut Vec<Entry>,
    candidate: &mut super::Candidate,
) -> Result<(Value, &'static str), Failure> {
    let mut meta = json!({});
    let mut theme = json!({});
    if let Some(settings) = seed.get("settings") {
        for (key, field) in [("title", "title"), ("tagline", "description")] {
            if let Some(value) = settings[key].as_str().filter(|s| !s.trim().is_empty()) {
                meta[field] = value.into();
            }
        }
        if let Some(separator) = settings["seo"]["titleSeparator"].as_str() {
            theme["seo"] = json!({"titleSeparator":separator});
        }
        entries.push(entry("/settings", "review", "public title and tagline become project metadata. Check the SEO separator and configure remaining WordPress settings separately"));
    }
    for (key, value) in [("menus", menus(seed)), ("widgetAreas", widgets(seed))] {
        if seed.get(key).is_none() || seed[key].as_array().is_some_and(Vec::is_empty) {
            continue;
        }
        match value {
            Ok(value) => {
                theme[key] = value;
                entries.push(entry(
                    &format!("/{key}"),
                    "mapped",
                    "editable template settings. Review in the Astro frontend before publishing",
                ));
            }
            Err(error) => entries.push(entry(
                &error.pointer,
                "review",
                format!("{key} excluded. {}", error.reason),
            )),
        }
    }
    if theme == json!({}) {
        return Ok((meta, ""));
    }
    theme["title"] = "Template settings".into();
    theme["slug"] = "main".into();
    theme["status"] = "published".into();
    candidate.record("emdash_theme", theme, "/settings")?;
    Ok((
        meta,
        r#"export const emdash_theme = collection({
  title: f.text(), slug: f.slug({ source: "title" }),
  menus: f.json().optional(), widgetAreas: f.json().optional(), seo: f.json().optional(),
}, {
  label: "Template settings", title: "title", revisions: true, feed: false,
  seed: "content/emdash_theme/*.json",
  access: {
    read: ctx => ["admin", "editor"].includes(ctx.user?.role ?? "") ? true : { status: "published" },
    create: "editor", update: "editor", delete: "editor"
  }
});"#,
    ))
}
