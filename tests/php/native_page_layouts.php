<?php

declare(strict_types=1);

/*
 * Native WordPress Pages render inside the app's React layout (tests/app_router.rs
 * `native_wordpress_pages_render_inside_react_layouts`): verifies an app's React layout wraps
 * native WordPress Pages and unrouted 404s cleanly with zero Twenty Twenty-Five header/footer,
 * and that `Editing::pages_relevant()` ignores unedited WordPress installer pages.
 *
 *   SP_WP_THEMES=1 php tests/php/native_page_layouts.php <label> <wp-content dir>
 */

require __DIR__ . '/wp.php';

function fetch_page( string $url ): array {
	$ch = curl_init( $url );
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 30,
		)
	);
	$body = (string) curl_exec( $ch );
	return array(
		'status' => (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ),
		'body'   => $body,
	);
}

$site = wpSite( $argv[1], array( 'wpContent' => $argv[2] ) );
wp_set_current_user( 1 );

$plugin = \SpacePress\Wp\Runtime::plugin();
if ( null === $plugin ) {
	throw new RuntimeException( 'Expected SpacePress runtime plugin to be booted.' );
}

// Immediately after WP install: Sample Page (#2) and Privacy Policy (#3) are unedited starter pages.
$relevant_fresh = \SpacePress\Wp\Editing::pages_relevant( $plugin );

// Add a custom native WordPress Page (not backed by page.md or page.tsx).
$custom_id = wp_insert_post(
	array(
		'post_type'    => 'page',
		'post_title'   => 'Legal Notice',
		'post_name'    => 'legal-notice',
		'post_status'  => 'publish',
		'post_content' => '<!-- wp:paragraph --><p>Native WordPress page content.</p><!-- /wp:paragraph -->',
	),
	true
);
if ( is_wp_error( $custom_id ) ) {
	throw new RuntimeException( $custom_id->get_error_message() );
}
$relevant_after_custom = \SpacePress\Wp\Editing::pages_relevant( $plugin );

$site->actAs( null );
$site->startServer();
$url = $site->url();

$summary = static function ( array $res ): array {
	return array(
		'status'        => $res['status'],
		'body'          => $res['body'],
		'hasThemeParts' => str_contains( $res['body'], 'wp-block-template-part' ) || str_contains( $res['body'], 'wp-block-page-list' ),
		'template'      => preg_match( '/data-sp-template="([^"]*)"/', $res['body'], $m ) === 1 ? $m[1] : null,
	);
};

echo json_encode(
	array(
		'stylesheet'            => get_stylesheet(),
		'relevant_fresh'        => $relevant_fresh,
		'relevant_after_custom' => $relevant_after_custom,
		'home'                  => $summary( fetch_page( "$url/" ) ),
		'native_slug'           => $summary( fetch_page( "$url/legal-notice/" ) ),
		'native_id'             => $summary( fetch_page( "$url/?page_id=$custom_id" ) ),
		'missing'               => $summary( fetch_page( "$url/does-not-exist/" ) ),
	),
	JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT
), "\n";
$site->destroy();
