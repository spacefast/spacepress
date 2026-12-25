import type { CSSProperties } from 'react';
import { __ } from '@wordpress/i18n';
import type { Page } from '../pages/workspace';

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

/** No script runs in it. */
export function PageFrame( { page, copy, onLoad, ...props }: {
	page: Page;
	copy: PageCopy;
	onLoad?: ( frame: HTMLIFrameElement ) => void;
	style?: CSSProperties;
	className?: string;
	inert?: 'true';
	'aria-hidden'?: boolean;
} ) {
	const edited = copy && 'html' in copy;
	return (
		<iframe { ...props } key={ edited ? 'edited' : `${ page.saved }/${ copy ? copy.version : '' }` } title={ page.title } sandbox="allow-same-origin"
			{ ...( edited ? { srcDoc: copy.html } : { src: frameUrl( page, copy ) } ) }
			onLoad={ ( event ) => onLoad?.( event.currentTarget ) } />
	);
}
