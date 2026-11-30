jest.mock( '@spacepress-admin/admin-toolkit', () => ( {
	HOST_THEME_PRESETS: {
		light: { app: { background: '#fcfcfc' } },
		dark: { app: { background: '#1e1e1e' } },
	},
	setHostThemeColorSettings: jest.fn(),
} ) );

type ReturnLink = typeof import( '../return-link' );
type SiteMod = typeof import( '../site' );
type EmbedMod = typeof import( '../embed' );

function loadModules(): {
	returnLink: ReturnLink;
	site: SiteMod;
	embed: EmbedMod;
} {
	let returnLink: ReturnLink | undefined;
	let site: SiteMod | undefined;
	let embed: EmbedMod | undefined;
	jest.isolateModules( () => {
		site = jest.requireActual< SiteMod >( '../site' );
		embed = jest.requireActual< EmbedMod >( '../embed' );
		returnLink = jest.requireActual< ReturnLink >( '../return-link' );
	} );
	return {
		returnLink: returnLink as ReturnLink,
		site: site as SiteMod,
		embed: embed as EmbedMod,
	};
}

describe( 'return link', () => {
	beforeEach( () => {
		window.history.replaceState( null, '', '/wp-admin/new/' );
	} );

	it( 'validates safe relative site paths including encoded percent literals and rejects unsafe or admin URLs', () => {
		const { returnLink, site } = loadModules();
		site.configureSite( {
			mount_url: 'https://example.test/blog/custom-admin/new/',
			admin_url: 'https://example.test/blog/custom-admin/',
		} );
		expect( returnLink.parseReturnPath( '/' ) ).toBe( '/' );
		expect( returnLink.parseReturnPath( '/posts/hello-world' ) ).toBe(
			'/posts/hello-world'
		);
		expect( returnLink.parseReturnPath( '/posts/100%25-done' ) ).toBe(
			'/posts/100%25-done'
		);
		expect( returnLink.parseReturnPath( '/docs/intro?tab=api#top' ) ).toBe(
			'/docs/intro?tab=api#top'
		);

		// Percent-encoded configured admin prefix matches both raw and decoded inputs.
		site.configureSite( {
			mount_url: 'https://example.test/caf%C3%A9/management/new/',
			admin_url: 'https://example.test/caf%C3%A9/management/',
		} );
		expect( returnLink.parseReturnPath( '/café/management/edit.php' ) ).toBeNull();
		expect( returnLink.parseReturnPath( '/caf%C3%A9/management/edit.php' ) ).toBeNull();

		site.configureSite( {
			mount_url: 'https://example.test/blog/custom-admin/new/',
			admin_url: 'https://example.test/blog/custom-admin/',
		} );
		for ( const bad of [
			'',
			'https://evil.example/phish',
			'//evil.example/phish',
			'/\\evil.example',
			'/posts/../secret',
			'/posts/%2e%2e/secret',
			'/posts/bad%zz',
			'/wp-admin',
			'/wp-admin/new/media',
			'/WP-ADMIN/edit.php',
			'/./wp-admin/edit.php',
			'/blog/custom-admin',
			'/blog/custom-admin/new/posts',
			'/blog/./custom-admin/edit.php',
			'/posts/bad\nheader',
			'/posts/has space',
			'/' + 'a'.repeat( 1025 ),
			null,
			42,
		] ) {
			expect( returnLink.parseReturnPath( bad ) ).toBeNull();
		}
	} );

	it( 'survives SPA navigation and reload via history state, and clears on fresh direct opens', () => {
		const first = loadModules();
		first.returnLink.configureReturnPath( { return_path: '/posts/morning' } );
		expect( first.returnLink.returnPath() ).toBe( '/posts/morning' );

		// Simulate SPA pushState followed by history subscription stamping.
		window.history.pushState( { key: 'media' }, '', '/wp-admin/new/media' );
		first.returnLink.stampReturnPathInHistory();

		// Simulate browser reload on /wp-admin/new/media (history.state preserved).
		const reloaded = loadModules();
		reloaded.returnLink.configureReturnPath( {} );
		expect( reloaded.returnLink.returnPath() ).toBe( '/posts/morning' );

		// Fresh direct open has empty history state and no ?return=.
		window.history.replaceState( null, '', '/wp-admin/new/' );
		const fresh = loadModules();
		fresh.returnLink.configureReturnPath( {} );
		expect( fresh.returnLink.returnPath() ).toBeNull();
	} );

	it( 'does not read or mutate history state in embed mode', () => {
		window.history.replaceState(
			{ spAdminReturnPath: '/posts/morning' },
			'',
			'/wp-admin/new/users?embed=1'
		);
		const { returnLink, embed } = loadModules();
		embed.configureEmbed( { embed: true } );
		returnLink.configureReturnPath( { return_path: '/posts/other' } );
		expect( returnLink.returnPath() ).toBeNull();
		expect( window.history.state ).toEqual( {
			spAdminReturnPath: '/posts/morning',
		} );
	} );

	it( 'parses nested p query without reading fragment text and leaves non-return URLs untouched', () => {
		window.history.replaceState(
			null,
			'',
			'/wp-admin/admin.php?page=spacepress-admin&p=%2Fcollections%2Fposts%2Fhello%3Freturn%3D%252Fposts%252Fhello'
		);
		const first = loadModules();
		first.returnLink.configureReturnPath( {} );
		expect( first.returnLink.returnPath() ).toBe( '/posts/hello' );

		// Fragment text looking like ?return= inside p must be ignored.
		window.history.replaceState(
			null,
			'',
			'/wp-admin/admin.php?page=spacepress-admin&p=%2Fposts%23section%3Freturn%3D%252Fposts%252Ffake'
		);
		const second = loadModules();
		second.returnLink.configureReturnPath( {} );
		expect( second.returnLink.returnPath() ).toBeNull();

		expect(
			second.returnLink.withoutReturnQuery(
				'/wp-admin/new/posts?return=%2Fposts%2Fhello&tab=1'
			)
		).toBe( '/wp-admin/new/posts?tab=1' );
		// URL without return param is returned verbatim without reserializing.
		expect(
			second.returnLink.withoutReturnQuery( '/wp-admin/new/posts?a=1&b=foo%20bar#top' )
		).toBe( '/wp-admin/new/posts?a=1&b=foo%20bar#top' );
	} );

	it( 'resolves return href strictly within the site home origin', () => {
		const { returnLink } = loadModules();
		expect(
			returnLink.resolveReturnHref( 'https://fieldnotes.example/', '/posts/hello' )
		).toBe( 'https://fieldnotes.example/posts/hello' );
		expect(
			returnLink.resolveReturnHref( 'https://fieldnotes.example/', '//evil.example' )
		).toBe( 'https://fieldnotes.example/' );
	} );

	it( 'preserves returnPath in history state across real TanStack Router navigations for both mount and query history', async () => {
		const { __dangerousOptInToUnstableAPIsOnlyForCoreModules } = jest.requireActual< {
			__dangerousOptInToUnstableAPIsOnlyForCoreModules: (
				consent: string,
				mod: string
			) => { unlock: ( apis: unknown ) => Record< string, unknown > };
		} >( '@wordpress/private-apis' );
		const { unlock } = __dangerousOptInToUnstableAPIsOnlyForCoreModules(
			'I acknowledge private features are not for use in themes or plugins and doing so will break in the next version of WordPress.',
			'@wordpress/boot'
		);
		const { privateApis: routePrivateApis } = jest.requireActual<
			typeof import( '@wordpress/route' )
		>( '@wordpress/route' );
		const {
			createRootRoute,
			createRoute,
			createRouter,
			createBrowserHistory,
			parseHref,
		} = unlock( routePrivateApis ) as unknown as {
			createRootRoute: ( opts: Record< string, unknown > ) => {
				addChildren: ( routes: unknown[] ) => unknown;
			};
			createRoute: ( opts: Record< string, unknown > ) => unknown;
			createRouter: ( opts: Record< string, unknown > ) => {
				load: () => Promise< void >;
				navigate: ( opts: { to: string } ) => Promise< void >;
				subscribe: ( event: string, cb: () => void ) => () => void;
				state: { location: { pathname: string } };
			};
			createBrowserHistory: ( opts?: Record< string, unknown > ) => unknown;
			parseHref: ( href: string, state: unknown ) => unknown;
		};

		window.history.replaceState(
			null,
			'',
			'/wp-admin/new/posts?return=%2Fposts%2Fhello'
		);
		const { returnLink } = loadModules();
		returnLink.configureReturnPath( {} );
		expect( returnLink.returnPath() ).toBe( '/posts/hello' );

		const rootRoute = createRootRoute( {} );
		const postsRoute = createRoute( { getParentRoute: () => rootRoute, path: '/posts' } );
		const mediaRoute = createRoute( { getParentRoute: () => rootRoute, path: '/media' } );
		const routeTree = rootRoute.addChildren( [ postsRoute, mediaRoute ] );
		const history = createBrowserHistory( {
			parseLocation: () =>
				parseHref(
					returnLink.withoutReturnQuery(
						`${ window.location.pathname }${ window.location.search }${ window.location.hash }`
					),
					window.history.state
				),
		} );
		const router = createRouter( {
			history,
			routeTree,
			basepath: '/wp-admin/new',
		} );
		router.subscribe( 'onResolved', () => {
			returnLink.stampReturnPathInHistory();
		} );
		await router.load();
		await router.navigate( { to: '/media' } );

		expect( window.location.pathname ).toBe( '/wp-admin/new/media' );
		expect( router.state.location.pathname ).toBe( '/media' );
		expect(
			( window.history.state as Record< string, unknown > )?.spAdminReturnPath
		).toBe( '/posts/hello' );

		// Reloading on /wp-admin/new/media restores returnPath from history.state.
		const reloaded = loadModules();
		reloaded.returnLink.configureReturnPath( {} );
		expect( reloaded.returnLink.returnPath() ).toBe( '/posts/hello' );
	} );
} );
