//! Reading a stylesheet and everything it imports into one rule list.

use crate::{
    At, Refusal, Stylesheet,
    modules::{self, Composed},
};
use lightningcss::{
    css_modules,
    error::{ParserError, SelectorError},
    rules::{
        CssRule, CssRuleList, Location, import::ImportRule, layer::LayerBlockRule, media::MediaRule,
        supports::SupportsRule,
    },
    stylesheet::{ParserOptions, StyleSheet},
    traits::IntoOwned,
    values::{image::Image, string::CowArcStr, url::Url},
    visit_types,
    visitor::{Visit, VisitTypes, Visitor},
};
use std::{
    ops::Range,
    path::{Path, PathBuf},
};

/// A stylesheet's text, and the number the host reports its errors under.
#[derive(Debug, Clone)]
pub struct Source {
    pub file: u32,
    pub path: PathBuf,
    pub text: String,
}

/// Finds the files a stylesheet names.
pub trait Host {
    type Error;

    /// The host's error for CSS this crate won't bundle.
    fn refuse(refusal: Refusal) -> Self::Error;

    /// Reads the local stylesheet `@import "<href>"` names in `from`.
    fn import(&mut self, from: &Path, href: &str, at: At) -> Result<Source, Self::Error>;

    /// The URL to write for a relative `url(<target>)` in `from`.
    fn url(&mut self, from: &Path, target: &str, at: At) -> Result<String, Self::Error>;

    /// Emits an imported stylesheet as its own file and returns its URL. An `@import` must come
    /// before every other rule, so a local stylesheet ahead of a remote one can't be inlined.
    fn emit(&mut self, source: &Source, css: String) -> Result<String, Self::Error>;

    /// How messages name a file.
    fn name(&self, path: &Path) -> String {
        path.display().to_string()
    }
}

/// Bundles `source` and its local imports. `module` reads it as a CSS module.
pub fn bundle<H: Host>(host: &mut H, source: Source, module: bool) -> Result<Stylesheet, H::Error> {
    let mut bundler = Bundler {
        host,
        module,
        texts: Vec::new(),
        stack: Vec::new(),
        font_faces: Vec::new(),
        notices: Vec::new(),
    };
    let (rules, _) = bundler.read(source)?;
    let Bundler {
        texts,
        font_faces,
        notices,
        ..
    } = bundler;
    let mut sheet = printable(rules, texts.len());
    sheet.license_comments = notices;
    let composes = if module {
        modules::take_composes(&mut sheet, &texts).map_err(H::refuse)?
    } else {
        Vec::new()
    };
    let modules::Locals {
        classes,
        keyframes,
        mentioned,
    } = modules::locals(&mut sheet, module);
    let pinned = keyframes
        .iter()
        .filter(|name| mentioned.contains(name))
        .cloned()
        .collect();
    for composition in &composes {
        for composed in &composition.names {
            if let Composed::Local(name) = composed
                && !classes.contains(name)
            {
                return Err(H::refuse(Refusal {
                    at: composition.at,
                    message: format!("`composes: {name}` names a class this module doesn't define"),
                    help: "define the class here, or say where it is: `composes: name from \"./other.module.css\"` or `from global`",
                }));
            }
        }
    }
    Ok(Stylesheet {
        sheet,
        classes,
        keyframes,
        pinned,
        composes,
        font_faces,
    })
}

fn printable(rules: Vec<CssRule<'static>>, sources: usize) -> StyleSheet<'static> {
    StyleSheet::new(
        vec![String::new(); sources],
        CssRuleList(rules),
        ParserOptions::default(),
    )
}

/// A file as it was parsed. Lightning CSS's locations hold its index.
pub(crate) struct Read {
    pub file: u32,
    pub path: PathBuf,
    pub text: String,
}

/// The place of a zero-based line and one-based UTF-16 column, after any space before the token.
pub(crate) fn at(file: u32, text: &str, line: u32, column: u32) -> At {
    let mut start = 0;
    for _ in 0..line {
        let Some(end) = text[start..].find(['\n', '\r', '\x0c']) else {
            break;
        };
        start += end + if text[start + end..].starts_with("\r\n") { 2 } else { 1 };
    }
    let mut units = column.saturating_sub(1) as usize;
    let mut offset = start;
    for c in text[start..].chars() {
        if units == 0 {
            break;
        }
        units = units.saturating_sub(c.len_utf16());
        offset += c.len_utf8();
    }
    offset += text[offset..].len() - text[offset..].trim_start().len();
    At { file, offset }
}

struct Bundler<'h, H> {
    host: &'h mut H,
    module: bool,
    texts: Vec<Read>,
    stack: Vec<PathBuf>,
    font_faces: Vec<Vec<String>>,
    notices: Vec<CowArcStr<'static>>,
}

