import { useEffect, useRef, useState, type ReactNode } from 'react';
import { SectionFields, describeSection, numberFieldValue, type ContentField, type SectionFieldsProps } from '@spacepress/admin-ui';
import { store as blockStore } from '@wordpress/block-editor';
import { useRegistry } from '@wordpress/data';
import { __, sprintf } from '@wordpress/i18n';
import { arrowDown, arrowUp, copy, trash } from '@wordpress/icons';
import { useStudio } from './context';
import { PictureRows, Pictures, replacePicture } from './pictures';
import { Segments, Tool } from './ui';

type Fields = SectionFieldsProps & { inline: NonNullable< Window[ 'spInline' ] > };

/** The description that goes with a picture: `picture` has `pictureAlt`, `image.url` has `image.alt`. */
function altOf( { fields, values, sections, inline }: Fields, path: string ) {
	const alt = inline.alt?.( fields, path );
	if ( alt ) return alt;
	// The pieces of one image in the code of a React page are on one line.
	const beside = sections?.flat().find( ( line ) => line.includes( path ) )?.filter( ( key ) => fields[ key ]?.kind === 'text' && / alt$/i.test( fields[ key ].label ?? '' ) ) ?? [];
	if ( beside.length === 1 ) return beside[ 0 ];
	const parent = path.split( '.' ).slice( 0, -1 ).join( '.' );
	const siblings = parent ? inline.field( fields, parent )?.fields : fields;
	const named = Object.entries( siblings ?? {} ).filter( ( [ key, field ] ) => field.kind === 'text' && /^(alt|description|describe)$/i.test( key ) && typeof inline.get( values, [ parent, key ].filter( Boolean ).join( '.' ) ) !== 'object' );
	return named.length === 1 ? [ parent, named[ 0 ][ 0 ] ].filter( Boolean ).join( '.' ) : null;
}

type Row = { path: string; field: ContentField; value: unknown; change: ( value: unknown ) => void };

/** One value of a component, as a row like those of any other block. */
function FieldRow( { path, field, value, change }: Row ) {
	const label = field.label || path;
	if ( field.kind === 'boolean' || field.kind === 'choice' ) {
		const on = __( 'On', 'spacepress-admin' );
		const off = __( 'Off', 'spacepress-admin' );
		const options = field.kind === 'boolean' ? [ { value: 'true', label: on }, { value: '', label: off } ] : ( field.options ?? [] ).map( ( option ) => ( { value: option, label: option } ) );
		const chosen = field.kind === 'boolean' ? value ? 'true' : '' : String( value || options[ 0 ]?.value );
		const set = ( next: string ) => change( field.kind === 'boolean' ? !! next : next );
		return (
			<div className="studio-row"><span aria-hidden="true">{ label }</span><div>
				{ options.length <= 3 ? <Segments label={ label } value={ chosen } onChange={ set } options={ options.map( ( option ) => ( { ...option, content: option.label } ) ) } />
					: <select aria-label={ label } value={ chosen } onChange={ ( event ) => set( event.target.value ) }>{ options.map( ( option ) => <option key={ option.value } value={ option.value }>{ option.label }</option> ) }</select> }
			</div></div>
		);
	}
	const text = String( value ?? '' );
	if ( field.kind === 'text' ) return (
		<label className="studio-row is-tall"><span>{ label }</span>
			<textarea rows={ 1 } value={ text } onChange={ ( event ) => change( event.target.value ) } onKeyDown={ ( event ) => { if ( event.key === 'Enter' && ! event.nativeEvent.isComposing ) event.preventDefault(); } } />
		</label>
	);
	return <label className="studio-row"><span>{ label }</span><input type="text" inputMode={ field.kind === 'number' ? 'numeric' : 'url' } value={ text } onChange={ ( event ) => change( field.kind === 'number' ? numberFieldValue( event.target.value ) : event.target.value ) } /></label>;
}

/** The name of content that other pages show too, and which pages a change reaches. */
function SharedNote( { shared, children }: { shared: NonNullable< ContentField[ 'shared' ] >; children?: ReactNode } ) {
	const { where, pages } = shared.all ?? shared;
	return (
		<section className="studio-shared" aria-label={ shared.name }>
			<header><strong>{ shared.name }</strong>{ children }</header>
			{ pages.length > 1 ? <details><summary>{ where }</summary><ul>{ pages.map( ( page ) => <li key={ page }>{ page }</li> ) }</ul></details> : <p>{ where }</p> }
		</section>
	);
}

