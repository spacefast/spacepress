//! `defineConfig({ headers, redirects, rewrites, trailingSlash })`: what happens to a request before a page is chosen.
//!
//! The rules and their patterns are Next.js's, so a site keeps its own when it moves. Patterns are
//! path-to-regexp 6.3's, compiled here: a pattern that can't work fails the build, and the runtime
//! (`SpacePress\Wp\RequestRules`) only matches expressions and fills in values.

use serde_json::{Map, Value as Json, json};
use std::collections::BTreeSet;

/// The characters that end a parameter without a pattern of its own: Next.js uses `/` for config rules
/// and path-to-regexp's own three for a proxy's `matcher`.
const CONFIG: &str = "/";
const MATCHER: &str = "/#?";

#[derive(Debug, Clone, PartialEq)]
enum Lexeme {
    Open,
    Close,
    Pattern(String),
    Name(String),
    Char(char),
    Escaped(char),
    Modifier(char),
}

#[derive(Debug, Clone, PartialEq)]
enum Token {
    Text(String),
    /// A named parameter, or an unnamed one whose name is its number.
    Param {
        name: String,
        unnamed: bool,
        prefix: String,
        suffix: String,
        pattern: String,
        modifier: Option<char>,
    },
}

fn lex(source: &str) -> Result<Vec<Lexeme>, String> {
    let chars: Vec<char> = source.chars().collect();
    let mut out = Vec::new();
    let mut at = 0;
    while at < chars.len() {
        let c = chars[at];
        at += 1;
        out.push(match c {
            '*' | '+' | '?' => Lexeme::Modifier(c),
            '{' => Lexeme::Open,
            '}' => Lexeme::Close,
            '\\' => {
                let next = *chars.get(at).ok_or("ends with a backslash")?;
                at += 1;
                Lexeme::Escaped(next)
            }
            ':' => {
                let start = at;
                while chars.get(at).is_some_and(|c| c.is_ascii_alphanumeric() || *c == '_') {
                    at += 1;
                }
                if start == at {
                    return Err("has a `:` with no name after it. Write `\\\\:` for the character itself".into());
                }
                Lexeme::Name(chars[start..at].iter().collect())
            }
            '(' => {
                let mut pattern = String::new();
                let mut depth = 1;
                if chars.get(at) == Some(&'?') {
                    return Err("has a pattern that starts with `?`".into());
                }
                while let Some(&c) = chars.get(at) {
                    at += 1;
                    if c == '\\' {
                        pattern.push(c);
                        pattern.push(*chars.get(at).ok_or("ends with a backslash")?);
                        at += 1;
                        continue;
                    }
                    if c == ')' {
                        depth -= 1;
                        if depth == 0 {
                            break;
                        }
                    } else if c == '(' {
                        depth += 1;
                        if chars.get(at) != Some(&'?') {
                            return Err("has a capturing group inside a pattern. Write `(?:…)`".into());
                        }
                    }
                    pattern.push(c);
                }
                if depth > 0 {
                    return Err("has a `(` that is never closed".into());
                }
                if pattern.is_empty() {
                    return Err("has an empty pattern `()`".into());
                }
                Lexeme::Pattern(pattern)
            }
            c => Lexeme::Char(c),
        });
    }
    Ok(out)
}

fn escape(text: &str) -> String {
    let mut out = String::new();
    for c in text.chars() {
        if ".+*?=^!:${}()[]|/\\".contains(c) {
            out.push('\\');
        }
        out.push(c);
    }
    out
}

