import apiFetch from '@wordpress/api-fetch';
import { parse, serialize } from '@wordpress/blocks';
import { store as coreStore } from '@wordpress/core-data';
import type { useRegistry } from '@wordpress/data';
import { pageKey } from '../pages/workspace';

type Registry = ReturnType< typeof useRegistry >;
type Params = Record< string, unknown >;
/** What a saved version keeps for one document, as the save that made it was sent. */
export type HeldItem = { id: number; rest: string; params: Params | null; stale: boolean; title: string; /** The shared document that the text was written from. */ document?: string; /** Names the saved copy that the changes were made to. */ base: string };
type Row = Record< string, unknown > & { id?: number };

export const REST: Record< string, string > = { page: 'pages', sp_tsx_page: 'sp-tsx-pages', sp_tsx_text: 'sp-tsx-text' };
export const NAMES = Object.fromEntries( Object.entries( REST ).map( ( [ name, rest ] ) => [ rest, name ] ) );
const SAVED = /^\/?wp\/v2\/(pages|sp-tsx-pages|sp-tsx-text)(?:\/(\d+))?(?=\?|$)/;
const TOKEN = /"_rev":"(?:[^"\\]|\\.)*"/;
/** Where Gutenberg keeps the document that people edit together. */
export const DOCUMENT = '_crdt_document';
const TEXTS = [ 'title', 'content', 'excerpt' ];

const held = new Map< string, HeldItem >();
export const heldItems = () => Array.from( held.values() );
export const nameOf = ( item: HeldItem ) => NAMES[ item.rest ];

/** A field as it was written, whether the record or an edit of it has it. */
export const rawOf = ( value: unknown ) => value && typeof value === 'object' && 'raw' in value ? value.raw : value;
/** A React page's block names the copy that its text was read from. */
export const withToken = ( content: string, token: unknown ) => typeof token === 'string' ? content.replace( TOKEN, () => '"_rev":' + JSON.stringify( token ) ) : content;

function overlay< Value extends Row >( name: string, row: Value ): Value {
	const item = row && typeof row === 'object' && row.id !== undefined ? held.get( pageKey( name, row.id ) ) : undefined;
	const next: Row = { ...row };
	// A React page brings the texts it shares with other pages.
	if ( name === 'sp_tsx_page' && Array.isArray( row?.tsxShared ) ) next.tsxShared = ( row.tsxShared as Row[] ).map( ( shared ) => overlay( 'sp_tsx_text', shared ) );
	if ( ! item?.params ) return next as Value;
	const { _rev } = item.params;
	// Gutenberg opens the document with the text, and types nothing a second time.
	if ( item.document && row.meta && typeof row.meta === 'object' && DOCUMENT in row.meta ) next.meta = { ...row.meta, [ DOCUMENT ]: item.document };
	for ( const [ key, value ] of Object.entries( item.params ) ) {
		if ( TEXTS.includes( key ) && name !== 'sp_tsx_text' ) {
			if ( ! ( key in row ) ) continue;
			const raw = key === 'content' ? withToken( String( value ), _rev ) : value;
			next[ key ] = { ...( row[ key ] as Row ), raw, rendered: raw };
		} else if ( key.startsWith( 'c_' ) || ( key === '_rev' && '_rev' in row ) ) next[ key ] = value;
	}
	return next as Value;
}

const clean = ( content: string ) => serialize( parse( content.replace( TOKEN, '"_rev":""' ) ) );
export const sameText = ( a: unknown, b: unknown ) => typeof a === 'string' && typeof b === 'string' && ( a === b || clean( a ) === clean( b ) );

/** What an ordinary save left of a held document. The parts it sent are the live text now. */
function settle( name: string, item: HeldItem, sent: Params, saved: Row ) {
	const params = Object.fromEntries( Object.entries( item.params ?? {} ).filter( ( [ key ] ) => ! ( key in sent ) ) );
	if ( '_rev' in saved ) params._rev = saved._rev;
	if ( Object.keys( params ).some( ( key ) => TEXTS.includes( key ) || key.startsWith( 'c_' ) ) ) {
		held.set( pageKey( name, item.id ), { ...item, params, base: typeof saved.sp_base === 'string' ? saved.sp_base : item.base } );
	} else held.delete( pageKey( name, item.id ) );
}

