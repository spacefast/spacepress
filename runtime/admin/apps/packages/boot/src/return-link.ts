import { siteConfig } from './site';

const STORAGE_KEY = 'spacepress-admin:return-path';
const MAX_LENGTH = 1024;
const UNSAFE_CHARS = /[\\\x00-\x20\x7f]/;
const TRAVERSAL_SEGMENT = /(?:^|\/)\.\.(?:\/|$)/;
const ADMIN_PATH = /^\/wp-admin(?:\/|$)/i;

let currentReturnPath: string | null = null;

/**
 * Validates a relative live-site path passed via `?return=/posts/hello`.
 * Rejects protocol-relative URLs, backslashes, control/whitespace characters,
 * traversal segments, and wp-admin paths so the back link stays same-origin.
 */
export function parseReturnPath( value: unknown ): string | null {
	if ( typeof value !== 'string' ) {
		return null;
	}
	const trimmed = value.trim();
	if (
		! trimmed ||
		trimmed.length > MAX_LENGTH ||
		! trimmed.startsWith( '/' ) ||
		trimmed.startsWith( '//' ) ||
		UNSAFE_CHARS.test( trimmed )
	) {
		return null;
	}
	let pathname = trimmed.split( /[?#]/, 1 )[ 0 ] ?? '';
	for ( let i = 0; i < 4; i++ ) {
		try {
			const decoded = decodeURIComponent( pathname );
			if ( decoded === pathname ) {
				break;
			}
			pathname = decoded;
		} catch {
			return null;
		}
	}
	if (
		TRAVERSAL_SEGMENT.test( pathname ) ||
		UNSAFE_CHARS.test( pathname ) ||
		ADMIN_PATH.test( pathname )
	) {
		return null;
	}
	return trimmed;
}

function readReturnFromSearch( search: string ): string | null {
	const params = new URLSearchParams( search );
	const direct = parseReturnPath( params.get( 'return' ) );
	if ( direct ) {
		return direct;
	}
	const routeParam = params.get( 'p' );
	if ( routeParam ) {
		const queryIndex = routeParam.indexOf( '?' );
		if ( queryIndex >= 0 ) {
			const nested = new URLSearchParams(
				routeParam.slice( queryIndex + 1 )
			);
			return parseReturnPath( nested.get( 'return' ) );
		}
	}
	return null;
}

function isSameOriginAdminReferrer( referrer: string ): boolean {
	if ( ! referrer ) {
		return false;
	}
	try {
		const parsed = new URL( referrer );
		if ( parsed.origin !== window.location.origin ) {
			return false;
		}
		const { mountPath, adminUrl } = siteConfig();
		const adminPath = new URL( adminUrl, window.location.origin ).pathname;
		return (
			parsed.pathname === mountPath ||
			parsed.pathname.startsWith( `${ mountPath }/` ) ||
			parsed.pathname.startsWith( adminPath )
		);
	} catch {
		return false;
	}
}

function readStoredReturnPath(): string | null {
	try {
		return parseReturnPath( window.sessionStorage.getItem( STORAGE_KEY ) );
	} catch {
		return null;
	}
}

function writeStoredReturnPath( path: string | null ): void {
	try {
		if ( path ) {
			window.sessionStorage.setItem( STORAGE_KEY, path );
		} else {
			window.sessionStorage.removeItem( STORAGE_KEY );
		}
	} catch {
		// Private browsing or blocked storage keeps the in-memory value only.
	}
}

/**
 * Configures the live-site return path from boot context or URL query.
 * Preserves the return path across admin reloads in the same tab, and clears
 * any previous return path when the admin is opened directly without `?return=`.
 */
export function configureReturnPath(
	context: Record< string, unknown > = {}
): void {
	const explicit =
		parseReturnPath( context.return_path ) ??
		readReturnFromSearch( window.location.search );
	if ( explicit ) {
		currentReturnPath = explicit;
		writeStoredReturnPath( explicit );
		return;
	}
	if ( isSameOriginAdminReferrer( document.referrer ) ) {
		currentReturnPath = readStoredReturnPath();
		return;
	}
	currentReturnPath = null;
	writeStoredReturnPath( null );
}

export function returnPath(): string | null {
	return currentReturnPath;
}

/** Resolves a validated relative return path against the site home origin. */
export function resolveReturnHref(
	homeUrl: string | undefined,
	path: string
): string {
	const fallback = homeUrl ?? '/';
	const valid = parseReturnPath( path );
	if ( ! valid ) {
		return fallback;
	}
	try {
		const base = new URL( fallback, window.location.origin );
		const resolved = new URL( valid, base.origin );
		return resolved.origin === base.origin ? resolved.href : fallback;
	} catch {
		return fallback;
	}
}

/** Removes the `return` query parameter so routes never see it as search state. */
export function withoutReturnQuery( href: string ): string {
	const url = new URL( href, window.location.origin );
	url.searchParams.delete( 'return' );
	return `${ url.pathname }${ url.search }${ url.hash }`;
}
