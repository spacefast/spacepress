<?php

declare(strict_types=1);

/*
 * `app_router_serves_pages_on_wordpress` in tests/app_router.rs builds the app-router fixture
 * with the page-access routes and serves it through WordPress with the theme active.
 *
 *   SP_WP_THEMES=1 php tests/php/app_router.php <wp-content dir>
 */

require __DIR__ . '/wp.php';

if ( ( $argv[2] ?? null ) === 'head-hygiene' ) {
	$site = wpSite(
		'head',
		array(
			'wpContent' => $argv[1],
		)
	);
	$site->actAs( null );
	$site->startServer();
	$url = $site->url();

	$get = static fn ( string $target ): array => wpHttp( $target );

	$home     = $get( "$url/" );
	$head     = explode( '</head>', $home['body'] )[0] ?? '';
	$doc      = new DOMDocument();
	$doc->loadHTML( $home['body'], LIBXML_NOERROR | LIBXML_NOWARNING );
	$rss_hrefs  = array();
	$font_hrefs = array();
	$has_rsd    = false;
	$has_short  = false;
	$icons      = array();
	$head_el    = $doc->getElementsByTagName( 'head' )->item( 0 );
	if ( null !== $head_el ) {
		foreach ( $head_el->getElementsByTagName( 'link' ) as $link ) {
			$rel  = $link->getAttribute( 'rel' );
			$type = $link->getAttribute( 'type' );
			$href = $link->getAttribute( 'href' );
			if ( 'alternate' === $rel && 'application/rss+xml' === $type ) {
				$rss_hrefs[] = (string) parse_url( $href, PHP_URL_PATH );
			}
			if ( 'preload' === $rel && 'font' === $link->getAttribute( 'as' ) ) {
				$font_hrefs[] = (string) parse_url( $href, PHP_URL_PATH );
			}
			if ( 'EditURI' === $rel || str_contains( $href, 'xmlrpc.php?rsd' ) ) {
				$has_rsd = true;
			}
			if ( 'shortlink' === $rel ) {
				$has_short = true;
			}
			if ( in_array( $rel, array( 'icon', 'apple-touch-icon' ), true ) ) {
				$icons[] = $rel . ' ' . (string) parse_url( $href, PHP_URL_PATH ) . ( $link->hasAttribute( 'sizes' ) ? ' ' . $link->getAttribute( 'sizes' ) : '' );
			}
		}
	}
	$feed_slash = $get( "$url/feed/" );
	$feed_bare  = $get( "$url/feed" );
	echo json_encode(
		array(
			'homeStatus'    => $home['status'],
			'genericError'  => str_contains( $home['body'], '<h1>Something went wrong.</h1>' ),
			'rssHrefs'      => $rss_hrefs,
			'fontHrefs'     => $font_hrefs,
			'hasRsd'        => $has_rsd,
			'hasShortlink'  => $has_short,
			'icons'         => $icons,
			'tileImage'     => str_contains( $head, 'msapplication-TileImage' ),
			'feedSlash'     => array(
				'status' => $feed_slash['status'],
				'type'   => $feed_slash['headers']['content-type'][0] ?? null,
				'body'   => $feed_slash['body'],
			),
			'feedBare'      => array(
				'status'   => $feed_bare['status'],
				'location' => $feed_bare['headers']['location'][0] ?? null,
				'body'     => $feed_bare['body'],
			),
			'headHasWpFeed' => str_contains( $head, '/feed/' ),
		),
		JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT
	), "\n";
	$site->destroy();
	exit( 0 );
}

