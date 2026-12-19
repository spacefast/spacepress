import { Root } from './root';
import { Label } from './label';
import { Description } from './description';
import type { ControlProps } from '../../../utils/types';

/**
 * The labeled wrapper the form controls share: a field root, its label, the
 * control, and the optional description.
 */
export function ControlField( {
	className,
	label,
	description,
	children,
}: ControlProps & {
	className?: string;
	children: React.ReactNode;
} ) {
	return (
		<Root className={ className }>
			<Label>{ label }</Label>
			{ children }
			{ description && <Description>{ description }</Description> }
		</Root>
	);
}
