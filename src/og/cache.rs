//! Native hosts keep a private cache per site. The host chooses the root and authorizes
//! requests. Only digests of the node tree, dimensions and renderer revision become file names.

use super::{Result, png_with_fonts};
use crate::hex;
use serde::Deserialize;
use serde_json::Value;
use sha2::{Digest, Sha256};
use std::fs::{self, File, FileTimes};
use std::io::Write;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::time::SystemTime;
use takumi::prelude::{Fonts, Node};

const CACHE_MAX_ENTRIES: usize = 256;
const CACHE_TARGET_ENTRIES: usize = 192;
// A 2048 × 2048 RGBA image with room for PNG container and compression overhead.
const MAX_BYTES: u64 = 20 * 1024 * 1024;

#[derive(Debug, PartialEq, Eq)]
pub struct PngResponse {
    pub bytes: Vec<u8>,
    pub etag: String,
}

impl PngResponse {
    pub const CONTENT_TYPE: &'static str = "image/png";

    fn new(bytes: Vec<u8>) -> Self {
        let etag = format!("\"{}\"", hex(&Sha256::digest(&bytes)[..16]));
        Self { bytes, etag }
    }
}

/// A dedicated private directory for one site. The revision identifies the renderer,
/// fonts and any external inputs. An empty revision or missing root disables disk reuse.
pub struct PngCache<'a> {
    pub root: Option<&'a Path>,
    pub revision: &'a str,
}

impl PngCache<'_> {
    /// Cache an already authorized host's complete render inputs. The host must resolve
    /// and authorize the node tree on every request. Equal inputs can share across paths.
    pub fn render_node<'f>(
        &self,
        node: &Value,
        width: u32,
        height: u32,
        fonts: impl FnOnce() -> &'f Fonts,
    ) -> Result<PngResponse> {
        super::check_dimensions(width, height)?;
        let cache = self.root.filter(|_| !self.revision.is_empty()).map(|root| {
            let key = node_key(self.revision, node, width, height);
            root.join(&key[..2]).join(format!("{key}.png"))
        });
        if let Some(bytes) = cache.as_deref().and_then(read_cache_entry) {
            return Ok(PngResponse::new(bytes));
        }
        let node = Node::deserialize(node).map_err(|error| format!("Invalid image node: {error}"))?;
        let bytes = png_with_fonts(node, width, height, Vec::new(), fonts())?;
        if bytes.len() as u64 > MAX_BYTES {
            return Err("rendered PNG exceeds 20 MiB".into());
        }
        if let Some(path) = cache {
            write_cache_entry(&path, &bytes);
        }
        Ok(PngResponse::new(bytes))
    }
}

// Preserve the native renderer's original content address across upgrades. Sort every
// object recursively even in builds using serde_json's preserve_order feature.
fn node_key(revision: &str, node: &Value, width: u32, height: u32) -> String {
    let mut hash = Sha256::new();
    hash.update(revision);
    hash.update([0]);
    hash.update(width.to_be_bytes());
    hash.update(height.to_be_bytes());
    hash.update([0]);
    let mut tree = node.clone();
    tree.sort_all_objects();
    hash.update(tree.to_string());
    hex(hash.finalize())
}

