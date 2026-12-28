//! Reading a stylesheet and everything it imports into one rule list.

use crate::{
    At, Budget, Growth, Keyframes, Refusal, Stylesheet, Warning,
    modules::{self, From},
    nesting::{self, Count},
    prepare::{Held, LateImport, MAX_DEPTH, Prepared, Read, held_number, prepare, tokens, too_deep},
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
    collections::{HashMap, HashSet},
    convert::Infallible,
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

    /// The program's budget, the same one for every stylesheet.
    fn budget(&mut self) -> &mut Budget;

    /// How messages name a file.
    fn name(&self, path: &Path) -> String {
        path.display().to_string()
    }
}

/// Bundles `source` and its local imports. `module` reads it as a CSS module.
pub fn bundle<H: Host>(host: &mut H, source: Source, module: bool) -> Result<Stylesheet, H::Error> {
    // Hosts put the file's name before a class.
    let class_prefix = source.path.file_stem().filter(|_| module).map_or(0, |stem| stem.len());
    let name = host.name(&source.path);
    let budget = host.budget();
    if let Some(refusal) = budget.spent() {
        return Err(H::refuse(refusal.clone()));
    }
    budget.charge(&name);
    let first = budget.first(&source.path);
    let mut bundler = Bundler {
        host,
        module,
        texts: Vec::new(),
        stack: Vec::new(),
        font_faces: Vec::new(),
        notices: Vec::new(),
        held: Held::default(),
        mentioned: HashSet::new(),
        emitted: HashSet::new(),
        warnings: Vec::new(),
        free: 0,
        known: HashMap::new(),
        size: 0,
        text: 0,
        deepest: 0,
        class_prefix,
    };
    let (rules, _) = bundler.read(source, 0, first)?;
    let mut sheet = printable(rules);
    bundler.count(&sheet)?;
    let Bundler {
        texts,
        font_faces,
        notices,
        held,
        mentioned,
        emitted,
        warnings,
        ..
    } = bundler;
    sheet.license_comments = notices;
    let modules::Locals {
        classes,
        mut keyframes,
        animations,
    } = modules::locals(&mut sheet, module);
    for css in keyframes.iter_mut().filter_map(|keyframes| keyframes.css.as_mut()) {
        *css = held.restore(css);
    }
    // After the names are read: a rule that only composes is dropped, and its class stays exported.
    let composes = if module {
        modules::take_composes(&mut sheet, &texts, host.budget()).map_err(H::refuse)?
    } else {
        Vec::new()
    };
    let pinned = keyframes
        .iter()
        .map(|keyframes| keyframes.name.clone())
        .filter(|name| mentioned.contains(name))
        .collect();
    let mut borrowed = mentioned;
    borrowed.extend(animations);
    for Keyframes { name, always, .. } in &keyframes {
        if *always {
            borrowed.remove(name);
        } else {
            borrowed.insert(name.clone());
        }
    }
    for composition in composes.iter().filter(|composition| composition.from == From::Module) {
        if let Some(name) = composition.names.iter().find(|name| !classes.contains(*name)) {
            return Err(H::refuse(Refusal {
                at: composition.at,
                message: format!("`composes: {name}` names a class this module doesn't define"),
                help: "define the class here, or say where it is: `composes: name from \"./other.module.css\"` or `from global`",
            }));
        }
    }
    Ok(Stylesheet {
        sheet,
        held,
        classes,
        keyframes,
        pinned,
        borrowed,
        emitted,
        composes,
        font_faces,
        warnings,
    })
}

fn printable(rules: Vec<CssRule<'static>>) -> StyleSheet<'static> {
    StyleSheet::new(Vec::new(), CssRuleList(rules), ParserOptions::default())
}

struct Bundler<'h, H> {
    host: &'h mut H,
    module: bool,
    texts: Vec<Read>,
    stack: Vec<PathBuf>,
    font_faces: Vec<Vec<String>>,
    notices: Vec<CowArcStr<'static>>,
    held: Held,
    /// Every name in a custom property or an at-rule that can use an animation, and every animation a file that
    /// isn't inlined uses.
    mentioned: HashSet<String>,
    /// The animations such a file defines.
    emitted: HashSet<String>,
    warnings: Vec<Warning>,
    /// What it may print before that counts as growth: twice what it read.
    free: usize,
    /// The files it imported.
    known: HashMap<PathBuf, Known>,
    /// What all files read so far take of the budget when they are read again.
    size: usize,
    /// The bytes read so far. Unlike `free`, it only grows.
    text: usize,
    /// How deep the brackets and imports were, at most.
    deepest: usize,
    class_prefix: usize,
}

