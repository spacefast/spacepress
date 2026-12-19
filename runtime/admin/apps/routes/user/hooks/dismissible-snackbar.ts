import { Icon } from '@wordpress/ui';
import { createElement } from '@wordpress/element';
import { check, close } from '@wordpress/icons';

const iconStyle = { position: 'relative', top: '2px' } as const;

/**
 * Options for a success snackbar with a check icon and a close button.
 *
 * @param id           Notice id.
 * @param removeNotice The notices store's `removeNotice`.
 */
export function dismissibleSnackbar(
	id: string,
	removeNotice: ( id: string ) => unknown
) {
	return {
		type: 'snackbar' as const,
		id,
		icon: createElement( Icon, {
			icon: check,
			size: 24,
			fill: 'white',
			style: iconStyle,
		} ),
		actions: [
			{
				label: createElement( Icon, {
					icon: close,
					size: 16,
					fill: 'white',
					style: iconStyle,
				} ),
				onClick: () => removeNotice( id ),
			},
		],
	};
}
