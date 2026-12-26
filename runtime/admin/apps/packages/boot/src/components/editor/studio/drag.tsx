import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { speak } from '@wordpress/a11y';
import { store as blockStore } from '@wordpress/block-editor';
import { Icon } from '@wordpress/components';
import { useDispatch, useSelect } from '@wordpress/data';
import { __, sprintf } from '@wordpress/i18n';
import { dragHandle } from '@wordpress/icons';
import { destination, type BlockSelectors } from '../block-placement';
import { blockName, wordsIn } from './names';
import { clearRoom } from './use-clear';

type Box = { x: number; y: number; width: number; height: number };
export const placed = ( index: number, box: Box ) => ( { '--i': index, '--bx': box.x, '--by': box.y, '--bw': box.width, '--bh': box.height } ) as CSSProperties;

/** Somewhere the held block can go, with the line that shows it. The place it has now has no `to`. */
type Place = { to: { root: string; index: number } | null; line: Box; beside: string; position: 'before' | 'inside' | 'after' };

/** Every place for a block in reading order, in the page's own pixels. */
function placesFor( blocks: BlockSelectors, body: HTMLElement, source: string ): Place[] {
	const name = blocks.getBlockName( source ) ?? '';
	const home = blocks.getBlockRootClientId( source ) ?? '';
	// A section of the page stays one: it lands between the others, never inside one.
	const section = home === '' && ( name === 'core/group' || Object.hasOwn( window.spContentBlocks ?? {}, name ) );
	const boxOf = ( id: string ) => {
		const box = body.querySelector( `[data-block="${ id }"]` )?.getBoundingClientRect();
		return box?.width && box.height ? box : null;
	};
	const found: Place[] = [];
	const visit = ( root: string ) => {
		const order = blocks.getBlockOrder( root );
		const across = blocks.getBlockListSettings( root )?.orientation === 'horizontal';
		const at = order.indexOf( source );
		if ( root && ! order.length ) {
			const box = boxOf( root );
			const to = box && destination( blocks, root, source, 'inside' );
			if ( to ) found.push( { to, beside: root, position: 'inside', line: { x: box.left, y: box.top + box.height / 2, width: box.width, height: 0 } } );
		}
		order.forEach( ( id, index ) => {
			const box = boxOf( id );
			const add = ( position: 'before' | 'after' ) => {
				if ( ! box ) return;
				const here = at >= 0 && ( index === at || ( position === 'before' ? index === at + 1 : index === at - 1 ) );
				const to = here ? null : destination( blocks, id, source, position );
				if ( ! here && ! to ) return;
				const end = position === 'after';
				found.push( { to, beside: id, position, line: across ? { x: end ? box.right + 4 : box.left - 4, y: box.top, width: 0, height: box.height }
					: { x: box.left, y: Math.max( 2, end ? box.bottom + 6 : box.top - 6 ), width: box.width, height: 0 } } );
			};
			// The place it has is one place, and not the two around it.
			if ( index !== at + 1 || at < 0 ) add( 'before' );
			if ( id !== source && ! section ) visit( id );
			if ( index === order.length - 1 && index !== at ) add( 'after' );
		} );
	};
	visit( '' );
	return found;
}

/**
 * Whether a held block is well over the one before or after it. A section can be taller than the window,
 * so its far side cannot be what decides.
 */
function overNeighbor( blocks: BlockSelectors, body: HTMLElement, source: string, y: number ) {
	const boxOf = ( id: string | null ) => id ? body.querySelector( `[data-block="${ id }"]` )?.getBoundingClientRect() : undefined;
	const before = boxOf( blocks.getPreviousBlockClientId( source ) );
	const after = boxOf( blocks.getNextBlockClientId( source ) );
	return !! before && y < before.bottom - Math.min( 40, before.height / 2 ) || !! after && y > after.top + Math.min( 40, after.height / 2 );
}

/** The nearest line. One that is not above or below the pointer counts as farther away. */
function nearest( places: Place[], x: number, y: number ) {
	let best: Place | null = null;
	let least = Infinity;
	for ( const place of places ) {
		const { line } = place;
		const dx = Math.max( line.x - x, 0, x - line.x - line.width );
		const dy = Math.max( line.y - y, 0, y - line.y - line.height );
		const away = line.width ? dx * 3 + dy : dx + dy * 3;
		if ( away < least ) { least = away; best = place; }
	}
	return best;
}

/**
 * Moves the selected block. A mouse, a pen or a finger drags it, and a line shows where it will land.
 * From the keyboard, the arrow keys choose the place and Enter takes it. Escape leaves it where it was.
 */
