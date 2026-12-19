//! Fallback font metrics: a local system font resized so that text set in it before the web font
//! arrives takes the same space as text set in the web font, so the page doesn't shift on swap.
//!
//! The method and the numbers are capsize's, which Nuxt Fonts (through fontaine) and Astro's Fonts
//! API also use. The average character width is capsize's `xWidthAvg` (`@capsizecss/unpack`
//! `avgWidthForSubset`): each sample character's advance width, weighted by how often it occurs in
//! Latin text, marks skipped, rounded. The overrides are capsize's `createFontStack` /
//! fontaine's `generateFontFace`:
//!
//! ```text
//! size-adjust     = (xWidthAvg / unitsPerEm) / (fallback.xWidthAvg / fallback.unitsPerEm)
//! ascent-override = ascent / (unitsPerEm * size-adjust)
//! descent-override = |descent| / (unitsPerEm * size-adjust)
//! line-gap-override = lineGap / (unitsPerEm * size-adjust)
//! ```
//!
//! Next.js's `next/font` uses the same overrides with its own width sample. Ascent, descent and
//! line gap are the `hhea` values, as fontkit reads them.

use skrifa::instance::{LocationRef, Size};
use skrifa::raw::TableProvider;
use skrifa::{FontRef, MetadataProvider};

/// The vertical metrics and average character width of one face, in font units.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct FaceMetrics {
    pub units_per_em: u16,
    pub ascent: i16,
    pub descent: i16,
    pub line_gap: i16,
    pub x_width_avg: u32,
    /// What the face says it is (`post.isFixedPitch`, PANOSE, `OS/2.sFamilyClass`), when it says.
    pub class: Option<Generic>,
}

/// The generic family a fallback stands in for.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Generic {
    Sans,
    Serif,
    Mono,
}

/// A system font the fallback face resizes, with capsize's metrics for it
/// (`@capsizecss/metrics` `arial`, `timesNewRoman`, `courierNew`).
struct System {
    /// `local()` names: the full and PostScript names, then fonts made to the same metrics
    /// (Liberation and Croscore), which Linux and ChromeOS ship in place of the Microsoft fonts.
    local: &'static [&'static str],
    units_per_em: f64,
    x_width_avg: f64,
}

const ARIAL: System = System {
    local: &["Arial", "ArialMT", "Arimo", "Liberation Sans"],
    units_per_em: 2048.0,
    x_width_avg: 913.0,
};
const TIMES_NEW_ROMAN: System = System {
    local: &["Times New Roman", "TimesNewRomanPSMT", "Tinos", "Liberation Serif"],
    units_per_em: 2048.0,
    x_width_avg: 832.0,
};
const COURIER_NEW: System = System {
    local: &["Courier New", "CourierNewPSMT", "Cousine", "Liberation Mono"],
    units_per_em: 2048.0,
    x_width_avg: 1229.0,
};

impl Generic {
    fn system(self) -> &'static System {
        match self {
            Generic::Sans => &ARIAL,
            Generic::Serif => &TIMES_NEW_ROMAN,
            Generic::Mono => &COURIER_NEW,
        }
    }

    /// The generic family a CSS font stack ends in, if it names one.
    pub fn of_stack(stack: &str) -> Option<Generic> {
        let names: Vec<&str> = super::stack_families(stack).collect();
        names
            .into_iter()
            .rev()
            .find_map(|name| match name.to_ascii_lowercase().as_str() {
                "monospace" | "ui-monospace" => Some(Generic::Mono),
                "serif" | "ui-serif" => Some(Generic::Serif),
                "sans-serif" | "ui-sans-serif" | "system-ui" => Some(Generic::Sans),
                _ => None,
            })
    }
}

