//! How much CSS a project's stylesheets may turn into.

use crate::{At, Refusal};
use std::{
    collections::HashSet,
    path::{Path, PathBuf},
};

/// What a few lines of CSS can multiply.
#[derive(Debug, Clone, Copy)]
pub enum Growth {
    /// An `@import` of a file that was read before.
    Import,
    /// Nested rules, written out with the selectors around them.
    Nesting,
    /// `composes`, which gives a class the names of every class it reaches.
    Composes,
}

/// One allowance for the whole program. A step takes from it what it makes beyond its input, so a
/// large project doesn't use it up. Only repetition does.
#[derive(Debug)]
pub struct Budget {
    left: usize,
    /// Every stylesheet read.
    seen: HashSet<PathBuf>,
}

impl Default for Budget {
    fn default() -> Self {
        Budget {
            left: Self::SIZE,
            seen: HashSet::new(),
        }
    }
}

impl Budget {
    /// The most that a real package was seen to take is 2.2 MB, so this has room for 29 of them. All
    /// of it, spent on the costliest input found, was 3 seconds and 2.2 GB of memory.
    pub const SIZE: usize = 64 * 1024 * 1024;

    /// One that a test empties quickly.
    #[cfg(test)]
    pub(crate) fn small() -> Self {
        Budget {
            left: 1024 * 1024,
            ..Default::default()
        }
    }

    /// Whether this is the first time `path` is read.
    pub(crate) fn first(&mut self, path: &Path) -> bool {
        self.seen.insert(path.to_path_buf())
    }

    /// Takes `bytes`, or returns false when fewer are left.
    pub(crate) fn has(&mut self, bytes: usize) -> bool {
        let left = self.left.checked_sub(bytes);
        self.left = left.unwrap_or(0);
        left.is_some()
    }

    /// How many bytes are left.
    pub fn left(&self) -> usize {
        self.left
    }

    pub(crate) fn is_empty(&self) -> bool {
        self.left == 0
    }

    /// Takes `bytes`, or refuses what is at `at`.
    pub fn take(&mut self, bytes: usize, growth: Growth, at: At) -> Result<(), Refusal> {
        if self.has(bytes) {
            Ok(())
        } else {
            Err(Self::refusal(growth, at))
        }
    }

    pub(crate) fn refusal(growth: Growth, at: At) -> Refusal {
        let (what, help) = match growth {
            Growth::Import => (
                "this `@import` reads a file again",
                "import each file once, in the stylesheet that needs it first",
            ),
            Growth::Nesting => (
                "this rule grows when its nesting is written out",
                "nest fewer rules in each other, or write `&` once in a selector",
            ),
            Growth::Composes => (
                "this `composes` gives many classes the same names",
                "compose one class that has the shared rules",
            ),
        };
        Refusal {
            at,
            message: format!(
                "{what}, and the project's stylesheets already repeat {} MB of CSS",
                Self::SIZE / 1024 / 1024
            ),
            help,
        }
    }
}
