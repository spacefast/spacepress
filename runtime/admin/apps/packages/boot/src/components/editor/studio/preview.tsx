import { useEffect, useRef, useState } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import type { PageSwitcher } from '../pages/use-page-switcher';
import type { Page } from '../pages/workspace';
import { PageFrame, type PageCopy } from './page-frame';

/**
 * The site with everything that visitors do not see yet. Links go to the other pages. Nothing else in it
 * works: the frame runs no script and sends no form.
 */
export function Preview( { switcher, start, phone, copyOf, exit }: {
	switcher: PageSwitcher;
	start: Page;
	phone: boolean;
	copyOf: ( page: Page ) => PageCopy;
	exit: () => void;
} ) {
	const [ page, setPage ] = useState( start );
	const [ message, setMessage ] = useState( '' );
	const leave = useRef( exit );
	leave.current = exit;
	const region = useRef< HTMLElement >( null );
	useEffect( () => region.current?.focus( { preventScroll: true } ), [] );

	async function follow( link: Element, from: Page ) {
		const href = link.getAttribute( 'href' );
		const base = new URL( from.link, window.location.origin );
		if ( ! href || ! URL.canParse( href, base ) ) return;
		const url = new URL( href, base );
		const next = url.origin === window.location.origin ? await switcher.find( url.pathname ) : undefined;
		if ( next ) {
			setMessage( '' );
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

	function connect( frame: HTMLIFrameElement ) {
		const doc = frame.contentDocument;
		if ( ! doc ) return;
		doc.addEventListener( 'click', ( event ) => {
			const link = ( event.target as Element ).closest( 'a[href], area[href]' );
			if ( ! link || link.getAttribute( 'href' )?.startsWith( '#' ) ) return;
			event.preventDefault();
			void follow( link, page );
		}, true );
		doc.addEventListener( 'auxclick', ( event ) => event.preventDefault(), true );
		doc.addEventListener( 'keydown', escape );
	}

	return (
		<section ref={ region } tabIndex={ -1 } className="studio-preview" data-phone={ phone || undefined } aria-label={ __( 'Preview', 'spacepress-admin' ) }>
			<PageFrame key={ page.key } page={ page } copy={ copyOf( page ) } onLoad={ connect } />
			<p role="status" hidden={ ! message }>{ message }</p>
		</section>
	);
}
