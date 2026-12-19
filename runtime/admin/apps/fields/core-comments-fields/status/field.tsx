import type { Field } from '@spacepress-admin/dataviews';
import type { Comment } from '@wordpress/core-data';
import { Badge } from '@wordpress/ui';
import { SelectControl } from '@spacepress-admin/design-system';
import { __ } from '@wordpress/i18n';

const EDITABLE_STATUSES = new Set( [ 'approved', 'hold', 'spam' ] );

function isValidStatus( value: string ) {
	return EDITABLE_STATUSES.has( value );
}

const getStatusConfig = (
	status: string
): { intent: 'none' | 'low'; label: string } => {
	const labels: Record< string, string > = {
		approved: __( 'Approved', 'spacepress-admin' ),
		hold: __( 'Unapproved', 'spacepress-admin' ),
		spam: __( 'Spam', 'spacepress-admin' ),
		trash: __( 'Trash', 'spacepress-admin' ),
	};
	return {
		intent: status === 'hold' ? 'low' : 'none',
		label: Object.hasOwn( labels, status )
			? labels[ status ]
			: __( 'Unknown', 'spacepress-admin' ),
	};
};

export const fieldExtensions: Partial< Field< Comment > > = {
	render: ( { item } ) => {
		const config = getStatusConfig( item.status );

		return <Badge intent={ config.intent }>{ config.label }</Badge>;
	},
	Edit: ( { data, field, onChange } ) => {
		return (
			<SelectControl
				label={ field.label }
				value={ data.status }
				items={
					field.elements?.filter(
						( element ) =>
							typeof element.value === 'string' &&
							isValidStatus( element.value )
					) || []
				}
				onValueChange={ ( value ) => {
					if ( value && isValidStatus( value ) ) {
						onChange( {
							// @ts-expect-error - The WP REST API returns the
							// status as 'approved' but the `Comment` type
							// expects 'approve'.
							status: value,
						} );
					}
				} }
			/>
		);
	},
};
