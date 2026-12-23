//! The stylesheets an app imports, bundled and minified with Lightning CSS.
//!
//! [`bundle`] reads a stylesheet through a [`Host`], which finds files and names emitted ones. It
//! inlines local `@import` rules, rewrites relative `url(...)` references, and reads CSS modules:
//! class names, `:global()`, `:local()` and `composes`. [`Stylesheet::css`] prints the result for
//! the browsers in [`TARGETS`].

mod bundle;
mod modules;
mod prefix;
#[cfg(test)]
mod tests;

pub use bundle::{Host, Source, bundle};
pub use modules::{Composed, Composition, Names};

use lightningcss::{
    stylesheet::{PrinterOptions, StyleSheet},
    targets::{Browsers, Features, Targets},
};

const fn version(major: u32, minor: u32) -> Option<u32> {
    Some((major << 16) | (minor << 8))
}

/// The browsers Vite's default `baseline-widely-available` target names, which the frontend build
/// uses for the same pages.
///
/// Two rewrites stay off because they change what a page means. `light-dark()` becomes variables
/// that only a `color-scheme` in processed CSS sets, and a page can set it in HTML. `:dir()` becomes
/// a list of languages, which ignores the `dir` attribute.
pub const TARGETS: Targets = Targets {
    browsers: Some(Browsers {
        chrome: version(111, 0),
        edge: version(111, 0),
        firefox: version(114, 0),
        safari: version(16, 4),
        ios_saf: version(16, 4),
        android: None,
        ie: None,
        opera: None,
        samsung: None,
    }),
    include: Features::empty(),
    exclude: Features::LightDark.union(Features::DirSelector),
};

/// A place in a stylesheet the host read: its [`Source::file`] and a byte offset.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct At {
    pub file: u32,
    pub offset: usize,
}

/// CSS this crate won't bundle, with the fix.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Refusal {
    pub at: At,
    pub message: String,
    pub help: &'static str,
}

/// A bundled stylesheet.
#[derive(Debug, Clone)]
pub struct Stylesheet {
    sheet: StyleSheet<'static>,
    /// A CSS module's class names, in source order.
    pub classes: Vec<String>,
    /// The names of the `@keyframes` rules, in source order.
    pub keyframes: Vec<String>,
    /// Names a custom property uses, like `fade` in `--enter: fade 1s`. Whoever reads the property
    /// may mean an animation, so a `@keyframes` rule with such a name should keep it.
    pub pinned: Vec<String>,
    /// A CSS module's `composes` declarations.
    pub composes: Vec<Composition>,
    /// For each `@font-face` rule, the URLs the host gave its files.
    pub font_faces: Vec<Vec<String>>,
}

impl Stylesheet {
    /// The CSS without whitespace, with classes and keyframes renamed by `names`.
    pub fn css(&self, names: &Names) -> String {
        let mut sheet = self.sheet.clone();
        modules::rename(&mut sheet, names);
        prefix::add(&mut sheet);
        // Printing fails only for `composes` and dependency analysis, and neither is left.
        let printed = sheet
            .to_css(PrinterOptions {
                minify: true,
                targets: TARGETS,
                ..Default::default()
            })
            .expect("prints parsed CSS");
        image_set_urls(printed.code)
    }
}

/// `image-set("a.png" 1x)` as `image-set(url("a.png") 1x)`. Lightning CSS prints the short form, and
/// whatever moves a stylesheet (the runtime that inlines it, the static exporter) looks for `url()`.
fn image_set_urls(css: String) -> String {
    const NAME: &str = "image-set(";
    if !css.contains(NAME) {
        return css;
    }
    let bytes = css.as_bytes();
    let mut out = String::with_capacity(css.len() + 16);
    let (mut depth, mut sets) = (0usize, Vec::new());
    let (mut copied, mut i) = (0, 0);
    while i < bytes.len() {
        match bytes[i] {
            b'\\' => i += 1,
            b'/' if css[i..].starts_with("/*") => {
                i += css[i..].find("*/").map_or(css.len(), |end| end + 1);
            }
            quote @ (b'"' | b'\'') => {
                let start = i;
                i += 1;
                while i < bytes.len() && bytes[i] != quote {
                    i += if bytes[i] == b'\\' { 2 } else { 1 };
                }
                // A string directly inside `image-set()`: not one in `type("image/avif")`.
                if i < bytes.len() && sets.last() == Some(&depth) {
                    out.push_str(&css[copied..start]);
                    out.push_str("url(");
                    out.push_str(&css[start..=i]);
                    out.push(')');
                    copied = i + 1;
                }
            }
            b'(' => {
                depth += 1;
                if css[..=i].ends_with(NAME) {
                    sets.push(depth);
                }
            }
            b')' => {
                if sets.last() == Some(&depth) {
                    sets.pop();
                }
                depth = depth.saturating_sub(1);
            }
            _ => {}
        }
        i += 1;
    }
    out.push_str(&css[copied..]);
    out
}

/// The browser compiler imports nothing from its host, so it has no random source. Lightning CSS
/// only seeds a hash table with it, and a fixed seed keeps builds repeatable.
#[cfg(all(target_arch = "wasm32", target_os = "unknown"))]
#[unsafe(no_mangle)]
unsafe extern "Rust" fn __getrandom_v03_custom(dest: *mut u8, len: usize) -> Result<(), getrandom::Error> {
    // SAFETY: getrandom passes a writable buffer of `len` bytes.
    unsafe { std::ptr::write_bytes(dest, 0x5a, len) };
    Ok(())
}
