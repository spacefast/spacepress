import FontVariantRow from './font-variant-row';
import type { CollectionFontVariantProps } from './types';

function CollectionFontVariant( {
	face,
	font,
	handleToggleVariant,
	selected,
}: CollectionFontVariantProps ) {
	const handleToggleActivation = () => {
		if ( font?.fontFace ) {
			handleToggleVariant( font, face );
			return;
		}
		handleToggleVariant( font );
	};

	return (
		<FontVariantRow
			font={ font }
			face={ face }
			checked={ selected }
			onToggle={ handleToggleActivation }
		/>
	);
}

export default CollectionFontVariant;
