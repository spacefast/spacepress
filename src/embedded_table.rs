//! Lazy zlib-decompressed static `(path, text)` tables built by `build.rs`.
//! Keeps embedded documentation, skills, and TypeScript declarations compressed in the binary and
//! inflates each table once on first use without leaking heap allocations.

use flate2::read::ZlibDecoder;
use std::io::Read as _;
use std::sync::OnceLock;

pub(crate) struct EmbeddedTable {
    compressed: &'static [u8],
    text: OnceLock<String>,
    entries: OnceLock<Vec<(&'static str, &'static str)>>,
}

impl EmbeddedTable {
    pub(crate) const fn new(compressed: &'static [u8]) -> Self {
        Self {
            compressed,
            text: OnceLock::new(),
            entries: OnceLock::new(),
        }
    }

    pub(crate) fn entries(&'static self) -> &'static [(&'static str, &'static str)] {
        self.entries
            .get_or_init(|| {
                let mut decoder = ZlibDecoder::new(self.compressed);
                let mut raw = Vec::new();
                decoder.read_to_end(&mut raw).expect("decompress embedded table");
                let count = u32::from_le_bytes(raw[0..4].try_into().expect("table count")) as usize;
                let header_end = 4 + count * 8;
                let mut lengths = Vec::with_capacity(count);
                let mut at = 4;
                for _ in 0..count {
                    let path_len = u32::from_le_bytes(raw[at..at + 4].try_into().expect("path len")) as usize;
                    let text_len = u32::from_le_bytes(raw[at + 4..at + 8].try_into().expect("text len")) as usize;
                    lengths.push((path_len, text_len));
                    at += 8;
                }
                let text = String::from_utf8(raw.split_off(header_end)).expect("embedded table UTF-8");
                let stored = self.text.get_or_init(|| text);
                let mut out = Vec::with_capacity(count);
                let mut cursor = 0;
                for (path_len, text_len) in lengths {
                    let path = &stored[cursor..cursor + path_len];
                    cursor += path_len;
                    let body = &stored[cursor..cursor + text_len];
                    cursor += text_len;
                    out.push((path, body));
                }
                out
            })
            .as_slice()
    }
}
