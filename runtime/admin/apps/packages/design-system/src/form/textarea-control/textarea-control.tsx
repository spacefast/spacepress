import { forwardRef } from 'react';
import { Textarea } from '../primitives';
import { ControlField } from '../primitives/field/control-field';
import type { TextareaControlProps } from './types';

/**
 * A complete textarea field with integrated label and description.
 * Built on form primitives with design token styling.
 */
export const TextareaControl = forwardRef<
	HTMLTextAreaElement,
	TextareaControlProps
>( function TextareaControl(
	{ className, label, description, ...restProps },
	ref
) {
	return (
		<ControlField
			className={ className }
			label={ label }
			description={ description }
		>
			<Textarea ref={ ref } { ...restProps } />
		</ControlField>
	);
} );
