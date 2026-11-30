type ReturnLink = typeof import( '../return-link' );

function load(): ReturnLink {
	let mod: ReturnLink | undefined;
	jest.isolateModules( () => {
		mod = jest.requireActual< ReturnLink >( '../return-link' );
	} );
	return mod as ReturnLink;
}

describe( 'return link', () => {
	beforeEach( () => {
		window.sessionStorage.clear();
		window.history.replaceState( null, '', '/wp-admin/new/' );
		Object.defineProperty( document, 'referrer', {
			value: '',
			configurable: true,
		} );
	} );

	it( 'validates safe relative site paths and rejects unsafe or admin URLs', () => {
		const mod = load();
		expect( mod.parseReturnPath( '/' ) ).toBe( '/' );
		expect( mod.parseReturnPath( '/posts/hello-world' ) ).toBe(
			'/posts/hello-world'
		);
		expect( mod.parseReturnPath( '/docs/intro?tab=api#top' ) ).toBe(
			'/docs/intro?tab=api#top'
		);

		for ( const bad of [
			'',
			'https://evil.example/phish',
			'//evil.example/phish',
			'/\\evil.example',
			'/posts/../secret',
			'/posts/%2e%2e/secret',
			'/wp-admin',
			'/wp-admin/new/media',
			'/WP-ADMIN/edit.php',
			'/posts/bad\nheader',
			'/posts/has space',
			'/' + 'a'.repeat( 1025 ),
			null,
			42,
		] ) {
			expect( mod.parseReturnPath( bad ) ).toBeNull();
		}
	} );

	it( 'reads return path from boot context or URL query and keeps it across admin reloads', () => {
		const first = load();
		first.configureReturnPath( { return_path: '/posts/morning' } );
		expect( first.returnPath() ).toBe( '/posts/morning' );

		// Same-origin admin reload retains sessionStorage value.
		Object.defineProperty( document, 'referrer', {
			value: `${ window.location.origin }/wp-admin/new/media`,
			configurable: true,
		} );
		const reloaded = load();
		reloaded.configureReturnPath( {} );
		expect( reloaded.returnPath() ).toBe( '/posts/morning' );

		// Fresh direct open clears any stale sessionStorage value.
		Object.defineProperty( document, 'referrer', {
			value: '',
			configurable: true,
		} );
		const fresh = load();
		fresh.configureReturnPath( {} );
		expect( fresh.returnPath() ).toBeNull();
	} );

	it( 'reads return path from nested p query form and strips it with withoutReturnQuery', () => {
		window.history.replaceState(
			null,
			'',
			'/wp-admin/admin.php?page=spacepress-admin&p=%2Fcollections%2Fposts%2Fhello%3Freturn%3D%252Fposts%252Fhello'
		);
		const mod = load();
		mod.configureReturnPath( {} );
		expect( mod.returnPath() ).toBe( '/posts/hello' );
		expect(
			mod.withoutReturnQuery( '/wp-admin/new/posts?return=%2Fposts%2Fhello&tab=1' )
		).toBe( '/wp-admin/new/posts?tab=1' );
	} );

	it( 'resolves return href strictly within the site home origin', () => {
		const mod = load();
		expect(
			mod.resolveReturnHref( 'https://fieldnotes.example/', '/posts/hello' )
		).toBe( 'https://fieldnotes.example/posts/hello' );
		expect(
			mod.resolveReturnHref( 'https://fieldnotes.example/', '//evil.example' )
		).toBe( 'https://fieldnotes.example/' );
	} );
} );
