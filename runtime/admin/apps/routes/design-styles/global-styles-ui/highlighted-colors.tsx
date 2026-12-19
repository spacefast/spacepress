import { __unstableMotion as motion } from '@wordpress/components';
import type { Color } from '@spacepress-admin/global-styles-engine';

interface HighlightedColorsProps {
	colors: Color[];
	normalizedColorSwatchSize: number;
	ratio: number;
}

export default function HighlightedColors( {
	colors,
	normalizedColorSwatchSize,
	ratio,
}: HighlightedColorsProps ) {
	const scaledSwatchSize = normalizedColorSwatchSize * ratio;
	return colors.map( ( { slug, color }, index ) => (
		<motion.div
			key={ `${ slug }-${ index }` }
			style={ {
				height: scaledSwatchSize,
				width: scaledSwatchSize,
				background: color,
				borderRadius: scaledSwatchSize / 2,
			} }
			animate={ {
				scale: 1,
				opacity: 1,
			} }
			initial={ {
				scale: 0.1,
				opacity: 0,
			} }
			transition={ {
				delay: index === 1 ? 0.2 : 0.1,
			} }
		/>
	) );
}
