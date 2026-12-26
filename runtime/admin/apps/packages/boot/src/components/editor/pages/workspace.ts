import { useSyncExternalStore } from 'react';
import type { Place } from '../studio/place';

/** A document the page switcher can open. A React page has no post until someone opens it. */
export type Page = {
	key: string;
	postType: string;
	id: string | null;
	title: string;
	/** The page's address without the site's own path, and null while it has none. */
	path: string | null;
	link: string;
	status: string;
	/** Changes when the saved page does. */
	saved: string;
};

/** A record with edits, and what they were when last looked at. */
export type EditedRecord = { name: string; id: number | string };
/** `base` names the saved copy that its edits were made to. */
export type SeenRecord = { record: EditedRecord; edits: Record< string, unknown >; saved: unknown; base?: string };

export type OpenPage = { postType: string; postId: string };

export const pageKey = ( postType: string, id: string | number ) => `${ postType }/${ id }`;

// Gutenberg remounts when the editor moves between a WordPress page and a React page,
// so what belongs to the session lives outside the components.
type Session = { canvas: boolean };
let session: Session = { canvas: false };
const listeners = new Set< () => void >();

function subscribe( listener: () => void ) {
	listeners.add( listener );
	return () => listeners.delete( listener );
}

export function useSession() {
	return useSyncExternalStore( subscribe, () => session );
}

export function updateSession( next: Partial< Session > ) {
	session = { ...session, ...next };
	for ( const notify of listeners ) notify();
}

// Pages opened from the switcher share core-data's edits and its undo history, and the
// save panel lists them together. Moving between them is not leaving.
const routes = new Set< string >();
const beforeSwitch = new Set< () => void >();

export function joinWorkspace( ...pathnames: string[] ) {
	for ( const pathname of pathnames ) routes.add( pathname );
}

/** Whether the switcher has opened another page, so the previous history entry is a page too. */
export const inPages = () => routes.size > 1;

export const inWorkspace = ( pathname: string ) => routes.has( pathname );

/** Whether a navigation, Back and Forward too, keeps the edits in the same editor. */
export function isPageSwitch( current: string, next: string ) {
	if ( ! routes.has( current ) || ! routes.has( next ) ) return false;
	for ( const tell of beforeSwitch ) tell();
	return true;
}

/** Runs while the page being left is still on the canvas. */
export function onPageSwitch( callback: () => void ) {
	beforeSwitch.add( callback );
	return () => { beforeSwitch.delete( callback ); };
}

let saveAll: ( () => Promise< boolean > ) | undefined;

/** How the open editor saves everything at once, when that is not by saving each record. */
export const saverOf = () => saveAll;

export function onSaveAll( callback: () => Promise< boolean > ) {
	saveAll = callback;
	return () => {
		if ( saveAll === callback ) saveAll = undefined;
	};
}

/** Every record edited in this session, also after it was saved: Undo can still reach it. */
export const seenRecords = new Map< string, SeenRecord >();

/** Where someone was on a page: what stood at the top, and the selected block by its position and name. */
export type Visit = { place: Place; block?: { path: number[]; name: string; text?: { key: string; start: number; end: number } } };
export const visits = new Map< string, Visit >();

export function leaveWorkspace() {
	visits.clear();
	routes.clear();
	seenRecords.clear();
	snapshots.clear();
	updateSession( { canvas: false } );
}

/** The canvas of each page with pending edits, as it was when the editor moved on. */
const snapshots = new Map< string, { html: string; edits: unknown } >();

export const snapshotOf = ( key: string ) => snapshots.get( key )?.html;

/** The canvas is still loading. An earlier copy is right only while the edits are the ones it shows. */
export function keepSnapshot( key: string, edits: unknown ) {
	if ( snapshots.get( key )?.edits !== edits ) snapshots.delete( key );
}

// Selection and the editor's own controls are not part of the page.
const CONTROLS = 'script, style[data-studio], .block-list-appender, .block-editor-block-list__insertion-point, .components-placeholder, .components-spinner, [data-rich-text-placeholder], .collaborators-overlay-full';
const STATES = [ 'is-selected', 'has-child-selected', 'is-highlighted', 'is-hovered', 'is-focused', 'is-typing', 'is-collaborator-selected' ];

