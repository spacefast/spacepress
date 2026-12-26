import apiFetch from '@wordpress/api-fetch';
import { addFilter } from '@wordpress/hooks';

/**
 * The channel that Gutenberg keeps for each document people edit together. Whatever carries it, WordPress's
 * own requests or a host's sockets, this reads and adds to the same awareness. Nothing here is saved.
 */

export type RelativePosition = Record< string, unknown >;
export type YType = { parent: YType | null };
export type YBlock = YType & { get: ( key: string ) => unknown };
export type YBlocks = YType & { length: number; get: ( index: number ) => YBlock };
type YDoc = {
	getMap: ( name: string ) => { get: ( key: string ) => unknown };
	on: ( event: 'afterTransaction', run: ( transaction: { origin: unknown; changed: Map< unknown, unknown > } ) => void ) => void;
	destroy: () => void;
};
type Yjs = {
	Doc: new () => YDoc;
	Array: new () => YBlocks;
	UndoManager: new ( ...args: never[] ) => object;
	applyUpdateV2: ( doc: YDoc, update: Uint8Array ) => void;
	encodeStateAsUpdateV2: ( doc: YDoc ) => Uint8Array;
	createRelativePositionFromTypeIndex: ( type: YType, index: number ) => RelativePosition;
	createAbsolutePositionFromRelativePosition: ( position: RelativePosition, doc: YDoc ) => { type: YType; index: number } | null;
};

/** A place on the page that every editor can find, whatever the width of their canvas. */
export type Anchor = { block: RelativePosition; name: string; /** A field of a component, by its own path. */ field?: string; x: number; y: number };
/** What one editor adds to its place in the channel. An editor without it is shown by its selection alone. */
export type Shared = { tab: string; /** Another page is open there now. */ away?: true; pointer?: Anchor | null; touch?: true; focus?: Anchor | null; view?: Anchor | null; /** Changes after a version was saved, published or closed. It never says which. */ versions?: number; /** The same for notes on this page. */ notes?: number };
type Selection = { type: string; blockPosition?: RelativePosition; cursorPosition?: { relativePosition: RelativePosition }; cursorStartPosition?: { relativePosition: RelativePosition }; startEndpoint?: Selection };
export type State = { collaboratorInfo?: { id: number | null; name: string; avatar_urls?: Record< string, string > }; editorState?: { selection?: Selection; spacepress?: Shared } };
type Awareness = {
	clientID: number;
	getStates: () => Map< number, State >;
	getLocalState: () => State | null;
	setLocalState: ( state: State ) => void;
	setLocalStateField: ( field: string, value: unknown ) => void;
	on: ( event: 'change', run: () => void ) => void;
};
export type Room = { key: string; Y: Yjs; doc: YDoc; awareness: Awareness; flush: () => void; selection: Selection; /** Counts the changes. */ changes: number; leave: () => void };
type Options = { objectType: string; objectId: string | number | null; ydoc: YDoc; awareness?: Awareness; flushLocalUpdates?: () => void; Y: Yjs };
type Creator = ( options: Options ) => Promise< { destroy: () => void } >;

declare global {
	interface Window {
		__experimentalEnableRealTimeCollaboration?: boolean;
		_wpCollaborationDisabledPostTypes?: unknown;
	}
}

const NOTHING: Selection = { type: 'none' };
const rooms = new Map< string, Room >();
const listeners = new Set< () => void >();
const undone = new Set< ( key: string ) => void >();
/** The page on the canvas. Someone who moved on to another one leaves no caret behind here. */
let open: string | null = null;
let own: Omit< Shared, 'tab' | 'away' > = {};

export const TAB = Array.from( crypto.getRandomValues( new Uint8Array( 12 ) ), ( byte ) => ( byte % 36 ).toString( 36 ) ).join( '' );
export const together = () => !! window.__experimentalEnableRealTimeCollaboration;
/** Whether Gutenberg lets several people edit a document of this type at once. */
export const coedited = ( postType: string ) => {
	const alone = window._wpCollaborationDisabledPostTypes;
	return together() && ! ( Array.isArray( alone ) && alone.includes( postType ) );
};
export const roomOf = ( key: string | null ) => key === null ? undefined : rooms.get( key );

const notify = () => { for ( const tell of listeners ) tell(); };
export function onRooms( listener: () => void ) {
	listeners.add( listener );
	return () => { listeners.delete( listener ); };
}
/** Tells which page an undo or redo of this person's own changed. */
export function onUndone( listener: ( key: string ) => void ) {
	undone.add( listener );
	return () => { undone.delete( listener ); };
}

