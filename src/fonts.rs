//! Bundled web fonts for pages, the WordPress editor, sign-in screens and Open Graph cards.
//!
//! A project can bundle local `.woff2`/`.ttf`/`.otf` files (via `style.fonts.bundle` or
//! `sp/theme.json` `fontFace`), or request families from WordPress.com's font CDN
//! (`fonts-api.wp.com/css2`, fetched once at build time and cached locally). Every bundled file
//! lands in `sp/app/assets/` with a content-hashed name so the browser, WordPress and Takumi
//! share one offline-safe copy with zero runtime network requests.

#[cfg(feature = "cli")]
use crate::style::{FontBundleSpec, FontSourceSpec};

pub mod metrics;

pub const MAX_FONT_FILE_BYTES: usize = 4 * 1024 * 1024;
/// The bundle's size budget. A browser downloads only the faces a page uses, so this bounds the
/// app plugin and its upload, not page weight: three full families (text, heading, code) with nine
/// weights in roman and italic as unsubsetted TrueType files run about 21 MiB.
pub const MAX_TOTAL_FONT_BYTES: usize = 24 * 1024 * 1024;
/// What one Open Graph card render may load: the faces of the families the card names (`crate::og`
/// at build time, `SpacePress\Wp\ImageAssets::spec` per request).
pub const MAX_CARD_FONT_BYTES: usize = 8 * 1024 * 1024;
/// How many faces one card render may name; the runtime passes only the families a card uses.
pub const MAX_CARD_FACES: usize = 256;

/// A font face shipped in `sp/app/assets/` and available to CSS and Takumi.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct BundledFont {
    pub family: String,
    pub weight: Option<String>,
    pub style: String,
    pub unicode_range: Option<String>,
    /// Content-hashed filename inside `sp/app/assets/`, e.g. `font-geist-a1b2c3d4e5f6.woff2`.
    pub file: String,
    /// First 12 hex characters of the file's SHA-256 digest.
    pub hash: String,
    /// `{ preload: true }`: every app page preloads this file.
    pub preload: bool,
    /// The face's metrics, for its family's fallback face; `None` when the file doesn't parse.
    pub metrics: Option<metrics::FaceMetrics>,
}

impl BundledFont {
    /// Whether this face holds Basic Latin letters ([`covers_latin`]).
    pub fn latin(&self) -> bool {
        covers_latin(self.unicode_range.as_deref())
    }
}

/// Whether a face with this `unicode-range` holds Basic Latin letters: none, or one covering U+0061 (`a`).
pub fn covers_latin(unicode_range: Option<&str>) -> bool {
    unicode_range.is_none_or(|range| {
        range.split(',').any(|part| {
            let part = part.trim().to_ascii_uppercase();
            let Some(body) = part.strip_prefix("U+") else {
                return false;
            };
            let (lo, hi) = match body.split_once('-') {
                Some((lo, hi)) => (lo.to_string(), hi.to_string()),
                None => (body.replace('?', "0"), body.replace('?', "F")),
            };
            match (u32::from_str_radix(&lo, 16), u32::from_str_radix(&hi, 16)) {
                (Ok(lo), Ok(hi)) => (lo..=hi).contains(&0x61),
                _ => false,
            }
        })
    })
}

/// Raw bytes for one resolved font face before emission into `schema.assets`.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ResolvedFontFace {
    pub family: String,
    pub weight: Option<String>,
    pub style: String,
    pub unicode_range: Option<String>,
    pub ext: String,
    pub bytes: Vec<u8>,
    pub preload: bool,
}

/// The faces the Open Graph renderer may load (`imageFonts`): it reads no `unicode-range`, so where
/// one splits a family's weight and style into subsets, only the Basic Latin subset.
pub fn card_candidates(fonts: &[BundledFont]) -> impl Iterator<Item = &BundledFont> {
    fonts.iter().filter(|font| {
        font.latin()
            || !fonts.iter().any(|other| {
                other.family == font.family && other.weight == font.weight && other.style == font.style && other.latin()
            })
    })
}

