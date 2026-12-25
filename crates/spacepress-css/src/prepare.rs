//! What Lightning CSS can't read, or reads differently from a browser.
//!
//! Lightning CSS stops at the first thing it can't read, and its error recovery throws away the
//! valid declarations before it. [`prepare`] walks a file once, by the rules of CSS Syntax that
//! browsers follow, and writes a copy Lightning CSS reads whole:
//! - what browsers skip is left out, with a warning;
//! - what Lightning CSS can't read but a browser may is held: a name stands in for it, and
//!   [`Held::restore`] puts the author's text back in the printed CSS. So is what it would change:
//!   custom properties, `@supports` conditions, and numbers it would take for pixels;
//! - an `@import` after other rules becomes a mark where the bundler inlines it.

use crate::{
    At, Refusal, TARGETS, Warning,
    bundle::{Source, explain, is_relative, is_remote},
    text,
};
use cssparser::{ParseError, Parser, ParserInput, Token};
use lightningcss::{
    css_modules,
    error::ParserError,
    rules::{CssRule, import::ImportRule},
    stylesheet::{ParserOptions, PrinterOptions, StyleSheet},
    traits::IntoOwned,
};
use std::{
    collections::{BTreeMap, HashMap, HashSet},
    ops::Range,
    path::PathBuf,
};

/// Brackets inside brackets. Lightning CSS reads each level on the stack, and npm packages use 11.
pub(crate) const MAX_DEPTH: usize = 64;

/// The functions that Lightning CSS reads as maths.
const MATHS: [&str; 21] = [
    "calc", "min", "max", "clamp", "round", "mod", "rem", "sin", "cos", "tan", "asin", "acos", "atan", "atan2", "pow",
    "sqrt", "hypot", "log", "exp", "abs", "sign",
];

/// Around the number of a held text. Unicode reserves both for a program's own use, and CSS allows
/// them in a name.
const MARK: (char, char) = ('\u{fdd0}', '\u{fdd1}');

/// Text the output has as the author wrote it.
#[derive(Debug, Clone, Default)]
pub(crate) struct Held(Vec<HeldText>);

#[derive(Debug, Clone)]
struct HeldText {
    /// What Lightning CSS needs before and after the name, which isn't the author's.
    around: (&'static str, &'static str),
    text: String,
}

impl Held {
    /// The name that stands in for `text`.
    fn hold(&mut self, around: (&'static str, &'static str), text: String) -> String {
        let text = self.restore(&text);
        self.0.push(HeldText { around, text });
        format!("{}{}{}", MARK.0, self.0.len() - 1, MARK.1)
    }

    /// How much longer `css` gets.
    pub(crate) fn longer(&self, css: &str) -> usize {
        css.match_indices(MARK.0)
            .filter_map(|(i, _)| self.0.get(held_number(&css[i..])?))
            .map(|held| held.text.len())
            .sum()
    }

    pub(crate) fn restore(&self, css: &str) -> String {
        let mut out = String::with_capacity(css.len());
        let mut rest = css;
        while let Some(start) = rest.find(MARK.0) {
            let (before, name) = rest.split_at(start);
            out.push_str(before);
            let text = held_number(name).and_then(|n| self.0.get(n));
            let (Some(held), Some(end)) = (text, name.find(MARK.1)) else {
                out.push(MARK.0);
                rest = &name[MARK.0.len_utf8()..];
                continue;
            };
            let (before, after) = held.around;
            if out.ends_with(before) {
                out.truncate(out.len() - before.len());
            }
            out.push_str(&held.text);
            rest = &name[end + MARK.1.len_utf8()..];
            rest = rest.strip_prefix(after).unwrap_or(rest);
        }
        out.push_str(rest);
        out
    }
}

/// The number in a held text's name, which `css` starts with.
pub(crate) fn held_number(css: &str) -> Option<usize> {
    css.strip_prefix(MARK.0)?.split_once(MARK.1)?.0.parse().ok()
}

/// A file as it goes to Lightning CSS, whose locations hold its index.
pub(crate) struct Read {
    pub file: u32,
    pub path: PathBuf,
    pub text: String,
    /// Where each line of `text` starts.
    lines: Vec<usize>,
    /// The end of each character that isn't ASCII, and how many more bytes than UTF-16 units the
    /// text has up to there.
    wide: Vec<(usize, usize)>,
    pieces: Vec<Piece>,
    moved: Moved,
}

/// A stretch of the written copy.
struct Piece {
    start: usize,
    source: usize,
    /// Whether it has the source's own bytes, or stands for the ones at `source`.
    copied: bool,
}

impl Read {
    fn new(file: u32, path: PathBuf, text: String, pieces: Vec<Piece>, moved: Moved) -> Self {
        let mut more = 0;
        let wide = text.char_indices().filter(|(_, c)| !c.is_ascii());
        let wide = wide.map(|(i, c)| {
            more += c.len_utf8() - c.len_utf16();
            (i + c.len_utf8(), more)
        });
        Read {
            file,
            path,
            wide: wide.collect(),
            lines: lines(&text),
            text,
            pieces,
            moved,
        }
    }

    /// The place of a zero-based line and one-based UTF-16 column, after any space before the token.
    pub fn at(&self, line: u32, column: u32) -> At {
        let start = self.lines.get(line as usize).copied().unwrap_or(self.text.len());
        let more = |count: usize| count.checked_sub(1).map_or(0, |i| self.wide[i].1);
        let units =
            start - more(self.wide.partition_point(|(end, _)| *end <= start)) + column.saturating_sub(1) as usize;
        let offset = units + more(self.wide.partition_point(|(end, more)| end - more <= units));
        let mut offset = self.text.ceil_char_boundary(offset);
        let rest = &self.text[offset..];
        offset += rest.len() - rest.trim_start().len();
        let piece = self.pieces.partition_point(|piece| piece.start <= offset);
        let offset = match piece.checked_sub(1).map(|i| &self.pieces[i]) {
            Some(piece) if piece.copied => piece.source + offset - piece.start,
            Some(piece) => piece.source,
            None => 0,
        };
        At {
            file: self.file,
            offset: self.moved.origin(offset),
        }
    }
}

/// Where each line starts.
fn lines(text: &str) -> Vec<usize> {
    let bytes = text.as_bytes();
    let ends = bytes
        .iter()
        .enumerate()
        .filter(|(i, b)| matches!(b, b'\n' | b'\x0c') || (**b == b'\r' && bytes.get(i + 1) != Some(&b'\n')));
    std::iter::once(0).chain(ends.map(|(i, _)| i + 1)).collect()
}

/// An `@import` for the bundler to inline where its mark is.
pub(crate) struct LateImport {
    pub rule: ImportRule<'static>,
    pub at: At,
    /// How many blocks and imports are around it.
    pub depth: usize,
}

