import { useEffect } from 'react';
import { useRegistry } from '@wordpress/data';
import { anchorOf, FIELD } from './anchor';
import { roomOf, share, type Anchor } from './rooms';

const EVERY = 80;
const VIEW_EVERY = 250;
/** How long a tap is shown. A finger that was lifted points nowhere. */
const TAP = 1500;

/** Tells the others on the page where this person points, types and looks. Only while there are others. */
export function usePointer( { on, page, body, stage }: { on: boolean; page: string; body: HTMLElement | null; stage: HTMLElement | null } ) {
	const registry = useRegistry();
	useEffect( () => {
		const doc = body?.ownerDocument;
		const view = doc?.defaultView;
		const frame = view?.frameElement as HTMLElement | null | undefined;
		if ( ! on || ! doc || ! view || ! frame || ! stage ) return;
		/** Where the pointer is on the screen. The page moves under it when someone scrolls or zooms. */
		let at: { x: number; y: number } | null = null;
		let tapped = 0;
		let timer = 0;
		let looking = 0;
		const sent: { pointer: string; view: string; focus: string } = { pointer: 'null', view: 'null', focus: 'null' };
		const tell = ( part: 'pointer' | 'view' | 'focus', anchor: Anchor | null, touch = false ) => {
			const text = JSON.stringify( anchor );
			if ( sent[ part ] === text ) return;
			sent[ part ] = text;
			share( { [ part ]: anchor, ...( part === 'pointer' && { touch: touch || undefined } ) } );
		};
		const inside = ( x: number, y: number ) => {
			const room = roomOf( page );
			const outer = frame.getBoundingClientRect();
			const scale = outer.width / ( frame.offsetWidth || 1 );
			const point = { x: ( x - outer.left ) / scale, y: ( y - outer.top ) / scale };
			return room ? anchorOf( registry, room, doc.elementFromPoint( point.x, point.y ), point.x, point.y ) : null;
		};
		/** Between two blocks there is nothing to name, so the closest one stands for the place. */
		const near = ( x: number, y: number ) => {
			for ( const by of [ 0, 16, -16, 40, -40, 90 ] ) {
				const anchor = inside( x, y + by );
				if ( anchor ) return anchor;
			}
			return null;
		};
		const point = () => { timer = 0; tell( 'pointer', at && near( at.x, at.y ), tapped > 0 ); };
		const soon = () => { timer ||= window.setTimeout( point, EVERY ); };
		const move = ( event: PointerEvent ) => {
			const outer = frame.getBoundingClientRect();
			const scale = outer.width / ( frame.offsetWidth || 1 );
			const touch = event.pointerType === 'touch';
			if ( touch && event.type === 'pointermove' ) return;
			at = { x: outer.left + event.clientX * scale, y: outer.top + event.clientY * scale };
			clearTimeout( tapped );
			tapped = touch ? window.setTimeout( leave, TAP ) : 0;
			soon();
		};
		const leave = () => {
			at = null;
			tapped = 0;
			clearTimeout( timer );
			timer = 0;
			tell( 'pointer', null );
		};
		const out = ( event: PointerEvent ) => { if ( ! event.relatedTarget && event.pointerType !== 'touch' ) leave(); };
		const hidden = () => { if ( document.visibilityState === 'hidden' ) leave(); };
		// Gutenberg tells of a caret in its own texts. A field of a component is this editor's.
		const focus = () => {
			const field = doc.activeElement?.closest( FIELD );
			const room = roomOf( page );
			tell( 'focus', field && room ? anchorOf( registry, room, field, 0, 0 ) : null );
		};
		const look = () => {
			looking = 0;
			const area = stage.getBoundingClientRect();
			const outer = frame.getBoundingClientRect();
			tell( 'view', near( outer.left + outer.width / 2, area.top + area.height / 3 ) );
		};
		const moved = () => { if ( at ) soon(); looking ||= window.setTimeout( look, VIEW_EVERY ); };
		doc.addEventListener( 'pointermove', move, { passive: true } );
		doc.addEventListener( 'pointerdown', move, { passive: true } );
		doc.addEventListener( 'pointerout', out );
		doc.addEventListener( 'visibilitychange', hidden );
		doc.addEventListener( 'focusin', focus );
		doc.addEventListener( 'focusout', focus );
		stage.addEventListener( 'scroll', moved, { passive: true } );
		view.addEventListener( 'blur', leave );
		const sizes = new ResizeObserver( moved );
		sizes.observe( frame );
		moved();
		focus();
		return () => {
			clearTimeout( timer );
			clearTimeout( tapped );
			clearTimeout( looking );
			doc.removeEventListener( 'pointermove', move );
			doc.removeEventListener( 'pointerdown', move );
			doc.removeEventListener( 'pointerout', out );
			doc.removeEventListener( 'visibilitychange', hidden );
			doc.removeEventListener( 'focusin', focus );
			doc.removeEventListener( 'focusout', focus );
			stage.removeEventListener( 'scroll', moved );
			view.removeEventListener( 'blur', leave );
			sizes.disconnect();
			share( { pointer: null, touch: undefined, focus: null, view: null } );
		};
	}, [ on, page, body, stage, registry ] );
}
