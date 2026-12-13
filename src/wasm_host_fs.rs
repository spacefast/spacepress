//! Synchronous host filesystem. Each import returns a sp_alloc-owned, length-prefixed
//! UTF-8 JSON result: {data: value} or {error: {kind, message}}. No WASI dependency.
//! The read_file_bytes data is a standard base64 string.
//!
//! Each `Host` instance lives for one WASM operation (`sp_sources` / `sp_check`) and caches
//! `stat`, `canonicalize`, `read_dir`, and `read` results on the Rust side so repeated path
//! lookups cross the WASM↔JS boundary at most once.
use crate::loader::Fs;
use serde::{Deserialize, de::DeserializeOwned};
use std::{
    cell::RefCell,
    collections::HashMap,
    io,
    path::{Path, PathBuf},
};

#[link(wasm_import_module = "host")]
unsafe extern "C" {
    fn read_file_bytes(path: *const u8, len: usize) -> *mut u8;
    fn stat(path: *const u8, len: usize) -> *mut u8;
    fn canonicalize(path: *const u8, len: usize) -> *mut u8;
    fn read_dir(path: *const u8, len: usize) -> *mut u8;
}

#[derive(Clone, Copy, Deserialize)]
struct Stat {
    #[serde(default)]
    file: bool,
    #[serde(default)]
    directory: bool,
    #[serde(default)]
    symlink: bool,
}

type CachedResult<T> = Result<T, (io::ErrorKind, String)>;

fn to_cached<T>(res: io::Result<T>) -> CachedResult<T> {
    res.map_err(|e| (e.kind(), e.to_string()))
}

fn from_cached<T: Clone>(res: &CachedResult<T>) -> io::Result<T> {
    res.clone().map_err(|(kind, msg)| io::Error::new(kind, msg))
}

fn call<T: DeserializeOwned>(
    path: &Path,
    operation: unsafe extern "C" fn(*const u8, usize) -> *mut u8,
) -> io::Result<T> {
    let path = path.to_str().ok_or_else(|| io::Error::other("non-UTF-8 path"))?;
    let ptr = unsafe { operation(path.as_ptr(), path.len()) };
    let len = unsafe { u32::from_le_bytes(std::slice::from_raw_parts(ptr, 4).try_into().unwrap()) } as usize;
    let bytes = unsafe { Vec::from_raw_parts(ptr, len + 4, len + 4) };
    let value: serde_json::Value = serde_json::from_slice(&bytes[4..]).map_err(io::Error::other)?;
    if let Some(error) = value.get("error") {
        let kind = match error["kind"].as_str() {
            Some("ENOENT") => io::ErrorKind::NotFound,
            Some("EACCES") => io::ErrorKind::PermissionDenied,
            _ => io::ErrorKind::Other,
        };
        return Err(io::Error::new(
            kind,
            error["message"].as_str().unwrap_or("host filesystem error").to_owned(),
        ));
    }
    serde_json::from_value(value["data"].clone()).map_err(io::Error::other)
}

#[derive(Default)]
pub struct Host {
    stat: RefCell<HashMap<PathBuf, Option<Stat>>>,
    canonicalize: RefCell<HashMap<PathBuf, CachedResult<PathBuf>>>,
    read_dir: RefCell<HashMap<PathBuf, CachedResult<Vec<PathBuf>>>>,
    read: RefCell<HashMap<PathBuf, CachedResult<Vec<u8>>>>,
}

impl Host {
    pub fn new() -> Self {
        Self::default()
    }

    fn stat_cached(&self, path: &Path) -> Option<Stat> {
        if let Some(&cached) = self.stat.borrow().get(path) {
            return cached;
        }
        let fetched = call::<Stat>(path, stat).ok();
        self.stat.borrow_mut().insert(path.to_path_buf(), fetched);
        fetched
    }
}

impl Fs for Host {
    fn read_to_string(&self, path: &Path) -> io::Result<String> {
        String::from_utf8(self.read(path)?)
            .map_err(|_| io::Error::new(io::ErrorKind::InvalidData, "stream did not contain valid UTF-8"))
    }
    fn read(&self, path: &Path) -> io::Result<Vec<u8>> {
        if let Some(cached) = self.read.borrow().get(path) {
            return from_cached(cached);
        }
        let fetched = call::<String>(path, read_file_bytes).and_then(|encoded| {
            crate::assets::base64_decode(&encoded)
                .ok_or_else(|| io::Error::new(io::ErrorKind::InvalidData, "host file response is not base64"))
        });
        let cached = to_cached(fetched);
        let res = from_cached(&cached);
        self.read.borrow_mut().insert(path.to_path_buf(), cached);
        res
    }
    fn canonicalize(&self, path: &Path) -> io::Result<PathBuf> {
        if let Some(cached) = self.canonicalize.borrow().get(path) {
            return from_cached(cached);
        }
        let cached = to_cached(call(path, canonicalize));
        let res = from_cached(&cached);
        self.canonicalize.borrow_mut().insert(path.to_path_buf(), cached);
        res
    }
    fn read_dir(&self, path: &Path) -> io::Result<Vec<PathBuf>> {
        if let Some(cached) = self.read_dir.borrow().get(path) {
            return from_cached(cached);
        }
        let cached = to_cached(call(path, read_dir));
        let res = from_cached(&cached);
        self.read_dir.borrow_mut().insert(path.to_path_buf(), cached);
        res
    }
    fn is_file(&self, path: &Path) -> bool {
        self.stat_cached(path).is_some_and(|s| s.file)
    }
    fn is_dir(&self, path: &Path) -> bool {
        self.stat_cached(path).is_some_and(|s| s.directory)
    }
    fn is_symlink(&self, path: &Path) -> bool {
        self.stat_cached(path).is_some_and(|s| s.symlink)
    }
    fn exists(&self, path: &Path) -> bool {
        self.stat_cached(path).is_some()
    }
}
