import { resolveSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { settingsCanvas } from '../settings-reading/canvas';

export const route = {
	loader: async () => {
		await resolveSelect( coreStore ).getEntityRecord( 'root', 'site' );
	},
	canvas: settingsCanvas,
};
