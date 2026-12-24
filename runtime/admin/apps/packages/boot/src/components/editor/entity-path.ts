/**
 * The editor's address for a record: its collection's screen, or WordPress's own. Read from the
 * page's bootstrap, because the schema package is too large to load for one address.
 */
export function entityEditorPath( postType: string, postId: string ): string {
	const { native = {} } = ( window.spAdmin ?? {} ) as { native?: Record< string, { postType: string } > };
	const collection = Object.keys( native ).find( ( name ) => native[ name ].postType === postType );
	return collection
		? `/collections/${ encodeURIComponent( collection ) }/${ encodeURIComponent( postId ) }`
		: `/types/${ encodeURIComponent( postType ) }/edit/${ encodeURIComponent( postId ) }`;
}
