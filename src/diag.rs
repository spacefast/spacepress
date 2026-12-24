//! Build diagnostics: every rule the compiler enforces fails with a file, a
//! line, a column, and a reason. Nothing is silently ignored.

use serde::Serialize;
use sha2::{Digest, Sha256};
use std::cell::RefCell;
use std::fmt::Write as _;
use std::path::{Path, PathBuf};

/// Byte range inside one source file. `file == NO_FILE` marks synthetic spans.
#[derive(Clone, Copy, Debug, PartialEq, Eq, Hash, Default)]
pub struct Span {
    pub file: u32,
    pub start: u32,
    pub end: u32,
}

pub const NO_FILE: u32 = u32::MAX;

impl Span {
    pub const NONE: Span = Span {
        file: NO_FILE,
        start: 0,
        end: 0,
    };
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Serialize)]
pub enum Code {
    #[serde(rename = "sync_files_too_large")]
    SyncFilesTooLarge,
    #[serde(rename = "sp_source_needs_local_capture")]
    SourceNeedsLocalCapture,
    #[serde(rename = "F0001")]
    General,
    #[serde(rename = "F1001")]
    Syntax,
    #[serde(rename = "F1002")]
    Unsupported,
    #[serde(rename = "F1003")]
    Import,
    #[serde(rename = "F1101")]
    Classes,
    #[serde(rename = "F1102")]
    NpmImport,
    #[serde(rename = "F2001")]
    Evaluation,
    #[serde(rename = "F2101")]
    BuildTimeClock,
    #[serde(rename = "F3001")]
    Schema,
    #[serde(rename = "F3101")]
    FieldUi,
    #[serde(rename = "F4001")]
    Compile,
    #[serde(rename = "F4101")]
    AccessQuery,
    /// A plugin package imports the app's modules or another plugin's package.
    #[serde(rename = "F1201")]
    PluginIsolation,
    /// App source imports a file outside `sp/` (docs/spec/spec.md §1).
    #[serde(rename = "F1210")]
    ImportFence,
    /// Two exports register the same name, or one kind, action or job under two (§1.1).
    #[serde(rename = "F1221")]
    DuplicateExport,
    /// A kind, global, bucket, action or job built in app source but not exported, so it has no name.
    #[serde(rename = "F1222")]
    Unexported,
    /// A plugin's compiled code uses a capability its `sp/_generated/plugins.lock.json` entry doesn't grant.
    #[serde(rename = "F4201")]
    PluginCapability,
    /// App code names a WordPress option the runtime guard protects (runtime/SpacePress/Wp/guard.json).
    #[serde(rename = "F4301")]
    ProtectedWordPress,
}

impl Code {
    fn category(self) -> &'static str {
        match self {
            Self::Unsupported | Self::Classes | Self::NpmImport | Self::BuildTimeClock | Self::AccessQuery => {
                "unsupported"
            }
            Self::Import | Self::SourceNeedsLocalCapture => "environment",
            _ => "invalid-source",
        }
    }
}

#[derive(Debug, Clone)]
pub struct Diag {
    pub code: Code,
    pub span: Span,
    pub message: String,
    pub help: Option<String>,
}

impl Diag {
    pub fn new(span: Span, message: impl Into<String>) -> Self {
        Diag {
            code: Code::General,
            span,
            message: message.into(),
            help: None,
        }
    }

    pub fn code(mut self, code: Code) -> Self {
        self.code = code;
        self
    }

    pub fn phase(self, code: Code) -> Self {
        if self.code == Code::General {
            self.code(code)
        } else {
            self
        }
    }

    pub fn help(mut self, help: impl Into<String>) -> Self {
        self.help = Some(help.into());
        self
    }
}

pub type Result<T> = std::result::Result<T, Diag>;

thread_local! {
    static FILES: RefCell<Vec<(PathBuf, String)>> = const { RefCell::new(Vec::new()) };
}

/// Runs `f` with an empty source registry and restores the caller's afterwards. Spans only mean
/// something within the run that registered them; a long-lived process (the browser build checks on
/// every edit) gives each run its own, and anything the caller holds keeps rendering correctly.
pub fn isolated<T>(f: impl FnOnce() -> T) -> T {
    let outer = FILES.with(|files| std::mem::take(&mut *files.borrow_mut()));
    let result = f();
    FILES.with(|files| *files.borrow_mut() = outer);
    result
}