// Gutenberg compares every field of a state that it knows, and stops at one that it does not. Its editor
// state is compared by the selection alone, so what is added there reaches editors of any build.
function push( room: Room ) {
	const spacepress: Shared = room.key === open ? { tab: TAB, ...own } : { tab: TAB, away: true, versions: own.versions };
	room.awareness.setLocalState( { ...room.awareness.getLocalState(), editorState: { selection: room.key === open ? room.selection : NOTHING, spacepress } } );
}

function join( { objectType, objectId, ydoc, awareness, flushLocalUpdates, Y }: Options ): Room | undefined {
	const name = /^postType\/(.+)$/.exec( objectType )?.[ 1 ];
	if ( ! name || objectId === null || ! awareness ) return;
	const key = `${ name }/${ objectId }`;
	if ( rooms.get( key )?.doc === ydoc ) return rooms.get( key );
	const room: Room = { key, Y, doc: ydoc, awareness, flush: flushLocalUpdates ?? ( () => {} ), selection: NOTHING, changes: 0, leave: () => {} };
	const set = awareness.setLocalStateField.bind( awareness );
	// Every document that was opened hears of each new selection, and would place it on its own page.
	awareness.setLocalStateField = ( field, value ) => {
		if ( field !== 'editorState' ) return set( field, value );
		if ( key !== open ) return;
		room.selection = ( value as State[ 'editorState' ] )?.selection ?? NOTHING;
		push( room );
	};
	awareness.on( 'change', notify );
	ydoc.on( 'afterTransaction', ( { origin, changed } ) => {
		if ( changed.size ) room.changes++;
		if ( origin instanceof Y.UndoManager && changed.size ) for ( const tell of undone ) tell( key );
	} );
	rooms.set( key, room );
	push( room );
	notify();
	return room;
}

// Core-data asks for the providers once, with the first record it shares.
addFilter( 'sync.providers', 'spacepress/together', ( creators: Creator[] ) => creators.map( ( create ): Creator => ( options ) => {
	const room = join( options );
	const made = create( options );
	if ( room ) void made.then( ( provider ) => {
		room.leave = () => provider.destroy();
		if ( refused.has( room.key ) ) room.leave();
	} );
	return made;
} ), 100 );

// WordPress's own channel takes three editors for one page. Lists of notes and terms are one channel for the
// whole site, which only says that something changed, so people on other pages must not fill it.
addFilter( 'sync.pollingProvider.maxClientsPerRoom', 'spacepress/together', ( limit: number, room: string ) => room.includes( ':' ) ? limit : Math.max( limit, 50 ) );

export function openRoom( key: string | null ) {
	if ( key === open ) return;
	const left = roomOf( open );
	open = key;
	own = { versions: own.versions };
	for ( const room of [ left, roomOf( key ) ] ) {
		if ( ! room ) continue;
		room.selection = NOTHING;
		push( room );
	}
	notify();
}

/** Tells the others on this page where someone points, types or looks. */
export function share( next: Pick< Shared, 'pointer' | 'touch' | 'focus' | 'view' > ) {
	own = { ...own, ...next };
	const room = roomOf( open );
	if ( room ) push( room );
}

/** Tells everyone with one of these pages open to read the versions again. */
export function announceVersions() {
	own = { ...own, versions: Date.now() };
	for ( const room of rooms.values() ) push( room );
}

export function announceNotes() {
	own = { ...own, notes: Date.now() };
	const room = roomOf( open );
	if ( room ) push( room );
}

/** Waits until the editor shows everything that its documents have. Gutenberg draws a change after a moment. */
export async function quiet() {
	const count = () => Array.from( rooms.values() ).reduce( ( sum, room ) => { room.flush(); return sum + room.changes; }, 0 );
	const until = performance.now() + 4000;
	for ( let last = count(); performance.now() < until; ) {
		await new Promise( ( resolve ) => setTimeout( resolve, 30 ) );
		const now = count();
		if ( now === last ) return true;
		last = now;
	}
	return false;
}

/** The document as Gutenberg keeps it with a page, so that who opens it later continues the same one. */
export function documentOf( key: string ) {
	const room = rooms.get( key );
	if ( ! room ) return undefined;
	const { Y, doc } = room;
	room.flush();
	// A copy leaves out the text that was deleted, which the open one keeps for Undo.
	const copy = new Y.Doc();
	Y.applyUpdateV2( copy, Y.encodeStateAsUpdateV2( doc ) );
	const bytes = Y.encodeStateAsUpdateV2( copy );
	copy.destroy();
	let text = '';
	for ( let at = 0; at < bytes.length; at += 8192 ) text += String.fromCharCode( ...bytes.subarray( at, at + 8192 ) );
	return JSON.stringify( { document: btoa( text ), updateId: Math.floor( Math.random() * 1e9 ) } );
}

