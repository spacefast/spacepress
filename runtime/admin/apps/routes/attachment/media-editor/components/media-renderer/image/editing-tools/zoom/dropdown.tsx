import { DropdownMenu } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { search } from '@wordpress/icons';
import ZoomRange from './range';

export default function ZoomDropdown( {
	label,
	zoom,
	onChange,
}: {
	label: string;
	zoom: number;
	onChange: ( value: number ) => void;
} ) {
	return (
		<DropdownMenu
			className="spacepress-admin-media-editor__zoom-dropdown"
			icon={ search }
			label={ __( 'Zoom', 'spacepress-admin' ) }
			popoverProps={ {
				placement: 'bottom-start',
				className: 'spacepress-admin-media-editor__zoom-dropdown-popover',
			} }
			toggleProps={ {
				variant: 'tertiary',
				className: 'spacepress-admin-media-editor__zoom-dropdown-button',
			} }
		>
			{ () => (
				<ZoomRange
					label={ label }
					zoom={ zoom }
					onChange={ onChange }
					showLabel={ false }
				/>
			) }
		</DropdownMenu>
	);
}
