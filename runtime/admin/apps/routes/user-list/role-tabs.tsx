// eslint-disable-next-line @spacepress-admin/design-system/use-new-components -- See: ARC-1359
import { Tabs } from '@spacepress-admin/design-system';
import { useViewConfig } from '@spacepress-admin/views';

export const RoleTabs = ( {
	onChange,
	value,
}: {
	onChange: ( role: string ) => void;
	value?: string;
} ) => {
	// Use tabs from PHP config
	const roleTabs = useViewConfig( 'root', 'user' ).tabs.map(
		( tab: { label: string; slug: string } ) => ( {
			label: tab.label,
			value: tab.slug,
		} )
	);

	return (
		<Tabs.Root
			onValueChange={ onChange }
			value={ value ?? roleTabs[ 0 ].value }
		>
			<Tabs.List density="compact">
				{ roleTabs.map(
					( tabItem: { label: string; value: string } ) => (
						<Tabs.Tab value={ tabItem.value } key={ tabItem.label }>
							{ tabItem.label }
						</Tabs.Tab>
					)
				) }
			</Tabs.List>
		</Tabs.Root>
	);
};
