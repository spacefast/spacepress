//! Vendor prefixes, and values Lightning CSS prints wrongly.
//!
//! Lightning CSS adds prefixes in its minifier, which also merges declarations and moves them. That
//! changes what some mean: it folds `translate` into `transform`, and prints `font` after the
//! `font-variant-numeric` it resets. So each declaration goes through the minifier alone, and its
//! result stays where the declaration was.

use crate::TARGETS;
use lightningcss::{
    declaration::DeclarationBlock,
    properties::{
        Property,
        custom::{Token, TokenList, TokenOrValue, UnparsedProperty},
        transition::Transition,
    },
    rules::{CssRule, CssRuleList, Location, style::StyleRule},
    selector::{Component, Selector},
    stylesheet::{MinifyOptions, ParserOptions, PrinterOptions, StyleSheet},
    vendor_prefix::VendorPrefix,
    visit_types,
    visitor::{Visit, VisitTypes, Visitor},
};
use std::{
    collections::{HashMap, HashSet},
    convert::Infallible,
};

pub(crate) fn add(sheet: &mut StyleSheet<'static>) {
    let mut lists = TransitionLists { found: false };
    let Ok(()) = sheet.visit(&mut lists);
    let Ok(()) = sheet.visit(&mut Prefixes {
        transition_lists: lists.found,
    });
}

/// Whether a `transition-duration` or the like has a list. Its items pair up with the properties of
/// a `transition`, which can be in another rule, and prefixing adds entries to that.
struct TransitionLists {
    found: bool,
}

impl Visitor<'static> for TransitionLists {
    type Error = Infallible;

    fn visit_types(&self) -> VisitTypes {
        visit_types!(PROPERTIES)
    }

    fn visit_property(&mut self, property: &mut Property<'static>) -> Result<(), Infallible> {
        let id = property.property_id();
        if id.name().starts_with("transition-") && id.name() != "transition-property" {
            let value = property.value_to_css_string(PrinterOptions::default());
            self.found |= value.is_ok_and(|value| is_list(&value));
        }
        Ok(())
    }
}

/// Whether a value has a comma outside parentheses.
fn is_list(value: &str) -> bool {
    let mut depth = 0usize;
    value.bytes().any(|b| {
        match b {
            b'(' => depth += 1,
            b')' => depth = depth.saturating_sub(1),
            _ => {}
        }
        b == b',' && depth == 0
    })
}

struct Prefixes {
    transition_lists: bool,
}

impl Visitor<'static> for Prefixes {
    type Error = Infallible;

    fn visit_types(&self) -> VisitTypes {
        visit_types!(PROPERTIES)
    }

    fn visit_declaration_block(&mut self, block: &mut DeclarationBlock<'static>) -> Result<(), Infallible> {
        for list in [&mut block.declarations, &mut block.important_declarations] {
            // An author who wrote a `-webkit-` declaration, the only prefix the targets need, chose
            // its value. A prefixed shorthand after their prefixed longhand would reset it.
            let mut written: HashMap<String, usize> = HashMap::new();
            for (at, property) in list.iter().enumerate() {
                if property.property_id().prefix().contains(VendorPrefix::WebKit) {
                    written.entry(property.property_id().name().to_string()).or_insert(at);
                }
            }
            *list = std::mem::take(list)
                .into_iter()
                .enumerate()
                .flat_map(|(at, property)| {
                    let id = property.property_id();
                    let name = id.name();
                    let own = !unprefixed(&property)
                        || name == "transition-property"
                        || (name == "transition" && self.transition_lists)
                        || matches!(&property, Property::Transition(list, _) if !merges(list))
                        || written.iter().any(|(w, place)| {
                            w.strip_prefix(name)
                                .is_some_and(|rest| rest.is_empty() || (rest.starts_with('-') && *place < at))
                        });
                    let list = if own { vec![property] } else { prefixed(property) };
                    list.into_iter().map(explicit_none)
                })
                .collect();
        }
        Ok(())
    }
}

/// Whether the minifier can read this `transition`. It keeps the first item for a property, and
/// browsers use the last: `transition: all, ease, .5s` is three items for `all`.
fn merges(list: &[Transition<'_>]) -> bool {
    // It also compares every item with every other.
    const MOST: usize = 100;
    let mut seen = HashSet::new();
    list.len() <= MOST && list.iter().all(|item| seen.insert(item.property.name()))
}

fn unprefixed(property: &Property<'_>) -> bool {
    let prefix = property.property_id().prefix();
    prefix.is_empty() || prefix.contains(VendorPrefix::None)
}

/// `property`, after its prefixed forms if a target browser needs one.
fn prefixed(property: Property<'static>) -> Vec<Property<'static>> {
    // The minifier drops a repeated family, and `monospace, monospace` is how a page asks browsers
    // for its own font size instead of 13px.
    if matches!(
        property,
        Property::Custom(_) | Property::Font(_) | Property::FontFamily(_)
    ) {
        return vec![property];
    }
    let rule: StyleRule<'static> = StyleRule {
        // A rule without a selector counts as empty and is dropped.
        selectors: Selector::from(vec![Component::ExplicitUniversalType]).into(),
        vendor_prefix: VendorPrefix::None,
        declarations: DeclarationBlock {
            declarations: vec![property.clone()],
            important_declarations: Vec::new(),
        },
        rules: CssRuleList(Vec::new()),
        loc: Location {
            source_index: 0,
            line: 0,
            column: 1,
        },
    };
    let mut alone = StyleSheet::new(
        vec![String::new()],
        CssRuleList(vec![CssRule::Style(rule)]),
        ParserOptions::default(),
    );
    let minified = alone.minify(MinifyOptions {
        targets: TARGETS,
        ..Default::default()
    });
    let result = match alone.rules.0.pop() {
        Some(CssRule::Style(rule)) if minified.is_ok() => rule.declarations.declarations,
        _ => Vec::new(),
    };
    let name = property.property_id().name().to_string();
    let same = result.iter().all(|p| p.property_id().name() == name);
    if result.is_empty() || !same {
        vec![property]
    } else {
        result
    }
}

/// Lightning CSS prints `border-image: none` with no value, and browsers drop that.
fn explicit_none(property: Property<'static>) -> Property<'static> {
    let affected = matches!(
        property,
        Property::BorderImage(..) | Property::MaskBorder(_) | Property::WebKitMaskBoxImage(..)
    );
    let empty = || {
        property
            .value_to_css_string(PrinterOptions::default())
            .is_ok_and(|v| v.is_empty())
    };
    if affected && empty() {
        Property::Unparsed(UnparsedProperty {
            property_id: property.property_id(),
            value: TokenList(vec![TokenOrValue::Token(Token::Ident("none".into()))]),
        })
    } else {
        property
    }
}
