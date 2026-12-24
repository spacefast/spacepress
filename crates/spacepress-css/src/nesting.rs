//! How long a stylesheet gets when its nested rules are written out for browsers without nesting.

use crate::{
    Refusal,
    prepare::{Held, Read},
};
use lightningcss::{
    rules::{CssRule, CssRuleList, Location},
    selector::{Combinator, Component, Selector, SelectorList},
    stylesheet::PrinterOptions,
    traits::ToCss,
};

/// Each `&` becomes the selector around it, so 26 nested `& & { }` would be 369 MB.
const MAX_SELECTORS: usize = 8 * 1024 * 1024;

/// The selectors of a bundle's nested rules, as long as they are when written out.
pub(crate) struct Nesting {
    total: usize,
    /// What a module's class name gets longer by.
    class_prefix: usize,
}

impl Nesting {
    pub fn new(class_prefix: usize) -> Self {
        Nesting { total: 0, class_prefix }
    }

    /// Adds rules that are printed once, and refuses more than [`MAX_SELECTORS`] bytes in all.
    pub fn add(&mut self, rules: &CssRuleList<'static>, held: &Held, texts: &[Read]) -> Result<(), Refusal> {
        self.rules(rules, None, held).map_err(|loc| Refusal {
            at: texts[loc.source_index as usize].at(loc.line, loc.column),
            message: format!(
                "the selectors of these nested rules take more than {} MB without nesting",
                MAX_SELECTORS / 1024 / 1024
            ),
            help: "nest fewer rules in each other, or write `&` once in a selector",
        })
    }

    /// `around` is the length of the selector around `rules`.
    fn rules(&mut self, rules: &CssRuleList<'static>, around: Option<usize>, held: &Held) -> Result<(), Location> {
        for rule in &rules.0 {
            let (rules, around) = match rule {
                CssRule::Style(style) => {
                    let length = self.length(&style.selectors, around, held);
                    if around.is_some() {
                        self.count(length, style.loc)?;
                    }
                    (&style.rules, Some(length))
                }
                // Declarations after a nested rule get a rule of their own.
                CssRule::NestedDeclarations(rule) => {
                    self.count(around.unwrap_or(0), rule.loc)?;
                    continue;
                }
                CssRule::Scope(rule) => {
                    let mut root = around;
                    for list in [&rule.scope_start, &rule.scope_end].into_iter().flatten() {
                        let length = self.length(list, root, held);
                        self.count(length, rule.loc)?;
                        root = Some(length);
                    }
                    // `&` is the scope's root in here, and printed as `:scope`.
                    (&rule.rules, None)
                }
                CssRule::Media(rule) => (&rule.rules, around),
                CssRule::Supports(rule) => (&rule.rules, around),
                CssRule::Container(rule) => (&rule.rules, around),
                CssRule::LayerBlock(rule) => (&rule.rules, around),
                CssRule::StartingStyle(rule) => (&rule.rules, around),
                CssRule::MozDocument(rule) => (&rule.rules, around),
                _ => continue,
            };
            self.rules(rules, around, held)?;
        }
        Ok(())
    }

    fn count(&mut self, length: usize, loc: Location) -> Result<(), Location> {
        self.total = self.total.saturating_add(length);
        if self.total > MAX_SELECTORS { Err(loc) } else { Ok(()) }
    }

    fn length(&self, list: &SelectorList<'static>, around: Option<usize>, held: &Held) -> usize {
        list.0.iter().fold(0, |total, selector| {
            // Alone, a selector prints its `&`, wherever one is.
            let css = selector.to_css_string(PrinterOptions::default()).unwrap_or_default();
            let count = |c: u8| css.bytes().filter(|b| *b == c).count();
            let nested = count(b'&').saturating_mul(around.unwrap_or(0).saturating_add(":is()".len()));
            let classes = count(b'.') * self.class_prefix;
            total
                .saturating_add(held.restore(&css).len() + classes + 1)
                .saturating_add(nested)
        })
    }
}

/// Puts the `&` before each selector that a rule has when it is written inside another.
pub(crate) fn nest(rules: &mut CssRuleList<'static>) {
    for rule in &mut rules.0 {
        let rules = match rule {
            CssRule::Style(style) => {
                for selector in &mut style.selectors.0 {
                    if ampersands(selector) == 0 {
                        *selector = nested(selector);
                    }
                }
                continue;
            }
            CssRule::Media(rule) => &mut rule.rules,
            CssRule::Supports(rule) => &mut rule.rules,
            CssRule::Container(rule) => &mut rule.rules,
            CssRule::LayerBlock(rule) => &mut rule.rules,
            CssRule::StartingStyle(rule) => &mut rule.rules,
            CssRule::MozDocument(rule) => &mut rule.rules,
            _ => continue,
        };
        nest(rules);
    }
}

fn nested(selector: &Selector<'static>) -> Selector<'static> {
    let mut parts = vec![Component::Nesting, Component::Combinator(Combinator::Descendant)];
    // Its compound selectors are stored last to first, each in the order it is written.
    let stored = selector.iter_raw_match_order().as_slice();
    let mut end = stored.len();
    while let Some(combinator) = stored[..end].iter().rposition(Component::is_combinator) {
        parts.extend_from_slice(&stored[combinator + 1..end]);
        parts.push(stored[combinator].clone());
        end = combinator;
    }
    parts.extend_from_slice(&stored[..end]);
    Selector::from(parts)
}

fn ampersands(selector: &Selector<'_>) -> usize {
    let of_all = |list: &[Selector<'_>]| list.iter().map(ampersands).sum::<usize>();
    selector
        .iter_raw_match_order()
        .map(|component| match component {
            Component::Nesting => 1,
            Component::Negation(list)
            | Component::Is(list)
            | Component::Where(list)
            | Component::Has(list)
            | Component::Any(_, list) => of_all(list),
            Component::NthOf(nth) => of_all(nth.selectors()),
            _ => 0,
        })
        .sum()
}
