// Only the server knows whether the Reading settings or an app route owns /.
export function canPreviewHome(): boolean {
	const boot = window.spAdmin;
	return (
		!! boot &&
		typeof boot === 'object' &&
		'canPreviewHome' in boot &&
		boot.canPreviewHome === true
	);
}
