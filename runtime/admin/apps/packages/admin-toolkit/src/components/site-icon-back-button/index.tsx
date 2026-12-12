import { __ } from '@wordpress/i18n';
import SiteIconLink from '../site-icon-link';
import './style.scss';

export default function SiteIconBackButton( { to }: { to: string } ) {
	return (
		<SiteIconLink
			to={ to }
			isBackButton
			aria-label={ __( 'Go back', 'spacepress-admin' ) }
		/>
	);
}
