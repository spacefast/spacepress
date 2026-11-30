//! Open Graph cards, rendered with takumi (the `og` feature; native builds only).
//!
//! [`render_default_og_card`] draws the card a site gets when `defineConfig({ meta })` has a title and
//! no Open Graph image: the title, the description and the logo on the style's colors, 1200×630 PNG.
//! [`render_og_node_tree`] renders any takumi node tree, given as JSON (`{ "type": "container",
//! "style": "…", "children": [...] }`), so a host renders its own cards with the same renderer and
//! fonts. Inter (SIL OFL 1.1, `src/og-fonts/`) is bundled; it is the only font the cards use.

use crate::meta::{Image, Resolved as Meta};
use crate::style::Resolved as Style;
use takumi::prelude::{FontResource, FontSource, Fonts, ImageSource, Node, OutputFormat, RenderOptions, Viewport};

type Result<T> = std::result::Result<T, String>;

/// The card's size, the Open Graph image size most sites read.
pub const WIDTH: u32 = 1200;
pub const HEIGHT: u32 = 630;

const INTER_REGULAR: &[u8] = include_bytes!("og-fonts/Inter-Regular.woff2");
const INTER_BOLD: &[u8] = include_bytes!("og-fonts/Inter-Bold.woff2");

fn fonts() -> Result<Fonts> {
    let mut fonts = Fonts::default();
    for bytes in [INTER_REGULAR, INTER_BOLD] {
        fonts
            .register(FontResource::new(FontSource::from_static(bytes)))
            .map_err(|e| format!("the bundled Inter font doesn't load: {e}"))?;
    }
    Ok(fonts)
}

fn css(css: &str) -> Result<takumi::prelude::Style> {
    css.parse().map_err(|e| format!("the card's style `{css}` isn't one takumi reads: {e}"))
}

fn png(node: Node, width: u32, height: u32, images: Vec<(String, Vec<u8>)>) -> Result<Vec<u8>> {
    let fonts = fonts()?;
    let mut sources = std::collections::HashMap::new();
    for (src, bytes) in images {
        let source = ImageSource::from_bytes(&bytes).map_err(|e| format!("the card's image `{src}` doesn't decode: {e}"))?;
        sources.insert(std::sync::Arc::<str>::from(src), source);
    }
    let options = RenderOptions::builder()
        .viewport(Viewport::new((width, height)))
        .node(node)
        .fonts(&fonts)
        .images(sources)
        .build();
    let bitmap = takumi::render(options).map_err(|e| format!("the card doesn't render: {e}"))?;
    let mut out = Vec::new();
    takumi::write_image(&bitmap, &mut out, OutputFormat::Png).map_err(|e| format!("the card doesn't encode: {e}"))?;
    Ok(out)
}

/// A color takumi can read: the style's `#hex` value, or a neutral one for other syntaxes.
fn color(value: &str, fallback: &str) -> String {
    if crate::style::luminance(value).is_some() { value.to_string() } else { fallback.to_string() }
}

/// The default card for a site: its title (and description) on the style's background, with its
/// logo when the logo is an image file in the build. A 1200×630 PNG.
pub fn render_default_og_card(meta: &Meta, style: &Style) -> Result<Vec<u8>> {
    let colors = if style.appearance == crate::style::Appearance::Dark { &style.dark } else { &style.light };
    let background = color(&colors["background"], "#ffffff");
    let foreground = color(&colors["foreground"], "#0a0a0a");
    let muted = color(&colors["muted-foreground"], "#525252");
    let primary = color(&colors["primary"], "#171717");
    let title = meta.title.clone().unwrap_or_default();
    let mut children = Vec::new();
    let mut images = Vec::new();
    if let Some(Image::Asset { file, bytes }) = &meta.logo
        && !file.ends_with(".ico")
    {
        images.push(("logo".to_string(), bytes.clone()));
        children.push(Node::image("logo").with_style(css("height: 96px; width: auto; margin-bottom: 48px;")?));
    }
    // Long titles step down so a card stays two or three lines.
    let size = match title.chars().count() {
        0..=28 => 88,
        29..=56 => 72,
        _ => 56,
    };
    children.push(Node::text(title).with_style(css(&format!(
        "font-size: {size}px; font-weight: 700; line-height: 1.1; letter-spacing: -0.02em; color: {foreground};"
    ))?));
    if let Some(description) = &meta.description {
        children.push(Node::text(description.clone()).with_style(css(&format!(
            "font-size: 34px; line-height: 1.35; margin-top: 28px; color: {muted};"
        ))?));
    }
    let card = Node::container(children).with_style(css(&format!(
        "display: flex; flex-direction: column; justify-content: center; width: 100%; height: 100%; \
         padding: 80px 96px; background-color: {background}; border-bottom: 16px solid {primary}; font-family: Inter;"
    ))?);
    png(card, WIDTH, HEIGHT, images)
}

