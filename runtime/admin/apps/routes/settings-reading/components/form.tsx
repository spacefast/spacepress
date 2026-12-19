import { Button } from '@wordpress/ui';
import { saveButtonLabel, useSaveStatus } from '@spacepress-admin/admin-toolkit';
import type { Form } from '@spacepress-admin/dataviews';
import { DataForm } from '@spacepress-admin/dataviews';
import { useDispatch, useSelect } from '@wordpress/data';
import { store as coreStore, type Settings } from '@wordpress/core-data';
import { Notice } from '@wordpress/components';
import { fields } from './fields';

export default function Form( { form }: { form: Form } ) {
	const { data, isDirty, isSaving } = useSelect(
		( select ) => ( {
			data: select( coreStore ).getEditedEntityRecord(
				'root',
				'site'
			) as Settings | undefined,
			isSaving: select( coreStore ).isSavingEntityRecord(
				'root',
				'site'
			),
			isDirty:
				Object.keys(
					select( coreStore ).getEntityRecordEdits(
						'root',
						'site'
					) ?? {}
				).length > 0,
		} ),
		[]
	);
	const { saveEditedEntityRecord, editEntityRecord } =
		useDispatch( coreStore );
	const { errorMessage, isSuccess, submit } = useSaveStatus( isDirty );
	if ( ! data ) {
		return null;
	}
	async function onSubmit( event: React.FormEvent< HTMLFormElement > ) {
		event.preventDefault();
		await submit(
			() => saveEditedEntityRecord( 'root', 'site' ),
			'Failed to save settings'
		);
	}
	return (
		<form onSubmit={ onSubmit }>
			<DataForm
				data={ data }
				fields={ fields }
				form={ form }
				onChange={ ( value ) => {
					editEntityRecord( 'root', 'site', undefined, value );
				} }
			/>
			<br />
			{ errorMessage && (
				<>
					<Notice status="error" isDismissible={ false }>
						{ errorMessage }
					</Notice>
					<br />
				</>
			) }
			<Button type="submit" disabled={ ! isDirty }>
				{ saveButtonLabel( isSaving, isSuccess, isDirty ) }
			</Button>
		</form>
	);
}
