//! Request-time cards. A compiled component supplies escaped HTML using the normal JSX compiler.
//! Only inline styles and explicitly supplied image bytes reach Takumi. No URL is fetched.
use html5gum::{Token, Tokenizer};
use serde::Deserialize;
use serde_json::Value;
use std::io::{Read, Write};
use takumi::prelude::Node;

const MAX_INPUT: u64 = 2 * 1024 * 1024;

#[derive(Deserialize)]
struct FontInput {
    path: String,
    family: Option<String>,
    weight: Option<f32>,
    style: Option<String>,
}

struct LoadedFont {
    family: Option<String>,
    weight: Option<f32>,
    style: Option<String>,
    bytes: Vec<u8>,
}

#[derive(Deserialize)]
struct Request {
    width: Option<u32>,
    height: Option<u32>,
    node: Option<Value>,
    html: Option<String>,
    #[serde(default)]
    images: std::collections::BTreeMap<String, String>,
    #[serde(default)]
    fonts: Vec<FontInput>,
}

/// Shared stdin/stdout protocol of the standalone and hosted binaries.
pub fn render_image(input: impl Read, mut output: impl Write) -> Result<(), String> {
    let mut bytes = Vec::new();
    input
        .take(MAX_INPUT + 1)
        .read_to_end(&mut bytes)
        .map_err(|e| e.to_string())?;
    if bytes.len() as u64 > MAX_INPUT {
        return Err("image request exceeds 2 MiB".into());
    }
    let req: Request = serde_json::from_slice(&bytes).map_err(|e| e.to_string())?;
    let (width, height) = (req.width.unwrap_or(super::WIDTH), req.height.unwrap_or(super::HEIGHT));
    if !(16..=2048).contains(&width) || !(16..=2048).contains(&height) {
        return Err("image dimensions must be between 16 and 2048".into());
    }
    let tree = match (req.node, req.html) {
        (Some(tree), None) => serde_json::from_value(tree).map_err(|e| e.to_string())?,
        (None, Some(html)) => markup(&html)?,
        _ => return Err("provide a node tree or compiled card markup".into()),
    };
    let images = req
        .images
        .into_iter()
        .map(|(src, data)| {
            let bytes = crate::assets::base64_decode(&data).ok_or("invalid card asset")?;
            Ok((src, bytes))
        })
        .collect::<Result<Vec<_>, String>>()?;
    let png = if req.fonts.is_empty() {
        super::png(tree, width, height, images)?
    } else {
        if req.fonts.len() > crate::fonts::MAX_BUNDLED_FACES {
            return Err("too many font faces".into());
        }
        let mut loaded: Vec<LoadedFont> = Vec::with_capacity(req.fonts.len());
        let mut total = 0usize;
        for font in req.fonts {
            if let Some(weight) = font.weight
                && (!weight.is_finite() || !(1.0..=1000.0).contains(&weight))
            {
                return Err("font weight must be between 1 and 1000".into());
            }
            let file = std::fs::File::open(&font.path).map_err(|_| "font file unavailable".to_string())?;
            let meta = file.metadata().map_err(|_| "font file unavailable".to_string())?;
            if !meta.file_type().is_file() {
                return Err("font path must be a regular file".into());
            }
            let remaining = crate::fonts::MAX_TOTAL_FONT_BYTES.saturating_sub(total);
            let limit = remaining.min(crate::fonts::MAX_FONT_FILE_BYTES) as u64;
            let mut buf = Vec::new();
            file.take(limit + 1)
                .read_to_end(&mut buf)
                .map_err(|_| "font file unreadable".to_string())?;
            if buf.is_empty() || buf.len() as u64 > limit {
                return Err("font file exceeds size limit".into());
            }
            total += buf.len();
            loaded.push(LoadedFont {
                family: font.family,
                weight: font.weight,
                style: font.style,
                bytes: buf,
            });
        }
        let custom: Vec<super::CustomFont<'_>> = loaded
            .iter()
            .map(|font| super::CustomFont {
                family: font.family.as_deref(),
                weight: font.weight,
                style: font.style.as_deref(),
                bytes: font.bytes.as_slice(),
            })
            .collect();
        let fonts = super::fonts_with_custom(&custom)?;
        super::png_with_fonts(tree, width, height, images, &fonts)?
    };
    output.write_all(&png).map_err(|e| e.to_string())
}

