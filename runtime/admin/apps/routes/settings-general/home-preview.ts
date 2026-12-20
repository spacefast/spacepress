// Reads a boolean flag the server put on the admin boot object.
export function bootFlag( name: string ): boolean {
	const boot = window.spAdmin;
	return (
		!! boot &&
		typeof boot === 'object' &&
		name in boot &&
		( boot as Record< string, unknown > )[ name ] === true
	);
}

// Only the server knows whether the Reading settings or an app route owns /.
export function canPreviewHome(): boolean {
	return bootFlag( 'canPreviewHome' );
}
