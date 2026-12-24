<?php

declare(strict_types=1);

/*
 * WordPress's pages route on a site with several languages (tests/compiler.rs
 * `core_creates_a_translated_page_under_its_parent` builds the app): a create that names a language or the
 * page it translates goes through SpacePress's write, and keeps the parent as core's does.
 *
 *   php tests/php/native_translations_test.php <wp-content dir>
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$site   = wpSite(
	'native-translations',
	array(
		'wpContent' => $argv[1],
		'users'     => array( 'ed' => 'editor' ),
		// In-process requests lack the REST URL Polylang uses to select its context.
		'muPlugins' => array( 'polylang-context' => "<?php add_filter('pll_context', static fn (\$class) => \$class ?: 'PLL_REST_Request');" ),
	)
);
$count  = static fn (): int => (int) $site->scalar( "SELECT COUNT(*) FROM {prefix}posts WHERE post_type = 'page'" );
/** @return array{int, int|string, ?int} status, the page's ID or the error's code, its parent */
$create = static function ( array $body ) use ( $site ): array {
	$site->actAs( 'ed' );
	$request = new WP_REST_Request( 'POST', '/wp/v2/pages' );
	$request->set_header( 'Content-Type', 'application/json' );
	$request->set_body( (string) wp_json_encode( $body + array( 'title' => 'A page', 'status' => 'publish' ) ) );
	$response = rest_do_request( $request );
	wp_set_current_user( 0 );
	$data = $response->get_data();
	return array( $response->get_status(), $data['id'] ?? $data['code'], isset( $data['id'] ) ? (int) get_post( $data['id'] )->post_parent : null );
};
[ , $parent ]     = $create( array( 'locale' => 'en' ) );
[ , $translated ] = $create( array( 'locale' => 'de', 'translationOf' => $parent ) );
$child            = $create( array( 'locale' => 'en', 'parent' => $parent ) );
eq( 'a page made in a language is under its parent', array( $child[0], $child[2] ), array( 201, $parent ) );
$other = $create( array( 'locale' => 'de', 'translationOf' => $child[1], 'parent' => $translated ) );
eq( 'and so is a translation', array( $other[0], $other[2] ), array( 201, $translated ) );
eq( 'one without a parent has none', array_slice( $create( array( 'locale' => 'en', 'parent' => 0 ) ), 2 ), array( 0 ) );
$pages = $count();
foreach ( array( 987654, 'x', -3 ) as $wrong ) {
	eq( 'a parent that is not there is refused as core refuses it: ' . wp_json_encode( $wrong ), $create( array( 'locale' => 'en', 'parent' => $wrong ) ), $create( array( 'parent' => $wrong ) ) );
}
eq( 'and no page is made', $count(), $pages );

finish( 'native translations' );
