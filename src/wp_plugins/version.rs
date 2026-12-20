//! WordPress uses PHP version_compare ordering, rather than SemVer.
use std::cmp::Ordering;

fn components(version: &str) -> Vec<String> {
    let mut canonical = String::new();
    for ch in version.chars() {
        if !ch.is_ascii_alphanumeric() {
            if !canonical.ends_with('.') {
                canonical.push('.');
            }
        } else {
            // `canonical` holds only alphanumerics and '.', so its last char is the previous part's.
            if canonical.ends_with(|p: char| p != '.' && p.is_ascii_digit() != ch.is_ascii_digit()) {
                canonical.push('.');
            }
            canonical.push(ch);
        }
    }
    canonical.trim_end_matches('.').split('.').map(str::to_string).collect()
}

/// PHP orders special forms dev < alpha = a < beta = b < RC = rc < # < pl = p, matching by prefix
/// with case-sensitive RC/rc aliases. Parts are alphanumeric only, so the one-letter prefixes
/// already cover alpha, beta and pl, and `#` is the rank of a missing part (see `trailing`).
fn special(part: &str) -> i8 {
    [("dev", 0), ("a", 1), ("b", 2), ("RC", 3), ("rc", 3), ("p", 5)]
        .into_iter()
        .find_map(|(prefix, rank)| part.starts_with(prefix).then_some(rank))
        .unwrap_or(-1)
}

/// The rank PHP gives `#`, which sits between the special forms and also stands in for a missing part.
const MISSING: i8 = 4;

fn numeric(part: &str) -> bool {
    part.as_bytes().first().is_some_and(u8::is_ascii_digit)
}

fn rank(part: &str) -> i8 {
    if numeric(part) { MISSING } else { special(part) }
}

fn part_cmp(a: &str, b: &str) -> Ordering {
    if numeric(a) && numeric(b) {
        let a = a.trim_start_matches('0');
        let b = b.trim_start_matches('0');
        a.len().cmp(&b.len()).then_with(|| a.cmp(b))
    } else {
        rank(a).cmp(&rank(b))
    }
}

/// A part compared with the missing part on the other side: numbers win, special forms rank against `#`.
fn trailing(part: &str) -> Ordering {
    if numeric(part) {
        Ordering::Greater
    } else {
        special(part).cmp(&MISSING)
    }
}

/// Reusable platform floor comparator for resolver, doctor, and harness metadata.
/// Mirrors PHP version_compare for validated WordPress plugin versions (including RC/beta/pl).
pub fn at_least(actual: &str, minimum: &str) -> bool {
    compare(actual, minimum) != Ordering::Less
}

pub fn compare(a: &str, b: &str) -> Ordering {
    let a = components(a);
    let b = components(b);
    (0..a.len().max(b.len()))
        .map(|i| match (a.get(i), b.get(i)) {
            (Some(a), Some(b)) => part_cmp(a, b),
            (Some(a), None) => trailing(a),
            (None, Some(b)) => trailing(b).reverse(),
            (None, None) => unreachable!("index is below the longer length"),
        })
        .find(|order| order.is_ne())
        .unwrap_or(Ordering::Equal)
}

pub(super) fn valid(s: &str) -> bool {
    numeric(s) && s.len() <= 64 && s.bytes().all(|b| b.is_ascii_alphanumeric() || b"._+-".contains(&b))
}

#[cfg(feature = "cli")]
pub(super) fn header_matches(header: &str, declared: &str) -> bool {
    if header == declared {
        return true;
    }
    // WordPress.org sometimes names a 3.9 ZIP whose header is 3.9.0.
    fn numeric_parts(s: &str) -> Option<Vec<u64>> {
        let mut parts: Vec<u64> = s
            .split('.')
            .map(str::parse)
            .collect::<std::result::Result<_, _>>()
            .ok()?;
        while parts.last() == Some(&0) {
            parts.pop();
        }
        Some(parts)
    }
    match (numeric_parts(header), numeric_parts(declared)) {
        (Some(a), Some(b)) => a == b,
        _ => false,
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn platform_order_agrees_with_real_php_version_compare() {
        let versions = [
            "3.9",
            "3.9.0",
            "3.9.0.1",
            "3.9-dev",
            "3.9alpha2",
            "3.9-beta1",
            "3.9RC1",
            "3.9rc2",
            "3.9pl1",
            "3.10",
            "4.2.0",
            "4.2.0+build",
            "4.2.0_1",
        ];
        let pairs: Vec<_> = versions
            .iter()
            .flat_map(|a| versions.iter().map(move |b| [*a, *b]))
            .collect();
        let input = serde_json::to_string(&pairs).unwrap();
        let result = std::process::Command::new("php")
            .args([
                "-r",
                "foreach(json_decode($argv[1],true) as [$a,$b]) echo version_compare($a,$b),\"\\n\";",
                &input,
            ])
            .output()
            .unwrap();
        assert!(result.status.success());
        let results = String::from_utf8(result.stdout).unwrap();
        for (pair, expected) in pairs.iter().zip(results.lines()) {
            let expected: i8 = expected.parse().unwrap();
            assert_eq!(
                compare(pair[0], pair[1]),
                expected.cmp(&0),
                "{} vs {}",
                pair[0],
                pair[1]
            );
        }
    }
}
