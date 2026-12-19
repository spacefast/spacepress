import { useCallback, useMemo, useState } from 'react';
import { Button, Notice } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { useParams } from '@wordpress/route';
import { Page, RouterLink } from '@spacepress-admin/admin-toolkit';
import {
	Dashboard,
	type DashboardWidget,
} from '@spacepress-admin/dashboard';
import { useDashboardWidgetTypes } from '@spacepress-admin/widgets';
import { useDashboardLayout } from '../dashboard/hooks';

export default function CustomDashboardStage() {
	const { id } = useParams( { from: '/dashboards/$id' } ) as { id: string };
	const [ resetKey, setResetKey ] = useState( 0 );

	const { widgetTypes, dashboardContext } = useDashboardWidgetTypes();

	const dashboard = useMemo(
		() => dashboardContext?.dashboards?.find( ( d ) => d.id === id ),
		[ dashboardContext, id ]
	);

	const defaultLayout = useMemo< DashboardWidget< unknown >[] >(
		() => dashboard?.widgets ?? [],
		[ dashboard ]
	);

	const [ layout, onChange, resetLayout ] = useDashboardLayout(
		`spDashboardLayout:${ id }`,
		defaultLayout
	);

	const onReset = useCallback( () => {
		resetLayout();
		setResetKey( ( k ) => k + 1 );
	}, [ resetLayout ] );

	if ( ! dashboard ) {
		return (
			<Page title={ __( 'Dashboard not found', 'spacepress-admin' ) }>
				<Notice status="warning" isDismissible={ false }>
					{ __(
						'This dashboard is unavailable or you do not have permission to view it.',
						'spacepress-admin'
					) }
				</Notice>
				<p>
					<RouterLink to="/">
						{ __( 'Back to Home', 'spacepress-admin' ) }
					</RouterLink>
				</p>
			</Page>
		);
	}

	return (
		<Dashboard
			key={ `${ id }-${ resetKey }` }
			layout={ layout }
			onChange={ onChange }
			widgetTypes={ widgetTypes }
		>
			<Page
				title={ dashboard.title }
				subTitle={ dashboard.description || undefined }
				hasBorder={ true }
				actions={
					<>
						<Dashboard.Actions />
						<Button variant="tertiary" size="compact" onClick={ onReset }>
							{ __( 'Restore defaults', 'spacepress-admin' ) }
						</Button>
					</>
				}
			>
				<Dashboard.Widgets />
			</Page>
		</Dashboard>
	);
}