/** Use the component's save renderer for a still image, without running visitor scripts. */
export function renderStill( doc: Document, name: string, props: unknown, children: boolean ) {
	const draw = window.spReactBlocks?.[ name ]?.renderHtml;
	if ( ! draw || ! props || typeof props !== 'object' || Array.isArray( props ) ) return;
	const template = doc.createElement( 'template' );
	try {
		template.innerHTML = draw( { ...props }, children );
	} catch {
		// Browser-only components keep their existing content.
		return;
	}
	for ( const script of template.content.querySelectorAll( 'script' ) ) script.remove();
	if ( template.content.childElementCount || template.content.textContent?.trim() ) return template.content;
}

/** A copy without scripts. Read the current attributes before discarding editor controls. */
export function takeSnapshot( key: string, body: HTMLElement, edits: unknown, attributesOf: ( clientId: string ) => Record< string, unknown > | null ) {
	const doc = body.ownerDocument;
	const root = doc.documentElement.cloneNode( true ) as HTMLElement;
	// A sheet that is turned off is turned off in this document only. The copy would use it again.
	const sheetsOf = ( node: ParentNode ) => Array.from( node.querySelectorAll< HTMLLinkElement | HTMLStyleElement >( 'link[rel="stylesheet"], style' ) );
	const copies = sheetsOf( root );
	sheetsOf( doc ).forEach( ( { sheet }, index ) => { if ( sheet?.disabled ) copies[ index ].remove(); } );
	for ( const node of root.querySelectorAll( CONTROLS ) ) node.remove();
	for ( const name of STATES ) for ( const node of root.querySelectorAll( '.' + name ) ) node.classList.remove( name );
	for ( const node of root.querySelectorAll( '[data-block]' ) ) {
		const attributes = attributesOf( node.getAttribute( 'data-block' ) ?? '' );
		// Do not freeze animations mid-frame. Keep nested blocks in the live copy
		// because their content belongs to the editor, outside the adapter's props.
		const canvas = node.querySelector( ':scope > .sp-react-island-canvas' );
		const name = node.getAttribute( 'data-type' );
		if ( canvas && name && ! canvas.querySelector( 'sp-slot, [data-block]' ) ) {
			const output = renderStill( doc, name, attributes, false );
			if ( output ) canvas.replaceChildren( output );
		}
		const url = typeof attributes?.url === 'string' ? attributes.url : undefined;
		const label = url && node.querySelector( '.wp-block-button__link' );
		if ( ! label ) continue;
		const link = doc.createElement( 'a' );
		for ( const { name, value } of Array.from( label.attributes ) ) link.setAttribute( name, value );
		link.setAttribute( 'href', url );
		link.append( ...Array.from( label.childNodes ) );
		label.replaceWith( link );
	}
	// The words that a note is about are marked for editors only.
	for ( const node of root.querySelectorAll( 'mark.wp-note' ) ) node.replaceWith( ...Array.from( node.childNodes ) );
	for ( const node of root.querySelectorAll( 'a[data-sp-href]' ) ) node.setAttribute( 'href', node.getAttribute( 'data-sp-href' ) ?? '' );
	// The editor names its fields for a screen reader. A visitor hears their text.
	for ( const node of root.querySelectorAll( '[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable]' ) ) {
		for ( const name of [ 'aria-label', 'aria-multiline', 'aria-haspopup', 'aria-readonly' ] ) node.removeAttribute( name );
	}
	for ( const node of root.querySelectorAll( '*' ) ) {
		if ( node.hasAttribute( 'data-sp-edit-record-title' ) ) node.removeAttribute( 'title' );
		for ( const { name } of Array.from( node.attributes ) ) {
			if ( name === 'contenteditable' || name === 'inert' || name === 'data-studio-chosen' || name === 'data-studio-noted' || name === 'draggable' || name === 'tabindex' || name === 'role' && node.getAttribute( name ) === 'textbox' ||
				name === 'data-sp-collection' || name === 'data-sp-record' || name.startsWith( 'data-sp-edit' ) || name.startsWith( 'on' ) ) node.removeAttribute( name );
		}
	}
	root.querySelector( 'body' )?.removeAttribute( 'data-sp-mark-fields' );
	const style = doc.createElement( 'style' );
	style.textContent = '[data-sp-wrapper] { pointer-events: auto !important } body.editor-styles-wrapper::after { content: none !important }';
	root.querySelector( 'head' )?.append( style );
	snapshots.set( key, { html: '<!doctype html>' + root.outerHTML, edits } );
}
