import { forwardRef } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Button } from '../button';
import { type ActionProps } from './types';

const Action = forwardRef< HTMLButtonElement, ActionProps >(
	function DialogAction( props, ref ) {
		return <Dialog.Close ref={ ref } render={ <Button { ...props } /> } />;
	}
);

export { Action };