/// Registers a source file so spans can be rendered later. Returns its id.
pub fn register_file(path: &Path, source: &str) -> u32 {
    FILES.with(|files| {
        let mut files = files.borrow_mut();
        files.push((path.to_path_buf(), source.to_string()));
        (files.len() - 1) as u32
    })
}

pub(crate) fn file_source(file: u32) -> Option<String> {
    with_file(file, |_, source| source.to_owned())
}

/// Runs `f` on a registered file's path and text; `None` when `file` isn't registered.
fn with_file<T>(file: u32, f: impl FnOnce(&Path, &str) -> T) -> Option<T> {
    FILES.with(|files| {
        let files = files.borrow();
        let (path, src) = files.get(file as usize)?;
        Some(f(path, src))
    })
}

pub(crate) fn source_text(span: Span) -> Option<String> {
    with_file(span.file, |_, source| {
        source.get(span.start as usize..span.end as usize).map(str::to_owned)
    })
    .flatten()
}

/// `file:line:column` of a span's start, relative to the file name only, for runtime messages.
pub fn site(span: Span) -> String {
    with_file(span.file, |path, src| {
        let (line, col) = line_col(src, span.start as usize);
        let name = path
            .file_name()
            .map(|n| n.to_string_lossy().into_owned())
            .unwrap_or_default();
        format!("{name}:{line}:{col}")
    })
    .unwrap_or_default()
}

/// The property name `key` written just before `value` (`key: value`), so an error about a key
/// points at the key. A shorthand property (`{ tables }`) is its own key; anything else keeps `value`.
pub fn key_of(value: Span, key: &str) -> Span {
    with_file(value.file, |_, src| {
        let start = boundary(src, value.start as usize);
        let before = src[..start].trim_end();
        let before = before.strip_suffix(':')?.trim_end();
        let quoted = [format!("\"{key}\""), format!("'{key}'"), key.to_string()];
        quoted.iter().find_map(|name| {
            let head = before.strip_suffix(name.as_str())?;
            (!head.ends_with(|c: char| c.is_alphanumeric() || c == '_' || c == '$')).then_some(Span {
                file: value.file,
                start: head.len() as u32,
                end: before.len() as u32,
            })
        })
    })
    .flatten()
    .unwrap_or(value)
}

/// An empty span at the start of 1-based `line` of a file registered as `file` with `text`.
pub(crate) fn line_span(file: u32, text: &str, line: usize) -> Span {
    let start = text
        .split_inclusive('\n')
        .take(line.saturating_sub(1))
        .map(str::len)
        .sum::<usize>() as u32;
    Span {
        file,
        start,
        end: start,
    }
}

fn line_col(src: &str, offset: usize) -> (usize, usize) {
    let offset = boundary(src, offset);
    let before = &src[..offset];
    let line = before.matches('\n').count() + 1;
    let line_start = before.rfind('\n').map_or(0, |i| i + 1);
    let col = src[line_start..offset].chars().count() + 1;
    (line, col)
}

/// Renders a diagnostic with a code frame, rustc-style.
pub fn render(diag: &Diag, root: &Path) -> String {
    render_headed(diag, root, "error")
}

/// [`render`] with the diagnostic's code in the heading (`error[F1001]: …`), the form `spacepress build`
/// prints and the dev overlay links to the reference. Everything else that renders a diagnostic
/// keeps the plain `error: …` heading other tools match on.
pub fn render_with_code(diag: &Diag, root: &Path) -> String {
    let code = serde_json::to_string(&diag.code).expect("code serializes");
    render_headed(diag, root, &format!("error[{}]", code.trim_matches('"')))
}

/// [`render`] for a line the command line prints after `hint: `.
pub(crate) fn render_as_hint(diag: &Diag, root: &Path) -> String {
    let text = render(diag, root);
    text.strip_prefix("error: ").unwrap_or(&text).trim_end().to_owned()
}

