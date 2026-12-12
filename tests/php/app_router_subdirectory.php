<?php

declare(strict_types=1);

/*
 * `sp/app/` on a WordPress that lives in a subdirectory (tests/app_router.rs
 * `app_router_serves_item_pages_under_a_subdirectory`): examples/full-site, built by `spacepress build`,
 * served under `/blog` as WordPress Playground serves every site under `/scope:<id>/`. A note's
 * page (`url: "/notes/:slug"`) must answer at its own URL there too. Prints one JSON object:
 * label => [status, <h1>].
 *
 *   SP_WP_THEMES=1 php tests/php/app_router_subdirectory.php <wp-content dir>
 */

require __DIR__ . '/wp.php';

$site = wpSite(
	'app-subdir',
	array(
		'wpContent' => $argv[1],
		'base'      => '/blog',
	)
);
wp_set_current_user( 1 );
\SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Dawn on the ridge',
		'slug'   => 'dawn-on-the-ridge',
		'status' => 'published',
	)
);
\SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Notes for next week',
		'slug'   => 'notes-for-next-week',
		'status' => 'draft',
	)
);
$note = get_page_by_path( 'dawn-on-the-ridge', OBJECT, 'sp_notes' );
$link = $note instanceof WP_Post ? get_permalink( $note ) : null;
$site->actAs( null );
$site->startServer();
$url = $site->url();

$get        = static function ( string $path ) use ( $url ): array {
	$ch = curl_init( $url . $path );
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 30,
		)
	);
	$body = (string) curl_exec( $ch );
	preg_match( '#<h1[^>]*>(.*?)</h1>#s', $body, $h );
	$location = curl_getinfo( $ch, CURLINFO_REDIRECT_URL ) ?: null;
	return array( (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ), $location ?? html_entity_decode( trim( strip_tags( $h[1] ?? '' ) ), ENT_QUOTES ) );
};
$renderLink = static function ( array $props ): DOMElement {
	$html = new DOMDocument();
	$html->loadHTML( \SpacePress\Render\Markup::link( $props, 'Link' )->html(), LIBXML_NOERROR | LIBXML_NOWARNING );
	return $html->getElementsByTagName( 'a' )->item( 0 );
};
$links      = array();
foreach ( array(
	'path'              => '/notes/dawn-on-the-ridge?q=tea%20time#body',
	'absolute'          => "$url/notes/dawn-on-the-ridge?q=tea%20time#body",
	'home'              => $url,
	'file'              => '/logo.svg?size=2#image',
	'reserved'          => '/wp-login.php?redirect_to=%2Fnotes#login',
	'external'          => 'https://example.test/notes?q=tea#body',
	'protocol relative' => '//example.test/notes',
	'outside home'      => substr( $url, 0, -strlen( '/blog' ) ) . '/blogger/notes',
	'fragment'          => '#body',
	'query'             => '?q=tea#body',
) as $name => $href ) {
	$a              = $renderLink(
		array(
			'href'     => $href,
			'prefetch' => true,
		)
	);
	$links[ $name ] = array(
		'href'     => $a->getAttribute( 'href' ),
		'template' => $a->getAttribute( 'data-sp-template' ),
		'prefetch' => $a->getAttribute( 'data-wp-on--mouseenter' ),
	);
}
$authLinks = array();
$target    = '/notes/dawn-on-the-ridge?q=tea%20time&sort=new#body';
foreach ( array(
	'guest'  => null,
	'member' => 'subscriber',
) as $role => $user ) {
	$site->actAs( $user );
	foreach ( array(
		'protected path'     => array( $target, true ),
		'protected absolute' => array( $url . $target, true ),
		'public path'        => array( $target, false ),
		'external'           => array( 'https://example.test/notes?q=tea#body', true ),
	) as $name => [$href, $requireAuth] ) {
		$a                           = $renderLink(
			array(
				'href'        => $href,
				'requireAuth' => $requireAuth,
				'prefetch'    => true,
			)
		);
		$authLinks[ $role ][ $name ] = array(
			$a->getAttribute( 'href' ),
			$a->getAttribute( 'data-wp-on--click' ),
			$a->getAttribute( 'data-wp-on--mouseenter' ),
			$a->hasAttribute( 'requireauth' ),
		);
	}
}
$site->actAs( null );
$trailing                                    = $GLOBALS['wp_rewrite']->use_trailing_slashes;
$GLOBALS['wp_rewrite']->use_trailing_slashes = false;
$html                                        = new DOMDocument();
$html->loadHTML( \SpacePress\Render\Markup::link( array( 'href' => '/notes/dawn-on-the-ridge/?q=tea#body' ), 'Link' )->html(), LIBXML_NOERROR | LIBXML_NOWARNING );
$links['without slash']                      = $html->getElementsByTagName( 'a' )->item( 0 )->getAttribute( 'href' );
$GLOBALS['wp_rewrite']->use_trailing_slashes = $trailing;
echo json_encode(
	array(
		'url'              => $url,
		'link'             => $link,
		'notes'            => $get( '/notes/' ),
		'note'             => $get( '/notes/dawn-on-the-ridge/' ),
		// The bare spelling redirects to the one address, under the subdirectory too (#462).
		'note bare'        => $get( '/notes/dawn-on-the-ridge' ),
		'draft'            => $get( '/notes/notes-for-next-week/' ),
		'missing'          => $get( '/notes/nope/' ),
		'about'            => $get( '/about/' ),
		'dotted'           => $get( '/release.v1/' ),
		'dotted bare'      => $get( '/release.v1' ),
		// `<Pagination>`'s links are this page's address below the subdirectory, and answer.
		'paged'            => ( static function () use ( $url, $get ): array {
			$ch = curl_init( "$url/paged/" );
			curl_setopt_array(
				$ch,
				array(
					CURLOPT_RETURNTRANSFER => true,
					CURLOPT_TIMEOUT        => 30,
				)
			);
			preg_match( '#<a[^>]*href="([^"]*)"[^>]*rel="next"|<a[^>]*rel="next"[^>]*href="([^"]*)"#', (string) curl_exec( $ch ), $m );
			$next = html_entity_decode( ( $m[1] ?? '' ) . ( $m[2] ?? '' ) );
			return array( $next, $get( str_replace( $url, '', $next ) )[0] );
		} )(),
		'links'            => $links,
		'auth links'       => $authLinks,
		'login for target' => wp_login_url( "$url/notes/dawn-on-the-ridge/?q=tea%20time&sort=new#body" ),
	),
	JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT
), "\n";
$site->destroy();
