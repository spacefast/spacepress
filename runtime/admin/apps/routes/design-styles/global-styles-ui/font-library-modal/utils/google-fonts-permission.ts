const GOOGLE_FONTS_PERMISSION_KEY = 'wp-font-library-google-fonts-permission';

/** Whether the user allowed the font library to connect to Google Fonts. */
export function getGoogleFontsPermission(): boolean {
	return window.localStorage.getItem( GOOGLE_FONTS_PERMISSION_KEY ) === 'true';
}

/**
 * Grant or revoke the Google Fonts permission, and notify listeners in this window
 * (the native `storage` event only reaches other windows).
 */
export function setGoogleFontsPermission( allowed: boolean ): void {
	window.localStorage.setItem(
		GOOGLE_FONTS_PERMISSION_KEY,
		allowed ? 'true' : 'false'
	);
	window.dispatchEvent( new Event( 'storage' ) );
}
