/**
 * Internal dependencies
 */
import type { Action } from './private-actions';
import type { State } from './types';

const DEFAULT_STATE: State = {
	isCreatingInvite: false,
	createInviteError: null,
	isDeletingInvites: false,
	deleteInvitesError: null,
};

/**
 * Reducer for managing user invite state.
 *
 * @param state  Current state.
 * @param action Dispatched action.
 * @return New state.
 */
export default function reducer(
	state: State = DEFAULT_STATE,
	action: Action
): State {
	switch ( action.type ) {
		case 'RECEIVE_CREATE_INVITE_START':
			return {
				...state,
				isCreatingInvite: true,
				createInviteError: null,
			};

		case 'RECEIVE_CREATE_INVITE_SUCCESS':
		// A user-initiated reset (e.g., when the user edits the form after an
		// error) leaves the same state as a success.
		case 'RESET_CREATE_INVITE':
			return {
				...state,
				isCreatingInvite: false,
				createInviteError: null,
			};

		case 'RECEIVE_CREATE_INVITE_ERROR':
			return {
				...state,
				isCreatingInvite: false,
				createInviteError: action.error,
			};

		case 'RECEIVE_DELETE_INVITES_START':
			return {
				...state,
				isDeletingInvites: true,
				deleteInvitesError: null,
			};

		case 'RECEIVE_DELETE_INVITES_SUCCESS':
			return {
				...state,
				isDeletingInvites: false,
				deleteInvitesError: null,
			};

		case 'RECEIVE_DELETE_INVITES_ERROR':
			return {
				...state,
				isDeletingInvites: false,
				deleteInvitesError: action.error,
			};

		default:
			return state;
	}
}