enum Import {
    Remote(ImportRule<'static>),
    Local {
        rule: ImportRule<'static>,
        source: Source,
        rules: Vec<CssRule<'static>>,
        remote: bool,
    },
}

impl<H: Host> Bundler<'_, H> {
    /// A stylesheet's rules with its local imports inlined, and whether any remote `@import` is left.
    fn read(&mut self, source: Source) -> Result<(Vec<CssRule<'static>>, bool), H::Error> {
        let index = self.texts.len();
        let (text, mut sheet) = parse(&source, index as u32, self.module).map_err(H::refuse)?;
        self.texts.push(Read {
            file: source.file,
            path: source.path.clone(),
            text,
        });
        self.notices.append(&mut sheet.license_comments);
        self.stack.push(source.path.clone());

        let mut imports = Vec::new();
        let mut rules = Vec::new();
        for rule in sheet.rules.0 {
            let CssRule::Import(rule) = rule else {
                rules.push(rule);
                continue;
            };
            let place = at(source.file, &self.texts[index].text, rule.loc.line, rule.loc.column);
            let href = rule.url.to_string();
            if is_remote(&href) {
                imports.push((rules.len(), Import::Remote(rule)));
                continue;
            }
            let child = self.host.import(&source.path, &href, place)?;
            if self.stack.contains(&child.path) {
                return Err(H::refuse(Refusal {
                    at: place,
                    message: format!("circular CSS `@import` involving {}", self.host.name(&child.path)),
                    help: "remove the cycle between the imported stylesheets",
                }));
            }
            let (inner, remote) = self.read(child.clone())?;
            imports.push((
                rules.len(),
                Import::Local {
                    rule,
                    source: child,
                    rules: inner,
                    remote,
                },
            ));
        }
        self.stack.pop();

        let mut own = printable(rules, index + 1);
        own.visit(&mut Urls {
            host: &mut *self.host,
            read: &self.texts[index],
            font_faces: &mut self.font_faces,
            in_font_face: false,
        })?;
        let mut own = own.rules.0.into_iter();

        let last_remote = imports.iter().rposition(|(_, import)| match import {
            Import::Remote(_) => true,
            Import::Local { remote, .. } => *remote,
        });
        let mut out = Vec::new();
        let mut taken = 0;
        for (position, (before, import)) in imports.into_iter().enumerate() {
            // Only `@layer a, b;` statements can come before an import.
            out.extend(own.by_ref().take(before - taken));
            taken = before;
            match import {
                Import::Remote(rule) => out.push(CssRule::Import(rule)),
                Import::Local {
                    mut rule,
                    source,
                    rules,
                    remote,
                } => {
                    let conditional =
                        rule.layer.is_some() || rule.supports.is_some() || !rule.media.media_queries.is_empty();
                    // A remote `@import` is only valid at the top of a file: not after the rules of
                    // another stylesheet, nor inside the block a condition on this one becomes.
                    let ahead = last_remote.is_some_and(|last| position < last);
                    if ahead || (remote && (conditional || position > 0)) {
                        let mut sheet = printable(rules, self.texts.len());
                        // The emitted file isn't part of the module, so nothing would rename these.
                        if self.module && !modules::locals(&mut sheet, true).classes.is_empty() {
                            return Err(H::refuse(Refusal {
                                at: at(source.file, &source.text, 0, 1),
                                message: format!(
                                    "{} has classes, and a remote `@import` comes after it",
                                    self.host.name(&source.path)
                                ),
                                help: "put the remote `@import` first, or in a plain stylesheet",
                            }));
                        }
                        let sheet = Stylesheet {
                            sheet,
                            classes: Vec::new(),
                            keyframes: Vec::new(),
                            pinned: Vec::new(),
                            composes: Vec::new(),
                            font_faces: Vec::new(),
                        };
                        rule.url = self.host.emit(&source, sheet.css(&Default::default()))?.into();
                        out.push(CssRule::Import(rule));
                    } else {
                        out.extend(wrap(rule, rules));
                    }
                }
            }
        }
        out.extend(own);
        Ok((out, last_remote.is_some()))
    }
}

