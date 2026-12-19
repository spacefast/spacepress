import { forwardRef } from 'react';
import { Input } from '../primitives';
import { ControlField } from '../primitives/field/control-field';
import type { InputControlProps } from './types';

/**
 * A complete input field with integrated label and description.
 * Built on form primitives with design token styling.
 */
export const InputControl = forwardRef< HTMLInputElement, InputControlProps >(
	function InputControl(
		{ className, label, description, ...restProps },
		ref
	) {
		return (
			<ControlField
				className={ className }
				label={ label }
				description={ description }
			>
				<Input ref={ ref } { ...restProps } />
			</ControlField>
		);
	}
);
