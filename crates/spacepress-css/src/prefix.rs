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
    },
    rules::{CssRule, CssRuleList, Location, style::StyleRule},
    selector::{Component, Selector},
    stylesheet::{MinifyOptions, ParserOptions, PrinterOptions, StyleSheet},
    vendor_prefix::VendorPrefix,
    visit_types,
    visitor::{Visit, VisitTypes, Visitor},
};
use std::convert::Infallible;

pub(crate) fn add(sheet: &mut StyleSheet<'static>) {
    let Ok(()) = sheet.visit(&mut Prefixes);
}

struct Prefixes;

impl Visitor<'static> for Prefixes {
    type Error = Infallible;

    fn visit_types(&self) -> VisitTypes {
        visit_types!(PROPERTIES)
    }

    fn visit_declaration_block(&mut self, block: &mut DeclarationBlock<'static>) -> Result<(), Infallible> {
        for list in [&mut block.declarations, &mut block.important_declarations] {
            // An author who wrote a `-webkit-` declaration, the only prefix the targets need, chose
            // its value. A prefixed shorthand would also reset their prefixed longhand.
            let written: Vec<String> = list
                .iter()
                .filter(|property| property.property_id().prefix().contains(VendorPrefix::WebKit))
                .map(|property| property.property_id().name().to_string())
                .collect();
            // Prefixing adds entries to a `transition` list, and these lists pair up with it.
            let paired = list.iter().any(|property| {
                let id = property.property_id();
                id.name().starts_with("transition-") && id.name() != "transition-property"
            });
            *list = std::mem::take(list)
                .into_iter()
                .flat_map(|property| {
                    let id = property.property_id();
                    let name = id.name();
                    let own = !unprefixed(&property)
                        || name == "transition-property"
                        || (name == "transition" && paired)
                        || written.iter().any(|w| {
                            w.strip_prefix(name)
                                .is_some_and(|rest| rest.is_empty() || rest.starts_with('-'))
                        });
                    let list = if own { vec![property] } else { prefixed(property) };
                    list.into_iter().map(explicit_none)
                })
                .collect();
        }
        Ok(())
    }
}

fn unprefixed(property: &Property<'_>) -> bool {
    let prefix = property.property_id().prefix();
    prefix.is_empty() || prefix.contains(VendorPrefix::None)
}

/// `property`, after its prefixed forms if a target browser needs one.
fn prefixed(property: Property<'static>) -> Vec<Property<'static>> {
    if matches!(property, Property::Custom(_)) {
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
