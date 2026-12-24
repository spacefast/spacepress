//! How long a stylesheet gets when its nested rules are written out for browsers without nesting.

use crate::{Refusal, prepare::Read};
use lightningcss::{
    rules::{CssRule, CssRuleList, Location},
    selector::{Combinator, Component, Selector},
    stylesheet::PrinterOptions,
    traits::ToCss,
};

/// Each `&` becomes the selector around it, so 26 nested `& & { }` would be 369 MB.
const MAX_SELECTORS: usize = 8 * 1024 * 1024;

/// Refuses nested rules whose selectors would take more than [`MAX_SELECTORS`] bytes.
pub(crate) fn check(rules: &CssRuleList<'static>, texts: &[Read]) -> Result<(), Refusal> {
    let mut total = 0;
    written_out(rules, None, &mut total).map_err(|loc| Refusal {
        at: texts[loc.source_index as usize].at(loc.line, loc.column),
        message: format!(
            "the selectors of these nested rules take more than {} MB without nesting",
            MAX_SELECTORS / 1024 / 1024
        ),
        help: "nest fewer rules in each other, or write `&` once in a selector",
    })
}

/// `parent` is the length of the selector around `rules`.
fn written_out(rules: &CssRuleList<'static>, parent: Option<usize>, total: &mut usize) -> Result<(), Location> {
    for rule in &rules.0 {
        let (rules, around) = match rule {
            CssRule::Style(style) => {
                let mut length = 0usize;
                for selector in &style.selectors.0 {
                    let own = selector
                        .to_css_string(PrinterOptions::default())
                        .map_or(0, |css| css.len());
                    let nested = parent.map_or(0, |parent| parent.saturating_mul(ampersands(selector)));
                    length = length.saturating_add(own).saturating_add(nested);
                }
                if parent.is_some() {
                    *total = total.saturating_add(length);
                    if *total > MAX_SELECTORS {
                        return Err(style.loc);
                    }
                }
                (&style.rules, Some(length))
            }
            CssRule::Media(rule) => (&rule.rules, parent),
            CssRule::Supports(rule) => (&rule.rules, parent),
            CssRule::Container(rule) => (&rule.rules, parent),
            CssRule::LayerBlock(rule) => (&rule.rules, parent),
            CssRule::Scope(rule) => (&rule.rules, parent),
            CssRule::StartingStyle(rule) => (&rule.rules, parent),
            CssRule::MozDocument(rule) => (&rule.rules, parent),
            _ => continue,
        };
        written_out(rules, around, total)?;
    }
    Ok(())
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
