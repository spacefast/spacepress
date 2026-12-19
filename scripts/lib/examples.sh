# Sourced by scripts/check-examples.sh and scripts/check-generated.sh.

# An example that reads npm packages as sources has a package-lock.json in its own directory or
# the one above it. Install those locked packages once, before the example is compiled.
install_locked() {
	local lockdir
	for lockdir in "$1" "$(dirname "$1")"; do
		if [[ -f "$lockdir/package-lock.json" && ! -d "$lockdir/node_modules" && "$lockdir" != examples ]]; then
			npm ci --prefix "$lockdir" --ignore-scripts --no-audit --no-fund --silent
		fi
	done
}
