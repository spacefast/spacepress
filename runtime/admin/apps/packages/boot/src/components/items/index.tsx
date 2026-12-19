import { isValidElement, type ReactNode } from 'react';
import { Icon } from '@wordpress/ui';
// eslint-disable-next-line @spacepress-admin/design-system/use-new-components
import { Stack } from '@spacepress-admin/design-system';
import { Dashicon, FlexBlock } from '@wordpress/components';
import { isRTL } from '@wordpress/i18n';
import { chevronRightSmall, chevronLeftSmall } from '@wordpress/icons';
import MenuBadge from '../sidebar/menu-badge';
import { SVG } from '@wordpress/primitives';
import { resolveNamedIcon } from '../../icons';
import type { IconType } from '../../store/types';

type DesignSystemIcon = React.ComponentProps< typeof Icon >[ 'icon' ];

/**
 * Type guard for verifying whether a given element
 * is a valid SVG element for the `Icon` @spacepress-admin/design-system component.
 * @param element
 */
function isSvg( element: unknown ): element is DesignSystemIcon {
	return (
		isValidElement( element ) &&
		( element.type === SVG || element.type === 'svg' )
	);
}

/**
 * Converts the given IconType into:
 * - a named SpacePress or Dashicon string into a Design System SVG Icon (or Dashicon fallback),
 * - a data URL into an `<img>`,
 * - a JSX SVG element into a Design System Icon component.
 *
 * @param icon The icon to convert.
 * @return The converted icon as a JSX element.
 */
export function wrapIcon( icon?: IconType ) {
	if ( isSvg( icon ) ) {
		return <Icon icon={ icon } />;
	}

	if ( typeof icon === 'string' ) {
		// Handle data URLs (SVG images)
		if ( icon.startsWith( 'data:' ) ) {
			return (
				<img
					src={ icon }
					alt=""
					aria-hidden="true"
					style={ {
						width: '20px',
						height: '20px',
						display: 'block',
						padding: '2px',
					} }
				/>
			);
		}

		const resolved = resolveNamedIcon( icon );
		if ( isSvg( resolved ) ) {
			return <Icon icon={ resolved } />;
		}

		if ( icon.startsWith( 'dashicons-' ) ) {
			const iconKey = icon.replace(
				/^dashicons-/,
				''
			) as React.ComponentProps< typeof Dashicon >[ 'icon' ];

			return (
				<Dashicon
					style={ { padding: '2px' } }
					icon={ iconKey }
					aria-hidden="true"
				/>
			);
		}

		return null;
	}

	return icon ?? null;
}

/** The reading-direction chevron for sidebar items that open a nested screen. */
export function ForwardChevron() {
	return <Icon icon={ isRTL() ? chevronLeftSmall : chevronRightSmall } />;
}

/**
 * The shared sidebar item row: icon, label, badge and an optional trailing
 * element such as a chevron.
 */
export function SidebarItemRow( {
	icon,
	badge,
	trailing,
	children,
}: {
	icon?: IconType;
	badge?: string | number | null;
	trailing?: ReactNode;
	children: ReactNode;
} ) {
	return (
		<Stack
			direction="row"
			justify="flex-start"
			gap={ 2 }
			align="center"
			style={ { flexGrow: '1' } }
		>
			{ wrapIcon( icon ) }
			<FlexBlock className="spacepress-admin-sidebar__item-label">{ children }</FlexBlock>
			<MenuBadge badge={ badge } />
			{ trailing }
		</Stack>
	);
}
