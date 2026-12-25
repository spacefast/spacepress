//! Nested rules: what they take when written out for browsers without nesting, and moving rules
//! into another.

use crate::{Budget, prepare::Held};
use lightningcss::{
    printer::{Printer, PrinterOptions},
    rules::{CssRule, CssRuleList, Location},
    selector::{Combinator, Component, Selector},
    traits::ToCss,
};
use std::fmt;

/// Counts what a stylesheet prints, and stops it when the budget is empty.
pub(crate) struct Count<'a> {
    /// What may be printed without the budget.
    pub free: &'a mut usize,
    pub budget: &'a mut Budget,
    pub held: &'a Held,
    /// What a module's class name gets longer by.
    pub class_prefix: usize,
}

impl Count<'_> {
    /// The error is the rule that is too much.
    pub fn rules(&mut self, rules: &CssRuleList<'static>) -> Result<(), Location> {
        let mut place = Location {
            source_index: 0,
            line: 0,
            column: 1,
        };
        for rule in &rules.0 {
            match rule {
                CssRule::Media(rule) => self.rules(&rule.rules)?,
                CssRule::Supports(rule) => self.rules(&rule.rules)?,
                CssRule::Container(rule) => self.rules(&rule.rules)?,
                CssRule::LayerBlock(rule) => self.rules(&rule.rules)?,
                rule => {
                    place = match rule {
                        CssRule::Style(rule) => rule.loc,
                        CssRule::Scope(rule) => rule.loc,
                        CssRule::StartingStyle(rule) => rule.loc,
                        _ => place,
                    };
                    let options = PrinterOptions {
                        minify: true,
                        targets: crate::TARGETS,
                        ..Default::default()
                    };
                    if rule.to_css(&mut Printer::new(self, options)).is_err() && self.budget.is_empty() {
                        return Err(place);
                    }
                }
            }
        }
        Ok(())
    }
}

impl fmt::Write for Count<'_> {
    fn write_str(&mut self, css: &str) -> fmt::Result {
        let class = if css == "." { self.class_prefix } else { 0 };
        let bytes = css.len() + class + self.held.longer(css);
        let paid = bytes.saturating_sub(*self.free);
        *self.free = self.free.saturating_sub(bytes);
        if self.budget.has(paid) { Ok(()) } else { Err(fmt::Error) }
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
