//! Bundled web fonts for pages, the WordPress editor, sign-in screens and Open Graph cards.
//!
//! A project can bundle local `.woff2`/`.ttf`/`.otf` files (via `style.fonts.bundle` or
//! `sp/theme.json` `fontFace`), or request families from WordPress.com's font CDN
//! (`fonts-api.wp.com/css2`, fetched once at build time and cached locally). Every bundled file
//! lands in `sp/app/assets/` with a content-hashed name so the browser, WordPress and Takumi
//! share one offline-safe copy with zero runtime network requests.

#[cfg(feature = "cli")]
use crate::style::{FontBundleSpec, FontSourceSpec};

pub const MAX_BUNDLED_FACES: usize = 16;
pub const MAX_FONT_FILE_BYTES: usize = 4 * 1024 * 1024;
pub const MAX_TOTAL_FONT_BYTES: usize = 8 * 1024 * 1024;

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
            if faces.len() >= MAX_BUNDLED_FACES {
                return Err(format!(
                    "bundled fonts exceed the limit of {MAX_BUNDLED_FACES} font faces"
                ));
            }
            let bytes = fetch_cached(&agent, &cache_dir, &face.url, "woff2", MAX_FONT_FILE_BYTES)?;
            total_bytes += bytes.len();
            if total_bytes > MAX_TOTAL_FONT_BYTES {
                return Err(format!(
                    "bundled fonts exceed the {} MiB total budget",
                    MAX_TOTAL_FONT_BYTES / (1024 * 1024)
                ));
            }
            faces.push(ResolvedFontFace {
                family: spec.family.clone(),
                weight: face.weight,
                style: face.style,
                unicode_range: face.unicode_range,
                ext: "woff2".into(),
                bytes,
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
