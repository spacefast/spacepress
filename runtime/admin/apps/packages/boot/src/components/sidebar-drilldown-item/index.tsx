import clsx from 'clsx';
import type { ReactNode } from 'react';
import { Icon } from '@wordpress/ui';
import { __experimentalItem as Item } from '@wordpress/components';
import { isRTL } from '@wordpress/i18n';
import { chevronRightSmall, chevronLeftSmall } from '@wordpress/icons';
import { SidebarItemRow } from '../sidebar-navigation-item';
import type { IconType } from '../../store/types';

interface SidebarNavigationItemProps {
	/**
	 * Optional CSS class name.
	 */
	className?: string;
	/**
	 * Identifier of the navigation item.
	 */
	id: string;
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
	 * Function to handle sidebar navigation when the item is clicked.
	 */
	onNavigate: ( {
		id,
		direction,
	}: {
		id?: string;
		direction: 'forward' | 'backward';
	} ) => void;
}

export default function SidebarDrilldownItem( {
	className,
	id,
	icon,
	children,
	badge,
	onNavigate,
}: SidebarNavigationItemProps ) {
	const handleClick = ( e: React.MouseEvent ) => {
		e.preventDefault();
		onNavigate( { id, direction: 'forward' } );
	};

	return (
		<Item
			className={ clsx(
				'spacepress-admin-sidebar-navigation-item',
				className
			) }
			onClick={ handleClick }
		>
			<SidebarItemRow
				icon={ icon }
				badge={ badge }
				trailing={
					<Icon icon={ isRTL() ? chevronLeftSmall : chevronRightSmall } />
				}
			>
				{ children }
			</SidebarItemRow>
		</Item>
	);
}
