/**
 * Internal dependencies
 */
import type { State } from './types';

/**
 * Returns whether an invite is currently being created.
 *
 * @param state Current state.
 * @return True if creating an invite.
 */
export function isCreatingInvite( state: State ): boolean {
	return state.isCreatingInvite;
}

/**
 * Returns the error message from the last invite creation attempt.
 *
 * @param state Current state.
 * @return Error message or null.
 */
export function getCreateInviteError( state: State ): string | null {
	return state.createInviteError;
}

/**
 * Returns whether invites are currently being deleted.
 *
 * @param state Current state.
 * @return True if deleting invites.
 */
export function isDeletingInvites( state: State ): boolean {
	return state.isDeletingInvites;
}
