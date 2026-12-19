import type { Plugin } from '@wordpress/core-data';
import { __, _n, sprintf } from '@wordpress/i18n';
import { update } from '@wordpress/icons';
import type { Action } from '@spacepress-admin/dataviews';
import usePluginService from '../hooks/use-plugin-service';
import { bulkPluginAction } from './helpers/bulk-runner';

export const useUpdatePluginAction = (): Action< Plugin > => {
	const { updatePluginVersion, canUser } = usePluginService();

	return bulkPluginAction( {
		id: 'update-plugin',
		label: __( 'Update', 'spacepress-admin' ),
		isPrimary: false,
		icon: update,
		isEligible: ( plugin: Plugin ) =>
			canUser( 'update', plugin ) &&
			plugin.update_available &&
			! plugin.network_only,
		run: ( plugin, opts ) => updatePluginVersion( plugin, opts ),
		messages: {
			succeeded: ( count ) =>
				sprintf(
					// translators: %d is the number of plugins updated.
					_n(
						'%d plugin updated.',
						'%d plugins updated.',
						count,
						'spacepress-admin'
					),
					count
				),
			failed: ( count ) =>
				sprintf(
					// translators: %d is the number of plugins that failed to update.
					_n(
						'%d plugin failed to update.',
						'%d plugins failed to update.',
						count,
						'spacepress-admin'
					),
					count
				),
		},
	} );
};
