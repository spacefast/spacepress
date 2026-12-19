#!/usr/bin/env bash
# Type-check the examples using the same local files an editor sees after a fresh clone.
set -euo pipefail
unset SPACEPRESS_LOCALES
cd "$(dirname "$0")/.."
compiler=${1:-target/debug/spacepress}
tracked=$(git ls-files --cached --ignored --exclude-standard -- '*/sp/_generated/*')
if [[ -n $tracked ]]; then
  printf 'Remove generated output from Git:\n%s\n' "$tracked" >&2
  exit 1
fi

logdir=$(mktemp -d)
trap 'rm -rf "$logdir"' EXIT

check_project() {
  local project=$1
  local safe=${project//\//_}
  {
    "$compiler" generate "$project" --frozen
    tsc -p "$project"
    if [[ $project == examples/blog ]]; then
      tsc -p examples/blog/client-tests
    fi
  } >"$logdir/$safe.log" 2>&1
}

pids=()
projects=(examples/pantry examples/kitchen-sink examples/blog tests/showcase)
for project in "${projects[@]}"; do
  check_project "$project" &
  pids+=("$!")
done

status=0
for i in "${!projects[@]}"; do
  project="${projects[$i]}"
  safe=${project//\//_}
  if ! wait "${pids[$i]}"; then
    status=1
  fi
  cat "$logdir/$safe.log"
done

exit "$status"
