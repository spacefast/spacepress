import { Button, Stack } from '@wordpress/ui';
import { __ } from '@wordpress/i18n';
import { useDashboardContext } from '../dashboard/context';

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
			direction={ direction }
			gap={ gap }
			align={ align }
			justify={ justify }
		>
			{ isCommittedLayoutEmpty ? (
				<Button variant="outline" size="compact" onClick={ addWidget }>
					{ __( 'Add widgets', 'spacepress-admin' ) }
				</Button>
			) : (
				<>
					{ editMode && (
						<>
							<Button
								variant="minimal"
								size="compact"
								onClick={ addWidget }
							>
								{ __( 'Add widget', 'spacepress-admin' ) }
							</Button>
							<Button
								variant="minimal"
								size="compact"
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
						variant={ editMode ? 'solid' : 'outline' }
						style={ { whiteSpace: 'nowrap' } }
						size="compact"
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