fn parse(source: &str, delimiters: &str) -> Result<Vec<Token>, String> {
    let lexemes = lex(source)?;
    let mut out: Vec<Token> = Vec::new();
    let mut at = 0;
    let mut unnamed = 0;
    let mut text = String::new();
    // What a parameter without a pattern takes: anything but a delimiter, and but the text before it when that has none.
    let safe = |out: &[Token], prefix: &str| -> Result<String, String> {
        let before = match out.last() {
            _ if !prefix.is_empty() => prefix.to_string(),
            Some(Token::Text(text)) => text.clone(),
            Some(Token::Param { name, .. }) => {
                return Err(format!("needs text between `:{name}` and the parameter after it"));
            }
            None => String::new(),
        };
        Ok(if before.is_empty() || before.contains(|c| delimiters.contains(c)) {
            format!("[^{}]+?", escape(delimiters))
        } else {
            format!("(?:(?!{})[^{}])+?", escape(&before), escape(delimiters))
        })
    };
    let mut number = |name: Option<String>| match name {
        Some(name) => (name, false),
        None => {
            unnamed += 1;
            ((unnamed - 1).to_string(), true)
        }
    };
    while at < lexemes.len() {
        let char_at = match &lexemes[at] {
            Lexeme::Char(c) => {
                at += 1;
                Some(*c)
            }
            _ => None,
        };
        let name = match lexemes.get(at) {
            Some(Lexeme::Name(name)) => {
                at += 1;
                Some(name.clone())
            }
            _ => None,
        };
        let pattern = match lexemes.get(at) {
            Some(Lexeme::Pattern(pattern)) => {
                at += 1;
                Some(pattern.clone())
            }
            _ => None,
        };
        let modifier = |at: &mut usize| match lexemes.get(*at) {
            Some(Lexeme::Modifier(c)) => {
                *at += 1;
                Some(*c)
            }
            _ => None,
        };
        if name.is_some() || pattern.is_some() {
            let mut prefix = char_at.map(String::from).unwrap_or_default();
            if prefix != "." && prefix != "/" {
                text.push_str(&prefix);
                prefix.clear();
            }
            if !text.is_empty() {
                out.push(Token::Text(std::mem::take(&mut text)));
            }
            let (name, unnamed) = number(name);
            let pattern = match pattern {
                Some(pattern) => pattern,
                None => safe(&out, &prefix)?,
            };
            out.push(Token::Param {
                name,
                unnamed,
                prefix,
                suffix: String::new(),
                pattern,
                modifier: modifier(&mut at),
            });
            continue;
        }
        if let Some(c) = char_at {
            text.push(c);
            continue;
        }
        match &lexemes[at] {
            Lexeme::Escaped(c) => {
                at += 1;
                text.push(*c);
            }
            Lexeme::Open => {
                at += 1;
                if !text.is_empty() {
                    out.push(Token::Text(std::mem::take(&mut text)));
                }
                let plain = |at: &mut usize| {
                    let mut found = String::new();
                    while let Some(Lexeme::Char(c) | Lexeme::Escaped(c)) = lexemes.get(*at) {
                        *at += 1;
                        found.push(*c);
                    }
                    found
                };
                let prefix = plain(&mut at);
                let name = match lexemes.get(at) {
                    Some(Lexeme::Name(name)) => {
                        at += 1;
                        Some(name.clone())
                    }
                    _ => None,
                };
                let pattern = match lexemes.get(at) {
                    Some(Lexeme::Pattern(pattern)) => {
                        at += 1;
                        Some(pattern.clone())
                    }
                    _ => None,
                };
                let suffix = plain(&mut at);
                if lexemes.get(at) != Some(&Lexeme::Close) {
                    return Err("has a `{` that isn't closed after one parameter".into());
                }
                at += 1;
                let (name, unnamed, pattern) = match (name, pattern) {
                    // `{/more}?`: text that may be there.
                    (None, None) => (String::new(), true, String::new()),
                    (Some(name), None) => {
                        let pattern = safe(&out, &prefix)?;
                        (name, false, pattern)
                    }
                    (name, Some(pattern)) => {
                        let (name, unnamed) = number(name);
                        (name, unnamed, pattern)
                    }
                };
                out.push(Token::Param {
                    name,
                    unnamed,
                    prefix,
                    suffix,
                    pattern,
                    modifier: modifier(&mut at),
                });
            }
            Lexeme::Close => return Err("has a `}` with no `{` before it".into()),
            _ => return Err("has a `*`, `+` or `?` with nothing before it to repeat".into()),
        }
    }
    if !text.is_empty() {
        out.push(Token::Text(text));
    }
    Ok(out)
}

