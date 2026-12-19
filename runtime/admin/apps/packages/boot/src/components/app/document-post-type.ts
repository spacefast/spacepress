/**
 * Whether a post type holds documents people write: not WordPress's internal
 * `wp_*` types (templates, navigation, global styles) and not attachments.
 */
export function isDocumentPostType( name: string ): boolean {
	return name !== 'attachment' && ! name.startsWith( 'wp_' );
}