/// The family names a CSS `font-family` value lists, unquoted.
pub fn stack_families(stack: &str) -> impl Iterator<Item = &str> {
    split_stack(stack)
        .into_iter()
        .map(|name| name.trim().trim_matches(['"', '\'']).trim())
        .filter(|name| !name.is_empty())
}

/// A `font-family` value split at the commas outside quotes, each part as written.
fn split_stack(stack: &str) -> Vec<&str> {
    let mut parts = Vec::new();
    let (mut start, mut quote) = (0, None);
    for (i, c) in stack.char_indices() {
        match (quote, c) {
            (None, '"' | '\'') => quote = Some(c),
            (Some(q), c) if c == q => quote = None,
            (None, ',') => {
                parts.push(&stack[start..i]);
                start = i + 1;
            }
            _ => {}
        }
    }
    parts.push(&stack[start..]);
    parts
}

/// `stack` with `'<Family> Fallback'` right after each family in `fallbacks`; unchanged otherwise.
pub fn with_fallbacks(stack: &str, fallbacks: &[String]) -> String {
    let names = split_stack(stack);
    let mut out: Vec<String> = Vec::with_capacity(names.len());
    for (i, name) in names.iter().enumerate() {
        out.push((*name).to_string());
        let unquoted = name.trim().trim_matches(['"', '\'']).trim();
        let Some(family) = fallbacks.iter().find(|f| f.eq_ignore_ascii_case(unquoted)) else {
            continue;
        };
        let fallback = metrics::fallback_family(family);
        let next = names.get(i + 1).map(|n| n.trim().trim_matches(['"', '\'']).trim());
        if !next.is_some_and(|n| n.eq_ignore_ascii_case(&fallback)) {
            out.push(format!(" '{fallback}'"));
        }
    }
    out.join(",")
}

/// The `@font-face` rule of the fallback face ([`metrics::fallback_face`]) of each bundled family a
/// `style` stack names (the stacks [`with_fallbacks`] rewrites; a family only `sp/theme.json` uses
/// gets none, since nothing would name it). Measured on the family's regular face (normal style,
/// the weight nearest 400), standing in for the generic family that ends the stack, else the one
/// its tables declare, else sans.
pub fn fallback_faces(fonts: &[BundledFont], style: Option<&crate::style::Resolved>) -> Vec<(String, String)> {
    let mut out: Vec<(String, String)> = Vec::new();
    for font in fonts {
        // A bundled family that already has the fallback's name keeps it to itself.
        let taken = fonts
            .iter()
            .any(|f| f.family.eq_ignore_ascii_case(&metrics::fallback_family(&font.family)));
        if taken || out.iter().any(|(family, _)| family == &font.family) {
            continue;
        }
        let distance = |f: &BundledFont| -> (bool, u32) {
            let weights: Vec<u32> = f
                .weight
                .as_deref()
                .unwrap_or("400")
                .split_whitespace()
                .filter_map(|w| w.parse().ok())
                .collect();
            let lo = weights.iter().copied().min().unwrap_or(400);
            let hi = weights.iter().copied().max().unwrap_or(400);
            let off = if (lo..=hi).contains(&400) {
                0
            } else {
                lo.abs_diff(400).min(hi.abs_diff(400))
            };
            (f.style != "normal", off)
        };
        let Some((face, metrics)) = fonts
            .iter()
            .filter(|f| f.family == font.family && f.latin())
            .filter_map(|f| f.metrics.as_ref().map(|m| (f, m)))
            .min_by_key(|(f, _)| distance(f))
        else {
            continue;
        };
        let Some(stack) = style.and_then(|style| {
            [&style.sans, &style.heading, &style.mono]
                .into_iter()
                .find(|stack| stack_families(stack).any(|f| f.eq_ignore_ascii_case(&face.family)))
        }) else {
            continue;
        };
        let generic = metrics::Generic::of_stack(stack)
            .or(metrics.class)
            .unwrap_or(metrics::Generic::Sans);
        out.push((
            face.family.clone(),
            metrics::fallback_face(&face.family, metrics, generic),
        ));
    }
    out
}