export function DragHandle( { body, index, clientId, label }: { body: HTMLElement; index: number; clientId: string; label: string } ) {
	const blocks = useSelect( blockStore );
	const { startDraggingBlocks, stopDraggingBlocks, moveBlocksToPosition, selectBlock } = useDispatch( blockStore );
	const [ held, setHeld ] = useState< 'pointer' | 'keys' | null >( null );
	const [ place, setPlace ] = useState< Place | null >( null );
	const chip = useRef< HTMLDivElement >( null );
	const handle = useRef< HTMLButtonElement >( null );
	const pointer = useRef< { id: number; x: number; y: number; from: { x: number; y: number } } | null >( null );
	const landing = useRef< Place | null >( null );
	const frame = body.ownerDocument.defaultView?.frameElement as HTMLElement | null | undefined;
	const show = ( next: Place | null ) => {
		landing.current = next;
		setPlace( next );
	};
	const end = ( move: boolean ) => {
		const to = move ? landing.current?.to : null;
		pointer.current = null;
		void stopDraggingBlocks();
		setHeld( null );
		show( null );
		if ( ! to ) return;
		void moveBlocksToPosition( [ clientId ], blocks.getBlockRootClientId( clientId ) ?? '', to.root, to.index );
		void selectBlock( clientId, null );
		speak( __( 'Block moved.', 'spacepress-admin' ) );
	};
	const finish = useRef( end );
	finish.current = end;

	useEffect( () => {
		if ( ! held ) return;
		const studio = document.querySelector( '.studio' );
		studio?.setAttribute( 'data-dragging', held );
		const keys = ( event: KeyboardEvent ) => {
			if ( event.key !== 'Escape' ) return;
			event.preventDefault();
			event.stopImmediatePropagation();
			finish.current( false );
			speak( __( 'The block stays where it was.', 'spacepress-admin' ) );
		};
		const doc = body.ownerDocument;
		window.addEventListener( 'keydown', keys, true );
		doc.addEventListener( 'keydown', keys, true );
		return () => {
			studio?.removeAttribute( 'data-dragging' );
			window.removeEventListener( 'keydown', keys, true );
			doc.removeEventListener( 'keydown', keys, true );
		};
	}, [ held, body ] );

	// The page can scroll or change under a pointer that stays still, so its place is read on every frame.
	useEffect( () => {
		const stage = document.querySelector< HTMLElement >( '.studio-stage' );
		if ( held !== 'pointer' || ! stage || ! frame ) return;
		const narrow = !! stage.closest( '[data-narrow]' );
		let places: Place[] = [];
		let read = -Infinity;
		// Dragging up from the dock crosses the lower scroll zone on the way
		// to the page. Only scroll down once the finger has left that zone.
		let canScrollDown = ! narrow;
		let turn = requestAnimationFrame( function follow( time ) {
			const now = pointer.current;
			if ( ! now ) return;
			const outer = frame.getBoundingClientRect();
			const scale = outer.width / ( frame.offsetWidth || 1 );
			if ( time - read > 300 ) { places = placesFor( blocks, body, clientId ); read = time; }
			const y = ( now.y - outer.top ) / scale;
			const next = nearest( overNeighbor( blocks, body, clientId, y ) ? places.filter( ( { to } ) => to ) : places, ( now.x - outer.left ) / scale, y );
			if ( next?.beside !== landing.current?.beside || next?.position !== landing.current?.position || next?.line.y !== landing.current?.line.y || next?.line.x !== landing.current?.line.x ) show( next );
			if ( chip.current ) {
				// Its label stays inside the window, also beside a finger at the edge.
				const { offsetWidth, offsetHeight } = chip.current;
				chip.current.style.transform = `translate(${ Math.max( 0, Math.min( now.x, window.innerWidth - offsetWidth - 28 ) ) }px, ${ Math.min( now.y, window.innerHeight - offsetHeight - 28 ) }px)`;
			}
			const { top, bottom } = clearRoom( stage, { left: now.x, right: now.x }, narrow );
			const edge = Math.min( 90, ( bottom - top ) / 6 );
			if ( now.from.y < bottom - edge || now.y < bottom - edge ) canScrollDown = true;
			const over = now.y < top + edge ? now.y - top - edge : canScrollDown && now.y > bottom - edge ? now.y - bottom + edge : 0;
			if ( over ) stage.scrollBy( 0, Math.max( -14, Math.min( 14, over / 4 ) ) );
			turn = requestAnimationFrame( follow );
		} );
		return () => cancelAnimationFrame( turn );
	}, [ held, body, blocks, clientId, frame ] );

	function press( event: React.PointerEvent< HTMLButtonElement > ) {
		if ( event.button !== 0 || ! event.isPrimary ) return;
		event.currentTarget.setPointerCapture( event.pointerId );
		const at = { x: event.clientX, y: event.clientY };
		pointer.current = { id: event.pointerId, ...at, from: at };
	}
	function move( event: React.PointerEvent ) {
		const now = pointer.current;
		if ( now?.id !== event.pointerId ) return;
		Object.assign( now, { x: event.clientX, y: event.clientY } );
		if ( held || Math.hypot( now.x - now.from.x, now.y - now.from.y ) < 4 ) return;
		setHeld( 'pointer' );
		void startDraggingBlocks( [ clientId ] );
	}
	function lift( event: React.PointerEvent, move: boolean ) {
		if ( pointer.current?.id !== event.pointerId ) return;
		if ( held ) end( move );
		else pointer.current = null;
	}
	function key( event: React.KeyboardEvent ) {
		if ( held === 'pointer' ) return;
		const by = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[ event.key ];
		if ( event.key === 'Enter' || event.key === ' ' ) {
			event.preventDefault();
			if ( held ) return end( true );
		} else if ( ! by || ! held ) return;
		event.preventDefault();
		event.stopPropagation();
		const places = placesFor( blocks, body, clientId );
		const at = landing.current ? places.findIndex( ( { beside, position } ) => beside === landing.current!.beside && position === landing.current!.position ) : places.findIndex( ( { to } ) => ! to );
		const next = places[ Math.min( places.length - 1, Math.max( 0, at + ( by ?? 0 ) ) ) ];
		if ( ! next ) return;
		setHeld( 'keys' );
		show( next );
		reveal( next );
		speak( ! next.to ? __( 'Where it is now. Use the arrow keys to choose another place, Enter to move and Escape to cancel.', 'spacepress-admin' )
			: say( next ), 'assertive' );
	}
	/** Names a place by what is there. */
	function say( { beside, position }: Place ) {
		const element = body.querySelector( `[data-block="${ beside }"]` );
		const name = element && wordsIn( element ) || blockName( blocks.getBlockName( beside ), ! blocks.getBlockRootClientId( beside ) );
		return sprintf( { /* translators: %s: text of a block. */ before: __( 'Before “%s”', 'spacepress-admin' ), /* translators: %s: text of a block. */ inside: __( 'Inside “%s”', 'spacepress-admin' ), /* translators: %s: text of a block. */ after: __( 'After “%s”', 'spacepress-admin' ) }[ position ], name );
	}
	/** The chosen place comes into view. */
	function reveal( { line }: Place ) {
		const stage = document.querySelector< HTMLElement >( '.studio-stage' );
		if ( ! stage || ! frame ) return;
		const outer = frame.getBoundingClientRect();
		const scale = outer.width / ( frame.offsetWidth || 1 );
		const { top, bottom } = clearRoom( stage, { left: outer.left, right: outer.right }, !! stage.closest( '[data-narrow]' ) );
		const y = outer.top + line.y * scale;
		if ( y < top + 20 || y > bottom - 20 ) stage.scrollBy( { top: y - ( top + bottom ) / 2, behavior: 'instant' } );
	}
	return (
		<>
			<button ref={ handle } type="button" className="studio-drag" aria-label={ __( 'Drag to move', 'spacepress-admin' ) } aria-description={ __( 'Or press Enter, choose a place with the arrow keys and press Enter again.', 'spacepress-admin' ) } aria-pressed={ held === 'keys' || undefined }
				onPointerDown={ press } onPointerMove={ move } onPointerUp={ ( event ) => lift( event, true ) } onPointerCancel={ ( event ) => lift( event, false ) }
				onKeyDown={ key } onBlur={ () => { if ( held === 'keys' ) end( false ); } }><Icon icon={ dragHandle } size={ 16 } /></button>
			{ held === 'pointer' && createPortal( <div ref={ chip } className="studio-chip">{ label }{ place?.to && <small>{ say( place ) }</small> }</div>, document.querySelector( '.studio' ) ?? document.body ) }
			{ held && place?.to && createPortal( <div className="studio-drop" data-upright={ place.line.height > 0 || undefined } style={ placed( index, place.line ) } />, document.querySelector( '.studio-row-of-pages' ) ?? document.body ) }
		</>
	);
}
