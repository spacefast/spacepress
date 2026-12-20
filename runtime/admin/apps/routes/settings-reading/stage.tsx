import { Page } from '@spacepress-admin/admin-toolkit';
import type { Form as FormType } from '@spacepress-admin/dataviews';
import { __ } from '@wordpress/i18n';
import { canPreviewHome } from '../settings-general/home-preview';
import PreviewButton from './components/preview-button';
import Form from './components/form';

const form: FormType = {
	layout: {
		type: 'regular',
		labelPosition: 'top',
	},
	fields: [ 'show_on_front', 'page_on_front', 'page_for_posts' ],
};

function SettingsReading() {
	return (
		<Page
			title={ __( 'Reading settings', 'spacepress-admin' ) }
			actions={ canPreviewHome() && <PreviewButton path="/settings/reading" /> }
		>
			<Form form={ form } />
		</Page>
	);
}

export default SettingsReading;
