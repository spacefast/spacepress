import type { ReactNode } from 'react';
// eslint-disable-next-line @spacepress-admin/design-system/use-new-components
import { Stack } from '@spacepress-admin/design-system';

/** Centers its children in a column that fills the surface around it. */
export default function CenteredFill( { children }: { children: ReactNode } ) {
	return (
		<Stack
			direction="column"
			align="center"
			justify="center"
			style={ { height: '100%', width: '100%' } }
			gap={ 2 }
		>
			{ children }
		</Stack>
	);
}
