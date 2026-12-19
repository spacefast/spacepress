import type { ReactNode } from 'react';
import RouterLinkItem from '../router-link-item';
import { ForwardChevron, SidebarItemRow } from '../items';
import type { IconType, SidebarNavigate } from '../../store/types';

interface SidebarSubmenuItemProps {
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
	 * The path to navigate to.
	 */
	to: string;
	/**
	 * Function to handle sidebar navigation when the item is clicked.
	 */
	onNavigate: SidebarNavigate;
}

export default function SidebarSubmenuItem( {
	className,
	id,
	icon,
	children,
	badge,
	to,
	onNavigate,
}: SidebarSubmenuItemProps ) {
	const handleClick = ( _event: React.MouseEvent ) => {
		onNavigate( { id, direction: 'forward' } );
	};

	return (
		<RouterLinkItem
			to={ to }
			className={ className }
			onClick={ handleClick }
		>
			<SidebarItemRow icon={ icon } badge={ badge } trailing={ <ForwardChevron /> }>
				{ children }
			</SidebarItemRow>
		</RouterLinkItem>
	);
}
