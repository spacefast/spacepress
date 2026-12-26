import { useCallback, useState } from 'react';
import { IconButton, Stack } from '@wordpress/ui';
import { Button, Dialog } from '@spacepress-admin/design-system';
import { DataForm, type Form } from '@spacepress-admin/dataviews';
import { __, sprintf } from '@wordpress/i18n';
import { settings } from '@wordpress/icons';
import type { DashboardWidgetType, DashboardWidget } from '../../types';

function isRecord( value: unknown ): value is Record< string, unknown > {
	return typeof value === 'object' && value !== null;
}

type DashboardWidgetSettingsProps = {
	widget: DashboardWidget< unknown >;
	widgetType: DashboardWidgetType< unknown >;
	onChange: ( widget: DashboardWidget< unknown > ) => void;
};

export default function DashboardWidgetSettings( {
	widget,
	widgetType,
	onChange,
}: DashboardWidgetSettingsProps ) {
	const [ isEditMode, setIsEditMode ] = useState( false );
	const [ dashBoardWidgetData, setWidgetData ] = useState< unknown >(
		widget.attributes ?? widgetType.example
	);

	const handleFormChange = useCallback(
		( value: Record< string, unknown > ) => {
			setWidgetData( ( prev: unknown ) =>
				isRecord( prev ) ? { ...prev, ...value } : value
			);
		},
		[]
	);

	const handleSave = useCallback( () => {
		onChange( {
			...widget,
			attributes: dashBoardWidgetData,
		} );
		setIsEditMode( false );
	}, [ setIsEditMode, dashBoardWidgetData, onChange, widget ] );

	if ( ! widgetType.attributes?.length ) {
		return null;
	}

	const form: Form = {
		fields: widgetType.attributes
			.map( ( attr ) => attr.id )
			.filter( Boolean ),
	};

	const settingsTitle = widgetType.title
		? sprintf(
				/* translators: %s: Widget title */
				__( '%s settings', 'spacepress-admin' ),
				widgetType.title
		  )
		: __( 'Settings', 'spacepress-admin' );

	return (
		<Stack
			direction="row"
			gap="sm"
			align="center"
			className="spacepress-admin-dashboard-widget__settings"
		>
			<IconButton
				icon={ settings }
				variant="minimal"
				tone="neutral"
				size="small"
				label={ settingsTitle }
				onClick={ () => setIsEditMode( true ) }
			/>

			<Dialog.Root title={ settingsTitle } open={ isEditMode } onOpenChange={ setIsEditMode }>
				<Dialog.Popup size="medium">
					<Dialog.Header>
						<Dialog.Heading />
						<Dialog.CloseIcon />
					</Dialog.Header>
					<DataForm
						data={ dashBoardWidgetData }
						fields={ widgetType.attributes }
						form={ form }
						onChange={ handleFormChange }
					/>
					<Dialog.Footer>
						<Button variant="ghost" onClick={ () => setIsEditMode( false ) }>
							{ __( 'Cancel', 'spacepress-admin' ) }
						</Button>
						<Button onClick={ handleSave }>{ __( 'Save', 'spacepress-admin' ) }</Button>
					</Dialog.Footer>
				</Dialog.Popup>
			</Dialog.Root>
		</Stack>
	);
}
