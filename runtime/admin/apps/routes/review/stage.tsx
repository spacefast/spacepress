import { useState } from 'react';
import { Button, Notice, Spinner } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';
import { useParams } from '@wordpress/route';
import { Page, ReviewItems, useReview, type Review } from '@spacepress-admin/admin-toolkit';
import './style.scss';

const STATES = { ready: '', published: __( 'Published', 'spacepress-admin' ), closed: __( 'Closed without publishing', 'spacepress-admin' ) };

function frameUrl( link: string, id: number ) {
	const url = new URL( link, window.location.origin );
	url.searchParams.set( 'sp_review', String( id ) );
	url.searchParams.set( 'na_site_preview', '1' );
	return url.href;
}

/** The pages with the review's text. Links stay inside the review. No script or form runs. */
function Preview( { review, link, open }: { review: Review; link: string; open: ( link: string ) => void } ) {
	function connect( frame: HTMLIFrameElement ) {
		frame.contentDocument?.addEventListener( 'click', ( event ) => {
			const href = ( event.target as Element ).closest( 'a[href]' )?.getAttribute( 'href' );
			if ( ! href || href.startsWith( '#' ) ) return;
			event.preventDefault();
			if ( ! URL.canParse( href, link ) ) return;
			const url = new URL( href, link );
			if ( url.origin === window.location.origin ) open( url.href );
		}, true );
	}
	return <iframe key={ link } src={ frameUrl( link, review.id ) } sandbox="allow-same-origin" title={ __( 'Preview', 'spacepress-admin' ) } onLoad={ ( event ) => connect( event.currentTarget ) } />;
}

/** One review. Another ID is another component, so nothing of this one is left on the screen. */
export function ReviewScreen( { id }: { id: string } ) {
	const { review, error, busy, unconfirmed, blocked, read, act } = useReview( id );
	const [ chosen, setLink ] = useState< string >();
	const link = chosen ?? review?.items.find( ( item ) => item.link )?.link ?? undefined;
	const actions = review?.state === 'ready' && ! unconfirmed && (
		<>
			<Button size="compact" variant="tertiary" disabled={ busy } onClick={ () => void act( 'close' ) }>{ __( 'Close without publishing', 'spacepress-admin' ) }</Button>
			<Button size="compact" variant="primary" disabled={ busy || blocked } onClick={ () => void act( 'publish' ) }>{ __( 'Publish all changes', 'spacepress-admin' ) }</Button>
		</>
	);
	return (
		<Page title={ review?.title ?? __( 'Review', 'spacepress-admin' ) } actions={ actions }
			subTitle={ review && [ unconfirmed ? '' : STATES[ review.state ], sprintf( /* translators: 1: name, 2: date. */ __( 'Shared by %1$s, %2$s', 'spacepress-admin' ), review.author, new Date( review.createdAt ).toLocaleString() ) ].filter( Boolean ).join( '. ' ) }>
			{ error && <Notice status="error" isDismissible={ false }
				actions={ review || busy ? [] : [ { label: __( 'Try again', 'spacepress-admin' ), onClick: () => void read() } ] }>{ error }</Notice> }
			{ unconfirmed && ! busy && (
				<Notice status="warning" isDismissible={ false } actions={ [ { label: __( 'Check again', 'spacepress-admin' ), onClick: () => void read() } ] }>
					{ __( 'It is not known yet whether these changes are published. Check again before doing anything else.', 'spacepress-admin' ) }
				</Notice>
			) }
			{ review?.state === 'ready' && review.outdated && <Notice status="warning" isDismissible={ false }>{ __( 'A new version of this Space went live after this was shared. Open the pages and share the changes again.', 'spacepress-admin' ) }</Notice> }
			{ busy && <Spinner /> }
			{ review && (
				<div className="spacepress-review">
					<ReviewItems items={ review.items } current={ link } open={ setLink } />
					{ link && review.state === 'ready' && ! unconfirmed && <Preview review={ review } link={ link } open={ setLink } /> }
				</div>
			) }
		</Page>
	);
}

export default function Stage() {
	const { id } = useParams( { from: '/reviews/$id' } ) as { id: string };
	return <ReviewScreen key={ id } id={ id } />;
}
