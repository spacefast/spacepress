import { useCallback, useEffect, useRef, useState } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { store as blockStore } from '@wordpress/block-editor';
import { store as coreStore } from '@wordpress/core-data';
import { useDispatch, useRegistry, useSelect } from '@wordpress/data';
import { __, sprintf } from '@wordpress/i18n';
import { store as noticesStore } from '@wordpress/notices';
import { errorMessage } from '@spacepress-admin/admin-toolkit';
import { REST, heldItems, heldKey, hold, nameOf, release, withToken, type HeldItem } from './held';

const BASE = '/spacepress-admin/v1';

export type VersionRow = { id: number; number: number; state: 'ready' | 'published' | 'closed'; author: string; createdAt: string; title: string };
type Draft = { id: number; number: number; outdated: boolean; items: HeldItem[] };
type Versions = {
	/** Names the deployed code that these pages belong to. */
	build?: string | null;
	/** The newest version that nobody has published. */
	draft: Draft | null;
	/** The version whose text visitors see now, if that is a version. */
	live: number | null;
	versions: VersionRow[];
};
type Edits = Record< string, unknown > & { content?: unknown };
type Row = Record< string, unknown >;
export type Change = { name: string; id: number | string; edits: Edits; data: Edits };

/** The pages of a version that somebody saved since. */
const staleIn = ( draft: Draft | null ) => draft?.items.filter( ( { stale } ) => stale ).map( ( { title } ) => `“${ title }”` ).join( ', ' ) ?? '';

const NONE: Versions = { draft: null, live: null, versions: [] };

declare global {
	interface Window {
		spPageCopies?: { became: ( from: string, to: string ) => void };
	}
}

/**
 * Saved versions of the pages. A version is a sealed review: it keeps every page that differs from what
 * visitors see, privately, until someone publishes it. `supported` is false on an older runtime.
 */
