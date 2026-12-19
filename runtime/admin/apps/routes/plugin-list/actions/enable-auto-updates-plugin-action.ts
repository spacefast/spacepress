import type { Plugin } from '@wordpress/core-data';
import { __, _n, sprintf } from '@wordpress/i18n';
import { backup } from '@wordpress/icons';
import type { Action } from '@spacepress-admin/dataviews';
import usePluginService from '../hooks/use-plugin-service';
import { bulkPluginAction } from './helpers/bulk-runner';

export const useEnableAutoUpdatesPluginAction = (): Action< Plugin > => {
	const { editPlugin, canUser } = usePluginService();

	return bulkPluginAction( {
		id: 'enable-auto-updates-plugin',
		label: __( 'Enable auto-updates', 'spacepress-admin' ),
		isPrimary: false,
		icon: backup,
		isEligible: ( plugin: Plugin ) =>
			canUser( 'update', plugin ) &&
			! plugin.network_only &&
			! plugin.auto_update,
		run: ( plugin, opts ) => editPlugin( plugin, 'enableAutoUpdates', opts ),
		messages: {
			succeeded: ( count ) =>
				sprintf(
					// translators: %d is the number of plugins enabled.
					_n(
						'Enabled auto-updates on %d plugin.',
						'Enabled auto-updates on %d plugins.',
						count,
						'spacepress-admin'
					),
					count
				),
			failed: ( count ) =>
				sprintf(
					// translators: %d is the number of plugins that failed to enable auto-updates.
					_n(
						'%d plugin failed to enable auto-updates.',
						'%d plugins failed to enable auto-updates.',
						count,
						'spacepress-admin'
					),
					count
				),
		},
	} );
};
