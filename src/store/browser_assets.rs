//! Browser files for one immutable build. Paths omit the digest segment of the store
//! because the app digest covers this inventory too. Only the host grants public access.
use crate::assets;
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct BrowserAssets {
    pub format: String,
    pub runtime: String,
    pub mounts: BTreeMap<String, String>,
    pub files: Vec<BrowserAsset>,
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct BrowserAsset {
    pub path: String,
    pub sha256: String,
    pub mime: String,
    /// Applies to the content-addressed alias, never to an unversioned root URL.
    pub immutable: bool,
    pub alias: String,
}

impl BrowserAssets {
    pub const FORMAT: &'static str = "spacepress.browser-assets.v1";
    pub const FILE: &'static str = "browser-assets.json";

    pub(super) fn new(
        name: &str,
        runtime: &str,
        app_files: &[(String, Vec<u8>)],
        runtime_files: &[(String, Vec<u8>)],
    ) -> Self {
        let plugin = format!("plugins/spacepress-app-{name}/");
        let mut files = Vec::new();
        // Precompressed representations inherit the identity URL plus ".gz".
        // Never publish an orphan, a config file or a different extension as a sibling.
        let compressed: BTreeMap<_, _> = app_files
            .iter()
            .filter_map(|(path, bytes)| path.strip_suffix(".gz").map(|identity| (identity, bytes)))
            .collect();
        let mut mounts = BTreeMap::new();
        for (dir, alias) in [
            ("sp/app/assets", "{app}/assets"),
            ("sp/app/client", "{app}/client"),
            ("public", "{app}/public"),
        ] {
            let mount = format!("{plugin}{dir}");
            mounts.insert(format!("app/{mount}"), alias.to_owned());
            let prefix = format!("{mount}/");
            for (path, bytes) in app_files {
                let Some(file) = path.strip_prefix(&prefix) else {
                    continue;
                };
                if !safe_file(file) {
                    continue;
                }
                let public = dir == "public";
                let Some(mime) = mime(file, public) else { continue };
                let sha256 = crate::sha256_hex(bytes);
                // Imported files can share an alias across app builds. The extension and
                // the stem alone cannot establish that a name belongs to these bytes.
                let hashed = file.rsplit_once('.').and_then(|(stem, _)| stem.rsplit_once('-'));
                let shared = dir == assets::DIR
                    && hashed.is_some_and(|(_, hash)| matches!(hash.len(), 12 | 16) && sha256.starts_with(hash));
                let alias = if shared {
                    format!("assets/{file}")
                } else {
                    format!("{alias}/{file}")
                };
                if !public
                    && [".css", ".js", ".svg"].iter().any(|ext| file.ends_with(ext))
                    && let Some(gzip) = compressed.get(path.as_str())
                {
                    files.push(BrowserAsset {
                        path: format!("app/{path}.gz"),
                        sha256: crate::sha256_hex(gzip),
                        mime: "application/gzip".into(),
                        immutable: true,
                        alias: format!("{alias}.gz"),
                    });
                }
                files.push(BrowserAsset {
                    path: format!("app/{path}"),
                    sha256,
                    mime: mime.into(),
                    immutable: true,
                    alias,
                });
            }
        }
        mounts.insert("runtime".into(), "r-{runtime}".into());
        for (path, bytes) in runtime_files {
            // The runtime also includes PHP, data and vendored libraries. Only the
            // plugin entry scripts and their browser directories travel to the web.
            if !(path.starts_with("spacepress-admin/build/")
                || path.starts_with("spacepress-identity/build/")
                || path.starts_with("spacepress-runtime/sp/Render/client/")
                || path.starts_with("spacepress-runtime/sp/Content/client/")
                || matches!(
                    path.as_str(),
                    "spacepress-admin/routes.js"
                        | "spacepress-admin/dev-bar.js"
                        | "spacepress-admin/prepare-editor.js"
                        | "spacepress-admin/classic-screen.js"
                ))
                || !safe_file(path)
            {
                continue;
            }
            if let Some(mime) = mime(path, false) {
                files.push(BrowserAsset {
                    path: format!("runtime/{path}"),
                    sha256: crate::sha256_hex(bytes),
                    mime: mime.into(),
                    immutable: true,
                    alias: format!("r-{{runtime}}/{path}"),
                });
            }
        }
        files.sort_unstable_by(|a, b| a.path.cmp(&b.path));
        Self {
            format: Self::FORMAT.into(),
            runtime: runtime.into(),
            mounts,
            files,
        }
    }
}

fn safe_file(path: &str) -> bool {
    !path.starts_with('.') && assets::shippable_public_path(path)
}

fn mime(file: &str, public: bool) -> Option<&'static str> {
    let ext = file.rsplit_once('.').map_or("", |(_, ext)| ext).to_ascii_lowercase();
    match ext.as_str() {
        "json" | "map" if public => Some("application/json"),
        "html" | "htm" if public => Some("text/html"),
        "md" if public => Some("text/markdown"),
        "gz" if public => Some("application/gzip"),
        _ => match assets::mime_type(&ext) {
            "application/octet-stream" if !public => None,
            mime => Some(mime),
        },
    }
}
