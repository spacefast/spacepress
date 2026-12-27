import { expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** The WordPress fixture the journeys run against (tests/wp/.harness.json, or `SP_WP_HARNESS`). */
export const harness = JSON.parse(
	readFileSync(
		process.env.SP_WP_HARNESS ??
			fileURLToPath( new URL( '../../../../tests/wp/.harness.json', import.meta.url ) ),
		'utf8'
	)
);
export const site: string = harness.url;

/** Basic-auth headers with a fixture role's application password, for REST requests. */
export function authHeaders( role: string ): { Authorization: string } {
	return {
		Authorization: `Basic ${ Buffer.from( `${ role }:${ harness.users[ role ].appPassword }` ).toString( 'base64' ) }`,
	};
}

/**
 * Fills WordPress's sign-in form on the page that is open and submits it.
 *
 * wp-login.php focuses and selects its username field 200 ms after it loads. Playwright's `fill`
 * focuses a field and then inserts the text into whatever has focus, so when that timer fires in
 * between, the password is typed over the username and the password stays empty; the browser then
 * refuses to submit the form. So both fields are filled until both hold what was typed.
 */
export async function submitSignIn( page: Page, username: string, password: string ): Promise< void > {
	const user = page.locator( '#user_login' );
	const pass = page.locator( '#user_pass' );
	await expect( async () => {
		await user.fill( username );
		await pass.fill( password );
		await expect( user ).toHaveValue( username, { timeout: 250 } );
		await expect( pass ).toHaveValue( password, { timeout: 250 } );
	} ).toPass( { timeout: 15000 } );
	await page.locator( '#wp-submit' ).click();
}

/**
 * Matches SpacePress Admin at `route` (`/`, `/collections/posts`, …) under `site`. A signed-in
 * request for `/wp-admin/new/<route>` answers with wp-admin's query form,
 * `admin.php?page=spacepress-admin&p=<route>` (docs/decisions/2026-12-03-admin-upstream-decoupling.md),
 * and the app's router may write the mount path back; either spelling of that one route matches.
 */
export function adminAt( site: string, route: string ): RegExp {
	const escape = ( text: string ) => text.replace( /[.*+?^${}()|[\]\\]/g, '\\$&' );
	const path = route.startsWith( '/' ) ? route : `/${ route }`;
	const pretty = escape( `${ site }/wp-admin/new${ path }` );
	const query = escape( `${ site }/wp-admin/admin.php?page=spacepress-admin&p=${ encodeURIComponent( path ) }` );
	return new RegExp( `^(?:${ pretty }|${ query })$` );
}

/** The admin route a page shows, from either spelling of its URL (see {@link adminAt}). */
export function adminRoute( url: string ): string {
	const parsed = new URL( url );
	const query = parsed.searchParams.get( 'p' );
	if ( parsed.searchParams.get( 'page' ) === 'spacepress-admin' && query !== null ) {
		return query;
	}
	return parsed.pathname.replace( /^.*\/wp-admin\/new/, '' ) || '/';
}

/** Signs in as a fixture role through wp-login.php, which lands on SpacePress Admin's home. */
export async function signIn( page: Page, role: string ): Promise< void > {
	await page.goto( `${ site }/wp-login.php` );
	await submitSignIn( page, role, `spacepress-test-${ role }` );
	await expect( page ).toHaveURL( adminAt( site, '/' ) );
	// Navigating away before WordPress loads its scripts can leave inline initializers
	// without their dependencies and report page errors in the next journey step.
	await page.waitForLoadState( 'load' );
}
