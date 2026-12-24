//! Edits to CSS text, for what Lightning CSS's tree can't express.

use std::ops::Range;

/// The end of the comment, string, unquoted `url(...)` or escape that starts at `i`. Punctuation
/// inside one is not syntax.
pub(crate) fn opaque(css: &str, i: usize) -> Option<usize> {
    let bytes = css.as_bytes();
    let until = |start: usize, close: u8| {
        let mut end = start;
        while end < bytes.len() && bytes[end] != close {
            end += if bytes[end] == b'\\' { 2 } else { 1 };
        }
        (end + 1).min(bytes.len())
    };
    match bytes[i] {
        b'/' if bytes.get(i + 1) == Some(&b'*') => {
            let close = bytes[i + 2..].windows(2).position(|pair| pair == b"*/");
            Some(close.map_or(bytes.len(), |close| i + 2 + close + 2))
        }
        b'\\' => Some((i + 2).min(bytes.len())),
        quote @ (b'"' | b'\'') => Some(until(i + 1, quote)),
        b'(' if i >= 3
            && bytes[i - 3..i].eq_ignore_ascii_case(b"url")
            && !bytes[..i - 3].last().is_some_and(is_name) =>
        {
            let body = bytes[i + 1..].iter().position(|b| !b.is_ascii_whitespace())? + i + 1;
            (!matches!(bytes[body], b'"' | b'\'')).then(|| until(body, b')'))
        }
        _ => None,
    }
}

fn is_name(b: &u8) -> bool {
    b.is_ascii_alphanumeric() || matches!(b, b'-' | b'_') || *b >= 0x80
}

/// `image-set("a.png" 1x)` as `image-set(url("a.png") 1x)`. Lightning CSS prints the short form, and
/// whatever moves a stylesheet (the runtime that inlines it, the static exporter) looks for `url()`.
pub(crate) fn image_set_urls(css: String) -> String {
    const NAME: &str = "image-set(";
    if !css.contains(NAME) {
        return css;
    }
    let bytes = css.as_bytes();
    let mut out = String::with_capacity(css.len() + 16);
    let (mut depth, mut sets) = (0usize, Vec::new());
    let (mut copied, mut i) = (0, 0);
    while i < bytes.len() {
        if let Some(end) = opaque(&css, i) {
            // A string directly inside `image-set()`: not one in `type("image/avif")`.
            if matches!(bytes[i], b'"' | b'\'') && sets.last() == Some(&depth) {
                out.push_str(&css[copied..i]);
                out.push_str("url(");
                out.push_str(&css[i..end]);
                out.push(')');
                copied = end;
            }
            i = end;
            continue;
        }
        match bytes[i] {
            b'(' => {
                depth += 1;
                if bytes[..=i].ends_with(NAME.as_bytes()) {
                    sets.push(depth);
                }
            }
            b')' => {
                if sets.last() == Some(&depth) {
                    sets.pop();
                }
                depth = depth.saturating_sub(1);
            }
            _ => {}
        }
        i += 1;
    }
    out.push_str(&css[copied..]);
    out
}

/// Lightning CSS prints `-webkit-linear-gradient(top, red, blue)` upside down: it reads the prefixed
/// syntax's directions as the standard ones. Under a name it doesn't know, a function stays as
/// written. Both names have the same length, so locations hold.
const LEGACY: (&str, &str) = ("linear-gradient(", "linear-gradien_(");

/// The author's name for the function in an error message.
pub(crate) fn name_legacy_gradients(message: &str) -> String {
    message.replace("linear-gradien_", "linear-gradient")
}

pub(crate) fn hide_legacy_gradients(css: &str) -> String {
    swap_legacy(css, LEGACY.0, LEGACY.1)
}

pub(crate) fn show_legacy_gradients(css: &str) -> String {
    swap_legacy(css, LEGACY.1, LEGACY.0)
}

fn swap_legacy(css: &str, from: &str, to: &str) -> String {
    let lower = css.to_ascii_lowercase();
    if !lower.contains(from) {
        return css.to_string();
    }
    let mut out = css.to_string();
    let mut i = 0;
    while i < css.len() {
        if let Some(end) = opaque(css, i) {
            i = end;
            continue;
        }
        if lower.as_bytes()[i..].starts_with(from.as_bytes()) {
            let before = &lower[..i];
            let before = before.strip_suffix("repeating-").unwrap_or(before);
            if ["-webkit-", "-moz-", "-o-"]
                .iter()
                .any(|prefix| before.ends_with(prefix))
            {
                out.replace_range(i..i + from.len(), to);
            }
        }
        i += 1;
    }
    out
}

/// The bytes to skip for an error at `offset` that every browser skips too: a `*zoom: 1`
/// declaration, which spoke only to IE 7, or a `;` after the last rule.
pub(crate) fn ignored(text: &str, offset: usize) -> Option<Range<usize>> {
    // Blank what isn't syntax, so the punctuation left is.
    let mut code = text.as_bytes().to_vec();
    let mut i = 0;
    while i < code.len() {
        match opaque(text, i) {
            Some(end) => {
                code[i..end].fill(b' ');
                i = end;
            }
            None => i += 1,
        }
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
