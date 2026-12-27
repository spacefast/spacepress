import { useMemo, useCallback, useEffect, useRef } from 'react';
import { useNavigate, privateApis as routePrivateApis } from '@wordpress/route';
import { unlock, useRouter } from '@spacepress-admin/admin-toolkit';
import { switchable } from './pages/use-pages';

const { useCanGoBack } = unlock( routePrivateApis );

type EntityRecord = {
	postType: string;
	postId: string;
};

/**
 * Hook for navigating between entities in the editor with focus mode support.
 *
 * Provides navigation functions that allow users to drill into specific entities
 * (focus mode) while maintaining the ability to return to the original entity
 * they started editing.
 *
 * @param currentEntity The entity currently being edited
 * @param isPreview     Whether the editor is in preview mode.
 *
 * @return Navigation functions
 *
 * @example
 * ```tsx
 * // In original editor for Post #123
 * const { onNavigateToEntityRecord, onNavigateToPreviousEntityRecord } =
 *   useNavigateToEntity({ postType: 'post', postId: '123' });
 *
 * // Navigate to focus mode (Page #456)
 * onNavigateToEntityRecord({ postType: 'page', postId: '456' });
 *
 * // Back button is now available to return to Post #123
 * if (onNavigateToPreviousEntityRecord) {
 *   // User can go back to original entity
 * }
 * ```
 */
export function useNavigateToEntity(
	currentEntity: EntityRecord,
	isPreview: boolean,
	entityEditorPath: ( postType: string, postId: string ) => string
) {
	const navigate = useNavigate();
	const router = useRouter();
	const canGoBack = useCanGoBack();

	// Store the first edited entity as the original entity.
	const originalEditedEntity = useRef< EntityRecord | null >(
		isPreview ? null : currentEntity ?? null
	);
	useEffect( () => {
		if ( isPreview || ! currentEntity ) {
			originalEditedEntity.current = null;
		} else if ( ! originalEditedEntity.current && currentEntity ) {
			originalEditedEntity.current = currentEntity;
		}
	}, [ currentEntity, isPreview ] );

	const onNavigateToEntityRecord = useCallback(
		( params: EntityRecord ) => {
			// Navigate to the new entity
			navigate( {
				to: entityEditorPath(params.postType, params.postId),
			} );
		},
		[ navigate, entityEditorPath ]
	);

	// Show back button only if we can go back AND current entity differs from the
	// original entity, so we've navigated to a focus mode entity. The page
	// switcher opens pages side by side, never one inside another.
	const isFocusModeEntity =
		currentEntity &&
		! switchable( currentEntity.postType ) &&
		originalEditedEntity.current &&
		( currentEntity.postType !== originalEditedEntity.current.postType ||
			currentEntity.postId !== originalEditedEntity.current.postId );
	const canGoBackToOriginalEntity = canGoBack && isFocusModeEntity;

	return useMemo( () => {
		return {
			onNavigateToEntityRecord,
			onNavigateToPreviousEntityRecord: canGoBackToOriginalEntity
				? router.history.back
				: undefined,
		};
	}, [
		onNavigateToEntityRecord,
		canGoBackToOriginalEntity,
		router.history.back,
	] );
}
