import { useMemo, useCallback, useEffect, useRef, useState } from 'react';
import { useResizeObserver } from '@wordpress/compose';
import { Grid, type GridLayoutItem } from '@automattic/grid';
import SingleDashboardWidget from '../single-dashboard-widget';
import WidgetModalInserter from '../widget-modal-inserter';
import { useDashboardContext } from '../dashboard/context';
import { DashboardEmpty } from '../dashboard-empty';
import type { DashboardWidget } from '../../types';

/**
 * Default layout configuration values
 */
const DEFAULT_COLLAPSE_WIDTH = 640;
const DEFAULT_MIN_COLUMN_WIDTH = 350;

function DashboardWidgetsGrid() {
	const {
		layout,
		dashboardWidgets,
		editMode,
		onChange,
		onSyncLayout,
		columnsNumber,
		minColumnWidth: minColumnWidthProp,
		collapseWidth: collapseWidthProp,
		rowHeight,
	} = useDashboardContext();

	const gridLayout: GridLayoutItem[] = useMemo(
		() =>
			dashboardWidgets.map( ( widget: DashboardWidget< unknown > ) => {
				const base = {
					key: widget.uid,
					width: widget.width,
					height: widget.height,
					order: widget.order,
				};

				if ( widget.fullWidth ) {
					return { ...base, fullWidth: true as const };
				}

				return { ...base, fillWidth: widget.fillWidth };
			} ),
		[ dashboardWidgets ]
	);

	const customizeLayout = useCallback(
		( newLayout: { key: string }[] ) => {
			const byKey = new Map( newLayout.map( ( item ) => [ item.key, item ] ) );
			onChange(
				layout.map( ( widget ) => {
					const updatedWidget = byKey.get( widget.uid );
					return updatedWidget
						? { ...widget, ...updatedWidget }
						: widget;
				} )
			);
		},
		[ layout, onChange ]
	);

	const updateWidget = useCallback(
		( widget: DashboardWidget< unknown > ) => {
			const updatedLayout = layout.map( ( w ) =>
				w.uid === widget.uid
					? { ...w, attributes: widget.attributes }
					: w
			);

			onSyncLayout( updatedLayout );
		},
		[ layout, onSyncLayout ]
	);

	// Apply defaults to layout configuration values
	const collapseWidth = collapseWidthProp ?? DEFAULT_COLLAPSE_WIDTH;
	const minColumnWidth = minColumnWidthProp ?? DEFAULT_MIN_COLUMN_WIDTH;

	/*
	 * Observe container width to determine layout strategy:
	 * - Narrow (< collapseWidth): Force 1 column for better small-screen UX
	 * - Wide (>= collapseWidth): Use minColumnWidth for responsive columns
	 * Only the collapsed flag is state, so resizing re-renders the grid only
	 * when it crosses collapseWidth.
	 */
	const layoutWidthRef = useRef( 0 );
	const [ isCollapsed, setIsCollapsed ] = useState( true );
	const ref = useResizeObserver( ( entries ) => {
		const width = entries?.[ 0 ]?.contentRect?.width;
		if ( ! width ) {
			return;
		}
		layoutWidthRef.current = width;
		setIsCollapsed( width < collapseWidth );
	} );
	useEffect( () => {
		setIsCollapsed( layoutWidthRef.current < collapseWidth );
	}, [ collapseWidth ] );

	// Prepare Grid props based on viewport
	// Grid accepts either columnsNumber OR minColumnWidth,
	// but not both (mutually exclusive)
	let gridLayoutProps;
	if ( columnsNumber ) {
		gridLayoutProps = { columns: columnsNumber };
	} else if ( isCollapsed ) {
		gridLayoutProps = { columns: 1 };
	} else {
		gridLayoutProps = { minColumnWidth };
	}

	return (
		<div ref={ ref }>
			<Grid
				layout={ gridLayout }
				spacing={ 4 }
				editMode={ editMode }
				onChangeLayout={ customizeLayout }
				rowHeight={ rowHeight ?? 200 }
				{ ...gridLayoutProps }
			>
				{ dashboardWidgets.map( ( widget ) => (
					<SingleDashboardWidget
						key={ widget.uid }
						widget={ widget }
						isDisabled={ !! editMode }
						onChange={ updateWidget }
					/>
				) ) }
			</Grid>
		</div>
	);
}

export default function DashboardWidgets() {
	const {
		dashboardWidgets,
		isModalOpen,
		onCloseWidgetsModal,
		onInsertWidgets,
	} = useDashboardContext();

	const hasWidgets = dashboardWidgets.length > 0;

	return (
		<>
			{ hasWidgets ? <DashboardWidgetsGrid /> : <DashboardEmpty /> }

			{ isModalOpen && (
				<WidgetModalInserter
					onClose={ onCloseWidgetsModal }
					onInsert={ onInsertWidgets }
				/>
			) }
		</>
	);
}