/// The at-rules whose own words never use an animation, or that no browser reads (`@nest`, `@custom-selector`).
/// In another one, such as `@property` or `@function`, a word can, and nothing renames it there.
const WITHOUT_ANIMATIONS: [&str; 22] = [
    "charset",
    "container",
    "counter-style",
    "custom-media",
    "custom-selector",
    "document",
    "font-face",
    "font-feature-values",
    "font-palette-values",
    "import",
    "keyframes",
    "layer",
    "media",
    "namespace",
    "nest",
    "page",
    "position-try",
    "scope",
    "starting-style",
    "supports",
    "view-transition",
    "viewport",
];

pub(crate) struct Prepared {
    pub read: Read,
    /// By the number in the name of the rule that marks the place.
    pub late: BTreeMap<usize, LateImport>,
    pub warnings: Vec<Warning>,
    /// How deep its brackets are.
    pub height: usize,
}

/// Reads `source`, which has `depth` blocks and imports around it. `mentioned` gets every name in a custom property
/// and in an at-rule that can name an animation.
pub(crate) fn prepare(
    source: &Source,
    depth: usize,
    module: bool,
    held: &mut Held,
    mentioned: &mut HashSet<String>,
) -> Result<Prepared, Refusal> {
    let file = source.file;
    let too_deep = |offset| too_deep(At { file, offset });
    let tokens = read_all(&source.text, depth).map_err(too_deep)?;
    let (missing, height) = (missing_end(&source.text, &tokens), height(&tokens));
    drop(tokens);
    let whole = source.text.clone() + &missing;
    let (text, moved) = hold_maths(&whole, held);
    let mut writer = Writer {
        source: &text,
        lines: lines(&whole),
        moved,
        file,
        module,
        tokens: read_all(&text, depth).map_err(too_deep)?,
        depth,
        held,
        mentioned,
        text: String::with_capacity(text.len()),
        pieces: Vec::new(),
        order: Order::Start,
        late: BTreeMap::new(),
        warnings: Vec::new(),
        declarations: HashMap::new(),
    };
    writer.items(0..writer.tokens.len(), Place::Top)?;
    Ok(Prepared {
        warnings: writer.warnings.into_iter().map(Skipped::warning).collect(),
        late: writer.late,
        height,
        read: Read::new(
            file,
            source.path.clone(),
            text::hide_legacy_gradients(&writer.text),
            writer.pieces,
            writer.moved,
        ),
    })
}

/// Holds every maths function, inside an `env()`, which Lightning CSS allows wherever a value can be.
/// It would work out `rem(1, 0)` wrongly, panic for some numbers, and read the inside of a function
/// again for each type it could have, which doubles the time with every level.
fn hold_maths(css: &str, held: &mut Held) -> (String, Moved) {
    let tokens = read_all(css, 0).unwrap_or_default();
    let mut out = String::with_capacity(css.len());
    let mut moved = Moved(Vec::new());
    // Stylesheets repeat themselves.
    let mut known: HashMap<String, String> = HashMap::new();
    let (mut i, mut from) = (0, 0);
    while i < tokens.len() {
        let close = tokens[i].close;
        let maths = matches!(&tokens[i].token, Token::Function(name) if MATHS.iter().any(|maths| name.eq_ignore_ascii_case(maths)));
        if maths {
            out.push_str(&css[from..tokens[i].start]);
            let written = on_one_line(css, &tokens[i..=close]);
            let name = known
                .entry(written)
                .or_insert_with_key(|written| held.hold(("env(", ")"), written.clone()));
            let start = out.len();
            out += &format!("env({name})");
            from = tokens[close].end;
            moved.0.push((start, tokens[i].start, out.len(), from));
        }
        i = if maths { close + 1 } else { i + 1 };
    }
    out.push_str(&css[from..]);
    (out, moved)
}

/// The author's text on one line, without comments. No space or comment ends `tokens`.
fn on_one_line(source: &str, tokens: &[CssToken<'_>]) -> String {
    let mut out = String::new();
    for (i, token) in tokens.iter().enumerate() {
        match token.token {
            Token::WhiteSpace(_) if out.ends_with(' ') => {}
            Token::WhiteSpace(_) => out.push(' '),
            // Without the comment, the tokens beside it could become one.
            Token::Comment(_)
                if !out.ends_with(' ') && !matches!(tokens[i + 1].token, Token::WhiteSpace(_) | Token::Comment(_)) =>
            {
                out.push_str("/**/");
            }
            Token::Comment(_) => {}
            _ => out.push_str(&source[token.start..token.end]),
        }
    }
    out
}

/// Where held maths is: its start in the text and in the file, then its end in both.
struct Moved(Vec<(usize, usize, usize, usize)>);

impl Moved {
    /// The place in the file of an offset in the text.
    fn origin(&self, offset: usize) -> usize {
        let before = self.0.partition_point(|(start, ..)| *start <= offset);
        match before.checked_sub(1).map(|i| self.0[i]) {
            None => offset,
            Some((_, source, end, _)) if offset < end => source,
            Some((_, _, end, source)) => source + offset - end,
        }
    }
}

pub(crate) fn too_deep(at: At) -> Refusal {
    Refusal {
        at,
        message: format!("brackets and imports are nested more than {MAX_DEPTH} deep"),
        help: "nest fewer rules, functions or imports in each other",
    }
}

/// How many brackets are open at most.
fn height(tokens: &[CssToken<'_>]) -> usize {
    // Where each one that is open ends.
    let mut open = Vec::new();
    let mut most = 0;
    for (i, token) in tokens.iter().enumerate() {
        while open.last().is_some_and(|end| *end < i) {
            open.pop();
        }
        if token.close > i {
            open.push(token.close);
            most = most.max(open.len());
        }
    }
    most
}

/// How many tokens a file has.
pub(crate) fn tokens(css: &str) -> usize {
    read_all(css, 0).map_or(0, |tokens| tokens.len())
}

fn read_all(css: &str, depth: usize) -> Result<Vec<CssToken<'_>>, usize> {
    // A byte order mark would join the first selector.
    let start = css.len() - css.trim_start_matches('\u{feff}').len();
    if depth > MAX_DEPTH {
        return Err(start);
    }
    let mut tokens = Vec::new();
    let mut input = ParserInput::new(&css[start..]);
    read_tokens(&mut Parser::new(&mut input), start, depth, &mut tokens)?;
    Ok(tokens)
}

/// What closes everything the end of a file leaves open, as browsers do.
fn missing_end(css: &str, tokens: &[CssToken<'_>]) -> String {
    let mut missing = String::new();
    if let Some(last) = tokens.iter().rfind(|token| token.start < token.end) {
        let text = &css[last.start..last.end];
        match last.token {
            Token::Comment(_) if text.len() < 4 || !text.ends_with("*/") => missing.push_str("*/"),
            Token::UnquotedUrl(_) if !text.ends_with(')') => missing.push(')'),
            Token::QuotedString(_) => {
                let quote = &text[..1];
                let closed = text[1..].strip_suffix(quote).is_some_and(|body| {
                    // An escaped quote doesn't end the string.
                    (body.len() - body.trim_end_matches('\\').len()).is_multiple_of(2)
                });
                missing.push_str(if closed { "" } else { quote });
            }
            _ => {}
        }
    }
    for token in tokens.iter().filter(|token| token.start == token.end) {
        missing.push(match token.token {
            Token::CloseParenthesis => ')',
            Token::CloseSquareBracket => ']',
            _ => '}',
        });
    }
    missing
}

struct CssToken<'i> {
    token: Token<'i>,
    start: usize,
    end: usize,
    /// The token that closes this one, for an opening bracket or a function. Else its own index.
    close: usize,
}

/// Reads tokens up to the end of a block. The error is the place that is too deep.
fn read_tokens<'i>(
    parser: &mut Parser<'i, '_>,
    base: usize,
    depth: usize,
    out: &mut Vec<CssToken<'i>>,
) -> Result<(), usize> {
    loop {
        let start = base + parser.position().byte_index();
        let Ok(token) = parser.next_including_whitespace_and_comments().cloned() else {
            return Ok(());
        };
        let end = base + parser.position().byte_index();
        let open = out.len();
        let closing = match token {
            Token::Function(_) | Token::ParenthesisBlock => Some(Token::CloseParenthesis),
            Token::SquareBracketBlock => Some(Token::CloseSquareBracket),
            Token::CurlyBracketBlock => Some(Token::CloseCurlyBracket),
            _ => None,
        };
        out.push(CssToken {
            token,
            start,
            end,
            close: open,
        });
        let Some(closing) = closing else { continue };
        if depth == MAX_DEPTH {
            return Err(start);
        }
        let mut inside = (Ok(()), end);
        let _ = parser.parse_nested_block(|parser| {
            let read = read_tokens(parser, base, depth + 1, out);
            inside = (read, base + parser.position().byte_index());
            Ok::<_, ParseError<()>>(())
        });
        inside.0?;
        out[open].close = out.len();
        out.push(CssToken {
            token: closing,
            // Empty when the file ends inside the block. See `missing_end`.
            start: inside.1,
            end: base + parser.position().byte_index(),
            close: out.len(),
        });
    }
}

