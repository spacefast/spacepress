//! CSS modules: which names a file defines, what it composes, and renaming both.

use crate::{At, Keyframes, Refusal, prepare::Read};
use indexmap::{IndexMap, IndexSet};
use lightningcss::{
    properties::{
        Property, PropertyId,
        animation::AnimationName,
        css_modules::{Composes, Specifier},
        custom::{Token, TokenList, TokenOrValue},
    },
    rules::{CssRule, CssRuleList, keyframes::KeyframesName},
    selector::{Component, PseudoClass, PseudoElement, Selector},
    stylesheet::{PrinterOptions, StyleSheet},
    traits::ToCss,
    visit_types,
    visitor::{Visit, VisitTypes, Visitor},
};
use parcel_selectors::parser::NthOfSelectorData;
use std::{
    collections::HashMap,
    convert::Infallible,
    path::{Path, PathBuf},
};

/// The output name of each class and `@keyframes` rule. A name that isn't here stays as written.
#[derive(Debug, Clone, Default)]
pub struct Names {
    pub classes: HashMap<String, String>,
    pub keyframes: HashMap<String, String>,
}

/// `.class { composes: ... }`.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Composition {
    pub class: String,
    pub names: Vec<Composed>,
    pub at: At,
}

/// A class that `composes` adds.
#[derive(Debug, Clone, PartialEq, Eq, Hash)]
pub enum Composed {
    /// From the same file.
    Local(String),
    /// `from global`: used as written.
    Global(String),
    /// `from "<href>"`, written in the file `in_file`.
    From {
        class: String,
        href: String,
        in_file: PathBuf,
    },
}

#[derive(Clone, Copy)]
enum Name {
    Class,
    /// The name a `@keyframes` rule defines.
    Keyframes,
    /// A name an animation uses.
    Animation,
}

/// Calls `rename` with each name a module may change, in source order.
struct Walk<F> {
    rename: F,
}

impl<F: FnMut(Name, &str) -> Option<String>> Walk<F> {
    fn selector(&mut self, selector: &mut Selector<'_>, local: bool) {
        // Lightning CSS stores compounds right to left, and each compound left to right.
        let mut parts: Vec<_> = selector.iter_mut_raw_match_order().collect();
        for compound in parts.rsplit_mut(|part| matches!(part, Component::Combinator(_))) {
            for part in compound {
                self.component(part, local);
            }
        }
    }

    fn component(&mut self, component: &mut Component<'_>, local: bool) {
        match component {
            Component::Class(class) if local => {
                if let Some(name) = (self.rename)(Name::Class, &class.0) {
                    class.0 = name.into();
                }
            }
            Component::Negation(list)
            | Component::Is(list)
            | Component::Where(list)
            | Component::Has(list)
            | Component::Any(_, list) => list.iter_mut().for_each(|s| self.selector(s, local)),
            Component::NthOf(nth) => {
                let mut list = nth.clone_selectors();
                list.iter_mut().for_each(|s| self.selector(s, local));
                *nth = NthOfSelectorData::new(*nth.nth_data(), list);
            }
            Component::Slotted(selector) | Component::Host(Some(selector)) => self.selector(selector, local),
            Component::NonTSPseudoClass(PseudoClass::Local { selector }) => self.selector(selector, true),
            Component::NonTSPseudoClass(PseudoClass::Global { selector }) => self.selector(selector, false),
            Component::PseudoElement(
                PseudoElement::CueFunction { selector } | PseudoElement::CueRegionFunction { selector },
            ) => self.selector(selector, local),
            _ => {}
        }
    }

    /// The names in a value kept as tokens, including those in functions and `var()` fallbacks.
    fn tokens(&mut self, list: &mut TokenList<'_>) {
        for token in &mut list.0 {
            match token {
                TokenOrValue::AnimationName(name) => self.animation(name),
                TokenOrValue::Token(Token::Ident(name) | Token::String(name)) => {
                    if let Some(renamed) = (self.rename)(Name::Animation, name) {
                        *name = renamed.into();
                    }
                }
                TokenOrValue::Function(function) => self.tokens(&mut function.arguments),
                TokenOrValue::Var(var) => {
                    if let Some(fallback) = &mut var.fallback {
                        self.tokens(fallback);
                    }
                }
                TokenOrValue::Env(env) => {
                    if let Some(fallback) = &mut env.fallback {
                        self.tokens(fallback);
                    }
                }
                _ => {}
            }
        }
    }