/// An inlined import's rules inside the conditions on its `@import`. The layer goes innermost: it
/// is declared only when the conditions hold.
fn wrap(import: ImportRule<'static>, rules: Vec<CssRule<'static>>) -> Vec<CssRule<'static>> {
    let loc: Location = import.loc;
    let mut rules = rules;
    if let Some(name) = import.layer {
        rules = vec![CssRule::LayerBlock(LayerBlockRule {
            name,
            rules: CssRuleList(rules),
            loc,
        })];
    }
    if let Some(condition) = import.supports {
        rules = vec![CssRule::Supports(SupportsRule {
            condition,
            rules: CssRuleList(rules),
            loc,
        })];
    }
    if !import.media.media_queries.is_empty() {
        rules = vec![CssRule::Media(MediaRule {
            query: import.media,
            rules: CssRuleList(rules),
            loc,
        })];
    }
    rules
}

fn is_remote(href: &str) -> bool {
    let href = href.to_ascii_lowercase();
    href.starts_with("http://") || href.starts_with("https://") || href.starts_with("//")
}

/// Parses a file. The returned text has the same byte offsets as the source.
fn parse(source: &Source, index: u32, module: bool) -> Result<(String, StyleSheet<'static>), Refusal> {
    // A byte order mark would join the first selector.
    let mut text = match source.text.strip_prefix('\u{feff}') {
        Some(rest) => format!("   {rest}"),
        None => source.text.clone(),
    };
    loop {
        let refusal = match parse_text(&text, source.file, index, module) {
            Ok(sheet) => return Ok((text, sheet)),
            Err(refusal) => refusal,
        };
        let Some(range) = ignored(&text, refusal.at.offset) else {
            return Err(refusal);
        };
        let blank: String = text[range.clone()]
            .bytes()
            .map(|b| if b == b'\n' || b == b'\r' { b as char } else { ' ' })
            .collect();
        text.replace_range(range, &blank);
    }
}

fn parse_text(text: &str, file: u32, index: u32, module: bool) -> Result<StyleSheet<'static>, Refusal> {
    let options = ParserOptions {
        source_index: index,
        css_modules: module.then(css_modules::Config::default),
        ..Default::default()
    };
    match StyleSheet::parse(text, options) {
        Ok(sheet) => Ok(sheet.into_owned()),
        Err(error) => {
            let (line, column) = error.loc.as_ref().map_or((0, 1), |loc| (loc.line, loc.column));
            let (message, help) = explain(&error.kind);
            Err(Refusal {
                at: at(file, text, line, column),
                message,
                help,
            })
        }
    }
}

fn explain(error: &ParserError<'_>) -> (String, &'static str) {
    match error {
        ParserError::SelectorError(SelectorError::AmbiguousCssModuleClass(name)) => (
            format!("`:{name}` needs its selector in parentheses"),
            "write `:global(.name)` around each selector that keeps its name",
        ),
        ParserError::DeprecatedCssModulesValueRule => (
            "`@value` isn't supported in CSS modules".into(),
            "use a custom property (`--brand: #1f4d3a`), or export the value from TypeScript",
        ),
        ParserError::UnexpectedImportRule => (
            "`@import` must come before every other rule".into(),
            "move it to the top of this stylesheet: browsers ignore a later one",
        ),
        other => (
            format!("invalid CSS: {other}"),
            "fix the CSS syntax error in this stylesheet",
        ),
    }
}