#[derive(Clone, Copy, PartialEq)]
enum Place {
    /// Outside every rule.
    Top,
    /// In a block of rules, like `@media`.
    Rules,
    /// In an `@scope` block that isn't in a style rule. It can have declarations too.
    Scope,
    /// In a style rule, or an at-rule in one.
    Style,
    /// In a block of declarations only, like `@font-face`.
    Declarations,
    Keyframes,
}

/// How far a file is: Lightning CSS takes an `@import` only before other rules, as browsers do.
#[derive(Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
enum Order {
    Start,
    Imports,
    Namespaces,
    Body,
}

/// What Lightning CSS makes of a declaration.
#[derive(Clone, Copy, PartialEq)]
enum Reads {
    Fully,
    NumbersAsPixels,
    Never,
}

struct Skipped {
    at: At,
    css: String,
    why: &'static str,
    /// The lines of others like it in the file.
    more: Vec<usize>,
}

impl Skipped {
    fn warning(self) -> Warning {
        const NAMED: usize = 10;
        let mut lines = self.more;
        lines.dedup();
        let named: Vec<_> = lines.iter().take(NAMED).map(ToString::to_string).collect();
        let more = match lines.len() {
            0 => String::new(),
            1 => format!(" (also on line {})", named[0]),
            n if n <= NAMED => format!(" (also on lines {})", named.join(", ")),
            n => format!(" (also on lines {} and {} more)", named.join(", "), n - NAMED),
        };
        Warning {
            at: self.at,
            message: format!("`{}` {}{more}", self.css, self.why),
        }
    }
}

mod why {
    pub const HACK: &str = "isn't a declaration browsers read, so it is left out";
    pub const VALUE: &str = "isn't a value browsers read, so the declaration is left out";
    pub const OUTSIDE: &str = "is a declaration outside a style rule, which browsers skip, so it is left out";
    pub const SEMICOLON: &str =
        "follows a `;` that belongs to no rule. Browsers skip both, so the rule is left out: remove the `;`";
    pub const SELECTOR: &str = "isn't a selector browsers read, so the rule is left out";
    pub const ELEMENT: &str = "has an element name after `&`. Browsers skip such a rule, but the output has it in a form they read: write `form&`, or delete the rule";
    pub const MISPLACED: &str = "doesn't work in this place, so browsers skip it and it is left out";
    pub const AT_RULE: &str = "isn't a rule browsers read, so it is left out";
    pub const AS_WRITTEN: &str =
        "isn't CSS SpacePress knows. It is kept as written, and a browser that can't read it skips it";
    pub const REMOTE: &str = "comes after other rules, so it is left out: move it to the top of the file, where every browser reads a remote `@import`";
}

struct Writer<'a, 'i> {
    source: &'i str,
    /// Of the file.
    lines: Vec<usize>,
    moved: Moved,
    file: u32,
    module: bool,
    tokens: Vec<CssToken<'i>>,
    /// How many blocks and imports are around what it writes.
    depth: usize,
    held: &'a mut Held,
    mentioned: &'a mut HashSet<String>,
    text: String,
    pieces: Vec<Piece>,
    order: Order,
    late: BTreeMap<usize, LateImport>,
    warnings: Vec<Skipped>,
    /// Those already asked about. Stylesheets repeat themselves.
    declarations: HashMap<&'i str, Reads>,
}

