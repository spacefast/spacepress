import { Stack } from '@wordpress/ui';
import { Button } from '@spacepress-admin/design-system';
import { __ } from '@wordpress/i18n';
import { useDashboardContext } from '../dashboard/context';
import './style.scss';

export type DashboardActionType =
	| 'customize'
	| 'done'
	| 'cancel'
	| 'add-widget';

type DashboardActionsProps = Pick<
	Parameters< typeof Stack >[ 0 ],
	'direction' | 'gap' | 'align' | 'justify'
> & {
	/**
	 * Called when a dashboard action button is clicked, before the
	 * state change. Use for tracking, analytics, or any side effect.
	 */
	onClick?: ( action: DashboardActionType ) => void;
};

const DashboardActions = ( {
	direction = 'row',
	gap = 'sm',
	align = 'center',
	justify = 'right',
	onClick,
}: DashboardActionsProps ) => {
	const {
		editMode,
		hasChanges,
		dashboardWidgets,
		onEdit,
		onCancel,
		onSyncStaging,
		onOpenWidgetsModal,
	} = useDashboardContext();

	const isCommittedLayoutEmpty = dashboardWidgets.length === 0 && ! hasChanges;
	const addWidget = () => {
		onClick?.( 'add-widget' );
		onOpenWidgetsModal();
	};

	return (
		<Stack
			className={ editMode ? 'spacepress-dashboard-edit-actions' : undefined }
			direction={ direction }
			gap={ gap }
			align={ align }
			justify={ justify }
		>
			{ isCommittedLayoutEmpty ? (
				<Button variant="tint" size="sm" onClick={ addWidget }>
					{ __( 'Add widgets', 'spacepress-admin' ) }
				</Button>
			) : (
				<>
					{ editMode && (
						<>
							<Button
								variant="ghost"
								size="sm"
								onClick={ addWidget }
							>
								{ __( 'Add widget', 'spacepress-admin' ) }
							</Button>
							<Button
								variant="ghost"
								size="sm"
								onClick={ () => {
									onClick?.( 'cancel' );
									onCancel();
								} }
							>
								{ __( 'Cancel', 'spacepress-admin' ) }
							</Button>
						</>
					) }

					<Button
						variant={ editMode ? 'default' : 'tint' }
						size="sm"
						disabled={ editMode && ! hasChanges }
						onClick={ () => {
							onClick?.( editMode ? 'done' : 'customize' );
							( editMode ? onSyncStaging : onEdit )();
						} }
					>
						{ editMode
							? __( 'Done', 'spacepress-admin' )
							: __( 'Customize', 'spacepress-admin' ) }
					</Button>
				</>
			) }
		</Stack>
	);
};

export { DashboardActions };
