import { Link } from '@wordpress/route';
import { unlock } from '@spacepress-admin/admin-toolkit';
import { Button, Icon } from '@wordpress/ui';
// eslint-disable-next-line @spacepress-admin/design-system/use-new-components
import { Tooltip } from '@spacepress-admin/design-system';
import { privateApis as componentsPrivateApis } from '@wordpress/components';
import { commentAuthorAvatar } from '@wordpress/icons';
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import { useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { store as spAdminStore } from '../../store';
import './style.scss';

const { Menu } = unlock( componentsPrivateApis );

function UserMenuButton() {
	const { currentUser, logoutUrl } = useSelect( ( select ) => {
		const { getCurrentUser } = select( coreStore );
		const { getDashboardContext } = select( spAdminStore );
		return {
			currentUser: getCurrentUser(),
			logoutUrl: getDashboardContext().logout_url,
		};
	}, [] );
	const avatar = currentUser?.avatar_urls?.[ '48' ];
	const [ failedAvatar, setFailedAvatar ] = useState< string >();

	return (
		<Tooltip.Provider delay={ 0 }>
			<Tooltip.Root>
				<Menu onOpenChange={ () => {} }>
					<Menu.TriggerButton
						render={
							<Tooltip.Trigger
								aria-label={ __( 'Account', 'spacepress-admin' ) }
								render={
									<Button
										variant="minimal"
										size="compact"
										tone="neutral"
									/>
								}
								className="spacepress-admin-user-menu-button__button"
							>
								{ avatar && avatar !== failedAvatar ? (
									<img
										src={ avatar }
										onError={ () => setFailedAvatar( avatar ) }
										alt=""
										width={ 22 }
										height={ 22 }
										style={ {
											objectFit: 'cover',
											borderRadius: '50%',
										} }
									/>
								) : (
									<Icon
										size={ 22 }
										icon={ commentAuthorAvatar }
									/>
								) }
							</Tooltip.Trigger>
						}
					/>
					<Menu.Popover>
						<Menu.Item render={ <Link to="/profile" /> }>
							<Menu.ItemLabel>
								{ __( 'Profile', 'spacepress-admin' ) }
							</Menu.ItemLabel>
						</Menu.Item>
						<Menu.Item
							render={
								/* eslint-disable-next-line jsx-a11y/anchor-has-content */
								<a href={ logoutUrl } />
							}
						>
							<Menu.ItemLabel>
								{ __( 'Log out', 'spacepress-admin' ) }
							</Menu.ItemLabel>
						</Menu.Item>
					</Menu.Popover>
				</Menu>
				<Tooltip.Popup>{ __( 'Account', 'spacepress-admin' ) }</Tooltip.Popup>
			</Tooltip.Root>
		</Tooltip.Provider>
	);
}

export default UserMenuButton;
