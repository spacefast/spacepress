import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@wordpress/compose';

// Fit a 676px page at 68% in the reference workspace, with room for its inspector.
export const DESKTOP = 994;
export const PHONE = 390;
export const GAP = 94;
export const TOP = 87;
const EDGE = 19;
const OUTLINE = 199;
const INSPECTOR = 247;
/** Below this, text is too small to edit and a page only opens. */
export const EDITABLE = 0.4;
const SMALLEST = 0.1;
const LARGEST = 2;
const STEPS = [ 0.1, 0.17, 0.25, 0.33, 0.5, 0.66, 0.8, 1, 1.25, 1.5, 2 ];
const DURATION = 280;
/** Where the header ends. */
const HEAD = 52;

type Room = { width: number; height: number };
type Layout = { count: number; width: number; all: boolean; outline: boolean; narrow: boolean; /** The settings of a block need their room. */ aside: boolean };
/** Where the pages should be when a zoom ends: a point that stays under the pointer, or a page at the left edge. */
type Aim = { point: { x: number; y: number }; now?: boolean } | { page: number; at?: number; /** `at` stands right below the header, and not where the eye is. */ top?: boolean; now?: boolean };

const bounded = ( zoom: number ) => Math.min( LARGEST, Math.max( SMALLEST, zoom ) );

/** The zooms a layout has by itself: every page in view, one page to work on beside the next, and one page alone. */
export function zooms( { count, width, outline, narrow }: Omit< Layout, 'aside' >, room: Room ) {
	const inset = outline && ! narrow ? OUTLINE : 0;
	const edge = narrow ? 12 : EDGE;
	const row = count * width + ( count - 1 ) * GAP;
	return {
		inset, edge,
		// On touch screens leave room for a readable label and a deliberate tap.
		overview: Math.min( 0.5, Math.max( narrow ? 136 / width : 0, bounded( ( room.width - inset - edge * 2 ) / row ) ) ),
		focus: bounded( Math.min( 1, narrow ? ( room.width - edge * 2 ) / width : ( room.width * 0.604 ) / width ) ),
		single: Math.max( EDITABLE, Math.min( 1, ( room.width - inset - edge - ( narrow ? edge : INSPECTOR ) ) / width ) ),
	};
}

/**
 * Pages in one row on a native scroll area. Their places all follow from one CSS variable, so a zoom
 * changes that and the scroll position and never renders a page again.
 */
