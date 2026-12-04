<?php

declare(strict_types=1);

/*
 * Generated frontend asset directories in `public/` (`spacepress-assets/`, `spacepress-styles/`,
 * `typedpress-styles/`) are kept out of document-root symlinks, cleaned up on a runtime-only
 * upgrade via the symlink policy fingerprint, and still answered at their legacy root URLs by
 * `PublicFiles::serve_fallback()` (tests/app_router.rs
 * `generated_public_asset_dirs_skip_symlinks_and_fallback_cleanly`).
 *
 *   SP_WP_THEMES=1 php tests/php/public_generated_fallback.php <wp-content dir>
 */

require __DIR__ . '/wp.php';

$site = wpSite( 'public-generated-fallback', array( 'wpContent' => $argv[1] ) );
$site->startServer();
$url = $site->url();

function fetch( string $url, string $method = 'GET', array $headers = array() ): array {
	$ch  = curl_init( $url );
	$out = array();
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_PATH_AS_IS     => true,
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 60,
			CURLOPT_CUSTOMREQUEST  => $method,
			CURLOPT_NOBODY         => 'HEAD' === $method,
			CURLOPT_HTTPHEADER     => $headers,
			CURLOPT_HEADERFUNCTION => static function ( $ch, string $line ) use ( &$out ): int {
				if ( str_contains( $line, ':' ) ) {
					[$name, $value]                     = explode( ':', $line, 2 );
					$out[ strtolower( trim( $name ) ) ] = trim( $value );
				}

				return strlen( $line );
			},
		)
	);
	$body = (string) curl_exec( $ch );

	return array(
		'status'  => (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ),
		'type'    => $out['content-type'] ?? null,
		'body'    => $body,
		'headers' => $out,
	);
}

$public_root   = $site->dir . '/public-root';
$plugin_public = $site->content . '/plugins/spacepress-app-legacyassets/public';

$style_rel          = 'spacepress-styles/assets/app-a1b2c3d4.css';
$unhashed_style_rel = 'spacepress-styles/assets/app.css';
$default2_style_rel = 'spacepress-styles/assets/app-default2.css';
$descendant_rel     = 'spacepress-styles/assets/child/app-a1b2c3d4.css';
$nested_public_rel  = 'spacepress-styles/assets/public/spacepress-styles/assets/app-a1b2c3d4.css';
$sibling_style_rel  = 'spacepress-styles/custom/app-a1b2c3d4.css';
$asset_rel          = 'spacepress-assets/assets/main-Bx7kP9_2.js';
$unhashed_asset_rel = 'spacepress-assets/assets/my-custom-component.js';
$mobilev2_asset_rel = 'spacepress-assets/assets/ui-mobilev2.js';
$island_rel         = 'spacepress-islands/assets/counter-Bx7kP9_2.js';
$typed_style_rel    = 'typedpress-styles/assets/theme-7890abcd.css';

$initial_option = get_option( \SpacePress\Wp\PublicFiles::SYMLINKS_OPTION );

$out = array(
	'initial' => array(
		'logoSymlinked'        => is_link( $public_root . '/logo.svg' ),
		'stylesSymlinked'      => is_link( $public_root . '/' . $style_rel ),
		'assetsSymlinked'      => is_link( $public_root . '/' . $asset_rel ),
		'typedStylesSymlinked' => is_link( $public_root . '/' . $typed_style_rel ),
		'stylesDirExists'      => is_dir( $public_root . '/spacepress-styles' ),
		'assetsDirExists'      => is_dir( $public_root . '/spacepress-assets' ),
		'typedStylesDirExists' => is_dir( $public_root . '/typedpress-styles' ),
		'policyPresent'        => is_array( $initial_option ) && is_string( $initial_option['policy'] ?? null ) && '' !== $initial_option['policy'],
		'recordedLinks'        => is_array( $initial_option ) && is_array( $initial_option['links'] ?? null ) ? $initial_option['links'] : null,
	),
);

// Simulate a runtime-only upgrade from an older runtime: manifest hash, routes, source, and root
// are unchanged, `pending` is false, there is no `policy` field, and the document root still holds
// previously managed symlinks for generated asset directories.
foreach ( array( 'spacepress-styles/assets', 'spacepress-assets/assets', 'typedpress-styles/assets' ) as $dir ) {
	mkdir( $public_root . '/' . $dir, 0755, true );
}
foreach ( array( $style_rel, $asset_rel, $typed_style_rel ) as $rel ) {
	symlink( (string) realpath( $plugin_public . '/' . $rel ), $public_root . '/' . $rel );
}
$legacy_option = is_array( $initial_option ) ? $initial_option : array();
unset( $legacy_option['policy'] );
$legacy_option['links']   = array( 'logo.svg', $style_rel, $asset_rel, $typed_style_rel );
$legacy_option['dirs']    = array(
	'spacepress-styles',
	'spacepress-styles/assets',
	'spacepress-assets',
	'spacepress-assets/assets',
	'typedpress-styles',
	'typedpress-styles/assets',
);
$legacy_option['pending'] = false;
update_option( \SpacePress\Wp\PublicFiles::SYMLINKS_OPTION, $legacy_option, true );

