import { useCallback, useEffect, useRef, useState } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { store as blockStore } from '@wordpress/block-editor';
import { store as coreStore } from '@wordpress/core-data';
import { useDispatch, useRegistry, useSelect } from '@wordpress/data';
import { store as editorStore } from '@wordpress/editor';
import { __, sprintf } from '@wordpress/i18n';
import { store as noticesStore } from '@wordpress/notices';
import { errorMessage } from '@spacepress-admin/admin-toolkit';
import { announceVersions, coedited, documentOf, quiet, together } from '../together/rooms';
import { settle, textOf } from '../together/settle';
import { theirs } from '../together/steps';
import { connectionOf } from '../together/use-people';
import { REST, heldItems, heldKey, hold, liveRow, nameOf, release, withToken, type HeldItem } from './held';

const BASE = '/spacepress-admin/v1';

export type VersionRow = { id: number; number: number; state: 'ready' | 'published' | 'closed'; author: string; createdAt: string; /** What it changes, by name. */ pages?: string[]; mine?: boolean; /** The pages its author chose for a chat. */ chat?: number[] };
export type Draft = { id: number; number: number; outdated: boolean; items: HeldItem[] };
type Versions = {
	/** Names the deployed code that these pages belong to. */
	build?: string | null;
	/** Whether a version can keep the document that people edit together. */
	documents?: boolean;
	/** The newest version that nobody has published. */
	draft: Draft | null;
	/** The version whose text visitors see now, if that is a version. */
	live: number | null;
	versions: VersionRow[];
};
type Edits = Record< string, unknown > & { content?: unknown };
type Row = Record< string, unknown >;
/** Why nothing can be saved or published now. The changes stay where they are. */
export type Hold = 'access' | 'reconnecting' | 'syncing' | 'locked' | null;
type Conflict = { version: VersionRow; pages: string; next: Versions };
export type Change = { name: string; id: number | string; edits: Edits; data: Edits };

/** The pages of a version that somebody saved since. */
const staleIn = ( draft: Draft | null ) => draft?.items.filter( ( { stale } ) => stale ).map( ( { title } ) => `“${ title }”` ).join( ', ' ) ?? '';

