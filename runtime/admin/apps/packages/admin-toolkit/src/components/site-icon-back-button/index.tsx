import { __ } from '@wordpress/i18n';
import SiteIconLink from '../site-icon-link';
import './style.scss';

export default function SiteIconBackButton( { to, canRestore }: {
	to: string;
	/** Whether the previous history entry is where `to` leads. */
	canRestore?: () => boolean;
} ) {
	return (
		<SiteIconLink
			to={ to }
			isBackButton
			canRestore={ canRestore }
			aria-label={ __( 'Go back', 'spacepress-admin' ) }
		/>
	);
}
