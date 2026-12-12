import { useNavigate } from '@wordpress/route';
import { IconButton } from '@wordpress/ui';
import { seen } from '@wordpress/icons';
import { __ } from '@wordpress/i18n';
import { useSelect, useDispatch } from '@wordpress/data';
import { store as preferencesStore } from '@wordpress/preferences';

export default function PreviewButton( { path }: { path: string } ) {
	const navigate = useNavigate( { from: path } );
	const { set } = useDispatch( preferencesStore );
	const showCanvas = useSelect(
		( select ) => select( preferencesStore ).get( 'core/settings-route', 'showCanvas' ),
		[]
	) ?? true;

	return (
		<IconButton
			aria-pressed={ showCanvas }
			tone="neutral"
			variant="minimal"
			icon={ seen }
			label={ __( 'Preview', 'spacepress-admin' ) }
			onClick={ async () => {
				await set( 'core/settings-route', 'showCanvas', ! showCanvas );
				// Reload this route so its canvas follows the new preference.
				navigate( { to: path } );
			} }
			size="compact"
		/>
	);
}
