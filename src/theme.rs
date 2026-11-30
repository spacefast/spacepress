//! The project's styles as WordPress holds them (docs/decisions/2026-11-15-styles-from-wordpress.md).
//!
//! `sp/theme.json` is a theme.json document the project commits: written by hand, or by
//! `spacepress styles pull` from what was designed in a site's Styles screen. The build ships it in the
//! app plugin (`sp/app/theme.json`), where the runtime merges it over the active theme's
//! theme.json, below the site owner's Global Styles (`SpacePress\Wp\ThemeStyles`).
//!
//! The build always writes `sp/_generated/theme.css`: Tailwind v4 `@theme` tokens for the
//! active theme's semantic roles and the presets the build knows (`spacepress-default`, with
//! the project's file over it). Their values are the `--sp--*` runtime aliases and the
//! `--wp--preset--*` variables WordPress prints on every page. A
//! Tailwind utility such as `bg-primary` then reads the site's current color, including the
//! owner's edits. SpacePress itself runs no Tailwind: the project runs Tailwind's CLI (docs/pages.md).

use serde_json::Value;

/// The committed file, beside `spacepress.config.ts`.
pub const FILE: &str = "sp/theme.json";
/// The generated token sheet.
pub const TOKENS: &str = "sp/_generated/theme.css";
/// Where the app plugin carries the file, below its root.
pub const SHIPPED: &str = "sp/app/theme.json";

/// SpacePress's minimal block theme, which renders when no installed theme is active (`Hardening::blockTheme`).
const DEFAULT_THEME: &str = include_str!("../runtime/SpacePress/theme/spacepress-default/theme.json");

/// The keys `sp/theme.json` may hold. Templates, template parts and patterns are a theme's files,
/// not styles; a project that wants them ships a theme.
const KEYS: &[&str] = &["$schema", "version", "title", "description", "settings", "styles"];

