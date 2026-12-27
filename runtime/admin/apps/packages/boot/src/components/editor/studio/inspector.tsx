import { Button } from '@spacepress-admin/design-system';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { InspectorControls, LinkControl, store as blockStore } from '@wordpress/block-editor';
import { getBlockType, hasBlockSupport } from '@wordpress/blocks';
import { Dropdown, Icon } from '@wordpress/components';
import { useDispatch, useSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import { alignCenter, alignLeft, alignRight, arrowDown, arrowUp, chevronDown, copy, formatBold, formatItalic, link as linkIcon, trash } from '@wordpress/icons';
import { FORMATS, SYMBOLS, faceOf, leadingIcon, styleAt, supportsOf, withStyle, wordsOf } from './block-style';
import { BlockTools } from './block-tools';
import { Swatches, pageColors, toHex } from './colors';
import { useStudio, type Chosen } from './context';
import { blockName, plain } from './names';
import { PictureRows, Pictures, replacePicture, type Picture } from './pictures';
import { Segments, Tool } from './ui';

type Attributes = Record< string, unknown > & { style?: Record< string, unknown > };

function Row( { label, children }: { label: string; children: ReactNode } ) {
	return <div className="studio-row"><span aria-hidden="true">{ label }</span><div>{ children }</div></div>;
}

/** A length in pixels, by dragging or by typing. */
function Length( { label, value, min = 0, max, onChange }: { label: string; value: number; min?: number; max: number; onChange: ( value: number ) => void } ) {
	const [ typed, setTyped ] = useState< string | null >( null );
	const top = Math.max( max, value );
	const commit = () => {
		if ( typed !== null && typed.trim() !== '' && Number.isFinite( Number( typed ) ) ) onChange( Math.max( min, Math.round( Number( typed ) ) ) );
		setTyped( null );
	};
	return (
		<Row label={ label }>
			<div className="studio-length">
				<input type="range" aria-label={ label } min={ min } max={ top } value={ value } style={ { '--at': ( value - min ) / ( top - min || 1 ) } as React.CSSProperties } onChange={ ( event ) => onChange( Number( event.target.value ) ) } />
				<input type="text" inputMode="numeric" aria-label={ label + ', ' + __( 'pixels', 'spacepress-admin' ) } value={ typed ?? String( value ) } onChange={ ( event ) => setTyped( event.target.value ) } onBlur={ commit }
					onKeyDown={ ( event ) => { if ( event.key === 'Enter' ) commit(); } } />
			</div>
		</Row>
	);
}

/** Bold, italic and a link, on the selected words or on all of them. */
function Words( { clientId, name, attributes, update }: { clientId: string; name: string; attributes: Attributes; update: ( next: Attributes ) => void } ) {
	const key = name === 'core/button' ? 'text' : 'content';
	const range = useSelect( ( select ) => {
		const start = select( blockStore ).getSelectionStart();
		const end = select( blockStore ).getSelectionEnd();
		return start.clientId === clientId && end.clientId === clientId && start.attributeKey === key && start.offset !== undefined && end.offset !== undefined
			? { start: Math.min( start.offset, end.offset ), end: Math.max( start.offset, end.offset ) } : null;
	}, [ clientId, key ] );
	// The caret leaves the page while someone types an address. Remember what it had selected.
	const [ kept, setKept ] = useState< typeof range >( null );
	const html = String( attributes[ key ] ?? '' );
	const words = wordsOf( html, range );
	if ( ! words || ! hasRich( name, key ) ) return null;
	const button = name === 'core/button';
	const url = button ? String( attributes.url ?? '' ) : words.active( FORMATS.link )?.attributes?.url ?? '';
	const setUrl = ( next: string | undefined ) => {
		if ( button ) return update( { url: next } );
		const at = wordsOf( html, kept )!;
		if ( next ) update( { [ key ]: at.toggle( FORMATS.link, { url: next } ) } );
		else if ( at.active( FORMATS.link ) ) update( { [ key ]: at.toggle( FORMATS.link ) } );
	};
	return (
		<Row label={ __( 'Words', 'spacepress-admin' ) }>
			<div role="group" aria-label={ __( 'Words', 'spacepress-admin' ) } className="studio-segments is-free" onMouseDown={ ( event ) => event.preventDefault() }>
				<button type="button" aria-label={ __( 'Bold', 'spacepress-admin' ) } aria-pressed={ !! words.active( FORMATS.bold ) } onClick={ () => update( { [ key ]: words.toggle( FORMATS.bold ) } ) }><Icon icon={ formatBold } size={ 18 } /></button>
				<button type="button" aria-label={ __( 'Italic', 'spacepress-admin' ) } aria-pressed={ !! words.active( FORMATS.italic ) } onClick={ () => update( { [ key ]: words.toggle( FORMATS.italic ) } ) }><Icon icon={ formatItalic } size={ 18 } /></button>
				<Dropdown popoverProps={ { placement: 'left-start', className: 'studio-menu' } } onToggle={ ( open ) => { if ( open ) setKept( range ); } }
					renderToggle={ ( { isOpen, onToggle } ) => <button type="button" aria-label={ __( 'Link', 'spacepress-admin' ) } aria-pressed={ !! url } aria-expanded={ isOpen } onClick={ onToggle }><Icon icon={ linkIcon } size={ 17 } /></button> }
					renderContent={ ( { onClose } ) => <LinkControl value={ url ? { url } : undefined } settings={ [] } forceIsEditingLink={ ! url }
						onChange={ ( next ) => { setUrl( next?.url ?? undefined ); onClose(); } } onRemove={ () => { setUrl( undefined ); onClose(); } } /> } />
			</div>
		</Row>
	);
}
const hasRich = ( name: string, key: string ) => ( getBlockType( name )?.attributes?.[ key ] as { type?: string } | undefined )?.type === 'rich-text';

function TextIcon( { name, attributes, update }: { name: string; attributes: Attributes; update: ( next: Attributes ) => void } ) {
	const key = name === 'core/button' ? 'text' : 'content';
	const icon = hasRich( name, key ) && leadingIcon( String( attributes[ key ] ?? '' ) );
	if ( ! icon ) return null;
	const choose = ( symbol: string ) => update( { [ key ]: icon.replace( symbol ) } );
	return (
		<Row label={ __( 'Icon', 'spacepress-admin' ) }>
			<div className="studio-pair is-small">
				<Dropdown popoverProps={ { placement: 'left-start', className: 'studio-menu' } }
					renderToggle={ ( { isOpen, onToggle } ) => <Button variant="tint" type="button" className="studio-action" aria-label={ icon.current ? __( 'Change icon', 'spacepress-admin' ) : __( 'Add icon', 'spacepress-admin' ) } aria-expanded={ isOpen } onClick={ onToggle }>{ icon.current ?? __( 'Add', 'spacepress-admin' ) }</Button> }
					renderContent={ ( { onClose } ) => <div className="studio-symbols">{ SYMBOLS.map( ( symbol ) => <Button variant="tint" key={ symbol } type="button" className="studio-action" aria-pressed={ icon.current === symbol } onClick={ () => { choose( symbol ); onClose(); } }>{ symbol }</Button> ) }</div> } />
				{ icon.current && <Button variant="tint" type="button" className="studio-action" aria-label={ __( 'Remove icon', 'spacepress-admin' ) } onClick={ () => choose( '' ) }>{ __( 'Remove', 'spacepress-admin' ) }</Button> }
			</div>
		</Row>
	);
}

function Style( { clientId, name, attributes, body, height, choosePicture }: { clientId: string; name: string; attributes: Attributes; body: HTMLElement; height?: number; choosePicture: () => void } ) {
	const { updateBlockAttributes } = useDispatch( blockStore );
	const update = ( next: Attributes ) => void updateBlockAttributes( clientId, next );
	const supports = useMemo( () => supportsOf( name ), [ name ] );
	const [ colors, setColors ] = useState< string[] >( [] );
	useEffect( () => setColors( pageColors( body ) ), [ body, clientId ] );
	// What the page shows now, whether this block says so or the page's own styles do. Read after the page is drawn.
	const [ shown, setShown ] = useState< Record< string, string > >( {} );
	const { style } = attributes;
	useEffect( () => {
		const read = () => {
			const element = body.querySelector< HTMLElement >( `[data-block="${ clientId }"]` );
			const view = body.ownerDocument.defaultView;
			if ( ! element || ! view ) return;
			const css = view.getComputedStyle( faceOf( element, name ) );
			const outer = view.getComputedStyle( name === 'core/image' || name === 'core/button' ? element : faceOf( element, name ) );
			setShown( { size: css.fontSize, weight: css.fontWeight, align: css.textAlign, color: css.color, background: css.backgroundColor, corners: css.borderTopLeftRadius, vertical: css.paddingTop, sides: css.paddingLeft, gap: outer.marginBottom } );
		};
		read();
		// Gutenberg writes some styles in a sheet, a moment after the block.
		const later = setTimeout( read, 120 );
		return () => clearTimeout( later );
	}, [ body, clientId, name, attributes, height ] );
	const set = ( ...edits: [ string[], unknown ][] ) => update( { style: edits.reduce< Attributes[ 'style' ] >( ( next, [ path, value ] ) => withStyle( next, path, value ), style ) } );
	const px = ( value: string | undefined ) => Math.max( 0, Math.round( parseFloat( value ?? '' ) || 0 ) );
	const lengths = ( ...paths: string[][] ) => ( value: number ) => set( ...paths.map( ( path ): [ string[], unknown ] => [ path, value + 'px' ] ) );
	const colorOf = ( path: string[], css: string | undefined ) => { const own = styleAt( style, path ); return typeof own === 'string' && /^#[\da-f]{6}$/i.test( own ) ? own.toLowerCase() : toHex( css ?? '' ); };
	const paint = ( path: string, preset: string, color: string | undefined ) => update( { [ preset ]: undefined, style: withStyle( style, [ 'color', path ], color ) } );
	const weight = Number( shown.weight ) < 450 ? '400' : Number( shown.weight ) < 600 ? '500' : '700';
	const align = shown.align === 'center' ? 'center' : shown.align === 'right' || shown.align === 'end' ? 'right' : 'left';
	const background = styleAt( style, [ 'background', 'backgroundImage' ] ) as { url?: string } | undefined;
	const styled = !! style || !! attributes.textColor || !! attributes.backgroundColor || !! attributes.fontSize;
	const alignRow = supports.align && <Row label={ __( 'Align', 'spacepress-admin' ) }>
					<Segments label={ __( 'Align', 'spacepress-admin' ) } value={ align } onChange={ ( value ) => set( [ [ 'typography', 'textAlign' ], value ] ) }
						options={ [ { value: 'left', label: __( 'Left', 'spacepress-admin' ), content: <Icon icon={ alignLeft } size={ 18 } /> }, { value: 'center', label: __( 'Center', 'spacepress-admin' ), content: <Icon icon={ alignCenter } size={ 18 } /> }, { value: 'right', label: __( 'Right', 'spacepress-admin' ), content: <Icon icon={ alignRight } size={ 18 } /> } ] } />
				</Row>;
	const colorRow = supports.color && <Row label={ __( 'Color', 'spacepress-admin' ) }><Swatches label={ __( 'Color', 'spacepress-admin' ) } value={ colorOf( [ 'color', 'text' ], shown.color ) } colors={ colors } onChange={ ( color ) => paint( 'text', 'textColor', color ) } /></Row>;
	const { text } = supports;
	const box = supports.align || supports.color || supports.background || supports.picture || supports.corners || supports.vertical || supports.sides;
	return (
		<>
			{ text && <div className="studio-group">
				{ supports.size && <Length label={ __( 'Size', 'spacepress-admin' ) } min={ 10 } max={ 120 } value={ px( shown.size ) } onChange={ ( value ) => update( { fontSize: undefined, style: withStyle( style, [ 'typography', 'fontSize' ], value + 'px' ) } ) } /> }
				{ supports.weight && <Row label={ __( 'Weight', 'spacepress-admin' ) }>
					<Segments label={ __( 'Weight', 'spacepress-admin' ) } value={ weight } onChange={ ( value ) => set( [ [ 'typography', 'fontWeight' ], value ] ) }
						options={ [ { value: '400', label: __( 'Regular', 'spacepress-admin' ), content: <span style={ { fontWeight: 400 } }>Aa</span> }, { value: '500', label: __( 'Medium', 'spacepress-admin' ), content: <span style={ { fontWeight: 500 } }>Aa</span> }, { value: '700', label: __( 'Bold weight', 'spacepress-admin' ), content: <span style={ { fontWeight: 700 } }>Aa</span> } ] } />
				</Row> }
				{ alignRow }
				<Words clientId={ clientId } name={ name } attributes={ attributes } update={ update } />
				{ colorRow }
				<TextIcon name={ name } attributes={ attributes } update={ update } />
			</div> }
			{ box && <div className="studio-group">
				{ supports.background && <Row label={ __( 'Background', 'spacepress-admin' ) }><Swatches none label={ __( 'Background', 'spacepress-admin' ) } value={ colorOf( [ 'color', 'background' ], shown.background ) } colors={ colors } onChange={ ( color ) => paint( 'background', 'backgroundColor', color ) } /></Row> }
				{ supports.picture && <Row label={ __( 'Picture', 'spacepress-admin' ) }>
					<div className="studio-pair is-small"><Button variant="tint" type="button" className="studio-action" onClick={ choosePicture }>{ background?.url ? __( 'Replace', 'spacepress-admin' ) : __( 'Add', 'spacepress-admin' ) }</Button>
						{ background?.url && <Button variant="tint" type="button" className="studio-action" onClick={ () => set( [ [ 'background' ], undefined ] ) }>{ __( 'Remove', 'spacepress-admin' ) }</Button> }</div>
				</Row> }
				{ ! text && colorRow }
				{ ! text && alignRow }
				{ supports.corners && <Length label={ __( 'Corners', 'spacepress-admin' ) } max={ 60 } value={ px( shown.corners ) } onChange={ lengths( [ 'border', 'radius' ] ) } /> }
				{ supports.vertical && <Length label={ __( 'Top, bottom', 'spacepress-admin' ) } max={ 160 } value={ px( shown.vertical ) } onChange={ lengths( [ 'spacing', 'padding', 'top' ], [ 'spacing', 'padding', 'bottom' ] ) } /> }
				{ supports.sides && <Length label={ __( 'Sides', 'spacepress-admin' ) } max={ 160 } value={ px( shown.sides ) } onChange={ lengths( [ 'spacing', 'padding', 'left' ], [ 'spacing', 'padding', 'right' ] ) } /> }
			</div> }
			{ supports.gap && <div className="studio-group"><Length label={ __( 'Gap below', 'spacepress-admin' ) } max={ 200 } value={ px( shown.gap ) } onChange={ lengths( [ 'spacing', 'margin', 'bottom' ] ) } /></div> }
			{ styled && ( text || box || supports.gap ) && <div className="studio-group"><Button variant="ghost" type="button" className="studio-reset" onClick={ () => update( { style: undefined, textColor: undefined, backgroundColor: undefined, fontSize: undefined, gradient: undefined } ) }>{ __( 'Reset Style', 'spacepress-admin' ) }</Button></div> }
		</>
	);
}

/** The selected block: where it is, what can be done with it and how it looks. */
export function Inspector( { body, index, height, locked, field, narrow, closeFields }: { closeFields: () => void; body: HTMLElement; index: number; height?: number; locked: boolean; field: Chosen | null; narrow: boolean } ) {
	const { selectBlock, clearSelectedBlock, moveBlocksUp, moveBlocksDown, duplicateBlocks, removeBlock, updateBlockAttributes } = useDispatch( blockStore );
	const found = useSelect( ( select ) => {
		const blocks = select( blockStore );
		const clientId = blocks.getSelectedBlockClientId();
		const block = clientId && blocks.getBlock( clientId );
		if ( ! block ) return null;
		const root = blocks.getBlockRootClientId( clientId );
		const order = blocks.getBlockOrder( root ?? '' );
		const at = order.indexOf( clientId );
		const free = blocks.getBlockEditingMode( clientId ) === 'default';
		return {
			clientId, block, free,
			up: free && at > 0 && blocks.canMoveBlock( clientId ),
			down: free && at < order.length - 1 && blocks.canMoveBlock( clientId ),
			remove: free && blocks.canRemoveBlock( clientId ),
			duplicate: free && hasBlockSupport( block.name, 'multiple', true ) && blocks.canInsertBlockType( block.name, root ?? undefined ),
		};
	}, [] );
	const clientId = found?.clientId;
	const parents = useSelect( ( select ) => {
		const blocks = select( blockStore );
		return clientId ? blocks.getBlockParents( clientId ).map( ( id: string ) => id + '|' + blocks.getBlockName( id ) ).join( ' ' ) : '';
	}, [ clientId ] );
	const [ picking, setPicking ] = useState( false );
	const [ opened, setOpened ] = useState( ! narrow );
	const { data, setWhole } = useStudio();
	const panel = useRef< HTMLElement >( null );
	// Announce the form without opening a touch keyboard or moving the selected field.
	useEffect( () => {
		if ( data ) panel.current?.focus( { preventScroll: true } );
	}, [ data ] );
	// InspectorControls can portal its fields from the block tree. Listen on
	// the actual panel so Escape also reaches us from those inputs.
	useEffect( () => {
		const region = panel.current;
		if ( ! region || ! data || picking ) return;
		const escape = ( event: KeyboardEvent ) => {
			if ( event.key !== 'Escape' || event.defaultPrevented || event.isComposing ) return;
			if ( event.target instanceof HTMLInputElement && event.target.type === 'search' && event.target.value ) return;
			event.stopPropagation();
			closeFields();
		};
		region.addEventListener( 'keydown', escape );
		return () => region.removeEventListener( 'keydown', escape );
	}, [ data, picking, closeFields ] );
	useEffect( () => () => setWhole( null ), [ clientId, setWhole ] );
	useEffect( () => setPicking( false ), [ clientId ] );
	// On a phone the settings stay out of the way until something on the page needs them.
	useEffect( () => { if ( field ) setOpened( true ); }, [ field ] );
	if ( ! found ) return null;
	const { block } = found;
	const { name } = block;
	const attributes = block.attributes as Attributes;
	const trail = parents.split( ' ' ).filter( Boolean ).map( ( parent: string ) => parent.split( '|' ) );
	const component = !! window.spContentBlocks && Object.hasOwn( window.spContentBlocks, name );
	const choose = ( { id, url, alt }: Picture ) => {
		void updateBlockAttributes( block.clientId, name === 'core/image' ? { id, url, alt: replacePicture( block.clientId, { url: attributes.url as string, alt: plain( attributes.alt ) }, { url, alt } ) }
			: { style: withStyle( attributes.style, [ 'background', 'backgroundImage' ], { id, url, source: 'file' } ) } );
	};
	const describe = ( alt: string ) => void updateBlockAttributes( block.clientId, { alt } );
	const current = name === 'core/image' ? attributes.url : ( styleAt( attributes.style, [ 'background', 'backgroundImage' ] ) as { url?: string } | undefined )?.url;
	return (
		<aside ref={ panel } className="studio-panel studio-inspector" data-field={ !! field || undefined } data-open={ data || opened || undefined }
			aria-label={ data ? __( 'Page fields', 'spacepress-admin' ) : __( 'Selected block', 'spacepress-admin' ) } tabIndex={ data ? -1 : undefined }>
			{ picking ? <Pictures value={ current as string | undefined } of={ name === 'core/image' ? { at: block.clientId, alt: plain( attributes.alt ), describe } : undefined } choose={ choose } back={ () => setPicking( false ) } /> : <>
				<div className="studio-trail">
					<nav aria-label={ __( 'Where the block is', 'spacepress-admin' ) }><ol>
						{ [
							...( data ? [] : [ <button key="page" type="button" onClick={ () => void clearSelectedBlock() }>{ __( 'Content', 'spacepress-admin' ) }</button> ] ),
							...( data ? [] : trail ).map( ( [ id, parent ] ) => <button key={ id } type="button" onClick={ () => void selectBlock( id, null ) }>{ blockName( parent, id === trail[ 0 ][ 0 ] ) }</button> ),
							...( field ? [ <button key="block" type="button" onClick={ () => setWhole( 'all' ) }>{ blockName( name, ! trail.length ) }</button>,
								...( field.section ? [ <button key="section" type="button" title={ field.section } onClick={ () => setWhole( 'section' ) }>{ field.section }</button> ] : [] ), field.label ] : [ blockName( name, ! trail.length ) ] ),
						].slice( -3 ).map( ( crumb, at, shown ) => <li key={ at } aria-current={ at === shown.length - 1 ? 'true' : undefined }>{ crumb }</li> ) }
					</ol></nav>
					{ ( data || field ) && <Button variant="ghost" type="button" className="studio-text studio-done" onClick={ data ? closeFields : () => void clearSelectedBlock() }>{ __( 'Done', 'spacepress-admin' ) }</Button> }
					{ narrow && ! data && ! field && <Tool icon={ chevronDown } className="studio-sheet-toggle" label={ opened ? __( 'Hide settings', 'spacepress-admin' ) : __( 'Show settings', 'spacepress-admin' ) } aria-expanded={ opened } onClick={ () => setOpened( ! opened ) } /> }
				</div>
				{ ! data && ! field && ! locked && ( narrow || found.up || found.down || found.remove || found.duplicate ) && <div role="group" aria-label={ __( 'Arrange', 'spacepress-admin' ) } className="studio-arrange">
					{ narrow && <BlockTools body={ body } index={ index } docked /> }
					<Tool icon={ arrowUp } label={ __( 'Move up', 'spacepress-admin' ) } disabled={ ! found.up } onClick={ () => void moveBlocksUp( [ block.clientId ], rootOf( trail ) ) } />
					<Tool icon={ arrowDown } label={ __( 'Move down', 'spacepress-admin' ) } disabled={ ! found.down } onClick={ () => void moveBlocksDown( [ block.clientId ], rootOf( trail ) ) } />
					<Tool icon={ copy } label={ __( 'Duplicate', 'spacepress-admin' ) } disabled={ ! found.duplicate } onClick={ () => void duplicateBlocks( [ block.clientId ] ) } />
					<Tool icon={ trash } label={ __( 'Remove', 'spacepress-admin' ) } disabled={ ! found.remove } onClick={ () => void removeBlock( block.clientId ) } />
				</div> }
				<div className="studio-settings">
					{ name === 'core/image' && <div className="studio-group"><PictureRows at={ block.clientId } url={ attributes.url as string | undefined } alt={ attributes.alt as string | undefined } replace={ () => setPicking( true ) }
						remove={ () => void updateBlockAttributes( block.clientId, { id: undefined, url: undefined, alt: '' } ) } describe={ describe } /></div> }
					{ component && <div className="studio-group studio-fields"><InspectorControls.Slot /></div> }
					{ ! data && found.free && ! locked && ! field && <Style key={ block.clientId } clientId={ block.clientId } name={ name } attributes={ attributes } body={ body } height={ height } choosePicture={ () => setPicking( true ) } /> }
				</div>
			</> }
		</aside>
	);
}
const rootOf = ( trail: string[][] ) => trail.at( -1 )?.[ 0 ] ?? '';
