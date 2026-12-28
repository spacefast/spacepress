//! The stylesheets an app imports, bundled and minified with Lightning CSS.
//!
//! [`bundle`] reads a stylesheet through a [`Host`], which finds files and names emitted ones. It
//! inlines local `@import` rules, rewrites relative `url(...)` references, and reads CSS modules:
//! class names, `:global()`, `:local()` and `composes`. [`Stylesheet::css`] prints the result for
//! the browsers in [`TARGETS`].

mod budget;
mod bundle;
mod modules;
mod nesting;
mod prefix;
mod prepare;
#[cfg(test)]
mod tests;
mod text;

pub use budget::{Budget, Growth};
pub use bundle::{Host, Source, bundle};
pub use modules::{Composition, From, Names};

use indexmap::IndexSet;
use std::collections::HashSet;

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
    // The author's `(min-width: 600px)` works in browsers older than these too.
    include: Features::MediaRangeSyntax,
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

/// CSS that browsers skip, or that only some may read.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Warning {
    pub at: At,
    pub message: String,
}

/// The `@keyframes` rules of one name.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Keyframes {
    pub name: String,
    /// The rules as printed, to tell whether two stylesheets define the same animation. None when a
    /// condition around one decides if it applies.
    pub css: Option<String>,
    /// Whether one of them stands outside every condition.
    pub always: bool,
}

/// A bundled stylesheet.
#[derive(Debug, Clone)]
pub struct Stylesheet {
    sheet: StyleSheet<'static>,
    held: prepare::Held,
    /// A CSS module's class names, in source order.
    pub classes: IndexSet<String>,
    /// The `@keyframes` rules, in source order.
    pub keyframes: Vec<Keyframes>,
    /// Names a custom property uses, like `fade` in `--enter: fade 1s`. Whoever reads the property
    /// may mean an animation, so a `@keyframes` rule with such a name should keep it. So should one that an
    /// emitted file uses, or a rule such as `@property` or `@function`: nothing renames those.
    pub pinned: Vec<String>,
    /// Names it may use for an animation, in a declaration or where `pinned` ones are, and doesn't define, and
    /// those it defines only inside a condition.
    pub borrowed: HashSet<String>,
    /// The `@keyframes` rules of the files it emitted. A new name must not be one of these.
    pub emitted: HashSet<String>,
    /// A CSS module's `composes` declarations.
    pub composes: Vec<Composition>,
    /// For each `@font-face` rule, the URLs the host gave its files.
    pub font_faces: Vec<Vec<String>>,
    /// What the output leaves out or doesn't know, in every file read.
    pub warnings: Vec<Warning>,
}

impl Stylesheet {
    /// The CSS without whitespace, with classes and keyframes renamed by `names`.
    pub fn css(self, names: &Names) -> String {
        let mut sheet = self.sheet;
        modules::rename(&mut sheet, names);
        print(sheet, &self.held)
    }
}

fn print(mut sheet: StyleSheet<'static>, held: &prepare::Held) -> String {
    prefix::add(&mut sheet);
    // Printing fails only for `composes` and dependency analysis, and neither is left.
    let printed = sheet
        .to_css(PrinterOptions {
            minify: true,
            targets: TARGETS,
            ..Default::default()
        })
        .expect("prints parsed CSS");
    let css = text::image_set_urls(text::show_legacy_gradients(&printed.code));
    held.restore(&css)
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
