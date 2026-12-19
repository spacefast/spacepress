/**
 * Whether a dynamic `import()` result has a default export.
 *
 * @param module The imported module namespace.
 */
export function hasDefaultExport(
	module: unknown
): module is { default: unknown } {
	return typeof module === 'object' && module !== null && 'default' in module;
}