export function useStage( layout: Layout, active: boolean, body: HTMLElement | null ) {
	const [ stage, setStage ] = useState< HTMLElement | null >( null );
	const [ room, setRoom ] = useState< Room >( { width: 0, height: 0 } );
	const [ chosen, setChosen ] = useState< number | null >( null );
	const still = useReducedMotion();
	const { width, all } = layout;
	const { inset, edge, overview, focus, single } = zooms( layout, room );
	// A zoom chosen for the previous device can put the new page off screen.
	const previousWidth = useRef( width );
	const resized = previousWidth.current !== width;
	const zoom = ( resized ? null : chosen ) ?? ( all ? overview : single );
	useLayoutEffect( () => {
		if ( ! resized ) return;
		previousWidth.current = width;
		setChosen( null );
	}, [ resized, width ] );
	// One page alone stands in the middle of the room there is.
	const space = all ? 0 : room.width - inset - edge - ( layout.aside && ! layout.narrow ? INSPECTOR : edge );
	const startAt = useCallback( ( scale: number ) => inset + edge + Math.max( 0, ( space - width * scale ) / 2 ), [ inset, edge, space, width ] );
	const start = startAt( zoom );
	const now = useRef( { zoom: 0, start: 0 } );
	const aim = useRef< Aim | null >( null );
	const frame = useRef( 0 );
	const [ aimed, setAimed ] = useState( 0 );

	useEffect( () => {
		if ( ! stage ) return;
		const observer = new ResizeObserver( () => setRoom( { width: stage.clientWidth, height: stage.clientHeight } ) );
		observer.observe( stage );
		return () => observer.disconnect();
	}, [ stage ] );

	const place = useCallback( ( zoom: number, start: number ) => {
		now.current = { zoom, start };
		stage?.style.setProperty( '--z', String( zoom ) );
		stage?.style.setProperty( '--x', start + 'px' );
	}, [ stage ] );

	useLayoutEffect( () => {
		if ( ! stage || ! room.width ) return;
		const from = { ...now.current, left: stage.scrollLeft, top: stage.scrollTop };
		// Kept until the pages are there. Something else can change on the way, such as an opened panel.
		const to = aim.current;
		cancelAnimationFrame( frame.current );
		const first = from.zoom === 0;
		if ( ! first && ! to && from.zoom === zoom && from.start === start ) return;
		const scroll = ( share: number, z: number, x: number ) => {
			if ( to && 'page' in to ) {
				const left = to.page * ( width + GAP ) * zoom;
				const top = to.at === undefined ? 0 : Math.max( 0, to.top ? to.at * zoom + TOP - HEAD : to.at * zoom - ( room.height - TOP ) / 3 );
				stage.scrollTo( from.left + ( left - from.left ) * share, from.top + ( top - from.top ) * share );
			} else {
				const { x: atX, y: atY } = to ? to.point : { x: start, y: TOP };
				stage.scrollTo( ( from.left + atX - from.start ) / from.zoom * z + x - atX, ( from.top + atY - TOP ) / from.zoom * z + TOP - atY );
			}
		};
		if ( first || still || resized || to?.now ) {
			place( zoom, start );
			if ( ! first || to ) scroll( 1, zoom, start );
			if ( resized && ! all ) stage.scrollLeft = 0;
			aim.current = null;
			return;
		}
		const began = performance.now();
		const step = ( time: number ) => {
			const done = Math.min( 1, Math.max( 0, ( time - began ) / DURATION ) );
			const share = 1 - ( 1 - done ) ** 3;
			// Equal steps of a zoom are equal factors.
			const z = from.zoom * ( zoom / from.zoom ) ** share;
			const x = from.start + ( start - from.start ) * share;
			place( z, x );
			scroll( share, z, x );
			if ( done < 1 ) frame.current = requestAnimationFrame( step );
			else aim.current = null;
		};
		frame.current = requestAnimationFrame( step );
		return () => cancelAnimationFrame( frame.current );
	}, [ stage, room.width, room.height, zoom, start, width, still, place, aimed, resized, all ] );

	const move = useCallback( ( next: number | null, to: Aim ) => {
		aim.current = to;
		setChosen( next );
		setAimed( ( count ) => count + 1 );
	}, [] );
	const middle = { x: room.width / 2, y: room.height / 2 };

	useEffect( () => {
		if ( ! active || ! stage ) return;
		const root = body?.ownerDocument.documentElement;
		const inner = body?.ownerDocument.defaultView?.frameElement;
		const events = new AbortController();
		const { signal } = events;
		// Interrupt a trip to a page at its current position instead of fighting the next swipe.
		const take = () => {
			if ( ! aim.current ) return;
			cancelAnimationFrame( frame.current );
			aim.current = null;
			setChosen( now.current.zoom );
		};
		const point = ( target: EventTarget | null, x: number, y: number ) => {
			const box = stage.getBoundingClientRect();
			const sheet = target === root ? inner?.getBoundingClientRect() : null;
			const scale = sheet ? now.current.zoom : 1;
			return { x: ( sheet?.left ?? 0 ) + x * scale - box.left, y: ( sheet?.top ?? 0 ) + y * scale - box.top };
		};
		const wheel = ( event: WheelEvent ) => {
			if ( ! event.ctrlKey && ! event.metaKey ) return take();
			event.preventDefault();
			move( bounded( now.current.zoom * Math.exp( -event.deltaY / 240 ) ), { point: point( event.currentTarget, event.clientX, event.clientY ), now: true } );
		};

		// A single finger scrolls natively, including momentum. Only a second finger takes over.
		// Screen coordinates stay independent of the frame moving and scaling below the fingers.
		let pinch: ( ( a: Touch, b: Touch ) => void ) | undefined;
		let pending = 0;
		let paint: ( () => void ) | undefined;
		const flush = () => {
			pending = 0;
			paint?.();
			paint = undefined;
		};
		const begin = ( event: TouchEvent ) => {
			take();
			if ( event.touches.length !== 2 || ! now.current.zoom ) return;
			const [ a, b ] = event.touches;
			const distance = Math.hypot( a.screenX - b.screenX, a.screenY - b.screenY );
			if ( ! distance ) return;
			event.preventDefault();
			const { zoom: initial, start: left } = now.current;
			const center = point( event.currentTarget, ( a.clientX + b.clientX ) / 2, ( a.clientY + b.clientY ) / 2 );
			const x = ( stage.scrollLeft + center.x - left ) / initial;
			const y = ( stage.scrollTop + center.y - TOP ) / initial;
			// Let the browser move the existing pages once per paint. Commit the zoom to React on release.
			pinch = ( one, two ) => {
				const z = bounded( initial * Math.hypot( one.screenX - two.screenX, one.screenY - two.screenY ) / distance );
				const dx = ( one.screenX + two.screenX - a.screenX - b.screenX ) / 2;
				const dy = ( one.screenY + two.screenY - a.screenY - b.screenY ) / 2;
				const offset = startAt( z );
				place( z, offset );
				stage.scrollTo( x * z + offset - center.x - dx, y * z + TOP - center.y - dy );
			};
		};
		const change = ( event: TouchEvent ) => {
			if ( ! pinch || event.touches.length !== 2 ) return;
			const [ a, b ] = event.touches;
			paint = () => pinch?.( a, b );
			pending ||= requestAnimationFrame( flush );
		};
		const end = () => {
			if ( ! pinch ) return;
			cancelAnimationFrame( pending );
			flush();
			pinch = undefined;
			setChosen( now.current.zoom );
		};
		for ( const target of [ stage, root ] ) {
			target?.addEventListener( 'wheel', wheel, { passive: false, signal } );
			target?.addEventListener( 'touchstart', begin, { passive: false, signal } );
			target?.addEventListener( 'touchmove', change, { passive: true, signal } );
			target?.addEventListener( 'touchend', end, { signal } );
			target?.addEventListener( 'touchcancel', end, { signal } );
		}
		return () => {
			events.abort();
			cancelAnimationFrame( pending );
		};
	}, [ stage, active, body, move, place, startAt ] );

	return {
		setStage, stage, room, zoom, narrow: layout.narrow,
		/** Room after the last page, so that it can stand at the left edge too. */
		tail: all && zoom >= EDITABLE ? Math.max( edge, room.width - start - width * zoom ) : edge,
		editable: zoom >= EDITABLE,
		inFit: chosen === null,
		fit: () => move( null, all ? { page: 0 } : { point: { x: start, y: TOP } } ),
		/** What stands right below the header, in the page's own pixels. */
		at: () => Math.max( 0, ( ( stage?.scrollTop ?? 0 ) + HEAD - TOP ) / ( now.current.zoom || 1 ) ),
		/** Zooms at `point`, or at the middle of the window. */
		step( by: 1 | -1, point = middle ) {
			const next = by > 0 ? STEPS.find( ( value ) => value > zoom + 0.01 ) : STEPS.findLast( ( value ) => value < zoom - 0.01 );
			if ( next ) move( next, { point } );
		},
		/** Brings a page to the left edge, large enough to edit. `at` is a place on it that should be in view. */
		show( page: number, at?: number, top = false ) {
			move( zoom >= EDITABLE ? chosen : all ? Math.max( EDITABLE, focus ) : null, { page: all ? page : 0, at, top } );
		},
		/** The same page after a change of the row, without the way there. */
		land: ( page: number, at: number ) => move( chosen, { page: all ? page : 0, at, top: true, now: true } ),
		reset: () => move( null, { page: 0, now: true } ),
	};
}

export type Stage = ReturnType< typeof useStage >;
