import { useCallback, useEffect, useRef, useState } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { store as blockStore } from '@wordpress/block-editor';
import { store as coreStore } from '@wordpress/core-data';
import { useDispatch, useRegistry, useSelect } from '@wordpress/data';
import { __, sprintf } from '@wordpress/i18n';
import { store as noticesStore } from '@wordpress/notices';
import { useNavigate } from '@wordpress/route';
import { errorMessage, useRouter } from '@spacepress-admin/admin-toolkit';
import { coedited, onUndone } from '../together/rooms';
import { switchable, usePages, useUnsavedPages } from './use-pages';
import { joinWorkspace, keepSnapshot, onPageSwitch, pageKey, seenRecords, takeSnapshot, type EditedRecord, type OpenPage, type Page } from './workspace';

const baseOf = ( saved: unknown ) => saved && typeof saved === 'object' && 'sp_base' in saved ? String( saved.sp_base ) : undefined;

// A save says which copy its edits were made to, so it cannot replace what someone saved since. Where
// several people edit a page at once, a colleague's typing changes it out of sight too, and each save has
// everyone's text. There a version names the copy itself.
apiFetch.use( ( options, next ) => {
	const id = /^\/?wp\/v2\/pages\/(\d+)(?=\?|$)/.exec( options.path ?? '' )?.[ 1 ];
	const base = id && ! coedited( 'page' ) && [ 'POST', 'PUT', 'PATCH' ].includes( ( options.method ?? 'GET' ).toUpperCase() ) && seenRecords.get( 'page/' + id )?.base;
	return next( base ? { ...options, data: { ...( options.data as object ), sp_base: base } } : options );
} );

/**
 * Core-data has one history for every record. Edits of a record that is not on the canvas change only
 * when Undo or Redo reaches them, or when they are saved or dropped.
 */
function useOffscreenHistory( enabled: boolean, isShown: ( record: EditedRecord ) => boolean, onStep: ( record: EditedRecord ) => void ) {
	const registry = useRegistry();
	const latest = useRef( { isShown, onStep } );
	latest.current = { isShown, onStep };
	useEffect( () => {
		if ( ! enabled ) return;
		const core = registry.select( coreStore );
		type Edits = Record< string, unknown >;
		// Gutenberg writes a page's blocks out as text only when it is saved. That is not a step either.
		const same = ( before: Edits, after: Edits ) => Object.keys( { ...before, ...after } ).every( ( field ) =>
			before[ field ] === after[ field ] || ( typeof before[ field ] === 'function' && typeof after[ field ] === 'string' ) );
		const read = ( { name, id }: EditedRecord ) => {
			// Gutenberg keeps the caret with the edits. Moving it is not a step.
			const { selection: _caret, ...edits } = ( core.getEntityRecordEdits( 'postType', name, id ) ?? {} ) as Edits;
			return { edits, saved: core.getRawEntityRecord( 'postType', name, id ) as unknown };
		};
		for ( const entry of seenRecords.values() ) Object.assign( entry, read( entry.record ) );
		const check = () => {
			for ( const { kind, name, key } of core.__experimentalGetDirtyEntityRecords() ) {
				if ( kind !== 'postType' || key === undefined || coedited( name ) || seenRecords.has( name + '/' + key ) ) continue;
				const record = { name, id: key };
				const seen = read( record );
				seenRecords.set( name + '/' + key, { record, ...seen, base: baseOf( seen.saved ) } );
			}
			for ( const entry of seenRecords.values() ) {
				const { edits, saved } = entry;
				const now = read( entry.record );
				const saving = core.isSavingEntityRecord( 'postType', entry.record.name, entry.record.id );
				Object.assign( entry, now );
				// Reading the page again can bring a colleague's save. Edits made before it keep their own base.
				if ( saving || ! core.hasEditsForEntityRecord( 'postType', entry.record.name, entry.record.id ) ) entry.base = baseOf( now.saved );
				if ( same( edits, now.edits ) || saved !== now.saved || saving ) continue;
				if ( ! latest.current.isShown( entry.record ) ) return latest.current.onStep( entry.record );
			}
		};
		check();
		return registry.subscribe( check, coreStore );
	}, [ enabled, registry ] );
}

