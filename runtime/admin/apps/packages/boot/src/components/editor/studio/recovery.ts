import { useCallback, useEffect, useRef } from 'react';
import { parse } from '@wordpress/blocks';
import { store as coreStore } from '@wordpress/core-data';
import { useDispatch, useRegistry, useSelect } from '@wordpress/data';
import { addAction } from '@wordpress/hooks';
import { __, sprintf } from '@wordpress/i18n';
import { store as noticesStore } from '@wordpress/notices';
import { seenRecords } from '../pages/workspace';
import { coedited } from '../together/rooms';
import { textOf } from '../together/settle';
import { heldKey, NAMES, sameText, withToken } from './held';
import type { Change } from './use-versions';

const NOTICE = 'studio-recovery';
/** Gutenberg keeps the open page too, and asks about it separately. */
const NATIVE = 'wpEditorAutosaveRestore';
const nativeKey = ( id: number ) => 'wp-autosave-block-editor-post-' + id;
// wp-login.php empties what has this prefix when someone signs out, as it does with Gutenberg's own backups.
const PREFIX = 'wp-autosave-spacepress-pages';

/** Unsaved changes to one document, and the copy they were made to. */
type Kept = { name: string; id: number; title: string; base: string | null; /** The private version whose text they started from. */ version: number | null; page?: number; data: Record< string, unknown >; /** Set when it was made on an earlier build than the rest. */ build?: string | null };
type Backup = { at: number; build: string | null; records: Kept[] };
type Row = Record< string, unknown > & { sp_base?: string; _rev?: string };
type Registry = ReturnType< typeof useRegistry >;

/** Offered and not answered yet. The editor mounts again when it moves between kinds of pages. */
const waiting = new Map< string, Backup >();
let discarded = false;
// Leaving without the changes takes them out of the editor only after it is gone.
addAction( 'spAdmin.unsavedChangesDiscarded', 'spacepress/studio-recovery', () => { discarded = true; } );

function read( key: string ): Backup | null {
	try {
		const found = JSON.parse( window.sessionStorage.getItem( key ) ?? 'null' ) as Backup | null;
		return found && Array.isArray( found.records ) && found.records.length ? found : null;
	} catch {
		return null;
	}
}
function write( key: string, backup: Backup | null ) {
	try {
		if ( backup?.records.length ) window.sessionStorage.setItem( key, JSON.stringify( backup ) );
		else window.sessionStorage.removeItem( key );
	} catch {
		// Without storage, or with none left, the changes are still in the editor.
	}
}

const raw = ( value: unknown ) => value && typeof value === 'object' && 'raw' in value ? value.raw : value;
const keyOf = ( { name, id }: Kept ) => heldKey( name, id );
const titles = ( records: Kept[] ) => records.map( ( { title } ) => `“${ title }”` ).join( ', ' );

/** Whether the document already says all of this, as after a save whose answer never came. */
const says = ( row: Row, data: Kept[ 'data' ] ) => Object.entries( data ).every( ( [ key, value ] ) => key === 'content' ? sameText( raw( row.content ), value ) : JSON.stringify( raw( row[ key ] ) ) === JSON.stringify( value ) );

/** Whether the page that people edit together has these words. They come back over its own channel, a moment later. */
async function returned( registry: Registry, { name, id, data }: Kept ) {
	for ( const until = performance.now() + 5000; ; ) {
		const now = registry.select( coreStore ).getEditedEntityRecord( 'postType', name, id ) as Row | false;
		if ( now && says( { ...now, content: textOf( registry, name, id, now.content, true ) }, data ) ) return true;
		if ( performance.now() > until ) return false;
		await new Promise( ( resolve ) => setTimeout( resolve, 250 ) );
	}
}

/** Splits a backup by what the documents are now. A change to a copy that is gone must not replace the new one. */
async function sort( registry: Registry, { records, build }: Backup, now: { build: string | null; versionOf: ( key: string ) => number | null } ) {
	const core = registry.resolveSelect( coreStore );
	const fresh: Kept[] = [];
	const old: Kept[] = [];
	for ( const record of records ) {
		const shared = record.name === 'sp_tsx_text';
		const row = await core.getEntityRecord( 'postType', shared ? 'sp_tsx_page' : record.name, shared ? record.page! : record.id ).catch( () => undefined ) as Row & { tsxShared?: Row[] } | undefined;
		const text = shared ? row?.tsxShared?.find( ( { id } ) => Number( id ) === record.id ) : row;
		if ( text && says( text, record.data ) ) continue;
		if ( coedited( record.name ) ) {
			// This tab's copy would replace what others wrote since. Its words can be copied.
			if ( ! await returned( registry, record ) ) old.push( record );
			continue;
		}
		const same = !! text && record.build === undefined && build === now.build && record.version === now.versionOf( keyOf( record ) ) && record.base === ( shared ? text._rev : text.sp_base );
		( same && ! registry.select( coreStore ).hasEditsForEntityRecord( 'postType', record.name, record.id ) ? fresh : old ).push( record );
	}
	return { fresh, old };
}

