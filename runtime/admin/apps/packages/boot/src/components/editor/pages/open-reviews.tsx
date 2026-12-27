import { useEffect, useState } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { MenuGroup, MenuItem } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { useNavigate } from '@wordpress/route';

type OpenReview = { id: number; title: string; author: string; pages: number };

/** Changes that someone shared and nobody has published or closed. Read each time the menu opens. */
export function OpenReviews( { close }: { close: () => void } ) {
	const navigate = useNavigate();
	const [ reviews, setReviews ] = useState< OpenReview[] >( [] );
	useEffect( () => {
		const controller = new AbortController();
		apiFetch< OpenReview[] >( { path: '/spacepress-admin/v1/reviews', signal: controller.signal } ).then(
			( found ) => { if ( Array.isArray( found ) ) setReviews( found ); },
			// A Space can run a runtime without reviews.
			() => {}
		);
		return () => controller.abort();
	}, [] );
	if ( ! reviews.length ) return null;
	return (
		<MenuGroup label={ __( 'Shared for review', 'spacepress-admin' ) }>
			{ reviews.map( ( { id, title, author } ) => (
				<MenuItem key={ id } info={ author } onClick={ () => { close(); void navigate( { to: '/reviews/' + id } ); } }>{ title }</MenuItem>
			) ) }
		</MenuGroup>
	);
}
