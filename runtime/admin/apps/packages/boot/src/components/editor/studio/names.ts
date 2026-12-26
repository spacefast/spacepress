import { getBlockType, type Block } from '@wordpress/blocks';
import { __ } from '@wordpress/i18n';

const NAMES: Record< string, () => string > = {
	'core/paragraph': () => __( 'Text', 'spacepress-admin' ),
	'core/image': () => __( 'Picture', 'spacepress-admin' ),
	'core/buttons': () => __( 'Buttons', 'spacepress-admin' ),
};
/** `top`: whether the block stands on the page itself. A group there is a section of the page. */
export const blockName = ( name: string | null, top = false ) => name === null ? '' : top && name === 'core/group' ? __( 'Section', 'spacepress-admin' ) : NAMES[ name ]?.() ?? getBlockType( name )?.title ?? name;

export const plain = ( value: unknown ) => {
	const text = String( value ?? '' ).replace( /<[^>]*>/g, ' ' ).replace( /\s+/g, ' ' ).trim();
	return text ? new DOMParser().parseFromString( text, 'text/html' ).body.textContent : '';
};

const HEADING = 'h1, h2, h3, h4';
const TITLE = /^(title|heading|headline|name)$/i;

/** One line of the outline, for a block or for an element that a component draws. */
export type Named = { key: string; name: string; clientId?: string; element?: Element };

const headingIn = ( element: Element ) => element.matches( HEADING ) ? element : element.querySelector( HEADING );
/** The words someone knows a drawn block by, without what the editor adds to it. */
export const wordsIn = ( element: Element ) => {
	const text = headingIn( element ) ?? ( element.matches( '[data-rich-text], [data-sp-edit]' ) ? element : element.querySelector( '[data-rich-text], [data-sp-edit]' ) );
	const words = plain( text?.textContent );
	return words.length > 48 ? words.slice( 0, 47 ) + '…' : words;
};
const drawn = ( element: Element ) => element.getBoundingClientRect().height > 0;

/** Like things beside each other that each have a heading, such as people or plans. */
function itemsIn( element: Element ): Element[] {
	let list = element;
	while ( list.children.length === 1 ) list = list.children[ 0 ];
	const items = Array.from( list.children ).filter( drawn );
	return items.length > 1 && items.every( ( item ) => item.localName === items[ 0 ].localName && ! item.matches( HEADING ) && headingIn( item ) ) ? items : [];
}

/** The name of a section is its first heading, unless that names only the first of several like things in it. */
function nameElement( element: Element, key: string ): Named[] {
	const items = itemsIn( element );
	if ( items.length ) return items.flatMap( ( item, index ) => nameElement( item, `${ key }.${ index }` ) );
	const name = plain( ( headingIn( element ) ?? element.querySelector( '[data-sp-edit]' ) ?? element ).textContent );
	return name ? [ { key, name, element } ] : [];
}

/** A React page is one block. Its sections are the elements a visitor sees below each other. */
export function drawnSections( root: Element | null ): Named[] {
	// A React island can wrap the entire page in a single layout alongside
	// preload links and decorations. Its visible headings are the outline.
	if ( root?.matches( '.sp-react-island-canvas' ) ) {
		const headings = Array.from( root.querySelectorAll< HTMLElement >( HEADING ) ).filter( ( element ) => {
			const box = element.getBoundingClientRect();
			return box.height > 0 && box.bottom > 0 && box.right > 0;
		} );
		if ( headings.length ) return headings.map( ( element, index ) => ( {
			key: 'heading' + index, element, name: element.innerText.replace( /\s+/g, ' ' ).trim(),
		} ) ).filter( ( section ) => section.name );
	}
	while ( root?.children.length === 1 && ! root.children[ 0 ].matches( HEADING ) ) root = root.children[ 0 ];
	const listed = Array.from( root?.children ?? [] ).filter( drawn );
	const headed = listed.filter( headingIn );
	// The root itself can be the list.
	if ( root && itemsIn( root ).length ) return nameElement( root, 'drawn' );
	return ( headed.length ? headed : listed ).flatMap( ( element, index ) => nameElement( element, 'drawn' + index ) );
}

const headingOf = ( block: Block ): Block | undefined => block.name === 'core/heading' && plain( block.attributes.content ) ? block : block.innerBlocks.reduce< Block | undefined >( ( found, inner ) => found ?? headingOf( inner ), undefined );
const textOf = ( block: Block ): string => plain( block.attributes.content ?? block.attributes.text ) || block.innerBlocks.reduce( ( found, inner ) => found || textOf( inner ), '' );

function blockItems( block: Block ): Block[] {
	let list = block;
	while ( list.innerBlocks.length === 1 ) list = list.innerBlocks[ 0 ];
	const items = list.innerBlocks;
	return items.length > 1 && items.every( ( item ) => item.name === items[ 0 ].name && item.name !== 'core/heading' && headingOf( item ) ) ? items : [];
}

/** What a visitor would call the sections of a page. `drawnBy` finds what a component block shows. */
export function blockSections( block: Block, drawnBy: ( clientId: string ) => Element | null ): Named[] {
	const { attributes, clientId, name } = block;
	const own = Object.entries( attributes ).find( ( [ key, value ] ) => TITLE.test( key ) && typeof value === 'string' && plain( value ) )?.[ 1 ];
	const line = ( words: string ): Named[] => [ { key: clientId, clientId, name: words } ];
	if ( own ) return line( plain( own ) );
	const items = blockItems( block );
	if ( items.length ) return items.flatMap( ( item ) => blockSections( item, drawnBy ) );
	const words = plain( headingOf( block )?.attributes.content ) || textOf( block );
	if ( words ) return line( words );
	const element = name.startsWith( 'core/' ) ? null : drawnBy( clientId );
	const shown = element && headingIn( element );
	return line( plain( shown?.textContent ) || plain( attributes.alt ) || blockName( name, true ) );
}