/// Renders a takumi node tree given as JSON to a PNG of `width`×`height`, with the bundled fonts.
/// `images` are the bytes of each `src` the tree names.
pub fn render_og_node_tree(
    tree: &serde_json::Value,
    width: u32,
    height: u32,
    images: Vec<(String, Vec<u8>)>,
) -> Result<Vec<u8>> {
    let node: Node = serde_json::from_value(tree.clone()).map_err(|e| format!("this isn't a takumi node tree: {e}"))?;
    png(node, width, height, images)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn size(png: &[u8]) -> (u32, u32) {
        assert_eq!(&png[..8], b"\x89PNG\r\n\x1a\n");
        let word = |at: usize| u32::from_be_bytes(png[at..at + 4].try_into().unwrap());
        (word(16), word(20))
    }

    #[test]
    fn the_default_card_is_a_1200_by_630_png_in_the_style_colors() {
        let meta = Meta {
            title: Some("The Kitchen Sink".into()),
            description: Some("Every SpacePress feature in one site.".into()),
            ..Meta::default()
        };
        let style = crate::style::Config::default().resolve();
        let card = render_default_og_card(&meta, &style).unwrap();
        assert_eq!(size(&card), (WIDTH, HEIGHT));
        assert!(card.len() > 4000, "the card holds text: {} bytes", card.len());
        let blank = render_default_og_card(&Meta { title: Some(String::new()), ..Meta::default() }, &style).unwrap();
        assert_ne!(card, blank, "the title is drawn");
        let dark = crate::style::Config { appearance: crate::style::Appearance::Dark, ..Default::default() }.resolve();
        assert_ne!(card, render_default_og_card(&meta, &dark).unwrap(), "the colors come from the style");
    }

    #[test]
    fn a_logo_is_drawn_on_the_card() {
        let svg = br##"<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" width="10" height="10"><rect width="10" height="10" fill="#b4532a"/></svg>"##;
        let style = crate::style::Config::default().resolve();
        let plain = Meta { title: Some("Hi".into()), ..Meta::default() };
        let logo = Meta {
            logo: Some(Image::Asset { file: "meta-logo-0.svg".into(), bytes: svg.to_vec() }),
            ..plain.clone()
        };
        assert_ne!(
            render_default_og_card(&plain, &style).unwrap(),
            render_default_og_card(&logo, &style).unwrap()
        );
    }

    #[test]
    fn a_node_tree_renders_from_json() {
        let tree = serde_json::json!({
            "type": "container",
            "style": { "width": "100%", "height": "100%", "backgroundColor": "#0f766e" },
            "children": [{ "type": "text", "text": "Docs" }]
        });
        let png = render_og_node_tree(&tree, 600, 315, Vec::new()).unwrap();
        assert_eq!(size(&png), (600, 315));
        let error = render_og_node_tree(&serde_json::json!({ "type": "video" }), 10, 10, Vec::new()).unwrap_err();
        assert!(error.contains("isn't a takumi node tree"), "{error}");
    }
}
