import { useMemo } from 'react';
import { useSelect } from '@wordpress/data';
import {
	useWidgetTypes,
	type DashboardWidgetType,
	type RegisteredDashboardWidgetType,
} from '@spacepress-admin/dashboard';
import {
	store as spAdminStore,
	type DashboardContext,
	type DeclarativeWidgetDefinition,
	type StoreSelectors,
} from '@spacepress-admin/boot';
import { builtinWidgetTypes } from './builtins';
import { toDashboardWidgetType } from './declarative';
import './style.scss';

export { BUILTIN_WIDGET_TYPES } from './builtins';
export { toDashboardWidgetType } from './declarative';

const NO_DECLARATIVE_WIDGETS: DeclarativeWidgetDefinition[] = [];

/**
 * Combines module-registered widgets (from plugins), built-in SpacePress widgets,
 * and declarative `adminWidget()` definitions from the active app schema.
 */
export function useSpacePressWidgetTypes(
	registered: RegisteredDashboardWidgetType[],
	declarative: DeclarativeWidgetDefinition[] = NO_DECLARATIVE_WIDGETS,
	context?: Partial<DashboardContext>
): DashboardWidgetType<unknown>[] {
	const moduleWidgets = useWidgetTypes(registered);
	const hasStore = context?.has_store;
	const hasAppData = context?.has_app_data;

	return useMemo(() => {
		const builtins = hasAppData === false && !hasStore ? [] : builtinWidgetTypes({ has_store: hasStore });
		const custom = declarative.map(toDashboardWidgetType);
		const seen = new Set<string>();
		const merged: DashboardWidgetType<unknown>[] = [];
		for (const list of [builtins, custom, moduleWidgets]) {
			for (const widget of list) {
				if (seen.has(widget.name)) continue;
				seen.add(widget.name);
				merged.push(widget);
			}
		}
		return merged;
	}, [moduleWidgets, declarative, hasStore, hasAppData]);
}

/**
 * The dashboard context from the admin store and every widget type a dashboard can show.
 */
export function useDashboardWidgetTypes(): {
	widgetTypes: DashboardWidgetType<unknown>[];
	dashboardContext: DashboardContext;
} {
	const { registered, dashboardContext } = useSelect((select) => {
		const selectors = select(spAdminStore) as StoreSelectors;
		return {
			registered: selectors.getDashboardWidgetTypes(),
			dashboardContext: selectors.getDashboardContext(),
		};
	}, []);
	const widgetTypes = useSpacePressWidgetTypes(
		registered,
		dashboardContext?.declarative_widgets ?? NO_DECLARATIVE_WIDGETS,
		dashboardContext
	);
	return { widgetTypes, dashboardContext };
}