impl<'i> Writer<'_, 'i> {
    // Reading tokens. A range is of tokens at one level: brackets and what is in them are one step.

    fn token(&self, i: usize) -> &Token<'i> {
        &self.tokens[i].token
    }

    fn is_space(&self, i: usize) -> bool {
        matches!(self.token(i), Token::WhiteSpace(_) | Token::Comment(_))
    }

    fn after(&self, i: usize) -> usize {
        self.tokens[i].close + 1
    }

    fn level(&self, range: Range<usize>) -> impl Iterator<Item = usize> {
        let first = (range.start < range.end).then_some(range.start);
        std::iter::successors(first, move |i| Some(self.after(*i)).filter(|next| *next < range.end))
    }

    fn find(&self, range: Range<usize>, wanted: impl Fn(&Token<'i>) -> bool) -> Option<usize> {
        self.level(range).find(|i| wanted(self.token(*i)))
    }

    fn solid(&self, range: Range<usize>) -> Option<usize> {
        self.level(range).find(|i| !self.is_space(*i))
    }

    /// The range without the space around it.
    fn trim(&self, mut range: Range<usize>) -> Range<usize> {
        while range.start < range.end && self.is_space(range.start) {
            range.start += 1;
        }
        while range.start < range.end && self.is_space(range.end - 1) {
            range.end -= 1;
        }
        range
    }

    /// The items of a list with commas, and the commas.
    fn split(&self, range: Range<usize>) -> Vec<Range<usize>> {
        let mut start = range.start;
        let mut items = Vec::new();
        for i in self.level(range.clone()) {
            if *self.token(i) == Token::Comma {
                items.push(start..i);
                start = i + 1;
            }
        }
        items.push(start..range.end);
        items
    }

    fn slice(&self, range: Range<usize>) -> &'i str {
        if range.is_empty() {
            return "";
        }
        &self.source[self.tokens[range.start].start..self.tokens[range.end - 1].end]
    }

    fn written(&self, range: Range<usize>) -> String {
        on_one_line(self.source, &self.tokens[self.trim(range)])
    }

    fn at(&self, token: usize) -> At {
        let offset = self.tokens.get(token).map_or(self.source.len(), |token| token.start);
        At {
            file: self.file,
            offset: self.moved.origin(offset),
        }
    }

    // Writing.

    fn copy(&mut self, range: Range<usize>) {
        let text = self.slice(range.clone());
        if text.is_empty() {
            return;
        }
        let source = self.tokens[range.start].start;
        let follows = self
            .pieces
            .last()
            .is_some_and(|piece| piece.copied && piece.source + self.text.len() - piece.start == source);
        if !follows {
            self.pieces.push(Piece {
                start: self.text.len(),
                source,
                copied: true,
            });
        }
        self.text.push_str(text);
    }

    /// Writes `text` for the source at `token`.
    fn write(&mut self, token: usize, text: &str) {
        self.pieces.push(Piece {
            start: self.text.len(),
            source: self.tokens.get(token).map_or(self.source.len(), |token| token.start),
            copied: false,
        });
        self.text.push_str(text);
    }

    fn hold(&mut self, token: usize, around: (&'static str, &'static str), text: String) {
        let name = self.held.hold(around, text);
        self.write(token, &format!("{}{name}{}", around.0, around.1));
    }

    fn back_to(&mut self, start: usize) {
        self.text.truncate(start);
        let kept = self.pieces.partition_point(|piece| piece.start < start);
        self.pieces.truncate(kept);
    }

    fn warn(&mut self, range: Range<usize>, why: &'static str) {
        let offset = self.at(self.trim(range.clone()).start).offset;
        if let Some(earlier) = self.warnings.iter_mut().find(|warning| warning.why == why) {
            earlier.more.push(self.lines.partition_point(|line| *line <= offset));
            return;
        }
        let range = self.trim(range);
        let at = self.at(range.start);
        // Enough to find it, without a whole block.
        let block = self.find(range.clone(), |token| *token == Token::CurlyBracketBlock);
        let mut css = self
            .held
            .restore(&self.written(range.start..block.unwrap_or(range.end)));
        if let Some((end, _)) = css.char_indices().nth(60) {
            css.truncate(end);
            css.push('…');
        }
        if css.is_empty() {
            css.push('{');
        }
        self.warnings.push(Skipped {
            at,
            css,
            why,
            more: Vec::new(),
        });
    }

    fn refuse(&self, token: usize, message: &str) -> Refusal {
        Refusal {
            at: self.at(token),
            message: format!("invalid CSS: {message}"),
            help: "fix the CSS syntax error in this stylesheet",
        }
    }

    // Asking Lightning CSS.

    fn parse<'t>(&self, css: &'t str) -> Result<StyleSheet<'t>, lightningcss::error::Error<ParserError<'t>>> {
        StyleSheet::parse(
            css,
            ParserOptions {
                css_modules: self.module.then(css_modules::Config::default),
                ..Default::default()
            },
        )
    }

    /// Reads `css` as it would be in `place`, and prints it.
    fn printed(&self, css: &str, place: Place) -> Option<String> {
        let sheet = self.parse(&within(css, place)).ok()?.into_owned();
        let options = PrinterOptions {
            minify: true,
            targets: TARGETS,
            ..Default::default()
        };
        sheet.to_css(options).ok().map(|css| css.code)
    }

    fn reads(&self, css: &str, place: Place) -> bool {
        self.parse(&within(css, place)).is_ok()
    }

    /// Whether Lightning CSS prints another `@supports` condition than the author's: for
    /// `-moz-appearance`, it asks about `appearance`, which other browsers have.
    fn changes_condition(&self, range: Range<usize>) -> bool {
        let solid = |css: &str| css.replace(|c: char| c.is_ascii_whitespace(), "");
        let css = format!("{}{{}}", self.written(range));
        self.printed(&css, Place::Top)
            .is_none_or(|printed| solid(&printed) != solid(&css))
    }

    /// Whether Lightning CSS takes a number in `range` for a length in pixels. `css` puts a text for
    /// the range where it belongs.
    fn takes_numbers_for_pixels(&self, range: Range<usize>, place: Place, css: impl Fn(&str) -> String) -> bool {
        let mut numbers = range.clone().filter(|i| is_number(self.token(*i))).peekable();
        if numbers.peek().is_none() {
            return false;
        }
        let text = self.slice(range.clone());
        let Some(read) = self.printed(&css(text), place).filter(|read| read.contains("px")) else {
            return false;
        };
        let start = self.tokens[range.start].start;
        // Past a few dozen numbers, the value stays as written without asking.
        numbers.enumerate().any(|(nth, i)| {
            let (before, after) = text.split_at(self.tokens[i].end - start);
            nth == 64 || self.printed(&css(&format!("{before}px{after}")), place).as_ref() == Some(&read)
        })
    }

    // The walk. Each function handles one thing from its first token and returns the token after it.

    fn items(&mut self, range: Range<usize>, place: Place) -> Result<(), Refusal> {
        let mut i = range.start;
        while i < range.end {
            i = match self.token(i) {
                Token::WhiteSpace(_) | Token::Comment(_) => {
                    self.copy(i..i + 1);
                    i + 1
                }
                Token::CDO | Token::CDC if place == Place::Top => i + 1,
                Token::Semicolon if place != Place::Top => {
                    self.copy(i..i + 1);
                    i + 1
                }
                // To a browser, this `;` spoils what comes next. An `@import` is gone before it looks.
                Token::Semicolon => {
                    let next = self.find(i..range.end, |token| {
                        !matches!(token, Token::Semicolon | Token::WhiteSpace(_) | Token::Comment(_))
                    });
                    match next.map(|next| (next, self.token(next))) {
                        Some((next, Token::AtKeyword(name))) if name.eq_ignore_ascii_case("import") => next,
                        _ => self.item(i, range.end, place)?,
                    }
                }
                Token::AtKeyword(_) => self.at_rule(i, range.end, place)?,
                _ => self.item(i, range.end, place)?,
            };
        }
        Ok(())
    }

    /// A style rule or a declaration.
    fn item(&mut self, start: usize, end: usize, place: Place) -> Result<usize, Refusal> {
        // Outside every rule, a `;` is part of the selector.
        let ends = |token: &Token<'_>| {
            *token == Token::CurlyBracketBlock || (place != Place::Top && *token == Token::Semicolon)
        };
        let stop = self.find(start..end, ends).unwrap_or(end);
        let block = (stop < end && *self.token(stop) == Token::CurlyBracketBlock).then_some(stop);
        if place != Place::Top
            && let Token::Ident(name) = self.token(start)
            && let Some(colon) = self.solid(start + 1..end).filter(|i| *self.token(*i) == Token::Colon)
        {
            // Only a custom property can have a block in its value.
            let custom = name.starts_with("--");
            if custom || block.is_none() {
                let semicolon = self.find(stop..end, |token| *token == Token::Semicolon).unwrap_or(end);
                self.declaration(start..semicolon, colon, custom, place);
                return Ok(semicolon);
            }
        }
        let end = stop;
        let closing = |token: &Token<'_>| {
            matches!(
                token,
                Token::CloseCurlyBracket | Token::CloseParenthesis | Token::CloseSquareBracket
            )
        };
        if let Some(stray) = self.find(start..end, closing) {
            let message = format!("`{}` closes nothing", self.slice(stray..stray + 1));
            return Err(self.refuse(stray, &message));
        }
        let Some(block) = block else {
            self.unfinished(start..end)?;
            return Ok(end);
        };
        self.rule(start, block, place)?;
        Ok(self.after(block))
    }

    /// Something that is neither a rule nor a declaration, like `*zoom: 1`.
    fn unfinished(&mut self, range: Range<usize>) -> Result<(), Refusal> {
        let range = self.trim(range);
        let mut before = None;
        let level: Vec<usize> = self.level(range.clone()).collect();
        for i in level {
            match self.token(i) {
                Token::Colon if before.is_some_and(|named| named) => {
                    self.warn(range, why::HACK);
                    return Ok(());
                }
                Token::WhiteSpace(_) | Token::Comment(_) => {}
                token => before = Some(!matches!(token, Token::Delim(_) | Token::Colon | Token::Semicolon)),
            }
        }
        let rest = self
            .level(range.clone())
            .find(|i| !self.is_space(*i) && *self.token(*i) != Token::Semicolon);
        match rest {
            None => Ok(()),
            // Outside every rule. To a browser, `;@layer a;` is a selector without a block.
            Some(i) if i > range.start => {
                self.warn(i..range.end, why::SEMICOLON);
                Ok(())
            }
            Some(i) => Err(self.refuse(i, "a declaration is `property: value`")),
        }
    }

    fn rule(&mut self, start: usize, block: usize, place: Place) -> Result<(), Refusal> {
        let selector = self.trim(start..block);
        let whole = start..self.after(block);
        if place == Place::Top
            && let Some(semicolon) = self.find(selector.clone(), |token| *token == Token::Semicolon)
        {
            let next = self
                .level(semicolon..whole.end)
                .find(|i| !self.is_space(*i) && *self.token(*i) != Token::Semicolon);
            self.warn(next.unwrap_or(block)..whole.end, why::SEMICOLON);
            return Ok(());
        }
        let inside = block + 1..self.tokens[block].close;
        let written = self.text.len();
        match place {
            Place::Declarations => {
                self.warn(whole, why::MISPLACED);
                return Ok(());
            }
            Place::Keyframes => {
                // Lightning CSS drops a keyframe it can't read without an error.
                let css = format!("@keyframes a{{{}{{}}}}", self.slice(selector.clone()));
                let sheet = self.parse(&css);
                let read = sheet.is_ok_and(
                    |sheet| matches!(&sheet.rules.0[..], [CssRule::Keyframes(rule)] if rule.keyframes.len() == 1),
                );
                if !read {
                    self.warn(whole, why::SELECTOR);
                    return Ok(());
                }
                self.copy(selector);
            }
            _ => {
                if !self.selectors(selector, place)? {
                    self.back_to(written);
                    self.warn(whole, why::SELECTOR);
                    return Ok(());
                }
            }
        }
        if place == Place::Top {
            self.order = Order::Body;
        }
        let place = if place == Place::Keyframes {
            Place::Declarations
        } else {
            Place::Style
        };
        self.block(block, inside, place)
    }

    fn block(&mut self, open: usize, inside: Range<usize>, place: Place) -> Result<(), Refusal> {
        self.write(open, "{");
        let close = inside.end;
        self.depth += 1;
        self.items(inside, place)?;
        self.depth -= 1;
        self.write(close, "}");
        Ok(())
    }

    /// Writes a selector list, or returns false when no browser reads it.
    fn selectors(&mut self, range: Range<usize>, place: Place) -> Result<bool, Refusal> {
        let reads = self.selector_list(range.clone(), place)?;
        // Lightning CSS writes `.a { &form { } }` as `form.a`, which works.
        let element = range.clone().any(|i| {
            *self.token(i) == Token::Delim('&')
                && (i + 1..range.end)
                    .find(|i| !matches!(self.token(*i), Token::Comment(_)))
                    .is_some_and(|i| matches!(self.token(i), Token::Ident(_) | Token::Delim('*' | '|')))
        });
        if reads && element {
            self.warn(range, why::ELEMENT);
        }
        Ok(reads)
    }

    /// Pseudo-classes and pseudo-elements in `range` with an empty item in their list, like
    /// `:has(a,)`. Browsers skip a rule with one, and Lightning CSS leaves out the item. In `:is()`
    /// and `:where()` browsers leave it out too. One inside those goes to `held`.
    fn with_empty_items(&self, range: Range<usize>, held: &mut Vec<usize>) -> Vec<usize> {
        const LISTS: [&str; 10] = [
            "not",
            "has",
            "nth-child",
            "nth-last-child",
            "host",
            "host-context",
            "slotted",
            "cue",
            "global",
            "local",
        ];
        let mut found = Vec::new();
        for i in self.level(range) {
            let Token::Function(name) = self.token(i) else { continue };
            let name = name.to_ascii_lowercase();
            let inside = i + 1..self.tokens[i].close;
            let mut held_inside = Vec::new();
            let inner = self.with_empty_items(inside.clone(), &mut held_inside);
            if matches!(&*name, "is" | "where") {
                held.extend(inner);
            } else if !inner.is_empty() || (LISTS.contains(&&*name) && self.has_empty_item(inside)) {
                found.push(i);
                continue;
            }
            held.extend(held_inside);
        }
        found
    }

    fn has_empty_item(&self, list: Range<usize>) -> bool {
        self.split(list).into_iter().any(|item| self.trim(item).is_empty())
    }

    fn selector_list(&mut self, range: Range<usize>, place: Place) -> Result<bool, Refusal> {
        let mut held = Vec::new();
        if self.has_empty_item(range.clone()) || !self.with_empty_items(range.clone(), &mut held).is_empty() {
            return Ok(false);
        }
        if !held.is_empty() {
            held.sort_unstable();
            let (start, mut from) = (self.text.len(), range.start);
            for i in held {
                self.copy(from..i);
                from = self.after(i);
                self.hold(i, ("", ""), self.slice(i..from).to_string());
            }
            self.copy(from..range.end);
            return Ok(self.reads(&format!("{}{{}}", &self.text[start..]), place));
        }
        let css = format!("{}{{}}", self.slice(range.clone()));
        let refusal = match self.parse(&within(&css, place)) {
            Ok(_) => {
                self.copy(range);
                return Ok(true);
            }
            Err(error) if self.module && is_module_error(&error.kind) => Some(explain(&error.kind)),
            Err(_) => None,
        };
        if let Some((message, help)) = refusal {
            let at = self.at(range.start);
            return Err(Refusal { at, message, help });
        }
        let dot = self.level(range.clone()).find(|i| {
            *self.token(*i) == Token::Delim('.')
                && !matches!(self.tokens.get(i + 1), Some(next) if matches!(next.token, Token::Ident(_)))
        });
        if let Some(dot) = dot {
            return Err(self.refuse(dot, "a class name must follow `.`"));
        }
        let items = self.split(range.clone());
        for (nth, item) in items.iter().enumerate() {
            let selector = self.trim(item.clone());
            if nth > 0 {
                self.write(item.start, ",");
            }
            if self.reads(&format!("{}{{}}", self.slice(selector.clone())), place) {
                self.copy(selector);
                continue;
            }
            let start = self.text.len();
            if !self.pseudo_elements(selector) || !self.reads(&format!("{}{{}}", &self.text[start..]), place) {
                return Ok(false);
            }
        }
        Ok(true)
    }

    /// Writes a selector that has more after a pseudo-element than Lightning CSS allows, like
    /// `li::before::marker`, with a pseudo-class it doesn't know for the rest. Returns false for what
    /// no browser reads there: a class, an element or a combinator.
    fn pseudo_elements(&mut self, range: Range<usize>) -> bool {
        let first = self.level(range.clone()).find(|i| {
            *self.token(*i) == Token::Colon
                && matches!(self.tokens.get(i + 1), Some(next) if next.token == Token::Colon || is_old_element(&next.token))
        });
        let Some(first) = first else { return false };
        self.copy(range.start..first);
        let (mut i, mut from) = (first, first);
        let mut slotted = false;
        while i < range.end {
            let colons = (i..range.end).take_while(|i| *self.token(*i) == Token::Colon).count();
            let name = i + colons;
            let element = colons == 2 || (name < range.end && is_old_element(self.token(name)));
            // Browsers read only pseudo-elements after `::slotted()`.
            if !(1..=2).contains(&colons) || name >= range.end || (slotted && !element) {
                return false;
            }
            match self.token(name) {
                Token::Ident(_) => {}
                Token::Function(function) => {
                    let function = function.to_ascii_lowercase();
                    slotted |= function == "slotted";
                    let of_selectors = ["slotted", "is", "where", "not", "has", "cue", "cue-region"];
                    if of_selectors.contains(&&*function) {
                        // Lightning CSS reads the selectors in it: a module renames their classes.
                        let text = self.slice(from..name).to_string() + &function;
                        self.hold(from, (":", ":not"), text);
                        from = self.after(name);
                        self.write(name, "(");
                        self.copy(name + 1..from);
                    }
                }
                _ => return false,
            }
            i = self.after(name);
        }
        if from < i {
            self.hold(from, (":", ""), self.slice(from..i).to_string());
        }
        true
    }

    fn declaration(&mut self, range: Range<usize>, colon: usize, custom: bool, place: Place) {
        let range = self.trim(range);
        match place {
            Place::Scope => {
                // What the declarations of `@scope` mean, in a form Lightning CSS reads.
                self.write(range.start, ":where(:scope){");
                self.declaration(range.clone(), colon, custom, Place::Style);
                self.write(range.end, "}");
                return;
            }
            Place::Top | Place::Rules | Place::Keyframes => {
                self.warn(range, why::OUTSIDE);
                return;
            }
            Place::Style | Place::Declarations => {}
        }
        let text = self.slice(range.clone());
        let known = self.declarations.get(text).copied();
        let reads = known.unwrap_or_else(|| {
            if !self.reads(text, Place::Style) {
                Reads::Never
            } else if !custom && self.takes_numbers_for_pixels(range.clone(), Place::Style, |text| text.to_string()) {
                Reads::NumbersAsPixels
            } else {
                Reads::Fully
            }
        });
        self.declarations.insert(text, reads);
        if reads == Reads::Never {
            self.warn(range, why::VALUE);
        } else if custom {
            self.custom_property(range, colon);
        } else if reads == Reads::NumbersAsPixels {
            // A browser wants a unit. As a name, the number keeps the whole value as written.
            for i in range {
                if is_number(self.token(i)) {
                    self.hold(i, ("", ""), self.slice(i..i + 1).to_string());
                } else {
                    self.copy(i..i + 1);
                }
            }
        } else if matches!(self.token(range.start), Token::Ident(name) if unprefixed(&name.to_ascii_lowercase()) == "animation")
        {
            self.animation(range, colon);
        } else {
            self.copy(range);
        }
    }

    /// Writes an `animation`. One without a name, like `.5s both`, gets a held name of nothing: another
    /// rule can name it, and Lightning CSS prints `none` for it.
    fn animation(&mut self, range: Range<usize>, colon: usize) {
        let important = self
            .level(colon + 1..range.end)
            .find(|i| *self.token(*i) == Token::Delim('!'));
        self.copy(range.start..colon + 1);
        for (nth, item) in self
            .split(colon + 1..important.unwrap_or(range.end))
            .into_iter()
            .enumerate()
        {
            if nth > 0 {
                self.write(item.start, ",");
            }
            let item = self.trim(item);
            let text = self.slice(item.clone());
            let printed = self.printed(&format!("animation:{text}"), Place::Style);
            let nameless =
                printed.is_some_and(|css| css.contains("animation:none")) && !text.eq_ignore_ascii_case("none");
            let end = item.end;
            self.copy(item);
            if nameless {
                self.hold(end, (" ", ""), String::new());
            }
        }
        if let Some(important) = important {
            self.copy(important..range.end);
        }
    }

    /// Writes a custom property with its value held, apart from the files it names.
    fn custom_property(&mut self, range: Range<usize>, colon: usize) {
        let important = self
            .level(colon + 1..range.end)
            .find(|i| *self.token(*i) == Token::Delim('!'));
        let value = self.trim(colon + 1..important.unwrap_or(range.end));
        self.copy(range.start..colon + 1);
        if value.is_empty() {
            // A space is a value too, and not the same as none.
            if self.is_space(colon + 1) {
                self.hold(colon + 1, ("", ""), " ".to_string());
            }
        }
        let mut from = value.start;
        let mut i = value.start;
        while i < value.end {
            let url = match self.token(i) {
                Token::UnquotedUrl(target) => is_relative(target),
                Token::Function(name) if name.eq_ignore_ascii_case("url") => {
                    let target = self.solid(i + 1..self.tokens[i].close).map(|i| self.token(i));
                    matches!(target, Some(Token::QuotedString(target)) if is_relative(target))
                }
                Token::Ident(name) | Token::QuotedString(name) => {
                    self.mentioned.insert(name.to_string());
                    false
                }
                _ => false,
            };
            if url {
                self.held_value(from..i);
                self.copy(i..self.after(i));
                i = self.after(i);
                from = i;
                self.write(i, "/**/");
            } else {
                i += 1;
            }
        }
        self.held_value(from..value.end);
        if let Some(important) = important {
            self.copy(important..range.end);
        }
    }

    fn held_value(&mut self, range: Range<usize>) {
        let mut text = self.written(range.clone());
        // Between two files, the space around the text counts.
        if !range.is_empty() && self.is_space(range.start) {
            text.insert(0, ' ');
        }
        if !range.is_empty() && self.is_space(range.end - 1) && text != " " {
            text.push(' ');
        }
        if !text.is_empty() {
            self.hold(range.start, ("", ""), text);
            self.write(range.end, "/**/");
        }
    }

    /// Records the names in tokens that nothing renames, as one can be an animation's.
    fn mention(&mut self, range: Range<usize>) {
        for i in range {
            if let Token::Ident(name) | Token::QuotedString(name) = self.token(i) {
                self.mentioned.insert(name.to_string());
            }
        }
    }

    fn at_rule(&mut self, start: usize, end: usize, place: Place) -> Result<usize, Refusal> {
        let Token::AtKeyword(name) = self.token(start) else {
            unreachable!("called for an at-rule");
        };
        let name = name.to_ascii_lowercase();
        let ends = |token: &Token<'_>| matches!(token, Token::CurlyBracketBlock | Token::Semicolon);
        let stop = self.find(start + 1..end, ends).unwrap_or(end);
        let block = (stop < end && *self.token(stop) == Token::CurlyBracketBlock).then_some(stop);
        let next = if stop < end { self.after(stop) } else { end };
        let whole = start..next;
        if place != Place::Declarations && !WITHOUT_ANIMATIONS.contains(&unprefixed(&name)) {
            self.mention(whole.clone());
        }
        let rules = match place {
            Place::Style | Place::Scope => place,
            _ if name == "scope" => Place::Scope,
            _ => Place::Rules,
        };
        match (unprefixed(&name), block) {
            // The rule around it is checked as a whole.
            _ if place == Place::Declarations => match block {
                Some(block) => {
                    self.copy(start..block);
                    self.block(block, block + 1..self.tokens[block].close, Place::Declarations)?;
                }
                None => self.copy(whole),
            },
            _ if place == Place::Keyframes => self.warn(whole, why::MISPLACED),
            ("import", None) => self.import(whole, stop, place)?,
            ("media", Some(block)) => {
                self.write(start, "@media ");
                self.media(start + 1..block);
                self.block(block, block + 1..self.tokens[block].close, rules)?;
            }
            ("supports" | "container" | "scope" | "layer" | "document" | "starting-style", Some(block)) => {
                let prelude = start..block;
                let css = |text: &str| format!("{text}{{}}");
                let reads = self.reads(&css(self.slice(prelude.clone())), place)
                    && !self.takes_numbers_for_pixels(prelude.clone(), place, css)
                    && !(name == "scope" && self.scope_has_empty_item(prelude.clone()));
                if !reads {
                    self.warn(prelude.clone(), why::AS_WRITTEN);
                }
                if reads && !(name == "supports" && self.changes_condition(prelude.clone())) {
                    self.copy(prelude);
                } else {
                    self.hold(start, ("@media ", ""), self.written(prelude));
                }
                self.block(block, block + 1..self.tokens[block].close, rules)?;
            }
            ("keyframes", Some(block)) => self.checked(whole, block, place, Place::Keyframes)?,
            ("font-face" | "page" | "counter-style" | "position-try" | "viewport" | "property", Some(block)) => {
                self.checked(whole, block, place, Place::Declarations)?
            }
            // It never became CSS, and Lightning CSS would make it work.
            ("nest", Some(_)) => self.unknown_rule(whole, place),
            // Lightning CSS drops a declaration it can't read here without an error.
            ("font-palette-values" | "view-transition", Some(_)) => {
                if !self.renamed(whole.clone(), place) {
                    self.warn(whole, why::AT_RULE);
                }
            }
            ("namespace", None) if place != Place::Top || self.order == Order::Body => {
                self.warn(whole, why::MISPLACED);
            }
            _ => {
                let css = self.slice(whole.clone());
                let refusal = match self.parse(&within(css, place)) {
                    Err(error) if self.module && is_module_error(&error.kind) => Some(explain(&error.kind)),
                    _ => None,
                };
                if let Some((message, help)) = refusal {
                    let at = self.at(start);
                    return Err(Refusal { at, message, help });
                }
                if self.reads(css, place) {
                    self.copy(whole);
                } else {
                    self.unknown_rule(whole, place);
                }
            }
        }
        if place == Place::Top {
            self.order = match (name.as_str(), block) {
                (_, Some(_)) => Order::Body,
                ("layer", None) if self.order > Order::Start => Order::Body,
                ("namespace", None) => self.order.max(Order::Namespaces),
                _ => self.order,
            };
        }
        Ok(next)
    }

    fn scope_has_empty_item(&self, prelude: Range<usize>) -> bool {
        self.level(prelude).any(|i| {
            let list = i + 1..self.tokens[i].close;
            *self.token(i) == Token::ParenthesisBlock
                && (self.has_empty_item(list.clone()) || !self.with_empty_items(list, &mut Vec::new()).is_empty())
        })
    }

    /// An at-rule with a block of its own kind.
    fn checked(&mut self, whole: Range<usize>, block: usize, place: Place, inside: Place) -> Result<(), Refusal> {
        let start = self.text.len();
        self.copy(whole.start..block);
        self.block(block, block + 1..self.tokens[block].close, inside)?;
        let css = |text: &str| text.to_string();
        let property =
            matches!(self.token(whole.start), Token::AtKeyword(name) if name.eq_ignore_ascii_case("property"));
        if self.reads(&self.text[start..], place)
            && !(property && self.takes_numbers_for_pixels(whole.clone(), place, css))
        {
            return Ok(());
        }
        let misplaced = place != Place::Top && self.reads(&self.text[start..], Place::Top);
        self.back_to(start);
        if misplaced {
            self.warn(whole, why::MISPLACED);
        } else {
            self.unknown_rule(whole, place);
        }
        Ok(())
    }

    fn unknown_rule(&mut self, whole: Range<usize>, place: Place) {
        let kept = self.renamed(whole.clone(), place);
        self.warn(whole, if kept { why::AS_WRITTEN } else { why::AT_RULE });
    }

    /// Writes an at-rule under a name Lightning CSS doesn't know, so it keeps the tokens. Returns
    /// false when it can't read those either.
    fn renamed(&mut self, whole: Range<usize>, place: Place) -> bool {
        let start = self.text.len();
        let name = self.slice(whole.start..whole.start + 1)[1..].to_string();
        self.write(whole.start, "@");
        self.hold(whole.start, ("", ""), name);
        self.copy(whole.start + 1..whole.end);
        let reads = self.reads(&self.text[start..], place);
        if !reads {
            self.back_to(start);
        }
        reads
    }

    /// Writes a media query list. A query Lightning CSS can't read is held.
    fn media(&mut self, range: Range<usize>) {
        let css = |text: &str| format!("@media {text}{{}}");
        let reads = |writer: &Self, range: Range<usize>| {
            writer.reads(&css(writer.slice(range.clone())), Place::Top)
                && !writer.takes_numbers_for_pixels(range, Place::Top, css)
        };
        let range = self.trim(range);
        if range.is_empty() || reads(self, range.clone()) {
            return self.copy(range);
        }
        for (nth, query) in self.split(range).into_iter().enumerate() {
            if nth > 0 {
                self.write(query.start, ",");
            }
            let query = self.trim(query);
            if !query.is_empty() && reads(self, query.clone()) {
                self.copy(query);
            } else {
                self.warn(query.clone(), why::AS_WRITTEN);
                self.hold(query.start, ("", ""), self.written(query));
            }
        }
    }

    fn import(&mut self, whole: Range<usize>, stop: usize, place: Place) -> Result<(), Refusal> {
        let start = self.text.len();
        // The file, `layer` and `supports()`, then a media query list.
        let parts: Vec<usize> = self
            .level(whole.start + 1..stop)
            .filter(|i| !self.is_space(*i))
            .collect();
        let mut parts = parts.into_iter().peekable();
        let named = parts.next_if(|i| match self.token(*i) {
            Token::QuotedString(_) | Token::UnquotedUrl(_) => true,
            Token::Function(name) => name.eq_ignore_ascii_case("url"),
            _ => false,
        });
        let Some(named) = named else {
            return Err(self.refuse(whole.start, "`@import` needs a file: `@import \"./theme.css\";`"));
        };
        let mut conditions = self.after(named);
        self.copy(whole.start..conditions);
        for wanted in ["layer", "supports"] {
            let part = parts.next_if(|i| match self.token(*i) {
                Token::Function(name) => name.eq_ignore_ascii_case(wanted),
                Token::Ident(name) => wanted == "layer" && name.eq_ignore_ascii_case(wanted),
                _ => false,
            });
            let Some(part) = part else { continue };
            self.write(conditions, " ");
            conditions = self.after(part);
            if wanted == "layer" {
                self.copy(part..conditions);
                continue;
            }
            let inside = part + 1..self.tokens[part].close;
            let mut condition = self.written(inside.clone());
            // `supports(display: grid)` can leave out the parentheses `@supports` needs.
            if self.find(inside, |token| *token == Token::Colon).is_some() {
                condition = format!("({condition})");
            }
            self.write(part, "supports(");
            self.hold(part, ("(", ")"), condition);
            self.write(part, ")");
        }
        self.write(conditions, " ");
        self.media(conditions..stop);
        self.write(stop, ";");
        let sheet = self.parse(&self.text[start..]).map(IntoOwned::into_owned);
        let rule = sheet.ok().and_then(|sheet| sheet.rules.0.into_iter().next());
        let Some(CssRule::Import(rule)) = rule else {
            self.back_to(start);
            self.warn(whole, why::AT_RULE);
            return Ok(());
        };
        if place == Place::Top && self.order <= Order::Imports {
            self.order = Order::Imports;
            return Ok(());
        }
        self.back_to(start);
        if is_remote(&rule.url) {
            self.warn(whole, why::REMOTE);
        } else {
            let mark = self.held.hold(("", ""), String::new());
            let number = held_number(&mark).expect("a name it made");
            self.write(whole.start, &format!("@{mark};"));
            let (at, depth) = (self.at(whole.start), self.depth);
            self.late.insert(number, LateImport { rule, at, depth });
        }
        Ok(())
    }
}

