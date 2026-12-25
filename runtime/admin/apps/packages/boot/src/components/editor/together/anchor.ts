import { store as blockStore } from '@wordpress/block-editor';
import type { useRegistry } from '@wordpress/data';
import type { Anchor, RelativePosition, Room, State, YBlock, YBlocks, YType } from './rooms';

type Registry = ReturnType< typeof useRegistry >;
export const FIELD = '[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]';
export const fieldPath = ( element: Element ) => element.getAttribute( 'data-sp-edit' ) ?? element.getAttribute( 'data-sp-edit-media' ) ?? element.getAttribute( 'data-sp-edit-url' ) ?? '';
export function fieldIn( root: ParentNode, path: string ) {
	const at = CSS.escape( path );
	return root.querySelector( `[data-sp-edit="${ at }"], [data-sp-edit-media="${ at }"], [data-sp-edit-url="${ at }"]` );
}
export const blockElement = ( body: HTMLElement, id: string ) => body.querySelector( `[data-block="${ CSS.escape( id ) }"]` );

// Block IDs are each editor's own. The document gives a block one place that all of them know.
function positionOf( registry: Registry, { doc, Y }: Room, clientId: string ): { block: RelativePosition; name: string } | null {
	const blocks = registry.select( blockStore );
	const name = blocks.getBlockName( clientId );
	let list = doc.getMap( 'document' ).get( 'blocks' ) as YBlocks | undefined;
	const path = [ ...blocks.getBlockParents( clientId ), clientId ].map( ( id: string ) => blocks.getBlockIndex( id ) );
	for ( const [ depth, index ] of path.entries() ) {
		const block = list && index < list.length ? list.get( index ) : undefined;
		if ( ! list || ! block ) return null;
		if ( depth === path.length - 1 ) return name && block.get( 'name' ) === name ? { block: Y.createRelativePositionFromTypeIndex( list, index ), name } : null;
		list = block.get( 'innerBlocks' ) as YBlocks | undefined;
	}
	return null;
}

/** The block at a place in the document, as this editor knows it. */
export function blockAt( registry: Registry, room: Room, position: RelativePosition, name?: string ): string | null {
	const { Y, doc } = room;
	const found = Y.createAbsolutePositionFromRelativePosition( position, doc );
	if ( ! found ) return null;
	let list: YType | null = found.type;
	let index = found.index;
	// A caret is in a text, which is somewhere inside its block.
	if ( ! ( list instanceof Y.Array ) || ! ( 'length' in list ) || ( list.length > 0 && ! isBlock( ( list as YBlocks ).get( 0 ) ) ) ) {
		let inner: YType | null = found.type;
		while ( inner && ! ( isBlock( inner ) && inner.parent instanceof Y.Array ) ) inner = inner.parent;
		if ( ! inner ) return null;
		list = inner.parent;
		index = indexIn( list as YBlocks, inner );
	}
	const path: number[] = [];
	for ( ;; ) {
		if ( index < 0 || index >= ( list as YBlocks ).length ) return null;
		path.unshift( index );
		const owner: YType | null = ( list as YBlocks ).parent;
		if ( ! owner || ! isBlock( owner ) ) break;
		list = owner.parent;
		index = indexIn( list as YBlocks, owner );
	}
	const blocks = registry.select( blockStore );
	let id = '';
	for ( const step of path ) {
		const next: string | undefined = blocks.getBlockOrder( id )[ step ];
		if ( ! next ) return null;
		id = next;
	}
	return name && blocks.getBlockName( id ) !== name ? null : id;
}
const isBlock = ( type: unknown ): type is YBlock => !! type && typeof type === 'object' && 'get' in type && 'parent' in type && ! ( 'insert' in type ) && typeof ( type as YBlock ).get( 'name' ) === 'string' && ( type as YBlock ).get( 'innerBlocks' ) !== undefined;
function indexIn( list: YBlocks, block: YType ) {
	for ( let at = 0; at < list.length; at++ ) if ( list.get( at ) === block ) return at;
	return -1;
}

const share = ( at: number, from: number, size: number ) => size > 0 ? Math.round( Math.min( 1, Math.max( 0, ( at - from ) / size ) ) * 1000 ) / 1000 : 0;

export function anchorOf( registry: Registry, room: Room, element: Element | null, x: number, y: number ): Anchor | null {
	const block = element?.closest< HTMLElement >( '[data-block]' );
	const place = block?.dataset.block && positionOf( registry, room, block.dataset.block );
	if ( ! block || ! place ) return null;
	const inner = element!.closest( FIELD );
	const field = inner && block.contains( inner ) ? inner : null;
	const box = ( field ?? block ).getBoundingClientRect();
	return { ...place, ...( field && { field: fieldPath( field ) } ), x: share( x, box.left, box.width ), y: share( y, box.top, box.height ) };
}

/** What an anchor names on this canvas, or nothing when it is not the same thing here. */
export function elementOf( registry: Registry, room: Room, body: HTMLElement, { block, name, field }: Anchor ): Element | null {
	const id = blockAt( registry, room, block, name );
	const element = id && blockElement( body, id );
	return ! element ? null : field === undefined ? element : fieldIn( element, field );
}

/** The block that someone's caret or selection is in. */
export function selectedBlock( registry: Registry, room: Room, selection: NonNullable< State[ 'editorState' ] >[ 'selection' ] ): string | null {
	const position = selection?.cursorPosition?.relativePosition ?? selection?.cursorStartPosition?.relativePosition ?? selection?.blockPosition;
	if ( position ) return blockAt( registry, room, position );
	return selection?.startEndpoint ? selectedBlock( registry, room, selection.startEndpoint ) : null;
}

/** Which part of a React page a note is about. The page is one block, which has no room for it. */
export type Target = { field?: string; label?: string; words?: string; length?: number };
export const wordsOf = ( element: Element | null ) => ( element?.textContent ?? element?.getAttribute( 'alt' ) ?? '' ).replace( /\s+/g, ' ' ).trim().slice( 0, 200 );
export const itemOf = ( path: string ) => /^(.*)\.(\d+)(\..*)?$/.exec( path );
export const lengthOf = ( body: HTMLElement, list: string ) => new Set( Array.from( body.querySelectorAll( '[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]' ), ( element ) => fieldPath( element ) ).filter( ( path ) => path.startsWith( list + '.' ) ).map( ( path ) => path.slice( list.length + 1 ).split( '.' )[ 0 ] ) ).size;

/** The field a note is about, as the page is now. An item of a list can have moved, and another can stand in its place. */
export function findTarget( body: HTMLElement, { field, words, length }: Target ): Element | null {
	if ( ! field ) return null;
	const same = fieldIn( body, field );
	const item = itemOf( field );
	if ( ! item || ! words || wordsOf( same ) === words ) return same;
	const [ , list, , rest = '' ] = item;
	const count = lengthOf( body, list );
	const alike = Array.from( { length: count }, ( _item, at ) => fieldIn( body, `${ list }.${ at }${ rest }` ) ).filter( ( element ) => wordsOf( element ) === words );
	if ( alike.length ) return alike.length === 1 ? alike[ 0 ] : null;
	// The words were edited in place, unless items came or went.
	return length === count ? same : null;
}
