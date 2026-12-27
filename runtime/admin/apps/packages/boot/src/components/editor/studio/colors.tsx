import { ColorPicker, Dropdown } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const SEEN = 400;
const CHROME = '.block-list-appender, [class*="components-"], .editor-visual-editor__post-title-wrapper';
const SHOWN = 5;

/** `rgb(1, 2, 3)` as `#010203`, or null for a color that shows nothing. */
export function toHex( color: string ) {
	const parts = /^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/.exec( color );
	if ( ! parts || Number( parts[ 4 ] ?? 1 ) < 0.9 ) return null;
	return '#' + parts.slice( 1, 4 ).map( ( part ) => Math.round( Number( part ) ).toString( 16 ).padStart( 2, '0' ) ).join( '' );
}

/** The colors the page itself uses, those that cover the most of it first. White is always one of them. */
export function pageColors( body: HTMLElement ) {
	const view = body.ownerDocument.defaultView;
	const found = new Map< string, number >();
	const count = ( color: string | null, weight: number ) => { if ( color ) found.set( color, ( found.get( color ) ?? 0 ) + weight ); };
	for ( const element of Array.from( body.querySelectorAll< HTMLElement >( '[data-sp-layout] *, .is-root-container *' ) ).slice( 0, SEEN ) ) {
		const box = element.getBoundingClientRect();
		if ( ! box.width || ! box.height || ! view || element.closest( CHROME ) ) continue;
		const style = view.getComputedStyle( element );
		count( toHex( style.backgroundColor ), Math.sqrt( box.width * box.height ) );
		if ( Array.from( element.childNodes ).some( ( node ) => node.nodeType === Node.TEXT_NODE && node.nodeValue?.trim() ) ) count( toHex( style.color ), parseFloat( style.fontSize ) * 8 );
	}
	// A page can use one or two. The site's own stylesheets have the others. They were added without an ID.
	for ( const link of body.ownerDocument.querySelectorAll< HTMLLinkElement >( 'link[rel="stylesheet"]:not([id])' ) ) {
		try {
			for ( const rule of link.sheet?.cssRules ?? [] ) {
				for ( const [ color ] of rule.cssText.matchAll( /rgb\([^)]*\)|#[\da-f]{6}\b/gi ) ) count( color.startsWith( '#' ) ? color.toLowerCase() : toHex( color ), 1 );
			}
		} catch {
			// The rules of another origin's sheet cannot be read.
		}
	}
	const near = ( a: string, b: string ) => [ 1, 3, 5 ].every( ( at ) => Math.abs( parseInt( a.slice( at, at + 2 ), 16 ) - parseInt( b.slice( at, at + 2 ), 16 ) ) < 10 );
	const chosen: string[] = [];
	for ( const [ color ] of Array.from( found ).sort( ( a, b ) => b[ 1 ] - a[ 1 ] ) ) if ( ! chosen.some( ( other ) => near( other, color ) ) ) chosen.push( color );
	const shown = chosen.slice( 0, SHOWN );
	if ( ! shown.includes( '#ffffff' ) ) shown.splice( SHOWN - 1, 1, '#ffffff' );
	// Dark to light, as on the page: ink, paper, tints.
	return shown;
}

export function Swatches( { label, value, colors, none, onChange }: {
	label: string;
	value: string | null;
	colors: string[];
	/** Whether the block can be without a color. */
	none?: boolean;
	onChange: ( color: string | undefined ) => void;
} ) {
	const custom = value !== null && ! colors.includes( value );
	return (
		<div role="group" aria-label={ label } className="studio-swatches">
			{ none && <button type="button" className="is-none" aria-label={ __( 'None', 'spacepress-admin' ) } aria-pressed={ value === null } onClick={ () => onChange( undefined ) } /> }
			{ colors.map( ( color ) => <button key={ color } type="button" aria-label={ color } aria-pressed={ value === color } style={ { background: color } } onClick={ () => onChange( color ) } /> ) }
			<Dropdown popoverProps={ { placement: 'left-start', className: 'studio-menu' } }
				renderToggle={ ( { isOpen, onToggle } ) => <button type="button" className="is-custom" aria-label={ __( 'Another color', 'spacepress-admin' ) } aria-pressed={ custom } aria-expanded={ isOpen } onClick={ onToggle } /> }
				renderContent={ () => <ColorPicker color={ value ?? '#ffffff' } onChange={ onChange } /> } />
		</div>
	);
}
