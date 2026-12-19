import { forwardRef } from 'react';
import { Select } from '../primitives';
import { ControlField } from '../primitives/field/control-field';
import { SelectControlSizeContext } from './context';
import { Item } from './item';
import type { SelectControlProps } from './types';

export const SelectControl = forwardRef< HTMLInputElement, SelectControlProps >(
	function SelectControl(
		{
			className,
			children,
			items,
			label,
			description,
			size = 'default',
			triggerContent,
			...restProps
		},
		ref
	) {
		return (
			<ControlField
				className={ className }
				label={ label }
				description={ description }
			>
				<Select.Root items={ items } inputRef={ ref } { ...restProps }>
					<Select.Trigger size={ size }>
						{ triggerContent }
					</Select.Trigger>
					<Select.Popup>
						<SelectControlSizeContext.Provider value={ size }>
							{ children ||
								items?.map( ( item ) => (
									<Item
										key={ item.value }
										value={ item.value }
										label={ item.label }
										disabled={ item.disabled }
									>
										{ item.label }
									</Item>
								) ) }
						</SelectControlSizeContext.Provider>
					</Select.Popup>
				</Select.Root>
			</ControlField>
		);
	}
);
