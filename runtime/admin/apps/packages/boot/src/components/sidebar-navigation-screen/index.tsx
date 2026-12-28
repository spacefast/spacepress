import type { ReactNode } from 'react';
import { IconButton } from '@wordpress/ui';
// eslint-disable-next-line @spacepress-admin/design-system/use-new-components
import { Stack } from '@spacepress-admin/design-system';
import {
	__experimentalHeading as Heading,
	__unstableMotion as motion,
	__unstableAnimatePresence as AnimatePresence,
} from '@wordpress/components';
import { isRTL, __ } from '@wordpress/i18n';
import { chevronRight, chevronLeft } from '@wordpress/icons';
import { useReducedMotion } from '@wordpress/compose';
import './style.scss';
import { useNavigate } from '@wordpress/route';
import type { MenuItem, SidebarNavigate } from '../../store/types';

const ANIMATION_DURATION = 0.3;
const offscreen = ( direction: 'forward' | 'backward' ) => ( {
	x: direction === 'forward' ? 100 : -100,
	opacity: 0,
} );
const slideVariants = {
	initial: offscreen,
	animate: {
		x: 0,
		opacity: 1,
	},
	exit: offscreen,
};

export default function SidebarNavigationScreen( {
	isRoot,
	title,
	content,
	animationDirection,
	backMenuItem,
	backLevelId,
	navigationKey,
	onNavigate,
}: {
	isRoot?: boolean;
	title: string;
	content: ReactNode;
	/** The page Back opens. */
	backMenuItem?: MenuItem;
	/** The menu level Back shows: the parent's own level, or none for the main menu. */
	backLevelId?: string;
	animationDirection?: 'forward' | 'backward';
	navigationKey?: string;
	onNavigate: SidebarNavigate;
} ) {
	const icon = isRTL() ? chevronRight : chevronLeft;
	const disableMotion = useReducedMotion();
	const navigate = useNavigate();

	const handleBackClick = async ( e: React.MouseEvent ) => {
		e.preventDefault();
		await navigate( { to: backMenuItem?.to ?? '' } );
		onNavigate( { id: backLevelId, direction: 'backward' } );
	};

	return (
		<div
			className="spacepress-admin-sidebar-navigation-screen"
			style={ {
				overflow: 'hidden',
				position: 'relative',
				display: 'grid',
				gridTemplateColumns: '1fr',
				gridTemplateRows: '1fr',
			} }
		>
			<AnimatePresence initial={ false }>
				<motion.div
					key={ navigationKey }
					custom={ animationDirection }
					variants={ slideVariants }
					initial="initial"
					animate="animate"
					exit="exit"
					transition={ {
						type: 'tween',
						duration: disableMotion ? 0 : ANIMATION_DURATION,
						ease: [ 0.33, 0, 0, 1 ],
					} }
					style={ {
						width: '100%',
						gridColumn: '1',
						gridRow: '1',
					} }
				>
					<Stack
						direction="row"
						gap={ 2 }
						align="center"
						className="spacepress-admin-sidebar-navigation-screen__title-icon"
					>
						{ ! isRoot && (
							<IconButton
								icon={ icon }
								onClick={ handleBackClick }
								label={ __( 'Back', 'spacepress-admin' ) }
								size="small"
								variant="minimal"
								tone="neutral"
							/>
						) }
						<Heading
							className="spacepress-admin-sidebar-navigation-screen__title"
							level={ 1 }
							size="15px"
						>
							{ title }
						</Heading>
					</Stack>

					{ content }
				</motion.div>
			</AnimatePresence>
		</div>
	);
}
