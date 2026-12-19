import { store as userDataStore } from '@spacepress-admin/user-data';
import { __, _n, sprintf } from '@wordpress/i18n';
import { select as wpSelect, useDispatch, useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { store as noticesStore } from '@wordpress/notices';
import { useCallback, useRef, useState } from '@wordpress/element';
import type { User } from '@wordpress/core-data';
import { isInviteUser, getUserDisplayName } from '../utils';
import type { ExtendedUser } from '../types';
import { dismissibleSnackbar } from './dismissible-snackbar';

/**
 * The message of a rejected deletion: the reason itself when it is a string,
 * then its `message`, then its `data.message` (a REST error body).
 *
 * @param reason        The rejection reason.
 * @param fallback      Message when none of those is set.
 * @param acceptStrings Whether a string reason is its own message.
 */
function rejectionMessage(
	reason: unknown,
	fallback: string,
	acceptStrings = true
): string {
	if ( typeof reason === 'string' ) {
		return acceptStrings ? reason : fallback;
	}
	const error = reason as
		| { message?: string; data?: { message?: string } }
		| null
		| undefined;
	return error?.message || error?.data?.message || fallback;
}

interface DeleteUserOptions {
	onSuccess?: () => void;
	onError?: ( error: Error ) => void;
	excludeUserIds?: number[];
}

/**
 * Hook to handle user deletion logic.
 * Supports both single and bulk deletion of regular users and invite users.
 *
 * @param options - Configuration options for the delete hook
 * @return Object containing deleteUsers function and isBusy state
 *
 * @example
 * // Delete single user
 * const { deleteUsers, isBusy } = useDeleteUser();
 * deleteUsers(user);
 *
 * // Delete multiple users
 * deleteUsers([user1, user2, user3]);
 */
export function useDeleteUser( options: DeleteUserOptions = {} ) {
	const [ isDeletingRegularUsers, setIsDeletingRegularUsers ] =
		useState( false );
	const { createSuccessNotice, createErrorNotice, removeNotice } =
		useDispatch( noticesStore );
	const { deleteEntityRecord } = useDispatch( coreStore );
	const { deleteInvites } = useDispatch( userDataStore );

	// Read invite deletion state from the store.
	// TODO: Module-level select() is used instead of the callback parameter
	// because a @wordpress/data version mismatch prevents proper type
	// resolution. Remove when versions are aligned.
	const isDeletingInvites = useSelect(
		() => wpSelect( userDataStore ).isDeletingInvites(),
		[]
	);

	// Composite: busy if either regular users or invites are being deleted
	const isBusy = isDeletingRegularUsers || isDeletingInvites;

	// Get author users for post reassignment. Keyed on the ids, not the
	// array, so a caller's new array with the same ids does not rerun it.
	const exclude = options.excludeUserIds?.join( ',' );
	// Callers pass new callbacks on every render; read the latest ones when a
	// deletion settles instead of rebuilding deleteUsers.
	const callbacksRef = useRef( options );
	callbacksRef.current = options;
	const authorUsers = useSelect(
		( select ) =>
			select( coreStore ).getUsers(
				exclude ? { who: 'authors', exclude } : { who: 'authors' }
			),
		[ exclude ]
	);
	const reassignToUserId = authorUsers?.[ 0 ]?.id;

	const deleteUsers = useCallback(
		async ( users: User | User[] ) => {
			// Normalize to array
			const usersArray = Array.isArray( users ) ? users : [ users ];

			// Separate invite users from regular users
			const inviteUsers = usersArray.filter( ( user: User ) =>
				isInviteUser( user )
			);
			const regularUsers = usersArray.filter(
				( user: User ) => ! isInviteUser( user )
			);

			if ( regularUsers.length > 0 ) {
				setIsDeletingRegularUsers( true );
			}

			try {
				const promises: Promise< unknown >[] = regularUsers.map(
					( user: User ) =>
						deleteEntityRecord(
							'root',
							'user',
							user.id.toString(),
							{
								reassign: reassignToUserId,
								force: true,
							},
							{ throwOnError: true }
						)
				);

				// Delete invite users via user data store
				if ( inviteUsers.length > 0 ) {
					const inviteKeys = inviteUsers
						.map( ( user: ExtendedUser ) => user.invite_key )
						.filter( ( key ): key is string => Boolean( key ) );

					if ( inviteKeys.length > 0 ) {
						promises.push( deleteInvites( inviteKeys ) );
					}
				}

				const rejected = ( await Promise.allSettled( promises ) ).filter(
					( result ): result is PromiseRejectedResult =>
						result.status === 'rejected'
				);

				if ( rejected.length === 0 ) {
					const successMessage =
						usersArray.length === 1
							? sprintf(
									/* translators: %s: user name or email */
									__( '%s deleted.', 'spacepress-admin' ),
									getUserDisplayName( usersArray[ 0 ] )
							  )
							: sprintf(
									/* translators: %d: The number of users. */
									_n(
										'%d user deleted.',
										'%d users deleted.',
										usersArray.length,
										'spacepress-admin'
									),
									usersArray.length
							  );

					void createSuccessNotice(
						successMessage,
						dismissibleSnackbar(
							'delete-user-success-notice',
							removeNotice
						)
					);
					callbacksRef.current.onSuccess?.();
					return;
				}

				const firstReason: unknown = rejected[ 0 ].reason;
				void createErrorNotice(
					rejectionMessage(
						firstReason,
						__( 'Unknown error', 'spacepress-admin' )
					),
					{ type: 'snackbar' }
				);
				callbacksRef.current.onError?.(
					firstReason instanceof Error
						? firstReason
						: new Error(
								rejectionMessage(
									firstReason,
									__(
										'Some users failed to delete',
										'spacepress-admin'
									),
									false
								)
						  )
				);
			} finally {
				if ( regularUsers.length > 0 ) {
					setIsDeletingRegularUsers( false );
				}
			}
		},
		[
			createSuccessNotice,
			createErrorNotice,
			deleteEntityRecord,
			deleteInvites,
			reassignToUserId,
			removeNotice,
		]
	);

	return {
		deleteUsers,
		isBusy,
	};
}