/// The JavaScript expression a whole address has to match.
fn expression(tokens: &[Token], delimiters: &str, strict: bool) -> Result<String, String> {
    let mut out = String::from("^");
    for token in tokens {
        match token {
            Token::Text(text) => out.push_str(&escape(text)),
            Token::Param {
                name,
                prefix,
                suffix,
                pattern,
                modifier,
                ..
            } => {
                let (before, after) = (escape(prefix), escape(suffix));
                let mark = modifier.map(String::from).unwrap_or_default();
                let repeats = matches!(modifier, Some('*' | '+'));
                if pattern.is_empty() {
                    out.push_str(&format!("(?:{before}{after}){mark}"));
                } else if before.is_empty() && after.is_empty() {
                    if repeats {
                        return Err(format!(
                            "repeats `:{name}` with no `/` before it. Write `/:{name}{mark}`"
                        ));
                    }
                    out.push_str(&format!("({pattern}){mark}"));
                } else if repeats {
                    let optional = if modifier == &Some('*') { "?" } else { "" };
                    out.push_str(&format!(
                        "(?:{before}((?:{pattern})(?:{after}{before}(?:{pattern}))*){after}){optional}"
                    ));
                } else {
                    out.push_str(&format!("(?:{before}({pattern}){after}){mark}"));
                }
            }
        }
    }
    if !strict {
        out.push_str(&format!("[{}]?", escape(delimiters)));
    }
    out.push('$');
    Ok(out)
}

/// The groups of an expression, in order: a name, and what separates the values of one that repeats.
fn groups(tokens: &[Token]) -> Vec<Json> {
    tokens
        .iter()
        .filter_map(|token| match token {
            Token::Param {
                name,
                unnamed,
                prefix,
                suffix,
                pattern,
                modifier,
            } if !pattern.is_empty() => Some(json!([
                (!unnamed).then_some(name),
                matches!(modifier, Some('*' | '+')).then(|| format!("{prefix}{suffix}"))
            ])),
            _ => None,
        })
        .collect()
}

fn names(tokens: &[Token]) -> Vec<String> {
    tokens
        .iter()
        .filter_map(|token| match token {
            Token::Param { name, unnamed, .. } if !unnamed => Some(name.clone()),
            _ => None,
        })
        .collect()
}

/// `{ path }` for a fixed address, which needs no expression, or `{ regex, groups }`.
fn matcher(source: &str) -> Result<(Map<String, Json>, Vec<Token>), String> {
    let tokens = parse(source, CONFIG)?;
    let mut out = Map::new();
    if let [Token::Text(text)] = tokens.as_slice() {
        out.insert("path".into(), text.to_ascii_lowercase().into());
    } else {
        let regex = expression(&tokens, CONFIG, true)?;
        checked(&regex)?;
        out.insert("regex".into(), regex.into());
        out.insert("groups".into(), groups(&tokens).into());
    }
    Ok((out, tokens))
}

fn checked(regex: &str) -> Result<(), String> {
    crate::builtins::check_regex(regex, "", crate::diag::Span::NONE)
        .map_err(|d| format!("has a pattern PHP can't run the same way: {}", d.message))
}

/// Whether the rules can keep a visitor from an address: a proxy, or a redirect or rewrite that depends on what
/// the visitor sends. What they decide is only known per request, so no code or pattern is judged here.
pub fn guards(requests: &Json) -> bool {
    requests.get("proxy").is_some()
        || ["redirects", "beforeFiles"]
            .iter()
            .filter_map(|group| requests.get(group)?.as_array())
            .flatten()
            .flat_map(|rule| {
                ["has", "missing"]
                    .into_iter()
                    .filter_map(|kind| rule.get(kind)?.as_array())
            })
            .flatten()
            .any(|condition| condition[0] != "host")
}

/// The expression of a proxy's `matcher`, which Next.js compiles with its own defaults: a last `/` is
/// optional, and capitals count.
pub fn proxy_matcher(value: &Json) -> Result<Json, String> {
    let one = |value: &Json| -> Result<Json, String> {
        let (source, rule) = match value {
            Json::String(source) => (source.as_str(), None),
            Json::Object(rule) => (
                rule.get("source").and_then(Json::as_str).ok_or("needs a `source`")?,
                Some(rule),
            ),
            _ => return Err("is a path, `{ source, has?, missing? }`, or a list of them".into()),
        };
        if !source.starts_with('/') {
            return Err(format!("`{source}` must start with `/`"));
        }
        let mut tokens = parse(source, MATCHER).map_err(|e| format!("`{source}` {e}"))?;
        for token in &mut tokens {
            if let Token::Param {
                prefix,
                suffix,
                modifier: Some('*' | '+'),
                ..
            } = token
                && prefix.is_empty()
                && suffix.is_empty()
            {
                *prefix = "/".into();
            }
        }
        let regex = expression(&tokens, MATCHER, false).map_err(|e| format!("`{source}` {e}"))?;
        checked(&regex).map_err(|e| format!("`{source}` {e}"))?;
        let mut out = Map::new();
        out.insert("regex".into(), regex.into());
        if let Some(rule) = rule {
            known(rule, &["source", "has", "missing", "locale"])?;
            conditions(rule, &mut out)?;
        }
        Ok(out.into())
    };
    match value {
        Json::Array(list) => Ok(Json::Array(list.iter().map(one).collect::<Result<_, _>>()?)),
        value => Ok(json!([one(value)?])),
    }
}

