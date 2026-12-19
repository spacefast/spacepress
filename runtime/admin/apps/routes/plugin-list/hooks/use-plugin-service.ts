import { useDispatch, useSelect } from '@wordpress/data';
import type { Plugin } from '@wordpress/core-data';
import {
	store as coreStore,
	store as coreDataStore,
} from '@wordpress/core-data';
import { store as noticesStore } from '@wordpress/notices';
import { __, sprintf } from '@wordpress/i18n';
import { useCallback } from '@wordpress/element';

const noticeConfig = {
	type: 'snackbar' as const,
	id: 'plugin-service-notice',
};

const getErrorText = ( error: unknown ) =>
	error &&
	typeof error === 'object' &&
	'message' in error &&
	typeof error.message === 'string'
		? error.message
		: __( 'Unknown error occurred', 'spacepress-admin' );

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
	const { saveEntityRecord, deleteEntityRecord } =
		useDispatch( coreDataStore );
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

	const deletePlugin = useCallback(
		async ( plugin: Plugin, opts?: { suppressNotice?: boolean } ) => {
			try {
				await deleteEntityRecord(
					'root',
					'plugin',
					plugin.plugin,
					{},
					{ throwOnError: true }
				);

				if ( ! opts?.suppressNotice ) {
					const successMessage = sprintf(
						// translators: %(name)s is the plugin name.
						__( '%(name)s deleted.', 'spacepress-admin' ),
						{ name: plugin.name }
					);
					createSuccessNotice( successMessage, noticeConfig );
				}
			} catch ( error ) {
				if ( opts?.suppressNotice ) {
					throw error;
				}
				const errorMessage = sprintf(
					// translators: %(p)s is the plugin name, %(m)s is the error message from the API.
					__( 'Failed to delete %(p)s: %(m)s', 'spacepress-admin' ),
					{
						p: plugin.name,
						m: getErrorText( error ),
					}
				);
				createErrorNotice( errorMessage, noticeConfig );
			}
		},
		[ deleteEntityRecord, createSuccessNotice, createErrorNotice ]
	);

	const editPlugin = useCallback(
		async (
			plugin: Plugin,
			edit: PluginEdit,
			opts?: { suppressNotice?: boolean }
		) => {
			const { changes, success, failure } = PLUGIN_EDITS[ edit ];
			try {
				await saveEntityRecord(
					'root',
					'plugin',
					{ ...plugin, ...changes },
					{ throwOnError: true }
				);

				if ( ! opts?.suppressNotice ) {
					createSuccessNotice( success( plugin.name ), noticeConfig );
				}
			} catch ( error ) {
				if ( opts?.suppressNotice ) {
					throw error;
				}
				createErrorNotice(
					failure( plugin.name, getErrorText( error ) ),
					noticeConfig
				);
			}
		},
		[ saveEntityRecord, createSuccessNotice, createErrorNotice ]
	);

	const updatePluginVersion = useCallback(
		async ( plugin: Plugin, opts?: { suppressNotice?: boolean } ) => {
			try {
				await saveEntityRecord(
					'root',
					'plugin',
					{ plugin: plugin.plugin, update: true },
					{ throwOnError: true }
				);

				if ( ! opts?.suppressNotice ) {
					const successMessage = sprintf(
						// translators: %(name)s is the plugin name.
						__(
							'%(name)s updated to the latest version.',
							'spacepress-admin'
						),
						{ name: plugin.name }
					);

					createSuccessNotice( successMessage, noticeConfig );
				}
			} catch ( error ) {
				if ( opts?.suppressNotice ) {
					throw error;
				}
				createErrorNotice(
					sprintf(
						// translators: %(p)s is the plugin name, %(m)s is the error message from the API.
						__( 'Failed to update %(p)s: %(m)s', 'spacepress-admin' ),
						{
							p: plugin.name,
							m: getErrorText( error ),
						}
					),
					noticeConfig
				);
			}
		},
		[ saveEntityRecord, createSuccessNotice, createErrorNotice ]
	);

	return {
		canUser,
		deletePlugin,
		editPlugin,
		updatePluginVersion,
	};
}