/** Moves, copies or removes the list item that holds a value. */
function ItemRow( { path, props }: { path: string; props: Fields } ) {
	const parts = path.split( '.' );
	const depth = parts.findLastIndex( ( part ) => /^\d+$/.test( part ) );
	if ( depth < 1 ) return null;
	const list = parts.slice( 0, depth ).join( '.' );
	const index = Number( parts[ depth ] );
	const { inline } = props;
	const items = inline.get( props.values, list );
	if ( ! Array.isArray( items ) || ! ( index in items ) ) return null;
	const least = inline.field( props.fields, list )?.minItems ?? 0;
	const change = ( next: unknown[] ) => props.onChange( list, next );
	return (
		<div className="studio-row"><span aria-hidden="true">{ sprintf( /* translators: 1: position, 2: number of items. */ __( 'Item %1$d of %2$d', 'spacepress-admin' ), index + 1, items.length ) }</span>
			<div role="group" aria-label={ __( 'List item', 'spacepress-admin' ) } className="studio-segments is-free">
				<Tool icon={ arrowUp } label={ __( 'Move item up', 'spacepress-admin' ) } disabled={ index === 0 } onClick={ () => change( inline.move( items, index, -1 ) ) } />
				<Tool icon={ arrowDown } label={ __( 'Move item down', 'spacepress-admin' ) } disabled={ index === items.length - 1 } onClick={ () => change( inline.move( items, index, 1 ) ) } />
				<Tool icon={ copy } label={ __( 'Duplicate item', 'spacepress-admin' ) } onClick={ () => change( inline.add( items, structuredClone( items[ index ] ), index ) ) } />
				<Tool icon={ trash } label={ __( 'Remove item', 'spacepress-admin' ) } disabled={ items.length <= least } onClick={ () => change( inline.remove( items, index ) ) } />
			</div>
		</div>
	);
}

/**
 * What was chosen in a component, or its choices when it is chosen itself. Its other fields wait behind
 * a button.
 */
