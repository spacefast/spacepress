use super::{Failure, Value, fail, list, only, text};

fn escape(s: &str) -> String {
    s.replace('&', "&amp;")
        // A text span that happens to say [gallery] must stay text in WordPress.
        .replace('[', "&#91;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
}

fn spans(block: &Value, at: &str) -> Result<String, Failure> {
    let mut links = std::collections::BTreeMap::new();
    for (i, def) in list(block, "markDefs", at)?.iter().enumerate() {
        let path = format!("{at}/markDefs/{i}");
        only(def, &["_type", "_key", "href"], &path)?;
        let href = text(def, "href", &path)?;
        if def["_type"] != "link"
            || !["https://", "http://", "mailto:", "/", "#"]
                .iter()
                .any(|prefix| href.starts_with(prefix))
            || href.starts_with("//")
            || href.contains('\\')
            || href.chars().any(char::is_control)
        {
            return Err(fail(
                &path,
                "expected a link to a local path, fragment, HTTP(S) or email address",
            ));
        }
        if links.insert(text(def, "_key", &path)?, escape(href)).is_some() {
            return Err(fail(&path, "duplicate link key"));
        }
    }
    let mut result = String::new();
    if block.get("children").is_none() {
        return Err(fail(at, "missing block children"));
    }
    for (i, child) in list(block, "children", at)?.iter().enumerate() {
        let path = format!("{at}/children/{i}");
        only(child, &["_key", "_type", "text", "marks"], &path)?;
        if child["_type"] != "span" {
            return Err(fail(&path, "expected a Portable Text span"));
        }
        let mut html = escape(text(child, "text", &path)?).replace('\n', "<br>");
        let mut linked = false;
        for mark in list(child, "marks", &path)? {
            let mark = mark.as_str().ok_or_else(|| fail(&path, "expected a mark name"))?;
            html = match mark {
                "strong" | "em" | "code" => format!("<{mark}>{html}</{mark}>"),
                "underline" => format!("<u>{html}</u>"),
                "strike-through" => format!("<s>{html}</s>"),
                key if !linked && links.contains_key(key) => {
                    linked = true;
                    format!("<a href=\"{}\">{html}</a>", links[key])
                }
                _ => return Err(fail(&path, "unknown text mark or nested link")),
            };
        }
        result.push_str(&html);
    }
    Ok(result)
}

pub(super) fn render(blocks: &[Value], at: &str) -> Result<String, Failure> {
    let mut output = Vec::new();
    let mut items = Vec::new();
    let flush = |out: &mut Vec<String>, items: &mut Vec<String>| {
        if !items.is_empty() {
            out.push(format!(
                "<!-- wp:list -->\n<ul class=\"wp-block-list\">{}</ul>\n<!-- /wp:list -->",
                items.join("\n\n")
            ));
            items.clear();
        }
    };
    for (i, b) in blocks.iter().enumerate() {
        let path = format!("{at}/{i}");
        only(
            b,
            &["_key", "_type", "style", "children", "markDefs", "listItem", "level"],
            &path,
        )?;
        if b["_type"] != "block" {
            return Err(fail(&path, "only Portable Text blocks are supported"));
        }
        let html = spans(b, &path)?;
        let style = if b.get("style").is_some() {
            text(b, "style", &path)?
        } else {
            "normal"
        };
        if b.get("listItem").is_some() {
            if b["listItem"] != "bullet" || style != "normal" || b.get("level").is_some_and(|level| level != 1) {
                return Err(fail(&path, "only single-level bullet lists are supported"));
            }
            items.push(format!(
                "<!-- wp:list-item -->\n<li>{html}</li>\n<!-- /wp:list-item -->"
            ));
            continue;
        }
        flush(&mut output, &mut items);
        let paragraph = format!("<!-- wp:paragraph -->\n<p>{html}</p>\n<!-- /wp:paragraph -->");
        let block = match style {
            "normal" => paragraph,
            "blockquote" => format!(
                "<!-- wp:quote -->\n<blockquote class=\"wp-block-quote\">{paragraph}</blockquote>\n<!-- /wp:quote -->"
            ),
            "h1" | "h2" | "h3" | "h4" | "h5" | "h6" => {
                let attrs = if style == "h2" {
                    String::new()
                } else {
                    format!(" {{\"level\":{}}}", &style[1..])
                };
                format!(
                    "<!-- wp:heading{attrs} -->\n<{style} class=\"wp-block-heading\">{html}</{style}>\n<!-- /wp:heading -->"
                )
            }
            _ => return Err(fail(&path, "unknown block style")),
        };
        output.push(block);
    }
    flush(&mut output, &mut items);
    Ok(output.join("\n\n"))
}
