import { useEffect, useRef, useState } from 'react';
import { Button } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';
import { desktop, mobile } from '@wordpress/icons';
import { PageFrame } from './pages-canvas';
import { pageAddress } from './page-switcher';
import type { PageSwitcher } from './use-page-switcher';
import { snapshotOf, type Page } from './workspace';

/**
 * The site with the edits nobody has saved. Links go to the pages of the switcher. Nothing else in it
 * works: the frame runs no script and sends no form.
 */
export function PagePreview( { switcher, exit }: { switcher: PageSwitcher; exit: () => void } ) {
	const { pages, key, unsaved, find } = switcher;
	const [ page, setPage ] = useState( () => pages.find( ( candidate ) => candidate.key === key ) );
	const [ phone, setPhone ] = useState( false );
	const [ message, setMessage ] = useState( '' );
	const back = useRef< HTMLButtonElement >( null );
	useEffect( () => back.current?.focus(), [] );
	const leave = useRef( exit );
	leave.current = exit;

	async function follow( link: Element, from: Page ) {
		const href = link.getAttribute( 'href' );
		if ( ! href || href.startsWith( '#' ) || ! URL.canParse( href, new URL( from.link, window.location.origin ) ) ) return;
		const url = new URL( href, new URL( from.link, window.location.origin ) );
		const next = url.origin === window.location.origin ? await find( url.pathname ) : undefined;
		if ( next ) {
			setMessage( '' );
			setPage( next );
		} else {
			setMessage( sprintf( /* translators: %s: link address. */ __( 'Links to %s open only on the live site.', 'spacepress-admin' ),
				url.origin === window.location.origin ? url.pathname : url.host || url.href ) );
		}
	}

	function connect( frame: HTMLIFrameElement ) {
		const doc = frame.contentDocument;
		if ( ! doc || ! page ) return;
		doc.addEventListener( 'click', ( event ) => {
			const link = ( event.target as Element ).closest( 'a[href], area[href]' );
			if ( ! link ) return;
			if ( link.getAttribute( 'href' )?.startsWith( '#' ) ) return;
			event.preventDefault();
			void follow( link, page );
		}, true );
		doc.addEventListener( 'auxclick', ( event ) => event.preventDefault(), true );
		doc.addEventListener( 'keydown', escape );
	}
	function escape( event: KeyboardEvent ) {
		if ( event.key === 'Escape' && ! event.defaultPrevented ) leave.current();
	}
	useEffect( () => {
		document.addEventListener( 'keydown', escape );
		return () => document.removeEventListener( 'keydown', escape );
	}, [] );

	return (
		<section className="spacepress-page-preview" aria-label={ __( 'Preview', 'spacepress-admin' ) }>
			<header>
				<Button ref={ back } variant="primary" size="compact" onClick={ exit }>{ __( 'Back to editing', 'spacepress-admin' ) }</Button>
				{ page && <p><strong>{ page.title }</strong> <span>{ pageAddress( page ) }</span></p> }
				<div role="group" aria-label={ __( 'Screen size', 'spacepress-admin' ) }>
					<Button size="compact" icon={ desktop } label={ __( 'Desktop', 'spacepress-admin' ) } isPressed={ ! phone } onClick={ () => setPhone( false ) } />
					<Button size="compact" icon={ mobile } label={ __( 'Phone', 'spacepress-admin' ) } isPressed={ phone } onClick={ () => setPhone( true ) } />
				</div>
			</header>
			<p role="status" hidden={ ! message }>{ message }</p>
			{ page && <PageFrame key={ page.key } page={ page } edited={ unsaved.has( page.key ) ? snapshotOf( page.key ) : undefined }
				className={ phone ? 'is-phone' : undefined } onLoad={ connect } /> }
		</section>
	);
}
