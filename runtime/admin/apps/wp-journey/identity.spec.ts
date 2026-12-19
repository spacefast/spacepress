import { test, expect } from '@playwright/test';
import { adminAt, harness, site, submitSignIn } from './sign-in';

test( 'standalone Identity searches the displayed date and sorts chronologically', async ( { page } ) => {
	// Nine- and ten-digit seconds sort backwards as strings.
	await page.route( '**/admin/organizations', ( route ) => route.fulfill( {
		json: { data: [
			{ id: 'a', name: 'Later', created_at: String( Date.UTC( 2027, 3, 3 ) / 1000 ) },
			{ id: 'b', name: 'Earlier', created_at: String( Date.UTC( 2000, 9, 20 ) / 1000 ) },
		] },
	} ) );
	await page.goto( `${ site }/wp-admin/admin.php?page=spacepress-identity` );
	await submitSignIn( page, 'admin', 'spacepress-test-admin' );
	await page.getByRole( 'link', { name: 'Organizations', exact: true } ).click();
	const table = page.getByRole( 'table' );
	const names = table.getByRole( 'cell' ).filter( { hasText: /^(Earlier|Later)$/ } );
	await expect( names ).toHaveText( [ 'Later', 'Earlier' ] );
	await page.getByRole( 'button', { name: 'Created at', exact: true } ).click();
	await page.getByRole( 'menuitemradio', { name: 'Sort ascending' } ).click();
	await expect( names ).toHaveText( [ 'Earlier', 'Later' ] );
	const date = await table.getByRole( 'cell' ).filter( { hasText: /2027/ } ).innerText();
	await page.getByPlaceholder( 'Search', { exact: true } ).fill( date );
	await expect( names ).toHaveText( [ 'Later' ] );
} );

test( 'standalone Identity keeps an application draft across sections and clears it after registration', async ( { page } ) => {
	const draft = {
		name: 'Journal',
		redirect_uri: 'https://journal.example/callback',
		origin: 'https://journal.example',
	};
	let release = () => {};
	const pending = new Promise< void >( ( resolve ) => { release = resolve; } );
	let registered = false;
	let retries = 0;
	await page.route( '**/admin/applications', async ( route ) => {
		if ( route.request().method() === 'GET' ) {
			return route.fulfill( { json: { data: registered ? [
				{ id: 'journal', name: draft.name, enabled: 1, redirects: [ draft.redirect_uri ] },
			] : [] } } );
		}
		if ( retries++ < 3 ) {
			return route.fulfill( { status: 503, json: { error: { message: 'Please retry.' } } } );
		}
		await pending;
		registered = true;
		await route.fulfill( { json: { data: { id: 'journal' } } } );
	} );
	await page.goto( `${ site }/wp-admin/admin.php?page=spacepress-identity` );
	await submitSignIn( page, 'admin', 'spacepress-test-admin' );
	const nav = page.getByRole( 'navigation', { name: 'Identity' } );
	const applications = nav.getByRole( 'link', { name: 'Applications' } );
	const people = nav.getByRole( 'link', { name: 'People' } );
	const open = page.getByRole( 'button', { name: 'Register application' } );
	const name = page.getByLabel( 'Application name', { exact: true } );
	const callback = page.getByLabel( 'Callback URL', { exact: true } );
	const origin = page.getByLabel( 'Application origin', { exact: true } );
	const register = page.getByRole( 'button', { name: 'Register', exact: true } );
	const submit = async () => {
		const request = page.waitForRequest( ( req ) =>
			req.method() === 'POST' && req.url().endsWith( '/admin/applications' )
		);
		await register.click();
		return ( await request ).postDataJSON();
	};
	await applications.click();
	await open.click();
	await name.fill( draft.name );
	await callback.fill( draft.redirect_uri );
	await origin.fill( draft.origin );
	const initial = await submit();
	expect( initial ).toEqual( { ...draft, idempotency_key: expect.any( String ) } );
	await expect( page.getByRole( 'alert' ) ).toHaveText( 'Please retry.' );
	await people.click();
	await expect( name ).toHaveCount( 0 );
	await applications.click();
	await expect( name ).toHaveValue( draft.name );
	await expect( callback ).toHaveValue( draft.redirect_uri );
	await expect( origin ).toHaveValue( draft.origin );
	expect( await submit() ).toEqual( initial );
	await expect( page.getByRole( 'alert' ) ).toHaveText( 'Please retry.' );
	await callback.fill( 'https://journal.example/updated' );
	const changed = await submit();
	expect( changed.redirect_uri ).toBe( 'https://journal.example/updated' );
	expect( changed.idempotency_key ).not.toBe( initial.idempotency_key );
	await expect( page.getByRole( 'alert' ) ).toHaveText( 'Please retry.' );
	await callback.fill( draft.redirect_uri );
	try {
		expect( await submit() ).toEqual( initial );
		await people.click();
		await expect( name ).toHaveCount( 0 );
		await applications.click();
		await expect( register ).toBeDisabled();
	} finally {
		release();
	}
	await expect( page.getByRole( 'cell', { name: draft.name, exact: true } ) ).toBeVisible();
	await open.click();
	await expect( name ).toHaveValue( '' );
	await expect( callback ).toHaveValue( '' );
	await expect( origin ).toHaveValue( '' );
} );