export function ComponentPanel( props: Fields & { body: HTMLElement | null } ) {
	const { body, inline, active: clicked, fields, values, onChange, ...rest } = props;
	const { data, setField, whole, setWhole } = useStudio();
	const registry = useRegistry();
	const active = whole === 'all' ? null : clicked;
	const [ picking, setPicking ] = useState< { path: string; choose: ( url: string ) => void; value: string } | null >( null );
	const [ all, setAll ] = useState( false );
	const last = useRef( clicked );
	useEffect( () => {
		if ( last.current !== clicked ) { setPicking( null ); setAll( false ); setWhole( null ); }
		last.current = clicked;
	}, [ clicked, setWhole ] );
	const path = active?.path ?? null;
	const chosen = path ? inline.field( fields, path ) : undefined;
	const leaf = chosen && chosen.kind !== 'list' && chosen.kind !== 'object' ? chosen : undefined;
	const label = leaf && whole !== 'section' ? leaf.label ?? null : null;
	// Every heading of a React page is called Heading. What it is part of tells them apart.
	const around = ( props.sections?.length ?? 0 ) > 1 ? props.sections!.findIndex( ( lines ) => lines.flat().includes( path?.split( '.' )[ 0 ] ?? '' ) ) : -1;
	const section = around < 0 ? undefined : describeSection( props.sections![ around ], fields, values, around ).title;
	useEffect( () => {
		setField( label === null ? null : { label, section } );
		return () => setField( null );
	}, [ setField, label, section ] );
	// A new preview replaces the page's elements, so mark the chosen one after every change.
	useEffect( () => {
		if ( ! path || ! body ) return;
		const at = CSS.escape( path );
		const block = registry.select( blockStore ).getSelectedBlockClientId();
		if ( ! block ) return;
		const scope = `[data-block="${ CSS.escape( block ) }"]`;
		const mark = () => {
			const matches = body.querySelectorAll( `${ scope } :is([data-sp-edit-media="${ at }"], [data-sp-edit="${ at }"], [data-sp-edit-url="${ at }"])` );
			const element = matches.length === 1 ? matches[ 0 ] : null;
			if ( element && ! element.hasAttribute( 'data-studio-chosen' ) ) element.setAttribute( 'data-studio-chosen', '' );
		};
		mark();
		const observer = new MutationObserver( mark );
		observer.observe( body, { childList: true, subtree: true } );
		return () => {
			observer.disconnect();
			for ( const element of body.querySelectorAll( '[data-studio-chosen]' ) ) element.removeAttribute( 'data-studio-chosen' );
		};
	}, [ path, body, registry ] );
	// Pages have fields of the same name.
	const pictureOf = ( of: string ) => window.location.search + of;
	const textOf = ( of: string ) => String( inline.get( values, of ) ?? '' );
	const described = picking && altOf( props, picking.path );
	if ( picking ) return <Pictures value={ textOf( picking.path ) || picking.value } back={ () => setPicking( null ) }
		of={ described ? { at: pictureOf( picking.path ), alt: textOf( described ), describe: ( text ) => onChange( described, text ) } : undefined }
		choose={ ( { url, alt } ) => {
			const next = described && replacePicture( pictureOf( picking.path ), { url: textOf( picking.path ), alt: textOf( described ) }, { url, alt } );
			if ( ! described || next === textOf( described ) ) return picking.choose( url );
			// One step to undo. Two changes inside one list would each start from the list as it was.
			const parent = picking.path.split( '.' ).slice( 0, -1 ).join( '.' );
			const last = ( of: string ) => of.split( '.' ).at( -1 )!;
			if ( parent ) return onChange( parent, { ...( inline.get( values, parent ) as object ), [ last( picking.path ) ]: url, [ last( described ) ]: next } );
			registry.batch( () => { onChange( picking.path, url ); onChange( described, next ); } );
		} } />;
	const pick = ( url: string, choose: ( url: string ) => void, of: string ) => setPicking( { path: of, choose, value: url } );
	const list = <SectionFields { ...rest } onFocusField={ data ? rest.onFocusField : undefined } onReveal={ data ? undefined : rest.onReveal } active={ active } fields={ fields } values={ values } onChange={ onChange }
		renderMedia={ ( { value, label, onSelect } ) => <PictureRows url={ value || undefined } replace={ () => pick( value, onSelect, label ) } /> } />;
	const looks = Object.entries( fields ).filter( ( [ key, field ] ) => ( field.kind === 'choice' || field.kind === 'boolean' ) && key !== path );
	const others = Object.keys( fields ).length - ( leaf ? 1 : looks.length );
	// A page of a React app has an outline of its sections, which is a better start than a button.
	if ( data || ( whole === 'section' && leaf ) ) return list;
	if ( ! leaf && ( active?.path === null || ( props.sections?.length ?? 0 ) > 1 ) ) return list;
	const alt = path && leaf?.kind === 'media' ? altOf( props, path ) : null;
	const url = path && leaf?.kind === 'media' ? String( inline.get( values, path ) ?? '' ) : '';
	return (
		<>
			{ props.held?.length ? <p className="studio-hint">{ sprintf( /* translators: %s: names of shared content. */ __( 'Saved edits to %s wait, because its code changed before they were synced.', 'spacepress-admin' ), props.held.join( ', ' ) ) }</p> : null }
			{ path && leaf && ( leaf.kind === 'media'
				? <PictureRows at={ pictureOf( path ) } url={ url || undefined } alt={ alt ? String( inline.get( values, alt ) ?? '' ) : undefined } replace={ () => pick( url, ( next ) => onChange( path, next ), path ) } remove={ () => onChange( path, '' ) } describe={ alt ? ( text ) => onChange( alt, text ) : undefined } />
				: <FieldRow path={ path } field={ leaf } value={ inline.get( values, path ) } change={ ( value ) => onChange( path, value ) } /> ) }
			{ path && <ItemRow path={ path } props={ props } /> }
			{ leaf?.shared && ! leaf.shared.alone && <SharedNote shared={ leaf.shared }>{ props.renderShared?.( leaf.shared ) }</SharedNote> }
			{ ! leaf && looks.map( ( [ key, field ] ) => <FieldRow key={ key } path={ key } field={ field } value={ values[ key ] } change={ ( value ) => onChange( key, value ) } /> ) }
			{ others > 0 && <button type="button" className="studio-reset" aria-expanded={ all } onClick={ () => setAll( ! all ) }>{ all ? __( 'Hide other fields', 'spacepress-admin' ) : __( 'All fields of this section', 'spacepress-admin' ) }</button> }
			{ all && list }
		</>
	);
}
