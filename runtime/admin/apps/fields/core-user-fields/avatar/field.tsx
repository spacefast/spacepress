import { __ } from '@wordpress/i18n';
import { BaseControl, Flex, Button } from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import { store as coreStore, type User } from '@wordpress/core-data';
import { external } from '@wordpress/icons';
import type { Field } from '@spacepress-admin/dataviews';

function UserAvatar( { user, size }: { user: User; size: number } ) {
	return (
		<img
			className="core-user-avatar"
			src={ user.avatar_urls?.[ '96' ] || user.avatar_urls?.[ '48' ] }
			alt={ user.name || user.username || user.slug }
			style={ {
				width: size,
				height: size,
				borderRadius: '50%',
			} }
		/>
	);
}

export const fieldExtensions: Partial< Field< User > > = {
	getValue: ( { item } ) => item.avatar_urls?.[ '48' ] || '',
	render: ( { item, field } ) => {
		// When field is readonly in a form, show larger avatar.
		// In list views, field.readOnly is typically false/undefined.
		const size = field.readOnly ? 56 : 32;

		return item.avatar_urls ? <UserAvatar user={ item } size={ size } /> : null;
	},
	Edit: ( { data } ) => {
		const { currentUser } = useSelect( ( select ) => {
			const { getCurrentUser } = select( coreStore );
			return { currentUser: getCurrentUser() };
		}, [] );

		const isCurrentUser =
			currentUser?.id && data?.id && currentUser.id === data.id;

		return (
			<BaseControl
				id="avatar_url"
				help={
					isCurrentUser &&
					__(
						'Profile pictures are managed on Gravatar',
						'spacepress-admin'
					)
				}
				__nextHasNoMarginBottom
			>
				<Flex align="center" justify="flex-start" gap={ 4 }>
					<UserAvatar user={ data } size={ 56 } />
					{ isCurrentUser && (
						<Button
							href="https://gravatar.com/"
							target="_blank"
							rel="noopener noreferrer"
							variant="secondary"
							size="compact"
							icon={ external }
							iconPosition="right"
						>
							{ __( 'Edit on Gravatar', 'spacepress-admin' ) }
						</Button>
					) }
				</Flex>
			</BaseControl>
		);
	},
};
