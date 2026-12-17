//! Native hosts keep a private cache per site. The host chooses the root and authorizes
//! requests. Only digests derived from the provider's inputs become file names.

use super::{Result, png_with_fonts};
use crate::hex;
use serde::Deserialize;
use serde_json::Value;
use sha2::{Digest, Sha256};
use std::fs::{self, File, FileTimes};
use std::io::{Read, Write};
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
    /// Serve an image for a canonical path. Both a generated image and a prebuilt PNG can
    /// be supplied lazily. Check access before lookup and again before publishing bytes.
    /// A denial returns None. Never use a shared revision for personalized output.
    pub fn serve(
        &self,
        path: &str,
        allowed: impl Fn(&str) -> bool,
        render: impl FnOnce(&str) -> Result<Vec<u8>>,
    ) -> Result<Option<PngResponse>> {
        if !allowed(path) {
            return Ok(None);
        }
        let cache = self.entry(|| {
            let mut hash = Sha256::new();
            hash.update(b"path-v1\0");
            hash.update((self.revision.len() as u64).to_be_bytes());
            hash.update(self.revision);
            hash.update(path);
            hex(hash.finalize())
        });
        let (bytes, fresh) = load(cache.as_deref(), || render(path))?;
        if !allowed(path) {
            return Ok(None);
        }
        Ok(Some(publish(cache.as_deref(), bytes, fresh)))
    }

    /// Cache an already authorized host's complete render inputs. The host must resolve
    /// and authorize the node tree on every request. Equal inputs can share across paths.
    pub fn render_node<'f>(
        &self,
        node: &Value,
        width: u32,
        height: u32,
        fonts: impl FnOnce() -> &'f Fonts,
    ) -> Result<PngResponse> {
        if !(16..=2048).contains(&width) || !(16..=2048).contains(&height) {
            return Err("image dimensions must be between 16 and 2048".into());
        }
        let cache = self.entry(|| node_key(self.revision, node, width, height));
        let (bytes, fresh) = load(cache.as_deref(), || {
            let node = Node::deserialize(node).map_err(|error| format!("Invalid image node: {error}"))?;
            png_with_fonts(node, width, height, Vec::new(), fonts())
        })?;
        Ok(publish(cache.as_deref(), bytes, fresh))
    }

    fn entry(&self, key: impl FnOnce() -> String) -> Option<PathBuf> {
        let root = self.root.filter(|_| !self.revision.is_empty())?;
        let key = key();
        Some(root.join(&key[..2]).join(format!("{key}.png")))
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

/// Determine the static file extension from a managed image's bytes, without trusting the URL or provider.
pub fn image_extension(bytes: &[u8]) -> Option<&'static str> {
    let ext = if bytes.starts_with(b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR")
        && bytes.ends_with(b"\x00\x00\x00\x00IEND\xaeB\x60\x82")
    {
        "png"
    } else if bytes.starts_with(b"\xff\xd8\xff") && bytes.ends_with(b"\xff\xd9") {
        "jpg"
    } else if bytes.starts_with(b"RIFF")
        && bytes.get(8..15) == Some(b"WEBPVP8")
        && u32::from_le_bytes(bytes[4..8].try_into().ok()?) as usize == bytes.len() - 8
    {
        "webp"
    } else {
        return None;
    };
    let size = imagesize::blob_size(bytes).ok()?;
    (size.width > 0 && size.height > 0).then_some(ext)
}

fn valid(bytes: &[u8]) -> bool {
    bytes.len() as u64 <= MAX_BYTES && image_extension(bytes) == Some("png")
}

fn load(cache: Option<&Path>, render: impl FnOnce() -> Result<Vec<u8>>) -> Result<(Vec<u8>, bool)> {
    if let Some(bytes) = cache.and_then(read_cache_entry) {
        return Ok((bytes, false));
    }
    let bytes = render()?;
    if !valid(&bytes) {
        return Err("image provider must return a PNG no larger than 20 MiB".into());
    }
    Ok((bytes, true))
}

fn publish(cache: Option<&Path>, bytes: Vec<u8>, fresh: bool) -> PngResponse {
    if fresh && let Some(path) = cache {
        write_cache_entry(path, &bytes);
    }
    PngResponse::new(bytes)
}

fn read_cache_entry(path: &Path) -> Option<Vec<u8>> {
    let file = File::open(path).ok()?;
    let mut bytes = Vec::new();
    (&file).take(MAX_BYTES + 1).read_to_end(&mut bytes).ok()?;
    if !valid(&bytes) {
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

    fn png() -> Vec<u8> {
        super::super::render_og_node_tree(&json!({"type":"container"}), 32, 32, vec![]).unwrap()
    }

    #[test]
    fn serve_authorizes_hits_and_misses_and_never_publishes_revoked_bytes() {
        let root = tempfile::tempdir().unwrap();
        let cache = PngCache {
            root: Some(root.path()),
            revision: "v1",
        };
        let path = "/cards/post";
        let allowed = std::cell::Cell::new(true);
        assert_eq!(
            cache
                .serve(
                    path,
                    |_| allowed.get(),
                    |_| {
                        allowed.set(false);
                        Ok(png())
                    }
                )
                .unwrap(),
            None
        );
        assert_eq!(fs::read_dir(root.path()).unwrap().count(), 0);

        let card = cache.serve(path, |_| true, |_| Ok(png())).unwrap().unwrap();
        assert_eq!(card.etag, format!("\"{}\"", hex(&Sha256::digest(&card.bytes)[..16])));
        assert_eq!(cache.serve(path, |_| false, |_| panic!()).unwrap(), None);
        assert_eq!(cache.serve(path, |p| p == path, |_| panic!()).unwrap(), Some(card));
        assert!(cache.serve("/cards/other", |_| true, |_| Ok(vec![])).is_err());

        let changed = PngCache {
            revision: "v2",
            ..cache
        };
        assert_eq!(
            changed.serve(path, |_| true, |_| Err("miss".into())).unwrap_err(),
            "miss"
        );
        let volatile = PngCache { revision: "", ..cache };
        volatile.serve(path, |_| true, |_| Ok(png())).unwrap().unwrap();
        assert_eq!(
            volatile.serve(path, |_| true, |_| Err("miss".into())).unwrap_err(),
            "miss"
        );
    }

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
