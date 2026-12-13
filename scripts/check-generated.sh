#!/usr/bin/env bash
# Build examples and check that their migrations and locks are current.
# Reproducible outputs are ignored and may be absent on a fresh checkout.
#
#   scripts/check-generated.sh [path/to/spacepress]
set -euo pipefail
# Examples must build as users build them: with locales turned off (docs/decisions/2026-11-17-locales-off.md).
unset SPACEPRESS_LOCALES
root=$(cd "$(dirname "$0")/.." && pwd)
cd "$root"
first=$(realpath -- "${1:-target/debug/spacepress}")
[[ -x $first ]] || { echo "no spacepress binary at $first" >&2; exit 2; }
out=$(mktemp -d)
trap 'rm -rf -- "$out"' EXIT

mapfile -t projects < <(git ls-files -- 'examples/*/spacepress.config.ts' 'tests/site/spacepress.config.ts' 'tests/showcase/spacepress.config.ts' | sed 's|/spacepress.config.ts$||')
((${#projects[@]})) || { echo "no example projects found" >&2; exit 2; }

failed=()
for dir in "${projects[@]}"; do
	# An example that reads npm packages as sources installs its locked packages first.
	for lockdir in "$dir" "$(dirname "$dir")"; do
		if [[ -f "$lockdir/package-lock.json" && ! -d "$lockdir/node_modules" && "$lockdir" != examples ]]; then
			npm ci --prefix "$lockdir" --ignore-scripts --no-audit --no-fund --silent
		fi
	done
	if ! log=$("$first" build "$dir" --out "$out/$dir" --quiet 2>&1); then
		echo "FAIL  $dir: spacepress build failed"
		echo "$log" | sed 's/^/      /'
		failed+=("$dir")
		rm -rf -- "${out:?}/$dir"
		continue
	fi
	rm -rf -- "${out:?}/$dir"
	changes=$(git status --porcelain -- "$dir/sp/_generated")
	if [[ -n $changes ]]; then
		echo "STALE $dir"
		echo "$changes" | sed 's/^/      /'
		failed+=("$dir")
	else
		echo "ok    $dir"
	fi
done

if ((${#failed[@]})); then
	git diff --stat -- "${failed[@]/%//sp/_generated}"
	echo "${#failed[@]} example(s) have stale migrations or locks: run \`spacepress build <dir>\` in ${failed[*]} and review the migrations and locks"
	exit 1
fi
