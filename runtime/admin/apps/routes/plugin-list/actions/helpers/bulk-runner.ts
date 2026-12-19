import type { Plugin } from '@wordpress/core-data';
import { dispatch } from '@wordpress/data';
import { store as noticesStore } from '@wordpress/notices';
import type { Action } from '@spacepress-admin/dataviews';

export type BulkMessages = {
	succeeded: ( count: number ) => string;
	failed: ( count: number ) => string;
};

/**
 * Runs an async worker over items one by one. When more than one item is
 * processed, the worker is asked to suppress its own notices and a single
 * summary snackbar is shown instead.
 *
 * @param items    Items to process sequentially.
 * @param worker   Async worker invoked once per item, in order.
 * @param messages Builders for the succeeded and failed parts of the summary.
 */
export async function bulkAction< T >(
	items: T[],
	worker: (
		item: T,
		opts: { suppressNotice: boolean }
	) => Promise< unknown >,
	messages: BulkMessages
): Promise< void > {
	const suppressNotice = items.length > 1;
	let fulfilled = 0;
	let rejected = 0;

	for ( const item of items ) {
		try {
			await worker( item, { suppressNotice } );
			fulfilled++;
		} catch {
			rejected++;
		}
	}

	if ( ! suppressNotice ) {
		return;
	}
	try {
		const message = [
			fulfilled > 0 && messages.succeeded( fulfilled ),
			rejected > 0 && messages.failed( rejected ),
		]
			.filter( Boolean )
			.join( ' ' );
		if ( message ) {
			// Fire-and-forget: notice creation shouldn't block the bulk flow.
			void dispatch( noticesStore ).createSuccessNotice( message, {
				type: 'snackbar',
			} );
		}
	} catch {
		// Ignore notice failures to avoid interrupting action flow.
	}
}

/**
 * Builds a bulk-capable plugin action that runs `run` over the eligible
 * selection and summarizes the outcome with `messages`.
 *
 * @param config            Action configuration.
 * @param config.isEligible Which plugins the action applies to.
 * @param config.run        Per-plugin worker.
 * @param config.messages   Summary builders for multi-plugin runs.
 */
export function bulkPluginAction( {
	isEligible,
	run,
	messages,
	...action
}: Pick< Action< Plugin >, 'id' | 'label' | 'icon' | 'isPrimary' > & {
	isEligible: ( plugin: Plugin ) => boolean;
	run: (
		plugin: Plugin,
		opts: { suppressNotice: boolean }
	) => Promise< unknown >;
	messages: BulkMessages;
} ): Action< Plugin > {
	return {
		...action,
		callback: async ( plugins: Plugin[] ) => {
			await bulkAction( plugins.filter( isEligible ), run, messages );
		},
		isEligible,
		supportsBulk: true,
	};
}