fn known(rule: &Map<String, Json>, keys: &[&str]) -> Result<(), String> {
    match rule.keys().find(|key| !keys.contains(&key.as_str())) {
        Some(key) => Err(format!(
            "has an unknown field `{key}`. Its fields are {}",
            keys.join(", ")
        )),
        None => Ok(()),
    }
}

/// `has` and `missing`. Returns the names their values can be used by.
fn conditions(rule: &Map<String, Json>, out: &mut Map<String, Json>) -> Result<Vec<String>, String> {
    let mut found = Vec::new();
    for field in ["has", "missing"] {
        let list = match rule.get(field) {
            None | Some(Json::Null) => continue,
            Some(Json::Array(list)) => list,
            Some(_) => return Err(format!("`{field}` is a list of {{ type, key, value? }}")),
        };
        let mut checks = Vec::new();
        for item in list {
            let shape =
                || format!("`{field}` takes {{ type: \"header\" | \"cookie\" | \"query\" | \"host\", key, value? }}");
            let item = item.as_object().ok_or_else(shape)?;
            known(item, &["type", "key", "value"])?;
            let text = |key: &str| match item.get(key) {
                None | Some(Json::Null) => Ok(None),
                Some(Json::String(text)) => Ok(Some(text.as_str())),
                Some(_) => Err(shape()),
            };
            let kind = text("type")?
                .filter(|kind| ["header", "cookie", "query", "host"].contains(kind))
                .ok_or_else(shape)?;
            let value = text("value")?.filter(|value| !value.is_empty());
            let key = match (kind, text("key")?) {
                ("host", _) if value.is_none() => return Err(shape()),
                ("host", _) => "host",
                (_, Some(key)) if !key.is_empty() => key,
                _ => return Err(shape()),
            };
            if let Some(value) = value {
                checked(&format!("^{value}$")).map_err(|e| format!("`{field}` value `{value}` {e}"))?;
                let mut rest = value;
                while let Some((_, after)) = rest.split_once("(?<") {
                    if let Some((name, _)) = after.split_once('>')
                        && name.chars().all(|c| c.is_ascii_alphanumeric() || c == '_')
                    {
                        found.push(name.to_string());
                    }
                    rest = after;
                }
            }
            if kind == "host" {
                found.push("host".into());
            } else if value.is_none() {
                found.push(key.chars().filter(char::is_ascii_alphabetic).collect());
            }
            let key = if kind == "header" {
                key.to_ascii_lowercase()
            } else {
                key.to_string()
            };
            checks.push(json!([kind, key, value]));
        }
        if !checks.is_empty() {
            out.insert(field.into(), checks.into());
        }
    }
    Ok(found)
}

fn tokens_json(tokens: &[Token]) -> Json {
    tokens
        .iter()
        .map(|token| match token {
            Token::Text(text) => json!(text),
            Token::Param {
                name,
                prefix,
                suffix,
                modifier,
                ..
            } => json!([name, prefix, suffix, modifier]),
        })
        .collect::<Vec<_>>()
        .into()
}