/** What someone wrote, to paste where it belongs now. */
function wordsOf( records: Kept[] ) {
	const words = ( value: unknown ): string[] => typeof value === 'string' ? [ value ] : Array.isArray( value ) ? value.flatMap( words ) : value && typeof value === 'object' ? Object.values( value ).flatMap( words ) : [];
	return records.map( ( { title, name, data } ) => [ title, ...Object.entries( data ).flatMap( ( [ key, value ] ) => {
		if ( key === '_rev' ) return [];
		if ( key !== 'content' || name === 'sp_tsx_text' ) return words( value );
		return parse( String( value ) ).flatMap( function text( block ): string[] {
			const own = Object.entries( block.attributes ).flatMap( ( [ attribute, inner ] ) => attribute.startsWith( '_' ) || /^(style|className|url|id)$/.test( attribute ) ? [] : words( typeof inner === 'object' && inner && 'toHTMLString' in inner ? String( inner ) : inner ) );
			return [ ...own, ...block.innerBlocks.flatMap( text ) ];
		} );
	} ) ].map( ( line ) => line.replace( /<[^>]*>/g, '' ).trim() ).filter( Boolean ).join( '\n' ) ).join( '\n\n' );
}

/**
 * Keeps unsaved changes to every page in this tab, and offers them after a reload or a crash. They are kept
 * for one person, one site and the copies they were made to. Nothing is sent anywhere.
 */
