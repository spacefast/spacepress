import { useDispatch, useSelect } from '@wordpress/data';
import type { Plugin } from '@wordpress/core-data';
import { store as coreStore } from '@wordpress/core-data';
import { store as noticesStore } from '@wordpress/notices';
import { __, sprintf } from '@wordpress/i18n';
import { useCallback } from '@wordpress/element';
import { errorMessage } from '@spacepress-admin/admin-toolkit';

const noticeConfig = {
	type: 'snackbar' as const,
	id: 'plugin-service-notice',
};

type NoticeOptions = { suppressNotice?: boolean };

type Notices = {
	success: ( p: string ) => string;
	failure: ( p: string, m: string ) => string;
};

/**
 * The record edits the plugin list can make, each with its own notices.
 */
const PLUGIN_EDITS = {
	activate: {
		changes: { status: 'active' },
		success: ( p: string ) =>
			sprintf(
				// translators: %(p)s is the plugin name.
				__( '%(p)s activated.', 'spacepress-admin' ),
				{ p }
			),
		failure: ( p: string, m: string ) =>
			sprintf(
				// translators: %(p)s is the plugin name, %(m)s is the error message from the API.
				__( 'Failed to activate %(p)s: %(m)s', 'spacepress-admin' ),
				{ p, m }
			),
	},
	deactivate: {
		changes: { status: 'inactive' },
		success: ( p: string ) =>
			sprintf(
				// translators: %(p)s is the plugin name.
				__( '%(p)s deactivated.', 'spacepress-admin' ),
				{ p }
			),
		failure: ( p: string, m: string ) =>
			sprintf(
				// translators: %(p)s is the plugin name, %(m)s is the error message from the API.
				__( 'Failed to deactivate %(p)s: %(m)s', 'spacepress-admin' ),
				{ p, m }
			),
	},
	enableAutoUpdates: {
		changes: { auto_update: true },
		success: ( p: string ) =>
			sprintf(
				// translators: %(p)s is the plugin name.
				__( 'Auto-updates enabled on %(p)s.', 'spacepress-admin' ),
				{ p }
			),
		failure: ( p: string, m: string ) =>
			sprintf(
				// translators: %(p)s is the plugin name, %(m)s is the error message from the API.
				__(
					'Failed to enable auto-updates on %(p)s: %(m)s',
					'spacepress-admin'
				),
				{ p, m }
			),
	},
	disableAutoUpdates: {
		changes: { auto_update: false },
		success: ( p: string ) =>
			sprintf(
				// translators: %(p)s is the plugin name.
				__( 'Auto-updates disabled on %(p)s.', 'spacepress-admin' ),
				{ p }
			),
		failure: ( p: string, m: string ) =>
			sprintf(
				// translators: %(p)s is the plugin name, %(m)s is the error message from the API.
				__(
					'Failed to disable auto-updates on %(p)s: %(m)s',
					'spacepress-admin'
				),
				{ p, m }
			),
	},
} satisfies Record<
	string,
	{
		changes: Partial< Plugin >;
		success: ( name: string ) => string;
		failure: ( name: string, message: string ) => string;
	}
>;

export type PluginEdit = keyof typeof PLUGIN_EDITS;

export default function usePluginService() {
	const { saveEntityRecord, deleteEntityRecord } = useDispatch( coreStore );
	const { createSuccessNotice, createErrorNotice } =
		useDispatch( noticesStore );

	const canUserSelect = useSelect(
		( select ) => select( coreStore ).canUser,
		[]
	);

	const canUser = ( action: string, plugin: Plugin ) =>
		Boolean(
			canUserSelect( action, {
				kind: 'root',
				name: 'plugin',
				id: plugin.plugin,
			} )
		);

	/**
	 * Run a request and report it. With `suppressNotice`, no notice is shown and
	 * a failure is rethrown for the caller to report.
	 */
	const run = useCallback(
		async (
			plugin: Plugin,
			opts: NoticeOptions | undefined,
			request: () => Promise< unknown >,
			notices: Notices
		) => {
			try {
				await request();
				if ( ! opts?.suppressNotice ) {
					createSuccessNotice(
						notices.success( plugin.name ),
						noticeConfig
					);
				}
			} catch ( error ) {
				if ( opts?.suppressNotice ) {
					throw error;
				}
				createErrorNotice(
					notices.failure(
						plugin.name,
						errorMessage(
							error,
							__( 'Unknown error occurred', 'spacepress-admin' )
						)
					),
					noticeConfig
				);
			}
		},
		[ createSuccessNotice, createErrorNotice ]
	);

	const deletePlugin = useCallback(
		( plugin: Plugin, opts?: NoticeOptions ) =>
			run(
				plugin,
				opts,
				() =>
					deleteEntityRecord(
						'root',
						'plugin',
						plugin.plugin,
						{},
						{ throwOnError: true }
					),
				{
					success: ( name ) =>
						sprintf(
							// translators: %(name)s is the plugin name.
							__( '%(name)s deleted.', 'spacepress-admin' ),
							{ name }
						),
					failure: ( p, m ) =>
						sprintf(
							// translators: %(p)s is the plugin name, %(m)s is the error message from the API.
							__( 'Failed to delete %(p)s: %(m)s', 'spacepress-admin' ),
							{ p, m }
						),
				}
			),
		[ run, deleteEntityRecord ]
	);

	const editPlugin = useCallback(
		( plugin: Plugin, edit: PluginEdit, opts?: NoticeOptions ) => {
			const { changes, ...notices } = PLUGIN_EDITS[ edit ];
			return run(
				plugin,
				opts,
				() =>
					saveEntityRecord(
						'root',
						'plugin',
						{ ...plugin, ...changes },
						{ throwOnError: true }
					),
				notices
			);
		},
		[ run, saveEntityRecord ]
	);

	const updatePluginVersion = useCallback(
		( plugin: Plugin, opts?: NoticeOptions ) =>
			run(
				plugin,
				opts,
				() =>
					saveEntityRecord(
						'root',
						'plugin',
						{ plugin: plugin.plugin, update: true },
						{ throwOnError: true }
					),
				{
					success: ( name ) =>
						sprintf(
							// translators: %(name)s is the plugin name.
							__(
								'%(name)s updated to the latest version.',
								'spacepress-admin'
							),
							{ name }
						),
					failure: ( p, m ) =>
						sprintf(
							// translators: %(p)s is the plugin name, %(m)s is the error message from the API.
							__( 'Failed to update %(p)s: %(m)s', 'spacepress-admin' ),
							{ p, m }
						),
				}
			),
		[ run, saveEntityRecord ]
	);

	return {
		canUser,
		deletePlugin,
		editPlugin,
		updatePluginVersion,
	};
}
