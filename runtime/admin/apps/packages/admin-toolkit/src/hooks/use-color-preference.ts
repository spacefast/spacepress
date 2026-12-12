import { useSyncExternalStore } from 'react';
import { useDispatch } from '@wordpress/data';
import { store as preferencesStore } from '@wordpress/preferences';

type ColorScheme = 'wpModernLight' | 'wpModernDark' | 'custom';
type InterfaceTheme = 'system' | ColorScheme;
export type ThemeColorSettings = {
	app: { background: string; primary: string };
	sidebar: { background: string; primary: string };
};

// A host page that embeds the admin sets the seeds, so it matches the page
// around it. Without a host the presets below apply.
let hostThemeColorSettings: ThemeColorSettings | undefined;
const hostThemeListeners = new Set< () => void >();

export function setHostThemeColorSettings(
	settings: ThemeColorSettings | undefined
): void {
	hostThemeColorSettings = settings;
	for ( const listener of hostThemeListeners ) listener();
}

function subscribeHostTheme( listener: () => void ): () => void {
	hostThemeListeners.add( listener );
	return () => hostThemeListeners.delete( listener );
}

function getHostTheme(): ThemeColorSettings | undefined {
	return hostThemeColorSettings;
}

const DEFAULT_INTERFACE_THEME: InterfaceTheme = 'wpModernLight';
const DEFAULT_INTERFACE_THEME_LIGHT: ColorScheme = 'wpModernLight';
const DEFAULT_INTERFACE_THEME_DARK: ColorScheme = 'wpModernDark';

const THEME_COLOR_PRESETS = {
	wpModernLight: {
		app: { background: '#ffffff', primary: '#141414' },
		sidebar: { background: '#f6f6f6', primary: '#141414' },
	},
	wpModernDark: {
		app: { background: '#141414', primary: '#ffffff' },
		sidebar: { background: '#202020', primary: '#ffffff' },
	},
};

export const HOST_THEME_PRESETS = {
	light: THEME_COLOR_PRESETS.wpModernLight,
	dark: THEME_COLOR_PRESETS.wpModernDark,
};

function subscribeScheme( listener: () => void ) {
	const media = window.matchMedia( '(prefers-color-scheme: dark)' );
	media.addEventListener( 'change', listener );
	return () => media.removeEventListener( 'change', listener );
}

function systemTheme() {
	return window.matchMedia( '(prefers-color-scheme: dark)' ).matches
		? HOST_THEME_PRESETS.dark
		: HOST_THEME_PRESETS.light;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const PREFERENCE_NAMES = [
	'interfaceTheme',
	'interfaceThemeCustomAppBg',
	'interfaceThemeCustomAppPrimary',
	'interfaceThemeCustomSidebarBg',
	'interfaceThemeCustomSidebarPrimary',
	'interfaceThemeLight',
	'interfaceThemeLightCustomAppBg',
	'interfaceThemeLightCustomAppPrimary',
	'interfaceThemeLightCustomSidebarBg',
	'interfaceThemeLightCustomSidebarPrimary',
	'interfaceThemeDark',
	'interfaceThemeDarkCustomAppBg',
	'interfaceThemeDarkCustomAppPrimary',
	'interfaceThemeDarkCustomSidebarBg',
	'interfaceThemeDarkCustomSidebarPrimary',
] as const;

function createDefaults() {
	return {
		interfaceTheme: DEFAULT_INTERFACE_THEME,
		interfaceThemeLight: DEFAULT_INTERFACE_THEME_LIGHT,
		interfaceThemeDark: DEFAULT_INTERFACE_THEME_DARK,
		interfaceThemeCustomAppBg: THEME_COLOR_PRESETS.wpModernDark.app.background,
		interfaceThemeCustomAppPrimary:
			THEME_COLOR_PRESETS.wpModernDark.app.primary,
		interfaceThemeCustomSidebarBg:
			THEME_COLOR_PRESETS.wpModernDark.sidebar.background,
		interfaceThemeCustomSidebarPrimary:
			THEME_COLOR_PRESETS.wpModernDark.sidebar.primary,
		interfaceThemeLightCustomAppBg:
			THEME_COLOR_PRESETS.wpModernLight.app.background,
		interfaceThemeLightCustomAppPrimary:
			THEME_COLOR_PRESETS.wpModernLight.app.primary,
		interfaceThemeLightCustomSidebarBg:
			THEME_COLOR_PRESETS.wpModernLight.sidebar.background,
		interfaceThemeLightCustomSidebarPrimary:
			THEME_COLOR_PRESETS.wpModernLight.sidebar.primary,
		interfaceThemeDarkCustomAppBg: THEME_COLOR_PRESETS.wpModernDark.app.background,
		interfaceThemeDarkCustomAppPrimary:
			THEME_COLOR_PRESETS.wpModernDark.app.primary,
		interfaceThemeDarkCustomSidebarBg:
			THEME_COLOR_PRESETS.wpModernDark.sidebar.background,
		interfaceThemeDarkCustomSidebarPrimary:
			THEME_COLOR_PRESETS.wpModernDark.sidebar.primary,
	};
}

type ColorPreferences = ReturnType< typeof createDefaults >;

function useColorPreference() {
	const system = useSyncExternalStore( subscribeScheme, systemTheme );
	const hostTheme = useSyncExternalStore( subscribeHostTheme, getHostTheme );
	const { set } = useDispatch( preferencesStore );
	function setPreference(
		name: keyof ColorPreferences,
		value: ColorPreferences[ keyof ColorPreferences ]
	) {
		set( 'core/admin', name, value );
	}

	return {
		themeColorSettings: hostTheme ?? system,
		preferences: createDefaults(),
		setPreference,
	};
}

export default useColorPreference;