/// One `@font-face` block parsed from `fonts-api.wp.com/css2`.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ParsedWpComFace {
    pub family: String,
    pub weight: Option<String>,
    pub style: String,
    pub unicode_range: Option<String>,
    pub url: String,
}

/// Whether `ext` (lowercased, without leading dot) is a font format Takumi and browsers both decode.
pub fn is_supported_ext(ext: &str) -> bool {
    matches!(ext, "woff2" | "ttf" | "otf")
}

/// Format label for CSS `@font-face` `format('...')`.
pub fn css_format(file: &str) -> &'static str {
    match file.rsplit_once('.').map(|(_, e)| e.to_ascii_lowercase()).as_deref() {
        Some("woff2") => "woff2",
        Some("otf") => "opentype",
        _ => "truetype",
    }
}

/// Build the WordPress.com CSS2 stylesheet URL for one family and style.
pub fn wpcom_css2_url(family: &str, weights: &[u16], style: &str) -> String {
    let encoded = family.replace(' ', "+");
    let mut sorted = weights.to_vec();
    sorted.sort_unstable();
    sorted.dedup();
    if sorted.is_empty() {
        sorted = vec![400, 600, 700];
    }
    if style == "italic" {
        let axis = sorted.iter().map(|w| format!("1,{w}")).collect::<Vec<_>>().join(";");
        format!("https://fonts-api.wp.com/css2?family={encoded}:ital,wght@{axis}&display=swap")
    } else {
        let axis = sorted.iter().map(u16::to_string).collect::<Vec<_>>().join(";");
        format!("https://fonts-api.wp.com/css2?family={encoded}:wght@{axis}&display=swap")
    }
}

/// Parse `@font-face` blocks from `fonts-api.wp.com/css2`, retaining `latin` and `latin-ext`
/// subsets (or all blocks when no subset comments exist) and only `https://fonts.wp.com/` `.woff2`
/// URLs. Variable fonts that repeat one URL across weights are collapsed into one face with the
/// combined weight range.
pub fn parse_wpcom_css2(css: &str) -> Vec<ParsedWpComFace> {
    let mut out: Vec<ParsedWpComFace> = Vec::new();
    let mut rest = css;
    while let Some(idx) = rest.find("@font-face") {
        let before = &rest[..idx];
        let mut subset: Option<String> = None;
        if let Some(comment_start) = before.rfind("/*")
            && let Some(comment_end) = before[comment_start + 2..].find("*/")
        {
            let tag = before[comment_start + 2..comment_start + 2 + comment_end].trim();
            if !tag.is_empty()
                && tag.len() <= 32
                && tag
                    .bytes()
                    .all(|b| b.is_ascii_lowercase() || b.is_ascii_digit() || b == b'-')
            {
                subset = Some(tag.to_string());
            }
        }
        let after = &rest[idx + "@font-face".len()..];
        let Some(open) = after.find('{') else { break };
        let body_start = open + 1;
        let Some(close) = after[body_start..].find('}') else {
            break;
        };
        let block = &after[body_start..body_start + close];
        rest = &after[body_start + close + 1..];

        // Keep Latin subsets when subset comments are present so bundled apps stay compact.
        if let Some(sub) = &subset
            && !matches!(sub.as_str(), "latin" | "latin-ext")
        {
            continue;
        }
        let mut family = None;
        let mut style = "normal".to_string();
        let mut weight = None;
        let mut unicode_range = None;
        let mut url = None;
        for decl in block.split(';') {
            let Some((k, v)) = decl.split_once(':') else { continue };
            let key = k.trim().to_ascii_lowercase();
            let val = v.trim();
            match key.as_str() {
                "font-family" => family = Some(val.trim_matches(['\'', '"']).to_string()),
                "font-style" => style = val.to_string(),
                "font-weight" => weight = Some(val.to_string()),
                "unicode-range" => unicode_range = Some(val.to_string()),
                "src" => {
                    if let Some(u_start) = val.find("url(") {
                        let u_rest = &val[u_start + 4..];
                        if let Some(u_end) = u_rest.find(')') {
                            let candidate = u_rest[..u_end].trim().trim_matches(['\'', '"']);
                            if candidate.starts_with("https://fonts.wp.com/") && candidate.ends_with(".woff2") {
                                url = Some(candidate.to_string());
                            }
                        }
                    }
                }
                _ => {}
            }
        }
        let (Some(family), Some(url)) = (family, url) else {
            continue;
        };
        if let Some(existing) = out.iter_mut().find(|f| f.url == url && f.style == style) {
            if let (Some(a), Some(b)) = (&existing.weight, &weight)
                && a != b
            {
                existing.weight = Some(merge_weight_range(a, b));
            }
            continue;
        }
        out.push(ParsedWpComFace {
            family,
            weight,
            style,
            unicode_range,
            url,
        });
    }
    out
}

