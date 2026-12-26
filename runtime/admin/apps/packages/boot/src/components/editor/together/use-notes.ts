import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { store as blockStore } from '@wordpress/block-editor';
import { store as coreStore } from '@wordpress/core-data';
import { useDispatch, useRegistry, useSelect } from '@wordpress/data';
import { store as editorStore, privateApis as editorPrivateApis } from '@wordpress/editor';
import { __ } from '@wordpress/i18n';
import { store as noticesStore } from '@wordpress/notices';
import { errorMessage, unlock } from '@spacepress-admin/admin-toolkit';
import { FIELD, fieldIn, fieldPath, findTarget, itemOf, lengthOf, wordsOf, type Target } from './anchor';
import { announceNotes, onRooms, othersIn } from './rooms';
import { settle } from './settle';

/** Gutenberg's own list of every note on a page. */
export const NOTES = 'edit-post/collab-history-sidebar';
const REACT = 'sp_tsx_page';

// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- unlock() returns untyped private APIs
const { interfaceStore } = unlock( editorPrivateApis );
type Sidebar = { getActiveComplementaryArea: ( scope: string ) => string | null | undefined };
type SidebarActions = { enableComplementaryArea: ( scope: string, area: string ) => void; disableComplementaryArea: ( scope: string ) => void };

type Note = { id: number; parent: number; status: string; meta?: { _sp_note_target?: Target } };
type Attributes = Record< string, unknown > & { metadata?: Record< string, unknown > & { noteId?: unknown } };

const idsOf = ( attributes: Attributes | null | undefined ) => {
	const given = attributes?.metadata?.noteId;
	return ( Array.isArray( given ) ? given : [ given ] ).map( Number ).filter( ( id ) => id > 0 );
};
/** The same metadata with these notes, and without the parts that leaves empty. */
const withIds = ( { metadata }: Attributes, ids: number[] ) => {
	const { noteId: _ids, ...rest } = metadata ?? {};
	const next = { ...rest, ...( ids.length && { noteId: ids } ) };
	return Object.keys( next ).length ? next : undefined;
};
const marked = ( attributes: Attributes | null, id: number ) => Object.values( attributes ?? {} ).some( ( value ) => value !== null && [ 'string', 'object' ].includes( typeof value ) && new RegExp( `<mark[^>]*data-id="${ id }"` ).test( String( value ) ) );

// What a React page's block says about notes is for this editor alone. Its code refuses a save with it.
const OWN = /,"metadata":\{"noteId":\[[\d,]*\]\}|"metadata":\{"noteId":\[[\d,]*\]\},?/g;
export const withoutNotes = ( content: string ) => content.replace( OWN, '' );
apiFetch.use( ( options, next ) => {
	const data = options.data as { content?: unknown } | undefined;
	return next( typeof data?.content === 'string' && /^\/?wp\/v2\/sp-tsx-pages\/\d+/.test( options.path ?? '' ) ? { ...options, data: { ...data, content: withoutNotes( data.content ) } } : options );
} );

// The note names its field in the request that makes it, so there is never one without the other.
let target: ( () => Target | null ) | null = null;
apiFetch.use( ( options, next ) => {
	const data = options.data as { type?: string; parent?: number; id?: number; meta?: object } | undefined;
	const about = target && options.method === 'POST' && options.path?.startsWith( '/wp/v2/comments' ) && data?.type === 'note' && ! data.parent && ! data.id ? target() : null;
	return next( about ? { ...options, data: { ...data, meta: { ...data!.meta, _sp_note_target: about } } } : options );
} );

// Whoever writes, answers, resolves or removes a note tells the others on the page to read them again.
apiFetch.use( ( options, next ) => {
	const answer = next( options );
	if ( options.method && options.method !== 'GET' && options.path?.startsWith( '/wp/v2/comments' ) ) void ( answer as Promise< unknown > ).then( announceNotes, () => {} );
	return answer;
} );

/**
 * Gutenberg's Notes in the studio. The threads, their form and what is stored are Gutenberg's. This opens
 * them, keeps a copied block from taking a thread along, and finds a place again for a note that lost its own.
 */
