import { useCallback, useEffect, useMemo, useState } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { store as coreStore } from '@wordpress/core-data';
import { useRegistry, useSelect } from '@wordpress/data';
import { useDebounce } from '@wordpress/compose';
import { decodeEntities } from '@wordpress/html-entities';
import { __ } from '@wordpress/i18n';
import { unlock } from '@spacepress-admin/admin-toolkit';
import { pageKey, type OpenPage, type Page } from './workspace';

type PageRecord = {
	id: number;
	link: string;
	status: string;
	modified_gmt?: string;
	title: { raw?: string; rendered?: string };
};
type ReactPage = { path: string; title: string; id: number | null; link: string };
type Permissions = { getEntityRecordsPermissions: ( kind: string, name: string, ids: number[] ) => { update?: boolean }[] };

const REACT = 'sp_tsx_page';
export const switchable = ( postType: string ) => postType === 'page' || postType === REACT;
const PER_PAGE = 50;
const QUERY = {
	per_page: PER_PAGE,
	status: [ 'publish', 'private', 'draft', 'pending', 'future' ],
	orderby: 'menu_order',
	order: 'asc',
	// Core-data reads what this person may do with each record from its links.
	_fields: 'id,link,status,modified_gmt,title,_links',
};

function localPath( link: string, status: string ) {
	if ( status !== 'publish' && status !== 'private' ) return null;
	const url = new URL( link, window.location.origin );
	return url.origin === window.location.origin && ! url.search ? url.pathname : null;
}