/// Where a redirect or rewrite leads, split as a browser reads the address, so a request only fills in its values.
fn destination(text: &str, given: &BTreeSet<String>) -> Result<Json, String> {
    // A name in the host part isn't a valid address until its value is there.
    let mut escaped = text.to_string();
    let mut longest: Vec<&String> = given.iter().filter(|name| !name.is_empty()).collect();
    longest.sort_by_key(|name| std::cmp::Reverse(name.len()));
    for name in longest {
        escaped = escaped.replace(&format!(":{name}"), &format!("__esc_colon_{name}"));
    }
    let plain = |text: &str| text.replace("__esc_colon_", ":");
    let base = url::Url::parse("http://n").expect("a fixed address");
    let relative = text.starts_with('/');
    let url = if relative {
        base.join(&escaped)
    } else {
        url::Url::parse(&escaped)
    }
    .map_err(|e| format!("destination `{text}` isn't an address: {e}"))?;
    if relative && url.host_str() != Some("n") {
        return Err(format!(
            "destination `{text}` names another site without its protocol. Write https://…"
        ));
    }
    let mut path = plain(url.path());
    if let Some(hash) = url.fragment().filter(|hash| !hash.is_empty()) {
        path = format!("{path}#{}", plain(hash));
    }
    let tokens = parse(&path, MATCHER).map_err(|e| format!("destination `{text}` {e}"))?;
    let mut used = names(&tokens);
    let mut out = Map::new();
    out.insert("path".into(), tokens_json(&tokens));
    if !relative {
        let host = parse(&plain(url.host_str().unwrap_or_default()), MATCHER)
            .map_err(|e| format!("destination `{text}` {e}"))?;
        used.extend(names(&host));
        out.insert("scheme".into(), url.scheme().into());
        out.insert("host".into(), tokens_json(&host));
        if let Some(port) = url.port() {
            out.insert("port".into(), port.into());
        }
    }
    if let Some(name) = used.iter().find(|name| !given.contains(*name)) {
        return Err(format!(
            "destination `{text}` uses `:{name}`, which `source` and `has` don't give it"
        ));
    }
    let query: Vec<Json> = url
        .query_pairs()
        .map(|(name, value)| json!([plain(&name), plain(&value)]))
        .collect();
    if !query.is_empty() {
        out.insert("query".into(), query.into());
    }
    out.insert("uses".into(), used.into());
    Ok(out.into())
}

fn list<'a>(value: &'a Json, what: &str) -> Result<&'a Vec<Json>, String> {
    value.as_array().ok_or_else(|| format!("`{what}` is a list of rules"))
}

fn rule(value: &Json, what: &str, keys: &[&str]) -> Result<(Map<String, Json>, BTreeSet<String>), String> {
    let rule = value
        .as_object()
        .ok_or_else(|| format!("each rule in `{what}` is an object"))?;
    let source = rule
        .get("source")
        .and_then(Json::as_str)
        .filter(|source| source.starts_with('/'))
        .ok_or_else(|| format!("each rule in `{what}` needs a `source` that starts with `/`"))?;
    let named = |e: String| format!("`{what}` rule for `{source}`: {e}");
    known(rule, keys).map_err(named)?;
    let (mut out, tokens) = matcher(source).map_err(|e| format!("`{what}`: `{source}` {e}"))?;
    let mut given: BTreeSet<String> = names(&tokens).into_iter().collect();
    given.extend(conditions(rule, &mut out).map_err(named)?);
    Ok((out, given))
}

fn redirect(value: &Json) -> Result<Json, String> {
    let (mut out, given) = rule(
        value,
        "redirects",
        &["source", "destination", "permanent", "statusCode", "has", "missing"],
    )?;
    let source = value["source"].as_str().unwrap_or_default();
    let status = match (value.get("statusCode"), value.get("permanent")) {
        (Some(code), None) if [301, 302, 303, 307, 308].iter().any(|known| code == known) => code.clone(),
        (None, Some(Json::Bool(permanent))) => json!(if *permanent { 308 } else { 307 }),
        _ => {
            return Err(format!(
                "`redirects` rule for `{source}` needs `permanent: true` (308), `permanent: false` (307), or a `statusCode` of 301, 302, 303, 307 or 308"
            ));
        }
    };
    let to = value
        .get("destination")
        .and_then(Json::as_str)
        .ok_or_else(|| format!("`redirects` rule for `{source}` needs a `destination`"))?;
    let to = destination(to, &given).map_err(|e| format!("`redirects` rule for `{source}`: {e}"))?;
    if to
        .get("scheme")
        .is_some_and(|scheme| scheme != "http" && scheme != "https")
    {
        return Err(format!(
            "`redirects` rule for `{source}`: a destination is a path or an http(s) address"
        ));
    }
    out.insert("status".into(), status);
    out.insert("to".into(), to);
    Ok(out.into())
}

fn rewrites(value: &Json) -> Result<Vec<Json>, String> {
    list(value, "rewrites")?
        .iter()
        .map(|value| {
            let (mut out, given) = rule(value, "rewrites", &["source", "destination", "has", "missing"])?;
            let source = value["source"].as_str().unwrap_or_default();
            let to = value
                .get("destination")
                .and_then(Json::as_str)
                .ok_or_else(|| format!("`rewrites` rule for `{source}` needs a `destination`"))?;
            if !to.starts_with('/') {
                return Err(format!(
                    "`rewrites` rule for `{source}` shows another site, `{to}`. A rewrite stays on this site: use a redirect, or a route.ts that fetches it"
                ));
            }
            let to = destination(to, &given).map_err(|e| format!("`rewrites` rule for `{source}`: {e}"))?;
            out.insert("to".into(), to);
            Ok(out.into())
        })
        .collect()
}