/// The bytes to skip for an error at `offset` that every browser skips too: a `*zoom: 1`
/// declaration, which spoke only to IE 7, or a `;` after the last rule.
fn ignored(text: &str, offset: usize) -> Option<Range<usize>> {
    // The text with comments and strings blanked, so what is left of the punctuation is syntax.
    let mut code = text.as_bytes().to_vec();
    let mut i = 0;
    while i < code.len() {
        let end = match code[i] {
            b'/' if text[i..].starts_with("/*") => text[i..].find("*/").map_or(code.len(), |close| i + close + 2),
            quote @ (b'"' | b'\'') => {
                let mut end = i + 1;
                while end < code.len() && code[end] != quote {
                    end += if code[end] == b'\\' { 2 } else { 1 };
                }
                (end + 1).min(code.len())
            }
            b'\\' => {
                i += 2;
                continue;
            }
            _ => {
                i += 1;
                continue;
            }
        };
        code[i..end].fill(b' ');
        i = end;
    }
    let delimiter = |b: &u8| matches!(b, b';' | b'{' | b'}');
    let start = code[..offset].iter().rposition(delimiter).map_or(0, |i| i + 1);
    let end = code[offset..]
        .iter()
        .position(delimiter)
        .map_or(code.len(), |i| offset + i);
    let declaration = code[start..end].trim_ascii_start().strip_prefix(b"*");
    if let Some(colon) = declaration.and_then(|d| d.iter().position(|b| *b == b':')) {
        let property = declaration?[..colon].trim_ascii_end();
        if !property.is_empty() && property.iter().all(|b| b.is_ascii_alphabetic() || *b == b'-') {
            return Some(start..end);
        }
    }
    let last_rule = code.iter().rposition(|b| *b == b'}')? + 1;
    let tail = &code[last_rule..];
    let stray = tail.contains(&b';') && tail.iter().all(|b| *b == b';' || b.is_ascii_whitespace());
    stray.then_some(last_rule..text.len())
}

struct Urls<'a, H> {
    host: &'a mut H,
    read: &'a Read,
    font_faces: &'a mut Vec<Vec<String>>,
    in_font_face: bool,
}

impl<'i, H: Host> Visitor<'i> for Urls<'_, H> {
    type Error = H::Error;

    fn visit_types(&self) -> VisitTypes {
        visit_types!(RULES | IMAGES | URLS)
    }

    fn visit_rule(&mut self, rule: &mut CssRule<'i>) -> Result<(), Self::Error> {
        self.in_font_face = matches!(rule, CssRule::FontFace(_));
        if self.in_font_face {
            self.font_faces.push(Vec::new());
        }
        match rule {
            // Lightning CSS doesn't offer a visitor this value.
            CssRule::Property(property) => {
                if let Some(value) = &mut property.initial_value {
                    value.visit(self)?;
                }
            }
            CssRule::Unknown(unknown) if unknown.name.eq_ignore_ascii_case("import") => {
                return Err(H::refuse(Refusal {
                    at: at(self.read.file, &self.read.text, unknown.loc.line, unknown.loc.column),
                    message: "browsers ignore an `@import` inside another rule".into(),
                    help: "move it to the top of the stylesheet with its condition: `@import \"./print.css\" print;`",
                }));
            }
            _ => {}
        }
        rule.visit_children(self)?;
        self.in_font_face = false;
        Ok(())
    }

    fn visit_image(&mut self, image: &mut Image<'i>) -> Result<(), Self::Error> {
        match image {
            // Lightning CSS leaves an image set's files out of the types a visitor is offered.
            Image::ImageSet(set) => set
                .options
                .iter_mut()
                .try_for_each(|option| self.visit_image(&mut option.image)),
            _ => image.visit_children(self),
        }
    }

    fn visit_url(&mut self, url: &mut Url<'i>) -> Result<(), Self::Error> {
        if !is_relative(&url.url) {
            return Ok(());
        }
        let place = at(self.read.file, &self.read.text, url.loc.line - 1, url.loc.column);
        let target = self.host.url(&self.read.path, &url.url, place)?;
        if self.in_font_face
            && let Some(face) = self.font_faces.last_mut()
        {
            face.push(target.clone());
        }
        url.url = target.into();
        Ok(())
    }
}

/// Whether a `url(...)` target names a file beside the stylesheet: no scheme, host or leading slash.
fn is_relative(target: &str) -> bool {
    let scheme = target.split_once(':').is_some_and(|(scheme, _)| {
        scheme.starts_with(|c: char| c.is_ascii_alphabetic())
            && scheme.bytes().all(|b| b.is_ascii_alphanumeric() || b"+-.".contains(&b))
    });
    !target.is_empty() && !target.starts_with(['/', '#']) && !scheme
}
