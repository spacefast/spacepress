//! CSS modules: which names a file defines, what it composes, and renaming both.

use crate::{At, Budget, Growth, Keyframes, Refusal, prepare::Read};
use indexmap::{IndexMap, IndexSet};
use lightningcss::{
    properties::{
        Property, PropertyId,
        animation::AnimationName,
        css_modules::Specifier,
        custom::{Token, TokenList, TokenOrValue},
    },
    rules::{CssRule, CssRuleList, keyframes::KeyframesName},
    selector::{Component, PseudoClass, PseudoElement, Selector},
    stylesheet::{PrinterOptions, StyleSheet},
    traits::ToCss,
    vendor_prefix::VendorPrefix,
    visit_types,
    visitor::{Visit, VisitTypes, Visitor},
};
use parcel_selectors::parser::NthOfSelectorData;
use std::{
    collections::{HashMap, HashSet},
    convert::Infallible,
    path::PathBuf,
};

/// The output name of each class and `@keyframes` rule. A name that isn't here stays as written.
#[derive(Debug, Clone, Default)]
pub struct Names {
    pub classes: HashMap<String, String>,
    pub keyframes: HashMap<String, String>,
}

/// `.a, .b { composes: c d from "./other.module.css" }`.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Composition {
    pub classes: Vec<String>,
    /// The classes it adds to each of those.
    pub names: IndexSet<String>,
    pub from: From,
    pub at: At,
}

/// Where the classes that `composes` names are.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum From {
    /// In the same module.
    Module,
    /// `from global`: used as written.
    Global,
    /// `from "<href>"`, written in the file `in_file`.
    File { href: String, in_file: PathBuf },
}

#[derive(Clone, Copy)]
enum Name {
    Class,
    /// The name a `@keyframes` rule defines.
    Keyframes,
    /// A name an animation uses.
    Animation,
}

