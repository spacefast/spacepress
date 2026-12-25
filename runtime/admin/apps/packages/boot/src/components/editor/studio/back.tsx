import { SiteIconBackButton } from '@spacepress-admin/admin-toolkit';
import { useSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import { arrowLeft } from '@wordpress/icons';
import { isEmbedded } from '../../../embed';
import { requestNavigation, useNavigationHost } from '../../../host-navigation';
import { returnPath } from '../../../return-link';
import { store as adminStore } from '../../../store';
import { inPages } from '../pages/workspace';
import { Tool } from './ui';

/** Goes back to the page that the editor was opened from. */
export function leavePage() {
	if ( isEmbedded() && window.parent !== window ) {
		window.parent.postMessage( { type: 'spacepress:close-editor' }, window.location.origin );
		return;
	}
	try {
		window.sessionStorage.setItem( 'spacepress:back-to-page', '1' );
	} catch {
		// The hosting bar can restore scroll only if this tab permits storage.
	}
	window.location.assign( returnPath() ?? '/' );
}

export function Back( { postType }: { postType: string } ) {
	const host = useNavigationHost();
	const opened = useSelect( ( select ) => !! select( adminStore ).getDashboardContext().inplace, [] );
	if ( opened ) return <Tool icon={ arrowLeft } label={ __( 'Back to page', 'spacepress-admin' ) } onClick={ leavePage } />;
	if ( host ) return host.compact ? <Tool icon={ arrowLeft } label={ __( 'Go back', 'spacepress-admin' ) } onClick={ () => requestNavigation( 'admin' ) } /> : null;
	return <SiteIconBackButton to={ postType === 'sp_tsx_page' ? '/' : '/types/' + postType } canRestore={ () => ! inPages() } />;
}
