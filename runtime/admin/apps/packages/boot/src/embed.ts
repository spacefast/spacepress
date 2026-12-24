/**
 * Embed mode: a host page frames `/wp-admin/new/<route>?embed=1[&theme=light|dark]`.
 * The admin then renders without its sidebar, keeps `embed` and `theme` on every
 * URL it navigates to (so reloading the frame stays embedded), and follows the
 * host's theme as the host changes it:
 *
 *     frame.contentWindow.postMessage(
 *         { type: 'spacepress:theme', theme: 'dark', colors: { primary: '#82efab' } },
 *         'https://<space-origin>'
 *     );
 *
 * Only messages from the parent window are read, and only when it is the
 * window that frames this page. When the first route renders the admin tells
 * the parent `{ type: 'spacepress:ready', route }`, and `{ type:
 * 'spacepress:route', route }` after each navigation, both sent to `*` with no
 * data beyond the router path (`/wp-admin/new/users/list/all`). It also sends
 * `{ type: 'spacepress:title', title }` when the screen title changes and
 * `{ type: 'spacepress:dirty', dirty }` when unsaved changes appear or clear,
 * so the host can label its frame and warn before navigating away.
 */
import {
	HOST_THEME_PRESETS,
	setHostThemeColorSettings,
} from '@spacepress-admin/admin-toolkit';
import { checkHostContrast } from './host-contrast';

export type HostTheme = 'light' | 'dark';

const KEYS = [ 'embed', 'theme' ] as const;

// Hosts can theme the editor's controls. Never copy a host stylesheet or
// arbitrary property names into the admin or the document being edited.
const COLOR_ROLES = [
	'background', 'foreground', 'muted', 'muted-hover', 'muted-foreground',
	'card', 'popover', 'field', 'border', 'input', 'ring',
	'primary', 'primary-foreground', 'destructive', 'destructive-foreground',
	'destructive-text', 'destructive-soft',
] as const;

let embedded = false;
let theme: HostTheme | undefined;
const hostColors = new Set< string >();

export function isEmbedded(): boolean {
	return embedded;
}

/** `url` as a same-origin relative href: path, query and hash. */
export function relativeHref( url: URL ): string {
	return `${ url.pathname }${ url.search }${ url.hash }`;
}

function parseTheme( value: unknown ): HostTheme | undefined {
	return value === 'light' || value === 'dark' ? value : undefined;
}

function hostColor( value: unknown ): value is string {
	return (
		typeof value === 'string' &&
		value.length <= 256 &&
		/^[a-z0-9#(),.%+/\s-]+$/i.test( value ) &&
		! /\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test( value ) &&
		CSS.supports( 'color', value )
	);
}

/** Each message replaces the palette. A mode-only host keeps the defaults. */
export function applyHostTheme( next: HostTheme | undefined, colors?: unknown ): void {
	theme = next;
	setHostThemeColorSettings( next ? HOST_THEME_PRESETS[ next ] : undefined );
	const root = document.documentElement;
	root.classList.toggle( 'sp-admin-theme-dark', next === 'dark' );
	root.classList.toggle( 'sp-admin-theme-light', next === 'light' );
	root.style.colorScheme = next ?? '';
	const clearHostColor = ( role: string ) => {
		const name = `--sp-admin-${ role }`;
		if ( hostColors.delete( name ) ) {
			root.style.removeProperty( name );
		}
	};
	for ( const role of COLOR_ROLES ) {
		const name = `--sp-admin-${ role }`;
		const color: unknown =
			colors && typeof colors === 'object' && Object.hasOwn( colors, role )
				? Reflect.get( colors, role )
				: undefined;
		if ( hostColor( color ) ) {
			root.style.setProperty( name, color );
			hostColors.add( name );
		} else {
			clearHostColor( role );
		}
	}
	if ( hostColors.size ) {
		checkHostContrast( ( ...roles ) => {
			for ( const role of roles.length ? roles : COLOR_ROLES ) {
				clearHostColor( role );
			}
		} );
	}
}

/** The query the admin keeps on its URLs in embed mode. */
export function embedQuery(): URLSearchParams {
	const query = new URLSearchParams();
	if ( embedded ) {
		query.set( 'embed', '1' );
		if ( theme ) {
			query.set( 'theme', theme );
		}
	}
	return query;
}

/** `href` with the embed query added (embed mode) or untouched. */
export function withEmbedQuery( href: string ): string {
	if ( ! embedded ) {
		return href;
	}
	const url = new URL( href, window.location.origin );
	for ( const [ key, value ] of embedQuery() ) {
		url.searchParams.set( key, value );
	}
	return relativeHref( url );
}

/** `href` without the embed query: routes never see `embed` or `theme`. */
export function withoutEmbedQuery( href: string ): string {
	const url = new URL( href, window.location.origin );
	for ( const key of KEYS ) {
		url.searchParams.delete( key );
	}
	return relativeHref( url );
}

function tellParent( message: Record< string, unknown > ): void {
	if ( window.parent !== window ) {
		window.parent.postMessage( message, '*' );
	}
}

let announced = false;

/**
 * Tells the framing host which route is showing: `spacepress:ready` with the
 * first route the router renders, then `spacepress:route` on each navigation.
 */
export function announceRoute( route: string ): void {
	if ( ! embedded ) {
		return;
	}
	tellParent( {
		type: announced ? 'spacepress:route' : 'spacepress:ready',
		route,
	} );
	announced = true;
}

/** Tells the framing host the current screen title. */
export function announceTitle( title: string ): void {
	if ( embedded ) {
		tellParent( { type: 'spacepress:title', title } );
	}
}

let unsaved = false;

/** Tells the framing host whether the screen has unsaved changes. */
export function announceDirty( dirty: boolean ): void {
	unsaved = dirty;
	if ( embedded ) {
		tellParent( { type: 'spacepress:dirty', dirty } );
	}
}

/**
 * Reads embed mode from the boot context (the page read `?embed=1&theme=`) and
 * starts listening to the host.
 */
export function configureEmbed( context: {
	embed?: unknown;
	theme?: unknown;
} ): void {
	embedded = context.embed === true;
	if ( ! embedded ) {
		return;
	}
	document.documentElement.classList.add( 'is-embedded' );
	applyHostTheme( parseTheme( context.theme ) );
	// Nobody listened before a prepared editor was shown.
	void window.spPrepared?.then( () => announceDirty( unsaved ) );
	window.addEventListener( 'message', ( event: MessageEvent ) => {
		if ( event.source !== window.parent || window.parent === window ) {
			return;
		}
		const data: unknown = event.data;
		if (
			! data ||
			typeof data !== 'object' ||
			( data as { type?: unknown } ).type !== 'spacepress:theme'
		) {
			return;
		}
		const { theme: mode, colors } = data as { theme?: unknown; colors?: unknown };
		const next = parseTheme( mode );
		if ( next ) {
			applyHostTheme( next, colors );
		}
	} );
}