/// capsize's Latin sample (`@capsizecss/unpack` 4.0.1 `weightings.latin`): each character and how
/// often it occurs. A character the font lacks counts at its `.notdef` width, as in capsize.
const LATIN: &[(char, f64)] = &[
    ('0', 0.0053),
    ('1', 0.0023),
    ('2', 0.0026),
    ('3', 0.001),
    ('4', 0.0008),
    ('5', 0.0015),
    ('6', 0.0007),
    ('7', 0.0005),
    ('8', 0.0007),
    ('9', 0.0006),
    (',', 0.0083),
    (' ', 0.154),
    ('t', 0.0672),
    ('h', 0.0351),
    ('e', 0.0922),
    ('o', 0.0571),
    ('f', 0.017),
    ('P', 0.0023),
    ('p', 0.0163),
    ('l', 0.0304),
    ('\'', 0.0014),
    ('s', 0.0469),
    ('R', 0.0015),
    ('u', 0.0207),
    ('b', 0.0114),
    ('i', 0.0588),
    ('c', 0.0232),
    ('C', 0.0031),
    ('n', 0.0578),
    ('a', 0.0668),
    ('d', 0.0298),
    ('y', 0.0123),
    ('w', 0.011),
    ('B', 0.002),
    ('r', 0.0526),
    ('z', 0.0011),
    ('G', 0.0011),
    ('j', 0.0009),
    ('T', 0.0041),
    ('.', 0.0079),
    ('L', 0.0012),
    ('k', 0.0046),
    ('m', 0.0181),
    (']', 0.0007),
    ('J', 0.0009),
    ('F', 0.0015),
    ('v', 0.0076),
    ('g', 0.0155),
    ('A', 0.004),
    ('N', 0.0014),
    ('-', 0.0018),
    ('H', 0.0013),
    ('D', 0.0013),
    ('M', 0.0025),
    ('I', 0.0022),
    ('E', 0.0011),
    ('"', 0.0012),
    ('S', 0.0041),
    ('(', 0.001),
    (')', 0.001),
    ('x', 0.0025),
    ('W', 0.0012),
    ('Q', 0.0001),
    ('Y', 0.0003),
    ('q', 0.0008),
    ('V', 0.0005),
    ('á', 0.0001),
    ('K', 0.0007),
    ('U', 0.0016),
    ('=', 0.0007),
    ('[', 0.0021),
    ('O', 0.0009),
    ('é', 0.0001),
    ('$', 0.0002),
    (':', 0.0008),
    ('|', 0.0038),
    ('/', 0.0001),
    ('%', 0.0001),
    ('Z', 0.0002),
    (';', 0.0001),
    ('X', 0.0001),
];

/// Read one `.woff2`, `.ttf` or `.otf` face's metrics at its default instance (a variable font's
/// default axis values, as browsers lay it out before any `font-variation-settings`).
pub fn read(bytes: &[u8]) -> Result<FaceMetrics, String> {
    let decoded;
    let data = if bytes.starts_with(b"wOF2") {
        decoded = wuff::decompress_woff2(bytes).map_err(|_| "its WOFF2 data doesn't decompress".to_string())?;
        decoded.as_slice()
    } else {
        bytes
    };
    let font = FontRef::new(data).map_err(|e| format!("it isn't a single OpenType font ({e})"))?;
    let head = font.head().map_err(|e| format!("its head table doesn't read ({e})"))?;
    let hhea = font.hhea().map_err(|e| format!("its hhea table doesn't read ({e})"))?;
    let units_per_em = head.units_per_em();
    if !(16..=16384).contains(&units_per_em) {
        return Err(format!("its units per em ({units_per_em}) are out of range"));
    }
    let charmap = font.charmap();
    let glyphs = font.glyph_metrics(Size::unscaled(), LocationRef::default());
    let marks = font
        .gdef()
        .ok()
        .and_then(|gdef| gdef.glyph_class_def())
        .and_then(Result::ok);
    let mut width = 0.0;
    for &(c, weight) in LATIN {
        let glyph = charmap.map(c).unwrap_or_default();
        // GDEF glyph class 3 is a mark, which capsize leaves out.
        if marks.as_ref().is_some_and(|classes| classes.get(glyph) == 3) {
            continue;
        }
        let advance = glyphs
            .advance_width(glyph)
            .ok_or_else(|| "its glyph advances don't read".to_string())?;
        width += f64::from(advance) * weight;
    }
    let x_width_avg = width.round() as u32;
    if x_width_avg == 0 {
        return Err("its glyphs have no width".into());
    }
    Ok(FaceMetrics {
        units_per_em,
        ascent: hhea.ascender().to_i16(),
        descent: hhea.descender().to_i16(),
        line_gap: hhea.line_gap().to_i16(),
        x_width_avg,
        class: classify(&font),
    })
}

fn classify(font: &FontRef<'_>) -> Option<Generic> {
    if font.post().is_ok_and(|post| post.is_fixed_pitch() != 0) {
        return Some(Generic::Mono);
    }
    let os2 = font.os2().ok()?;
    // PANOSE for Latin text (family kind 2): proportion 9 is monospaced; serif styles 2 to 10 are
    // serifs, 11 to 15 sans serifs. Zero means the font doesn't say.
    let panose = os2.panose_10();
    if panose.first() == Some(&2) {
        match (panose.get(1), panose.get(3)) {
            (_, Some(9)) => return Some(Generic::Mono),
            (Some(2..=10), _) => return Some(Generic::Serif),
            (Some(11..=15), _) => return Some(Generic::Sans),
            _ => {}
        }
    }
    // The IBM family class: 1 to 5 and 7 are serif classes, 8 is sans serif.
    match os2.s_family_class() >> 8 {
        1..=5 | 7 => Some(Generic::Serif),
        8 => Some(Generic::Sans),
        _ => None,
    }
}

