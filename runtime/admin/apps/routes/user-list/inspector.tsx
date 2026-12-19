import { Link, useSearch } from '@wordpress/route';
import { Page } from '@spacepress-admin/admin-toolkit';
import { __ } from '@wordpress/i18n';
import { IconButton } from '@wordpress/ui';
import { close } from '@wordpress/icons';
import { useViewConfig } from '@spacepress-admin/views';
import Form from './form';

export default function Inspector() {
	const searchParams = useSearch( { from: '/users/list/$slug' } );

	const { quickEditForm: userForm } = useViewConfig( 'root', 'user' );

	if ( ! searchParams.userIds || searchParams.userIds.length !== 1 ) {
		return null;
	}

	// If quick_edit_form is null, don't show the inspector
	if ( ! userForm ) {
		return null;
	}

	const removeEdit = ( search: Record< string, unknown > ) => ( {
		...search,
		edit: undefined,
	} );

	return (
		<Page
			title={ __( 'Quick Edit', 'spacepress-admin' ) }
			actions={
				<IconButton
					variant="minimal"
					tone="neutral"
					label={ __( 'Close inspector', 'spacepress-admin' ) }
					icon={ close }
					size="compact"
					render={
						<Link to="/users/list/$slug" search={ removeEdit } />
					}
				/>
			}
			showSidebarToggle={ false }
		>
			<Form userId={ searchParams.userIds[ 0 ] } form={ userForm } />
		</Page>
	);
}