/// One preset kind: its path under `settings`, the key holding its value, WordPress's variable
/// name and the Tailwind v4 theme namespace it maps to.
struct Preset {
    path: [&'static str; 2],
    wp: &'static str,
    /// The token's name before the slug: Tailwind's namespace, and for spacing a `wp-` so WordPress's
    /// numeric slugs (`20`…`80`) don't replace Tailwind's own `p-4`-style scale.
    tailwind: &'static str,
}

/// In the order WordPress lists them (`WP_Theme_JSON::PRESETS_METADATA`), the kinds Tailwind v4 has a
/// namespace for. Gradients, duotone, aspect ratios and dimensions have none and are left out.
const PRESETS: &[Preset] = &[
    Preset {
        path: ["color", "palette"],
        wp: "color",
        tailwind: "color",
    },
    Preset {
        path: ["typography", "fontSizes"],
        wp: "font-size",
        tailwind: "text",
    },
    Preset {
        path: ["typography", "fontFamilies"],
        wp: "font-family",
        tailwind: "font",
    },
    Preset {
        path: ["spacing", "spacingSizes"],
        wp: "spacing",
        tailwind: "spacing-wp",
    },
    Preset {
        path: ["shadow", "presets"],
        wp: "shadow",
        tailwind: "shadow",
    },
    Preset {
        path: ["border", "radiusSizes"],
        wp: "border-radius",
        tailwind: "radius",
    },
];

/// Stable roles of the active theme, resolved by WordPress at request time, not baked into a build.
const RUNTIME_TOKENS: &[(&str, &str)] = &[
    ("color-wp-background", "color--background"),
    ("color-wp-foreground", "color--foreground"),
    ("color-wp-link", "color--link"),
    ("font-wp-body", "font-family--body"),
    ("text-wp-body", "font-size--body"),
    ("leading-wp-body", "line-height--body"),
    ("spacing-wp-block", "spacing--block"),
    ("spacing-wp-page", "spacing--page"),
    ("container-wp-content", "width--content"),
    ("container-wp-wide", "width--wide"),
];

/// Checks `sp/theme.json`'s text: a theme.json object with only settings and styles.
pub fn parse(text: &str) -> Result<Value, String> {
    let value: Value = serde_json::from_str(text).map_err(|e| format!("{FILE} isn't valid JSON: {e}"))?;
    let Some(object) = value.as_object() else {
        return Err(format!("{FILE} must be a theme.json object"));
    };
    if !object.get("version").is_some_and(Value::is_u64) {
        return Err(format!("{FILE} needs a theme.json \"version\" (3)"));
    }
    if let Some(key) = object.keys().find(|k| !KEYS.contains(&k.as_str())) {
        return Err(format!(
            "{FILE} holds \"{key}\"; it carries settings and styles only (templates, parts and patterns belong to a theme)"
        ));
    }
    for key in ["settings", "styles"] {
        if object.get(key).is_some_and(|v| !v.is_object()) {
            return Err(format!("{FILE}: \"{key}\" must be an object"));
        }
    }
    Ok(value)
}

/// A preset slug as WordPress names its variable (`_wp_to_kebab_case`): words are runs of
/// lowercase letters (after at most one capital), capitals, or digits, joined by `-`. `xLarge` is
/// `x-large`, `2xl` is `2-xl`. Characters outside ASCII letters and digits only separate words.
pub fn kebab(slug: &str) -> String {
    let chars: Vec<char> = slug.chars().collect();
    let mut words: Vec<String> = Vec::new();
    let mut i = 0;
    while i < chars.len() {
        let c = chars[i];
        if c.is_ascii_digit() {
            let start = i;
            while i < chars.len() && chars[i].is_ascii_digit() {
                i += 1;
            }
            words.push(chars[start..i].iter().collect());
        } else if c.is_ascii_uppercase() {
            let start = i;
            while i < chars.len() && chars[i].is_ascii_uppercase() {
                i += 1;
            }
            // `XMLHttp`: the last capital starts the next word when lowercase follows it.
            if i < chars.len() && chars[i].is_ascii_lowercase() && i - start > 1 {
                i -= 1;
                words.push(chars[start..i].iter().collect());
                continue;
            }
            while i < chars.len() && chars[i].is_ascii_lowercase() {
                i += 1;
            }
            words.push(chars[start..i].iter().collect());
        } else if c.is_ascii_lowercase() {
            let start = i;
            while i < chars.len() && chars[i].is_ascii_lowercase() {
                i += 1;
            }
            words.push(chars[start..i].iter().collect());
        } else {
            i += 1;
        }
    }
    words.join("-").to_ascii_lowercase()
}

/// The presets of one kind the theme layer holds: the project's list replaces the default theme's
/// list, as WordPress merges one origin's presets (`WP_Theme_JSON::merge`).
fn presets<'a>(project: Option<&'a Value>, default: &'a Value, preset: &Preset) -> Vec<&'a Value> {
    let at = |doc: &'a Value| -> Option<&'a Vec<Value>> { doc["settings"][preset.path[0]][preset.path[1]].as_array() };
    project
        .and_then(at)
        .or_else(|| at(default))
        .map(|list| list.iter().collect())
        .unwrap_or_default()
}

/// `sp/_generated/theme.css` for the theme.json the app ships (parsed by [`parse`]). With
/// `defineConfig({ theme })` it also maps the semantic variables (`--primary`, `--radius`, …) to
/// Tailwind utilities (`bg-primary`, `rounded-lg`, `font-heading`) and carries the runtime sheet.
pub fn tokens(project: &Value, theme: Option<&Resolved>) -> String {
    let default: Value = serde_json::from_str(DEFAULT_THEME).expect("spacepress-default's theme.json is JSON");
    let mut out = [
        "/* Generated by `spacepress build`: active-theme roles and project preset names. Do not edit.",
        " * Tailwind v4 theme tokens whose values are the variables WordPress prints on every page, so a",
        " * utility such as `bg-<color>` follows the site's Global Styles. In the stylesheet Tailwind's CLI reads:",
        " *   @import \"tailwindcss/theme.css\" layer(theme);",
        " *   @import \"./sp/_generated/theme.css\";",
        " *   @import \"tailwindcss/utilities.css\";",
        " * Without Tailwind, write the WordPress variables themselves: var(--wp--preset--color--<slug>). */",
        "@theme inline {",
        "",
    ]
    .join("\n");
    for (name, property) in RUNTIME_TOKENS {
        out.push_str(&format!("  --{name}: var(--sp--{property});\n"));
    }
    for preset in PRESETS {
        let mut seen = std::collections::BTreeSet::new();
        for item in presets(Some(project), &default, preset) {
            let Some(slug) = item["slug"].as_str().map(kebab).filter(|s| !s.is_empty()) else {
                continue;
            };
            // Two slugs with one variable name: WordPress prints the later; one token is enough.
            let name = format!("{}-{slug}", preset.tailwind);
            if seen.insert(slug.clone()) && !RUNTIME_TOKENS.iter().any(|(token, _)| *token == name) {
                out.push_str(&format!(
                    "  --{}-{slug}: var(--wp--preset--{}--{slug});\n",
                    preset.tailwind, preset.wp
                ));
            }
        }
    }
    if let Some(theme) = theme {
        let mut names: Vec<&str> = COLOR_TOKENS.to_vec();
        names.extend(
            theme
                .base_colors()
                .keys()
                .map(String::as_str)
                .filter(|k| !COLOR_TOKENS.contains(k)),
        );
        for name in names {
            // A palette color of the same slug is already `--color-<slug>`: the semantic one names it too.
            if !out.contains(&format!("  --color-{name}:")) {
                out.push_str(&format!("  --color-{name}: var(--{name});\n"));
            }
        }
        for (slug, _) in radius_sizes(&theme.radius) {
            if !out.contains(&format!("  --radius-{slug}:")) {
                out.push_str(&format!(
                    "  --radius-{slug}: var(--wp--preset--border-radius--{slug});\n"
                ));
            }
        }
        for name in ["sans", "heading", "mono"] {
            if !out.contains(&format!("  --font-{name}:")) {
                out.push_str(&format!("  --font-{name}: var(--font-{name});\n"));
            }
        }
    }
    out.push_str("}\n");
    if let Some(theme) = theme {
        // The same variables the app plugin inlines, for a stylesheet that runs outside WordPress.
        out.push_str("\n/* defineConfig({ theme }): the semantic variables over WordPress's presets. */\n");
        out.push_str(&theme.runtime_css());
    }
    out
}

// ---------------------------------------------------------------------------------------------
// `defineConfig({ theme })`: a preset and a few overrides, compiled into a theme.json the app
// plugin ships below the project's `sp/theme.json` (WordPress Global Styles, so the public site and the block editor canvas share one
// palette, type, and radius), the semantic CSS variables WordPress prints with it, and a standalone
// token sheet a host can load to style its own UI to match the Space.
// ---------------------------------------------------------------------------------------------

/// The generated theme.json in the app plugin, with the project's file merged over it ([`combine`]);
/// the runtime applies it in place of [`SHIPPED`], which `spacepress styles pull` still starts from.
pub const PRESET_SHIPPED: &str = "sp/app/theme-preset.json";
/// The app plugin's runtime sheet: semantic aliases over WordPress's preset variables and the dark
/// overrides, inlined on the site and in the editor canvas (`SpacePress\Wp\ThemeStyles`).
pub const RUNTIME_SHIPPED: &str = "sp/app/theme.css";
/// The host token sheet in the project and in the app plugin: build-time values, no WordPress variables.
pub const HOST_TOKENS: &str = "sp/_generated/theme-tokens.css";
pub const HOST_SHIPPED: &str = "sp/app/theme-tokens.css";

/// The presets `theme.preset` names.
pub const PRESET_NAMES: &[&str] = &[
    "default", "slate", "zinc", "stone", "indigo", "emerald", "amber", "rose",
];

/// The semantic color roles, in the order the palette lists them.
pub const COLOR_TOKENS: &[&str] = &[
    "background",
    "foreground",
    "card",
    "card-foreground",
    "popover",
    "popover-foreground",
    "primary",
    "primary-foreground",
    "secondary",
    "secondary-foreground",
    "muted",
    "muted-foreground",
    "accent",
    "accent-foreground",
    "destructive",
    "destructive-foreground",
    "border",
    "input",
    "ring",
];

const RADIUS_DEFAULT: &str = "0.625rem";
const SANS_DEFAULT: &str = "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", sans-serif";
const MONO_DEFAULT: &str = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

/// Whether the site has a dark variant, and which one shows first.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum Dark {
    /// Light only (the default).
    #[default]
    Light,
    /// Light and dark, following the visitor's system setting; a `.dark` or `.light` class on an
    /// element (or the root) picks one.
    Auto,
    /// Dark only.
    Dark,
}

impl Dark {
    pub fn as_str(self) -> &'static str {
        match self {
            Dark::Light => "light",
            Dark::Auto => "auto",
            Dark::Dark => "dark",
        }
    }
}

/// `defineConfig({ theme })` as the build read it.
#[derive(Debug, Clone, PartialEq, Eq, Default)]
pub struct Config {
    pub preset: Option<String>,
    pub primary: Option<String>,
    pub accent: Option<String>,
    pub radius: Option<String>,
    pub dark: Dark,
    pub sans: Option<String>,
    pub heading: Option<String>,
    pub mono: Option<String>,
    pub tokens: Vec<(String, String)>,
}

