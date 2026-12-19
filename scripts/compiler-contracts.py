#!/usr/bin/env python3
"""Generate/check the documented, fixture-backed compiler compatibility inventory."""
import argparse
import functools
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REGISTRY = ROOT / "tests/compatibility/registry.json"
OUTPUT = ROOT / "www/content/docs/reference/language-support.md"


@functools.cache
def test_names(evidence):
    """The `fn` names declared in one Rust test file, read once per file."""
    return set(re.findall(r"\n\s*fn (\w+)\(", (ROOT / evidence).read_text()))


def render():
    registry = json.loads(REGISTRY.read_text())
    assert registry["version"] == 1
    ids = set()
    lines = [
        "---",
        "uid: zr_c6c11b99cba5510e6b91",
        "title: Tested Compiler Compatibility",
        "description: Find the TypeScript features SpacePress supports, differences from JavaScript and compiler diagnostics.",
        "order: 2",
        "status: published",
        "publishedAt: 2026-11-21T09:22:00.000Z",
        "---",
    ]
    groups = {
        "supported": (
            "Supported features",
            "Each entry links to a compiler compatibility test. Check the [differences from JavaScript]"
            "(#differences-from-javascript) for runtime limits, or [find a diagnostic](#compiler-diagnostics) by code.",
        ),
        "divergence": (
            "Differences from JavaScript",
            "These expressions compile, but their results can differ from JavaScript. Check the limits before using them.",
        ),
        "refused": (
            "Compiler diagnostics",
            "Look up the code from `spacepress check` to see which pattern triggered it and how to rewrite it.",
        ),
    }
    by_status = {status: [] for status in groups}
    for entry in registry["entries"]:
        identity = entry["id"]
        assert identity not in ids, f"duplicate ID: {identity}"
        ids.add(identity)
        status = entry["status"]
        assert status in groups
        evidence = entry["fixture"] if status == "refused" else entry["evidence"]
        assert (ROOT / evidence).exists(), f"missing evidence: {evidence}"
        if status == "refused":
            assert (ROOT / evidence / "spacepress.config.ts").is_file()
            assert entry["code"].startswith("F") and entry["message"]
        if status != "refused":
            test = entry["test"]
            assert test in test_names(evidence), f"missing test: {test}"
        by_status[status].append(entry)
    for status, (heading, intro) in groups.items():
        lines += [f"## {heading}", "", intro, ""]
        for entry in sorted(by_status[status], key=lambda item: item["id"]):
            evidence = entry["fixture"] if status == "refused" else entry["evidence"]
            lines += [f"### {entry['id']}", ""]
            if status == "refused":
                lines += [f"Diagnostic `{entry['code']}`", ""]
            url = f"https://github.com/spacefast/spacepress/{'tree' if status == 'refused' else 'blob'}/main/{evidence}"
            label = evidence if status == "refused" else entry["test"]
            lines += [entry["guidance"], "", f"[Test `{label}`]({url})", ""]
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    expected = render()
    if args.check:
        if not OUTPUT.exists() or OUTPUT.read_text() != expected:
            parser.exit(1, "language-support.md is stale; run python3 scripts/compiler-contracts.py\n")
    else:
        OUTPUT.write_text(expected)


if __name__ == "__main__":
    main()
