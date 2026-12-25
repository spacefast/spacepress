import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@wordpress/components';
import { useResizeObserver } from '@wordpress/compose';
import { useSelect } from '@wordpress/data';
import { store as editorStore } from '@wordpress/editor';
import { __, sprintf } from '@wordpress/i18n';
import { lineSolid, plus } from '@wordpress/icons';
import { UnsavedDot, pageAddress } from './page-switcher';
import type { PageSwitcher } from './use-page-switcher';
import { snapshotOf, updateSession, useSession, type Page } from './workspace';

const WIDTHS: Record< string, number > = { Desktop: 1280, Tablet: 780, Mobile: 390 };
const WINDOW = 900;
const TALLEST = 6000;
const GAP = 48;
const LABEL = 48;
// Room for the zoom controls.
const BELOW = 104;
const SMALLEST = 0.18;
// Below this, text is too small to edit and the pages only open.
const EDITABLE = 0.5;
const STEPS = [ 0.1, 0.15, 0.25, 0.33, 0.5, 0.67, 0.8, 1 ];

/** The arrangement that shows every page as large as possible. A long list scrolls instead of shrinking further. */
export function arrange( count: number, room: { width: number; height: number }, width: number ) {
	const across = ( columns: number ) => ( room.width - GAP * ( columns + 1 ) ) / ( columns * width );
	let best = { columns: 1, fit: 0 };
	for ( let columns = 1; columns <= count; columns++ ) {
		const rows = Math.ceil( count / columns );
		const fit = Math.min( 1, across( columns ), ( room.height - BELOW - rows * LABEL ) / ( rows * WINDOW ) );
		if ( fit > best.fit ) best = { columns, fit };
	}
	if ( best.fit >= SMALLEST ) return best;
	const columns = Math.max( 1, Math.min( count, Math.floor( ( room.width - GAP ) / ( width * SMALLEST + GAP ) ) ) );
	return { columns, fit: Math.max( STEPS[ 0 ], Math.min( SMALLEST, across( columns ) ) ) };
}

/** The page's own address for a frame, or null while it has none. */
function frameUrl( page: Page ) {
	const url = new URL( page.link, window.location.origin );
	if ( url.origin !== window.location.origin ) return null;
	url.searchParams.set( 'na_site_preview', '1' );
	if ( page.path === null ) url.searchParams.set( 'preview', 'true' );
	return url.href;
}

/** What the page looks like now: the edits nobody has saved, or the page itself. No script runs in it. */
export function PageFrame( { page, edited, onLoad, ...props }: {
	page: Page;
	edited?: string;
	onLoad?: ( frame: HTMLIFrameElement ) => void;
	style?: CSSProperties;
	className?: string;
	inert?: 'true';
	'aria-hidden'?: boolean;
	loading?: 'lazy';
} ) {
	return (
		<iframe { ...props } key={ edited ? 'edited' : page.saved } title={ page.title } sandbox="allow-same-origin"
			{ ...( edited ? { srcDoc: edited } : { src: frameUrl( page ) ?? undefined } ) }
			onLoad={ ( event ) => onLoad?.( event.currentTarget ) } />
	);
}

/** The whole page, unless its layout follows the height of the window. */
function measure( frame: HTMLIFrameElement ) {
	const root = frame.contentDocument?.documentElement;
	if ( ! root ) return WINDOW;
	frame.style.height = WINDOW + 'px';
	const height = Math.min( root.scrollHeight, TALLEST );
	frame.style.height = height + 'px';
	return root.scrollHeight > height + 1 && height < TALLEST ? WINDOW : height;
}

function Artboard( { page, unsaved, zoom, width, open }: { page: Page; unsaved: boolean; zoom: number; width: number; open: () => void } ) {
	const [ height, setHeight ] = useState( WINDOW );
	const edited = unsaved ? snapshotOf( page.key ) : undefined;
	return (
		<div className="spacepress-artboard" style={ { width: width * zoom, height: height * zoom } }>
			<PageFrame page={ page } edited={ edited } loading="lazy" inert="true" aria-hidden
				onLoad={ ( frame ) => setHeight( measure( frame ) ) }
				style={ { width, height, transform: `scale(${ zoom })` } } />
			<button type="button" onClick={ open } aria-label={ sprintf( /* translators: %s: page title. */ __( 'Edit %s', 'spacepress-admin' ), page.title ) } >
				{ unsaved && ! edited && <span>{ __( 'Open this page to see its unsaved changes', 'spacepress-admin' ) }</span> }
			</button>
		</div>
	);
}

/**
 * Every page side by side. The editor keeps its element and becomes one of them, so the page being
 * edited stays mounted with its selection, and only its place and size change.
 */