    fn animation(&mut self, name: &mut AnimationName<'_>) {
        match name {
            AnimationName::None => {}
            AnimationName::Ident(ident) => {
                if let Some(name) = (self.rename)(Name::Animation, &ident.0) {
                    ident.0 = name.into();
                }
            }
            AnimationName::String(string) => {
                if let Some(name) = (self.rename)(Name::Animation, &string.0) {
                    string.0 = name.into();
                }
            }
        }
    }
}

impl<'i, F: FnMut(Name, &str) -> Option<String>> Visitor<'i> for Walk<F> {
    type Error = Infallible;

    fn visit_types(&self) -> VisitTypes {
        visit_types!(RULES | SELECTORS | PROPERTIES)
    }

    fn visit_rule(&mut self, rule: &mut CssRule<'i>) -> Result<(), Infallible> {
        if let CssRule::Keyframes(keyframes) = rule {
            let name = match &mut keyframes.name {
                KeyframesName::Ident(ident) => &mut ident.0,
                KeyframesName::Custom(string) => string,
            };
            if let Some(renamed) = (self.rename)(Name::Keyframes, name) {
                *name = renamed.into();
            }
        }
        rule.visit_children(self)
    }

    fn visit_selector(&mut self, selector: &mut Selector<'i>) -> Result<(), Infallible> {
        self.selector(selector, true);
        Ok(())
    }

    fn visit_property(&mut self, property: &mut Property<'i>) -> Result<(), Infallible> {
        match property {
            Property::Animation(list, _) => list.iter_mut().for_each(|a| self.animation(&mut a.name)),
            Property::AnimationName(list, _) => list.iter_mut().for_each(|name| self.animation(name)),
            // A value with `var()` stays a list of tokens.
            Property::Unparsed(unparsed)
                if matches!(
                    unparsed.property_id,
                    PropertyId::Animation(_) | PropertyId::AnimationName(_)
                ) =>
            {
                self.tokens(&mut unparsed.value);
            }
            _ => {}
        }
        property.visit_children(self)
    }
}

fn walk(sheet: &mut StyleSheet<'static>, rename: impl FnMut(Name, &str) -> Option<String>) {
    let Ok(()) = sheet.visit(&mut Walk { rename });
}

/// The names a stylesheet defines, each once, in source order.
#[derive(Default)]
pub(crate) struct Locals {
    /// Of a module only.
    pub classes: Vec<String>,
    pub keyframes: Vec<Keyframes>,
}

pub(crate) fn locals(sheet: &mut StyleSheet<'static>, module: bool) -> Locals {
    let mut classes: IndexSet<String> = IndexSet::new();
    let mut keyframes: IndexMap<String, usize> = IndexMap::new();
    walk(sheet, |kind, name| {
        match kind {
            Name::Class if module && !classes.contains(name) => {
                classes.insert(name.to_string());
            }
            Name::Keyframes => *keyframes.entry(name.to_string()).or_default() += 1,
            _ => {}
        }
        None
    });
    let mut printed: HashMap<&str, (usize, String)> = HashMap::new();
    for rule in &sheet.rules.0 {
        let CssRule::Keyframes(rule) = rule else { continue };
        let name = match &rule.name {
            KeyframesName::Ident(ident) => &*ident.0,
            KeyframesName::Custom(string) => string,
        };
        let (count, css) = printed.entry(name).or_default();
        *count += 1;
        *css += &rule.to_css_string(PrinterOptions::default()).unwrap_or_default();
    }
    let keyframes = keyframes.into_iter().map(|(name, count)| {
        let css = printed.remove(&*name).filter(|(top, _)| *top == count);
        Keyframes {
            css: css.map(|(_, css)| css),
            name,
        }
    });
    Locals {
        keyframes: keyframes.collect(),
        classes: classes.into_iter().collect(),
    }
}

pub(crate) fn rename(sheet: &mut StyleSheet<'static>, names: &Names) {
    if names.classes.is_empty() && names.keyframes.is_empty() {
        return;
    }
    walk(sheet, |kind, name| match kind {
        Name::Class => names.classes.get(name).cloned(),
        Name::Keyframes | Name::Animation => names.keyframes.get(name).cloned(),
    });
}

/// What the class names of a program's `composes` may take, written out for each class.
pub const MAX_COMPOSED: usize = 8 * 1024 * 1024;

/// Removes every `composes` declaration and returns what each asks for.
pub(crate) fn take_composes(sheet: &mut StyleSheet<'static>, texts: &[Read]) -> Result<Vec<Composition>, Refusal> {
    let mut visitor = TakeComposes {
        texts,
        nested: false,
        found: Vec::new(),
        size: 0,
    };
    sheet.visit(&mut visitor)?;
    Ok(visitor.found)
}