// The webhook secret, as a wp-config constant would set it (env() reads constants first).
$site = wpSite(
	'app',
	array(
		'wpContent' => $argv[1],
		'users'     => array(
			'reader' => 'subscriber',
			'chief'  => 'editor',
		),
		'muPlugins' => array(
			'offline'   => "<?php add_filter( 'sp_fetch_resolve', static fn () => array() );",
			'secret'    => "<?php define('APPROUTER_HOOK_SECRET', 'hook-secret');",
			// A CSP plugin that sets up its nonce while scripts are enqueued, and one that prints on
			// the `wp_print_scripts` action (it must run once a page, not once a script).
			'head-hook' => <<<'PHP'
<?php
add_action( 'wp_enqueue_scripts', static function (): void {
	add_filter( 'wp_inline_script_attributes', static fn ( array $attributes ): array => array( 'nonce' => 'fixture-nonce' ) + $attributes );
	add_filter( 'wp_script_attributes', static fn ( array $attributes ): array => array( 'nonce' => 'fixture-nonce' ) + $attributes );
} );
add_action( 'wp_print_scripts', static function (): void { echo '<meta name="print-scripts-hook">'; } );
// A page render a plugin drops: SpacePress's own document then prints the page (`?plain`).
add_filter( 'render_block_sp/page', static fn ( string $html ): string => isset( $_GET['plain'] ) ? '' : $html );
PHP
		),
	)
);
wp_set_current_user( 1 );
\SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Hello',
		'slug'   => 'hello',
		'secret' => 'desk only',
		'status' => 'published',
	)
);
\SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Draft',
		'slug'   => 'draft',
		'status' => 'draft',
	)
);
// What a site owner sets in WordPress: a Global Styles color (the Styles screen, the Site Editor),
// Additional CSS, and a site icon. SpacePress's pages must print each, as the theme's own templates do.
$styles = WP_Theme_JSON_Resolver::get_user_data_from_wp_global_styles( wp_get_theme(), true );
wp_update_post(
	array(
		'ID'           => $styles['ID'],
		'post_content' => wp_json_encode(
			array(
				'version'                     => WP_Theme_JSON::LATEST_SCHEMA,
				'isGlobalStylesUserThemeJSON' => true,
				'settings'                    => array(
					'color' => array(
						'palette' => array(
							'custom' => array(
								array(
									'slug'  => 'brand',
									'color' => '#123456',
									'name'  => 'Brand',
								),
							),
						),
					),
				),
			)
		),
	)
);
wp_update_custom_css_post( '.owner-css { color: #654321; }' );
$icon = wp_insert_attachment(
	array(
		'post_mime_type' => 'image/png',
		'post_title'     => 'icon',
		'post_status'    => 'inherit',
	),
	'icon.png'
);
update_option( 'site_icon', $icon );
$site->actAs( null );
$site->startServer();
$url = $site->url();

// Every request sends a form body, an empty one by default (a GET too), as this suite always has.
function fetch( string $url, string $method = 'GET', array $headers = array(), ?string $body = null ): array {
	return wpHttp( $url, $method, $headers, $body ?? '' );
}

/** The router region's contents and the document title. */
function page( array $r ): array {
	preg_match( '#<title>(.*?)</title>#s', $r['body'], $t );
	preg_match( '#data-wp-router-region="sp/main">(.*)</div><!-- /sp/main -->#s', $r['body'], $m );
	return array(
		'status' => $r['status'],
		'title'  => html_entity_decode( $t[1] ?? '', ENT_QUOTES ),
		'body'   => $m[1] ?? null,
	);
}

// One session per user: the logged-in cookie and a REST nonce minted for the same session token,
// as a browser holds them after signing in.
$sessions = array();
$session  = static function ( string $user ) use ( $site, &$sessions ): array {
	return $sessions[ $user ] ??= array_combine( array( 'cookie', 'nonce' ), $site->browserSession( $user ) );
};
$cookie   = static fn ( string $user ): string => $session( $user )['cookie'];

