/**
 * The `message` of a caught error when it is a string, otherwise a fallback.
 *
 * @param error    The caught error value.
 * @param fallback Message to use when the error has no string `message`.
 * @return The error's message or the fallback.
 */
export function errorMessage( error: unknown, fallback: string ): string {
	return error &&
		typeof error === 'object' &&
		'message' in error &&
		typeof error.message === 'string'
		? error.message
		: fallback;
}
