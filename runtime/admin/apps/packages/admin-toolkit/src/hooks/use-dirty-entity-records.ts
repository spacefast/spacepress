import { store as coreStore } from '@wordpress/core-data';
import { useSelect } from '@wordpress/data';

/** The entity records with unsaved edits, and whether any of them is saving now. */
export default function useDirtyEntityRecords() {
	return useSelect( ( select ) => {
		const { __experimentalGetDirtyEntityRecords, isSavingEntityRecord } =
			select( coreStore );
		const dirtyEntityRecords = __experimentalGetDirtyEntityRecords();
		return {
			dirtyEntityRecords,
			isSaving: dirtyEntityRecords.some( ( record ) =>
				isSavingEntityRecord( record.kind, record.name, record.key )
			),
		};
	}, [] );
}