$access = array();
foreach ( array(
	'guest'  => null,
	'reader' => 'reader',
	'admin'  => 'admin',
) as $viewer => $user ) {
	$headers = null === $user ? array() : array( $cookie( $user ) );
	$listing = fetch( "$url/directory/all/", headers: $headers );
	$doc     = new DOMDocument();
	$doc->loadHTML( $listing['body'], LIBXML_NOERROR | LIBXML_NOWARNING );
	foreach ( ( new DOMXPath( $doc ) )->query( '//main//a' ) as $a ) {
		$access['links'][ $viewer ][ trim( $a->textContent ) ] = array(
			$a->getAttribute( 'href' ),
			$a->hasAttribute( 'data-wp-on--click' ),
			$a->hasAttribute( 'data-wp-on--mouseenter' ),
		);
	}
	$live                               = fetch(
		"$url/wp-json/spacepress/v1/_live",
		'POST',
		array(
			'Content-Type: application/json',
			...$headers,
			...( null === $user ? array() : array( $session( $user )['nonce'] ) ),
		),
		json_encode(
			array(
				'queries' => array(
					array(
						'op'   => 'page',
						'args' => array(
							'url'    => '/office/',
							'region' => 'records',
						),
					),
				),
			)
		)
	);
	$region                             = json_decode( $live['body'], true )['data']['results'][0] ?? array();
	$access['live'][ $viewer ]          = array( $region['error']['status'] ?? $live['status'], str_contains( $region['data']['html'] ?? '', 'Office records' ) );
	$toolsPost                          = fetch( "$url/members/tools/", 'POST', array( ...$headers, ...( null === $user ? array() : array( $session( $user )['nonce'] ) ) ) );
	$access['tools POST'][ $viewer ]    = array( $toolsPost['status'], 'Accepted' === $toolsPost['body'] );
	$queue                              = fetch( "$url/api/editor-queue", headers: $headers );
	$access['queue'][ $viewer ]         = array( $queue['status'], 'Queue' === $queue['body'] );
	$post                               = fetch(
		"$url/checkout/",
		'POST',
		array(
			...$headers,
			...( null === $user ? array() : array( $session( $user )['nonce'] ) ),
		),
		''
	);
	$access['checkout POST'][ $viewer ] = array( $post['status'], 'Order received' === $post['body'] );
	foreach ( array(
		'/office/?view=todo'     => 'Office records',
		'/members/archive/2026/' => 'Member archive',
		'/checkout/'             => 'Checkout',
		'/signed-desk/'          => 'Signed desk',
		'/members/tools/'        => 'Admin tools',
		'/guest/'                => 'Guest preview',
		'/onboarding/'           => 'Admin onboarding',
		'/Team/Lead/'            => 'Staff lead',
		'/team/Lead/'            => 'Member Lead',
		'/team/lead/'            => 'Member lead',
	) as $path => $heading ) {
		$response                               = fetch( $url . $path, headers: $headers );
		$access['pages'][ $viewer ][ $heading ] = array( $response['status'], str_contains( $response['body'], "<h1>$heading</h1>" ) );
		if ( 'guest' === $viewer && 'Guest preview' === $heading ) {
			$access['guest cache'] = $response['headers']['cache-control'][0] ?? null;
		}
		if ( 'guest' === $viewer && 'Office records' === $heading ) {
			$access['direct login'] = array( $response['headers']['location'][0] ?? null, wp_login_url( $url . $path ) );
		}
		if ( 'guest' === $viewer && 'Admin onboarding' === $heading ) {
			$access['guard redirect'] = $response['headers']['location'][0] ?? null;
		}
	}
}
// Another spelling of the address is another page, and never shows the staff's.
foreach ( array( '/team/Lead/', '/team/lead/', '/TEAM/LEAD/', '/Team/lead/', '/team/Lead.md', '/Team/Lead.md' ) as $path ) {
	$access['capitals'][ $path ] = str_contains( fetch( $url . $path )['body'], 'Staff lead' );
}
foreach ( array(
	'Office'  => '/office/?view=todo#queue',
	'Archive' => '/members/archive/2026/',
	'Tools'   => '/members/tools/',
) as $link => $path ) {
	$access['login'][ $link ] = wp_login_url( $url . $path );
}
$pages = \SpacePress\Wp\RoutePages::instance()->pages();
foreach ( array( 'office', 'members/tools' ) as $name ) {
	$access['private pages'][] = isset( $pages[ $name ] ) ? get_post_status( $pages[ $name ] ) : null;
}
foreach ( array(
	'unsigned'       => array(),
	'unsigned admin' => array( $cookie( 'admin' ), $session( 'admin' )['nonce'] ),
	'wrong'          => array( 'X-Hook-Signature: invalid' ),
	'signed'         => array( 'X-Hook-Signature: ' . hash_hmac( 'sha256', 'delivery', 'hook-secret' ) ),
) as $kind => $headers ) {
	$response                       = fetch( "$url/signed-desk/", 'POST', $headers, 'delivery' );
	$access['signed POST'][ $kind ] = array( $response['status'], 'delivery' === $response['body'] );
}
$access['checkout without nonce'] = fetch( "$url/checkout/", 'POST', array( $cookie( 'admin' ) ), '' )['status'];
$access['private twin']           = fetch( "$url/office.md", headers: array( $cookie( 'admin' ) ) )['status'];