test( 'standalone Identity keeps application rows out of People and returns to the dashboard', async ( { page } ) => {
	const errors: string[] = [];
	page.on( 'pageerror', ( error ) => errors.push( error.message ) );
	await page.goto( `${ site }/wp-admin/admin.php?page=spacepress-identity` );
	await submitSignIn( page, 'admin', 'spacepress-test-admin' );

	const nav = page.getByRole( 'navigation', { name: 'Identity' } );
	const table = page.getByRole( 'table' );
	await expect( table.getByRole( 'cell' ).first() ).toBeVisible();
	await nav.getByRole( 'link', { name: 'Applications' } ).click();
	const app = table.getByRole( 'row' ).filter( { hasText: harness.identity.clientId } );
	await expect( app.getByText( `${ site }/auth/callback`, { exact: true } ) ).toBeVisible();
	await expect( app.getByText( 'Enabled', { exact: true } ) ).toBeVisible();

	const register = page.getByRole( 'button', { name: 'Register application' } );
	await register.click();
	await page.getByLabel( 'Application name', { exact: true } ).press( 'Escape' );
	await expect( register ).toBeFocused();
	await register.click();

	// Applications rows have no emails. They used to crash the People view
	// during the render before its request completed, even on mobile.
	await nav.getByRole( 'link', { name: 'People' } ).click();
	await expect( table.getByRole( 'columnheader', { name: /emails/i } ) ).toBeVisible();
	await expect( table.getByRole( 'cell' ).first() ).toBeVisible();
	await expect( app ).toHaveCount( 0 );
	await expect( page.getByLabel( 'Application name', { exact: true } ) ).toHaveCount( 0 );
	await expect( page.locator( '#wpadminbar' ) ).toBeHidden();
	await page.setViewportSize( { width: 390, height: 844 } );
	await expect( page.getByRole( 'grid' ).getByRole( 'row' ).first() ).toBeVisible();
	await nav.getByRole( 'link', { name: 'Applications' } ).click();
	const mobileApp = page.getByRole( 'grid' ).getByRole( 'row' ).filter( { hasText: harness.identity.clientId } );
	const appName = 'SpacePress development';
	const toggleName = async () => {
		await page.getByRole( 'button', { name: 'View options', exact: true } ).click();
		await page.locator( '.dataviews-view-config' ).getByRole( 'button', { name: 'Name', exact: true } ).click();
		await page.keyboard.press( 'Escape' );
	};
	// Hiding the mobile title keeps ID as a labelled property and Name as a desktop column.
	await expect( mobileApp ).toContainText( appName );
	await toggleName();
	await expect( mobileApp ).not.toContainText( appName );
	await page.reload();
	await expect( mobileApp.locator( '.zi-field-label' ).filter( { hasText: /^ID$/ } ) ).toBeVisible();
	await expect( mobileApp ).not.toContainText( appName );
	await page.setViewportSize( { width: 1280, height: 800 } );
	await expect( table.getByRole( 'columnheader', { name: /name/i } ) ).toBeVisible();
	await expect( app.getByText( appName, { exact: true } ) ).toBeVisible();
	await page.setViewportSize( { width: 390, height: 844 } );
	await expect( mobileApp ).toBeVisible();
	await expect( mobileApp ).not.toContainText( appName );
	await toggleName();
	await expect( mobileApp ).toContainText( appName );
	await mobileApp.getByRole( 'button', { name: 'Actions' } ).click();
	await expect( page.getByRole( 'menuitem', { name: 'Disable application' } ) ).toBeVisible();
	await page.keyboard.press( 'Escape' );
	await expect( page.getByRole( 'link', { name: /Open account portal/ } ) ).toHaveAttribute( 'href', `${ site }/identity` );
	await page.getByRole( 'link', { name: 'Dashboard', exact: true } ).click();
	await expect( page ).toHaveURL( adminAt( site, '/' ) );
	expect( errors ).toEqual( [] );
} );
