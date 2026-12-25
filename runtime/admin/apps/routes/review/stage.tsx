import { useCallback, useEffect, useRef, useState } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { Button, Notice, Spinner } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';
import { useParams } from '@wordpress/route';
import { Page, errorMessage } from '@spacepress-admin/admin-toolkit';
import './style.scss';

type Item = { id: number; title: string; shared: boolean; link: string | null; stale: boolean; changes: { before: string | null; after: string | null }[] | null };
type Review = { id: number; title: string; state: 'ready' | 'published' | 'closed'; author: string; createdAt: string; outdated: boolean; items: Item[] };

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
	const path = '/spacepress-admin/v1/reviews/' + encodeURIComponent( id );
	const [ review, setReview ] = useState< Review >();
	const [ link, setLink ] = useState< string >();
	const [ error, setError ] = useState( '' );
	const [ busy, setBusy ] = useState( false );
	/** An action was sent, and what it did has not been read since. */
	const [ unconfirmed, setUnconfirmed ] = useState( false );
	const live = useRef( true );
	const load = useCallback( async () => {
		const found = await apiFetch< Review >( { path } );
		if ( ! live.current ) return;
		if ( String( found.id ) !== id ) throw new Error( __( 'This review could not be opened. Try again.', 'spacepress-admin' ) );
		setReview( found );
		setUnconfirmed( false );
		setLink( ( shown ) => shown ?? found.items.find( ( item ) => item.link )?.link ?? undefined );
	}, [ path, id ] );
	const read = useCallback( async () => {
		setBusy( true );
		try {
			await load();
			if ( live.current ) setError( '' );
		} catch ( reason ) {
			if ( live.current ) setError( errorMessage( reason, __( 'This review could not be opened. Try again.', 'spacepress-admin' ) ) );
		}
		if ( live.current ) setBusy( false );
	}, [ load ] );
	useEffect( () => {
		live.current = true;
		void read();
		return () => { live.current = false; };
	}, [ read ] );

	async function act( action: 'publish' | 'close' ) {
		if ( busy || unconfirmed || review?.state !== 'ready' || String( review.id ) !== id ) return;
		setBusy( true );
		setError( '' );
		setUnconfirmed( true );
		let refusal = '';
		try {
			await apiFetch( { path: `${ path }/${ action }`, method: 'POST' } );
		} catch ( reason ) {
			refusal = errorMessage( reason, __( 'No answer came back.', 'spacepress-admin' ) );
		}
		// An answer can also get lost after the work is done. Only the server knows.
		await load().catch( () => {} );
		if ( ! live.current ) return;
		setError( refusal );
		setBusy( false );
	}

	const blocked = review?.items.some( ( { stale } ) => stale ) || review?.outdated;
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
					<ul>
						{ review.items.map( ( item ) => (
							<li key={ item.id }>
								<Button variant="link" disabled={ ! item.link } aria-current={ item.link === link ? 'page' : undefined } onClick={ () => item.link && setLink( item.link ) }>{ item.title }</Button>
								{ item.shared && <p>{ __( 'Shared content. It changes on every page that shows it.', 'spacepress-admin' ) }</p> }
								{ item.stale && <p className="spacepress-review__stale">{ __( 'Saved by someone since. Open the page and share this change again.', 'spacepress-admin' ) }</p> }
								{ item.changes?.map( ( { before, after }, index ) => <p key={ index }>{ before && <del>{ before }</del> } { after && <ins>{ after }</ins> }</p> ) }
								{ item.changes?.length === 0 && <p>{ __( 'The layout changed. The text is the same.', 'spacepress-admin' ) }</p> }
							</li>
						) ) }
					</ul>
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