fn merge_weight_range(a: &str, b: &str) -> String {
    let parse_bounds = |s: &str| -> Option<(u16, u16)> {
        let mut nums = s.split_whitespace().filter_map(|p| p.parse::<u16>().ok());
        let first = nums.next()?;
        let second = nums.next().unwrap_or(first);
        Some((first.min(second), first.max(second)))
    };
    match (parse_bounds(a), parse_bounds(b)) {
        (Some((a1, a2)), Some((b1, b2))) => {
            let lo = a1.min(b1);
            let hi = a2.max(b2);
            if lo == hi { lo.to_string() } else { format!("{lo} {hi}") }
        }
        _ => a.to_string(),
    }
}

/// Content-hashed filename inside `sp/app/assets/` for one font face.
pub fn asset_filename(family: &str, bytes: &[u8], ext: &str) -> (String, String) {
    use sha2::{Digest, Sha256};
    let hash = crate::hex(&Sha256::digest(bytes)[..6]);
    let slug: String = family
        .chars()
        .map(|c| {
            if c.is_ascii_alphanumeric() {
                c.to_ascii_lowercase()
            } else {
                '-'
            }
        })
        .collect::<String>()
        .split('-')
        .filter(|s| !s.is_empty())
        .collect::<Vec<_>>()
        .join("-");
    let stem = if slug.is_empty() { "font".to_string() } else { slug };
    (format!("font-{stem}-{hash}.{ext}"), hash)
}

/// Fetch WordPress.com font faces at build time, caching CSS and `.woff2` files locally by URL hash.
#[cfg(feature = "cli")]
pub fn fetch_wpcom_fonts(specs: &[FontBundleSpec]) -> Result<Vec<ResolvedFontFace>, String> {
    let wpcom: Vec<&FontBundleSpec> = specs
        .iter()
        .filter(|s| matches!(s.source, FontSourceSpec::WpCom { .. }))
        .collect();
    if wpcom.is_empty() {
        return Ok(Vec::new());
    }
    let cache_dir = font_cache_dir();
    let agent: ureq::Agent = ureq::Agent::config_builder()
        .timeout_global(Some(std::time::Duration::from_secs(20)))
        .max_redirects(0)
        .build()
        .into();
    let mut faces = Vec::new();
    let mut total_bytes = 0usize;
    for spec in wpcom {
        let FontSourceSpec::WpCom { weights } = &spec.source else {
            continue;
        };
        let css_url = wpcom_css2_url(&spec.family, weights, &spec.style);
        let css_bytes = fetch_cached(&agent, &cache_dir, &css_url, "css", 256 * 1024)?;
        let css = String::from_utf8(css_bytes)
            .map_err(|_| format!("invalid UTF-8 in WordPress.com font stylesheet for `{}`", spec.family))?;
        let parsed = parse_wpcom_css2(&css);
        if parsed.is_empty() {
            return Err(format!(
                "WordPress.com font CDN returned no WOFF2 faces for `{}`",
                spec.family
            ));
        }
        for face in parsed {
            let bytes = fetch_cached(&agent, &cache_dir, &face.url, "woff2", MAX_FONT_FILE_BYTES)?;
            total_bytes += bytes.len();
            if total_bytes > MAX_TOTAL_FONT_BYTES {
                return Err(format!(
                    "bundled fonts exceed the {} MiB budget; bundle WOFF2 files, fewer weights, or a variable font",
                    MAX_TOTAL_FONT_BYTES / (1024 * 1024)
                ));
            }
            // A preload skips `unicode-range`: of a family split into subsets, preload Basic Latin.
            let preload = spec.preload && covers_latin(face.unicode_range.as_deref());
            faces.push(ResolvedFontFace {
                family: spec.family.clone(),
                weight: face.weight,
                style: face.style,
                unicode_range: face.unicode_range,
                ext: "woff2".into(),
                bytes,
                preload,
            });
        }
    }
    Ok(faces)
}

