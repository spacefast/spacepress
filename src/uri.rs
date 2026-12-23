//! URI encoding for Unicode scalar strings, shared by pure configuration evaluation.
pub fn encode(value: &str, component: bool) -> String {
    encode_with(value, |byte| {
        b"!*'()".contains(&byte) || (!component && b";,/?:@&=+$#".contains(&byte))
    })
}

/// Encode one raw path segment using only RFC 3986 unreserved characters.
pub(crate) fn encode_path_segment(value: &str) -> String {
    encode_with(value, |_| false)
}

/// Decode percent escapes as `decodeURIComponent` does, or as `decodeURI` when not `component`, which
/// keeps the escapes of characters that separate a URL's parts. `None` is JavaScript's `URIError`.
pub fn decode(value: &str, component: bool) -> Option<String> {
    let bytes = value.as_bytes();
    let mut out = Vec::with_capacity(bytes.len());
    let mut at = 0;
    while at < bytes.len() {
        if bytes[at] != b'%' {
            out.push(bytes[at]);
            at += 1;
            continue;
        }
        let escape = bytes.get(at..at + 3)?;
        let digit = |byte: u8| char::from(byte).to_digit(16);
        let byte = (digit(escape[1])? * 16 + digit(escape[2])?) as u8;
        if !component && b";,/?:@&=+$#".contains(&byte) {
            out.extend_from_slice(escape);
        } else {
            out.push(byte);
        }
        at += 3;
    }
    // Raw characters are whole, so a broken escape sequence can't become valid beside one.
    String::from_utf8(out).ok()
}

fn encode_with(value: &str, keep: impl Fn(u8) -> bool) -> String {
    let mut out = String::new();
    for byte in value.bytes() {
        if byte.is_ascii_alphanumeric() || b"-_.~".contains(&byte) || keep(byte) {
            out.push(char::from(byte));
        } else {
            use std::fmt::Write;
            write!(out, "%{byte:02X}").expect("writing to String");
        }
    }
    out
}
