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

for project in examples/pantry examples/kitchen-sink examples/blog tests/showcase; do
  "$compiler" generate "$project" --frozen
  tsc -p "$project"
done
tsc -p examples/blog/client-tests
