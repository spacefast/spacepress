import { useMemo, useState } from '@wordpress/element';
import { useResizeObserver } from '@wordpress/compose';
import { __ } from '@wordpress/i18n';
import {
	DataViews,
	filterSortAndPaginate,
	type Action,
	type Field,
	type View,
} from '@spacepress-admin/dataviews';
import type { Row } from '@spacepress/admin-ui';

export type { Row };

const dateFormatter = new Intl.DateTimeFormat( undefined, {
	dateStyle: 'medium',
	timeStyle: 'short',
} );

function formatTs( value: unknown ): string {
	if ( value === null || value === undefined || value === '' ) {
		return '—';
	}
	const num = typeof value === 'number' ? value : Number( value );
	const date =
		! Number.isNaN( num ) && num > 1_000_000_000
			? new Date( num > 1e12 ? num : num * 1000 )
			: new Date( String( value ) );
	if ( Number.isNaN( date.getTime() ) ) {
		return String( value );
	}
	return dateFormatter.format( date );
}

function addresses( value: unknown ): string {
	if ( typeof value === 'string' ) {
		try {
			value = JSON.parse( value );
		} catch {
			return String( value );
		}
	}
	return Array.isArray( value )
		? value.filter( ( url ) => typeof url === 'string' ).join( ', ' )
		: '';
}

const labels = {
	name: __( 'Name', 'spacepress-admin' ),
	id: __( 'ID', 'spacepress-admin' ),
	origins: __( 'Allowed origins', 'spacepress-admin' ),
	redirects: __( 'Callback URLs', 'spacepress-admin' ),
	enabled: __( 'Status', 'spacepress-admin' ),
	label: __( 'Session', 'spacepress-admin' ),
	wp_user_id: __( 'User ID', 'spacepress-admin' ),
	created_at: __( 'Created', 'spacepress-admin' ),
	expires_at: __( 'Expires', 'spacepress-admin' ),
	revoked_at: __( 'Revoked', 'spacepress-admin' ),
	type: __( 'Event', 'spacepress-admin' ),
};

type Column = keyof typeof labels;

const columns = {
	organizations: [ 'name', 'id', 'created_at' ],
	applications: [ 'name', 'id', 'origins', 'enabled', 'redirects' ],
	sessions: [ 'label', 'wp_user_id', 'created_at', 'expires_at', 'revoked_at' ],
	'security-events': [ 'type', 'wp_user_id', 'created_at' ],
} satisfies Record< string, Column[] >;

function display( item: Row, key: Column ): string {
	const value = item[ key ];
	switch ( key ) {
		case 'name':
			return String( item.name ?? item.display_name ?? item.id );
		case 'origins':
			return addresses( value ) || String( item.origin ?? '' );
		case 'redirects':
			return addresses( value );
		case 'enabled':
			return Number( value ) === 1 ? __( 'Enabled', 'spacepress-admin' ) : __( 'Disabled', 'spacepress-admin' );
		case 'label':
			return String( value || String( item.id ).slice( 0, 12 ) );
		case 'wp_user_id':
			return Number( value ) ? '#' + String( value ) : '';
		case 'created_at':
		case 'expires_at':
		case 'revoked_at':
			return formatTs( value );
		default:
			return String( value ?? '' );
	}
}

export function IdentityRows( {
	section, rows, actions, loading,
}: {
	section: keyof typeof columns;
	rows: Row[];
	loading: boolean;
	actions?: Action< Row >[];
} ) {
	// The sidebar takes space even on a wide host. Size the layout to its pane.
	const [ narrow, setNarrow ] = useState( false );
	const ref = useResizeObserver( ( entries ) => {
		const width = entries[ 0 ]?.contentRect.width;
		if ( width ) {
			setNarrow( width < 800 );
		}
	} );
	const [ titleField, ...otherFields ] = columns[ section ];
	const [ table, setTable ] = useState< View >( {
		type: 'table', page: 1, perPage: 20, fields: columns[ section ],
		layout: {
			styles: section === 'applications'
				? {
					name: { width: '17%' },
					id: { width: '19%' },
					origins: { width: '20%' },
					enabled: { minWidth: '12ch' },
				}
				: { [ titleField ]: { width: '26%' } },
		},
	} );
	const [ list, setList ] = useState< View >( {
		type: 'list', page: 1, perPage: 20, titleField, fields: otherFields,
	} );
	const view = narrow ? list : table;

	// Changing the layout must not reset a search or hide a column on a different screen.
	function changeView( next: View ) {
		const { page, perPage, search, sort, filters } = next;
		const query = { page, perPage, search, sort, filters };
		if ( next.type === 'list' ) {
			setList( next );
			setTable( ( previous ) => ( { ...previous, ...query } ) );
		} else {
			setTable( next );
			setList( ( previous ) => ( { ...previous, ...query } ) );
		}
	}

	const dates: Column[] = useMemo(
		() => columns[ section ].filter( ( id ) => id.endsWith( '_at' ) ),
		[ section ]
	);
	const fields: Field< Row >[] = useMemo( () => columns[ section ].map( ( id ) => {
		const label = id === 'id' && section === 'applications'
			? __( 'Client ID', 'spacepress-admin' )
			: labels[ id ];
		const isDate = dates.includes( id );
		return {
			id, label, enableGlobalSearch: ! isDate,
			getValue: ( { item } ) => isDate ? Number( item[ id ] ) : display( item, id ),
			render: ( { item } ) => (
				<span className="sp-identity-value">
					{ narrow && id !== titleField && <span className="sp-identity-muted">{ label }{ ' ' }</span> }
					{ display( item, id ) || '—' }
				</span>
			),
		};
	} ), [ section, dates, narrow, titleField ] );
	const { data, paginationInfo } = useMemo( () => {
		// DataViews sorts and searches getValue. Keep the date columns numeric,
		// and search their visible labels without adding a column to the view.
		const queryFields = [ ...fields ];
		if ( view.search && dates.length ) {
			queryFields.push( {
				id: 'localized-dates',
				enableGlobalSearch: true,
				getValue: ( { item } ) => dates.map( ( id ) => display( item, id ) ),
			} );
		}
		return filterSortAndPaginate( rows, view, queryFields );
	}, [ rows, view, fields, dates ] );
	return (
		<div ref={ ref } className="sp-identity-rows">
			<DataViews
				data={ data }
				fields={ fields }
				getItemId={ ( item ) => String( item.id ) }
				view={ view }
				actions={ actions }
				onChangeView={ changeView }
				isLoading={ loading }
				defaultLayouts={ narrow ? { list: {} } : { table: {} } }
				paginationInfo={ paginationInfo }
			/>
		</div>
	);
}
