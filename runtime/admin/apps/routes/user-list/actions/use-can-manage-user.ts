import type { User } from '@wordpress/core-data';
import { store as coreStore } from '@wordpress/core-data';
import { useSelect } from '@wordpress/data';
import { useCallback } from '@wordpress/element';
import type { ExtendedUser } from '../../user/types';
import { isSpaceMember } from '../../user/utils';

/**
 * Whether the viewer may change another user's account: never their own, never
 * a Space member (synced from its host), and only with permission to create users.
 *
 * @return A check for one user.
 */
export function useCanManageUser() {
	const { currentUser, canCreateUsers } = useSelect( ( select ) => {
		const { getCurrentUser, canUser } = select( coreStore );
		return {
			currentUser: getCurrentUser(),
			canCreateUsers: canUser( 'create', {
				kind: 'root',
				name: 'user',
			} ),
		};
	}, [] );

	return useCallback(
		( item: User ) =>
			item.id !== currentUser.id &&
			! isSpaceMember( item as ExtendedUser ) &&
			Boolean( canCreateUsers ),
		[ currentUser, canCreateUsers ]
	);
}