// The head as a browser parses it: every link's attributes, the meta tags, the scripts in document
// order before the first stylesheet (with their nonces), each JSON-LD document's parsed value, and
// how often a `wp_print_scripts` hook printed.
$head_of = static function ( string $body ): array {
	$doc = new DOMDocument();
	$doc->loadHTML( $body, LIBXML_NOERROR | LIBXML_NOWARNING );
	$links   = array();
	$meta    = array();
	$scripts = array();
	$json_ld = array();
	$styled  = false;
	foreach ( $doc->getElementsByTagName( 'head' )->item( 0 )->childNodes as $node ) {
		if ( ! $node instanceof DOMElement ) {
			continue;
		}
		if ( 'link' === $node->tagName && $node->getAttribute( 'rel' ) === 'stylesheet' ) {
			$styled = true;
		}
		if ( 'link' === $node->tagName && in_array( $node->getAttribute( 'rel' ), array( 'alternate', 'preload', 'icon' ), true ) ) {
			$attributes = array();
			foreach ( $node->attributes as $attribute ) {
				$attributes[ $attribute->name ] = $attribute->value;
			}
			$links[] = $attributes;
		}
		if ( 'meta' === $node->tagName ) {
			$name = $node->getAttribute( 'property' ) ?: $node->getAttribute( 'name' ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- One of the two names the tag.
			if ( in_array( $name, array( 'viewport', 'theme-color', 'robots' ), true ) || preg_match( '/^(og|twitter):/', $name ) ) {
				$meta[] = array( $name, $node->getAttribute( 'content' ) );
			}
		}
		if ( 'script' === $node->tagName && $node->getAttribute( 'type' ) === 'application/ld+json' ) {
			$json_ld[] = array(
				'raw'   => $node->textContent,
				'value' => json_decode( $node->textContent, true ),
				'nonce' => $node->getAttribute( 'nonce' ),
			);
		} elseif ( 'script' === $node->tagName && $node->getAttribute( 'type' ) !== 'module' && $node->getAttribute( 'type' ) !== 'importmap' ) {
			$scripts[] = array(
				'src'          => $node->getAttribute( 'src' ),
				'inline'       => trim( $node->textContent ),
				'defer'        => $node->hasAttribute( 'defer' ),
				'async'        => $node->hasAttribute( 'async' ),
				'nonce'        => $node->getAttribute( 'nonce' ),
				'beforeStyles' => ! $styled,
			);
		}
	}
	$keep = static fn ( array $s ): bool => str_contains( $s['src'] . $s['inline'], 'hint' ) || str_contains( $s['src'], 'consent' ) || str_contains( $s['src'], 'blocking' ) || str_contains( $s['src'], 'first.js' );
	return array(
		'template'     => $doc->getElementsByTagName( 'body' )->item( 0 )?->getAttribute( 'data-sp-template' ),
		'links'        => $links,
		'meta'         => $meta,
		'scripts'      => array_values( array_filter( $scripts, $keep ) ),
		'jsonLd'       => $json_ld,
		'printHooks'   => substr_count( $body, '<meta name="print-scripts-hook">' ),
	);
};

$form_headers    = array( 'Content-Type: application/x-www-form-urlencoded' );
$home_post       = fetch( "$url/", 'POST', $form_headers, 'title=Fixture' );
$rest_query_post = fetch( "$url/?rest_route=/wp/v2/posts/", 'POST', $form_headers, 'title=Fixture' );
$rest_body_post  = fetch( "$url/", 'POST', $form_headers, 'rest_route=%2Fwp%2Fv2%2Fposts%2F&title=Fixture' );

$home      = fetch( "$url/" );
$downloads = fetch( "$url/downloads/" );
$out       = array(
	'base'                => $url,
	'page access'         => $access,
	'home'                => page( $home ),
	'downloads'           => page( $downloads ),
	'file list styles'    => array(
		'downloads' => substr_count( explode( '</head>', $downloads['body'] )[0], '.sp-file-list > ul {' ),
		'home'      => substr_count( explode( '</head>', $home['body'] )[0], '.sp-file-list > ul {' ),
	),
	'home description'    => str_contains( $home['body'], '<meta data-sp-description name="description" content="Notes.">' ),
	'home cache'          => $home['headers']['cache-control'] ?? null,
	'router module'       => str_contains( $home['body'], 'sp/Render/client/router.js' ),
	'note'                => page( fetch( "$url/notes/hello/" ) ),
	'note canonical'      => (bool) preg_match( '#<link rel="canonical" href="' . preg_quote( $url, '#' ) . '/notes/hello/">#', fetch( "$url/notes/hello/" )['body'] ),
	// The layout's Open Graph type, card and link, with the page's image and link added.
	'note social'         => ( static function ( string $body ): array {
		preg_match_all( '#<meta (?:property|name)="((?:og|twitter):[a-z]+)" content="([^"]*)">#', $body, $meta, PREG_SET_ORDER );
		preg_match_all( '#<link rel="(describedby|alternate)" href="([^"]*)" type="([^"]*)">#', $body, $links, PREG_SET_ORDER );
		$doc = new DOMDocument();
		$doc->loadHTML( $body, LIBXML_NOERROR | LIBXML_NOWARNING );
		$modules = array();
		foreach ( ( new DOMXPath( $doc ) )->query( '//script[starts-with(@id, "spacepress-app-script-")][@type="module"]' ) as $script ) {
			// The router loads a module on client navigation only when core marks it so.
			$options   = json_decode( $script->getAttribute( 'data-wp-router-options' ), true );
			$modules[] = array( $script->getAttribute( 'src' ), ( $options['loadOnClientNavigation'] ?? false ) === true );
		}
		return array(
			'meta'    => array_map( static fn ( $m ) => array( $m[1], html_entity_decode( $m[2], ENT_QUOTES ) ), $meta ),
			'links'   => array_map( static fn ( $m ) => array_slice( $m, 1 ), $links ),
			'scripts' => $modules,
		);
	} )( fetch( "$url/notes/hello/" )['body'] ),
	'note head'           => $head_of( fetch( "$url/notes/hello/" )['body'] ),
	// The same page in SpacePress's own document, which prints its early tags itself.
	'note plain head'     => $head_of( fetch( "$url/notes/hello/?plain=1" )['body'] ),
	// Computed metadata a literal would refuse: the page fails (500) and prints none of it.
	'computed head'       => ( static function () use ( $url, $head_of ): array {
		$out = array();
		foreach ( array( 'ok', 'comment', 'close', 'both', 'deferInline', 'badSrc', 'badStrategy', 'jsonFn', 'jsonNested', 'robots', 'graph', 'badGraphUrl', 'ogImage', 'lang' ) as $case ) {
			$response     = fetch( "$url/head/$case/" );
			$out[ $case ] = array(
				$response['status'],
				str_contains( $response['body'], 'void "<!--"' ) || str_contains( $response['body'], "void '</SCRIPT>'" ) || str_contains( $response['body'], 'javascript:alert' ),
			);
		}
		// An absent card inherits the layout's. An explicit openGraph.image wins on the same page.
		$card = static fn ( string $body ): ?string => array_column( $head_of( $body )['meta'], 1, 0 )['og:image'] ?? null;
		$ok   = fetch( "$url/head/ok/" )['body'];
		$out['inherited']    = str_contains( $ok, 'dataset.hint' );
		$out['layoutCard']   = $card( $ok );
		// The language of the document, and of the region a <Link> navigation swaps.
		$language             = static fn ( string $body ): array => array(
			preg_match( '/<html\b[^>]*\blang="([^"]*)"/', $body, $m ) === 1 ? $m[1] : null,
			preg_match( '/<html\b[^>]*\bdir="([^"]*)"/', $body, $m ) === 1 ? $m[1] : null,
			preg_match( '/<div\b[^>]*\bdata-sp-lang="([^"]*)" data-sp-dir="([^"]*)"[^>]*\bdata-wp-router-region=/', $body, $m ) === 1 ? "$m[1] $m[2]" : null,
		);
		$out['spanish']       = $language( fetch( "$url/head/spanish/" )['body'] );
		$out['arabic']        = $language( fetch( "$url/head/arabic/" )['body'] );
		$out['azeri']         = $language( fetch( "$url/head/azeri/" )['body'] );
		$out['digits']        = $language( fetch( "$url/head/digits/" )['body'] );
		$out['site language'] = $language( $ok );
		$out['explicitCard'] = $card( fetch( "$url/head/bothImages/" )['body'] );
		// openGraph.url prints og:url on a noindex page, which has no canonical (#738).
		$out['graphUrl'] = array_column( $head_of( fetch( "$url/head/graphUrl/" )['body'] )['meta'], 1, 0 )['og:url'] ?? null;
		return $out;
	} )(),
	// The `og:url` of each tests/fixtures/page-urls.json entry, literal and computed.
	'card urls'           => ( static function () use ( $url, $head_of ): array {
		$urls = json_decode( (string) file_get_contents( dirname( __DIR__ ) . '/fixtures/page-urls.json' ), true );
		$out  = array();
		foreach ( array_keys( $urls['accepted'] ) as $i ) {
			foreach ( array( 'og-literal' => "u$i/x", 'og-computed' => "u$i" ) as $route => $at ) {
				$out[ $route ][ $i ] = array_column( $head_of( fetch( "$url/$route/$at/" )['body'] )['meta'], 1, 0 )['og:url'] ?? null;
			}
		}
		foreach ( array_keys( $urls['refused'] ) as $i ) {
			$out['refused'][ $i ] = fetch( "$url/og-computed/u" . ( count( $urls['accepted'] ) + $i ) . '/' )['status'];
		}
		return $out;
	} )(),
	'note as editor'      => page( fetch( "$url/notes/hello/", headers: array( $cookie( 'chief' ) ) ) ),
	'draft'               => page( fetch( "$url/notes/draft/" ) ),
	'missing'             => page( fetch( "$url/notes/nope/" ) ),
	'unrouted'            => page( fetch( "$url/no/such/page/" ) ),
	'search'              => page( fetch( "$url/notes/?page=3&q=tea" ) ),
	'search defaults'     => page( fetch( "$url/notes/?page=abc" ) ),
	// `<Pagination>` on page 6 of 12, reached from a URL with another argument and a flash marker.
	'pagination'          => ( static function () use ( $url ): array {
		$doc = new DOMDocument();
		$doc->loadHTML( (string) fetch( "$url/notes/?q=tea&page=6&_flash=abcdefabcdef" )['body'], LIBXML_NOERROR | LIBXML_NOWARNING );
		$x   = new DOMXPath( $doc );
		$nav = $x->query( '//nav[@class="spacepress-pagination"]' )->item( 0 );
		$out = array(
			'label' => $nav?->getAttribute( 'aria-label' ),
			'items' => array(),
		);
		foreach ( null === $nav ? array() : $x->query( './/li', $nav ) as $li ) {
			$a              = $x->query( './/a', $li )->item( 0 );
			$current        = $x->query( './/*[@aria-current="page"]', $li )->item( 0 );
			$out['items'][] = trim( $li->textContent ) . ( $a ? ' ' . parse_url( $a->getAttribute( 'href' ), PHP_URL_PATH ) . '?' . parse_url( $a->getAttribute( 'href' ), PHP_URL_QUERY ) . ( $a->getAttribute( 'rel' ) ? ' rel=' . $a->getAttribute( 'rel' ) : '' ) : '' ) . ( $current ? ' current' : '' );
		}
		return $out;
	} )(),
	'pagination first'    => ( static function () use ( $url ): array {
		$doc = new DOMDocument();
		$doc->loadHTML( (string) fetch( "$url/notes/" )['body'], LIBXML_NOERROR | LIBXML_NOWARNING );
		$x = new DOMXPath( $doc );
		return array_map( static fn ( $li ) => trim( $li->textContent ), iterator_to_array( $x->query( '//nav[@class="spacepress-pagination"]//li' ) ) );
	} )(),
	'search noindex'      => str_contains( fetch( "$url/notes/" )['body'], 'noindex' ),
	'group'               => page( fetch( "$url/about/" ) ),
	'docs index'          => page( fetch( "$url/docs/" ) ),
	'docs deep'           => page( fetch( "$url/docs/a/b/" ) ),
	'guard anonymous'     => array( fetch( "$url/account/" )['status'], str_contains( ( fetch( "$url/account/" )['headers']['location'][0] ?? '' ), 'wp-login.php' ) ),
	'guard subscriber'    => page( fetch( "$url/account/", headers: array( $cookie( 'reader' ) ) ) ),
	'broken'              => page( fetch( "$url/broken/" ) ),
	'api'                 => array( fetch( "$url/api/notes" )['status'], fetch( "$url/api/notes" )['body'] ),
	'api capitals'        => array( fetch( "$url/api/noteCount" )['body'], fetch( "$url/api/notecount" )['status'] ),
	'download failure'    => ( static function () use ( $url ): array {
		$r = fetch( "$url/downloads/" . str_repeat( '0', 64 ) . '/guide.pdf' );
		return array( $r['status'], json_decode( $r['body'], true )['code'] ?? null, $r['headers']['cache-control'][0] ?? null, str_contains( $r['body'], 'origin.example.test' ) );
	} )(),
	'api method'          => fetch( "$url/api/notes", 'DELETE' )['status'],
	// A route.ts answers a browser's preflight, so another site may send it JSON; without one it is a 405.
	'api preflight'       => ( static function () use ( $url ): array {
		$ask = array( 'Origin: https://other.example', 'Access-Control-Request-Method: POST', 'Access-Control-Request-Headers: content-type' );
		$r   = fetch( "$url/api/echo", 'OPTIONS', $ask );
		return array( $r['status'], $r['headers']['access-control-allow-origin'][0] ?? null, $r['headers']['access-control-allow-headers'][0] ?? null, $r['body'], fetch( "$url/api/notes", 'OPTIONS', $ask )['status'] );
	} )(),
	'home POST'           => array( $home_post['status'], json_decode( $home_post['body'], true )['code'] ?? null ),
	'query REST POST'     => array( $rest_query_post['status'], json_decode( $rest_query_post['body'], true )['code'] ?? null ),
	'body REST POST'      => array( $rest_body_post['status'], json_decode( $rest_body_post['body'], true )['code'] ?? null ),
	// The page's handler guard restricts POST to subscribers, with the REST nonce as every cookie write needs.
	'page POST anonymous' => fetch( "$url/notes/hello/", 'POST', array( 'Content-Type: application/x-www-form-urlencoded' ), 'x=1' )['status'],
	'page POST'           => ( function () use ( $url, $session ): array {
		$r = fetch( "$url/notes/hello/", 'POST', array( $session( 'reader' )['cookie'], $session( 'reader' )['nonce'] ), 'x=1' );
		return array( $r['status'], $r['headers']['location'][0] ?? null );
	} )(),
	// A signed webhook: a wrong signature is refused, the right one runs as the system (it counts the draft).
	'webhook unsigned'    => fetch( "$url/webhooks/notify", 'POST', array(), 'ping' )['status'],
	'webhook bad'         => fetch( "$url/webhooks/notify", 'POST', array( 'X-Hook-Signature: ' . str_repeat( '0', 64 ) ), 'ping' )['status'],
	'webhook'             => ( function () use ( $url ): array {
		$r = fetch( "$url/webhooks/notify", 'POST', array( 'X-Hook-Signature: ' . hash_hmac( 'sha256', 'ping', 'hook-secret' ) ), 'ping' );
		return array( $r['status'], $r['body'] );
	} )(),
	'HEAD'                => array( fetch( "$url/", 'HEAD' )['status'], fetch( "$url/", 'HEAD' )['body'] ),
	// The app router must leave REST, feeds and reserved paths to WordPress.
	// Markdown twins of app pages (rendering.md §5): the page's own output, never its layout's
	// navigation, rendered as an anonymous visitor; advertised by the HTML page.
	'twin home'           => array( fetch( "$url/index.md" )['status'], fetch( "$url/index.md" )['body'], fetch( "$url/index.md" )['headers']['content-type'][0] ?? null ),
	'twin note'           => array( fetch( "$url/notes/hello.md" )['status'], fetch( "$url/notes/hello.md" )['body'] ),
	'twin note as editor' => fetch( "$url/notes/hello.md", headers: array( $cookie( 'chief' ) ) )['body'],
	'twin draft'          => fetch( "$url/notes/draft.md" )['status'],
	'twin guarded'        => fetch( "$url/account.md", headers: array( $cookie( 'reader' ) ) )['status'],
	'twin link'           => array( fetch( "$url/notes/hello/" )['headers']['link'] ?? array(), str_contains( fetch( "$url/notes/hello/" )['body'], '<link rel="alternate" type="text/markdown" href="' . $url . '/notes/hello.md"' ) ),
	'llms'                => fetch( "$url/llms.txt" )['body'],
	'rest'                => fetch( "$url/wp-json/" )['status'],
	'feed'                => fetch( "$url/feed/" )['status'],
	'reserved'            => str_contains( fetch( "$url/wp-content/nothing-here" )['body'], 'No such page' ),
	// Capability-driven <head>: custom-collection apps omit WordPress's default feeds, RSD and shortlink.
	'head hygiene'        => ( static function ( string $home_head, string $note_head ) use ( $url ): array {
		return array(
			'home has wp feed'          => str_contains( $home_head, '/feed/' ),
			'home has comments feed'    => str_contains( $home_head, '/comments/feed/' ),
			'home has rsd'              => str_contains( $home_head, 'EditURI' ) || str_contains( $home_head, 'xmlrpc.php?rsd' ),
			'home has shortlink'        => str_contains( $home_head, 'rel="shortlink"' ) || str_contains( $home_head, "rel='shortlink'" ),
			'note has wp feed'          => str_contains( $note_head, '"' . $url . '/feed/"' ),
			// A kind with a permalink has its own feed, linked from its items' pages.
			'note has kind feed'        => 1 === preg_match_all( '#<link rel="alternate" type="application/rss\+xml" title="[^"]*" href="' . preg_quote( $url . '/notes/feed/rss2/', '#' ) . '" />#', $note_head ),
			'note has comments feed'    => str_contains( $note_head, '/comments/feed/' ),
			'note has rsd'              => str_contains( $note_head, 'EditURI' ) || str_contains( $note_head, 'xmlrpc.php?rsd' ),
			'note has shortlink'        => str_contains( $note_head, 'rel="shortlink"' ) || str_contains( $note_head, "rel='shortlink'" ),
		);
	} )( explode( '</head>', $home['body'] )[0], explode( '</head>', fetch( "$url/notes/hello/" )['body'] )[0] ),
	// The root layout declares its own icon, so WordPress's site icon isn't printed too.
	'styles'              => ( static function ( string $head ): array {
		return array(
			'site icon'   => (bool) preg_match( '#<link rel="icon" href="[^"]*/uploads/[^"]*icon\.png"#', $head ),
			'layout icon' => 1 === preg_match_all( '#<link rel="icon"#', $head ),
		);
	} )( explode( '</head>', fetch( "$url/notes/hello/" )['body'] )[0] ),
);
// A route without a handler, an error page or an image has none to look up.
$out['null offsets'] = array_values( preg_grep( '/array offset/', explode( "\n", $site->debugLog() ) ) );
echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT ), "\n";
$site->destroy();
