import { getBlockType, hasBlockSupport } from '@wordpress/blocks';

type Style = Record< string, unknown >;

/** `style` with one value set or removed, without the objects that leaves empty. */
export function withStyle( style: Style | undefined, path: string[], value: unknown ): Style | undefined {
	const [ key, ...rest ] = path;
	const next = { ...style };
	const inner = rest.length ? withStyle( next[ key ] as Style | undefined, rest, value ) : value;
	if ( inner === undefined ) delete next[ key ];
	else next[ key ] = inner;
	return Object.keys( next ).length ? next : undefined;
}

export const styleAt = ( style: unknown, path: string[] ) => path.reduce< unknown >( ( at, key ) => ( at as Style | undefined )?.[ key ], style );

const allows = ( name: string, feature: string, side: string ) => {
	const support = hasBlockSupport( name, feature ) && ( styleAt( window.wp?.blocks?.getBlockType( name )?.supports, feature.split( '.' ) ) as unknown );
	return Array.isArray( support ) ? support.includes( side ) || support.includes( side === 'top' || side === 'bottom' ? 'vertical' : 'horizontal' ) : !! support;
};

declare global {
	interface Window {
		wp?: { blocks?: { getBlockType: ( name: string ) => { supports?: unknown } | undefined }; richText?: RichText };
	}
}
type Value = { text: string; start?: number; end?: number };
type RichText = {
	create: ( input: { html: string } ) => Value;
	insert: ( value: Value, content: Value, start: number, end: number ) => Value;
	applyFormat: ( value: Value, format: { type: string; attributes?: Record< string, string > }, start?: number, end?: number ) => Value;
	removeFormat: ( value: Value, type: string, start?: number, end?: number ) => Value;
	getActiveFormat: ( value: Value, type: string ) => { attributes?: Record< string, string > } | undefined;
	toHTMLString: ( input: { value: Value } ) => string;
};

/** What Gutenberg lets this block's settings change. */
export function supportsOf( name: string ) {
	// A group can set type for what is inside it, but what people see and choose there is a section.
	const attributes = Object.values( getBlockType( name )?.attributes ?? {} ) as { type?: string }[];
	const text = attributes.some( ( { type } ) => type === 'rich-text' );
	return {
		text,
		size: text && hasBlockSupport( name, 'typography.fontSize' ),
		weight: text && hasBlockSupport( name, 'typography.__experimentalFontWeight' ),
		align: name !== 'core/image' && hasBlockSupport( name, 'typography.textAlign' ),
		color: hasBlockSupport( name, 'color' ) && hasBlockSupport( name, 'color.text', true ),
		background: hasBlockSupport( name, 'color' ) && hasBlockSupport( name, 'color.background', true ),
		picture: name === 'core/group' && hasBlockSupport( name, 'background.backgroundImage' ),
		corners: hasBlockSupport( name, '__experimentalBorder.radius' ),
		vertical: allows( name, 'spacing.padding', 'top' ),
		sides: allows( name, 'spacing.padding', 'left' ),
		gap: allows( name, 'spacing.margin', 'bottom' ),
	};
}

/** The element that shows the block's own style. */
export const faceOf = ( element: HTMLElement, name: string ) =>
	// A component draws its own element inside the block.
	element.querySelector< HTMLElement >( ':scope > .sp-inline-preview > *' ) ||
	( name === 'core/button' && element.querySelector< HTMLElement >( '.wp-block-button__link' ) ) || ( name === 'core/image' && element.querySelector< HTMLElement >( 'img' ) ) || element;

export const FORMATS = { bold: 'core/bold', italic: 'core/italic', link: 'core/link' } as const;

// A small leading symbol is ordinary RichText. It survives copy, undo and opening the page in core.
export const SYMBOLS = [ '→', '↗', '✓', '★', '♥', '●' ];
export function leadingIcon( html: string ) {
	const rich = window.wp?.richText;
	if ( ! rich ) return null;
	const value = rich.create( { html } );
	const current = SYMBOLS.find( ( symbol ) => value.text.startsWith( symbol + ' ' ) );
	return {
		current,
		replace: ( symbol: string ) => rich.toHTMLString( {
			value: rich.insert( value, rich.create( { html: symbol ? symbol + ' ' : '' } ), 0, current ? current.length + 1 : 0 ),
		} ),
	};
}

/** The text of a block, with the part that is selected, or all of it. */
export function wordsOf( html: string, range: { start: number; end: number } | null ) {
	const rich = window.wp?.richText;
	if ( ! rich ) return null;
	const value = rich.create( { html } );
	const start = range && range.start !== range.end ? range.start : 0;
	const end = range && range.start !== range.end ? range.end : value.text.length;
	const active = ( type: string ) => rich.getActiveFormat( { ...value, start, end }, type );
	return {
		active,
		toggle: ( type: string, attributes?: Record< string, string > ) => rich.toHTMLString( {
			value: ! attributes && active( type ) ? rich.removeFormat( value, type, start, end ) : rich.applyFormat( value, { type, ...( attributes && { attributes } ) }, start, end ),
		} ),
	};
}