export function PagesCanvas( { switcher, body }: { switcher: PageSwitcher; body: HTMLElement } ) {
	const { pages, key, unsaved, open, more, loading, loadMore } = switcher;
	const { zoom: chosen } = useSession();
	const editor = body.ownerDocument.defaultView?.frameElement?.closest< HTMLElement >( '.editor-visual-editor' ) ?? null;
	const region = editor?.parentElement ?? null;
	const [ board, setBoard ] = useState< HTMLElement | null >( null );
	const [ listener, size ] = useResizeObserver();
	const device = useSelect( ( select ) => select( editorStore ).getDeviceType(), [] );
	const width = WIDTHS[ device ] ?? WIDTHS.Desktop;
	const room = { width: size.width ?? 0, height: size.height ?? 0 };
	const { columns, fit } = arrange( pages.length, room, width );
	const zoom = chosen ?? fit;
	const editing = zoom >= EDITABLE;
	const index = Math.max( 0, pages.findIndex( ( page ) => page.key === key ) );
	const height = Math.max( 480, ( room.height - LABEL - GAP ) / zoom );
	const activeHeight = editing ? height : WINDOW;

	useLayoutEffect( () => {
		if ( ! region || ! editor ) return;
		const node = document.createElement( 'div' );
		node.className = 'spacepress-pages-canvas__pages';
		region.append( node );
		region.classList.add( 'spacepress-pages-canvas' );
		setBoard( node );
		return () => {
			region.classList.remove( 'spacepress-pages-canvas' );
			region.removeAttribute( 'style' );
			editor.removeAttribute( 'style' );
			editor.inert = false;
			node.remove();
		};
	}, [ region, editor ] );

	const place = ( at: number ): CSSProperties => ( { gridColumn: ( at % columns ) + 1, gridRow: Math.floor( at / columns ) * 2 + 2 } );
	useLayoutEffect( () => {
		if ( ! region || ! editor || ! room.width ) return;
		region.style.setProperty( '--sp-canvas-columns', `repeat(${ columns }, ${ width * zoom }px)` );
		const { gridColumn, gridRow } = place( index );
		Object.assign( editor.style, {
			gridColumn: String( gridColumn ), gridRow: String( Number( gridRow ) + 1 ), width: width + 'px', height: activeHeight + 'px',
			marginBlockEnd: activeHeight * ( zoom - 1 ) + 'px', marginInlineEnd: width * ( zoom - 1 ) + 'px', transform: `scale(${ zoom })`,
		} );
		editor.inert = ! editing;
	}, [ region, editor, room.width, columns, width, zoom, index, activeHeight, editing ] );

	// Bring the page into view when it opens or the zoom changes, not on every resize.
	const shown = useRef( '' );
	useEffect( () => {
		const now = `${ key }:${ zoom }`;
		if ( ! editor || ! room.width || shown.current === now ) return;
		shown.current = now;
		if ( editing ) editor.scrollIntoView( { block: 'nearest', inline: 'center' } );
	}, [ editor, key, zoom, editing, room.width ] );

	const step = ( by: 1 | -1 ) => {
		const next = by > 0 ? STEPS.find( ( value ) => value > zoom + 0.01 ) : STEPS.findLast( ( value ) => value < zoom - 0.01 );
		if ( next ) updateSession( { zoom: next } );
	};
	useEffect( () => {
		if ( ! region ) return;
		const wheel = ( event: WheelEvent ) => {
			if ( ! event.ctrlKey && ! event.metaKey ) return;
			event.preventDefault();
			updateSession( { zoom: Math.min( 1, Math.max( STEPS[ 0 ], zoom * Math.exp( -event.deltaY / 300 ) ) ) } );
		};
		region.addEventListener( 'wheel', wheel, { passive: false } );
		return () => region.removeEventListener( 'wheel', wheel );
	}, [ region, zoom ] );

	const enter = () => updateSession( { zoom: Math.max( 0.67, Math.min( 1, ( room.width - GAP * 2 ) / width ) ) } );
	if ( ! region || ! board ) return null;
	return (
		<>
			{ createPortal( <div className="spacepress-pages-canvas__size">{ listener }</div>, region ) }
			{ createPortal( pages.map( ( page, at ) => {
				const { gridColumn, gridRow } = place( at );
				const active = page.key === key;
				return (
					<div key={ page.key } style={ { display: 'contents' } }>
						<div className="spacepress-pages-canvas__label" style={ { gridColumn, gridRow } } aria-current={ active ? 'page' : undefined }>
							<strong>{ page.title }</strong>
							{ unsaved.has( page.key ) && <UnsavedDot /> }
							<span>{ pageAddress( page ) }</span>
						</div>
						<div className="spacepress-pages-canvas__frame" data-active={ active || undefined } style={ { gridColumn, gridRow: Number( gridRow ) + 1 } }>
							{ active ? ! editing && (
								<button type="button" style={ { width: width * zoom, height: activeHeight * zoom } } onClick={ enter }
									aria-label={ sprintf( /* translators: %s: page title. */ __( 'Edit %s', 'spacepress-admin' ), page.title ) } />
							) : (
								<Artboard page={ page } unsaved={ unsaved.has( page.key ) } zoom={ zoom } width={ width }
									open={ () => { if ( ! editing ) enter(); void open( page ); } } />
							) }
						</div>
					</div>
				);
			} ), board ) }
			{ more && createPortal(
				<Button className="spacepress-pages-canvas__more" variant="secondary" isBusy={ loading } onClick={ loadMore }>{ __( 'Show more pages', 'spacepress-admin' ) }</Button>, board
			) }
			{ createPortal(
				<div className="spacepress-pages-canvas__zoom" role="group" aria-label={ __( 'Zoom', 'spacepress-admin' ) }>
					<Button size="compact" icon={ lineSolid } label={ __( 'Zoom out', 'spacepress-admin' ) } disabled={ zoom <= STEPS[ 0 ] } onClick={ () => step( -1 ) } />
					<Button size="compact" label={ __( 'Show every page', 'spacepress-admin' ) } showTooltip onClick={ () => updateSession( { zoom: null } ) }>
						{ Math.round( zoom * 100 ) }%
					</Button>
					<Button size="compact" icon={ plus } label={ __( 'Zoom in', 'spacepress-admin' ) } disabled={ zoom >= 1 } onClick={ () => step( 1 ) } />
				</div>,
				region
			) }
		</>
	);
}
