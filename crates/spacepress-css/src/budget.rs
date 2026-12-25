//! How much CSS a project's stylesheets may turn into.

use crate::{At, Refusal};
use indexmap::IndexMap;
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
    /// What each stylesheet took, by the name the host gives it.
    taken: IndexMap<String, usize>,
    /// The place in `taken` of the stylesheet that takes now.
    current: usize,
    /// The step that wanted more than was left.
    spent: Option<Refusal>,
}

impl Default for Budget {
    fn default() -> Self {
        Budget {
            left: Self::SIZE,
            seen: HashSet::new(),
            taken: IndexMap::new(),
            current: 0,
            spent: None,
        }
    }
}

impl Budget {
    /// The most that a real package was seen to take is 2.2 MB, so this has room for 14 of them. All
    /// of it, spent on the costliest input found, was 3 seconds and 0.9 GB of memory.
    pub const SIZE: usize = 32 * 1024 * 1024;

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

    /// What is taken from now on is for `stylesheet`.
    pub fn charge(&mut self, stylesheet: &str) {
        let entry = self.taken.entry(stylesheet.to_string());
        self.current = entry.index();
        entry.or_default();
    }

    /// Takes `bytes`, or returns false when fewer are left.
    pub(crate) fn has(&mut self, bytes: usize) -> bool {
        let taken = bytes.min(self.left);
        self.left -= taken;
        if let Some((_, total)) = self.taken.get_index_mut(self.current) {
            *total += taken;
        }
        taken == bytes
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
            Err(self.refuse(growth, at))
        }
    }

    /// Why no stylesheet can be read any more.
    pub fn spent(&self) -> Option<&Refusal> {
        self.spent.as_ref()
    }

    /// Refuses what is at `at`. Everything after it gets the same refusal.
    pub(crate) fn refuse(&mut self, growth: Growth, at: At) -> Refusal {
        let largest = self.largest();
        self.spent
            .get_or_insert_with(|| Self::refusal(growth, at, &largest))
            .clone()
    }

    /// The three stylesheets that took the most, with their share.
    fn largest(&self) -> String {
        let mut taken: Vec<_> = self.taken.iter().filter(|(_, bytes)| **bytes > 0).collect();
        taken.sort_by_key(|(_, bytes)| std::cmp::Reverse(**bytes));
        let all: usize = self.taken.values().sum();
        let share = |(name, bytes): &(&String, &usize)| format!("{name} ({:.1}%)", **bytes as f64 * 100.0 / all as f64);
        taken.iter().take(3).map(share).collect::<Vec<_>>().join(", ")
    }

    fn refusal(growth: Growth, at: At, largest: &str) -> Refusal {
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
                "{what}, and the project's stylesheets already repeat {} MB of CSS. The largest shares: {largest}",
                Self::SIZE / 1024 / 1024
            ),
            help,
        }
    }
}
