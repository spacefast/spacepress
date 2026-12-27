import { useCallback, useEffect, useRef, useState } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { Button } from '@wordpress/components';
import { __, _n, sprintf } from '@wordpress/i18n';
import { errorMessage } from '../../utils/error-message';
import './style.scss';

export type ReviewItem = {
	id: number;
	title: string;
	shared: boolean;
	/** Other pages that show the same shared text, as far as this person may know. */
	where: { pages: string[]; more: boolean } | null;
	link: string | null;
	stale: boolean;
	changes: { before: string | null; after: string | null }[];
	/** How many changes the list leaves out. */
	more: number;
	/** Open notes of editors on it. */
	notes?: number;
	/** Only where notes are attached differs. */
	marks?: boolean;
};
export type Review = { id: number; title: string; state: 'ready' | 'published' | 'closed'; author: string; createdAt: string; outdated: boolean; items: ReviewItem[] };

/** One review as the server has it now. Nothing is said about an action until its result has been read. */
export function useReview( id: string ) {
	const path = '/spacepress-admin/v1/reviews/' + encodeURIComponent( id );
	const [ review, setReview ] = useState< Review >();
	const [ error, setError ] = useState( '' );
	const [ busy, setBusy ] = useState( false );
	/** An action was sent, and what it did has not been read since. */
	const [ unconfirmed, setUnconfirmed ] = useState( false );
	const live = useRef( true );
	const acting = useRef( false );
	const load = useCallback( async () => {
		const found = await apiFetch< Review >( { path } );
		if ( ! live.current ) return;
		if ( String( found.id ) !== id ) throw new Error( __( 'This review could not be opened. Try again.', 'spacepress-admin' ) );
		setReview( found );
		setUnconfirmed( false );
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

	async function act( action: 'publish' | 'close', send: () => Promise< unknown > = () => apiFetch( { path: `${ path }/${ action }`, method: 'POST' } ) ) {
		// The second click of a double-click comes before the button is drawn disabled.
		if ( acting.current || busy || unconfirmed || review?.state !== 'ready' || String( review.id ) !== id ) return;
		acting.current = true;
		setBusy( true );
		setError( '' );
		setUnconfirmed( true );
		let refusal = '';
		try {
			await send();
		} catch ( reason ) {
			refusal = errorMessage( reason, __( 'No answer came back.', 'spacepress-admin' ) );
		}
		// An answer can also get lost after the work is done. Only the server knows.
		await load().catch( () => {} );
		acting.current = false;
		if ( ! live.current ) return;
		setError( refusal );
		setBusy( false );
	}

	return { review, error, busy, unconfirmed, read, act, blocked: !! review && ( review.outdated || review.items.some( ( { stale } ) => stale ) ) };
}

/** Every page and shared text that a review changes. `open` shows one of them. */
export function ReviewItems( { items, open, current, busy }: { items: ReviewItem[]; open?: ( link: string ) => void; current?: string; busy?: boolean } ) {
	return (
		<ul className="spacepress-review-items">
			{ items.map( ( { id, title, link, shared, where, stale, changes, more, marks } ) => (
				<li key={ id }>
					{ open && link ? <Button variant="link" disabled={ busy } aria-current={ link === current ? 'page' : undefined } onClick={ () => open( link ) }>{ title }</Button> : <strong>{ title }</strong> }
					{ shared && <p className="spacepress-review-items__shared">{ __( 'Shared content. It changes on every page that shows it.', 'spacepress-admin' ) }
						{ where && where.pages.length > 0 && ' ' + sprintf( where.more ? /* translators: %s: page addresses. */ __( 'Also on %s and more.', 'spacepress-admin' ) : /* translators: %s: page addresses. */ __( 'Also on %s.', 'spacepress-admin' ), where.pages.join( ', ' ) ) }</p> }
					{ stale && <p className="spacepress-review-items__stale">{ __( 'Saved by someone since. Open the page and make this change again.', 'spacepress-admin' ) }</p> }
					{ changes.map( ( { before, after }, index ) => <p key={ index }>{ before && <del>{ before }</del> } { after && <ins>{ after }</ins> }</p> ) }
					{ more > 0 && <p className="spacepress-review-items__more">{ sprintf( /* translators: %d: number of changes. */ _n( '%d more change is not listed. Look at the page to see it.', '%d more changes are not listed. Look at the page to see them.', more, 'spacepress-admin' ), more ) }</p> }
					{ changes.length === 0 && <p>{ marks ? __( 'Only where notes are attached changes. Visitors see no difference.', 'spacepress-admin' ) : __( 'The layout changes. The text is the same.', 'spacepress-admin' ) }</p> }
				</li>
			) ) }
		</ul>
	);
}