/// A value that lands inside a declaration in a generated stylesheet: it may not end the
/// declaration, open a block, start a comment, or close a `<style>` element.
fn css_value(value: &str, what: &str) -> Result<String, String> {
    let value = value.trim();
    if value.is_empty() || value.len() > 200 {
        return Err(format!("{what} must be a CSS value of 1 to 200 characters"));
    }
    if value.contains("/*")
        || value
            .chars()
            .any(|c| matches!(c, ';' | '{' | '}' | '<' | '>' | '\\') || c.is_control())
    {
        return Err(format!("{what} holds `{value}`, which isn't a single CSS value"));
    }
    Ok(value.to_string())
}

fn token_name(name: &str) -> Result<(), String> {
    let ok = name.chars().next().is_some_and(|c| c.is_ascii_lowercase())
        && name
            .chars()
            .all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == '-')
        && !name.ends_with('-')
        && name.len() <= 64;
    if !ok {
        return Err(format!(
            "theme.tokens has `{name}`; a token name is lowercase letters, digits and `-`, starting with a letter"
        ));
    }
    if ["wp-", "sp-", "radius-", "font-", "color-"]
        .iter()
        .any(|p| name.starts_with(p))
        || ["radius", "font-sans", "font-heading", "font-mono"].contains(&name)
    {
        return Err(format!(
            "theme.tokens has `{name}`, a name SpacePress or WordPress sets; use `radius`/`fonts` for those, or another name"
        ));
    }
    Ok(())
}

impl Config {
    /// Reads the config's `theme` value (static data, as `defineConfig` evaluated it).
    pub fn from_json(value: &Value) -> Result<Config, String> {
        let Some(object) = value.as_object() else {
            return Err("`theme` must be an object: { preset, primary, accent, radius, dark, fonts, tokens }".into());
        };
        let mut config = Config::default();
        let string = |key: &str, v: &Value| -> Result<Option<String>, String> {
            match v {
                Value::Null => Ok(None),
                Value::String(s) => css_value(s, &format!("theme.{key}")).map(Some),
                other => Err(format!("theme.{key} must be a string, not {other}")),
            }
        };
        for (key, v) in object {
            match key.as_str() {
                "preset" => {
                    config.preset = match v {
                        Value::Null => None,
                        Value::String(s) if PRESET_NAMES.contains(&s.as_str()) => Some(s.clone()),
                        other => {
                            return Err(format!(
                                "theme.preset is one of {}, not {other}",
                                PRESET_NAMES
                                    .iter()
                                    .map(|p| format!("\"{p}\""))
                                    .collect::<Vec<_>>()
                                    .join(", ")
                            ));
                        }
                    }
                }
                "primary" => config.primary = string(key, v)?,
                "accent" => config.accent = string(key, v)?,
                "radius" => config.radius = string(key, v)?,
                "dark" => {
                    config.dark = match v {
                        Value::Null | Value::Bool(false) => Dark::Light,
                        Value::Bool(true) => Dark::Auto,
                        Value::String(s) if s == "light" => Dark::Light,
                        Value::String(s) if s == "auto" => Dark::Auto,
                        Value::String(s) if s == "dark" => Dark::Dark,
                        other => {
                            return Err(format!(
                                "theme.dark is \"auto\", \"light\", \"dark\" or a boolean (true is \"auto\"), not {other}"
                            ));
                        }
                    }
                }
                "fonts" => {
                    let Some(fonts) = v.as_object() else {
                        if v.is_null() {
                            continue;
                        }
                        return Err("theme.fonts must be an object: { sans, heading, mono }".into());
                    };
                    for (font, v) in fonts {
                        let value = string(&format!("fonts.{font}"), v)?;
                        match font.as_str() {
                            "sans" => config.sans = value,
                            "heading" => config.heading = value,
                            "mono" => config.mono = value,
                            other => return Err(format!("theme.fonts has no `{other}`; use sans, heading, mono")),
                        }
                    }
                }
                "tokens" => {
                    let Some(tokens) = v.as_object() else {
                        if v.is_null() {
                            continue;
                        }
                        return Err("theme.tokens must be an object of token names to CSS values".into());
                    };
                    for (name, v) in tokens {
                        token_name(name)?;
                        if let Some(value) = string(&format!("tokens.{name}"), v)? {
                            config.tokens.push((name.clone(), value));
                        }
                    }
                }
                other => {
                    return Err(format!(
                        "theme has no option `{other}`; use preset, primary, accent, radius, dark, fonts, tokens"
                    ));
                }
            }
        }
        Ok(config)
    }

    /// The preset with the overrides applied.
    pub fn resolve(&self) -> Resolved {
        let preset = self.preset.clone().unwrap_or_else(|| "default".into());
        let (mut light, mut dark) = preset_colors(&preset);
        for (name, value) in [("primary", &self.primary), ("accent", &self.accent)] {
            if let Some(value) = value {
                let on = on_color(value);
                for mode in [&mut light, &mut dark] {
                    mode.insert(name.into(), value.clone());
                    if let Some(on) = &on {
                        mode.insert(format!("{name}-foreground"), on.clone());
                    }
                }
                if name == "primary" {
                    light.insert("ring".into(), value.clone());
                    dark.insert("ring".into(), value.clone());
                }
            }
        }
        let mut extra = indexmap::IndexMap::new();
        for (name, value) in &self.tokens {
            if COLOR_TOKENS.contains(&name.as_str()) {
                light.insert(name.clone(), value.clone());
                dark.insert(name.clone(), value.clone());
            } else {
                extra.insert(name.clone(), value.clone());
            }
        }
        let radius = match self.radius.as_deref() {
            None => RADIUS_DEFAULT.to_string(),
            Some("none") => "0rem".into(),
            Some("sm") => "0.25rem".into(),
            Some("md") => "0.5rem".into(),
            Some("lg") => "0.75rem".into(),
            Some("full") => "9999px".into(),
            Some(other) => other.to_string(),
        };
        let sans = self.sans.clone().unwrap_or_else(|| SANS_DEFAULT.into());
        Resolved {
            preset,
            dark: self.dark,
            light,
            dark_colors: dark,
            radius,
            heading: self.heading.clone().unwrap_or_else(|| sans.clone()),
            sans,
            mono: self.mono.clone().unwrap_or_else(|| MONO_DEFAULT.into()),
            extra,
        }
    }
}

type Colors = indexmap::IndexMap<String, String>;

/// `defineConfig({ theme })` resolved: every value each output is generated from.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Resolved {
    pub preset: String,
    pub dark: Dark,
    /// Each color role's light and dark value, in [`COLOR_TOKENS`] order.
    pub light: Colors,
    pub dark_colors: Colors,
    /// The base radius (`--radius`); the preset sizes are derived from it.
    pub radius: String,
    pub sans: String,
    pub heading: String,
    pub mono: String,
    /// `theme.tokens` that aren't color roles: extra variables, the same in both modes.
    pub extra: Colors,
}

