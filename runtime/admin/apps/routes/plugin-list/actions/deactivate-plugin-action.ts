import type { Plugin } from '@wordpress/core-data';
import { __, _n, sprintf } from '@wordpress/i18n';
import { close } from '@wordpress/icons';
import type { Action } from '@spacepress-admin/dataviews';
import usePluginService from '../hooks/use-plugin-service';
import { bulkPluginAction } from './helpers/bulk-runner';

export const useDeactivatePluginAction = (): Action< Plugin > => {
	const { editPlugin, canUser } = usePluginService();

	return bulkPluginAction( {
		id: 'deactivate-plugin',
		label: __( 'Deactivate', 'spacepress-admin' ),
		isPrimary: true,
		icon: close,
		isEligible: ( plugin: Plugin ) =>
			canUser( 'update', plugin ) &&
			plugin.status === 'active' &&
			! plugin.network_only,
		run: ( plugin, opts ) => editPlugin( plugin, 'deactivate', opts ),
		messages: {
			succeeded: ( count ) =>
				sprintf(
					// translators: %d is the number of plugins deactivated.
					_n(
						'%d plugin deactivated.',
						'%d plugins deactivated.',
						count,
						'spacepress-admin'
					),
					count
				),
			failed: ( count ) =>
				sprintf(
					// translators: %d is the number of plugins that failed to deactivate.
					_n(
						'%d plugin failed to deactivate.',
						'%d plugins failed to deactivate.',
						count,
						'spacepress-admin'
					),
					count
				),
		},
	} );
};
