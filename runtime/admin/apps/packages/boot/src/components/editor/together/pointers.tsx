import { useEffect, useRef } from 'react';
import { useRegistry } from '@wordpress/data';
import { blockElement, elementOf, selectedBlock } from './anchor';
import { onRooms, othersIn, roomOf, type Anchor } from './rooms';
import { colorOf, inkOn } from './use-people';

/** Spacefast's pointer, as on a published page. Its tip is at 1,1. */
const ARROW = 'M1.25 1.25L6.2 17.6L9.3 11.4L15.8 9.8Z';
/** Where a pointer's name can go, from its tip, as in the style sheet. */
const SIDES = [ [ 'below', 12, 15 ], [ 'below left', -6, 15 ], [ 'above', 12, -21 ], [ 'above left', -6, -21 ] ] as const;
/** A pointer that rests shows no name, so that nobody reads around it. */
const NAMED = 1600;
const DIM = 5000;
/** Room beside the page for a face, and for a name with it. */
const FACE = 28;
const NAME = 92;

type Mark = { pointer: HTMLElement; flag: HTMLElement; badge: HTMLElement; label: HTMLElement; field: HTMLElement; x: number; y: number; vx: number; vy: number; shown: boolean; moved: number; anchor: string; side: string | null; block: string | null; since: number };

const make = ( className: string, parent: HTMLElement ) => {
	const element = document.createElement( 'div' );
	element.className = className;
	parent.append( element );
	return element;
};

/** One step of a spring that does not swing past its end. */
function follow( from: number, speed: number, to: number, time: number ) {
	const pull = 24;
	const away = from - to;
	const change = ( speed + pull * away ) * time;
	const fade = Math.exp( -pull * time );
	return [ to + ( away + change ) * fade, ( speed - pull * change ) * fade ];
}

/** Whether words of the page lie inside a box, given in the page's own pixels. */
function hasWords( doc: Document, box: { left: number; top: number; right: number; bottom: number }, step: number ) {
	const range = doc.createRange();
	for ( let y = box.top; y <= box.bottom; y += step ) {
		for ( let x = box.left; x <= box.right; x += step ) {
			// Safari has only the older of the two.
			const caret = doc.caretPositionFromPoint?.( x, y );
			const older = caret ? undefined : doc.caretRangeFromPoint?.( x, y );
			const text = caret?.offsetNode ?? older?.startContainer;
			const at = caret?.offset ?? older?.startOffset ?? 0;
			if ( text?.nodeType !== Node.TEXT_NODE ) continue;
			range.setStart( text, Math.max( 0, at - 1 ) );
			range.setEnd( text, Math.min( text.textContent?.length ?? 0, at + 1 ) );
			for ( const part of range.getClientRects() ) if ( x >= part.left && x <= part.right && y >= part.top && y <= part.bottom ) return true;
		}
	}
	return false;
}

/**
 * The other people on this page: their pointers, the field they type in, and a face in the margin beside
 * the block they work on. Gutenberg draws their carets. It all lies over the canvas in screen pixels, so
 * each editor's own zoom, width and scroll decide where it goes.
 */
