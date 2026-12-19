import { useNavigate } from '@wordpress/route';
import type { Action } from '@spacepress-admin/dataviews';
import type { Post } from '@wordpress/core-data';
import { __ } from '@wordpress/i18n';
import { pencil } from '@wordpress/icons';
import { NAVIGATION_POST_TYPE } from '../view-utils';

export function useEditNavigationAction(): Action< Post > {
	const navigate = useNavigate();

	return {
		id: 'edit',
		label: __( 'Edit', 'spacepress-admin' ),
		isPrimary: true,
		icon: pencil,
		callback: ( items: Post[] ) => {
			const item = items[ 0 ];
			navigate( {
				to: `/design/navigation/edit/${ item.id }`,
			} );
		},
		isEligible( item: Post ) {
			return (
				item.type === NAVIGATION_POST_TYPE &&
				String( item.status ) !== 'trash'
			);
		},
	};
}