export function useNotes( { on, postType, postId, body }: { on: boolean; postType: string; postId: string; body: HTMLElement | null } ) {
	const registry = useRegistry();
	const { createErrorNotice, createSuccessNotice } = useDispatch( noticesStore );
	const react = postType === REACT;
	const supported = useSelect( ( select ) => {
		const supports = on && ( select( coreStore ).getPostType( postType ) as { supports?: { editor?: unknown } } | undefined )?.supports?.editor;
		return Array.isArray( supports ) && supports.some( ( entry: { notes?: boolean } ) => entry.notes );
	}, [ on, postType ] );
	const open = useSelect( ( select ) => ( select( interfaceStore ) as unknown as Sidebar ).getActiveComplementaryArea( 'core' ) === NOTES, [] ) && on && supported;
	// The same question that Gutenberg asks, so there is one answer.
	const records = useSelect( ( select ) => supported && Number( postId ) ? select( coreStore ).getEntityRecords( 'root', 'comment', { post: Number( postId ), type: 'note', status: 'all', per_page: -1 } as never ) as Note[] | null : null, [ supported, postId ] );
	useEffect( () => {
		if ( ! supported || ! Number( postId ) ) return;
		const page = `${ postType }/${ postId }`;
		const heard = new Map< number, number | undefined >();
		let first = true;
		const listen = () => {
			let news = false;
			for ( const { client, shared } of othersIn( page, undefined ) ) {
				news ||= ! first && shared?.notes !== undefined && heard.get( client ) !== shared.notes;
				heard.set( client, shared?.notes );
			}
			first = false;
			if ( news ) void registry.dispatch( coreStore ).invalidateResolution( 'getEntityRecords', [ 'root', 'comment', { post: Number( postId ), type: 'note', status: 'all', per_page: -1 } ] );
		};
		listen();
		return onRooms( listen );
	}, [ supported, postType, postId, registry ] );
	const threads = useMemo( () => ( records ?? [] ).filter( ( { parent, status } ) => ! parent && status !== 'trash' ), [ records ] );
	const waiting = threads.filter( ( { status } ) => status === 'hold' ).length;
	const selected = useSelect( ( select ) => ( unlock( select( editorStore ) ) as { getSelectedNote?: () => number | 'new' | undefined } ).getSelectedNote?.(), [] );

	const setOpen = useCallback( ( next: boolean ) => {
		const actions = registry.dispatch( interfaceStore ) as unknown as SidebarActions;
		if ( next ) actions.enableComplementaryArea( 'core', NOTES );
		else actions.disableComplementaryArea( 'core' );
	}, [ registry ] );

	/** Changes where notes are attached. That is no step of Undo, which could not bring the note back with it. */
	const attach = useCallback( ( clientId: string, attributes: Record< string, unknown >, quietly = false ) => {
		const actions = registry.dispatch( blockStore );
		void ( actions.__unstableMarkNextChangeAsNotPersistent as ( options?: object ) => void )( { history: 'ignore' } );
		void actions.updateBlockAttributes( clientId, attributes );
		if ( ! quietly ) void actions.__unstableMarkLastChangeAsPersistent();
	}, [ registry ] );

	// A copy of a block has the numbers of its notes. The thread stays with the block it was written on.
	useEffect( () => {
		if ( ! on || ! supported || react || ! body ) return;
		const blocks = registry.select( blockStore );
		const read = () => {
			const found = new Map< number, string[] >();
			const ids = blocks.getClientIdsWithDescendants() as string[];
			for ( const clientId of ids ) for ( const id of idsOf( blocks.getBlockAttributes( clientId ) as Attributes ) ) found.set( id, [ ...found.get( id ) ?? [], clientId ] );
			return { ids: new Set( ids ), found };
		};
		let last = read();
		let tree: unknown = blocks.getBlocks();
		return registry.subscribe( () => {
			if ( blocks.getBlocks() === tree ) return;
			tree = blocks.getBlocks();
			const before = last;
			last = read();
			for ( const [ id, holders ] of last.found ) {
				const kept = holders.filter( ( clientId ) => before.ids.has( clientId ) );
				if ( ! kept.length || kept.length === holders.length ) continue;
				// Splitting a text can put the marked words in the new block.
				const inText = holders.filter( ( clientId ) => marked( blocks.getBlockAttributes( clientId ) as Attributes, id ) );
				const stay = inText.some( ( clientId ) => kept.includes( clientId ) ) || ! inText.length ? kept : inText;
				for ( const clientId of holders ) {
					if ( stay.includes( clientId ) ) continue;
					const attributes = blocks.getBlockAttributes( clientId ) as Attributes;
					const rich = Object.fromEntries( Object.entries( attributes ).flatMap( ( [ key, value ] ) => key !== 'metadata' && marked( { value }, id ) ? [ [ key, String( value ).replace( new RegExp( `<mark[^>]*data-id="${ id }"[^>]*>(.*?)</mark>`, 'gs' ), '$1' ) ] ] : [] ) );
					attach( clientId, { ...rich, metadata: withIds( attributes, idsOf( attributes ).filter( ( note ) => note !== id ) ) } );
				}
			}
		}, blockStore );
	}, [ on, supported, react, body, registry, attach ] );

	// A React page's block shows the notes of its page. Its attribute for them is this editor's own and never saved.
	const root = useSelect( ( select ) => react ? select( blockStore ).getBlockOrder()[ 0 ] ?? null : null, [ react ] );
	const attached = useSelect( ( select ) => root ? idsOf( select( blockStore ).getBlockAttributes( root ) as Attributes ).join() : '', [ root ] );
	useEffect( () => {
		if ( ! on || ! root || ! records || ! body ) return;
		const ids = threads.map( ( { id } ) => id );
		const attributes = registry.select( blockStore ).getBlockAttributes( root ) as Attributes;
		if ( attributes && idsOf( attributes ).join() !== ids.join() ) attach( root, { metadata: withIds( attributes, ids ) }, true );
		// Gutenberg counts a new note as a change to the page, which it is where the page keeps it.
		settle( registry, REACT, postId );
	}, [ on, root, records, body, threads, attached, registry, attach, postId ] );
	// The settings mark what was clicked, and make room for the notes.
	const [ aim, setAim ] = useState< string | null >( null );
	useEffect( () => {
		const doc = body?.ownerDocument;
		if ( ! on || ! react || ! doc ) return setAim( null );
		const choose = ( event: Event ) => {
			const field = ( event.target as Element ).closest?.( FIELD );
			setAim( field ? fieldPath( field ) : null );
		};
		doc.addEventListener( 'click', choose, true );
		return () => doc.removeEventListener( 'click', choose, true );
	}, [ on, react, body ] );
	useEffect( () => {
		if ( ! on || ! react || ! body ) return;
		target = () => {
			const chosen = aim ? fieldIn( body, aim ) : null;
			const field = chosen && fieldPath( chosen );
			if ( ! field ) return null;
			const item = itemOf( field );
			return { field, words: wordsOf( chosen ), label: chosen.getAttribute( 'aria-label' )?.slice( 0, 200 ) || undefined, ...( item && { length: lengthOf( body, item[ 1 ] ) } ) };
		};
		return () => { target = null; };
	}, [ on, react, body, aim ] );

	const thread = threads.find( ( { id } ) => id === selected );
	const about = thread?.meta?._sp_note_target;
	const holders = useSelect( ( select ) => {
		const blocks = select( blockStore );
		return thread && ! react ? ( blocks.getClientIdsWithDescendants() as string[] ).some( ( id ) => idsOf( blocks.getBlockAttributes( id ) as Attributes ).includes( thread.id ) ) : true;
	}, [ thread, react ] );
	// The part of a React page that the open thread is about.
	const shown = useRef< Element | null >( null );
	const place = ! thread ? null : react ? about?.field ? body && findTarget( body, about ) ? 'here' : 'lost' : 'page' : holders ? 'here' : 'lost';
	useEffect( () => {
		if ( ! open || ! react || ! body || ( ! about && ! aim ) ) return;
		const mark = () => {
			const element = about ? findTarget( body, about ) : fieldIn( body, aim! );
			if ( element === shown.current ) return;
			shown.current?.removeAttribute( 'data-studio-noted' );
			element?.setAttribute( 'data-studio-noted', '' );
			shown.current = element;
		};
		mark();
		const observer = new MutationObserver( mark );
		observer.observe( body, { childList: true, subtree: true } );
		return () => {
			observer.disconnect();
			shown.current?.removeAttribute( 'data-studio-noted' );
			shown.current = null;
		};
	}, [ open, react, body, about, aim ] );

	const block = useSelect( ( select ) => select( blockStore ).getSelectedBlockClientId(), [] );
	/** Gives a note whose place is gone the one that is selected now. The thread stays the same. */
	const place_ = useCallback( async () => {
		if ( ! thread || ! block ) return;
		try {
			if ( react ) {
				const next = target?.();
				if ( ! next?.field ) throw new Error( __( 'Choose the text or picture on the page first.', 'spacepress-admin' ) );
				await registry.dispatch( coreStore ).saveEntityRecord( 'root', 'comment', { id: thread.id, meta: { _sp_note_target: next } }, { throwOnError: true } );
			} else {
				const attributes = registry.select( blockStore ).getBlockAttributes( block ) as Attributes;
				attach( block, { metadata: withIds( attributes, [ ...idsOf( attributes ), thread.id ] ) } );
			}
			void createSuccessNotice( __( 'The note is attached here now.', 'spacepress-admin' ), { type: 'snackbar', id: 'studio-note' } );
		} catch ( error ) {
			void createErrorNotice( errorMessage( error, __( 'The note could not be attached. It is still in the list.', 'spacepress-admin' ) ), { type: 'snackbar', id: 'studio-note' } );
		}
	}, [ thread, block, react, registry, attach, createErrorNotice, createSuccessNotice ] );

	return { supported, open, setOpen, waiting, total: threads.length, react, place, label: about?.label ?? about?.words, reattach: block && ( ! react || aim ) ? place_ : null };
}

export type Notes = ReturnType< typeof useNotes >;