export const slashed = ( path: string ) => path.replace( /\/*$/, '/' );

const byAddress = ( a: Page, b: Page ) =>
	Number( a.path === null ) - Number( b.path === null ) ||
	( a.path?.length === b.path?.length ? 0 : Number( a.path?.length === 1 ) * -1 + Number( b.path?.length === 1 ) ) ||
	( a.path ?? a.title ).localeCompare( b.path ?? b.title );

function toPage( record: PageRecord ): Page {
	const id = String( record.id );
	return {
		key: pageKey( 'page', id ), postType: 'page', id, status: record.status, link: record.link,
		title: decodeEntities( record.title.raw ?? record.title.rendered ?? '' ) || __( '(no title)', 'spacepress-admin' ),
		path: localPath( record.link, record.status ), saved: record.modified_gmt ?? '',
	};
}

/**
 * The pages this person may edit. WordPress's own come from core-data, one batch at a time or as the
 * server finds them. The open page and those with unsaved edits (`keep`) are always listed.
 */
export function usePages( { postType, postId }: OpenPage, enabled: boolean, keep: Set< string > ) {
	const active = enabled && switchable( postType );
	const registry = useRegistry();
	const [ batches, setBatches ] = useState( 1 );
	const [ search, setSearch ] = useState( '' );
	const current = pageKey( postType, postId );
	const [ { react, unused }, setKnown ] = useState< { react: ReactPage[]; unused: number[] } >( { react: [], unused: [] } );
	const { records, more, loading } = useSelect( ( select ) => {
		const found: PageRecord[] = [];
		if ( ! active ) return { records: found, more: false, loading: false };
		const core = select( coreStore );
		const args = ( query: object ): [ string, string, object ] => [ 'postType', 'page', query ];
		let last: object = QUERY;
		let loading = false;
		for ( let page = 1; page <= batches; page++ ) {
			// WordPress can count the default privacy policy in the total but omit it
			// for editors. Core-data then treats the entire batch as incomplete.
			last = { ...QUERY, page, ...( unused.length && { exclude: unused } ), ...( search && { search } ) };
			found.push( ...( core.getEntityRecords( ...args( last ) ) as PageRecord[] | null ) ?? [] );
			loading ||= ! core.hasFinishedResolution( 'getEntityRecords', args( last ) );
		}
		const listed = new Set( found.map( ( { id } ) => id ) );
		for ( const key of [ current, ...keep ] ) {
			const id = key.startsWith( 'page/' ) ? Number( key.slice( 5 ) ) : 0;
			const record = id && ! listed.has( id ) && core.getEntityRecord( 'postType', 'page', id ) as PageRecord | undefined;
			if ( record ) found.push( record );
		}
		const allowed = ( unlock( core ) as Permissions ).getEntityRecordsPermissions( 'postType', 'page', found.map( ( { id } ) => id ) );
		return {
			records: found.filter( ( _record, index ) => allowed[ index ]?.update ),
			more: ( core.getEntityRecordsTotalPages( ...args( last ) ) ?? 1 ) > batches,
			loading,
		};
	}, [ active, batches, search, current, keep, unused ] );
	const [ reads, setReads ] = useState( 0 );
	useEffect( () => {
		if ( ! active ) return;
		const controller = new AbortController();
		apiFetch< { react: ReactPage[]; unused: number[] } >( { path: '/spacepress-admin/v1/pages', signal: controller.signal } ).then(
			( { react, unused } ) => setKnown( { react, unused } ),
			// A site can run a different runtime release. WordPress's own pages are still listed.
			() => {}
		);
		return () => controller.abort();
	}, [ active, reads ] );

	const saved = useSelect( ( select ) => {
		const record = switchable( postType ) && select( coreStore ).getEntityRecord( 'postType', postType, postId );
		return record && 'modified_gmt' in record ? String( record.modified_gmt ) : '';
	}, [ postType, postId ] );
	const pages = useMemo( () => {
		const found: Page[] = [];
		for ( const record of records ) if ( ! unused.includes( record.id ) ) found.push( toPage( record ) );
		for ( const { path, title, id, link } of react ) {
			found.push( {
				key: id === null ? 'route:' + path : pageKey( REACT, id ), postType: REACT, id: id === null ? null : String( id ),
				title, link, path: localPath( link, 'publish' ), status: 'publish', saved: '',
			} );
		}
		return found.map( ( page ) => page.key === current && saved ? { ...page, saved } : page ).sort( byAddress );
	}, [ records, react, unused, current, saved ] );

	/** The record behind a page. Only opening a React page creates its private document. */
	const resolve = useCallback( async ( page: Page ): Promise< OpenPage > => {
		if ( page.id !== null ) return { postType: page.postType, postId: page.id };
		const path = react.find( ( { link } ) => link === page.link )?.path;
		const record = await apiFetch< { postType: string; id: number } >( { path: '/spacepress-admin/v1/edit-page', method: 'POST', data: { path } } );
		setReads( ( count ) => count + 1 );
		return { postType: record.postType, postId: String( record.id ) };
	}, [ react ] );

	/** The page at an address on this site, also one that is not listed yet. */
	const find = useCallback( async ( path: string ) => {
		const at = ( page: Page ) => page.path !== null && slashed( page.path ) === slashed( path );
		const listed = pages.find( at );
		const slug = path.split( '/' ).filter( Boolean ).pop();
		if ( listed || ! slug ) return listed;
		const found = await registry.resolveSelect( coreStore ).getEntityRecords( 'postType', 'page', { ...QUERY, slug } ) as PageRecord[] | null;
		return found?.map( toPage ).find( at );
	}, [ pages, registry ] );

	return {
		pages, resolve, find, loading, more,
		loadMore: () => setBatches( ( count ) => count + 1 ),
		search: useDebounce( ( query: string ) => { setSearch( query ); setBatches( 1 ); }, 250 ),
	};
}

/** Which pages have edits nobody has saved. Shared text counts for the page it was typed on. */
export function useUnsavedPages() {
	const keys = useSelect( ( select ) => {
		const found = new Set< string >();
		for ( const { kind, name, key } of select( coreStore ).__experimentalGetDirtyEntityRecords() ) {
			if ( kind !== 'postType' || key === undefined ) continue;
			const page = name === 'sp_tsx_text' ? window.spComponentText?.page?.( Number( key ) ) : undefined;
			found.add( page ? pageKey( REACT, page ) : pageKey( name, key ) );
		}
		return Array.from( found ).sort().join( '|' );
	}, [] );
	return useMemo( () => new Set( keys ? keys.split( '|' ) : [] ), [ keys ] );
}