const paramsOf = ( item: HeldItem | undefined ) => {
	const { _rev: _copy, ...rest } = item?.params ?? {};
	return JSON.stringify( rest );
};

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
export function useVersions( active: boolean, { page, access, others: company }: { page: { postType: string; postId: string }; access: boolean; /** Someone else edits these pages now. */ others: boolean } ) {
	const registry = useRegistry();
	const { createErrorNotice, createInfoNotice, createSuccessNotice, createWarningNotice, removeNotice } = useDispatch( noticesStore );
	const [ found, setFound ] = useState< Versions | null >( null );
	const [ supported, setSupported ] = useState( true );
	const [ busy, setBusy ] = useState< 'save' | 'publish' | null >( null );
	const [ announced, setAnnounced ] = useState< { number: number; hidden: string[] } | null >( null );
	const running = useRef( false );
	const dirty = useSelect( ( select ) => select( coreStore ).__experimentalGetDirtyEntityRecords(), [] );
	const changes = dirty.filter( ( { kind, name, key } ) => kind === 'postType' && key !== undefined && Object.hasOwn( REST, name ) );
	const others = dirty.length - changes.length;
	const shared = active && together();
	const { postType, postId } = page;

	// A version has text of every page in it, so each of them has to be up to date, and not the open one alone.
	const holdOf = useCallback( ( select: ReturnType< typeof useRegistry >[ 'select' ] ): Hold => {
		if ( ! active ) return null;
		if ( ! access ) return 'access';
		const core = select( coreStore );
		const included = shared ? [ { name: postType, id: postId as number | string }, ...core.__experimentalGetDirtyEntityRecords().flatMap( ( { kind, name, key } ) => kind === 'postType' && key !== undefined ? [ { name, id: key } ] : [] ), ...heldItems().map( ( item ) => ( { name: nameOf( item ), id: item.id } ) ) ] : [];
		const connections = included.filter( ( { name } ) => coedited( name ) ).map( ( { name, id } ) => connectionOf( core, name, id ) );
		if ( connections.includes( 'disconnected' ) ) return 'reconnecting';
		if ( connections.includes( 'connecting' ) ) return 'syncing';
		return select( editorStore ).isPostSavingLocked() ? 'locked' : null;
	}, [ active, access, shared, postType, postId ] );
	const held = useSelect( holdOf, [ holdOf ] );
	// A page that joins the others is locked for a moment. One that stays locked was changed outside, or is too large.
	const [ stuck, setStuck ] = useState( false );
	useEffect( () => {
		if ( held !== 'locked' ) return setStuck( false );
		const timer = setTimeout( () => setStuck( true ), 4000 );
		return () => clearTimeout( timer );
	}, [ held ] );
	const waiting = held === 'locked' && shared && ! stuck ? 'syncing' : held;
	const latest = useRef( { holdOf, company: false, found } );
	latest.current.holdOf = holdOf;
	latest.current.found = found;
	latest.current.company ||= company;
	const ensure = useCallback( () => {
		const why = latest.current.holdOf( registry.select );
		if ( why === 'access' ) throw new Error( __( 'You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.', 'spacepress-admin' ) );
		if ( why ) throw new Error( why === 'reconnecting' ? __( 'Reconnecting. Your changes are still here.', 'spacepress-admin' ) : __( 'This page is not ready to be saved yet. Your changes are still here.', 'spacepress-admin' ) );
	}, [ registry ] );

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
			if ( ! Object.keys( edits ).length ) return [];
			// Gutenberg writes blocks out as text only when they are sent.
			const data = 'content' in edits ? { ...edits, content: textOf( registry, name, key, edits.content, coedited( name ) ) } : edits;
			return [ { name, id: key, edits, data } ];
		} );
	}, [ registry ] );

	/** Edits that arrived from others, or that were undone, are no changes when they say what is saved. */
	const settleAll = useCallback( () => {
		for ( const { kind, name, key } of registry.select( coreStore ).__experimentalGetDirtyEntityRecords() ) {
			if ( kind === 'postType' && key !== undefined && Object.hasOwn( REST, name ) && coedited( name ) ) settle( registry, name, key );
		}
	}, [ registry ] );
	useEffect( () => {
		if ( ! shared || ! found ) return;
		let timer = 0;
		const later = () => { timer ||= window.setTimeout( () => { timer = 0; if ( ! running.current ) settleAll(); }, 250 ); };
		later();
		const stop = registry.subscribe( later, coreStore );
		return () => { stop(); clearTimeout( timer ); };
	}, [ shared, found, registry, settleAll ] );

	const [ conflict, setConflict ] = useState< Conflict | null >( null );
	/**
	 * Goes on from what somebody else saved, published or closed. Pages that people edit together have all of
	 * their typing already. What was typed since stays unsaved. A page that only one person edits at a time is
	 * a question, when both changed it.
	 */
	const adopt = useCallback( async ( next: Versions, mine: 'theirs' | 'ours' | null = null ) => {
		const core = registry.select( coreStore );
		const before = latest.current.found?.draft ?? null;
		const earlier = new Map( heldItems().map( ( item ) => [ heldKey( nameOf( item ), item.id ), item ] ) );
		const after = new Map( ( next.draft?.items ?? [] ).map( ( item ) => [ heldKey( nameOf( item ), item.id ), item ] ) );
		const both = Array.from( after ).filter( ( [ key, item ] ) => ! coedited( nameOf( item ) ) && paramsOf( item ) !== paramsOf( earlier.get( key ) ) && core.hasEditsForEntityRecord( 'postType', nameOf( item ), item.id ) );
		if ( both.length && ! mine ) {
			const version = next.versions.find( ( { id } ) => id === next.draft!.id )!;
			setConflict( { version, next, pages: both.map( ( [ , { title } ] ) => `“${ title }”` ).join( ', ' ) } );
			return false;
		}
		// Published or closed. The pages that are open get what visitors have now.
		const gone = Array.from( earlier ).filter( ( [ key, item ] ) => after.get( key )?.base !== item.base && core.hasEntityRecord( 'postType', nameOf( item ), item.id ) );
		const rows = await Promise.all( gone.map( async ( [ , item ] ) => ( { item, row: await liveRow( item ) } ) ) );
		if ( ! mounted.current ) return false;
		const published = before !== null && next.versions.find( ( { id } ) => id === before.id )?.state === 'published';
		registry.batch( () => {
			release();
			for ( const { item, row } of rows ) {
				const name = nameOf( item );
				const last = core.getEntityRecord( 'postType', name, item.id ) as Row | undefined;
				// Whoever had the version on the canvas goes on from the copy that publishing it made.
				if ( published && typeof last?._rev === 'string' && typeof row._rev === 'string' ) {
					if ( name === 'sp_tsx_page' ) window.spPageCopies?.became( last._rev, row._rev );
					else window.spComponentText?.became?.( item.id, row._rev );
				}
				void registry.dispatch( coreStore ).receiveEntityRecords( 'postType', name, [ row ] );
			}
			if ( next.draft ) hold( registry, next.draft.items );
			// The canvas keeps the blocks it had. On a page of one editor at a time they are the text from before.
			for ( const key of new Set( [ ...earlier.keys(), ...after.keys() ] ) ) {
				const [ name, id ] = key.split( '/' );
				if ( coedited( name ) || paramsOf( after.get( key ) ) === paramsOf( earlier.get( key ) ) || ! core.hasEntityRecord( 'postType', name, id ) ) continue;
				const own = published && ! after.has( key );
				if ( own || ( core.hasEditsForEntityRecord( 'postType', name, id ) && ! ( mine === 'theirs' && both.some( ( [ each ] ) => each === key ) ) ) ) continue;
				void registry.dispatch( coreStore ).clearEntityRecordEdits( 'postType', name, id );
				theirs( registry, key );
			}
		} );
		latest.current.found = next;
		setFound( next );
		setConflict( null );
		settleAll();
		return true;
	}, [ registry, settleAll ] );

	const again = useRef( false );
	/** Somebody saved, published or closed a version. Each editor reads it with their own access. */
	const sync = useCallback( async (): Promise< boolean > => {
		if ( ! shared || ! latest.current.found ) return true;
		if ( running.current ) { again.current = true; return true; }
		const next = await apiFetch< Versions >( { path: BASE + '/versions' } );
		if ( ! mounted.current || running.current ) return true;
		const last = latest.current.found;
		const states = ( { versions }: Versions ) => versions.map( ( { id, state } ) => id + state ).join();
		if ( states( next ) === states( last ) && next.live === last.live ) return true;
		const known = new Map( last.versions.map( ( { id, state } ) => [ id, state ] ) );
		const news = next.versions.find( ( { id, state } ) => known.get( id ) !== state );
		const done = await adopt( next );
		if ( done && news && ! news.mine && ! known.has( news.id ) ) void createInfoNotice( sprintf( /* translators: 1: name, 2: version number. */ __( '%1$s saved Version %2$d.', 'spacepress-admin' ), news.author, news.number ), { id: 'studio-peer', type: 'snackbar' } );
		else if ( done && news?.state === 'published' ) void createInfoNotice( sprintf( /* translators: %d: version number. */ __( 'Version %d was published. Visitors see it now.', 'spacepress-admin' ), news.number ), { id: 'studio-peer', type: 'snackbar' } );
		return done;
	}, [ shared, adopt, createInfoNotice ] );
	const current = useCallback( async () => {
		if ( ! shared ) return;
		const next = await apiFetch< Versions >( { path: BASE + '/versions' } );
		if ( next.draft?.id !== latest.current.found?.draft?.id && ! await adopt( next ) ) throw new Error( __( 'Someone else saved a change to the same page. Choose which one to go on with first.', 'spacepress-admin' ) );
	}, [ shared, adopt ] );

	/** Keeps every page that differs from the live one. Edits stay unsaved until all of them are there. */
	const store = useCallback( async (): Promise< Draft > => {
		const core = registry.select( coreStore );
		ensure();
		// The text and the shared document have to be of one moment.
		if ( shared && ! await quiet() ) throw new Error( __( 'Others are typing. Try again in a moment.', 'spacepress-admin' ) );
		settleAll();
		// Gutenberg takes more typing in the same text for the same change, which this save has. Without an
		// end to that change, words typed during the save or after it would never count as unsaved.
		void registry.dispatch( blockStore ).__unstableMarkLastChangeAsPersistent();
		const documents = !! latest.current.found?.documents;
		const changed = collect().map( ( change ) => {
			const row = coedited( change.name ) ? core.getEntityRecord( 'postType', change.name, change.id ) as Row | undefined : undefined;
			return { ...change, extra: { ...( typeof row?.sp_base === 'string' && { sp_base: row.sp_base } ), ...( row && documents && { sp_document: documentOf( heldKey( change.name, change.id ) ) } ) } };
		} );
		const known = new Set( changed.map( ( { name, id } ) => heldKey( name, id ) ) );
		const earlier = heldItems();
		const { id } = await apiFetch< { id: number } >( { path: BASE + '/reviews', method: 'POST', data: { version: true, ...( shared && { together: latest.current.company } ) } } );
		const send = ( name: string, record: number | string, data: Row ) =>
			apiFetch( { path: `/wp/v2/${ REST[ name ] }/${ record }`, method: 'POST', data: { ...data, sp_review: id } } );
		let count = 0;
		for ( const item of earlier ) {
			const name = nameOf( item );
			if ( known.has( heldKey( name, item.id ) ) ) continue;
			const { content, _rev, ...rest } = item.params!;
			await send( name, item.id, { ...rest, ...( name === 'page' && { sp_base: item.base } ), ...( _rev !== undefined && { _rev } ), ...( content !== undefined && { content: withToken( String( content ), _rev ) } ), ...( documents && item.document && { sp_document: item.document } ) } );
			count++;
		}
		for ( const { name, id: record, data, extra } of changed ) {
			// The version before this one can have changed another part of the page.
			const before = earlier.find( ( item ) => heldKey( nameOf( item ), item.id ) === heldKey( name, record ) )?.params;
			await send( name, record, { ...before, ...data, ...extra } );
			count++;
		}
		ensure();
		await apiFetch( { path: `${ BASE }/reviews/${ id }/seal`, method: 'POST', data: { count, ...( shared && { after: latest.current.found?.draft?.id ?? 0 } ) } } );
		if ( shared ) announceVersions();
		const next = await apiFetch< Versions >( { path: BASE + '/versions' } );
		const { draft } = next;
		if ( draft?.id !== id ) throw new Error( __( 'The version was saved, but could not be read back. Reload the page.', 'spacepress-admin' ) );
		// As after any save: the records have the saved text, and typing done meanwhile is still unsaved.
		registry.batch( () => {
			hold( registry, draft.items );
			for ( const { name, id: record, edits } of changed ) {
				const row = core.getEntityRecord( 'postType', name, record ) as Row | undefined;
				if ( row ) void registry.dispatch( coreStore ).receiveEntityRecords( 'postType', name, [ row ], undefined, false, edits );
			}
		} );
		latest.current.company = company;
		if ( shared ) {
			latest.current.found = next;
			setFound( next );
			settleAll();
		} else await read();
		return draft;
	}, [ registry, collect, read, ensure, shared, settleAll, company ] );
	/** Two people can save at once. The second goes on from what the first one saved. */
	const keep = useCallback( async (): Promise< Draft > => {
		await current();
		try {
			return await store();
		} catch ( error ) {
			if ( ( error as { code?: string } ).code !== 'version_moved' ) throw error;
			await current();
			return store();
		}
	}, [ current, store ] );

	/** Keeps what is not saved yet and opens all of it for a last look. Nothing goes live here. */
	const [ reviewing, setReviewing ] = useState< Draft | null >( null );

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
			if ( again.current ) {
				again.current = false;
				void sync().catch( () => {} );
			}
		}
	}, [ createErrorNotice, removeNotice, sync ] );

	const save = useCallback( () => run( 'save', async () => {
		ensure();
		if ( ! collect().length ) return;
		const left = found?.draft && staleIn( found.draft );
		const { number } = await keep();
		void removeNotice( 'studio-stale' );
		void createSuccessNotice( left
			/* translators: 1: version number, 2: page titles, 3: earlier version number. */
			? sprintf( __( 'Saved Version %1$d without the earlier change to %2$s. Version %3$d still has it.', 'spacepress-admin' ), number, left, found.draft!.number )
			/* translators: %d: version number. */
			: sprintf( __( 'Saved Version %d. Visitors still see the live pages.', 'spacepress-admin' ), number ), { id: 'studio-save', type: 'snackbar' } );
	}, __( 'The version could not be saved. Your changes are still here.', 'spacepress-admin' ) ), [ run, found, collect, keep, ensure, createSuccessNotice, removeNotice ] );

	const review = useCallback( () => run( 'save', async () => {
		ensure();
		if ( shared ) {
			await current();
			settleAll();
			let draft = latest.current.found?.draft ?? null;
			const stale = staleIn( draft );
			if ( stale && ! collect().length ) throw new Error( sprintf( /* translators: 1: page titles, 2: version number. */ __( '%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.', 'spacepress-admin' ), stale, draft!.number ) );
			if ( collect().length || draft?.outdated ) draft = await keep();
			if ( ! draft ) throw new Error( __( 'There is nothing to publish. Visitors see these pages.', 'spacepress-admin' ) );
			void removeNotice( 'studio-stale' );
			setReviewing( draft );
			return;
		}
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
		setReviewing( draft );
	}, __( 'The version could not be saved. Your changes are still here.', 'spacepress-admin' ) ), [ run, found, read, collect, keep, removeNotice, ensure, shared, current, settleAll ] );

	/** Publishes the version that was looked at, and no other. Throws what went wrong for the one who asks. */
	const publish = useCallback( async ( id: number ) => {
		// Where people edit together, a newer version can come while someone reviews this one. This one goes live.
		const draft = shared ? reviewing : found?.draft;
		ensure();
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
			if ( shared && next.versions.find( ( version ) => version.id === id )?.state === 'published' ) {
				announceVersions();
				await adopt( next );
			} else if ( next.live !== draft.number ) {
				if ( ! shared ) setFound( shown );
				throw refusal ?? new Error( __( 'The pages were published, but have changed since. Open the live page to check it.', 'spacepress-admin' ) );
			}
			if ( ! shared ) {
				release();
				await refresh( draft.items );
				setFound( shown );
			}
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
	}, [ found, reviewing, shared, adopt, ensure, refresh, registry ] );

	// The announcement is about what visitors see now. It ends with the next edit.
	const unsaved = changes.length > 0;
	useEffect( () => { if ( unsaved ) setAnnounced( null ); }, [ unsaved ] );

	return {
		ready: found !== null, supported, busy, unsaved, others, save, review, reviewing, closeReview: () => setReviewing( null ), publish, announced, reload: read, collect, sync, hold: waiting, shared, /** The kinds of documents that have unsaved changes. */ open: changes.map( ( { name } ) => name ),
		conflict, settleConflict: ( mine: 'theirs' | 'ours' ) => { if ( conflict ) void adopt( conflict.next, mine ); },
		build: found?.build ?? null,
		draft: found?.draft ?? null, live: found?.live ?? null, versions: found?.versions ?? [],
		dismiss: () => setAnnounced( null ),
	};
}

export type VersionState = ReturnType< typeof useVersions >;
