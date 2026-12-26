import { useEffect, useRef, type CSSProperties } from 'react';
import { __ } from '@wordpress/i18n';
import { renderStill, type Page } from '../pages/workspace';

export function UnsavedDot() {
	return <span className="spacepress-unsaved-dot" role="img" aria-label={ __( 'Unsaved changes', 'spacepress-admin' ) } />;
}

/** What a page looks like: a copy of the canvas it was edited on, a saved version, or what visitors see. */
export type PageCopy = { html: string } | { version: number } | null;

/** The page's own address for a frame, or undefined while it has none. */
function frameUrl( page: Page, copy: PageCopy ) {
	const url = new URL( page.link, window.location.origin );
	if ( url.origin !== window.location.origin ) return undefined;
	url.searchParams.set( 'na_site_preview', '1' );
	if ( page.path === null ) url.searchParams.set( 'preview', 'true' );
	if ( copy && 'version' in copy ) url.searchParams.set( 'sp_review', String( copy.version ) );
	return url.href;
}

// A browser-rendered block may arrive as just props and a slot. Use the same
// static render as block save, without enabling scripts or mounting an app.
function drawBlocks( doc: Document ) {
	const names = new Map( Object.entries( window.spContentBlocks ?? {} ).map( ( [ name, spec ] ) => [ spec.reactIsland, name ] ) );
	for ( const node of doc.querySelectorAll< HTMLElement >( '[data-sp-react-island][data-sp-props]:not([data-sp-ssr])' ) ) {
		const name = names.get( node.dataset.spReactIsland );
		if ( ! name || ! node.isConnected ) continue;
		const slot = node.querySelector( ':scope > sp-slot' );
		if ( Array.from( node.childNodes ).some( ( child ) => child !== slot && ( child.nodeType === Node.ELEMENT_NODE || child.textContent?.trim() ) ) ) continue;
		let props: unknown;
		try {
			props = JSON.parse( node.dataset.spProps ?? '' );
		} catch {
			continue;
		}
		const output = renderStill( doc, name, props, !! slot );
		if ( ! output ) continue;
		if ( slot ) {
			const target = output.querySelector( 'sp-slot[data-sp-children]' );
			if ( ! target && ( slot.childElementCount || slot.textContent?.trim() ) ) continue;
			target?.replaceWith( slot );
		}
		node.replaceChildren( output );
		node.setAttribute( 'data-sp-ssr', '1' );
	}
}

/** No script runs in it. */
export function PageFrame( { page, copy, editorBody, onLoad, ...props }: {
	page: Page;
	copy: PageCopy;
	editorBody?: HTMLElement | null;
	onLoad?: ( frame: HTMLIFrameElement ) => void;
	style?: CSSProperties;
	className?: string;
	inert?: 'true';
	'aria-hidden'?: boolean;
} ) {
	const edited = copy && 'html' in copy;
	const frameRef = useRef< HTMLIFrameElement >( null );
	// The route may choose a theme from request metadata. Its board already has
	// the resolved document classes, even when the editor uses a shared layout.
	useEffect( () => {
		const frame = frameRef.current;
		if ( ! frame || ! editorBody ) return;
		const root = editorBody.ownerDocument.documentElement;
		let added: string[] = [];
		const sync = () => {
			const doc = frame.contentDocument;
			if ( ! doc?.body?.classList.contains( 'spacepress-app' ) ) return;
			root.classList.remove( ...added );
			added = Array.from( doc.documentElement.classList ).filter( ( name ) => ! root.classList.contains( name ) );
			root.classList.add( ...added );
		};
		sync();
		frame.addEventListener( 'load', sync );
		return () => {
			frame.removeEventListener( 'load', sync );
			root.classList.remove( ...added );
		};
	}, [ editorBody, page.saved, edited, copy && 'version' in copy ? copy.version : null ] );
	useEffect( () => {
		if ( edited ) return;
		// An adapter may arrive after the preview has finished loading.
		const ready = () => {
			const doc = frameRef.current?.contentDocument;
			if ( doc?.readyState === 'complete' ) drawBlocks( doc );
		};
		window.addEventListener( 'sp:react-block-ready', ready );
		return () => window.removeEventListener( 'sp:react-block-ready', ready );
	}, [ edited ] );
	return (
		<iframe { ...props } ref={ frameRef } key={ edited ? 'edited' : `${ page.saved }/${ copy ? copy.version : '' }` } title={ page.title } sandbox="allow-same-origin"
			{ ...( edited ? { srcDoc: copy.html } : { src: frameUrl( page, copy ) } ) }
			onLoad={ ( event ) => {
				const frame = event.currentTarget;
				if ( ! edited && frame.contentDocument ) drawBlocks( frame.contentDocument );
				onLoad?.( frame );
			} } />
	);
}