/** How often in a row the server did not name an editor that the channel still has, as one that lost its access. */
const unnamed = new Map< string, number >();
export function nameTabs( tabs: string[] ) {
	const seen = Array.from( roomOf( open )?.awareness.getStates().values() ?? [] ).flatMap( ( { editorState } ) => editorState?.spacepress?.tab ?? [] );
	for ( const tab of seen ) unnamed.set( tab, tab === TAB || tabs.includes( tab ) ? 0 : ( unnamed.get( tab ) ?? 0 ) + 1 );
	notify();
}

/** Pages that this person may not edit any more. This tab has missed changes to them, so only opening one again brings it back. */
const refused = new Set< string >();
/** Pages that WordPress's own requests carry, and not a host's sockets. */
const polled = new Set< string >();
export const isRefused = ( key: string ) => refused.has( key );
export function refuse( key: string ) {
	if ( refused.has( key ) ) return;
	refused.add( key );
	// A socket would go on bringing what others type until its ticket ends.
	if ( ! polled.has( key ) ) rooms.get( key )?.leave();
	notify();
}

type Polled = { room: string; client_id: number; after: number; awareness: unknown };
type Answer = { rooms: { room: string; end_cursor: number; awareness: Record< string, unknown >; updates: unknown[]; should_compact: boolean; total_updates: number }[] };
type Refusal = { data?: { status?: number; rooms?: string[] } } | null;
const pageIn = ( room: string ) => /^postType\/(page):(\d+)$/.exec( room )?.slice( 1 ).join( '/' );

// WordPress's own channel looks at the first page that was opened alone. Without company there it keeps the
// typing on every other page to itself, and when that page is refused it stops for all of them.
apiFetch.use( ( options, next ) => {
	const asked = options.path?.startsWith( '/wp-sync/v1/updates' ) ? ( options.data as { rooms?: Polled[] } | undefined )?.rooms : undefined;
	if ( ! asked ) return next( options );
	for ( const { room } of asked ) { const key = pageIn( room ); if ( key ) polled.add( key ); }
	const allowed = ( { room }: Polled ) => ! refused.has( pageIn( room ) ?? '' );
	const send = async ( rooms: Polled[] ): Promise< Answer > => {
		if ( ! rooms.length ) return { rooms: [] };
		try {
			return await next( { ...options, data: { rooms } } ) as Answer;
		} catch ( error ) {
			const { status, rooms: denied } = ( error as Refusal )?.data ?? {};
			const keys = ( denied ?? rooms.map( ( { room } ) => room ) ).map( pageIn );
			if ( status !== 403 || ! keys.some( Boolean ) ) throw error;
			for ( const key of keys ) if ( key ) refuse( key );
			if ( ! keys.every( Boolean ) ) throw error;
			return send( rooms.filter( allowed ) );
		}
	};
	return ( async () => {
		const answer = await send( asked.filter( allowed ) );
		const company = answer.rooms.some( ( { room, awareness } ) => pageIn( room ) && Object.keys( awareness ).length > 1 );
		return { ...answer, rooms: asked.map( ( { room, client_id: client, after, awareness } ) => {
			const found = answer.rooms.find( ( each ) => each.room === room ) ?? { room, end_cursor: after, awareness: { [ client ]: awareness }, updates: [], should_compact: false, total_updates: 0 };
			// An entry that says nothing counts, and is nobody.
			return company && Object.keys( found.awareness ).length < 2 ? { ...found, awareness: { ...found.awareness, 0: null } } : found;
		} ) };
	} )();
} );

/** Everyone else with this page open in front of them. */
export function othersIn( key: string | null, me: number | undefined ) {
	const room = roomOf( key );
	if ( ! room ) return [];
	return Array.from( room.awareness.getStates() ).flatMap( ( [ client, state ] ) => {
		const info = state.collaboratorInfo;
		const shared = state.editorState?.spacepress;
		return client === room.awareness.clientID || ! info?.name || shared?.away || ( shared && ( unnamed.get( shared.tab ) ?? 0 ) > 1 ) || ( info.id !== null && info.id === me ) ? [] : [ { client, info, shared, selection: state.editorState?.selection } ];
	} );
}
