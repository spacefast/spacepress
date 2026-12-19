import type { Plugin } from '@wordpress/core-data';
import { __, _n, sprintf } from '@wordpress/i18n';
import { linkOff } from '@wordpress/icons';
import type { Action } from '@spacepress-admin/dataviews';
import usePluginService from '../hooks/use-plugin-service';
import { bulkPluginAction } from './helpers/bulk-runner';

export const useDisableAutoUpdatesPluginAction = (): Action< Plugin > => {
	const { editPlugin, canUser } = usePluginService();

	return bulkPluginAction( {
		id: 'disable-auto-updates-plugin',
		label: __( 'Disable auto-updates', 'spacepress-admin' ),
		isPrimary: false,
		icon: linkOff,
		isEligible: ( plugin: Plugin ) =>
			canUser( 'update', plugin ) &&
			! plugin.network_only &&
			plugin.auto_update,
		run: ( plugin, opts ) => editPlugin( plugin, 'disableAutoUpdates', opts ),
		messages: {
			succeeded: ( count ) =>
				sprintf(
					// translators: %d is the number of plugins disabled.
					_n(
						'Disabled auto-updates on %d plugin.',
						'Disabled auto-updates on %d plugins.',
						count,
						'spacepress-admin'
					),
					count
				),
			failed: ( count ) =>
				sprintf(
					// translators: %d is the number of plugins that failed to disable auto-updates.
					_n(
						'%d plugin failed to disable auto-updates.',
						'%d plugins failed to disable auto-updates.',
						count,
						'spacepress-admin'
					),
					count
				),
		},
	} );
};