struct TakeComposes<'a> {
    texts: &'a [Read],
    nested: bool,
    found: Vec<Composition>,
    /// The bytes of the names found, each once for every class that composes it.
    size: usize,
}

impl<'i> Visitor<'i> for TakeComposes<'_> {
    type Error = Refusal;

    fn visit_types(&self) -> VisitTypes {
        visit_types!(RULES)
    }

    /// Visits the rules, then drops each one that held only `composes`.
    fn visit_rule_list(&mut self, rules: &mut CssRuleList<'i>) -> Result<(), Refusal> {
        let mut kept = Vec::with_capacity(rules.0.len());
        for mut rule in std::mem::take(&mut rules.0) {
            let before = self.found.len();
            self.visit_rule(&mut rule)?;
            let emptied = self.found.len() > before && matches!(&rule, CssRule::Style(style) if style.is_empty());
            if !emptied {
                kept.push(rule);
            }
        }
        rules.0 = kept;
        Ok(())
    }

    fn visit_rule(&mut self, rule: &mut CssRule<'i>) -> Result<(), Refusal> {
        let (declarations, selectors, loc) = match rule {
            CssRule::Style(style) => (&mut style.declarations, Some(&style.selectors), style.loc),
            CssRule::NestedDeclarations(nested) => (&mut nested.declarations, None, nested.loc),
            _ => return rule.visit_children(self),
        };
        let read = &self.texts[loc.source_index as usize];
        for list in [&mut declarations.declarations, &mut declarations.important_declarations] {
            for property in list.iter() {
                let Property::Composes(composes) = property else {
                    // A value the parser can't read stays as tokens.
                    if property.property_id().name().eq_ignore_ascii_case("composes") {
                        return Err(Refusal {
                            at: read.at(loc.line, loc.column),
                            message: "can't read a `composes` value in this rule".into(),
                            help: "write class names separated by spaces, then `from \"./other.module.css\"` or `from global`; repeat `composes` for another file",
                        });
                    }
                    continue;
                };
                let place = read.at(composes.loc.line - 1, composes.loc.column);
                let classes: Option<Vec<_>> = selectors
                    .filter(|_| !self.nested)
                    .and_then(|selectors| selectors.0.iter().map(single_class).collect());
                let Some(classes) = classes else {
                    return Err(Refusal {
                        at: place,
                        message: "`composes` works only in a rule for one class, like `.card { ... }`".into(),
                        help: "move it to the class's own rule, or list both classes on the element: `className={`${styles.a} ${styles.b}`}`",
                    });
                };
                let names: usize = composes.names.iter().map(|name| name.0.len() + 1).sum();
                self.size = self.size.saturating_add(names.saturating_mul(classes.len()));
                if self.size > MAX_COMPOSED {
                    return Err(Refusal {
                        at: place,
                        message: format!(
                            "the classes here compose more than {} MB of names",
                            MAX_COMPOSED / 1024 / 1024
                        ),
                        help: "compose one class that has the shared rules",
                    });
                }
                self.found.extend(classes.into_iter().map(|class| Composition {
                    class,
                    names: composed(composes, &read.path),
                    at: place,
                }));
            }
            list.retain(|property| !matches!(property, Property::Composes(_)));
        }
        let outer = std::mem::replace(&mut self.nested, true);
        let visited = rule.visit_children(self);
        self.nested = outer;
        visited
    }
}

/// The class of a selector that is only `.class`.
fn single_class(selector: &Selector<'_>) -> Option<String> {
    let mut parts = selector.iter_raw_match_order();
    match (parts.next()?, parts.next()) {
        (Component::Class(class), None) => Some(class.0.to_string()),
        (Component::NonTSPseudoClass(PseudoClass::Local { selector }), None) => single_class(selector),
        _ => None,
    }
}

fn composed(composes: &Composes<'_>, path: &Path) -> Vec<Composed> {
    composes
        .names
        .iter()
        .map(|name| {
            let class = name.0.to_string();
            match &composes.from {
                None | Some(Specifier::SourceIndex(_)) => Composed::Local(class),
                Some(Specifier::Global) => Composed::Global(class),
                Some(Specifier::File(href)) => Composed::From {
                    class,
                    href: href.to_string(),
                    in_file: path.to_path_buf(),
                },
            }
        })
        .collect()
}
