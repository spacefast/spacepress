import { _x } from '@wordpress/i18n';
import { getSetting } from './get-setting';
import type {
	MultiOriginPalettes,
	GlobalStylesConfig,
	Palette,
	PresetOrigin,
} from '../types';

/**
 * Retrieves color and gradient related settings.
 *
 * The arrays for colors and gradients are made up of color palettes from each
 * origin i.e. "Core", "Theme", and "User".
 *
 * @param settings Global styles settings.
 *
 * @return Color and gradient related settings.
 */
export default function getPalettes(
	settings?: GlobalStylesConfig
): MultiOriginPalettes {
	if ( ! settings ) {
		return {
			disableCustomColors: true,
			disableCustomGradients: true,
			colors: [],
			gradients: [],
			duotones: [],
			hasColorsOrGradients: false,
		};
	}

	const [
		enableCustomColors,
		customColors,
		themeColors,
		defaultColors,
		shouldDisplayDefaultColors,
		enableCustomGradients,
		customGradients,
		themeGradients,
		defaultGradients,
		shouldDisplayDefaultGradients,
		shouldDisplayDefaultDuotones,
		customDuotones,
		themeDuotones,
		defaultDuotones,
	] = [
		'color.custom',
		'color.palette.custom',
		'color.palette.theme',
		'color.palette.default',
		'color.defaultPalette',
		'color.customGradient',
		'color.gradients.custom',
		'color.gradients.theme',
		'color.gradients.default',
		'color.defaultGradients',
		'color.defaultDuotone',
		'color.duotone.custom',
		'color.duotone.theme',
		'color.duotone.default',
	].map( ( path ) => getSetting( settings, path ) );

	const themeName = _x(
		'Theme',
		'Indicates this palette comes from the theme.',
		'spacepress-admin'
	);
	const defaultName = _x(
		'Default',
		'Indicates this palette comes from WordPress.',
		'spacepress-admin'
	);
	const customName = _x(
		'Custom',
		'Indicates this palette is created by the user.',
		'spacepress-admin'
	);

	// Each palette kind lists its non-empty origins in theme, default, custom order.
	const origins = (
		key: 'colors' | 'gradients' | 'duotones',
		entries: [ PresetOrigin, string, unknown ][]
	): Palette[] =>
		entries.flatMap( ( [ slug, name, list ] ) =>
			( list as unknown[] | undefined )?.length
				? [ { name, slug, [ key ]: list } ]
				: []
		);

	const palettes: MultiOriginPalettes = {
		disableCustomColors: ! enableCustomColors,
		disableCustomGradients: ! enableCustomGradients,
		colors: origins( 'colors', [
			[ 'theme', themeName, themeColors ],
			[ 'default', defaultName, shouldDisplayDefaultColors && defaultColors ],
			[ 'custom', customName, customColors ],
		] ),
		gradients: origins( 'gradients', [
			[ 'theme', themeName, themeGradients ],
			[
				'default',
				defaultName,
				shouldDisplayDefaultGradients && defaultGradients,
			],
			[ 'custom', customName, customGradients ],
		] ),
		duotones: origins( 'duotones', [
			[
				'theme',
				_x(
					'Theme',
					'Indicates these duotone filters come from the theme.',
					'spacepress-admin'
				),
				themeDuotones,
			],
			[
				'default',
				_x(
					'Default',
					'Indicates these duotone filters come from WordPress.',
					'spacepress-admin'
				),
				shouldDisplayDefaultDuotones && defaultDuotones,
			],
			[
				'custom',
				_x(
					'Custom',
					'Indicates these doutone filters are created by the user.',
					'spacepress-admin'
				),
				customDuotones,
			],
		] ),
		hasColorsOrGradients: false,
	};

	palettes.hasColorsOrGradients =
		!! palettes.colors?.length || !! palettes.gradients?.length;

	return palettes;
}