export function Pointers( { page, body, stage, me }: { page: string; body: HTMLElement; stage: HTMLElement; me: number | undefined } ) {
	const layer = useRef< HTMLDivElement >( null );
	const registry = useRegistry();
	useEffect( () => {
		const root = layer.current;
		const frame = body.ownerDocument.defaultView?.frameElement as HTMLElement | null | undefined;
		if ( ! root || ! frame ) return;
		const marks = new Map< number, Mark >();
		const still = window.matchMedia( '(prefers-reduced-motion: reduce)' );
		let turn = 0;
		let last = 0;

		const build = ( name: string, color: string ): Mark => {
			const pointer = make( 'studio-pointer', root );
			pointer.innerHTML = `<svg width="18" height="20" viewBox="0 0 18 20"><path d="${ ARROW }" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" /></svg>`;
			const flag = make( 'studio-pointer__name', pointer );
			const badge = make( 'studio-beside', root );
			const face = make( 'studio-face', badge );
			const label = make( 'studio-beside__name', badge );
			const field = make( 'studio-their-field', root );
			flag.textContent = label.textContent = badge.title = name;
			face.textContent = Array.from( name )[ 0 ]?.toUpperCase() ?? '';
			for ( const element of [ pointer, badge, field ] ) {
				element.style.setProperty( '--person', color );
				element.style.setProperty( '--person-ink', inkOn( color ) );
			}
			return { pointer, flag, badge, label, field, x: 0, y: 0, vx: 0, vy: 0, shown: false, moved: 0, anchor: '', side: null, block: null, since: 0 };
		};
		const drop = ( mark: Mark ) => { for ( const element of [ mark.pointer, mark.badge, mark.field ] ) element.remove(); };

		function draw( time: number ) {
			turn = 0;
			const room = roomOf( page );
			const others = room ? othersIn( page, me ) : [];
			for ( const [ client, mark ] of marks ) if ( ! others.some( ( other ) => other.client === client ) ) { drop( mark ); marks.delete( client ); }
			if ( ! room || ! others.length ) return;
			const step = Math.min( 0.05, last ? ( time - last ) / 1000 : 0.016 );
			last = time;
			const base = root!.getBoundingClientRect();
			const outer = frame!.getBoundingClientRect();
			const scale = outer.width / ( frame!.offsetWidth || 1 );
			const area = stage.getBoundingClientRect();
			// Controls beside the page keep their place. A face goes there only where they leave room.
			const panels = Array.from( stage.parentElement?.querySelectorAll( '.studio-inspector, .studio-notes' ) ?? [], ( panel ) => panel.getBoundingClientRect() ).filter( ( box ) => box.width && box.top < area.top + 200 );
			const next = Array.from( stage.querySelectorAll( '.studio-board' ), ( board ) => board.getBoundingClientRect() ).filter( ( box ) => box.left > outer.right );
			const wall = Math.min( area.right, ...[ ...panels, ...next ].map( ( box ) => box.left ) );
			const free = wall - outer.right;
			const screen = ( anchor: Anchor | null | undefined ) => {
				const element = anchor && elementOf( registry, room, body, anchor );
				const box = element?.getBoundingClientRect();
				return box && box.width ? { left: outer.left + box.left * scale, top: outer.top + box.top * scale, width: box.width * scale, height: box.height * scale } : null;
			};
			const stacked = new Map< number, number >();
			for ( const { client, info, shared, selection } of others ) {
				const color = colorOf( info.id ?? client );
				let mark = marks.get( client );
				if ( ! mark ) marks.set( client, mark = build( info.name, color ) );
				const box = screen( shared?.pointer );
				if ( box && shared?.pointer ) {
					const x = box.left + box.width * shared.pointer.x - base.left;
					const y = box.top + box.height * shared.pointer.y - base.top;
					const anchor = JSON.stringify( shared.pointer );
					if ( anchor !== mark.anchor ) {
						mark.anchor = anchor;
						mark.moved = time;
						// Its name goes where it covers no words. Between lines of text there is no such place, and the face in the margin says who it is.
						const wide = mark.flag.offsetWidth;
						mark.side = SIDES.find( ( [ side, dx, dy ] ) => {
							const left = x + base.left + ( side.endsWith( 'left' ) ? dx - wide : dx );
							const top = y + base.top + dy;
							if ( left < area.left || left + wide > wall || top < area.top ) return false;
							const inPage = ( across: number, down: number ) => [ ( across - outer.left ) / scale, ( down - outer.top ) / scale ];
							const [ l, t ] = inPage( left, top );
							const [ r, b ] = inPage( left + wide, top + 20 );
							return ! hasWords( body.ownerDocument, { left: l, top: t, right: r, bottom: b }, 5 / scale );
						} )?.[ 0 ] ?? null;
						mark.pointer.dataset.side = mark.side ?? '';
					}
					if ( ! mark.shown || still.matches ) Object.assign( mark, { x, y, vx: 0, vy: 0, shown: true } );
					else {
						[ mark.x, mark.vx ] = follow( mark.x, mark.vx, x, step );
						[ mark.y, mark.vy ] = follow( mark.y, mark.vy, y, step );
					}
					const hidden = mark.y < area.top - base.top || mark.y > area.bottom - base.top || mark.x > area.right - base.left || mark.x < 0;
					mark.pointer.hidden = hidden;
					mark.pointer.style.transform = `translate(${ mark.x }px, ${ mark.y }px)`;
					mark.pointer.dataset.kind = shared.touch ? 'touch' : 'mouse';
					mark.pointer.toggleAttribute( 'data-named', mark.side !== null && time - mark.moved < NAMED );
					mark.pointer.toggleAttribute( 'data-resting', time - mark.moved > DIM );
				} else {
					mark.pointer.hidden = true;
					mark.shown = false;
				}
				const typing = screen( shared?.focus );
				mark.field.hidden = ! typing;
				if ( typing ) Object.assign( mark.field.style, { transform: `translate(${ typing.left - base.left - 4 }px, ${ typing.top - base.top - 4 }px)`, width: typing.width + 8 + 'px', height: typing.height + 8 + 'px' } );
				const id = selectedBlock( registry, room, selection );
				const block = id ? blockElement( body, id )?.getBoundingClientRect() : undefined;
				const line = typing ?? ( block && { left: 0, top: outer.top + block.top * scale, width: 0, height: block.height * scale } );
				if ( id !== mark.block ) { mark.block = id; mark.since = time; }
				mark.badge.hidden = ! line;
				if ( line ) {
					// Beside a long text, the face stays where the text can be seen.
					const top = Math.max( area.top + 50, Math.min( line.top, area.bottom - 30 ) );
					const gone = line.top + line.height < area.top + 50 || line.top > area.bottom - 20;
					const row = Math.round( line.top );
					const before = stacked.get( row ) ?? 0;
					stacked.set( row, before + 1 );
					mark.badge.hidden = gone;
					mark.badge.dataset.kind = free >= FACE ? 'face' : 'bar';
					mark.badge.toggleAttribute( 'data-named', free >= NAME && time - mark.since < NAMED );
					mark.badge.style.transform = free >= FACE ? `translate(${ outer.right - base.left + 5 }px, ${ top - base.top + before * 24 }px)` : `translate(${ ( free >= 6 ? outer.right + 2 + before * 4 : Math.max( area.left, outer.left - 5 - before * 4 ) ) - base.left }px, ${ line.top - base.top }px)`;
					mark.badge.style.height = free >= FACE ? '' : line.height + 'px';
				}
			}
			turn = requestAnimationFrame( draw );
		}
		const wake = () => { turn ||= requestAnimationFrame( draw ); };
		wake();
		const stop = onRooms( wake );
		return () => {
			stop();
			cancelAnimationFrame( turn );
			for ( const mark of marks.values() ) drop( mark );
		};
	}, [ page, body, stage, me, registry ] );
	return <div ref={ layer } className="studio-others" aria-hidden="true" />;
}
