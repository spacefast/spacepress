import { resolveSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { parse } from '@wordpress/block-serialization-default-parser';
import { unlock } from '@spacepress-admin/admin-toolkit';
import { prepareLegacyContent } from './legacy-content';
import type { RouteCanvas } from '../../store/types';

// packages/block-serialization-default-parser/src/index.ts
type ParsedBlock = {
	blockName: string | null;
	attrs: Record< string, unknown > | null;
	innerBlocks: ParsedBlock[];
	innerHTML: string;
	innerContent: Array< string | null >;
};

// Every block, depth first, parents before their inner blocks.
function* walkBlocks( blocks: ParsedBlock[] ): Generator< ParsedBlock > {
	for ( const block of blocks ) {
		yield block;
		if ( block.innerBlocks ) {
			yield* walkBlocks( block.innerBlocks );
		}
	}
}

function getPostContentRaw( post: unknown ): string | undefined {
	if ( post && typeof post === 'object' && 'content' in post ) {
		const { content } = post;
		if ( content && typeof content === 'object' && 'raw' in content ) {
			return typeof content.raw === 'string' ? content.raw : undefined;
		}
	}
	return undefined;
}

function preloadBlockContent( content?: string ) {
	return content ? preloadBlocks( parse( content ) ) : undefined;
}

async function preloadBlocks( blocks: ParsedBlock[] ) {
	const promises: Promise< unknown >[] = [];
	for ( const block of walkBlocks( blocks ) ) {
		if ( block.blockName === 'core/navigation' ) {
			promises.push(
				resolveSelect( coreStore ).getEntityRecords( 'root', 'menu', {
					per_page: -1,
					context: 'view',
				} )
			);
			promises.push(
				resolveSelect( coreStore ).getEntityRecords(
					'postType',
					'page',
					{
						parent: 0,
						order: 'asc',
						orderby: 'id',
						per_page: -1,
						context: 'view',
					}
				)
			);
			// https://github.com/WordPress/gutenberg/blob/94af11b45d80ceb0a43cc82de6efed4aa71ccfc0/packages/block-library/src/navigation/use-navigation-menu.js#L47
			promises.push(
				resolveSelect( coreStore ).getEntityRecords(
					'postType',
					'wp_navigation',
					{
						per_page: 100,
						status: [ 'publish', 'draft' ],
						order: 'desc',
						orderby: 'date',
					}
				)
			);
			const ref = block.attrs?.ref;
			if ( typeof ref === 'string' || typeof ref === 'number' ) {
				promises.push(
					resolveSelect( coreStore )
						.getEntityRecord( 'postType', 'wp_navigation', ref, {
							context: 'edit',
						} )
						.then( ( post ) =>
							preloadBlockContent( getPostContentRaw( post ) )
						)
				);
			} else {
				/* eslint-disable @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-argument */
				promises.push(
					unlock( resolveSelect( coreStore ) )
						.getNavigationFallbackId()
						.then( ( id?: string ) =>
							resolveSelect( coreStore )
								.getEntityRecord(
									'postType',
									'wp_navigation',
									id,
									{ context: 'edit' }
								)
								.then( ( post: unknown ) =>
									preloadBlockContent(
										getPostContentRaw( post )
									)
								)
						)
				);
				/* eslint-enable @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-argument */
			}
		} else if ( block.blockName === 'core/page-list' ) {
			// https://github.com/WordPress/gutenberg/blob/94af11b45d80ceb0a43cc82de6efed4aa71ccfc0/packages/block-library/src/page-list/edit.js#L130
			promises.push(
				resolveSelect( coreStore ).getEntityRecords(
					'postType',
					'page',
					{
						per_page: 100,
						_fields: [
							'id',
							'link',
							'menu_order',
							'parent',
							'title',
							'type',
						],
						orderby: 'menu_order',
						order: 'asc',
					}
				)
			);
		}
	}

	return await Promise.all( promises );
}

async function preloadStylesPost( stylesPostId?: string | number ) {
	if ( ! stylesPostId ) {
		return;
	}

	return Promise.allSettled( [
		resolveSelect( coreStore ).canUser( 'update', {
			kind: 'root',
			name: 'globalStyles',
			id: stylesPostId,
		} ),
		resolveSelect( coreStore ).getEntityRecord(
			'root',
			'globalStyles',
			stylesPostId
		),
	] );
}

export class EditorAssetError extends Error {}

export async function canvasLoader(
	routeCanvas: RouteCanvas
): Promise< void > {
	if ( ! routeCanvas || 'url' in routeCanvas || ! routeCanvas.postId ) {
		return;
	}
	const { postType, postId } = routeCanvas;

	// These need no blocks, so they don't wait for the editor's files.
	const site = Promise.allSettled( [
		resolveSelect( coreStore ).canUser( 'update', {
			kind: 'root',
			name: 'site',
		} ),
		resolveSelect( coreStore )
			.__experimentalGetCurrentGlobalStylesId()
			.then( preloadStylesPost ),
		resolveSelect(
			coreStore
		).__experimentalGetCurrentThemeBaseGlobalStyles(),
	] );

	// Core-data parses and caches a post's blocks when resolving its record.
	// Register editor blocks before that first parse, including on direct loads.
	try {
		const { editorPost, loadEditorAssets } = await import( '@spacepress-admin/lazy-editor' );
		await loadEditorAssets( editorPost( postType, postId ) );
	} catch ( cause ) {
		throw new EditorAssetError( 'Could not load editor assets', { cause } );
	}

	await Promise.allSettled( [
		resolveSelect( coreStore )
			.getEntityRecord( 'postType', postType, postId )
			.then( ( post ) => {
				const raw = getPostContentRaw( post );
				const blocks = raw ? parse( raw ) : [];
				if ( raw && blocks.some( ( block ) => ! block.blockName && block.innerHTML.trim() ) ) {
					prepareLegacyContent( postType, postId, raw );
				}
				return preloadBlocks( blocks );
			} ),
		site,
	] );
}
