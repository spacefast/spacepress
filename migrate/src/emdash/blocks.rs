use super::{Failure, Value, fail, list, only, text};

fn escape(s: &str) -> String {
    super::post_text(s)
        // A text span that happens to say [gallery] must stay text in WordPress.
        .replace('[', "&#91;")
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
                "strike-through" | "strikethrough" | "strike" => format!("<s>{html}</s>"),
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

fn code(block: &Value, at: &str) -> Result<String, Failure> {
    only(block, &["_key", "_type", "code", "language"], at)?;
    let language = block
        .get("language")
        .map(|_| text(block, "language", at))
        .transpose()?
        .unwrap_or("");
    if language.contains("--")
        || !language
            .bytes()
            .all(|c| c.is_ascii_alphanumeric() || b"-_.+#".contains(&c))
    {
        return Err(fail(&format!("{at}/language"), "expected a code language identifier"));
    }
    let (attrs, class) = if language.is_empty() {
        (String::new(), String::new())
    } else {
        (
            format!(r#" {{"className":"language-{language}"}}"#),
            format!(" language-{language}"),
        )
    };
    // Core's code block preserves line breaks. Avoid shortcode expansion and
    // automatic embeds when a URL occupies a line by itself.
    let content = super::post_text(text(block, "code", at)?).replace('[', "&#91;");
    let mut body = String::new();
    for line in content.split_inclusive('\n') {
        let trimmed = line.trim();
        if (trimmed.starts_with("https://") || trimmed.starts_with("http://")) && !trimmed.contains(char::is_whitespace)
        {
            body.push_str(&line.replacen("//", "&#47;&#47;", 1));
        } else {
            body.push_str(line);
        }
    }
    Ok(format!(
        "<!-- wp:code{attrs} -->\n<pre class=\"wp-block-code{class}\"><code>{body}</code></pre>\n<!-- /wp:code -->"
    ))
}

#[derive(PartialEq)]
enum ListKind<'a> {
    Bullet,
    Number(Option<&'a str>),
}

struct OpenList<'a> {
    kind: ListKind<'a>,
    item: usize,
    base: u64,
}

#[derive(Default)]
struct Lists<'a> {
    open: Vec<OpenList<'a>>,
    // The same EmDash ID resumes after an intervening paragraph, but a list
    // inside a different parent item has its own numbering.
    numbering: std::collections::BTreeMap<(Option<usize>, &'a str), (u64, u64)>,
    html: String,
}

impl<'a> Lists<'a> {
    fn close_to(&mut self, depth: usize) {
        for list in self.open.drain(depth..).rev() {
            self.html.push_str("</li>\n<!-- /wp:list-item -->");
            self.html.push_str(match list.kind {
                ListKind::Bullet => "</ul>",
                ListKind::Number(_) => "</ol>",
            });
            self.html.push_str("\n<!-- /wp:list -->");
        }
    }

    fn flush(&mut self, output: &mut Vec<String>) {
        self.close_to(0);
        if !self.html.is_empty() {
            output.push(std::mem::take(&mut self.html));
        }
    }

    fn push(&mut self, b: &'a Value, i: usize, at: &str, html: &str) -> Result<(), Failure> {
        let level = match b.get("level") {
            None => 1,
            Some(n) => n.as_u64().unwrap_or(0),
        };
        if level == 0 || level > self.open.len() as u64 + 1 {
            return Err(fail(
                &format!("{at}/level"),
                "a nested list needs a parent item at the previous level",
            ));
        }
        let level = level as usize;
        let kind = match b["listItem"].as_str() {
            Some("bullet") if b.get("listId").is_none() && b.get("listStart").is_none() => ListKind::Bullet,
            Some("number") => {
                let id = b
                    .get("listId")
                    .map(|_| text(b, "listId", at).map(str::trim))
                    .transpose()?;
                if id.is_some_and(|s| s.is_empty() || s.encode_utf16().count() > 128) {
                    return Err(fail(
                        &format!("{at}/listId"),
                        "expected a nonempty list identifier up to 128 characters",
                    ));
                }
                ListKind::Number(id)
            }
            _ => {
                return Err(fail(
                    at,
                    "expected a bullet list or a numbered list with optional numbering metadata",
                ));
            }
        };
        let start = b.get("listStart").map(|n| n.as_u64().unwrap_or(0));
        if start.is_some_and(|n| n == 0 || n > i32::MAX as u64) {
            return Err(fail(
                &format!("{at}/listStart"),
                "expected a positive 32-bit list start",
            ));
        }
        if level <= self.open.len() {
            self.close_to(level);
            if self.open[level - 1].kind != kind {
                self.close_to(level - 1);
            } else {
                self.html.push_str("</li>\n<!-- /wp:list-item -->");
            }
            self.html.push_str("\n\n");
        }
        let parent = level.checked_sub(2).map(|p| self.open[p].item);
        let (base, number) = if let ListKind::Number(Some(id)) = kind {
            let (base, count) = self.numbering.entry((parent, id)).or_insert((start.unwrap_or(1), 0));
            let number = *base + *count;
            *count += 1;
            (*base, number)
        } else {
            let base = self.open.get(level - 1).map_or(start.unwrap_or(1), |list| list.base);
            (base, base)
        };
        if start.is_some_and(|n| n != base) || number > i32::MAX as u64 {
            return Err(fail(
                &format!("{at}/listStart"),
                "inconsistent or overflowing list numbering",
            ));
        }
        if self.open.len() < level {
            match kind {
                ListKind::Bullet => self.html.push_str("<!-- wp:list -->\n<ul class=\"wp-block-list\">"),
                ListKind::Number(_) if number == 1 => {
                    self.html.push_str("<!-- wp:list {\"ordered\":true} -->\n<ol class=\"wp-block-list\">");
                }
                ListKind::Number(_) => self.html.push_str(&format!(
                    "<!-- wp:list {{\"ordered\":true,\"start\":{number}}} -->\n<ol start=\"{number}\" class=\"wp-block-list\">"
                )),
            }
            self.open.push(OpenList { kind, item: i, base });
        } else {
            self.open[level - 1].item = i;
        }
        self.html.push_str("<!-- wp:list-item -->\n<li>");
        self.html.push_str(html);
        Ok(())
    }
}

pub(super) fn render(blocks: &[Value], at: &str, values: &mut super::schema::Values<'_>) -> Result<String, Failure> {
    let mut output = Vec::new();
    let mut lists = Lists::default();
    for (i, b) in blocks.iter().enumerate() {
        let path = format!("{at}/{i}");
        if b["_type"] == "code" {
            lists.flush(&mut output);
            output.push(code(b, &path)?);
            continue;
        }
        if b["_type"] == "image" {
            only(b, &["_key", "_type", "asset", "alt", "caption"], &path)?;
            let image = values.image(&b["asset"], &format!("{path}/asset"))?;
            let src = image["src"].as_str().ok_or_else(|| {
                fail(
                    &path,
                    "inline images need an external URL or a copied public file. Port draft images separately.",
                )
            })?;
            let alt = escape(if b.get("alt").is_some() {
                text(b, "alt", &path)?
            } else {
                image["alt"].as_str().unwrap_or("")
            });
            let caption = if b.get("caption").is_some() {
                format!(
                    r#"<figcaption class="wp-element-caption">{}</figcaption>"#,
                    escape(text(b, "caption", &path)?)
                )
            } else {
                String::new()
            };
            lists.flush(&mut output);
            // Match the saved WordPress image markup so an unchanged page replays without a revision.
            output.push(format!(
                r#"<!-- wp:image -->
<figure class="wp-block-image"><img alt="{alt}" src="{}">{caption}</figure>
<!-- /wp:image -->"#,
                escape(src)
            ));
            continue;
        }
        only(
            b,
            &[
                "_key",
                "_type",
                "style",
                "children",
                "markDefs",
                "listItem",
                "level",
                "listId",
                "listStart",
            ],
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
            if style != "normal" {
                return Err(fail(&path, "only normal text is supported in list items"));
            }
            lists.push(b, i, &path, &html)?;
            continue;
        }
        if ["level", "listId", "listStart"].iter().any(|key| b.get(key).is_some()) {
            return Err(fail(&path, "list metadata needs a list item"));
        }
        lists.flush(&mut output);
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
    lists.flush(&mut output);
    Ok(output.join("\n\n"))
}