/// Tailwind's gray scales, 50…950 (eleven steps).
fn gray(name: &str) -> [&'static str; 11] {
    match name {
        "slate" => [
            "#f8fafc", "#f1f5f9", "#e2e8f0", "#cbd5e1", "#94a3b8", "#64748b", "#475569", "#334155", "#1e293b",
            "#0f172a", "#020617",
        ],
        "zinc" => [
            "#fafafa", "#f4f4f5", "#e4e4e7", "#d4d4d8", "#a1a1aa", "#71717a", "#52525b", "#3f3f46", "#27272a",
            "#18181b", "#09090b",
        ],
        "stone" => [
            "#fafaf9", "#f5f5f4", "#e7e5e4", "#d6d3d1", "#a8a29e", "#78716c", "#57534e", "#44403c", "#292524",
            "#1c1917", "#0c0a09",
        ],
        _ => [
            "#fafafa", "#f5f5f5", "#e5e5e5", "#d4d4d4", "#a3a3a3", "#737373", "#525252", "#404040", "#262626",
            "#171717", "#0a0a0a",
        ],
    }
}

/// A preset's light and dark roles: a gray base, and for the color presets a brand primary
/// (light, dark, and the text on it).
fn preset_colors(preset: &str) -> (Colors, Colors) {
    let (base, brand): (&str, Option<(&str, &str, &str)>) = match preset {
        "slate" | "zinc" | "stone" => (preset, None),
        "indigo" => ("zinc", Some(("#4f46e5", "#6366f1", "#ffffff"))),
        "emerald" => ("zinc", Some(("#059669", "#10b981", "#ffffff"))),
        "amber" => ("stone", Some(("#f59e0b", "#fbbf24", "#1c1917"))),
        "rose" => ("zinc", Some(("#e11d48", "#f43f5e", "#ffffff"))),
        _ => ("neutral", None),
    };
    let g = gray(base);
    let pairs = |values: [&str; 19]| -> Colors {
        COLOR_TOKENS
            .iter()
            .zip(values)
            .map(|(k, v)| (k.to_string(), v.to_string()))
            .collect()
    };
    let mut light = pairs([
        "#ffffff", g[10], "#ffffff", g[10], "#ffffff", g[10], g[9], g[0], g[1], g[9], g[1], g[5], g[1], g[9],
        "#dc2626", "#ffffff", g[2], g[2], g[4],
    ]);
    let mut dark = pairs([
        g[10], g[0], g[9], g[0], g[9], g[0], g[2], g[9], g[8], g[0], g[8], g[4], g[8], g[0], "#f87171", g[10], g[8],
        g[8], g[5],
    ]);
    if let Some((on_light, on_dark, text)) = brand {
        for (mode, value) in [(&mut light, on_light), (&mut dark, on_dark)] {
            mode.insert("primary".into(), value.into());
            mode.insert("primary-foreground".into(), text.into());
            mode.insert("ring".into(), value.into());
        }
    }
    (light, dark)
}

/// Text that reads on a `#rgb`/`#rrggbb` color: white or near-black, whichever contrasts more
/// (WCAG relative luminance). `None` for other color syntaxes: the preset's stays.
fn on_color(color: &str) -> Option<String> {
    let hex = color.strip_prefix('#')?;
    let hex: String = match hex.len() {
        3 => hex.chars().flat_map(|c| [c, c]).collect(),
        6 => hex.to_string(),
        _ => return None,
    };
    let channel = |i: usize| -> Option<f64> {
        let c = u8::from_str_radix(&hex[i..i + 2], 16).ok()? as f64 / 255.0;
        Some(if c <= 0.04045 {
            c / 12.92
        } else {
            ((c + 0.055) / 1.055).powf(2.4)
        })
    };
    let l = 0.2126 * channel(0)? + 0.7152 * channel(2)? + 0.0722 * channel(4)?;
    // Contrast with white is 1.05 / (l + 0.05); with #0a0a0a (luminance ~0.003) it is (l + 0.05) / 0.053.
    Some(
        if 1.05 / (l + 0.05) >= (l + 0.05) / 0.053 {
            "#ffffff"
        } else {
            "#0a0a0a"
        }
        .into(),
    )
}

fn title(slug: &str) -> String {
    let mut out = slug.replace('-', " ");
    if let Some(first) = out.get(0..1) {
        out.replace_range(0..1, &first.to_ascii_uppercase());
    }
    out
}