#[derive(Default)]
struct Element {
    tag: String,
    style: String,
    children: Vec<Node>,
    text: String,
}

impl Element {
    fn flush(&mut self) {
        if !self.text.trim().is_empty() {
            self.children.push(Node::text(std::mem::take(&mut self.text)));
        }
        self.text.clear();
    }
}

fn markup(html: &str) -> Result<Node, String> {
    let mut stack = Vec::new();
    let mut parent = Element::default();
    for token in Tokenizer::new(html) {
        match token.map_err(|_| "invalid markup")? {
            Token::StartTag(tag) => {
                if stack.len() >= 48 {
                    return Err("card markup nested too deeply".into());
                }
                parent.flush();
                let name = String::from_utf8_lossy(&tag.name).into_owned();
                let attr = |key: &[u8]| tag.attributes.get(key).map(|s| String::from_utf8_lossy(s).into_owned());
                let style = attr(b"style").unwrap_or_default();
                match name.as_str() {
                    "img" => {
                        let src = attr(b"src").ok_or("missing image src")?;
                        parent.children.push(Node::image(src).with_style(super::css(&style)?));
                    }
                    "div" | "section" | "main" | "header" | "footer" | "span" | "p" | "h1" | "h2" | "h3" | "h4"
                    | "h5" | "h6" => {
                        stack.push(std::mem::replace(
                            &mut parent,
                            Element {
                                tag: name,
                                style,
                                ..Default::default()
                            },
                        ));
                    }
                    _ => return Err(format!("unsupported card element {name}")),
                }
            }
            Token::String(text) => parent.text.push_str(&String::from_utf8_lossy(&text)),
            Token::EndTag(tag) => {
                if parent.tag.as_bytes() != tag.name.as_slice() {
                    return Err("mismatched card element".into());
                }
                let mut outer = stack.pop().ok_or("unexpected end tag")?;
                let node = if parent.tag != "div" && parent.children.is_empty() && !parent.text.is_empty() {
                    Node::text(parent.text)
                } else {
                    parent.flush();
                    Node::container(parent.children)
                };
                outer.children.push(node.with_style(super::css(&parent.style)?));
                parent = outer;
            }
            Token::Comment(_) => {}
            _ => return Err("invalid card markup".into()),
        }
    }
    if !stack.is_empty() || !parent.text.trim().is_empty() || parent.children.len() != 1 {
        return Err("a card needs one root element".into());
    }
    Ok(parent.children.remove(0))
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;
    #[test]
    fn compiled_card_round_trip() {
        let html = r#"<div style="background-color:#112233;width:100%;height:100%"><span style="font-size:36px">Tea &amp; coffee</span></div>"#;

        let mut bytes = vec![];
        render_image(json!({"html":html}).to_string().as_bytes(), &mut bytes).unwrap();
        assert_eq!(super::super::tests::size(&bytes), (1200, 630));
        for req in [
            json!({"width":99999,"html":html}),
            json!({"html":"<script>bad</script>"}),
            json!({"html":"<p>oops"}),
            json!({"html":html,"node":{}}),
            json!({"html":html,"fonts":[{"path":"/nonexistent/font.woff2"}]}),
        ] {
            assert!(render_image(req.to_string().as_bytes(), &mut Vec::new()).is_err());
        }

        let dir = tempfile::tempdir().unwrap();
        let font_path = dir.path().join("custom.woff2");
        std::fs::write(&font_path, include_bytes!("../og-fonts/Inter-Bold.woff2")).unwrap();
        let mut with_font = vec![];
        render_image(
            json!({
                "html": r#"<div style="width:100%;height:100%;font-family:'Custom',Inter"><span style="font-size:48px">Hello</span></div>"#,
                "fonts": [{"path": font_path.to_string_lossy(), "family": "Custom", "weight": 700, "style": "normal"}]
            })
            .to_string()
            .as_bytes(),
            &mut with_font,
        )
        .unwrap();
        assert_eq!(super::super::tests::size(&with_font), (1200, 630));
    }
}
