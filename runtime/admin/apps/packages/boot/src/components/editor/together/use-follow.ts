import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useRegistry } from '@wordpress/data';
import { __, sprintf } from '@wordpress/i18n';
import { store as noticesStore } from '@wordpress/notices';
import type { PageSwitcher } from '../pages/use-page-switcher';
import type { Stage } from '../studio/use-stage';
import { blockElement, elementOf, selectedBlock } from './anchor';
import { onRooms, othersIn, roomOf } from './rooms';
import type { Person } from './use-people';

/**
 * Goes to where someone else works, once or for as long as this person does nothing. Any key, press or
 * scroll of their own ends it, and so does the other person leaving.
 */
export function useFollow( { people, me, switcher, body, live, stage, index }: {
	people: Person[];
	me: number | undefined;
	switcher: PageSwitcher;
	body: HTMLElement | null;
	live: boolean;
	stage: Stage;
	index: number;
} ) {
	const registry = useRegistry();
	const { createInfoNotice } = useDispatch( noticesStore );
	const [ target, setTarget ] = useState< { user: number; stay: boolean } | null >( null );
	const { pages, key, open, loading } = switcher;
	const person = target ? people.find( ( { user } ) => user === target.user ) : undefined;
	const latest = useRef( { name: '' } );
	if ( person ) latest.current.name = person.name;

	const stop = useCallback( ( why?: string ) => {
		setTarget( null );
		if ( why ) void createInfoNotice( why, { type: 'snackbar', id: 'studio-follow' } );
	}, [ createInfoNotice ] );

	/** Where they are on the open page, in its own pixels: their pointer, else their caret, else what they look at. */
	const placeOf = useCallback( ( user: number, looking: boolean ) => {
		const room = roomOf( key );
		const other = room && othersIn( key, me ).find( ( { client, info } ) => ( info.id ?? client ) === user );
		if ( ! room || ! other || ! body ) return undefined;
		const { view, pointer } = other.shared ?? {};
		for ( const anchor of looking ? [ view, pointer ] : [ pointer, view ] ) {
			const box = anchor && elementOf( registry, room, body, anchor )?.getBoundingClientRect();
			if ( anchor && box ) return box.top + box.height * anchor.y;
			const id = selectedBlock( registry, room, other.selection );
			const block = id ? blockElement( body, id )?.getBoundingClientRect() : undefined;
			if ( block ) return block.top;
		}
		return undefined;
	}, [ key, me, body, registry ] );

	// The person is gone, or may not be seen any more.
	useEffect( () => {
		if ( target && ! person ) stop( sprintf( /* translators: %s: name. */ __( '%s is not editing any more.', 'spacepress-admin' ), latest.current.name ) );
	}, [ target, person, stop ] );

	const there = person?.page;
	const asked = useRef< string | null >( null );
	useEffect( () => {
		if ( ! target || ! there || there === key ) { asked.current = null; return; }
		if ( asked.current === there ) return;
		const page = pages.find( ( candidate ) => candidate.key === there );
		if ( page ) {
			asked.current = there;
			void open( page );
		}
		else if ( ! loading ) stop( __( 'That page is not in this list.', 'spacepress-admin' ) );
	}, [ target, there, key, pages, open, loading, stop ] );

	const { show } = stage;
	const move = useRef( show );
	move.current = show;
	useEffect( () => {
		if ( ! target || there !== key || ! live ) return;
		let last: number | undefined;
		const look = () => {
			const at = placeOf( target.user, target.stay );
			if ( at === undefined || ( last !== undefined && Math.abs( at - last ) < 24 ) ) return;
			last = at;
			move.current( index, at );
			if ( ! target.stay ) setTarget( null );
		};
		look();
		// They have the page open and have not touched it yet. The page itself is the place.
		const wait = target.stay ? 0 : window.setTimeout( () => setTarget( null ), 1500 );
		const off = onRooms( look );
		return () => { clearTimeout( wait ); off(); };
	}, [ target, there, key, live, index, placeOf ] );

	// Whoever does something decides where to look.
	const following = target?.stay ? target.user : null;
	const area = stage.stage;
	useEffect( () => {
		if ( following === null ) return;
		const end = ( event: Event ) => {
			if ( event instanceof KeyboardEvent && [ 'Shift', 'Control', 'Alt', 'Meta' ].includes( event.key ) ) return;
			stop();
		};
		const doc = body?.ownerDocument;
		const targets = [ window, doc ].filter( ( each ) => !! each );
		for ( const each of targets ) each.addEventListener( 'keydown', end, true );
		for ( const each of [ area, doc ] ) for ( const name of [ 'wheel', 'touchmove', 'pointerdown' ] ) each?.addEventListener( name, end, { capture: true, passive: true } );
		return () => {
			for ( const each of targets ) each.removeEventListener( 'keydown', end, true );
			for ( const each of [ area, doc ] ) for ( const name of [ 'wheel', 'touchmove', 'pointerdown' ] ) each?.removeEventListener( name, end, true );
		};
	}, [ following, body, area, stop ] );

	return {
		following: following !== null && person ? person : null,
		go: ( { user }: Person ) => setTarget( { user, stay: false } ),
		follow: ( next: Person | null ) => next ? setTarget( { user: next.user, stay: true } ) : stop(),
	};
}