/// The radius sizes (`--wp--preset--border-radius--<slug>`, Tailwind `rounded-<slug>`), from the base.
fn radius_sizes(radius: &str) -> [(&'static str, String); 4] {
    [
        ("sm", format!("calc({radius} - 4px)")),
        ("md", format!("calc({radius} - 2px)")),
        ("lg", radius.to_string()),
        ("xl", format!("calc({radius} + 4px)")),
    ]
}

impl Resolved {
    /// The colors the palette holds: the dark ones for a dark-only site.
    fn base_colors(&self) -> &Colors {
        if self.dark == Dark::Dark {
            &self.dark_colors
        } else {
            &self.light
        }
    }

    /// The theme.json document (settings and styles) WordPress merges into its theme layer, so the
    /// site and the block editor canvas render with these presets. Never written by hand.
    pub fn theme_json(&self) -> Value {
        let palette: Vec<Value> = self
            .base_colors()
            .iter()
            .map(|(slug, color)| serde_json::json!({ "slug": slug, "name": title(slug), "color": color }))
            .collect();
        let radius: Vec<Value> = radius_sizes(&self.radius)
            .into_iter()
            .map(|(slug, size)| serde_json::json!({ "slug": slug, "name": slug.to_ascii_uppercase(), "size": size }))
            .collect();
        serde_json::json!({
            "$schema": "https://schemas.wp.org/wp/7.1/theme.json",
            "version": 3,
            "settings": {
                "color": { "palette": palette },
                "typography": { "fontFamilies": [
                    { "slug": "sans", "name": "Sans", "fontFamily": self.sans },
                    { "slug": "heading", "name": "Heading", "fontFamily": self.heading },
                    { "slug": "mono", "name": "Mono", "fontFamily": self.mono }
                ] },
                "border": { "radius": true, "radiusSizes": radius }
            },
            "styles": {
                "color": { "background": "var:preset|color|background", "text": "var:preset|color|foreground" },
                "typography": { "fontFamily": "var:preset|font-family|sans" },
                "elements": {
                    "heading": { "typography": { "fontFamily": "var:preset|font-family|heading" } },
                    "link": { "color": { "text": "var:preset|color|primary" } },
                    "button": {
                        "color": { "background": "var:preset|color|primary", "text": "var:preset|color|primary-foreground" },
                        "border": { "radius": "var:preset|border-radius|md" }
                    }
                },
                "blocks": {
                    "core/code": { "typography": { "fontFamily": "var:preset|font-family|mono" } },
                    "core/preformatted": { "typography": { "fontFamily": "var:preset|font-family|mono" } }
                }
            }
        })
    }

    /// `--background: var(--wp--preset--color--background)` and the rest: the semantic names, read
    /// where they are used, so an owner's palette edit in the Styles screen reaches them.
    fn aliases(&self) -> String {
        let mut out = String::new();
        for slug in self.base_colors().keys() {
            out.push_str(&format!("--{slug}:var(--wp--preset--color--{slug});"));
        }
        out
    }

    fn dark_overrides(&self) -> String {
        let mut out = String::from("color-scheme:dark;");
        for (slug, color) in &self.dark_colors {
            out.push_str(&format!("--wp--preset--color--{slug}:{color};"));
        }
        out + &self.aliases()
    }

    /// The runtime sheet: semantic variables over WordPress's presets, and the dark variant. The app
    /// plugin inlines it on the site and in the editor canvas; `sp/_generated/theme.css` carries it too.
    pub fn runtime_css(&self) -> String {
        let mut root = self.aliases();
        root.push_str(&format!("--radius:{};", self.radius));
        for (name, family) in [("sans", "sans"), ("heading", "heading"), ("mono", "mono")] {
            root.push_str(&format!("--font-{name}:var(--wp--preset--font-family--{family});"));
        }
        for (name, value) in &self.extra {
            root.push_str(&format!("--{name}:{value};"));
        }
        let mut out = String::new();
        match self.dark {
            Dark::Light => out.push_str(&format!(":root{{{root}}}\n")),
            Dark::Dark => out.push_str(&format!(":root{{color-scheme:dark;{root}}}\n")),
            Dark::Auto => {
                out.push_str(&format!(":root{{color-scheme:light;{root}}}\n"));
                let dark = self.dark_overrides();
                out.push_str(&format!(
                    "@media (prefers-color-scheme: dark){{:root:not(.light){{{dark}}}}}\n:root.dark,.dark{{{dark}}}\n"
                ));
                out.push_str(&format!(
                    ":root.light,.light{{color-scheme:light;{}{}}}\n",
                    self.light_overrides(),
                    self.aliases()
                ));
            }
        }
        out
    }

    fn light_overrides(&self) -> String {
        self.light
            .iter()
            .map(|(slug, color)| format!("--wp--preset--color--{slug}:{color};"))
            .collect()
    }

    /// `sp/_generated/theme-tokens.css`: the same names with their build-time values, for a host to
    /// style its own UI (an access gate, a toolbar) like the Space without WordPress's variables.
    pub fn host_css(&self) -> String {
        let block = |selector: &str, scheme: &str, colors: &Colors, rest: bool, indent: &str| -> String {
            let mut out = format!("{indent}{selector} {{\n{indent}  color-scheme: {scheme};\n");
            for (slug, color) in colors {
                out.push_str(&format!("{indent}  --{slug}: {color};\n"));
            }
            if rest {
                out.push_str(&format!("{indent}  --radius: {};\n", self.radius));
                for (name, value) in [("sans", &self.sans), ("heading", &self.heading), ("mono", &self.mono)] {
                    out.push_str(&format!("{indent}  --font-{name}: {value};\n"));
                }
                for (name, value) in &self.extra {
                    out.push_str(&format!("{indent}  --{name}: {value};\n"));
                }
            }
            out + indent + "}\n"
        };
        let mut out = String::from(
            "/* Generated by `spacepress build` from defineConfig({ theme }). Do not edit.\n * The Space's theme tokens with their build-time values, for a host's own UI. */\n",
        );
        match self.dark {
            Dark::Light => out.push_str(&block(":root", "light", &self.light, true, "")),
            Dark::Dark => out.push_str(&block(":root", "dark", &self.dark_colors, true, "")),
            Dark::Auto => {
                out.push_str(&block(":root", "light", &self.light, true, ""));
                out.push_str("@media (prefers-color-scheme: dark) {\n");
                out.push_str(&block(":root:not(.light)", "dark", &self.dark_colors, false, "  "));
                out.push_str("}\n");
                out.push_str(&block(":root.dark, .dark", "dark", &self.dark_colors, false, ""));
                out.push_str(&block(":root.light, .light", "light", &self.light, false, ""));
            }
        }
        out
    }

    /// The `theme` entry of `spacepress-manifest.json`: what a host needs without parsing CSS.
    pub fn summary(&self, css: &str) -> Value {
        let map = |colors: &Colors| -> Value {
            Value::Object(
                colors
                    .iter()
                    .map(|(k, v)| (k.clone(), Value::String(v.clone())))
                    .collect(),
            )
        };
        let mut out = serde_json::json!({
            "preset": self.preset,
            "dark": self.dark.as_str(),
            "radius": self.radius,
            "fonts": { "sans": self.sans, "heading": self.heading, "mono": self.mono },
            "colors": { "light": map(&self.light), "dark": map(&self.dark_colors) },
            "css": css,
        });
        if !self.extra.is_empty() {
            out["tokens"] = map(&self.extra);
        }
        out
    }
}

/// The document the app plugin ships: the generated one with the project's `sp/theme.json` over it.
/// Objects merge; preset lists merge by slug, so a project palette adds colors (or replaces one of the
/// same slug) and the semantic ones stay; any other value is replaced.
pub fn combine(generated: Option<Value>, project: Option<Value>) -> Option<Value> {
    fn slugged(list: &[Value]) -> bool {
        list.iter().all(|item| item["slug"].is_string())
    }
    fn merge(base: &mut Value, over: Value) {
        match (base, over) {
            (Value::Array(base), Value::Array(over)) if slugged(base) && slugged(&over) => {
                for item in over {
                    match base.iter_mut().find(|b| b["slug"] == item["slug"]) {
                        Some(slot) => *slot = item,
                        None => base.push(item),
                    }
                }
            }
            (Value::Object(base), Value::Object(over)) => {
                for (key, value) in over {
                    match base.get_mut(&key) {
                        Some(slot) => merge(slot, value),
                        None => {
                            base.insert(key, value);
                        }
                    }
                }
            }
            (slot, over) => *slot = over,
        }
    }
    match (generated, project) {
        (Some(mut generated), Some(project)) => {
            merge(&mut generated, project);
            Some(generated)
        }
        (generated, project) => generated.or(project),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn slugs_are_named_as_wordpress_names_their_variables() {
        for (slug, name) in [
            ("primary", "primary"),
            ("vivid-red", "vivid-red"),
            ("xLarge", "x-large"),
            ("x-large", "x-large"),
            ("2xl", "2-xl"),
            ("40", "40"),
            ("XMLHttp", "xml-http"),
            ("Brand Blue", "brand-blue"),
            ("accent_2", "accent-2"),
            ("", ""),
        ] {
            assert_eq!(kebab(slug), name, "{slug}");
        }
    }

    #[test]
    fn tokens_map_each_preset_to_its_wordpress_variable() {
        let project = json!({
            "version": 3,
            "settings": {
                "color": { "palette": [
                    { "slug": "primary", "color": "#123456", "name": "Primary" },
                    { "slug": "accentTwo", "color": "#abcdef", "name": "Accent" },
                    { "slug": "accent-two", "color": "#000", "name": "Duplicate" },
                    { "color": "#fff", "name": "No slug" }
                ], "gradients": [{ "slug": "dusk", "gradient": "linear-gradient(#000,#fff)" }] },
                "typography": { "fontSizes": [{ "slug": "small", "size": "0.875rem" }, { "slug": "2xl", "size": "2rem" }] },
                "spacing": { "spacingSizes": [{ "slug": "40", "size": "1rem" }] },
                "shadow": { "presets": [{ "slug": "soft", "shadow": "0 1px 2px #0003" }] },
                "border": { "radiusSizes": [{ "slug": "md", "size": "6px" }] }
            }
        });
        let css = tokens(&project, None);
        let body: Vec<&str> = css
            .split("@theme inline {\n")
            .nth(1)
            .unwrap()
            .lines()
            .filter(|l| *l != "}")
            .collect();
        assert_eq!(
            body,
            [
                "  --color-wp-background: var(--sp--color--background);",
                "  --color-wp-foreground: var(--sp--color--foreground);",
                "  --color-wp-link: var(--sp--color--link);",
                "  --font-wp-body: var(--sp--font-family--body);",
                "  --text-wp-body: var(--sp--font-size--body);",
                "  --leading-wp-body: var(--sp--line-height--body);",
                "  --spacing-wp-block: var(--sp--spacing--block);",
                "  --spacing-wp-page: var(--sp--spacing--page);",
                "  --container-wp-content: var(--sp--width--content);",
                "  --container-wp-wide: var(--sp--width--wide);",
                "  --color-primary: var(--wp--preset--color--primary);",
                "  --color-accent-two: var(--wp--preset--color--accent-two);",
                "  --text-small: var(--wp--preset--font-size--small);",
                "  --text-2-xl: var(--wp--preset--font-size--2-xl);",
                // The project sets no font families: SpacePress's default theme's stay.
                "  --font-system: var(--wp--preset--font-family--system);",
                "  --spacing-wp-40: var(--wp--preset--spacing--40);",
                "  --shadow-soft: var(--wp--preset--shadow--soft);",
                "  --radius-md: var(--wp--preset--border-radius--md);",
            ]
        );
        assert!(css.starts_with("/* Generated by `spacepress build`"));
        assert!(css.ends_with("}\n"));
    }

    #[test]
    fn only_a_theme_json_object_of_settings_and_styles_is_accepted() {
        assert!(parse(r#"{"version":3,"settings":{},"styles":{"css":"a{}"}}"#).is_ok());
        assert!(parse(r#"{"$schema":"https://schemas.wp.org/wp/7.2/theme.json","version":3}"#).is_ok());
        for (text, says) in [
            ("[]", "must be a theme.json object"),
            ("{", "isn't valid JSON"),
            (r#"{"settings":{}}"#, "needs a theme.json \"version\""),
            (r#"{"version":3,"templateParts":[]}"#, "holds \"templateParts\""),
            (r#"{"version":3,"styles":[]}"#, "\"styles\" must be an object"),
        ] {
            let error = parse(text).unwrap_err();
            assert!(error.contains(says), "{text}: {error}");
        }
    }

    #[test]
    fn runtime_roles_exist_without_a_project_theme_and_keep_their_meaning() {
        let defaults = tokens(&Value::Null, None);
        for (name, property) in RUNTIME_TOKENS {
            assert!(defaults.contains(&format!("--{name}: var(--sp--{property});")));
        }
        let project = json!({"version": 3, "settings": {"color": {"palette": [
            {"slug": "wp-background", "color": "#123456", "name": "Reserved role"}
        ]}}});
        let css = tokens(&project, None);
        assert_eq!(css.matches("--color-wp-background:").count(), 1);
        assert!(css.contains("--color-wp-background: var(--sp--color--background);"));
    }

    fn config(value: Value) -> Config {
        Config::from_json(&value).unwrap()
    }

    #[test]
    fn every_preset_resolves_every_role_in_both_modes() {
        for preset in PRESET_NAMES {
            let theme = config(json!({ "preset": preset, "dark": "auto" })).resolve();
            assert_eq!(theme.preset, *preset);
            for colors in [&theme.light, &theme.dark_colors] {
                assert_eq!(
                    colors.keys().map(String::as_str).collect::<Vec<_>>(),
                    COLOR_TOKENS,
                    "{preset}"
                );
                assert!(colors.values().all(|c| c.starts_with('#')), "{preset}");
            }
            assert_ne!(theme.light["background"], theme.dark_colors["background"], "{preset}");
        }
        let default = Config::default().resolve();
        assert_eq!(default.preset, "default");
        assert_eq!(default.light["background"], "#ffffff");
        assert_eq!(default.light["primary"], "#171717");
        assert_eq!(default.dark_colors["background"], "#0a0a0a");
        assert_eq!(default.radius, "0.625rem");
        assert_eq!(default.dark, Dark::Light);
        let indigo = config(json!({ "preset": "indigo" })).resolve();
        assert_eq!(indigo.light["primary"], "#4f46e5");
        assert_eq!(indigo.light["ring"], "#4f46e5");
        assert_eq!(indigo.dark_colors["primary"], "#6366f1");
        // The color presets sit on a gray base: indigo's border is zinc's.
        assert_eq!(indigo.light["border"], "#e4e4e7");
        assert_eq!(
            config(json!({ "preset": "amber" })).resolve().light["primary-foreground"],
            "#1c1917"
        );
    }

    #[test]
    fn overrides_replace_the_preset_and_pick_readable_text() {
        let theme = config(json!({
            "preset": "slate",
            "primary": "#facc15",
            "accent": "#1e3a8a",
            "radius": "lg",
            "fonts": { "sans": "Inter, sans-serif", "mono": "JetBrains Mono" },
            "tokens": { "muted": "oklch(0.97 0 0)", "sidebar": "#f8fafc" }
        }))
        .resolve();
        for colors in [&theme.light, &theme.dark_colors] {
            assert_eq!(colors["primary"], "#facc15");
            assert_eq!(colors["primary-foreground"], "#0a0a0a", "yellow takes dark text");
            assert_eq!(colors["ring"], "#facc15");
            assert_eq!(colors["accent"], "#1e3a8a");
            assert_eq!(colors["accent-foreground"], "#ffffff", "navy takes white text");
            assert_eq!(colors["muted"], "oklch(0.97 0 0)");
        }
        assert_eq!(theme.radius, "0.75rem");
        assert_eq!(theme.sans, "Inter, sans-serif");
        assert_eq!(
            theme.heading, "Inter, sans-serif",
            "headings follow the sans font unless set"
        );
        assert_eq!(theme.mono, "JetBrains Mono");
        assert_eq!(theme.extra.get("sidebar").map(String::as_str), Some("#f8fafc"));
        // A color the contrast check can't read keeps the preset's text color.
        let theme = config(json!({ "primary": "oklch(0.6 0.2 260)" })).resolve();
        assert_eq!(theme.light["primary"], "oklch(0.6 0.2 260)");
        assert_eq!(theme.light["primary-foreground"], "#fafafa");
        for (radius, value) in [
            ("none", "0rem"),
            ("sm", "0.25rem"),
            ("md", "0.5rem"),
            ("full", "9999px"),
            ("4px", "4px"),
        ] {
            assert_eq!(config(json!({ "radius": radius })).resolve().radius, value);
        }
    }

    #[test]
    fn dark_accepts_its_names_and_booleans() {
        for (value, dark) in [
            (json!("auto"), Dark::Auto),
            (json!(true), Dark::Auto),
            (json!("light"), Dark::Light),
            (json!(false), Dark::Light),
            (json!("dark"), Dark::Dark),
        ] {
            assert_eq!(config(json!({ "dark": value })).dark, dark);
        }
    }

    #[test]
    fn theme_config_mistakes_are_named() {
        for (value, says) in [
            (json!([]), "`theme` must be an object"),
            (json!({ "preset": "purple" }), "theme.preset is one of"),
            (json!({ "colour": "#fff" }), "theme has no option `colour`"),
            (json!({ "dark": "dim" }), "theme.dark is"),
            (json!({ "primary": 3 }), "theme.primary must be a string"),
            (
                json!({ "primary": "red; } body { display: none" }),
                "isn't a single CSS value",
            ),
            (json!({ "primary": "</style><script>" }), "isn't a single CSS value"),
            (json!({ "primary": "red /* x */" }), "isn't a single CSS value"),
            (json!({ "primary": "" }), "1 to 200 characters"),
            (json!({ "fonts": { "serif": "Georgia" } }), "theme.fonts has no `serif`"),
            (json!({ "fonts": "Inter" }), "theme.fonts must be an object"),
            (json!({ "tokens": { "Brand": "#000" } }), "a token name is lowercase"),
            (
                json!({ "tokens": { "wp-x": "#000" } }),
                "a name SpacePress or WordPress sets",
            ),
            (
                json!({ "tokens": { "radius": "1px" } }),
                "a name SpacePress or WordPress sets",
            ),
        ] {
            let error = Config::from_json(&value).unwrap_err();
            assert!(error.contains(says), "{value}: {error}");
        }
    }

    #[test]
    fn the_generated_theme_json_is_what_wordpress_merges() {
        let theme =
            config(json!({ "preset": "rose", "radius": "md", "fonts": { "heading": "Fraunces, serif" } })).resolve();
        let doc = theme.theme_json();
        // It is a document `sp/theme.json` could be: the same checks pass.
        parse(&doc.to_string()).unwrap();
        let palette = doc["settings"]["color"]["palette"].as_array().unwrap();
        assert_eq!(palette.len(), COLOR_TOKENS.len());
        assert_eq!(
            palette[0],
            json!({ "slug": "background", "name": "Background", "color": "#ffffff" })
        );
        assert!(palette.contains(&json!({ "slug": "primary", "name": "Primary", "color": "#e11d48" })));
        assert!(
            palette
                .contains(&json!({ "slug": "primary-foreground", "name": "Primary foreground", "color": "#ffffff" }))
        );
        assert_eq!(
            doc["settings"]["border"]["radiusSizes"],
            json!([
                { "slug": "sm", "name": "SM", "size": "calc(0.5rem - 4px)" },
                { "slug": "md", "name": "MD", "size": "calc(0.5rem - 2px)" },
                { "slug": "lg", "name": "LG", "size": "0.5rem" },
                { "slug": "xl", "name": "XL", "size": "calc(0.5rem + 4px)" }
            ])
        );
        assert_eq!(
            doc["settings"]["typography"]["fontFamilies"][1]["fontFamily"],
            "Fraunces, serif"
        );
        assert_eq!(doc["styles"]["color"]["background"], "var:preset|color|background");
        assert_eq!(doc["styles"]["color"]["text"], "var:preset|color|foreground");
        assert_eq!(doc["styles"]["typography"]["fontFamily"], "var:preset|font-family|sans");
        assert_eq!(
            doc["styles"]["elements"]["heading"]["typography"]["fontFamily"],
            "var:preset|font-family|heading"
        );
        assert_eq!(
            doc["styles"]["elements"]["link"]["color"]["text"],
            "var:preset|color|primary"
        );
        assert_eq!(
            doc["styles"]["elements"]["button"]["color"],
            json!({ "background": "var:preset|color|primary", "text": "var:preset|color|primary-foreground" })
        );
        // A dark-only site's palette holds the dark colors, so the editor canvas is dark too.
        let dark = config(json!({ "dark": "dark" })).resolve().theme_json();
        assert_eq!(dark["settings"]["color"]["palette"][0]["color"], "#0a0a0a");
    }

    #[test]
    fn runtime_css_aliases_wordpress_presets_and_carries_the_dark_variant() {
        let light = config(json!({ "tokens": { "sidebar": "#fafafa" } }))
            .resolve()
            .runtime_css();
        assert!(
            light.starts_with(":root{--background:var(--wp--preset--color--background);"),
            "{light}"
        );
        assert!(light.contains("--radius:0.625rem;"), "{light}");
        assert!(
            light.contains("--font-heading:var(--wp--preset--font-family--heading);"),
            "{light}"
        );
        assert!(light.contains("--sidebar:#fafafa;"), "{light}");
        assert!(!light.contains("prefers-color-scheme"), "{light}");
        assert_eq!(light.lines().count(), 1);

        let auto = config(json!({ "dark": "auto" })).resolve().runtime_css();
        assert!(auto.contains(":root{color-scheme:light;"), "{auto}");
        assert!(
            auto.contains("@media (prefers-color-scheme: dark){:root:not(.light){color-scheme:dark;--wp--preset--color--background:#0a0a0a;"),
            "{auto}"
        );
        assert!(auto.contains(":root.dark,.dark{color-scheme:dark;"), "{auto}");
        assert!(
            auto.contains(":root.light,.light{color-scheme:light;--wp--preset--color--background:#ffffff;"),
            "{auto}"
        );
        // The dark blocks re-declare the aliases, so an element with `.dark` reads its own presets.
        let dark_block = auto.lines().find(|l| l.starts_with(":root.dark")).unwrap();
        assert!(
            dark_block.contains("--background:var(--wp--preset--color--background);"),
            "{dark_block}"
        );

        let dark = config(json!({ "dark": "dark" })).resolve().runtime_css();
        assert!(dark.starts_with(":root{color-scheme:dark;--background:"), "{dark}");
        // Every generated sheet scans as CSS.
        for css in [light, auto, dark] {
            crate::css::scan(&css, false).unwrap();
        }
    }

    #[test]
    fn the_host_sheet_holds_literal_values_and_no_wordpress_variables() {
        let theme = config(
            json!({ "preset": "emerald", "dark": "auto", "radius": "sm", "tokens": { "brand-glow": "#34d39966" } }),
        )
        .resolve();
        let css = theme.host_css();
        assert!(!css.contains("--wp--"), "{css}");
        assert!(
            css.contains(":root {\n  color-scheme: light;\n  --background: #ffffff;\n"),
            "{css}"
        );
        assert!(css.contains("  --primary: #059669;\n"), "{css}");
        assert!(css.contains("  --radius: 0.25rem;\n"), "{css}");
        assert!(css.contains("  --font-mono: ui-monospace,"), "{css}");
        assert!(css.contains("  --brand-glow: #34d39966;\n"), "{css}");
        assert!(css.contains("@media (prefers-color-scheme: dark) {\n  :root:not(.light) {\n    color-scheme: dark;\n    --background: #09090b;\n"), "{css}");
        assert!(
            css.contains(":root.dark, .dark {\n  color-scheme: dark;\n  --background: #09090b;\n"),
            "{css}"
        );
        assert!(css.contains("  --primary: #10b981;\n"), "{css}");
        crate::css::scan(&css, false).unwrap();
        let light_only = config(json!({})).resolve().host_css();
        assert!(!light_only.contains("dark"), "{light_only}");
        let summary = theme.summary("spacepress-app-x/sp/app/theme-tokens.css");
        assert_eq!(summary["preset"], "emerald");
        assert_eq!(summary["dark"], "auto");
        assert_eq!(summary["radius"], "0.25rem");
        assert_eq!(summary["colors"]["light"]["primary"], "#059669");
        assert_eq!(summary["colors"]["dark"]["primary"], "#10b981");
        assert_eq!(summary["fonts"]["heading"], theme.sans);
        assert_eq!(summary["tokens"]["brand-glow"], "#34d39966");
        assert_eq!(summary["css"], "spacepress-app-x/sp/app/theme-tokens.css");
        assert!(config(json!({})).resolve().summary("x").get("tokens").is_none());
    }

    #[test]
    fn tailwind_tokens_name_the_semantic_roles_once() {
        let theme = config(json!({ "dark": "auto" })).resolve();
        let doc = combine(Some(theme.theme_json()), None).unwrap();
        let css = tokens(&doc, Some(&theme));
        let inline = css
            .split("@theme inline {\n")
            .nth(1)
            .unwrap()
            .split("\n}\n")
            .next()
            .unwrap();
        for role in COLOR_TOKENS {
            assert_eq!(
                inline.matches(&format!("  --color-{role}:")).count(),
                1,
                "{role}\n{inline}"
            );
        }
        // Palette colors are already `--color-<slug>` on WordPress's variable.
        assert!(
            inline.contains("  --color-primary: var(--wp--preset--color--primary);"),
            "{inline}"
        );
        assert!(
            inline.contains("  --radius-lg: var(--wp--preset--border-radius--lg);"),
            "{inline}"
        );
        assert!(
            inline.contains("  --font-heading: var(--wp--preset--font-family--heading);"),
            "{inline}"
        );
        assert!(
            inline.contains("  --font-mono: var(--wp--preset--font-family--mono);"),
            "{inline}"
        );
        // The runtime roles stay as they were.
        assert!(
            inline.contains("  --color-wp-background: var(--sp--color--background);"),
            "{inline}"
        );
        // After the block, the semantic variables for a stylesheet outside WordPress.
        assert!(css.contains("defineConfig({ theme })"), "{css}");
        assert!(css.ends_with(&theme.runtime_css()), "{css}");
    }

    #[test]
    fn a_config_without_theme_builds_the_same_tokens_as_before() {
        let project = json!({"version": 3, "settings": {"color": {"palette": [{"slug": "brand", "color": "#123456", "name": "Brand"}]}}});
        let css = tokens(&project, None);
        assert!(css.contains("  --color-brand: var(--wp--preset--color--brand);\n"));
        assert!(!css.contains("--color-background:"), "{css}");
        assert!(!css.contains("defineConfig({ theme })"), "{css}");
        assert_eq!(combine(None, Some(project.clone())), Some(project));
        assert_eq!(combine(None, None), None);
    }

    #[test]
    fn the_project_file_merges_over_the_generated_document_by_slug() {
        let generated = config(json!({ "preset": "zinc" })).resolve().theme_json();
        let project = json!({
            "version": 3,
            "settings": { "color": { "palette": [
                { "slug": "primary", "color": "#ff0000", "name": "Primary" },
                { "slug": "brand", "color": "#123456", "name": "Brand" }
            ] } },
            "styles": { "color": { "text": "#111111" }, "css": "a{}" }
        });
        let doc = combine(Some(generated), Some(project)).unwrap();
        let palette = doc["settings"]["color"]["palette"].as_array().unwrap();
        assert_eq!(palette.len(), COLOR_TOKENS.len() + 1);
        assert!(palette.contains(&json!({ "slug": "primary", "color": "#ff0000", "name": "Primary" })));
        assert_eq!(palette.last().unwrap()["slug"], "brand");
        assert_eq!(doc["styles"]["color"]["text"], "#111111");
        assert_eq!(doc["styles"]["color"]["background"], "var:preset|color|background");
        assert_eq!(doc["styles"]["css"], "a{}");
        assert_eq!(doc["settings"]["border"]["radiusSizes"].as_array().unwrap().len(), 4);
    }
}