export function useRecovery( { ready, build, draft, collect }: {
	ready: boolean;
	build: string | null;
	draft: { id: number; items: { rest: string; id: number }[] } | null;
	collect: () => Change[];
} ) {
	const registry = useRegistry();
	const { createWarningNotice, createSuccessNotice, createErrorNotice, removeNotice } = useDispatch( noticesStore );
	const key = useSelect( ( select ) => {
		const user = ( select( coreStore ).getCurrentUser() as { id?: number } | undefined )?.id;
		const home = ( select( coreStore ).getEntityRecord( 'root', '__unstableBase', undefined as never ) as { home?: string } | undefined )?.home;
		return user && home ? [ PREFIX, user, new URL( home ).pathname ].join( '-' ) : null;
	}, [] );
	const latest = useRef( { build, draft, collect } );
	latest.current = { build, draft, collect };
	const versionOf = useCallback( ( at: string ) => {
		const { draft: held } = latest.current;
		return held?.items.some( ( item ) => heldKey( NAMES[ item.rest ], item.id ) === at ) ? held.id : null;
	}, [] );

	const keep = useCallback( () => {
		if ( ! key ) return;
		if ( discarded ) return write( key, null );
		const core = registry.select( coreStore );
		const records = latest.current.collect().flatMap( ( { name, id, data } ): Kept[] => {
			if ( ! Number( id ) ) return [];
			const at = heldKey( name, id );
			const origin = name === 'sp_tsx_text' ? window.spComponentText?.origin?.( Number( id ) ) : undefined;
			const row = core.getEditedEntityRecord( 'postType', name, id ) as { title?: unknown } | false;
			return [ {
				name, id: Number( id ), title: String( raw( row && row.title ) || __( '(no title)', 'spacepress-admin' ) ), version: versionOf( at ), data,
				base: ( name === 'sp_tsx_text' ? origin?.rev : seenRecords.get( at )?.base ) ?? null, ...( origin?.page !== undefined && { page: Number( origin.page ) } ),
			} ];
		} );
		const now = new Set( records.map( keyOf ) );
		const earlier = waiting.get( key );
		// A change of another build can never go back in, so it keeps that mark.
		const rest = ( earlier?.records ?? [] ).filter( ( record ) => ! now.has( keyOf( record ) ) ).map( ( record ) => earlier!.build === latest.current.build ? record : { ...record, build: earlier!.build } );
		write( key, { at: records.length || ! earlier ? Date.now() : earlier.at, build: latest.current.build, records: [ ...records, ...rest ] } );
	}, [ key, registry, versionOf ] );

	const offer = useCallback( async ( backup: Backup ) => {
		if ( ! key ) return;
		const wait = ( records: Kept[] ) => records.length ? waiting.set( key, { ...backup, records } ) : waiting.delete( key );
		const { fresh, old } = await sort( registry, backup, { build: latest.current.build, versionOf } );
		if ( ! fresh.length && ! old.length ) {
			wait( [] );
			void removeNotice( NOTICE );
			keep();
			return;
		}
		wait( [ ...fresh, ...old ] );
		const answered = ( left: Kept[] ) => {
			wait( left );
			void removeNotice( NOTICE );
			void removeNotice( NATIVE );
			keep();
			if ( left.length ) void offer( { ...backup, records: left } );
		};
		const time = new Date( backup.at ).toLocaleTimeString( undefined, { timeStyle: 'short' } );
		const putBack = async () => {
			// Someone can have saved one of them while this waited.
			const again = await sort( registry, backup, { build: latest.current.build, versionOf } );
			const { editEntityRecord } = registry.dispatch( coreStore );
			const left = [ ...again.old ];
			let first = true;
			for ( const record of again.fresh ) {
				// One step for Undo, however many pages there are.
				const options = first ? {} : { isCached: true };
				if ( record.name === 'sp_tsx_text' ) {
					if ( ! await window.spComponentText?.restore?.( record.id, record.page!, record.base, record.data, options ) ) { left.push( record ); continue; }
				} else {
					const row = registry.select( coreStore ).getRawEntityRecord( 'postType', record.name, record.id ) as Row | undefined;
					const { content, ...rest } = record.data;
					const text = typeof content === 'string' ? withToken( content, row?._rev ) : undefined;
					await editEntityRecord( 'postType', record.name, record.id, { ...rest, ...( text !== undefined && { content: text, blocks: parse( text ) } ) }, options );
				}
				first = false;
			}
			answered( left );
			const back = again.fresh.filter( ( record ) => ! left.includes( record ) );
			if ( back.length ) void createSuccessNotice( sprintf( /* translators: %s: page titles. */ __( 'Your changes to %s are back. They are not saved yet.', 'spacepress-admin' ), titles( back ) ), { type: 'snackbar', id: 'studio-recovered' } );
		};
		const copy = () => navigator.clipboard.writeText( wordsOf( old ) ).then(
			() => void createSuccessNotice( __( 'Copied the text.', 'spacepress-admin' ), { type: 'snackbar', id: 'studio-recovered' } ),
			() => void createErrorNotice( __( 'The text could not be copied. Allow this page to use the clipboard and try again.', 'spacepress-admin' ), { type: 'snackbar', id: 'studio-recovered' } )
		);
		void createWarningNotice( [
			fresh.length > 0 && sprintf( /* translators: 1: page titles, 2: time. */ __( 'Changes to %1$s from %2$s were not saved. Only this browser tab has them.', 'spacepress-admin' ), titles( fresh ), time ),
			old.length > 0 && sprintf( /* translators: 1: page titles, 2: time. */ __( 'Unsaved changes to %1$s from %2$s cannot be put back, because the page has changed since. You can copy their text.', 'spacepress-admin' ), titles( old ), time ),
		].filter( Boolean ).join( ' ' ), { id: NOTICE, isDismissible: false, actions: [
			...( fresh.length ? [ { label: __( 'Put them back', 'spacepress-admin' ), onClick: () => void putBack() } ] : [] ),
			...( old.length ? [ { label: __( 'Copy text', 'spacepress-admin' ), onClick: () => void copy() } ] : [] ),
			{ label: __( 'Discard', 'spacepress-admin' ), onClick: () => {
				for ( const { id } of [ ...fresh, ...old ] ) window.sessionStorage.removeItem( nativeKey( id ) );
				answered( [] );
			} },
		] } );
	}, [ key, registry, versionOf, keep, removeNotice, createSuccessNotice, createErrorNotice, createWarningNotice ] );

	useEffect( () => {
		if ( ! ready || ! key ) return;
		discarded = false;
		// With changes in the editor, this tab has been here before and has asked already.
		const found = waiting.get( key ) ?? ( registry.select( coreStore ).__experimentalGetDirtyEntityRecords().length ? null : read( key ) );
		if ( found ) {
			waiting.set( key, found );
			void offer( found );
		}
		let timer = 0;
		const later = () => { timer ||= window.setTimeout( () => { timer = 0; keep(); }, 400 ); };
		const now = () => { clearTimeout( timer ); timer = 0; keep(); };
		const stop = registry.subscribe( later, coreStore );
		window.addEventListener( 'pagehide', now );
		return () => {
			stop();
			window.removeEventListener( 'pagehide', now );
			now();
		};
	}, [ ready, key, registry, offer, keep ] );
}
