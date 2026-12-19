import { check, aspectRatio as aspectRatioIcon } from '@wordpress/icons';
import { DropdownMenu, MenuGroup, MenuItem } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { useMemo } from '@wordpress/element';
import type { AspectRatioComponentProps, AspectRatio } from './types';
import { presetRatioAsNumber } from './utils';

interface AspectRatioGroupProps {
	aspectRatios: AspectRatio[];
	label?: string;
	onClick: ( item: AspectRatio ) => void;
	selectedAspectRatioSlug?: string;
}

function AspectRatioGroup( {
	aspectRatios,
	label,
	onClick,
	selectedAspectRatioSlug,
}: AspectRatioGroupProps ) {
	return (
		<MenuGroup label={ label }>
			{ aspectRatios.map( ( item ) => {
				const isSelected =
					!! selectedAspectRatioSlug &&
					selectedAspectRatioSlug === item.slug;
				return (
					<MenuItem
						key={ item.slug }
						onClick={ () => onClick( item ) }
						role="menuitemradio"
						isSelected={ isSelected }
						icon={ isSelected ? check : undefined }
					>
						{ item.name }
					</MenuItem>
				);
			} ) }
		</MenuGroup>
	);
}

/**
 * Finds the aspect ratio in the given array of aspect ratios.
 * @param slug   - The slug of the aspect ratio to find.
 * @param ratios - The array of aspect ratios to search through.
 * @return The aspect ratio object if found, otherwise undefined.
 */
function findAspectRatioBySlug( slug: string, ratios: AspectRatio[] ) {
	return ratios.find( ( { slug: ratioSlug } ) => ratioSlug === slug );
}

const EMPTY_ARRAY: AspectRatio[] | [] = [];

export default function AspectRatioDropdown( {
	onChange,
	aspectRatio,
	imageAspectRatios = EMPTY_ARRAY,
	defaultRatios = EMPTY_ARRAY,
	themeRatios = EMPTY_ARRAY,
	displayAspectRatioName = false,
}: AspectRatioComponentProps ) {
	const presets = useMemo(
		() => defaultRatios?.map( presetRatioAsNumber ) ?? [],
		[ defaultRatios ]
	);

	const defaultAspectRatios = useMemo(
		() => [
			...imageAspectRatios,
			...presets.filter( ( { ratio } ) => ratio === 1 ),
		],
		[ imageAspectRatios, presets ]
	);

	const allRatios = useMemo(
		() => [ ...defaultAspectRatios, ...defaultRatios, ...themeRatios ],
		[ defaultAspectRatios, defaultRatios, themeRatios ]
	);

	const groups = useMemo(
		() => [
			{ label: undefined, ratios: defaultAspectRatios, always: true },
			{ label: __( 'Theme', 'spacepress-admin' ), ratios: themeRatios ?? [] },
			{
				label: __( 'Landscape', 'spacepress-admin' ),
				ratios: presets.filter( ( { ratio } ) => ratio > 1 ),
			},
			{
				label: __( 'Portrait', 'spacepress-admin' ),
				ratios: presets.filter( ( { ratio } ) => ratio < 1 ),
			},
		],
		[ defaultAspectRatios, themeRatios, presets ]
	);

	const aspectRatioName = useMemo(
		() =>
			( aspectRatio?.slug
				? findAspectRatioBySlug( aspectRatio.slug, allRatios )?.name
				: undefined ) || __( 'Aspect Ratio', 'spacepress-admin' ),
		[ aspectRatio?.slug, allRatios ]
	);

	return (
		<DropdownMenu
			icon={ aspectRatioIcon }
			label={ __( 'Aspect Ratio', 'spacepress-admin' ) }
			popoverProps={ { placement: 'bottom-start' } }
			text={ displayAspectRatioName ? aspectRatioName : undefined }
			toggleProps={ {
				variant: 'tertiary',
				className:
					'spacepress-admin-media-editor__aspect-ratio-dropdown-button',
			} }
		>
			{ ( { onClose } ) => (
				<>
					{ groups.map(
						( { label, ratios, always } ) =>
							( always || ratios.length > 0 ) && (
								<AspectRatioGroup
									key={ label ?? 'default' }
									label={ label }
									onClick={ ( newAspectRatio ) => {
										onChange( newAspectRatio );
										onClose();
									} }
									aspectRatios={ ratios }
									selectedAspectRatioSlug={ aspectRatio?.slug }
								/>
							)
					) }
				</>
			) }
		</DropdownMenu>
	);
}