$out['plantedBeforeUpgrade'] = array(
	'stylesSymlinked'      => is_link( $public_root . '/' . $style_rel ),
	'assetsSymlinked'      => is_link( $public_root . '/' . $asset_rel ),
	'typedStylesSymlinked' => is_link( $public_root . '/' . $typed_style_rel ),
);

// A normal WordPress request triggers `init` -> `PublicFiles::maybe_sync_symlinks()`, which sees
// the missing policy marker and removes the stale symlinks without any manifest or route change.
$home = fetch( "$url/" );

clearstatcache( true );
wp_cache_delete( 'alloptions', 'options' );
wp_cache_delete( \SpacePress\Wp\PublicFiles::SYMLINKS_OPTION, 'options' );
$upgraded_option = get_option( \SpacePress\Wp\PublicFiles::SYMLINKS_OPTION );

$out['afterRuntimeUpgrade'] = array(
	'homeStatus'            => $home['status'],
	'stylesRemoved'         => ! is_link( $public_root . '/' . $style_rel ) && ! file_exists( $public_root . '/' . $style_rel ),
	'assetsRemoved'         => ! is_link( $public_root . '/' . $asset_rel ) && ! file_exists( $public_root . '/' . $asset_rel ),
	'typedStylesRemoved'    => ! is_link( $public_root . '/' . $typed_style_rel ) && ! file_exists( $public_root . '/' . $typed_style_rel ),
	'stylesDirRemoved'      => ! is_dir( $public_root . '/spacepress-styles' ),
	'assetsDirRemoved'      => ! is_dir( $public_root . '/spacepress-assets' ),
	'typedStylesDirRemoved' => ! is_dir( $public_root . '/typedpress-styles' ),
	'logoStillSymlinked'    => is_link( $public_root . '/logo.svg' ),
	'policyRestored'        => is_array( $upgraded_option ) && is_string( $upgraded_option['policy'] ?? null ) && '' !== $upgraded_option['policy'],
	'recordedLinks'         => is_array( $upgraded_option ) && is_array( $upgraded_option['links'] ?? null ) ? $upgraded_option['links'] : null,
);

// Legacy root URLs still resolve cleanly via `PublicFiles::serve_fallback()` even without symlinks.
$style_resp          = fetch( "$url/$style_rel" );
$unhashed_style_resp = fetch( "$url/$unhashed_style_rel" );
$default2_style_resp = fetch( "$url/$default2_style_rel" );
$descendant_resp     = fetch( "$url/$descendant_rel" );
$nested_public_resp  = fetch( "$url/$nested_public_rel" );
$sibling_style_resp  = fetch( "$url/$sibling_style_rel" );
$asset_resp          = fetch( "$url/$asset_rel" );
$unhashed_asset_resp = fetch( "$url/$unhashed_asset_rel" );
$mobilev2_asset_resp = fetch( "$url/$mobilev2_asset_rel" );
$island_resp         = fetch( "$url/$island_rel" );
$typed_style_resp    = fetch( "$url/$typed_style_rel" );
$style_head          = fetch( "$url/$style_rel", 'HEAD' );
$etag                = $style_resp['headers']['etag'] ?? '';
$style_304           = fetch( "$url/$style_rel", 'GET', array( "If-None-Match: $etag" ) );
$missing_resp        = fetch( "$url/spacepress-styles/assets/missing.css/" );

// Verify the emitted directory-scoped Apache <If> regexes via PCRE match ONLY direct recorded files.
$styles_htaccess  = (string) file_get_contents( $plugin_public . '/spacepress-styles/assets/.htaccess' );
$htaccess_matches = array();
if ( preg_match( '/<If "%\{REQUEST_FILENAME\} =~ m#([^#]+)# && !\(%\{REQUEST_FILENAME\} =~ m#([^#]+)#\)">/', $styles_htaccess, $m ) === 1 ) {
	$allow_pattern = '#' . $m[1] . '#';
	$deny_pattern  = '#' . $m[2] . '#';
	foreach ( array(
		'/public/spacepress-styles/assets/app-a1b2c3d4.css',
		'/public/spacepress-styles/assets/child/app-a1b2c3d4.css',
		'/public/spacepress-styles/assets/public/spacepress-styles/assets/app-a1b2c3d4.css',
		'/public/spacepress-styles/assets/app.css',
		'/public/spacepress-styles/assets/app-default2.css',
		'/public/spacepress-styles/assets/ui-mobilev2.js',
		'/public/spacepress-styles/assets/my-custom-component.js',
		'/public/spacepress-styles/assets/app-a1b2c3d4.css.map',
	) as $sample ) {
		$full                        = '/var/www/html/wp-content/plugins/spacepress-app-legacyassets' . $sample;
		$htaccess_matches[ $sample ] = preg_match( $allow_pattern, $full ) === 1 && preg_match( $deny_pattern, $full ) === 0;
	}
}

