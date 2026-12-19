import { useId } from '@wordpress/element';
import { CheckboxControl, Flex } from '@wordpress/components';
import { getFontFaceVariantName } from './utils';
import FontDemo from './font-demo';
import type { FontFace, FontFamily } from './types';

/**
 * A checkbox row that previews one face of a font family.
 */
export default function FontVariantRow( {
	font,
	face,
	checked,
	onToggle,
}: {
	font: FontFamily;
	face: FontFace;
	checked: boolean;
	onToggle: () => void;
} ) {
	const displayName = font.name + ' ' + getFontFaceVariantName( face );
	const checkboxId = useId();

	return (
		<div className="font-library-modal__font-card">
			<Flex justify="flex-start" align="center" gap="1rem">
				<CheckboxControl
					checked={ checked }
					onChange={ onToggle }
					__nextHasNoMarginBottom
					id={ checkboxId }
				/>
				<label htmlFor={ checkboxId }>
					<FontDemo
						font={ face }
						text={ displayName }
						onClick={ onToggle }
					/>
				</label>
			</Flex>
		</div>
	);
}
