import { useViewConfig } from '@spacepress-admin/views';
import { useTrackedModal } from '@spacepress-admin/telemetry';
import type { Action, RenderModalProps } from '@spacepress-admin/dataviews';
import type { User } from '@wordpress/core-data';
import { useCallback, useEffect, useMemo, useRef } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { trash } from '@wordpress/icons';
import { DeleteUserModalContent } from '../../user/components/delete-user-modal';
import { isStoreOwner } from '../../user/utils';
import { useCanManageUser } from './use-can-manage-user';

const DeleteUsersModalWrapper = ( {
	items,
	closeModal,
	onActionPerformed,
}: RenderModalProps< User > ) => {
	const modal = useTrackedModal( 'delete_user' );
	const handledCloseRef = useRef( false );

	const closeFromContent = useCallback( () => {
		handledCloseRef.current = true;
		closeModal?.();
	}, [ closeModal ] );

	useEffect(
		() => () => {
			if ( ! handledCloseRef.current ) {
				modal.trackClose( 'unknown' );
			}
		},
		[ modal ]
	);

	return (
		<DeleteUserModalContent
			users={ items }
			modal={ modal }
			onClose={ closeFromContent }
			onSuccess={ () => {
				if ( onActionPerformed ) {
					onActionPerformed( items );
				}
			} }
		/>
	);
};

export const useDeleteUserAction = (): Action< User > | null => {
	const canManageUser = useCanManageUser();

	const { actions } = useViewConfig( 'root', 'user' );
	const isEnabled = actions.includes( 'delete' );

	return useMemo( () => {
		// Don't show if disabled
		if ( ! isEnabled ) {
			return null;
		}

		return {
			id: 'delete-user',
			label: __( 'Delete', 'spacepress-admin' ),
			isDestructive: true,
			isPrimary: false,
			icon: trash,
			supportsBulk: true,
			modalHeader: ( items: User[] ) =>
				items.length === 1
					? __( 'Delete user?', 'spacepress-admin' )
					: __( 'Delete users?', 'spacepress-admin' ),
			RenderModal: DeleteUsersModalWrapper,
			// Cannot delete yourself, the store owner, or without proper permissions
			isEligible: ( item: User ) =>
				canManageUser( item ) && ! isStoreOwner( item ),
		};
	}, [ canManageUser, isEnabled ] );
};