fn is_number(token: &Token<'_>) -> bool {
    matches!(token, Token::Number { value, .. } if *value != 0.0)
}

/// A lowercase name without its `-webkit-`.
fn unprefixed(name: &str) -> &str {
    let prefixed = name.strip_prefix('-').and_then(|rest| rest.split_once('-'));
    prefixed.map_or(name, |(_, rest)| rest)
}

/// A pseudo-element that can have one colon.
fn is_old_element(token: &Token<'_>) -> bool {
    let old = ["before", "after", "first-line", "first-letter"];
    matches!(token, Token::Ident(name) if old.iter().any(|old| name.eq_ignore_ascii_case(old)))
}

/// Errors about what CSS modules don't have, which the author must change.
fn is_module_error(error: &ParserError<'_>) -> bool {
    use lightningcss::error::SelectorError;
    matches!(
        error,
        ParserError::DeprecatedCssModulesValueRule
            | ParserError::SelectorError(SelectorError::AmbiguousCssModuleClass(_))
    )
}

/// `css` inside what `place` stands for.
fn within(css: &str, place: Place) -> String {
    match place {
        Place::Top => css.to_string(),
        Place::Rules | Place::Scope => format!("@media all{{{css}}}"),
        Place::Style | Place::Declarations | Place::Keyframes => format!("&{{{css}}}"),
    }
}
