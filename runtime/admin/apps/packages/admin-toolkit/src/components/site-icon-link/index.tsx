import { Link, privateApis as routePrivateApis } from '@wordpress/route';
import { unlock } from '@spacepress-admin/private-apis';
import { Icon } from '@wordpress/ui';
import { arrowLeft } from '@wordpress/icons';
import SiteIcon from '../site-icon';
import './style.scss';

const { useCanGoBack, useRouter } = unlock( routePrivateApis );

function SiteIconLink( {
	to,
	isBackButton,
	canRestore,
	...props
}: {
	to: string;
	'aria-label': string;
	isBackButton?: boolean;
	canRestore?: () => boolean;
} ) {
	const router = useRouter();
	const canGoBack = useCanGoBack();

	return (
		<Link
			to={ to }
			aria-label={ props[ 'aria-label' ] }
			className="spacepress-admin-site-icon-link"
			data-back={ isBackButton || undefined }
			onClick={ ( event ) => {
				// If possible, restore the previous page with
				// filters etc.
				if (
					canGoBack && isBackButton && canRestore?.() !== false && event.button === 0 &&
					! event.metaKey && ! event.ctrlKey && ! event.shiftKey && ! event.altKey
				) {
					event.preventDefault();
					router.history.back();
				}
			} }
		>
			{ isBackButton ? <Icon icon={ arrowLeft } size={ 22 } aria-hidden /> : <SiteIcon /> }
		</Link>
	);
}

export default SiteIconLink;
