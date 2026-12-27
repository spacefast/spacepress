import { forwardRef } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { close, Icon } from '@wordpress/icons';
import { __ } from '@wordpress/i18n';
import { Button } from '../button';
import { type CloseIconProps } from './types';

const CloseIcon = forwardRef< HTMLButtonElement, CloseIconProps >(
	function DialogCloseIcon( { label, icon, ...props }, ref ) {
		return (
			<Dialog.Close
				ref={ ref }
				render={
					<Button variant="ghost" size="icon" aria-label={ label ?? __( 'Close', 'spacepress-admin' ) } { ...props }>
						<Icon icon={ icon ?? close } size={ 20 } />
					</Button>
				}
			/>
		);
	}
);

export { CloseIcon };
