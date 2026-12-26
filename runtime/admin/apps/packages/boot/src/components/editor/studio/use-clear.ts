import { useCallback, useEffect, useRef } from 'react';
import { store as blockStore } from '@wordpress/block-editor';
import { useSelect } from '@wordpress/data';

type Box = { left: number; top: number; right: number; bottom: number };
type Mode = 'caret' | 'block' | 'pointer' | 'field';

const GAP = 8;
/** A second click has to find what the first one found, so nothing moves before it can have come. */
const PAUSE = 340;
const PANELS = '.studio-inspector, .studio-notes';
const TOASTS = '.spacepress-admin-notices__snackbar .components-snackbar';

const boxesOf = ( selector: string, root: ParentNode = document ) => Array.from( root.querySelectorAll( selector ), ( node ) => node.getBoundingClientRect() ).filter( ( { height } ) => height > 0 );

/** The bottom of what people see. An on-screen keyboard covers the window without making it smaller. */
function windowEnd() {
	const view = window.visualViewport;
	// Someone who magnifies the page looks at a part of it. That is no keyboard.
	return view && view.scale < 1.01 ? Math.min( window.innerHeight, view.offsetTop + view.height ) : window.innerHeight;
}

/** The part of the screen that no control covers, for something between these two sides. */
export function clearRoom( stage: HTMLElement, sides: { left: number; right: number }, narrow: boolean ): Box {
	const root = stage.parentElement!;
	const area = stage.getBoundingClientRect();
	const low = narrow ? boxesOf( PANELS, root ) : [];
	low.push( ...[ ...boxesOf( '.studio-zoom', root ), ...boxesOf( TOASTS ) ].filter( ( box ) => box.left < sides.right + GAP && box.right > sides.left - GAP ) );
	return {
		top: Math.max( area.top, ...boxesOf( '.studio-header > .studio-pill, .studio-save, .studio-modes, .studio-notices > div', root ).map( ( { bottom } ) => bottom ) ) + GAP,
		bottom: Math.min( area.bottom, windowEnd(), ...low.map( ( { top } ) => top ) ) - GAP,
		left: Math.max( area.left, ...( narrow ? [] : boxesOf( '.studio-outline', root ) ).map( ( { right } ) => right ) ) + GAP,
		right: Math.min( area.right, ...( narrow ? [] : boxesOf( PANELS, root ) ).map( ( { left } ) => left ) ) - GAP,
	};
}

/** How far to move so that `from`–`to` is inside, or only `need` when all of it does not fit. */
function shift( from: number, to: number, low: number, high: number, need: [ number, number ] ) {
	// Something larger than the room is seen well enough while it takes up some of it.
	if ( to - from > high - low ) {
		if ( need[ 0 ] === from && from < high - 60 && to > low + 60 ) return 0;
		[ from, to ] = need;
	}
	return from < low ? from - low : to > high ? Math.min( to - high, from - low ) : 0;
}

/**
 * Keeps the caret, or the chosen block, clear of the controls around it. It follows what someone types or
 * chooses, waits after a click, and never moves the page under someone who scrolls.
 */
