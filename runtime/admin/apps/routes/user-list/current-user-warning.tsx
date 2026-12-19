import { __, sprintf } from '@wordpress/i18n';
import { privateApis as componentsPrivateApis } from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { unlock } from '@spacepress-admin/admin-toolkit';
import { useSearch } from '@wordpress/route';

const { Badge } = unlock( componentsPrivateApis );

/** Shown in the role update form when the selection includes the current user. */
export function CurrentUserWarning() {
	const searchParams = useSearch( { from: '/users/list/$slug' } );
	const userIds = searchParams.userIds;

	const currentUser = useSelect(
		( select ) => select( coreStore ).getCurrentUser(),
		[]
	);

	const isCurrentUserSelected =
		currentUser?.id && userIds?.includes( currentUser.id );

	if ( ! isCurrentUserSelected ) {
		return null;
	}

	return (
		<Badge intent="info">
			{ sprintf(
				/* translators: %1$s is the username */
				__(
					"This action won't apply to your own account (%1$s).",
					'spacepress-admin'
				),
				currentUser.slug
			) }
		</Badge>
	);
}
