import {
	Button,
	Notice,
	__experimentalSpacer as Spacer,
} from '@wordpress/components';
import type { User } from '@wordpress/core-data';
import type { Form, Field } from '@spacepress-admin/dataviews';
import { DataForm } from '@spacepress-admin/dataviews';
import { useUserForm } from '../user/hooks';

export default function UserForm( {
	userId,
	form,
}: {
	userId: number;
	form: Form;
} ) {
	const {
		data,
		isDirty,
		isSaving,
		errorMessage,
		saveButtonLabel,
		fields,
		handleOnChange,
		handleSubmit,
	} = useUserForm( userId );

	if ( ! fields ) {
		return null;
	}

	return (
		<form onSubmit={ handleSubmit }>
			<DataForm
				data={ data }
				fields={ fields as Field< User | undefined >[] }
				form={ form }
				onChange={ handleOnChange }
			/>

			<Spacer marginTop={ 4 } />

			{ errorMessage && (
				<>
					<Notice status="error" isDismissible={ false }>
						{ errorMessage }
					</Notice>
					<Spacer marginTop={ 4 } />
				</>
			) }

			<Button
				variant="primary"
				type="submit"
				disabled={ ! isDirty || isSaving }
			>
				{ saveButtonLabel }
			</Button>
		</form>
	);
}
