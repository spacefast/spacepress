// eslint-disable-next-line @spacepress-admin/design-system/use-new-components -- Tooltip not yet migrated
import { Tooltip } from '@spacepress-admin/design-system';
import { Badge } from '@wordpress/ui';
import type { DashboardWidgetBadge } from '../../../types';

export type WidgetBadgeProp = string | number | DashboardWidgetBadge | null;

type WidgetBadgeProps = {
	badge?: WidgetBadgeProp;
};

export function WidgetBadge( { badge }: WidgetBadgeProps ) {
	if ( ! badge ) {
		return null;
	}

	// Normalize badge to object
	const {
		value,
		intent = 'informational',
		ariaLabel,
		info,
	}: DashboardWidgetBadge =
		typeof badge === 'object' ? badge : { value: badge };
	const element = (
		<Badge intent={ intent } aria-label={ ariaLabel || String( value ) }>
			{ String( value ) }
		</Badge>
	);

	if ( ! info ) {
		return element;
	}

	return (
		<Tooltip.Root>
			<Tooltip.Trigger render={ <span /> }>{ element }</Tooltip.Trigger>
			<Tooltip.Popup>{ info }</Tooltip.Popup>
		</Tooltip.Root>
	);
}
