import { useCallback, useSyncExternalStore } from 'react';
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

let darkSchemeQuery: MediaQueryList | undefined;
function darkScheme(): MediaQueryList {
	darkSchemeQuery ??= window.matchMedia( '(prefers-color-scheme: dark)' );
	return darkSchemeQuery;
}

function subscribeScheme( listener: () => void ) {
	const media = darkScheme();
	media.addEventListener( 'change', listener );
	return () => media.removeEventListener( 'change', listener );
}

function systemTheme() {
	return darkScheme().matches
		? HOST_THEME_PRESETS.dark
		: HOST_THEME_PRESETS.light;
}

const { wpModernLight: light, wpModernDark: dark } = THEME_COLOR_PRESETS;
const DEFAULT_PREFERENCES = {
	interfaceTheme: DEFAULT_INTERFACE_THEME,
	interfaceThemeLight: DEFAULT_INTERFACE_THEME_LIGHT,
	interfaceThemeDark: DEFAULT_INTERFACE_THEME_DARK,
	interfaceThemeCustomAppBg: dark.app.background,
	interfaceThemeCustomAppPrimary: dark.app.primary,
	interfaceThemeCustomSidebarBg: dark.sidebar.background,
	interfaceThemeCustomSidebarPrimary: dark.sidebar.primary,
	interfaceThemeLightCustomAppBg: light.app.background,
	interfaceThemeLightCustomAppPrimary: light.app.primary,
	interfaceThemeLightCustomSidebarBg: light.sidebar.background,
	interfaceThemeLightCustomSidebarPrimary: light.sidebar.primary,
	interfaceThemeDarkCustomAppBg: dark.app.background,
	interfaceThemeDarkCustomAppPrimary: dark.app.primary,
	interfaceThemeDarkCustomSidebarBg: dark.sidebar.background,
	interfaceThemeDarkCustomSidebarPrimary: dark.sidebar.primary,
};

type ColorPreferences = typeof DEFAULT_PREFERENCES;

function useColorPreference() {
	const system = useSyncExternalStore( subscribeScheme, systemTheme );
	const hostTheme = useSyncExternalStore( subscribeHostTheme, getHostTheme );
	const { set } = useDispatch( preferencesStore );
	const setPreference = useCallback(
		(
			name: keyof ColorPreferences,
			value: ColorPreferences[ keyof ColorPreferences ]
		) => {
			set( 'core/admin', name, value );
		},
		[ set ]
	);

	return {
		themeColorSettings: hostTheme ?? system,
		preferences: { ...DEFAULT_PREFERENCES },
		setPreference,
	};
}

export default useColorPreference;
