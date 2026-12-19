import { useEffect, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

/**
 * The label of a form's save button: Save, Saving… while saving, and Saved!
 * after a successful save until the form changes again.
 */
export function saveButtonLabel(
	isSaving: boolean,
	isSuccess: boolean | undefined,
	isDirty: boolean
): string {
	if ( isSaving ) {
		return __( 'Saving…', 'spacepress-admin' );
	}
	if ( isSuccess && ! isDirty ) {
		return __( 'Saved!', 'spacepress-admin' );
	}
	return __( 'Save', 'spacepress-admin' );
}

/**
 * Error and success state for a form that saves edited entity records.
 * `submit` runs a save that resolves to a falsy value on failure, because
 * `saveEditedEntityRecord` does not throw when the REST API errors.
 *
 * @param isDirty Whether the form has unsaved edits; clears the success state.
 */
export default function useSaveStatus( isDirty: boolean ) {
	const [ errorMessage, setErrorMessage ] = useState< string | undefined >();
	const [ isSuccess, setIsSuccess ] = useState< true | undefined >();

	useEffect( () => {
		if ( isDirty ) {
			setIsSuccess( undefined );
		}
	}, [ isDirty ] );

	async function submit( save: () => Promise< unknown >, failure: string ) {
		try {
			if ( ! ( await save() ) ) {
				throw new Error( failure );
			}
		} catch ( error ) {
			if ( error instanceof Error ) {
				setErrorMessage( error.message );
			}
			return;
		}
		setIsSuccess( true );
	}

	return { errorMessage, isSuccess, submit };
}