/// A file to copy the next time it is imported. Reading it takes several times longer.
struct Known {
    rules: Vec<CssRule<'static>>,
    remote: bool,
    /// What it takes of the budget, with the files it imports.
    size: usize,
    /// The bytes of its text and theirs.
    text: usize,
    /// How deep the brackets and imports in it are.
    height: usize,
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
    /// `depth` is how many blocks and imports are around it. Only the program's `first` time gives
    /// warnings.
    fn read(&mut self, source: Source, depth: usize, first: bool) -> Result<(Vec<CssRule<'static>>, bool), H::Error> {
        let index = self.texts.len();
        self.text += source.text.len();
        self.free += 2 * source.text.len();
        let Prepared {
            read,
            late,
            warnings,
            height,
        } = prepare(&source, depth, self.module, &mut self.held, &mut self.mentioned).map_err(H::refuse)?;
        self.deepest = self.deepest.max(depth + height);
        let mut sheet = parse(&read, index as u32, self.module).map_err(H::refuse)?;
        self.texts.push(read);
        if first {
            self.warnings.extend(warnings);
        }
        self.notices.append(&mut sheet.license_comments);
        self.stack.push(source.path.clone());

        let mut imports = Vec::new();
        let mut rules = Vec::new();
        for rule in sheet.rules.0 {
            let CssRule::Import(rule) = rule else {
                rules.push(rule);
                continue;
            };
            let place = self.texts[index].at(rule.loc.line, rule.loc.column);
            let href = rule.url.to_string();
            if is_remote(&href) {
                imports.push((rules.len(), Import::Remote(rule)));
                continue;
            }
            let (child, inner, remote) = self.import(&source.path, &rule, depth, place)?;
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
        let mut late_rules = HashMap::new();
        for (mark, LateImport { rule, at, depth }) in late {
            let (_, mut inner, remote) = self.import(&source.path, &rule, depth, at)?;
            if remote {
                inner.retain(|rule| !matches!(rule, CssRule::Import(_)));
            }
            if remote && first {
                self.warnings.push(Warning {
                    at,
                    message: format!("`@import \"{}\"` comes after other rules, and that file has a remote `@import`, which is left out: move this `@import` to the top of the file, where every browser reads a remote one", rule.url),
                });
            }
            late_rules.insert(mark, wrap(rule, inner));
        }
        self.stack.pop();

        let mut own = printable(rules);
        own.visit(&mut Urls {
            host: &mut *self.host,
            read: &self.texts[index],
            font_faces: &mut self.font_faces,
            in_font_face: false,
            place: None,
        })?;
        if !late_rules.is_empty() {
            let Ok(()) = own.visit(&mut Inline {
                rules: late_rules,
                in_style: false,
            });
        }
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
                        let mut sheet = printable(rules);
                        let modules::Locals {
                            classes,
                            keyframes,
                            animations,
                        } = modules::locals(&mut sheet, self.module);
                        // The emitted file isn't part of the module, so nothing would rename these.
                        if !classes.is_empty() {
                            return Err(H::refuse(Refusal {
                                at: At {
                                    file: source.file,
                                    offset: 0,
                                },
                                message: format!(
                                    "{} has classes, and a remote `@import` comes after it",
                                    self.host.name(&source.path)
                                ),
                                help: "put the remote `@import` first, or in a plain stylesheet",
                            }));
                        }
                        self.mentioned.extend(animations);
                        self.emitted
                            .extend(keyframes.into_iter().map(|keyframes| keyframes.name));
                        self.count(&sheet)?;
                        rule.url = self.host.emit(&source, crate::print(sheet, &self.held))?.into();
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

    /// Takes what `sheet` grows by from the budget.
    fn count(&mut self, sheet: &StyleSheet<'static>) -> Result<(), H::Error> {
        let mut count = Count {
            free: &mut self.free,
            budget: self.host.budget(),
            held: &self.held,
            class_prefix: self.class_prefix,
        };
        count.rules(&sheet.rules).map_err(|loc| {
            let at = self.texts[loc.source_index as usize].at(loc.line, loc.column);
            H::refuse(self.host.budget().refuse(Growth::Nesting, at))
        })
    }

    /// Finds and reads the local stylesheet `rule` names in `from`, inside `depth` blocks.
    #[allow(clippy::type_complexity)]
    fn import(
        &mut self,
        from: &Path,
        rule: &ImportRule<'static>,
        depth: usize,
        at: At,
    ) -> Result<(Source, Vec<CssRule<'static>>, bool), H::Error> {
        let child = self.host.import(from, &rule.url, at)?;
        if self.stack.contains(&child.path) {
            return Err(H::refuse(Refusal {
                at,
                message: format!("circular CSS `@import` involving {}", self.host.name(&child.path)),
                help: "remove the cycle between the imported stylesheets",
            }));
        }
        // Each condition becomes a block.
        let conditions = [
            rule.layer.is_some(),
            rule.supports.is_some(),
            !rule.media.media_queries.is_empty(),
        ];
        let depth = depth + 1 + conditions.into_iter().filter(|condition| *condition).count();
        if let Some(known) = self.known.get(&child.path) {
            let budget = self.host.budget();
            budget.take(known.size, Growth::Import, at).map_err(H::refuse)?;
            if depth + known.height > MAX_DEPTH {
                return Err(H::refuse(too_deep(at)));
            }
            self.text += known.text;
            self.free += 2 * known.text;
            self.size += known.size;
            self.deepest = self.deepest.max(depth + known.height);
            return Ok((child, known.rules.clone(), known.remote));
        }
        // In memory, a token takes far more than its text. An empty file isn't free either.
        let size = child.text.len().max(8 * tokens(&child.text)) + 512;
        let first = self.host.budget().first(&child.path);
        if !first {
            let budget = self.host.budget();
            budget.take(size, Growth::Import, at).map_err(H::refuse)?;
        }
        let before = (self.size, self.text);
        let deepest = std::mem::replace(&mut self.deepest, depth);
        self.size += size;
        let (rules, remote) = self.read(child.clone(), depth, first)?;
        let known = Known {
            rules: rules.clone(),
            remote,
            size: self.size - before.0,
            text: self.text - before.1,
            height: self.deepest - depth,
        };
        self.known.insert(child.path.clone(), known);
        self.deepest = self.deepest.max(deepest);
        Ok((child, rules, remote))
    }
}

/// Puts the rules of late imports where their marks are.
struct Inline {
    rules: HashMap<usize, Vec<CssRule<'static>>>,
    /// Whether the marks are inside a style rule.
    in_style: bool,
}

impl Visitor<'static> for Inline {
    type Error = Infallible;

    fn visit_types(&self) -> VisitTypes {
        visit_types!(RULES)
    }

    fn visit_rule_list(&mut self, rules: &mut CssRuleList<'static>) -> Result<(), Infallible> {
        for mut rule in std::mem::take(&mut rules.0) {
            let mark = match &rule {
                CssRule::Unknown(unknown) => held_number(&unknown.name),
                _ => None,
            };
            if let Some(inlined) = mark.and_then(|mark| self.rules.remove(&mark)) {
                let mut inlined = CssRuleList(inlined);
                if self.in_style {
                    nesting::nest(&mut inlined);
                }
                rules.0.append(&mut inlined.0);
                continue;
            }
            let around = self.in_style;
            self.in_style |= matches!(rule, CssRule::Style(_));
            rule.visit_children(self)?;
            self.in_style = around;
            rules.0.push(rule);
        }
        Ok(())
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

pub(crate) fn is_remote(href: &str) -> bool {
    let href = href.to_ascii_lowercase();
    href.starts_with("http://") || href.starts_with("https://") || href.starts_with("//")
}

/// Parses a file that [`prepare`] wrote.
fn parse(read: &Read, index: u32, module: bool) -> Result<StyleSheet<'static>, Refusal> {
    let options = ParserOptions {
        source_index: index,
        css_modules: module.then(css_modules::Config::default),
        ..Default::default()
    };
    match StyleSheet::parse(&read.text, options) {
        // While it parses, each list keeps room for four items. A copy is a third of the size.
        Ok(sheet) => Ok(sheet.clone().into_owned()),
        Err(error) => {
            let (line, column) = error.loc.as_ref().map_or((0, 1), |loc| (loc.line, loc.column));
            let (message, help) = explain(&error.kind);
            Err(Refusal {
                at: read.at(line, column),
                message,
                help,
            })
        }
    }
}

pub(crate) fn explain(error: &ParserError<'_>) -> (String, &'static str) {
    match error {
        ParserError::SelectorError(SelectorError::AmbiguousCssModuleClass(name)) => (
            format!("`:{name}` needs its selector in parentheses"),
            "write `:global(.name)` around each selector that keeps its name",
        ),
        ParserError::DeprecatedCssModulesValueRule => (
            "`@value` isn't supported in CSS modules".into(),
            "use a custom property (`--brand: #1f4d3a`), or export the value from TypeScript",
        ),
        other => (
            format!("invalid CSS: {other}"),
            "fix the CSS syntax error in this stylesheet",
        ),
    }
}

struct Urls<'a, H> {
    host: &'a mut H,
    read: &'a Read,
    font_faces: &'a mut Vec<Vec<String>>,
    in_font_face: bool,
    /// Where to report a URL whose own location Lightning CSS loses.
    place: Option<At>,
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
        // Lightning CSS doesn't offer a visitor this value.
        if let CssRule::Property(property) = rule {
            let loc = property.loc;
            if let Some(value) = &mut property.initial_value {
                self.place = Some(self.read.at(loc.line, loc.column));
                value.visit(self)?;
                self.place = None;
            }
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
        let own = || self.read.at(url.loc.line - 1, url.loc.column);
        let place = self.place.unwrap_or_else(own);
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
pub(crate) fn is_relative(target: &str) -> bool {
    let scheme = target.split_once(':').is_some_and(|(scheme, _)| {
        scheme.starts_with(|c: char| c.is_ascii_alphabetic())
            && scheme.bytes().all(|b| b.is_ascii_alphanumeric() || b"+-.".contains(&b))
    });
    !target.is_empty() && !target.starts_with(['/', '#']) && !scheme
}
