import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import type { PageSwitcher } from '../pages/use-page-switcher';
import type { Page } from '../pages/workspace';
import { PageFrame, type PageCopy } from './page-frame';
import { placeAt, topOf, type Place } from './place';

/**
 * The site with everything that visitors do not see yet. Links go to the other pages. Nothing else in it
 * works: the frame runs no script and sends no form.
 */
export function Preview( { switcher, start, from, phone, copyOf, exit, shown }: {
	switcher: PageSwitcher;
	start: Page;
	/** The part of that page that was being edited. */
	from: Place | null;
	phone: boolean;
	copyOf: ( page: Page ) => PageCopy;
	/** Goes back to what was being edited before. */
	exit: () => void;
	/** Tells which page is shown, and which part of it. */
	shown: MutableRefObject< ( () => { page: Page; place: Place | null } ) | null >;
} ) {
	const [ page, setPage ] = useState( start );
	const [ message, setMessage ] = useState( '' );
	const leave = useRef( exit );
	leave.current = exit;
	const region = useRef< HTMLElement >( null );
	const place = useRef( from );
	useEffect( () => {
		shown.current = () => {
			const doc = region.current?.querySelector( 'iframe' )?.contentDocument;
			return { page, place: doc?.defaultView && doc.readyState === 'complete' ? placeAt( doc, doc.defaultView.scrollY ) : null };
		};
	}, [ shown, page ] );
	useEffect( () => region.current?.focus( { preventScroll: true } ), [] );

	async function follow( link: Element, from: Page ) {
		const href = link.getAttribute( 'href' );
		const base = new URL( from.link, window.location.origin );
		if ( ! href || ! URL.canParse( href, base ) ) return;
		const url = new URL( href, base );
		const next = url.origin === window.location.origin ? await switcher.find( url.pathname ) : undefined;
		if ( next ) {
			setMessage( '' );
			place.current = null;
			setPage( next );
		} else {
			setMessage( sprintf( /* translators: %s: link address. */ __( 'Links to %s open only on the live site.', 'spacepress-admin' ),
				url.origin === window.location.origin ? url.pathname : url.host || url.href ) );
		}
	}

	function escape( event: KeyboardEvent ) {
		if ( event.key === 'Escape' && ! event.defaultPrevented ) leave.current();
	}
	useEffect( () => {
		document.addEventListener( 'keydown', escape );
		return () => document.removeEventListener( 'keydown', escape );
	}, [] );

	const now = useRef( page );
	now.current = page;
	const connected = useRef( new WeakSet< Document >() );
	/** Before the frame has loaded all of it, a link in it is there to click already. */
	function connect( doc: Document | null | undefined ) {
		if ( ! doc || connected.current.has( doc ) ) return;
		connected.current.add( doc );
		doc.addEventListener( 'click', ( event ) => {
			const link = ( event.target as Element ).closest( 'a[href], area[href]' );
			if ( ! link || link.getAttribute( 'href' )?.startsWith( '#' ) ) return;
			event.preventDefault();
			void follow( link, now.current );
		}, true );
		doc.addEventListener( 'auxclick', ( event ) => event.preventDefault(), true );
		doc.addEventListener( 'keydown', escape );
	}
	useEffect( () => {
		let turn = requestAnimationFrame( function look() {
			const doc = region.current?.querySelector( 'iframe' )?.contentDocument;
			connect( doc );
			if ( ! doc || doc.URL === 'about:blank' || doc.readyState !== 'complete' ) turn = requestAnimationFrame( look );
		} );
		return () => cancelAnimationFrame( turn );
	}, [ page ] );

	return (
		<section ref={ region } tabIndex={ -1 } className="studio-preview" data-phone={ phone || undefined } aria-label={ __( 'Preview', 'spacepress-admin' ) }>
			<PageFrame key={ page.key } page={ page } copy={ copyOf( page ) } onLoad={ ( { contentDocument: doc } ) => {
				connect( doc );
				if ( doc && place.current ) doc.defaultView?.scrollTo( 0, topOf( doc, place.current ) );
			} } />
			<p role="status" hidden={ ! message }>{ message }</p>
		</section>
	);
}