/// What an `animation` shorthand reads as something else than a name. We take such a word for a keyword even
/// where it is there twice and the second one would be the name.
const ANIMATION_KEYWORDS: [&str; 19] = [
    "normal",
    "reverse",
    "alternate",
    "alternate-reverse",
    "none",
    "forwards",
    "backwards",
    "both",
    "running",
    "paused",
    "infinite",
    "linear",
    "ease",
    "ease-in",
    "ease-out",
    "ease-in-out",
    "step-start",
    "step-end",
    "auto",
];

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
    fn tokens(&mut self, list: &mut [TokenOrValue<'_>], shorthand: bool) {
        for token in list {
            match token {
                TokenOrValue::AnimationName(name) => self.animation(name),
                TokenOrValue::Token(Token::Ident(name))
                    if shorthand && ANIMATION_KEYWORDS.iter().any(|word| name.eq_ignore_ascii_case(word)) => {}
                TokenOrValue::Token(Token::Ident(name) | Token::String(name)) => {
                    if let Some(renamed) = (self.rename)(Name::Animation, name) {
                        *name = renamed.into();
                    }
                }
                TokenOrValue::DashedIdent(name) => {
                    if let Some(renamed) = (self.rename)(Name::Animation, &name.0) {
                        *token = TokenOrValue::Token(Token::Ident(renamed.into()));
                    }
                }
                TokenOrValue::Function(function) => {
                    let arguments = &mut function.arguments.0;
                    match &*function.name.0.to_ascii_lowercase() {
                        // `end` in `steps()` is no name, and the others are conditions of `if()`.
                        "steps" | "style" | "media" | "supports" => {}
                        // An attribute, and what stands in for it.
                        "attr" => {
                            let comma = |token: &TokenOrValue<'_>| matches!(token, TokenOrValue::Token(Token::Comma));
                            let fallback = arguments.iter().position(comma).unwrap_or(arguments.len());
                            self.tokens(&mut arguments[fallback..], shorthand);
                        }
                        _ => self.tokens(arguments, shorthand),
                    }
                }
                TokenOrValue::Var(var) => {
                    if let Some(fallback) = &mut var.fallback {
                        self.tokens(&mut fallback.0, shorthand);
                    }
                }
                TokenOrValue::Env(env) => {
                    if let Some(fallback) = &mut env.fallback {
                        self.tokens(&mut fallback.0, shorthand);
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
                let shorthand = matches!(unparsed.property_id, PropertyId::Animation(_));
                self.tokens(&mut unparsed.value, shorthand);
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
    pub classes: IndexSet<String>,
    pub keyframes: Vec<Keyframes>,
    /// The names its `animation` and `animation-name` declarations have.
    pub animations: HashSet<String>,
}

pub(crate) fn locals(sheet: &mut StyleSheet<'static>, module: bool) -> Locals {
    let mut classes: IndexSet<String> = IndexSet::new();
    let mut keyframes: IndexMap<String, usize> = IndexMap::new();
    let mut animations = HashSet::new();
    walk(sheet, |kind, name| {
        match kind {
            Name::Class if module && !classes.contains(name) => {
                classes.insert(name.to_string());
            }
            Name::Keyframes => *keyframes.entry(name.to_string()).or_default() += 1,
            Name::Animation => {
                animations.insert(name.to_string());
            }
            Name::Class => {}
        }
        None
    });
    let mut printed: HashMap<&str, (usize, String)> = HashMap::new();
    for rule in &sheet.rules.0 {
        let CssRule::Keyframes(rule) = rule else { continue };
        let (count, css) = printed.entry(keyframes_name(&rule.name)).or_default();
        *count += 1;
        *css += &rule.to_css_string(PrinterOptions::default()).unwrap_or_default();
    }
    let mut always = HashSet::new();
    unconditional_keyframes(&sheet.rules.0, &mut always);
    let keyframes = keyframes.into_iter().map(|(name, count)| {
        let css = printed.remove(&*name).filter(|(top, _)| *top == count);
        Keyframes {
            css: css.map(|(_, css)| css),
            always: always.contains(&*name),
            name,
        }
    });
    Locals {
        keyframes: keyframes.collect(),
        classes,
        animations,
    }
}

fn keyframes_name<'a>(name: &'a KeyframesName<'_>) -> &'a str {
    match name {
        KeyframesName::Ident(ident) => &ident.0,
        KeyframesName::Custom(string) => string,
    }
}

/// The names with a rule outside every condition. A layer is no condition.
fn unconditional_keyframes<'a>(rules: &'a [CssRule<'static>], names: &mut HashSet<&'a str>) {
    for rule in rules {
        match rule {
            // Every browser reads these two.
            CssRule::Keyframes(rule) if rule.vendor_prefix.intersects(VendorPrefix::None | VendorPrefix::WebKit) => {
                names.insert(keyframes_name(&rule.name));
            }
            CssRule::LayerBlock(layer) => unconditional_keyframes(&layer.rules.0, names),
            _ => {}
        }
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

/// Removes every `composes` declaration and returns what each asks for.
pub(crate) fn take_composes(
    sheet: &mut StyleSheet<'static>,
    texts: &[Read],
    budget: &mut Budget,
) -> Result<Vec<Composition>, Refusal> {
    let mut visitor = TakeComposes {
        texts,
        nested: false,
        found: Vec::new(),
        budget,
    };
    sheet.visit(&mut visitor)?;
    Ok(visitor.found)
}

struct TakeComposes<'a> {
    texts: &'a [Read],
    nested: bool,
    found: Vec<Composition>,
    budget: &'a mut Budget,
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
                // Each declaration of a rule has its own copy of the rule's classes.
                let copied = classes.iter().map(|class| class.len() + 64).sum();
                self.budget.take(copied, Growth::Composes, place)?;
                self.found.push(Composition {
                    classes,
                    names: composes.names.iter().map(|name| name.0.to_string()).collect(),
                    from: match &composes.from {
                        None | Some(Specifier::SourceIndex(_)) => From::Module,
                        Some(Specifier::Global) => From::Global,
                        Some(Specifier::File(href)) => From::File {
                            href: href.to_string(),
                            in_file: read.path.clone(),
                        },
                    },
                    at: place,
                });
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
