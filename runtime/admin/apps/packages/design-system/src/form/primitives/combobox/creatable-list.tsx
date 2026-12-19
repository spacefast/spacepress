import { useMemo } from 'react';
import type { ReactNode } from 'react';
import { Collection } from './collection';
import { Empty } from './empty';
import { Item } from './item';
import { List } from './list';
import { ListBody } from './list-body';
import { ListFooter } from './list-footer';
import type { ComboboxCollectionProps } from './types';

type CreatableItem = {
	label: string;
	value: string;
	disabled?: boolean;
};

/**
 * `items` plus the creatable item, memoized so the combobox only rebuilds its
 * collection when either one changes.
 */
export function useItemsWithCreatable< T extends CreatableItem >(
	items: T[] | undefined,
	creatableItem: T | undefined
) {
	return useMemo(
		() => ( creatableItem ? [ ...( items ?? [] ), creatableItem ] : items ),
		[ items, creatableItem ]
	);
}

/**
 * The popup contents shared by the searchable selects: the empty message, the
 * item list without the creatable item, and the creatable item as a footer.
 */
export function CreatableList( {
	children,
	creatableItem,
	emptyContent,
}: {
	children?: ComboboxCollectionProps[ 'children' ];
	creatableItem?: CreatableItem;
	emptyContent: ReactNode;
} ) {
	return (
		<>
			<Empty>{ emptyContent }</Empty>
			<List>
				<ListBody>
					<Collection>
						{ ( item: CreatableItem, ...args ) => {
							if ( item.value === creatableItem?.value ) {
								return null;
							}
							if ( children ) {
								return children( item, ...args );
							}
							return (
								<Item
									key={ item.value }
									value={ item }
									disabled={ item.disabled }
								>
									{ item.label }
								</Item>
							);
						} }
					</Collection>
				</ListBody>
				{ creatableItem && (
					<ListFooter>
						<Item
							variant="creatable"
							value={ creatableItem }
							disabled={ creatableItem.disabled }
						>
							{ creatableItem.label }
						</Item>
					</ListFooter>
				) }
			</List>
		</>
	);
}