export function useClear( { on, stage, body, narrow, makeRoom }: {
	on: boolean;
	stage: HTMLElement | null;
	body: HTMLElement | null;
	narrow: boolean;
	/** The settings cover what was chosen on a page that stands in the middle. Moves the page, if it can. */
	makeRoom: () => boolean;
} ) {
	const clientId = useSelect( ( select ) => select( blockStore ).getSelectedBlockClientId(), [] );
	const latest = useRef( { clientId, narrow, makeRoom } );
	latest.current = { clientId, narrow, makeRoom };
	const now = useRef( { mode: 'block' as Mode, point: { x: 0, y: 0 }, pressed: -Infinity, down: false, browsing: false, follow: 0, quiet: 0, timer: 0 } );

	const reveal = useCallback( () => {
		const state = now.current;
		const { clientId: id, narrow: small } = latest.current;
		const frame = body?.ownerDocument.defaultView?.frameElement as HTMLElement | null | undefined;
		const block = id && body?.querySelector( `[data-block="${ id }"]` );
		// A part of a component can have been chosen, and not all of it.
		const element = block && ( block.querySelector( '[data-studio-chosen]' ) ?? block );
		if ( ! body || ! stage || ! frame || ! element || state.down || stage.hasAttribute( 'inert' ) || stage.parentElement?.hasAttribute( 'data-dragging' ) ) return;
		const outer = frame.getBoundingClientRect();
		const scale = outer.width / ( frame.offsetWidth || 1 );
		const onScreen = ( { left, right, top, bottom }: Box ): Box => ( { left: outer.left + left * scale, right: outer.left + right * scale, top: outer.top + top * scale, bottom: outer.top + bottom * scale } );
		const chosen = onScreen( element.getBoundingClientRect() );
		const caret = caretBox( body, block );
		const { x, y } = state.point;
		const line = caret ? onScreen( caret ) : state.mode === 'pointer' ? onScreen( { left: x - 2, right: x + 2, top: y - 12, bottom: y + 12 } ) : null;
		// Its controls count too: beside the block, or above it where the page has no room.
		const tools = boxesOf( '.studio-block-tools', stage );
		const whole: Box = { left: Math.min( chosen.left, ...tools.map( ( { left } ) => left ) ), right: chosen.right, top: Math.min( chosen.top, ...tools.filter( ( { bottom } ) => bottom <= chosen.top + 2 ).map( ( { top } ) => top ) ), bottom: chosen.bottom };
		const room = clearRoom( stage, whole, small );
		if ( room.bottom - room.top < 24 ) return;
		const down = state.mode === 'field' && ( chosen.top < room.top || chosen.bottom > room.bottom )
			? chosen.top - room.top - Math.max( 0, ( room.bottom - room.top - ( chosen.bottom - chosen.top ) ) / 2 )
			: state.mode === 'pointer' && line ? shift( line.top, line.bottom, room.top, room.bottom, [ line.top, line.bottom ] )
			: shift( whole.top, whole.bottom, room.top, room.bottom, line ? [ line.top, line.bottom ] : [ whole.top, whole.top + room.bottom - room.top ] );
		// After a click only the clicked place counts, so the page stays under the pointer. Its controls may
		// stand over the edge of a block that takes all of the width.
		const wide = whole.right - whole.left > room.right - room.left ? chosen : whole;
		const side = state.mode === 'pointer' && line ? line : wide;
		let across = shift( side.left, side.right, room.left, room.right, line ? [ line.left, line.right ] : [ side.left, side.left + room.right - room.left ] );
		if ( across > 1 && latest.current.makeRoom() ) across = 0;
		if ( Math.abs( down ) < 1 && Math.abs( across ) < 1 ) return;
		const still = state.mode === 'caret' || small || window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
		stage.scrollBy( { top: down, left: across, behavior: still ? 'instant' : 'smooth' } );
	}, [ body, stage ] );

	const ask = useCallback( ( mode: Mode, wait: number ) => {
		const state = now.current;
		if ( performance.now() < state.quiet ) return;
		state.mode = mode;
		clearTimeout( state.timer );
		state.timer = window.setTimeout( reveal, wait );
	}, [ reveal ] );

	// Chosen beside the page: in the outline, by a new block or by moving one.
	useEffect( () => {
		const state = now.current;
		state.browsing = false;
		state.follow = performance.now() + 1500;
		if ( ! on || ! clientId || state.down || performance.now() - state.pressed < PAUSE ) return;
		ask( 'block', PAUSE );
	}, [ on, clientId, ask ] );

	useEffect( () => {
		if ( ! on || ! body || ! stage ) return;
		const doc = body.ownerDocument;
		const state = now.current;
		// A swipe cancels the tap. Subsequent sheet and viewport resizes must not chase the old caret.
		const cancel = () => {
			state.down = false;
			state.browsing = true;
			state.follow = 0;
			clearTimeout( state.timer );
		};
		// Once the handle is in use, a pending reveal must not slide the page
		// sideways under the pointer, especially between Escape and a second drag.
		const grab = ( event: PointerEvent ) => {
			if ( event.target instanceof Element && event.target.closest( '.studio-drag' ) ) cancel();
		};
		const press = ( event: PointerEvent ) => {
			Object.assign( state, { down: true, browsing: false, pressed: performance.now(), point: { x: event.clientX, y: event.clientY }, follow: 0 } );
			clearTimeout( state.timer );
		};
		const lift = () => {
			if ( ! state.down ) return;
			state.down = false;
			ask( 'pointer', PAUSE );
		};
		const type = () => { state.browsing = false; state.follow = performance.now() + 1500; state.pressed = -Infinity; };
		const follow = () => {
			if ( state.down || performance.now() > state.follow || performance.now() - state.pressed < PAUSE ) return;
			ask( 'caret', 0 );
		};
		const typed = () => { type(); follow(); };
		window.addEventListener( 'pointerdown', grab, true );
		doc.addEventListener( 'pointerdown', press, true );
		// The settings can come up under the pointer before it is lifted, and get the rest of the press.
		for ( const target of [ doc, window ] ) {
			target.addEventListener( 'pointerup', lift, true );
			target.addEventListener( 'pointercancel', cancel, true );
		}
		doc.addEventListener( 'keydown', type, true );
		doc.addEventListener( 'input', typed, true );
		doc.addEventListener( 'selectionchange', follow );
		doc.addEventListener( 'touchmove', cancel, { passive: true } );
		stage.addEventListener( 'touchmove', cancel, { passive: true } );
		doc.addEventListener( 'wheel', cancel, { passive: true } );
		stage.addEventListener( 'wheel', cancel, { passive: true } );
		return () => {
			clearTimeout( state.timer );
			window.removeEventListener( 'pointerdown', grab, true );
			doc.removeEventListener( 'pointerdown', press, true );
			for ( const target of [ doc, window ] ) {
				target.removeEventListener( 'pointerup', lift, true );
				target.removeEventListener( 'pointercancel', cancel, true );
			}
			doc.removeEventListener( 'keydown', type, true );
			doc.removeEventListener( 'input', typed, true );
			doc.removeEventListener( 'selectionchange', follow );
			doc.removeEventListener( 'touchmove', cancel );
			stage.removeEventListener( 'touchmove', cancel );
			doc.removeEventListener( 'wheel', cancel );
			stage.removeEventListener( 'wheel', cancel );
		};
	}, [ on, body, stage, ask ] );

	// Controls that come, go or grow: the settings of a block, a message, a keyboard.
	useEffect( () => {
		const root = stage?.parentElement;
		if ( ! on || ! stage || ! root ) return;
		const page = document.documentElement;
		const state = now.current;
		const again = () => {
			const { narrow: small } = latest.current;
			const sheet = small ? boxesOf( PANELS, root )[ 0 ] : undefined;
			const pill = boxesOf( '.studio-zoom', root )[ 0 ];
			const keyboard = Math.max( 0, window.innerHeight - windowEnd() );
			root.toggleAttribute( 'data-keyboard', keyboard > 80 );
			page.style.setProperty( '--studio-keyboard', keyboard + 'px' );
			page.style.setProperty( '--studio-below', Math.round( keyboard + ( sheet?.height ?? ( small && pill ? pill.height + 10 : 0 ) ) ) + 'px' );
			if ( state.down || state.browsing ) return;
			const clicked = performance.now() - state.pressed < 2 * PAUSE;
			const typing = document.activeElement === body?.ownerDocument.defaultView?.frameElement;
			// The sheet on a phone takes half the window. What it is about has to stay in sight above it.
			ask( clicked && ! small ? 'pointer' : typing && ! clicked ? 'caret' : 'block', clicked ? PAUSE : 30 );
		};
		const sizes = new ResizeObserver( again );
		const watch = () => { sizes.disconnect(); for ( const node of root.querySelectorAll( ':scope > .studio-inspector, :scope > .studio-notes, :scope > .studio-zoom, :scope > .studio-header' ) ) sizes.observe( node ); };
		const parts = new MutationObserver( watch );
		parts.observe( root, { childList: true } );
		watch();
		const toasts = document.querySelector( '.spacepress-admin-notices__snackbar' );
		const messages = new MutationObserver( () => { if ( document.activeElement === body?.ownerDocument.defaultView?.frameElement ) again(); } );
		if ( toasts ) messages.observe( toasts, { childList: true, subtree: true } );
		window.visualViewport?.addEventListener( 'resize', again );
		window.visualViewport?.addEventListener( 'scroll', again );
		return () => {
			sizes.disconnect();
			parts.disconnect();
			messages.disconnect();
			window.visualViewport?.removeEventListener( 'resize', again );
			window.visualViewport?.removeEventListener( 'scroll', again );
			page.style.removeProperty( '--studio-keyboard' );
			page.style.removeProperty( '--studio-below' );
		};
	}, [ on, stage, body, ask ] );

	// A restored visit keeps its scroll position. Returning from Fields is an
	// explicit selection, even if the last interaction on the canvas was a swipe.
	const hush = useCallback( () => { now.current.quiet = performance.now() + 900; clearTimeout( now.current.timer ); }, [] );
	const revealField = () => {
		if ( ! body?.querySelector( '[data-studio-chosen]' ) ) return;
		Object.assign( now.current, { quiet: 0, browsing: false, pressed: -Infinity } );
		ask( 'field', 0 );
	};
	return { hush, revealField };
}

/** The line that the caret is on, in the page's own pixels. */
function caretBox( body: HTMLElement, block: Element ): Box | null {
	const doc = body.ownerDocument;
	const selection = doc.getSelection();
	if ( document.activeElement !== doc.defaultView?.frameElement || ! selection?.focusNode || ! block.contains( selection.focusNode ) ) return null;
	const range = doc.createRange();
	range.setStart( selection.focusNode, selection.focusOffset );
	const box = range.getClientRects()[ 0 ];
	if ( box ) return { left: box.left, right: box.right, top: box.top, bottom: box.bottom };
	// An empty text has no line yet. Its element has the room for one.
	const element = selection.focusNode instanceof doc.defaultView.Element ? selection.focusNode : selection.focusNode.parentElement;
	const outer = element?.getBoundingClientRect();
	return outer ? { left: outer.left, right: outer.left + 2, top: outer.top, bottom: Math.min( outer.bottom, outer.top + 40 ) } : null;
}
