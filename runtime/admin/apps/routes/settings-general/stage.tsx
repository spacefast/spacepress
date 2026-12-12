import type { Form as FormType } from '@spacepress-admin/dataviews';
import { Page } from '@spacepress-admin/admin-toolkit';
import { __ } from '@wordpress/i18n';
import { canPreviewHome } from '../design-styles/home-preview';
import PreviewButton from '../settings-reading/components/preview-button';
import Form from '../settings-reading/components/form';

const form: FormType = {
	layout: { type: 'regular', labelPosition: 'top' },
	fields: [ 'title', 'description', 'language' ],
};

function SettingsGeneral() {
	return (
		<Page
			title={ __( 'General settings', 'spacepress-admin' ) }
			actions={ canPreviewHome() && <PreviewButton path="/settings/general" /> }
		>
			<Form form={ form } />
		</Page>
	);
}

export default SettingsGeneral;
