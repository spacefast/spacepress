import { forwardRef } from 'react';
// Import required for TS to locate the underlying types
import type { Combobox as _Combobox } from '@base-ui/react/combobox';
import { __ } from '@wordpress/i18n';
import * as Combobox from '../combobox';
import {
	CreatableList,
	useItemsWithCreatable,
} from '../combobox/creatable-list';
import styles from './style.module.css';
import type { SearchableSelectProps } from './types';
import type { SelectItem } from '../../select-control/types';

/**
 * A searchable single-selection component, with support for
 * a footer item to create new items.
 */
export const SearchableSelect = forwardRef<
	HTMLButtonElement,
	SearchableSelectProps
>( function SearchableSelect(
	{
		children,
		creatableItem,
		emptyContent = __( 'No results found.', 'wpds' ),
		items,
		triggerContent,
		searchPlaceholder = __( 'Search', 'wpds' ),
		'aria-label': ariaLabel,
		'aria-labelledby': ariaLabelledby,
		'aria-describedby': ariaDescribedby,
		...restProps
	},
	ref
) {
	const allItems = useItemsWithCreatable( items, creatableItem );
	return (
		<Combobox.Root< SelectItem, false >
			items={ allItems }
			{ ...restProps }
		>
			<Combobox.Trigger
				ref={ ref }
				aria-label={ ariaLabel }
				aria-labelledby={ ariaLabelledby }
				aria-describedby={ ariaDescribedby }
			>
				{ triggerContent }
			</Combobox.Trigger>

			<Combobox.Popup>
				<div className={ styles[ 'input-wrapper' ] }>
					<Combobox.Input placeholder={ searchPlaceholder } />
				</div>
				<CreatableList
					creatableItem={ creatableItem }
					emptyContent={ emptyContent }
				>
					{ children }
				</CreatableList>
			</Combobox.Popup>
		</Combobox.Root>
	);
} );