fn render_headed(diag: &Diag, root: &Path, heading: &str) -> String {
    let mut out = String::new();
    let _ = writeln!(out, "{heading}: {}", diag.message);
    with_file(diag.span.file, |path, src| {
        let start = boundary(src, diag.span.start as usize);
        let (line, col) = line_col(src, start);
        let shown = path.strip_prefix(root).unwrap_or(path);
        let _ = writeln!(out, "  --> {}:{}:{}", shown.display(), line, col);
        let line_text = src.lines().nth(line - 1).unwrap_or("");
        let gutter = line.to_string().len();
        let end = boundary(src, diag.span.end as usize).max(start);
        let line_end = start + src[start..].find('\n').unwrap_or(src.len() - start);
        let width = src[start..end.min(line_end).max(start)].chars().count().max(1);
        let _ = writeln!(out, "{:gutter$} |", "");
        let _ = writeln!(out, "{line} | {line_text}");
        let _ = writeln!(out, "{:gutter$} | {}{}", "", " ".repeat(col - 1), "^".repeat(width));
    });
    if let Some(help) = &diag.help {
        let _ = writeln!(out, "  = help: {help}");
    }
    out
}

fn boundary(src: &str, offset: usize) -> usize {
    let mut offset = offset.min(src.len());
    while !src.is_char_boundary(offset) {
        offset -= 1;
    }
    offset
}

#[derive(Clone, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Location {
    file: String,
    start: usize,
    end: usize,
    line: usize,
    column: usize,
    end_line: usize,
    end_column: usize,
}

/// 1-based line and UTF-16 column of byte `offset` in `src`, as editors count them.
pub(crate) fn line_col_utf16(src: &str, offset: usize) -> (usize, usize) {
    let before = &src[..offset.min(src.len())];
    let line = before.bytes().filter(|b| *b == b'\n').count() + 1;
    let line_start = before.rfind('\n').map_or(0, |at| at + 1);
    (line, before[line_start..].encode_utf16().count() + 1)
}

fn relative(path: &Path, root: &Path) -> String {
    path.strip_prefix(root).unwrap_or(path).to_string_lossy().into_owned()
}

fn location(span: Span, root: &Path) -> Option<Location> {
    with_file(span.file, |path, src| {
        let start = boundary(src, span.start as usize);
        let end = boundary(src, span.end as usize).max(start);
        let (line, column) = line_col_utf16(src, start);
        let (end_line, end_column) = line_col_utf16(src, end);
        Location {
            file: relative(path, root),
            start,
            end,
            line,
            column,
            end_line,
            end_column,
        }
    })
}

/// A span's file (relative to `root`), 1-based line and UTF-16 column, as `spacepress check --json` reports them.
pub fn position(span: Span, root: &Path) -> Option<(String, usize, usize)> {
    with_file(span.file, |path, src| {
        let (line, column) = line_col_utf16(src, boundary(src, span.start as usize));
        (relative(path, root), line, column)
    })
}

/// A registered file's path relative to `root`, and the byte offset each of its lines starts at.
pub(crate) fn line_index(file: u32, root: &Path) -> Option<(String, Vec<usize>)> {
    with_file(file, |path, src| {
        let starts = std::iter::once(0)
            .chain(src.bytes().enumerate().filter(|(_, b)| *b == b'\n').map(|(i, _)| i + 1))
            .collect();
        (relative(path, root), starts)
    })
}

#[derive(Serialize)]
pub struct LocatedDiagnostic<'a> {
    code: Code,
    category: &'static str,
    severity: &'static str,
    message: &'a str,
    help: Option<&'a str>,
    location: Option<Location>,
    group: String,
}

#[derive(Serialize)]
pub struct DiagnosticGroup<'a> {
    id: String,
    code: Code,
    message: &'a str,
    sites: Vec<Option<Location>>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Envelope<'a> {
    schema: &'static str,
    version: u8,
    compiler_version: &'static str,
    ok: bool,
    offset_encoding: &'static str,
    position_encoding: &'static str,
    diagnostics: Vec<LocatedDiagnostic<'a>>,
    groups: Vec<DiagnosticGroup<'a>>,
    /// Each SQL index the deploy keeps and why it exists (spec §2.9), when the check succeeded.
    #[serde(skip_serializing_if = "Option::is_none")]
    indexes: Option<serde_json::Value>,
}

