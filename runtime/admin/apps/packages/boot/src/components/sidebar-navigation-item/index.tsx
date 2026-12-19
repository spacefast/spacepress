import clsx from 'clsx';
import type { ReactNode } from 'react';
import { Icon } from '@wordpress/ui';
// eslint-disable-next-line @spacepress-admin/design-system/use-new-components
import { Stack } from '@spacepress-admin/design-system';
import { FlexBlock, __experimentalItem as Item } from '@wordpress/components';
import { arrowUpRight } from '@wordpress/icons';
import RouterLinkItem from '../router-link-item';
import { wrapIcon } from '../items';
import MenuBadge from '../sidebar/menu-badge';
import type { IconType } from '../../store/types';
import './style.scss';

interface SidebarNavigationItemProps {
	/**
	 * Optional CSS class name.
	 */
	className?: string;
	/**
	 * Icon to display with the navigation item.
	 */
	icon?: IconType;
	/**
	 * Content to display inside the navigation item.
	 */
	children: ReactNode;
	/**
	 * Optional badge content.
	 */
	badge?: string | number | null;
	/**
	 * The path to navigate to.
	 */
	to: string;
}

/**
 * The row every sidebar item renders: icon, label, badge, and an optional
 * trailing element such as a chevron.
 */
export function SidebarItemRow( {
	icon,
	badge,
	children,
	trailing,
}: {
	icon?: IconType;
	badge?: string | number | null;
	children: ReactNode;
	trailing?: ReactNode;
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

export default function SidebarNavigationItem( {
	className,
	icon,
	children,
	badge,
	to,
}: SidebarNavigationItemProps ) {
	// In the Content frame (about:srcdoc), location.origin is "null".
	const isExternal = new URL( to, window.origin ).origin !== window.origin;
	// Absolute URLs point outside the SPA, including WordPress's own admin_url().
	const isDocumentNavigation =
		isExternal || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test( to );

	const content = (
		<SidebarItemRow icon={ icon } badge={ badge }>
			{ children }
		</SidebarItemRow>
	);

	if ( isDocumentNavigation ) {
		return (
			<Item
				as="a"
				href={ to }
				target={ isExternal ? '_blank' : undefined }
				rel={ isExternal ? 'noopener noreferrer' : undefined }
				className={ clsx(
					'spacepress-admin-sidebar-navigation-item',
					className
				) }
			>
				{ content }
				{ isExternal && <Icon icon={ arrowUpRight } size={ 20 } /> }
			</Item>
		);
	}

	return (
		<RouterLinkItem
			to={ to }
			className={ clsx(
				'spacepress-admin-sidebar-navigation-item',
				className
			) }
		>
			{ content }
		</RouterLinkItem>
	);
}
