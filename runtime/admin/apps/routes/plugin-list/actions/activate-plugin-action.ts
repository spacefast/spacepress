import type { Plugin } from '@wordpress/core-data';
import { __, _n, sprintf } from '@wordpress/i18n';
import { plugins as pluginsIcon } from '@wordpress/icons';
import type { Action } from '@spacepress-admin/dataviews';
import usePluginService from '../hooks/use-plugin-service';
import { bulkPluginAction } from './helpers/bulk-runner';

export const useActivatePluginAction = (): Action< Plugin > => {
	const { editPlugin, canUser } = usePluginService();

	return bulkPluginAction( {
		id: 'activate-plugin',
		label: __( 'Activate', 'spacepress-admin' ),
		isPrimary: true,
		icon: pluginsIcon,
		isEligible: ( plugin: Plugin ) =>
			canUser( 'update', plugin ) &&
			plugin.status === 'inactive' &&
			! plugin.network_only,
		run: ( plugin, opts ) => editPlugin( plugin, 'activate', opts ),
		messages: {
			succeeded: ( count ) =>
				sprintf(
					// translators: %d is the number of plugins activated.
					_n(
						'%d plugin activated.',
						'%d plugins activated.',
						count,
						'spacepress-admin'
					),
					count
				),
			failed: ( count ) =>
				sprintf(
					// translators: %d is the number of plugins that failed to activate.
					_n(
						'%d plugin failed to activate.',
						'%d plugins failed to activate.',
						count,
						'spacepress-admin'
					),
					count
				),
		},
	} );
};
