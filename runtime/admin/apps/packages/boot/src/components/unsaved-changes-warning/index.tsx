import { useEffect } from '@wordpress/element';
import { announceDirty } from '../../embed';
import { useUnsavedChanges } from '../../use-unsaved-changes';

/**
 * Warns the user if there are unsaved changes before leaving the editor.
 * Compatible with Post Editor, Site Editor, and Media Editor.
 *
 * Uses modern beforeunload event handling with preventDefault() as primary method
 * and empty returnValue for legacy browser compatibility.
 */
export default function UnsavedChangesWarning() {
	const { isDirty } = useUnsavedChanges();

	useEffect(() => {
		announceDirty(isDirty);
	}, [isDirty]);

	useEffect(() => {
		// Performance optimization: only attach listener when there are unsaved changes
		if (!isDirty) {
			return;
		}

		/**
		 * Warns the user if there are unsaved changes before leaving the editor.
		 * Modern browsers will show their own generic "Leave site?" dialog.
		 *
		 * @param {BeforeUnloadEvent} event `beforeunload` event.
		 */
		const warnIfUnsavedChanges = (event: BeforeUnloadEvent) => {
			// Modern approach - prevents the default behavior
			event.preventDefault();
			// Legacy browser compatibility (required for Chrome)
			event.returnValue = '';
		};

		window.addEventListener('beforeunload', warnIfUnsavedChanges);

		return () => {
			window.removeEventListener('beforeunload', warnIfUnsavedChanges);
		};
	}, [isDirty]);

	return null;
}