/// Check the header, dimensions and end marker before reusing a cached or exported card.
pub fn valid_png(bytes: &[u8]) -> bool {
    bytes.starts_with(b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR")
        && bytes.ends_with(b"\x00\x00\x00\x00IEND\xaeB\x60\x82")
        && imagesize::blob_size(bytes).is_ok_and(|size| size.width > 0 && size.height > 0)
}

fn read_cache_entry(path: &Path) -> Option<Vec<u8>> {
    let file = File::open(path).ok()?;
    let bytes = super::read_capped(&file, MAX_BYTES).ok()??;
    if !valid_png(&bytes) {
        return None;
    }
    // Eviction is oldest-mtime-first.
    let _ = file.set_times(FileTimes::new().set_modified(SystemTime::now()));
    Some(bytes)
}

fn write_cache_entry(path: &Path, png: &[u8]) {
    let Some(shard) = path.parent() else { return };
    if fs::create_dir_all(shard).is_err() {
        return;
    }
    // Concurrent renders can finish in the same process. Give each writer its own
    // file and publish only complete images with a same-directory rename.
    static NEXT: AtomicU64 = AtomicU64::new(0);
    let temp_path = shard.join(format!(
        "{}.{}.tmp",
        std::process::id(),
        NEXT.fetch_add(1, Ordering::Relaxed)
    ));
    let Ok(mut file) = File::create_new(&temp_path) else {
        return;
    };
    let written = file.write_all(png).and_then(|_| file.sync_all());
    drop(file);
    if written.is_err() || fs::rename(&temp_path, path).is_err() {
        let _ = fs::remove_file(&temp_path);
        return;
    }
    evict_cache_entries(shard.parent().unwrap_or(shard));
}

/// Trims the cache back to [`CACHE_TARGET_ENTRIES`] once it grows past
/// [`CACHE_MAX_ENTRIES`], oldest modification time first. Every step is
/// best-effort: a concurrent writer removing an entry first is not an error.
fn evict_cache_entries(cache_root: &Path) {
    let mut entries: Vec<(SystemTime, PathBuf)> = Vec::new();
    let Ok(shards) = fs::read_dir(cache_root) else {
        return;
    };
    for shard in shards.flatten() {
        if !shard.file_type().is_ok_and(|kind| kind.is_dir()) {
            continue;
        }
        let Ok(files) = fs::read_dir(shard.path()) else {
            continue;
        };
        for file in files.flatten() {
            let path = file.path();
            let Some(name) = path.file_stem().and_then(|name| name.to_str()) else {
                continue;
            };
            if name.len() != 64
                || !name.bytes().all(|b| b.is_ascii_hexdigit())
                || path.extension().is_none_or(|s| s != "png")
            {
                continue;
            }
            let modified = file
                .metadata()
                .and_then(|metadata| metadata.modified())
                .unwrap_or(SystemTime::UNIX_EPOCH);
            entries.push((modified, path));
        }
    }
    if entries.len() <= CACHE_MAX_ENTRIES {
        return;
    }
    entries.sort_unstable_by_key(|(modified, _)| *modified);
    for (_, path) in entries.iter().take(entries.len() - CACHE_TARGET_ENTRIES) {
        let _ = fs::remove_file(path);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;
    use std::time::Duration;

    #[test]
    fn node_cache_reuses_existing_addresses_and_recovers_truncated_entries() {
        let root = tempfile::tempdir().unwrap();
        let cache = PngCache {
            root: Some(root.path()),
            revision: "takumi-2.22.1",
        };
        let tree = json!({"type":"text","text":"hi","style":{"color":"red","fontSize":24}});
        let reversed = json!({"style":{"fontSize":24,"color":"red"},"text":"hi","type":"text"});
        let path = root
            .path()
            .join("f2/f21a921b5c068c2b47f1373d0611b80c9acbb5cc0ca8208d02ebc8cbaf32d069.png");
        let render = || {
            cache
                .render_node(&tree, 64, 32, || super::super::fonts().unwrap())
                .unwrap()
        };
        let card = render();
        assert_eq!(fs::read(&path).unwrap(), card.bytes);
        assert_eq!(cache.render_node(&reversed, 64, 32, || panic!()).unwrap(), card);
        fs::write(&path, &card.bytes[..30]).unwrap();
        assert_eq!(render(), card);
        assert_eq!(fs::read(&path).unwrap(), card.bytes);
    }

    #[test]
    fn eviction_trims_an_overfull_cache_to_the_newest_entries() {
        let cache = tempfile::tempdir().expect("tempdir");
        let now = SystemTime::now();
        let entry_path = |index: usize| {
            cache
                .path()
                .join(format!("{:02x}", index % 256))
                .join(format!("{index:064x}.png"))
        };
        // Age ascends with the index, so the survivors are the highest indexes.
        for index in 0..CACHE_MAX_ENTRIES + 4 {
            let path = entry_path(index);
            fs::create_dir_all(path.parent().expect("shard")).expect("shard dir");
            let file = File::create(&path).expect("entry");
            let modified = now - Duration::from_secs((CACHE_MAX_ENTRIES + 4 - index) as u64);
            file.set_times(FileTimes::new().set_modified(modified)).expect("mtime");
        }

        let asset = cache.path().join("00/logo.png");
        fs::write(&asset, b"unrelated").unwrap();
        evict_cache_entries(cache.path());
        assert_eq!(fs::read(asset).unwrap(), b"unrelated");

        let survivors: Vec<usize> = (0..CACHE_MAX_ENTRIES + 4)
            .filter(|index| entry_path(*index).exists())
            .collect();
        assert_eq!(survivors.len(), CACHE_TARGET_ENTRIES);
        assert_eq!(
            survivors[0],
            CACHE_MAX_ENTRIES + 4 - CACHE_TARGET_ENTRIES,
            "oldest entries must be the ones dropped"
        );
    }
}
