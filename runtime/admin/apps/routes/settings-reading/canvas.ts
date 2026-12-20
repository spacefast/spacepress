import { resolveSelect } from '@wordpress/data';
import { store as preferencesStore } from '@wordpress/preferences';
import { canPreviewHome } from '../settings-general/home-preview';

export async function settingsCanvas() {
	if ( ! canPreviewHome() ) {
		return;
	}
	const showCanvas = await resolveSelect( preferencesStore ).get(
		'core/settings-route',
		'showCanvas'
	);
	if ( showCanvas !== false ) {
		return { isPreview: true, editLink: null };
	}
}