/// One `@font-face` rule: `<family> Fallback`, a local system font sized to `metrics`.
pub fn fallback_face(family: &str, metrics: &FaceMetrics, generic: Generic) -> String {
    let system = generic.system();
    let size_adjust =
        (f64::from(metrics.x_width_avg) / f64::from(metrics.units_per_em)) / (system.x_width_avg / system.units_per_em);
    let em = f64::from(metrics.units_per_em) * size_adjust;
    let src = system
        .local
        .iter()
        .map(|name| format!("local('{name}')"))
        .collect::<Vec<_>>()
        .join(",");
    format!(
        "@font-face{{font-family:'{}';src:{src};size-adjust:{};ascent-override:{};descent-override:{};line-gap-override:{}}}",
        fallback_family(family),
        percent(size_adjust),
        percent(f64::from(metrics.ascent) / em),
        percent(f64::from(metrics.descent).abs() / em),
        // Browsers drop a negative override; a negative hhea lineGap acts as none.
        percent(f64::from(metrics.line_gap.max(0)) / em),
    )
}

/// The family name of `family`'s fallback face.
pub fn fallback_family(family: &str) -> String {
    format!("{family} Fallback")
}

/// A ratio as a percentage with at most four decimals and no trailing zeros, as capsize's and
/// fontaine's `toPercentage` write it (`107.1194%`, `22.518%`, `0%`).
fn percent(ratio: f64) -> String {
    let fixed = format!("{:.4}", ratio * 100.0);
    let trimmed = fixed.trim_end_matches('0').trim_end_matches('.');
    format!("{}%", if trimmed == "-0" { "0" } else { trimmed })
}

#[cfg(test)]
mod tests {
    use super::*;

    const INTER_REGULAR: &[u8] = include_bytes!("../og-fonts/Inter-Regular.woff2");
    const INTER_BOLD: &[u8] = include_bytes!("../og-fonts/Inter-Bold.woff2");

    #[test]
    fn inter_matches_capsize_and_fontaine() {
        // `@capsizecss/unpack` 4.0.1 `fromBuffer` on these files reads
        // {"ascent":1984,"descent":-494,"lineGap":0,"unitsPerEm":2048,"xWidthAvg":978} (Regular) and
        // xWidthAvg 1008 (Bold); fontaine 1.1.1 `generateFontFace` against capsize's Arial prints
        // size-adjust 107.1194%, ascent-override 90.4365%, descent-override 22.518%, line-gap-override 0%.
        let regular = read(INTER_REGULAR).unwrap();
        assert_eq!(
            (
                regular.units_per_em,
                regular.ascent,
                regular.descent,
                regular.line_gap,
                regular.x_width_avg
            ),
            (2048, 1984, -494, 0, 978)
        );
        assert_eq!(read(INTER_BOLD).unwrap().x_width_avg, 1008);
        assert_eq!(
            fallback_face("Inter", &regular, Generic::Sans),
            "@font-face{font-family:'Inter Fallback';src:local('Arial'),local('ArialMT'),local('Arimo'),local('Liberation Sans');size-adjust:107.1194%;ascent-override:90.4365%;descent-override:22.518%;line-gap-override:0%}"
        );
        let bold = fallback_face("Inter", &read(INTER_BOLD).unwrap(), Generic::Sans);
        assert!(
            bold.contains("size-adjust:110.4053%;ascent-override:87.7449%;descent-override:21.8478%"),
            "{bold}"
        );
    }

    #[test]
    fn reads_truetype_and_variable_fonts_and_refuses_what_isnt_a_font() {
        // A variable TrueType font reads at its default instance.
        let variable = read(font_test_data::CANTARELL_VF_TRIMMED).unwrap();
        assert!(variable.units_per_em > 0 && variable.x_width_avg > 0, "{variable:?}");
        let wuff = wuff::decompress_woff2(INTER_REGULAR).unwrap();
        assert_eq!(
            read(&wuff).unwrap(),
            read(INTER_REGULAR).unwrap(),
            "WOFF2 reads like its TrueType data"
        );
        for bad in [&b"wOF2 not really"[..], b"", b"\0\x01\0\0garbage"] {
            assert!(read(bad).is_err());
        }
    }

    #[test]
    fn the_generic_family_comes_from_the_stack() {
        assert_eq!(
            Generic::of_stack("Inter, ui-sans-serif, system-ui"),
            Some(Generic::Sans)
        );
        assert_eq!(Generic::of_stack("Fraunces, Georgia, serif"), Some(Generic::Serif));
        assert_eq!(
            Generic::of_stack("'JetBrains Mono', ui-monospace, monospace"),
            Some(Generic::Mono)
        );
        assert_eq!(Generic::of_stack("'Brand'"), None);
        // Inter's PANOSE leaves the serif style open (0) and it has no family class: the stack decides.
        assert_eq!(read(INTER_REGULAR).unwrap().class, None);
    }
}