impl Envelope<'_> {
    /// The successful check's index list, from the schema snapshot it built.
    pub fn with_indexes(mut self, snapshot: &serde_json::Value) -> Self {
        let report = crate::migrate::index_report(snapshot);
        self.indexes = report.as_array().is_some_and(|i| !i.is_empty()).then_some(report);
        self
    }
}

/// Both successful and failing checks write exactly one versioned envelope, and so does
/// `spacepress build --diagnostics-file` for the compile it ran.
/// Offsets are UTF-8 bytes; lines/UTF-16 columns are one-based, ends exclusive.
pub fn envelope<'a>(diagnostics: &'a [Diag], root: &Path) -> Envelope<'a> {
    let mut groups = indexmap::IndexMap::<String, DiagnosticGroup<'a>>::new();
    let mut sites = Vec::new();
    let root_str = root.to_string_lossy();
    for diag in diagnostics {
        let mut hash = Sha256::new();
        hash.update(serde_json::to_vec(&diag.code).expect("code serializes"));
        hash.update([0]);
        hash.update(diag.message.replace(root_str.as_ref(), "<project>").as_bytes());
        let id = crate::hex(hash.finalize());
        let loc = location(diag.span, root);
        let group = groups.entry(id.clone()).or_insert_with(|| DiagnosticGroup {
            id: id.clone(),
            code: diag.code,
            message: &diag.message,
            sites: Vec::new(),
        });
        if group.sites.contains(&loc) {
            continue;
        }
        group.sites.push(loc.clone());
        sites.push(LocatedDiagnostic {
            code: diag.code,
            category: diag.code.category(),
            severity: "error",
            message: &diag.message,
            help: diag.help.as_deref(),
            location: loc,
            group: id,
        });
    }
    Envelope {
        schema: "spacepress-diagnostics",
        version: 1,
        compiler_version: env!("CARGO_PKG_VERSION"),
        ok: diagnostics.is_empty(),
        offset_encoding: "utf-8",
        position_encoding: "utf-16",
        diagnostics: sites,
        groups: groups.into_values().collect(),
        indexes: None,
    }
}

/// Closest candidate by edit distance, for "did you mean" hints.
pub fn suggest<'a>(name: &str, candidates: impl IntoIterator<Item = &'a str>) -> Option<String> {
    let mut best: Option<(usize, &str)> = None;
    let name_lower = name.to_lowercase();
    for candidate in candidates {
        let distance = edit_distance(&name_lower, &candidate.to_lowercase());
        let limit = (name.len().max(candidate.len()) / 3).max(1);
        if distance <= limit && best.is_none_or(|(d, _)| distance < d) {
            best = Some((distance, candidate));
        }
    }
    best.map(|(_, c)| c.to_string())
}

fn edit_distance(a: &str, b: &str) -> usize {
    let a: Vec<char> = a.chars().collect();
    let b: Vec<char> = b.chars().collect();
    let mut prev: Vec<usize> = (0..=b.len()).collect();
    let mut prev2: Vec<usize> = prev.clone();
    for i in 1..=a.len() {
        let mut cur = vec![i; b.len() + 1];
        for j in 1..=b.len() {
            let cost = usize::from(a[i - 1] != b[j - 1]);
            cur[j] = (prev[j] + 1).min(cur[j - 1] + 1).min(prev[j - 1] + cost);
            // Adjacent transposition ("nmae" → "name") counts as one edit.
            if i > 1 && j > 1 && a[i - 1] == b[j - 2] && a[i - 2] == b[j - 1] {
                cur[j] = cur[j].min(prev2[j - 2] + 1);
            }
        }
        prev2 = std::mem::replace(&mut prev, cur);
    }
    prev[b.len()]
}

pub fn sources(keep: impl Fn(&Path) -> bool) -> Vec<String> {
    with_registered_files(|files| {
        files
            .iter()
            .filter(|(path, _)| keep(path))
            .map(|(_, source)| source.clone())
            .collect()
    })
}

/// Runs `f` over every registered source in load order, without copying. It must not register files.
pub(crate) fn with_registered_files<R>(f: impl FnOnce(&[(PathBuf, String)]) -> R) -> R {
    FILES.with(|files| f(&files.borrow()))
}
