import { useContext } from '@wordpress/element';
import { FontLibraryContext } from './context';
import FontVariantRow from './font-variant-row';
import type { FontFace, FontFamily } from './types';

function LibraryFontVariant( {
	face,
	font,
}: {
	face: FontFace;
	font: FontFamily;
} ) {
	const { isFontActivated, toggleActivateFont } =
		useContext( FontLibraryContext );

	const hasFaces = ( font?.fontFace?.length ?? 0 ) > 0;
	const isInstalled = hasFaces
		? isFontActivated(
				font.slug,
				face.fontStyle,
				face.fontWeight,
				font.source
		  )
		: isFontActivated( font.slug, undefined, undefined, font.source );

	const handleToggleActivation = () => {
		if ( hasFaces ) {
			toggleActivateFont( font, face );
			return;
		}
		toggleActivateFont( font );
	};

	return (
		<FontVariantRow
			font={ font }
			face={ face }
			checked={ isInstalled }
			onToggle={ handleToggleActivation }
		/>
	);
}

export default LibraryFontVariant;