// While the studio is open, a page is read with the text of its saved version. Text goes out only when
// someone saves that text: a save of anything else never takes the version's text along.
apiFetch.use( ( options, next ) => {
	const match = held.size && ! ( options as { bare?: boolean } ).bare ? SAVED.exec( options.path ?? '' ) : null;
	if ( ! match ) return next( options );
	const name = NAMES[ match[ 1 ] ];
	const method = ( options.method ?? 'GET' ).toUpperCase();
	if ( method === 'GET' ) {
		return ( next( options ) as Promise< unknown > ).then( async ( answer ) => {
			if ( ! ( answer instanceof Response ) ) return Array.isArray( answer ) ? answer.map( ( row: Row ) => overlay( name, row ) ) : overlay( name, answer as Row );
			const body = await answer.clone().json() as unknown;
			const shown = Array.isArray( body ) ? body.map( ( row: Row ) => overlay( name, row ) ) : overlay( name, body as Row );
			return new Response( JSON.stringify( shown ), { status: answer.status, headers: answer.headers } );
		} );
	}
	let data = ( options.data ?? {} ) as Params;
	const item = match[ 2 ] ? held.get( pageKey( name, match[ 2 ] ) ) : undefined;
	if ( ! item || data.sp_review || ! [ 'POST', 'PUT', 'PATCH' ].includes( method ) ) return next( options );
	// Gutenberg sends the whole text with a change of the settings alone. That text is still the version's.
	if ( sameText( data.content, item.params?.content ) ) {
		const { content: _held, ...rest } = data;
		data = rest;
		options = { ...options, data };
	}
	return ( next( options ) as Promise< unknown > ).then( ( saved ) => {
		if ( ! saved || typeof saved !== 'object' || saved instanceof Response ) return saved;
		settle( name, item, data, saved as Row );
		return overlay( name, saved as Row );
	} );
} );

/** Shows a version's text in the records that are read already. The others get it when they are read. */
export function hold( registry: Registry, items: HeldItem[] ) {
	held.clear();
	const core = registry.select( coreStore );
	for ( const item of items ) {
		if ( ! item.params || item.stale ) continue;
		const name = nameOf( item );
		held.set( pageKey( name, item.id ), item );
		const record = core.hasEntityRecord( 'postType', name, item.id ) && core.getEntityRecord( 'postType', name, item.id ) as Row | undefined;
		if ( record ) void registry.dispatch( coreStore ).receiveEntityRecords( 'postType', name, [ overlay( name, record ) ] );
	}
}

/** Forgets the version. With a registry, the records that showed it get what visitors see back. */
export function release( registry?: Registry ) {
	const items = heldItems();
	held.clear();
	if ( ! registry ) return;
	const core = registry.select( coreStore );
	for ( const item of items ) {
		const name = nameOf( item );
		if ( ! core.hasEntityRecord( 'postType', name, item.id ) ) continue;
		void ( apiFetch< Row >( { path: `/wp/v2/${ item.rest }/${ item.id }?context=edit` } ) ).then(
			( row ) => registry.dispatch( coreStore ).receiveEntityRecords( 'postType', name, [ row ], undefined, true ),
			// Without an answer, the next screen has to ask itself.
			() => registry.dispatch( coreStore ).invalidateResolution( 'getEntityRecord', [ 'postType', name, item.id ] )
		);
	}
}

/** A document as visitors have it, without the version's text over it. */
export const liveRow = ( { rest, id }: Pick< HeldItem, 'rest' | 'id' > ) => apiFetch< Row >( { path: `/wp/v2/${ rest }/${ id }?context=edit`, ...{ bare: true } } );