/** Opens another page in the same editor. Unsaved edits, undo and the save panel cover every page opened. */
export function usePageSwitcher( current: OpenPage, body: HTMLElement | null, hasLayout: boolean, preview: boolean, entityEditorPath: ( postType: string, postId: string ) => string ) {
	const { postType, postId } = current;
	const enabled = ! preview && switchable( postType );
	const unsaved = useUnsavedPages();
	const list = usePages( current, enabled, unsaved );
	const { pages, resolve } = list;
	const [ opening, setOpening ] = useState< string | null >( null );
	const registry = useRegistry();
	const router = useRouter();
	const navigate = useNavigate();
	const { createErrorNotice, createInfoNotice } = useDispatch( noticesStore );
	const key = pageKey( postType, postId );

	const show = useCallback( async ( target: OpenPage ) => {
		const to = entityEditorPath( target.postType, target.postId );
		joinWorkspace( router.state.location.pathname, router.buildLocation( { to } ).pathname );
		// A document transition covers the new canvas with a snapshot that takes the first click.
		// The studio moves between pages itself, keeping the real editor interactive.
		await navigate( { to, viewTransition: false } );
	}, [ entityEditorPath, navigate, router ] );

	const open = useCallback( async ( page: Page ) => {
		if ( page.key === key ) return;
		setOpening( page.key );
		try {
			await show( await resolve( page ) );
		} catch ( error ) {
			void createErrorNotice( errorMessage( error, __( 'This page could not be opened. Try again.', 'spacepress-admin' ) ), { type: 'snackbar' } );
		} finally {
			setOpening( null );
		}
	}, [ key, show, resolve, createErrorNotice ] );

	/** Keeps the open page as the canvas shows it now, for the canvas of pages and the preview. */
	const capture = useCallback( () => {
		const edits: unknown = registry.select( coreStore ).getEntityRecordEdits( 'postType', postType, postId )?.blocks;
		if ( ! body || ( hasLayout && ! body.querySelector( '[data-sp-layout]' ) ) || body.querySelector( '.components-spinner' ) ) return keepSnapshot( key, edits );
		const blocks = registry.select( blockStore );
		takeSnapshot( key, body, edits, ( id ) => {
			const url: unknown = blocks.getBlockAttributes( id )?.url;
			return typeof url === 'string' ? url : undefined;
		} );
	}, [ body, key, postType, postId, hasLayout, registry ] );
	useEffect( () => enabled ? onPageSwitch( capture ) : undefined, [ enabled, capture ] );

	// An undone edit on a page out of sight would look like Undo did nothing.
	const pageOf = ( { name, id }: EditedRecord ): OpenPage | null => {
		if ( name !== 'sp_tsx_text' ) return switchable( name ) ? { postType: name, postId: String( id ) } : null;
		const page = window.spComponentText?.page?.( Number( id ) );
		return page ? { postType: 'sp_tsx_page', postId: String( page ) } : null;
	};
	const shared = useSelect( ( select ) => {
		const record: unknown = enabled && select( coreStore ).getEntityRecord( 'postType', postType, postId );
		return record && typeof record === 'object' && 'tsxShared' in record && Array.isArray( record.tsxShared ) ? record.tsxShared as { id: number }[] : undefined;
	}, [ enabled, postType, postId ] );
	const reveal = ( target: OpenPage ) => {
		const title = pages.find( ( page ) => page.key === pageKey( target.postType, target.postId ) )?.title;
		void show( target ).then( () => {
			if ( title ) void createInfoNotice( sprintf( /* translators: %s: page title. */ __( 'Showing the change on %s', 'spacepress-admin' ), title ), { type: 'snackbar', id: 'sp-undo-page' } );
		} );
	};
	const undone = useRef( reveal );
	undone.current = reveal;
	// A page that several people edit has a history of its own, which has only this person's steps.
	useEffect( () => enabled ? onUndone( ( changed ) => {
		const [ postType, postId ] = changed.split( '/' );
		if ( changed !== key && switchable( postType ) ) undone.current( { postType, postId } );
	} ) : undefined, [ enabled, key ] );
	useOffscreenHistory( enabled, ( record ) => {
		if ( record.name === 'sp_tsx_text' && shared?.some( ( { id } ) => id === Number( record.id ) ) ) return true;
		const page = pageOf( record );
		return ! page || pageKey( page.postType, page.postId ) === key;
	}, ( record ) => {
		const target = pageOf( record );
		if ( target ) reveal( target );
	} );

	return { ...list, enabled, unsaved, key, opening, open, capture };
}

export type PageSwitcher = ReturnType< typeof usePageSwitcher >;
