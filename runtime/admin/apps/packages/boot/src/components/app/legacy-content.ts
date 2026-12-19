import { createBlock, getBlockContent, parse, rawHandler } from '@wordpress/blocks';
import { store as coreStore } from '@wordpress/core-data';
import { dispatch, select } from '@wordpress/data';
import { isDocumentPostType } from './document-post-type';

declare global {
	interface Window {
		_wpCollaborationEnabled?: boolean;
		__experimentalEnableRealTimeCollaboration?: boolean;
	}
}

// Raw transforms are designed for imports and may drop attributes or comments.
// Only accept them when they preserve each fragment, allowing Gutenberg's
// standard heading class, paragraph wrapper and whitespace between blocks.
function convertFragment( html: string ) {
	const blocks = rawHandler( { HTML: html } );
	let remaining = html;
	for ( const block of blocks ) {
		const markup = getBlockContent( block );
		if ( blocks.length === 1 && markup === `<p>${ html }</p>` ) {
			return blocks;
		}
		const source = remaining.startsWith( markup )
			? markup
			: markup.replace( /^(<h[1-6]) class="wp-block-heading">/, '$1>' );
		if ( ! source || ! remaining.startsWith( source ) ) break;
		remaining = remaining.slice( source.length ).trimStart();
	}
	if ( ! remaining ) return blocks;

	// Older WordPress versions store HTML in an attribute. Setting it on
	// newer versions would trigger a migration as soon as the editor opens.
	const custom = createBlock( 'core/html', {}, [], [ html ] );
	return [ custom.innerContent ? custom : createBlock( 'core/html', { content: html } ) ];
}

export function prepareLegacyContent(
	postType: string,
	postId: string,
	content: string
) {
	if ( ! isDocumentPostType( postType ) ) return;
	const core = select( coreStore );
	const config = core.getEntityConfig( 'postType', postType );
	// Even undo-ignored edits are broadcast to collaborators on synced records.
	if (
		! config?.transientEdits?.blocks ||
		( config.syncConfig && ( window._wpCollaborationEnabled ||
			window.__experimentalEnableRealTimeCollaboration ) ) ||
		core.getEntityRecordEdits( 'postType', postType, postId )
	) return;

	// Without TinyMCE, Gutenberg represents undelimited fragments as unnamed
	// missing blocks. Leave real plugin blocks and their delimiters alone.
	const blocks = parse( content ).flatMap( ( block ) => {
		if (
			block.name === 'core/missing' &&
			! block.attributes.originalName &&
			block.originalContent
		) {
			return convertFragment( block.originalContent );
		}
		return [ block ];
	} );
	// Only seed the transient block model. Gutenberg creates a content edit
	// on the first user change, keeping the raw post and undo history intact.
	void dispatch( coreStore ).editEntityRecord(
		'postType', postType, postId, { blocks }, { undoIgnore: true }
	);
}
