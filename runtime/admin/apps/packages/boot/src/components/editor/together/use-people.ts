import { useCallback, useEffect, useRef, useState } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { store as coreStore } from '@wordpress/core-data';
import { useSelect } from '@wordpress/data';
import { unlock } from '@spacepress-admin/admin-toolkit';
import { isRefused, nameTabs, onRooms, openRoom, othersIn, refuse, TAB, together } from './rooms';

/** Someone else who edits, and the page they have open. */
export type Person = { user: number; name: string; avatar: string; color: string; page: string; /** Their caret and pointer reach this page. */ here: boolean };
type Answer = { allowed: boolean; people: { tab: string; user: number; name: string; avatar: string; page: string }[]; versions: string };
export type Connection = 'connected' | 'connecting' | 'disconnected' | undefined;

// The colors that Gutenberg gives carets and notes, so that one person has one color everywhere.
const COLORS = [ '#6F42C1', '#D94145', '#FBBF24', '#FF35EE', '#879F11', '#0F766E', '#00CFFF' ];
export const colorOf = ( user: number ) => COLORS[ user % COLORS.length ];
/** Which text color can be read on it. */
export const inkOn = ( color: string ) => [ '#FBBF24', '#00CFFF' ].includes( color ) ? '#16161b' : '#fff';

const ALONE = 12000;
const WITH_OTHERS = 5000;

export const connectionOf = ( core: unknown, name: string, id: number | string ) => ( unlock( core ) as { getEntitySyncConnectionStatus?: ( kind: string, name: string, id: number | string ) => { status: Connection } | undefined } ).getEntitySyncConnectionStatus?.( 'postType', name, id )?.status;

const statusOf = ( error: unknown ) => ( error as { data?: { status?: number } } | null )?.data?.status;

/**
 * Who else edits these pages, as far as this person may edit them too. The open page's own channel is
 * fast. The server knows about the other pages, checks this person's access again each time, and says when
 * the versions changed.
 */
export function usePeople( { on, postType, postId, onVersions }: { on: boolean; postType: string; postId: string; onVersions: () => void } ) {
	const enabled = on && together();
	const page = `${ postType }/${ postId }`;
	const me = useSelect( ( select ) => ( select( coreStore ).getCurrentUser() as { id?: number } | undefined )?.id, [] );
	const connection = useSelect( ( select ) => enabled ? connectionOf( select( coreStore ), postType, postId ) : undefined, [ enabled, postType, postId ] );
	const [ known, setKnown ] = useState< Answer[ 'people' ] >( [] );
	const [ near, setNear ] = useState< Person[] >( [] );
	// Once refused, this tab has missed changes. Only opening the page again gets them.
	const [ access, setAccess ] = useState( () => ! isRefused( page ) );
	useEffect( () => {
		const read = () => setAccess( ! isRefused( page ) );
		read();
		return onRooms( read );
	}, [ page ] );
	const latest = useRef( { onVersions, busy: false } );
	latest.current.onVersions = onVersions;
	latest.current.busy = known.length > 0 || near.length > 0;

	useEffect( () => {
		openRoom( enabled && access ? page : null );
		return () => openRoom( null );
	}, [ enabled, access, page ] );

	const stamp = useRef< string | null >( null );
	const again = useRef< () => void >( () => {} );
	useEffect( () => {
		if ( ! enabled || ! Number( postId ) ) return setKnown( [] );
		let timer = 0;
		let live = true;
		const tell = ( post: number, keepalive = false ) => apiFetch< Answer >( { path: '/spacepress-admin/v1/together', method: 'POST', data: { tab: TAB, post }, keepalive } );
		const ask = async () => {
			clearTimeout( timer );
			let next = latest.current.busy ? WITH_OTHERS : ALONE;
			try {
				const { allowed, people, versions } = await tell( Number( postId ) );
				if ( ! live ) return;
				if ( ! allowed ) refuse( page );
				setKnown( people );
				nameTabs( people.map( ( { tab } ) => tab ) );
				if ( people.length ) next = WITH_OTHERS;
				if ( stamp.current !== null && stamp.current !== versions ) latest.current.onVersions();
				stamp.current = versions;
			} catch ( error ) {
				if ( ! live ) return;
				const status = statusOf( error );
				// An older runtime has no such route.
				if ( status === 404 ) return;
				if ( status === 401 || status === 403 ) refuse( page );
				setKnown( [] );
			}
			if ( document.visibilityState === 'visible' ) timer = window.setTimeout( () => void ask(), next );
		};
		const seen = () => { if ( document.visibilityState === 'visible' ) void ask(); };
		const leave = () => void tell( 0, true ).catch( () => {} );
		again.current = seen;
		void ask();
		document.addEventListener( 'visibilitychange', seen );
		window.addEventListener( 'pagehide', leave );
		return () => {
			live = false;
			clearTimeout( timer );
			document.removeEventListener( 'visibilitychange', seen );
			window.removeEventListener( 'pagehide', leave );
		};
	}, [ enabled, postId, page ] );
	useEffect( () => enabled ? () => void apiFetch( { path: '/spacepress-admin/v1/together', method: 'POST', data: { tab: TAB, post: 0 } } ).catch( () => {} ) : undefined, [ enabled ] );

	// Without a connection nobody knows where the others are now.
	const reachable = enabled && access && connection === 'connected';
	const heard = useRef( new Map< number, number | undefined >() );
	const look = useCallback( () => {
		const others = reachable ? othersIn( page, me ) : [];
		let changed = false;
		for ( const { client, shared } of others ) {
			changed ||= heard.current.has( client ) && heard.current.get( client ) !== shared?.versions;
			heard.current.set( client, shared?.versions );
		}
		if ( changed ) latest.current.onVersions();
		const found = new Map< number, Person >();
		for ( const { client, info } of others ) {
			const user = info.id ?? client;
			found.set( user, { user, name: info.name, avatar: info.avatar_urls?.[ '48' ] ?? '', color: colorOf( user ), page, here: true } );
		}
		setNear( ( now ) => {
			const next = Array.from( found.values() );
			return JSON.stringify( now ) === JSON.stringify( next ) ? now : next;
		} );
	}, [ reachable, page, me ] );
	useEffect( () => {
		look();
		return onRooms( look );
	}, [ look ] );

	const company = near.length > 0;
	useEffect( () => { if ( company ) again.current(); }, [ company ] );

	const people = [ ...near ];
	if ( enabled && access ) {
		for ( const { user, name, avatar, page: at } of known ) {
			if ( user !== me && ! people.some( ( person ) => person.user === user ) ) people.push( { user, name, avatar, color: colorOf( user ), page: at, here: false } );
		}
	}
	return { enabled, access, connection, people, page };
}

export type People = ReturnType< typeof usePeople >;
