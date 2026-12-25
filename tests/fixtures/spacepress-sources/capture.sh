#!/usr/bin/env bash
# Captures one fixture set of the kept-source suite (README.md): for each example, the source bundle
# `spacepress sources` writes and the baseline `spacepress compile-sources` leaves (snapshot, migrations,
# storage.json), with the compiler built from the commit checked out at the repository root.
#
#   tests/fixtures/spacepress-sources/capture.sh <label>          # e.g. head
#
# Until the first release is tagged, a PR that deliberately changes what the authoring surface accepts
# reruns this for `head` and adds a row to the README's table of breaks. A release adds its own label,
# captured once and never again.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
repo="$(cd "$here/../../.." && pwd)"
label="${1:?usage: capture.sh <label>}"
cd "$repo"
cargo build -q --bin spacepress
first="${CARGO_TARGET_DIR:-target}/debug/spacepress"
[[ $first == /* ]] || first="$repo/$first"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
rm -rf "${here:?}/$label"
for app in pantry blog full-site; do
  out="$here/$label/$app"
  mkdir -p "$out"
  "$first" sources "examples/$app" --out "$out/sources" >/dev/null
  "$first" compile-sources "$out/sources" "$work/$app" "$out/sources" >/dev/null
  mkdir -p "$out/baseline"
  cp -r "$work/$app/migrations" "$out/baseline/migrations"
  cp "$work/$app/snapshot.json" "$work/$app/storage.json" "$out/baseline/"
  # What recompiling the capture against its own baseline plans: no new migration, normally.
  "$first" compile-sources "$out/sources" "$work/$app-again" "$out/sources" "$work/$app" >/dev/null
  python3 - "$work/$app/migrations" "$work/$app-again/migrations" > "$out/plan.json" <<'PY'
import json,os,sys
def walk(root):
    res = {}
    for dirpath, _, filenames in os.walk(root):
        for f in filenames:
            full = os.path.join(dirpath, f)
            rel = os.path.relpath(full, root).replace(os.sep, "/")
            res[rel] = open(full).read()
    return res
before = walk(sys.argv[1]); after = walk(sys.argv[2])
# A migration's ID starts with the time it was planned: the same plan has another one on every run.
time = "YYYYMMDDhhmmss"
print(json.dumps([{"file": time + f[len(time):], "sql": after[f].replace(f[:len(time)], time)} for f in sorted(after) if f not in before], indent=1))
PY
done
echo "captured $label at $(git rev-parse --short HEAD)"
