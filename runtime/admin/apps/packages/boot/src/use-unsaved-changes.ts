import { useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { useEntityValidity } from '@spacepress-admin/admin-toolkit';

/**
 * The leave rules shared by the unsaved-changes prompt and the unload warning:
 * dirty core-data records, a dirty plain document, or invalid edits all count
 * as unsaved changes.
 */
export function useUnsavedChanges() {
	const { isEntityValid, documentChanges } = useEntityValidity();
	const dirtyEntityRecords = useSelect(
		( select ) => select( coreStore ).__experimentalGetDirtyEntityRecords(),
		[]
	);
	const isValid = isEntityValid && ( documentChanges?.valid ?? true );
	const isDirty =
		dirtyEntityRecords.length > 0 ||
		Boolean( documentChanges?.dirty ) ||
		! isValid;
	return { isValid, isDirty, documentChanges, dirtyEntityRecords };
}