export function useVersions( active: boolean ) {
	const registry = useRegistry();
	const { createErrorNotice, createSuccessNotice, createWarningNotice, removeNotice } = useDispatch( noticesStore );
	const [ found, setFound ] = useState< Versions | null >( null );
	const [ supported, setSupported ] = useState( true );
	const [ busy, setBusy ] = useState< 'save' | 'publish' | null >( null );
	const [ announced, setAnnounced ] = useState< { number: number; hidden: string[] } | null >( null );
	const running = useRef( false );
	const dirty = useSelect( ( select ) => select( coreStore ).__experimentalGetDirtyEntityRecords(), [] );
	const changes = dirty.filter( ( { kind, name, key } ) => kind === 'postType' && key !== undefined && Object.hasOwn( REST, name ) );
	const others = dirty.length - changes.length;

	const mounted = useRef( false );
	/** Newer versions of other people that this person has been told about. */
	const told = useRef( new Set< number >() );

	const read = useCallback( async () => {
		const next = await apiFetch< Versions >( { path: BASE + '/versions' } );
		// An answer that comes after the studio closed must not bring the version's text back.
		if ( ! mounted.current ) return next;
		if ( next.draft ) hold( registry, next.draft.items );
		else release();
		setFound( next );
		return next;
	}, [ registry ] );

	useEffect( () => {
		if ( ! active ) return;
		let live = true;
		mounted.current = true;
		read().then( ( { draft } ) => {
			const stale = live && staleIn( draft );
			if ( ! draft || ! stale ) return;
			void createWarningNotice( sprintf( /* translators: 1: page titles, 2: version number. */ __( '%1$s was saved elsewhere since Version %2$d, so it shows the live text here. Version %2$d still has yours.', 'spacepress-admin' ), stale, draft.number ), { id: 'studio-stale' } );
		} ).catch( () => {
			if ( ! live ) return;
			setSupported( false );
			setFound( NONE );
		} );
		return () => {
			live = false;
			mounted.current = false;
			release( registry );
		};
	}, [ active, read, registry, createWarningNotice ] );

	/** What each unsaved record would send. */
	const collect = useCallback( (): Change[] => {
		const core = registry.select( coreStore );
		return core.__experimentalGetDirtyEntityRecords().flatMap( ( { kind, name, key } ) => {
			if ( kind !== 'postType' || key === undefined || ! Object.hasOwn( REST, name ) ) return [];
			const edits = core.getEntityRecordNonTransientEdits( 'postType', name, key ) as Edits;
			const { content } = edits;
			// Gutenberg writes blocks out as text only when they are sent.
			const data = typeof content === 'function' ? { ...edits, content: ( content as ( record: unknown ) => string )( core.getEditedEntityRecord( 'postType', name, key ) ) } : edits;
			return [ { name, id: key, edits, data } ];
		} );
	}, [ registry ] );

	/** Keeps every page that differs from the live one. Edits stay unsaved until all of them are there. */
	const keep = useCallback( async (): Promise< Draft > => {
		const core = registry.select( coreStore );
		// Gutenberg takes more typing in the same text for the same change, which this save has. Without an
		// end to that change, words typed during the save or after it would never count as unsaved.
		void registry.dispatch( blockStore ).__unstableMarkLastChangeAsPersistent();
		const changed = collect();
		const known = new Set( changed.map( ( { name, id } ) => heldKey( name, id ) ) );
		const earlier = heldItems();
		const { id } = await apiFetch< { id: number } >( { path: BASE + '/reviews', method: 'POST', data: { version: true } } );
		const send = ( name: string, record: number | string, data: Row ) =>
			apiFetch( { path: `/wp/v2/${ REST[ name ] }/${ record }`, method: 'POST', data: { ...data, sp_review: id } } );
		let count = 0;
		for ( const item of earlier ) {
			const name = nameOf( item );
			if ( known.has( heldKey( name, item.id ) ) ) continue;
			const { content, _rev, ...rest } = item.params!;
			await send( name, item.id, { ...rest, ...( name === 'page' && { sp_base: item.base } ), ...( _rev !== undefined && { _rev } ), ...( content !== undefined && { content: withToken( String( content ), _rev ) } ) } );
			count++;
		}
		for ( const { name, id: record, data } of changed ) {
			// The version before this one can have changed another part of the page.
			const before = earlier.find( ( item ) => heldKey( nameOf( item ), item.id ) === heldKey( name, record ) )?.params;
			await send( name, record, { ...before, ...data } );
			count++;
		}
		await apiFetch( { path: `${ BASE }/reviews/${ id }/seal`, method: 'POST', data: { count } } );
		const { draft } = await apiFetch< Versions >( { path: BASE + '/versions' } );
		if ( draft?.id !== id ) throw new Error( __( 'The version was saved, but could not be read back. Reload the page.', 'spacepress-admin' ) );
		// As after any save: the records have the saved text, and typing done meanwhile is still unsaved.
		registry.batch( () => {
			hold( registry, draft.items );
			for ( const { name, id: record, edits } of changed ) {
				const row = core.getEntityRecord( 'postType', name, record ) as Row | undefined;
				if ( row ) void registry.dispatch( coreStore ).receiveEntityRecords( 'postType', name, [ row ], undefined, false, edits );
			}
		} );
		await read();
		return draft;
	}, [ registry, collect, read ] );

	/** Keeps what is not saved yet and opens all of it for a last look. Nothing goes live here. */
	const [ reviewing, setReviewing ] = useState< number | null >( null );

	/** Reads the pages of a published version again, for the names of their new copies. */
	const refresh = useCallback( async ( items: HeldItem[] ) => {
		const core = registry.select( coreStore );
		for ( const item of items ) {
			const name = nameOf( item );
			const before = core.getEntityRecord( 'postType', name, item.id ) as Row | undefined;
			if ( ! before ) continue;
			const row = await apiFetch< Row >( { path: `/wp/v2/${ item.rest }/${ item.id }?context=edit` } );
			if ( typeof before._rev === 'string' && typeof row._rev === 'string' ) {
				if ( name === 'sp_tsx_page' ) window.spPageCopies?.became( before._rev, row._rev );
				else window.spComponentText?.became?.( item.id, row._rev );
			}
			void registry.dispatch( coreStore ).receiveEntityRecords( 'postType', name, [ row ] );
		}
	}, [ registry ] );

	const run = useCallback( async ( kind: 'save' | 'publish', work: () => Promise< void >, failed: string ) => {
		if ( running.current ) return false;
		running.current = true;
		setBusy( kind );
		void removeNotice( 'studio-save' );
		try {
			await work();
			return true;
		} catch ( error ) {
			void createErrorNotice( errorMessage( error, failed ), { id: 'studio-save', type: 'snackbar', explicitDismiss: true } );
			return false;
		} finally {
			running.current = false;
			setBusy( null );
		}
	}, [ createErrorNotice, removeNotice ] );

	const save = useCallback( () => run( 'save', async () => {
		if ( ! collect().length ) return;
		const left = found?.draft && staleIn( found.draft );
		const { number } = await keep();
		void removeNotice( 'studio-stale' );
		void createSuccessNotice( left
			/* translators: 1: version number, 2: page titles, 3: earlier version number. */
			? sprintf( __( 'Saved Version %1$d without the earlier change to %2$s. Version %3$d still has it.', 'spacepress-admin' ), number, left, found.draft!.number )
			/* translators: %d: version number. */
			: sprintf( __( 'Saved Version %d. Visitors still see the live pages.', 'spacepress-admin' ), number ), { id: 'studio-save', type: 'snackbar' } );
	}, __( 'The version could not be saved. Your changes are still here.', 'spacepress-admin' ) ), [ run, found, collect, keep, createSuccessNotice, removeNotice ] );

	const review = useCallback( () => run( 'save', async () => {
		let draft = found?.draft ?? null;
		const now = await apiFetch< Versions >( { path: BASE + '/versions' } );
		const newer = now.draft && now.draft.id !== draft?.id ? now.versions.find( ( { id } ) => id === now.draft!.id ) : undefined;
		if ( newer && ! told.current.has( newer.id ) ) {
			told.current.add( newer.id );
			setFound( ( shown ) => shown && { ...shown, versions: now.versions } );
			throw new Error( sprintf( /* translators: 1: version number, 2: name. */ __( 'Version %1$d was saved by %2$s since you opened these pages. Open it from the version menu first, then review yours if it is still right.', 'spacepress-admin' ), newer.number, newer.author ) );
		}
		// The same version, with what somebody saved on its pages since.
		if ( draft && now.draft?.id === draft.id ) draft = now.draft;
		const gone = draft && now.versions.find( ( { id } ) => id === draft!.id )?.state !== 'ready';
		if ( gone && ! collect().length ) {
			await read();
			throw new Error( sprintf( /* translators: %d: version number. */ __( 'Version %d was published or closed by someone else. The pages show what visitors see now.', 'spacepress-admin' ), draft!.number ) );
		}
		const stale = staleIn( draft );
		// Publishing the rest alone would leave out a change that this person saved.
		if ( stale ) throw new Error( sprintf( /* translators: 1: page titles, 2: version number. */ __( '%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.', 'spacepress-admin' ), stale, draft!.number ) );
		if ( ! draft || draft.outdated || collect().length ) draft = await keep();
		void removeNotice( 'studio-stale' );
		setReviewing( draft.id );
	}, __( 'The version could not be saved. Your changes are still here.', 'spacepress-admin' ) ), [ run, found, read, collect, keep, removeNotice ] );

	/** Publishes the version that was looked at, and no other. Throws what went wrong for the one who asks. */
	const publish = useCallback( async ( id: number ) => {
		const draft = found?.draft;
		if ( running.current || draft?.id !== id ) throw new Error( __( 'This is no longer the version on these pages. Close this and review it again.', 'spacepress-admin' ) );
		running.current = true;
		setBusy( 'publish' );
		try {
			let refusal: unknown;
			await apiFetch( { path: `${ BASE }/reviews/${ id }/publish`, method: 'POST' } ).catch( ( error: unknown ) => { refusal = error; } );
			// An answer can get lost after the work is done. Only the server knows what visitors see.
			const next = await apiFetch< Versions >( { path: BASE + '/versions' } );
			// A newer version of someone else is listed, and opened with the pages next time. Until its text is on
			// the canvas it is not this one's draft, or Publish would send out what nobody here has seen.
			const waiting = next.versions.find( ( version ) => version.id === id )?.state === 'ready';
			const shown = { ...next, draft: waiting ? draft : null };
			if ( next.live !== draft.number ) {
				setFound( shown );
				throw refusal ?? new Error( __( 'The pages were published, but have changed since. Open the live page to check it.', 'spacepress-admin' ) );
			}
			release();
			await refresh( draft.items );
			setFound( shown );
			const core = registry.select( coreStore );
			const hidden = draft.items.flatMap( ( item ) => {
				const status = item.rest === 'pages' ? ( core.getEntityRecord( 'postType', 'page', item.id ) as { status?: string } | undefined )?.status : 'publish';
				return status === 'publish' ? [] : [ item.title ];
			} );
			setAnnounced( { number: draft.number, hidden } );
		} finally {
			running.current = false;
			setBusy( null );
		}
	}, [ found, refresh, registry ] );

	// The announcement is about what visitors see now. It ends with the next edit.
	const unsaved = changes.length > 0;
	useEffect( () => { if ( unsaved ) setAnnounced( null ); }, [ unsaved ] );

	return {
		ready: found !== null, supported, busy, unsaved, others, save, review, reviewing, closeReview: () => setReviewing( null ), publish, announced, reload: read, collect,
		build: found?.build ?? null,
		draft: found?.draft ?? null, live: found?.live ?? null, versions: found?.versions ?? [],
		dismiss: () => setAnnounced( null ),
	};
}

export type VersionState = ReturnType< typeof useVersions >;