fn header(value: &Json) -> Result<Json, String> {
    let (mut out, _) = rule(value, "headers", &["source", "headers", "has", "missing"])?;
    let source = value["source"].as_str().unwrap_or_default();
    let shape = || format!("`headers` rule for `{source}` needs `headers`, a list of {{ key, value }}");
    let headers = value
        .get("headers")
        .and_then(Json::as_array)
        .filter(|list| !list.is_empty());
    let headers = headers
        .ok_or_else(shape)?
        .iter()
        .map(|item| {
            let item = item.as_object().ok_or_else(shape)?;
            known(item, &["key", "value"]).map_err(|e| format!("`headers` rule for `{source}`: {e}"))?;
            match (
                item.get("key").and_then(Json::as_str),
                item.get("value").and_then(Json::as_str),
            ) {
                (Some(key), Some(value))
                    if !key.is_empty()
                        && key
                            .chars()
                            .all(|c| c.is_ascii_alphanumeric() || "!#$%&'*+-.^_`|~:".contains(c))
                        && !value.contains(['\r', '\n', '\0']) =>
                {
                    Ok(json!([key, value]))
                }
                _ => Err(shape()),
            }
        })
        .collect::<Result<Vec<_>, String>>()?;
    out.insert("set".into(), headers.into());
    Ok(out.into())
}

