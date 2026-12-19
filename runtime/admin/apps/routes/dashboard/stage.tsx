/**
 * External dependencies
 */
import { Dashboard } from '@spacepress-admin/dashboard';
import { useDashboardWidgetTypes } from '@spacepress-admin/widgets';
import { SpacePressAdmin, type AdminDestination, type AdminAction, type AdminHomeLabels } from '@spacepress/admin-ui';
import '@spacepress/admin-ui/styles.css';
import '@spacepress/admin-ui/home.css';
import { useNavigate } from '@wordpress/route';
import { Page, useRouter } from '@spacepress-admin/admin-toolkit';
import {
	store as spAdminStore,
	type StoreSelectors,
	type EntityDependency,
} from '@spacepress-admin/boot';
import { store as coreDataStore } from '@wordpress/core-data';
import { useSelect } from '@wordpress/data';
import { useState, useCallback, useMemo } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { MoreActionsDropdown, RestoreDefaultsModal } from './components';
import { useDashboardLayout } from './hooks';

function AdminHome( { nested = false } ) {
	const navigate = useNavigate();
	const router = useRouter();
	const { homeItems, homeActions, homeLabels, homeTitle } = window.spAdmin as {
		homeTitle?: string;
		homeItems?: AdminDestination[];
		homeActions?: AdminAction[];
		homeLabels?: AdminHomeLabels;
	};
	if ( ! homeItems ) return null;

	return (
		<SpacePressAdmin
			title={ homeTitle }
			nested={ nested }
			items={ homeItems }
			actions={ homeActions }
			labels={ homeLabels }
			href={ ( to ) => router.history.createHref( router.buildLocation( { to } ).href ) }
			onNavigate={ ( to ) => void navigate( { to } ) }
		/>
	);
}

export default function DashboardRoute() {
	const [ layout, onChange, resetLayout ] = useDashboardLayout();

	const { widgetTypes, dashboardContext } = useDashboardWidgetTypes();

	const homeDashboard = useMemo(
		() => dashboardContext?.dashboards?.find( ( d ) => d.home ),
		[ dashboardContext ]
	);

	const [ isRestoreModalOpen, setIsRestoreModalOpen ] = useState( false );

	// Reset key to force Dashboard re-mount when restoring defaults.
	// Todo: Address this upstream, in the Grid package/component.
	const [ resetKey, setResetKey ] = useState( 0 );

	const handleRestoreDefaults = useCallback( () => {
		resetLayout();
		setResetKey( ( k ) => k + 1 );
		setIsRestoreModalOpen( false );
	}, [ resetLayout ] );

	// Get dashboard notices from store (original configs with handlers)
	const noticeConfigs = useSelect(
		( select ) =>
			(
				select( spAdminStore ) as StoreSelectors
			 ).getDashboardNotices(),
		[]
	);

	// The unique data dependencies of all notices, each serialized once; the joined
	// list is the stable key for the subscription below.
	const dependencyKeys = useMemo(
		() => [
			...new Set(
				noticeConfigs.flatMap( ( notice ) =>
					( notice.dataDependencies ?? [] ).map( ( dep ) =>
						JSON.stringify( dep )
					)
				)
			),
		],
		[ noticeConfigs ]
	);
	const depsKey = JSON.stringify( dependencyKeys );
	// Subscribe to all data dependencies in a single hook call
	useSelect(
		( select ) =>
			dependencyKeys.map( ( key ) => {
				// We serialized these ourselves above.
				const { kind, name, id } = JSON.parse( key ) as EntityDependency;
				return select( coreDataStore ).getEntityRecord( kind, name, id );
			} ),
		// eslint-disable-next-line react-hooks/exhaustive-deps -- we use the memoized key instead
		[ depsKey ]
	);

	const title = homeDashboard?.title || ( dashboardContext?.embed
		? __( 'Widgets', 'spacepress-admin' )
		: __( 'Home', 'spacepress-admin' ) );

	if ( ! widgetTypes.length ) {
		return dashboardContext?.embed ? (
			<Page title={ title }>
				<p>{ __( 'No widgets available.', 'spacepress-admin' ) }</p>
			</Page>
		) : (
			<Page><AdminHome /></Page>
		);
	}

	// Filter and sort notices, converting to display format
	const visibleNotices = noticeConfigs
		.filter( ( notice ) => ! notice.shouldShow || notice.shouldShow() )
		.sort( ( a, b ) => ( b.priority || 0 ) - ( a.priority || 0 ) )
		.map( ( notice ) => ( {
			id: notice.id,
			status: notice.status,
			message: notice.message,
			actions: notice.actions?.map( ( action ) => ( {
				id: action.id,
				label: action.label,
			} ) ),
		} ) );

	// Handle notice action clicks
	const handleNoticeAction = ( noticeId: string, actionId: string ) => {
		const noticeConfig = noticeConfigs.find( ( n ) => n.id === noticeId );
		if ( ! noticeConfig ) {
			return;
		}

		const action = noticeConfig.actions?.find( ( a ) => a.id === actionId );

		if ( action?.onClick ) {
			action.onClick();
		}
	};

	return (
		<Dashboard
			key={ resetKey }
			layout={ layout }
			onChange={ onChange }
			widgetTypes={ widgetTypes }
			notices={ visibleNotices }
			onNoticeAction={ handleNoticeAction }
		>
			<Page
				title={ title }
				subTitle={ homeDashboard?.description || undefined }
				actions={
					<>
						<Dashboard.Actions />
						<MoreActionsDropdown
							items={ [
								{
									label: __(
										'Restore default widgets',
										'spacepress-admin'
									),
									onClick: () =>
										setIsRestoreModalOpen( true ),
								},
							] }
						/>
					</>
				}
				hasBorder={ true }
			>
				<Dashboard.Notices />
				{ ! dashboardContext?.embed && <AdminHome nested /> }
				<Dashboard.Widgets />

				<RestoreDefaultsModal
					isOpen={ isRestoreModalOpen }
					onClose={ () => setIsRestoreModalOpen( false ) }
					onConfirm={ handleRestoreDefaults }
				/>
			</Page>
		</Dashboard>
	);
}
