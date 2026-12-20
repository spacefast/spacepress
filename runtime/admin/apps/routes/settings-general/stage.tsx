import type { Form as FormType } from '@spacepress-admin/dataviews';
import { Page } from '@spacepress-admin/admin-toolkit';
import { __ } from '@wordpress/i18n';
import Form from '../settings-reading/components/form';

const form: FormType = {
	layout: { type: 'regular', labelPosition: 'top' },
	fields: [ 'title', 'description', 'language' ],
};

function SettingsGeneral() {
	return (
		<Page title={ __( 'General settings', 'spacepress-admin' ) }>
			<Form form={ form } />
		</Page>
	);
}

export default SettingsGeneral;