#[cfg(feature = "cli")]
fn font_cache_dir() -> std::path::PathBuf {
    if let Ok(dir) = std::env::var("SP_FONT_CACHE_DIR")
        && !dir.trim().is_empty()
    {
        return std::path::PathBuf::from(dir);
    }
    if let Ok(xdg) = std::env::var("XDG_CACHE_HOME")
        && !xdg.trim().is_empty()
    {
        return std::path::PathBuf::from(xdg).join("spacepress/fonts");
    }
    if let Ok(home) = std::env::var("HOME")
        && !home.trim().is_empty()
    {
        return std::path::PathBuf::from(home).join(".cache/spacepress/fonts");
    }
    std::env::temp_dir().join("spacepress-fonts")
}

#[cfg(feature = "cli")]
fn fetch_cached(
    agent: &ureq::Agent,
    cache_dir: &std::path::Path,
    url: &str,
    ext: &str,
    max_bytes: usize,
) -> Result<Vec<u8>, String> {
    use sha2::{Digest, Sha256};
    use std::io::Read as _;
    let key = crate::hex(&Sha256::digest(url.as_bytes())[..16]);
    let cached = cache_dir.join(format!("{key}.{ext}"));
    if let Ok(bytes) = std::fs::read(&cached)
        && !bytes.is_empty()
        && bytes.len() <= max_bytes
    {
        return Ok(bytes);
    }
    let response = agent
        .get(url)
        .header(
            "User-Agent",
            "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        .call()
        .map_err(|e| format!("failed to fetch font from {url}: {e}"))?;
    let mut bytes = Vec::new();
    response
        .into_body()
        .into_reader()
        .take((max_bytes as u64) + 1)
        .read_to_end(&mut bytes)
        .map_err(|e| format!("failed to read font from {url}: {e}"))?;
    if bytes.is_empty() || bytes.len() > max_bytes {
        return Err(format!("font download from {url} was empty or exceeded size limit"));
    }
    if ext == "woff2" && !bytes.starts_with(b"wOF2") {
        return Err(format!("font download from {url} is not a valid WOFF2 file"));
    }
    if std::fs::create_dir_all(cache_dir).is_ok() {
        use std::io::Write as _;
        use std::sync::atomic::{AtomicU64, Ordering};
        static TMP_SEQ: AtomicU64 = AtomicU64::new(0);
        let seq = TMP_SEQ.fetch_add(1, Ordering::Relaxed);
        let tmp = cache_dir.join(format!("{key}.{ext}.tmp.{}.{seq}", std::process::id()));
        if let Ok(mut file) = std::fs::OpenOptions::new().write(true).create_new(true).open(&tmp) {
            if file.write_all(&bytes).is_ok() {
                let _ = std::fs::rename(&tmp, &cached);
            }
            let _ = std::fs::remove_file(&tmp);
        }
    }
    Ok(bytes)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn face(family: &str, weight: &str, range: Option<&str>, file: &str) -> BundledFont {
        BundledFont {
            family: family.into(),
            weight: Some(weight.into()),
            style: "normal".into(),
            unicode_range: range.map(Into::into),
            file: file.into(),
            hash: String::new(),
            preload: false,
            metrics: metrics::read(include_bytes!("og-fonts/Inter-Regular.woff2")).ok(),
        }
    }

    #[test]
    fn fallbacks_follow_their_family_in_each_stack() {
        let fallbacks = vec!["Inter".to_string(), "JetBrains Mono".to_string()];
        assert_eq!(
            with_fallbacks("Inter, ui-sans-serif, system-ui, sans-serif", &fallbacks),
            "Inter, 'Inter Fallback', ui-sans-serif, system-ui, sans-serif"
        );
        assert_eq!(
            with_fallbacks("\"JetBrains Mono\", ui-monospace, monospace", &fallbacks),
            "\"JetBrains Mono\", 'JetBrains Mono Fallback', ui-monospace, monospace"
        );
        // A stack that names no bundled family, or already has the fallback, is unchanged.
        for stack in ["Georgia, serif", "Inter, 'Inter Fallback', sans-serif"] {
            assert_eq!(with_fallbacks(stack, &fallbacks), stack);
        }
        assert_eq!(
            with_fallbacks("ui-monospace, monospace", &[]),
            "ui-monospace, monospace"
        );
        // A comma inside a quoted name is part of the name.
        assert_eq!(
            with_fallbacks("\"Inter, Other\", Inter, sans-serif", &fallbacks),
            "\"Inter, Other\", Inter, 'Inter Fallback', sans-serif"
        );
    }

    #[test]
    fn each_family_gets_one_fallback_sized_from_its_regular_latin_face() {
        let mut bold = face("Brand", "700", None, "bold.woff2");
        bold.metrics = metrics::read(include_bytes!("og-fonts/Inter-Bold.woff2")).ok();
        let fonts = [
            bold,
            face("Brand", "400", Some("U+0400-045F"), "cyrillic.woff2"),
            face("Brand", "400", Some("U+0000-00FF, U+0131"), "latin.woff2"),
            face("Code", "400", None, "code.woff2"),
            BundledFont {
                metrics: None,
                ..face("Broken", "400", None, "broken.woff2")
            },
            face("Logo", "400", None, "logo.woff2"),
            face("Logo Fallback", "400", None, "logo-fallback.woff2"),
            face("Unused", "400", None, "unused.woff2"),
        ];
        let style = crate::style::Config::from_json(&serde_json::json!({
            "fonts": {
                "sans": "Brand, sans-serif",
                "heading": "Logo, 'Logo Fallback', Broken, serif",
                "mono": "Code, ui-monospace, monospace"
            }
        }))
        .unwrap()
        .resolve();
        let rules = fallback_faces(&fonts, Some(&style));
        let families: Vec<&str> = rules.iter().map(|(f, _)| f.as_str()).collect();
        assert_eq!(
            families,
            ["Brand", "Code", "Logo Fallback"],
            "a face that doesn't parse gets no fallback, a bundled `Logo Fallback` keeps its name, and a family no stack names gets none"
        );
        // Sized from Regular (978), not Bold (1008), against Arial.
        assert!(
            rules[0].1.contains("local('Arial')") && rules[0].1.contains("size-adjust:107.1194%"),
            "{}",
            rules[0].1
        );
        // Its stack ends in a monospace family: Courier New.
        assert!(
            rules[1]
                .1
                .starts_with("@font-face{font-family:'Code Fallback';src:local('Courier New')"),
            "{}",
            rules[1].1
        );
    }

    #[test]
    fn cards_get_the_latin_subset_of_a_split_family() {
        let fonts = [
            face("Brand", "400", Some("U+0400-045F"), "cyrillic.woff2"),
            face("Brand", "400", Some("U+0000-00FF"), "latin.woff2"),
            face("Brand", "700", Some("U+0100-024F"), "extended-only.woff2"),
            face("Code", "400", None, "code.woff2"),
        ];
        let files: Vec<&str> = card_candidates(&fonts).map(|f| f.file.as_str()).collect();
        assert_eq!(files, ["latin.woff2", "extended-only.woff2", "code.woff2"]);
        for (range, latin) in [
            (None, true),
            (Some("U+0000-00FF, U+0131"), true),
            (Some("U+0020-007F"), true),
            (Some("U+00??"), true),
            (Some("U+0100-024F, U+1E00-1EFF"), false),
            (Some("U+0400-045F"), false),
        ] {
            assert_eq!(covers_latin(range), latin, "{range:?}");
        }
    }

    #[test]
    fn parses_wpcom_css2_and_deduplicates_variable_fonts() {
        let css = r#"
/* cyrillic */
@font-face {
  font-family: 'Geist';
  font-style: normal;
  font-weight: 400;
  src: url(https://fonts.wp.com/s/geist/v5/cyr.woff2) format('woff2');
  unicode-range: U+0400-045F;
}
/* latin */
@font-face {
  font-family: 'Geist';
  font-style: normal;
  font-weight: 400;
  src: url(https://fonts.wp.com/s/geist/v5/latin.woff2) format('woff2');
  unicode-range: U+0000-00FF;
}
/* latin */
@font-face {
  font-family: 'Geist';
  font-style: normal;
  font-weight: 700;
  src: url(https://fonts.wp.com/s/geist/v5/latin.woff2) format('woff2');
  unicode-range: U+0000-00FF;
}
/* latin */
@font-face {
  font-family: 'Untrusted';
  font-style: normal;
  font-weight: 400;
  src: url(https://evil.example/bad.woff2) format('woff2');
}
"#;
        let faces = parse_wpcom_css2(css);
        assert_eq!(faces.len(), 1);
        assert_eq!(faces[0].family, "Geist");
        assert_eq!(faces[0].weight.as_deref(), Some("400 700"));
        assert_eq!(faces[0].url, "https://fonts.wp.com/s/geist/v5/latin.woff2");
    }

    #[test]
    fn builds_wpcom_css2_urls_for_normal_and_italic() {
        assert_eq!(
            wpcom_css2_url("Space Grotesk", &[700, 400, 700], "normal"),
            "https://fonts-api.wp.com/css2?family=Space+Grotesk:wght@400;700&display=swap"
        );
        assert_eq!(
            wpcom_css2_url("Geist", &[400, 600], "italic"),
            "https://fonts-api.wp.com/css2?family=Geist:ital,wght@1,400;1,600&display=swap"
        );
    }

    #[test]
    fn parse_wpcom_css2_ignores_header_comments_and_resets_subset_per_block() {
        let css = r#"
/* WordPress.com Fonts API stylesheet */
@font-face {
  font-family: 'Brand';
  font-style: normal;
  font-weight: 400;
  src: url(https://fonts.wp.com/s/brand/v1/all.woff2) format('woff2');
}
/* cyrillic */
@font-face {
  font-family: 'Brand';
  font-style: normal;
  font-weight: 400;
  src: url(https://fonts.wp.com/s/brand/v1/cyr.woff2) format('woff2');
}
@font-face {
  font-family: 'Brand';
  font-style: normal;
  font-weight: 700;
  src: url(https://fonts.wp.com/s/brand/v1/bold.woff2) format('woff2');
}
"#;
        let faces = parse_wpcom_css2(css);
        assert_eq!(faces.len(), 2);
        assert_eq!(faces[0].url, "https://fonts.wp.com/s/brand/v1/all.woff2");
        assert_eq!(faces[1].url, "https://fonts.wp.com/s/brand/v1/bold.woff2");
    }
}
