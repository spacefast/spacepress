import { Combobox as _Combobox } from '@base-ui/react/combobox';
import type { ComboboxRootProps } from './types';

/**
 * Low-level primitive for a combobox that has an associated selection state,
 * for single or multiple selection.
 */
export function Root< Value, Multiple extends boolean | undefined = false >(
	props: ComboboxRootProps< Value, Multiple >
) {
	return <_Combobox.Root { ...props } />;
}