/// The compiled rules, or `None` when the config has none. An error names the config field it is about.
pub fn compile(
    headers: Option<&Json>,
    redirects: Option<&Json>,
    rewritten: Option<&Json>,
    trailing_slash: Option<bool>,
) -> Result<Option<Json>, (&'static str, String)> {
    let mut out = Map::new();
    // Next.js's own redirects to the one form of each address come first.
    let own: &[(&str, &str)] = match trailing_slash {
        None => &[],
        Some(false) => &[("/:path+/", "/:path+")],
        Some(true) => &[
            (r"/:file((?!\.well-known(?:/.*)?)(?:[^/]+/)*[^/]+\.\w+)/", "/:file"),
            (r"/:notfile((?!\.well-known(?:/.*)?)(?:[^/]+/)*[^/\.]+)", "/:notfile/"),
        ],
    };
    let mut moves = own
        .iter()
        .map(|(source, to)| redirect(&json!({"source": source, "destination": to, "permanent": true})))
        .collect::<Result<Vec<_>, _>>()
        .map_err(|e| ("trailingSlash", e))?;
    if let Some(value) = redirects {
        let more = list(value, "redirects").and_then(|list| list.iter().map(redirect).collect::<Result<Vec<_>, _>>());
        moves.extend(more.map_err(|e| ("redirects", e))?);
    }
    let fail = |e| ("rewrites", e);
    if let Some(value) = headers {
        let rules = list(value, "headers").and_then(|list| list.iter().map(header).collect::<Result<Vec<_>, _>>());
        out.insert("headers".into(), rules.map_err(|e| ("headers", e))?.into());
    }
    out.insert("redirects".into(), moves.into());
    match rewritten {
        None => {}
        Some(Json::Object(groups)) => {
            known(groups, &["beforeFiles", "afterFiles", "fallback"]).map_err(|e| fail(format!("`rewrites` {e}")))?;
            for (name, value) in groups.iter().filter(|(_, value)| !value.is_null()) {
                out.insert(name.clone(), rewrites(value).map_err(fail)?.into());
            }
        }
        Some(value) => {
            out.insert("afterFiles".into(), rewrites(value).map_err(fail)?.into());
        }
    }
    out.retain(|_, rules| rules.as_array().is_none_or(|rules| !rules.is_empty()));
    Ok((!out.is_empty()).then_some(Json::Object(out)))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn regex(source: &str) -> String {
        let tokens = parse(source, CONFIG).unwrap();
        expression(&tokens, CONFIG, true).unwrap()
    }

    /// Each expression is what path-to-regexp 6.3.0 gives for `{ delimiter: "/", strict: true }`.
    #[test]
    fn patterns_compile_as_path_to_regexp_does() {
        for (source, expected) in [
            ("/compare/:slug", r"^\/compare(?:\/([^\/]+?))$"),
            (r"/compare/:slug\.md", r"^\/compare(?:\/([^\/]+?))\.md$"),
            ("/docs/:path*", r"^\/docs(?:\/((?:[^\/]+?)(?:\/(?:[^\/]+?))*))?$"),
            ("/docs/:path+", r"^\/docs(?:\/((?:[^\/]+?)(?:\/(?:[^\/]+?))*))$"),
            ("/post/:id(\\d{1,})", r"^\/post(?:\/(\d{1,}))$"),
            ("/(.*)", r"^(?:\/(.*))$"),
            ("/a{/:b}?", r"^\/a(?:\/([^\/]+?))?$"),
            ("/:from-:to", r"^(?:\/([^\/]+?))-((?:(?!-)[^\/])+?)$"),
        ] {
            assert_eq!(regex(source), expected, "{source}");
        }
    }

    #[test]
    fn a_rule_that_cannot_work_names_itself() {
        let redirects = |rule: Json| compile(None, Some(&json!([rule])), None, None).unwrap_err().1;
        for (rule, expected) in [
            (
                json!({"source": "a", "destination": "/b", "permanent": true}),
                "starts with `/`",
            ),
            (json!({"source": "/a", "destination": "/b"}), "needs `permanent"),
            (
                json!({"source": "/a", "destination": "/b/:slug", "permanent": true}),
                "uses `:slug`",
            ),
            (
                json!({"source": "/a", "destination": "javascript:alert(1)", "permanent": true}),
                "http(s)",
            ),
            (
                json!({"source": "/a", "destination": "//b.test", "permanent": true}),
                "without its protocol",
            ),
            (
                json!({"source": "/a/(b(c))", "destination": "/b", "permanent": true}),
                "capturing group",
            ),
            (
                json!({"source": "/a", "destination": "/b", "permanent": true, "basePath": false}),
                "unknown field",
            ),
            (
                json!({"source": "/a", "destination": "/b", "permanent": true, "has": [{"type": "ip"}]}),
                "`has` takes",
            ),
        ] {
            assert!(
                redirects(rule.clone()).contains(expected),
                "{rule}: {}",
                redirects(rule.clone())
            );
        }
        let outside = compile(
            None,
            None,
            Some(&json!([{"source": "/a", "destination": "https://b.test"}])),
            None,
        );
        assert!(outside.unwrap_err().1.contains("shows another site"));
        let split = compile(
            Some(&json!([{"source": "/a", "headers": [{"key": "x", "value": "a\nb"}]}])),
            None,
            None,
            None,
        );
        assert!(split.unwrap_err().1.contains("{ key, value }"));
    }

    #[test]
    fn a_config_without_rules_compiles_to_nothing() {
        assert_eq!(
            compile(None, Some(&json!([])), Some(&json!({"fallback": []})), None),
            Ok(None)
        );
    }

    /// Only the visitor's own part of a request can make a rule keep someone out. A host is the same for everyone.
    #[test]
    fn rules_guard_files_when_they_ask_about_the_visitor() {
        let guarded = |redirects: Json, rewrites: Json| {
            super::guards(&compile(None, Some(&redirects), Some(&rewrites), None).unwrap().unwrap())
        };
        let to = |kind: &str, conditions: Json| json!({ "source": "/a", "destination": "/b", kind: conditions });
        let moved = |kind: &str, conditions: Json| {
            let mut rule = to(kind, conditions);
            rule["permanent"] = false.into();
            json!([rule])
        };
        let cookie = json!([{ "type": "cookie", "key": "pass" }]);
        let host = json!([{ "type": "host", "value": "a.test" }]);
        assert!(!guarded(
            json!([{ "source": "/a", "destination": "/b", "permanent": false }]),
            json!([])
        ));
        assert!(!guarded(moved("has", host), json!([])));
        assert!(guarded(moved("missing", cookie.clone()), json!([])));
        assert!(guarded(
            json!([]),
            json!({ "beforeFiles": [to("has", cookie.clone())] })
        ));
        // A file at that address wins over these.
        assert!(!guarded(json!([]), json!({ "afterFiles": [to("has", cookie)] })));
        assert!(super::guards(&json!({ "proxy": { "run": "", "matcher": null } })));
    }
}
