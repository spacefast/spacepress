# Shared by the tests/wp lane scripts (`source "<tests/wp>/lane.sh"`): the repository and cargo target
# paths, and the helpers every lane uses to talk to the harness and report.
lane_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo="$(cd "$lane_dir/../.." && pwd)"
target="${CARGO_TARGET_DIR:-$repo/target}"
[[ $target == /* ]] || target="$repo/$target"

fail() { echo "not ok: $*" >&2; exit 1; }
ok() { echo "ok: $*"; }
wp() { "$lane_dir/harness.sh" wp "$@"; }
# A value from JSON on stdin by dotted path (list indexes are numbers); objects, lists, booleans and
# null print as JSON, everything else as text.
json() { python3 -c 'import json,sys; v=json.load(sys.stdin)
for k in sys.argv[1].split("."): v=v[int(k)] if isinstance(v,list) else v[k]
print(v if not isinstance(v,(dict,list,bool)) and v is not None else json.dumps(v))' "$1"; }