$out['fallback'] = array(
	'style'             => array(
		'status'  => $style_resp['status'],
		'type'    => $style_resp['type'],
		'body'    => $style_resp['body'],
		'cache'   => $style_resp['headers']['cache-control'] ?? null,
		'nosniff' => $style_resp['headers']['x-content-type-options'] ?? null,
		'cors'    => $style_resp['headers']['access-control-allow-origin'] ?? null,
		'hasEtag' => '' !== $etag,
	),
	'unhashedStyle'     => array(
		'status'  => $unhashed_style_resp['status'],
		'type'    => $unhashed_style_resp['type'],
		'body'    => $unhashed_style_resp['body'],
		'cache'   => $unhashed_style_resp['headers']['cache-control'] ?? null,
		'nosniff' => $unhashed_style_resp['headers']['x-content-type-options'] ?? null,
	),
	'default2Style'     => array(
		'status'  => $default2_style_resp['status'],
		'type'    => $default2_style_resp['type'],
		'body'    => $default2_style_resp['body'],
		'cache'   => $default2_style_resp['headers']['cache-control'] ?? null,
		'nosniff' => $default2_style_resp['headers']['x-content-type-options'] ?? null,
	),
	'descendantStyle'   => array(
		'status'  => $descendant_resp['status'],
		'type'    => $descendant_resp['type'],
		'body'    => $descendant_resp['body'],
		'cache'   => $descendant_resp['headers']['cache-control'] ?? null,
		'nosniff' => $descendant_resp['headers']['x-content-type-options'] ?? null,
	),
	'nestedPublicStyle' => array(
		'status'  => $nested_public_resp['status'],
		'type'    => $nested_public_resp['type'],
		'body'    => $nested_public_resp['body'],
		'cache'   => $nested_public_resp['headers']['cache-control'] ?? null,
		'nosniff' => $nested_public_resp['headers']['x-content-type-options'] ?? null,
	),
	'siblingStyle'      => array(
		'status'  => $sibling_style_resp['status'],
		'type'    => $sibling_style_resp['type'],
		'body'    => $sibling_style_resp['body'],
		'cache'   => $sibling_style_resp['headers']['cache-control'] ?? null,
		'nosniff' => $sibling_style_resp['headers']['x-content-type-options'] ?? null,
	),
	'asset'           => array(
		'status'  => $asset_resp['status'],
		'type'    => $asset_resp['type'],
		'body'    => $asset_resp['body'],
		'cache'   => $asset_resp['headers']['cache-control'] ?? null,
		'nosniff' => $asset_resp['headers']['x-content-type-options'] ?? null,
	),
	'unhashedAsset'   => array(
		'status'  => $unhashed_asset_resp['status'],
		'type'    => $unhashed_asset_resp['type'],
		'body'    => $unhashed_asset_resp['body'],
		'cache'   => $unhashed_asset_resp['headers']['cache-control'] ?? null,
		'nosniff' => $unhashed_asset_resp['headers']['x-content-type-options'] ?? null,
	),
	'mobilev2Asset'   => array(
		'status'  => $mobilev2_asset_resp['status'],
		'type'    => $mobilev2_asset_resp['type'],
		'body'    => $mobilev2_asset_resp['body'],
		'cache'   => $mobilev2_asset_resp['headers']['cache-control'] ?? null,
		'nosniff' => $mobilev2_asset_resp['headers']['x-content-type-options'] ?? null,
	),
	'island'          => array(
		'status'  => $island_resp['status'],
		'type'    => $island_resp['type'],
		'body'    => $island_resp['body'],
		'cache'   => $island_resp['headers']['cache-control'] ?? null,
		'nosniff' => $island_resp['headers']['x-content-type-options'] ?? null,
	),
	'typedStyle'      => array(
		'status'  => $typed_style_resp['status'],
		'type'    => $typed_style_resp['type'],
		'body'    => $typed_style_resp['body'],
		'cache'   => $typed_style_resp['headers']['cache-control'] ?? null,
		'nosniff' => $typed_style_resp['headers']['x-content-type-options'] ?? null,
	),
	'htaccessMatches' => $htaccess_matches,
	'head'            => array(
		'status' => $style_head['status'],
		'body'   => $style_head['body'],
		'length' => $style_head['headers']['content-length'] ?? null,
	),
	'notModified'     => $style_304['status'],
	'missingIsCss'    => str_contains( (string) ( $missing_resp['type'] ?? '' ), 'text/css' ),
	'missingBody'     => str_contains( $missing_resp['body'], 'catch-all' ),
);

$site->destroy();
echo json_encode( $out, JSON_UNESCAPED_SLASHES ), "\n";
