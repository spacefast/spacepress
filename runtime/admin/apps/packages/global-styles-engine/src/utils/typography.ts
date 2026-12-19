import type {
	TypographyPreset,
	GlobalStylesSettings,
	FluidTypographySettings,
} from '../types';
import {
	getTypographyValueAndUnit,
	getComputedFluidTypographyValue,
} from './fluid';

function isFluidTypographyEnabled( typographySettings?: { fluid?: any } ) {
	const fluidSettings = typographySettings?.fluid;
	return (
		true === fluidSettings ||
		( fluidSettings &&
			typeof fluidSettings === 'object' &&
			Object.keys( fluidSettings ).length > 0 )
	);
}

/**
 * Returns fluid typography settings from theme.json setting object.
 *
 * @param settings            Theme.json settings
 * @param settings.typography Theme.json typography settings
 * @param settings.layout     Theme.json layout settings
 * @return Fluid typography settings
 */
export function getFluidTypographyOptionsFromSettings(
	settings: GlobalStylesSettings
): { fluid?: FluidTypographySettings | boolean | undefined } {
	const typographySettings = settings?.typography ?? {};
	const layoutSettings = settings?.layout;
	const defaultMaxViewportWidth = getTypographyValueAndUnit(
		layoutSettings?.wideSize
	)
		? layoutSettings?.wideSize
		: null;
	return isFluidTypographyEnabled( typographySettings ) &&
		defaultMaxViewportWidth
		? {
				fluid: {
					maxViewportWidth: defaultMaxViewportWidth,
					...( typeof typographySettings.fluid === 'object'
						? typographySettings.fluid
						: {} ),
				},
		  }
		: {
				fluid: typographySettings?.fluid,
		  };
}

/**
 * Returns a font-size value based on a given font-size preset.
 * Takes into account fluid typography parameters and attempts to return a css formula depending on available, valid values.
 *
 * The Core PHP equivalent is wp_get_typography_font_size_value().
 *
 * @param preset   A typography preset object containing size and fluid properties.
 * @param settings Global styles settings object containing typography and layout settings.
 *
 * @return A font-size value or the value of preset.size.
 */
export function getTypographyFontSizeValue(
	preset: TypographyPreset,
	settings: GlobalStylesSettings
) {
	const { size: defaultSize } = preset;

	/*
	 * Catch falsy values and 0/'0'. Fluid calculations cannot be performed on `0`.
	 * Also return early when a preset font size explicitly disables fluid typography with `false`.
	 */
	if ( ! defaultSize || '0' === defaultSize || false === preset?.fluid ) {
		return defaultSize;
	}

	/*
	 * Return early when fluid typography is disabled in the settings, and there
	 * are no local settings to enable it for the individual preset.
	 *
	 * If this condition isn't met, either the settings or individual preset settings
	 * have enabled fluid typography.
	 */
	if (
		! isFluidTypographyEnabled( settings?.typography ) &&
		! isFluidTypographyEnabled( preset )
	) {
		return defaultSize;
	}

	const fluidSetting = getFluidTypographyOptionsFromSettings( settings )?.fluid;
	const fluid = typeof fluidSetting === 'object' ? fluidSetting : undefined;
	const presetFluid =
		typeof preset.fluid === 'object' ? preset.fluid : undefined;

	const fluidFontSizeValue = getComputedFluidTypographyValue( {
		minimumFontSize: presetFluid?.min,
		maximumFontSize: presetFluid?.max,
		fontSize: defaultSize,
		minimumFontSizeLimit: fluid?.minFontSize,
		maximumViewportWidth: fluid?.maxViewportWidth,
		minimumViewportWidth: fluid?.minViewportWidth,
	} );

	if ( !! fluidFontSizeValue ) {
		return fluidFontSizeValue;
	}

	return defaultSize;
}
