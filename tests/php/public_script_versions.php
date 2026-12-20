<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';

function metadataScripts( string $html ): array {
	// Each metadata module's tag, whatever other attributes it carries (the router's client-navigation option).
	$doc = new DOMDocument();
	$doc->loadHTML( $html, LIBXML_NOERROR | LIBXML_NOWARNING );
	$out = array();
	foreach ( ( new DOMXPath( $doc ) )->query( '//script[starts-with(@id, "spacepress-app-script-")][@type="module"]' ) as $script ) {
		$out[] = $script->getAttribute( 'src' );
	}
	return $out;
}

/** [status, headers (one value each), body] of a module URL, as the managed build when $managed. */
function moduleResponse( string $url, bool $managed = false, string $method = 'GET' ): array {
	$r = wpHttp( $url, $method, $managed ? array( 'X-SP-Test-Managed: 1' ) : array() );

	return array( $r['status'], array_map( static fn ( array $values ): string => end( $values ), $r['headers'] ), $r['body'] );
}

// Boot and initialize the loose copy normally. Requests with the fixture header mount the
// immutable compiler output through the real Loader with `url` pointing at wp-content/spacepress-assets.
$mount    = sprintf(
	<<<'PHP'
<?php
if (!isset($_SERVER['HTTP_X_SP_TEST_MANAGED'])) {
    return;
}
add_filter('option_active_plugins', static fn (array $plugins): array => array_values(array_filter(
    $plugins, static fn (string $plugin): bool => !str_starts_with($plugin, 'spacepress-'),
)));
$root = %s;
$runtime = $root . '/runtime/' . %s;
require $runtime . '/spacepress-loader.php';
$compact = isset($_GET['compact']);
\SpacePress\Loader\Loader::load($root, %s, [
    'url' => content_url('spacepress-assets'),
    'assetsDir' => WP_CONTENT_DIR . '/spacepress-assets',
    'assetUrl' => $compact ? static function (string $short, string $store): ?string {
        return str_ends_with($store, '/missing.js') ? null : '/static/' . $short;
    } : null,
]);
if (isset($_GET['publishpool'])) {
    add_filter('sp_nginx_static_mirror', '__return_true');
    add_filter('sp_nginx_static_dir', static fn () => WP_CONTENT_DIR . '/test-mirror');
    add_action('wp_loaded', static function (): void {
        $count = \SpacePress\Wp\NginxStatic::publishAssetPool(\SpacePress\Wp\Runtime::plugin());
        echo json_encode([$count, is_dir(WP_CONTENT_DIR . '/test-mirror/a/sp')], JSON_THROW_ON_ERROR);
        exit;
    });
} elseif ($compact) {
    $app = \SpacePress\Loader\Loader::loaded()['manifest']['app'];
    $plugin = $root . '/app/' . $app . '/plugins/spacepress-app-publicmodules/app.php';
    $admin = realpath($runtime) . '/spacepress-admin/build/index.php';
    echo json_encode([
        plugin_dir_url($admin) . 'packages/private-apis/index.js',
        plugins_url('sp/Render/client/router.js', $runtime . '/spacepress-runtime/spacepress-runtime.php'),
        plugins_url('missing.js', $admin),
        plugins_url('sp/app/assets/', $plugin),
        plugins_url('sp/app/client/chunk.js', $plugin),
        plugins_url('public/a%%20b.mjs?v=1&v=2#ready', $plugin),
        plugins_url('public-other/file.js', $plugin),
        plugins_url('other.js', WP_PLUGIN_DIR . '/unrelated/plugin.php'),
    ], JSON_THROW_ON_ERROR);
    exit;
}
header_register_callback(static function (): void {
    foreach (get_included_files() as $file) {
        if (str_ends_with($file, '/sp/app/functions.php')) {
            header('X-Test-App-Code-Loaded: 1');
            break;
        }
    }
});
PHP,
	var_export( $argv[2], true ),
	var_export( $argv[3], true ),
	var_export( $argv[4], true )
);
$site     = wpSite(
	'public-script-versions',
	array(
		'wpContent' => $argv[1],
		'muPlugins' => array( 'managed-preview' => $mount ),
	)
);
$manifest = json_decode( (string) file_get_contents( $argv[2] . '/build/' . $argv[4] . '.json' ), true, 16, JSON_THROW_ON_ERROR );
require_once $argv[2] . '/runtime/' . $argv[3] . '/spacepress-loader.php';
require_once dirname( __DIR__, 2 ) . '/runtime/spacepress-plugin/src/Trees.php';
$mirror = $site->content . '/spacepress-assets';
\SpacePressPlugin\Trees::mirror_build( $argv[2], $mirror, $manifest );
if ( is_file( "$mirror/app/{$manifest['app']}/plugins/spacepress-app-publicmodules/sp/app/schema.php" )
	|| ! is_file( "$mirror/runtime/$argv[3]/spacepress-runtime/sp/Render/client/router.js" ) ) {
	throw new RuntimeException( 'Only the browser files should have been mirrored' );
}
$styles = glob( "$mirror/app/{$manifest['app']}/plugins/spacepress-app-publicmodules/sp/app/assets/*.css" );
if ( 1 !== count( $styles ) || gzdecode( file_get_contents( "$styles[0].gz" ) ) !== file_get_contents( $styles[0] ) ) {
	throw new RuntimeException( 'The CSS mirror lost its precompressed representation' );
}
// A shared runtime lives outside the store. __FILE__ in its plugins is canonical.
$tree = $argv[2] . '/runtime/' . $argv[3];
$shared = dirname( $argv[2] ) . '/shared-runtime';
rename( $tree, $shared );
symlink( $shared, $tree );
$site->startServer();
$base = $site->url();

$token = static fn ( string $hash ): string => strtr( base64_encode( substr( hex2bin( $hash ), 0, 12 ) ), '+/', '-_' );
$runtime = $token( $argv[3] );
$app = $token( $manifest['app'] );
$urls = json_decode( moduleResponse( "$base/?compact=1", true )[2], true, 16, JSON_THROW_ON_ERROR );
if ( $urls !== array(
	"/static/r-$runtime/spacepress-admin/build/packages/private-apis/index.js",
	"/static/r-$runtime/spacepress-runtime/sp/Render/client/router.js",
	"$base/wp-content/spacepress-assets/runtime/$argv[3]/spacepress-admin/build/missing.js",
	"/static/$app/assets/",
	"/static/$app/client/chunk.js",
	"/static/$app/public/a%20b.mjs?v=1&v=2#ready",
	"$base/wp-content/spacepress-assets/app/{$manifest['app']}/plugins/spacepress-app-publicmodules/public-other/file.js",
	"$base/wp-content/plugins/unrelated/other.js",
) ) {
	throw new RuntimeException( 'Unexpected plugin URLs: ' . json_encode( $urls, JSON_THROW_ON_ERROR ) );
}

$hostPool = json_decode( moduleResponse( "$base/?compact=1&publishpool=1", true )[2], true, 16, JSON_THROW_ON_ERROR );
$ownPool  = json_decode( moduleResponse( "$base/?publishpool=1", true )[2], true, 16, JSON_THROW_ON_ERROR );
if ( array( 0, false ) !== $hostPool || $ownPool[0] < 1 || true !== $ownPool[1] ) {
	throw new RuntimeException( 'Unexpected asset publication ' . json_encode( array( $hostPool, $ownPool ) ) );
}

$looseScripts   = metadataScripts( (string) file_get_contents( "$base/" ) );
$managedPage    = moduleResponse( "$base/", true );
$managedScripts = metadataScripts( $managedPage[2] );

$loose       = moduleResponse( $looseScripts[0] );
$managed     = moduleResponse( $managedScripts[0], true );
$managedHead = moduleResponse( $managedScripts[0], true, 'HEAD' );
$body        = $loose[2];

foreach ( array( $loose, $managed ) as $resp ) {
	if ( 200 !== $resp[0] || $resp[2] !== $body || isset( $resp[1]['x-test-app-code-loaded'] ) ) {
		throw new RuntimeException( 'Unexpected module response: ' . json_encode( $resp, JSON_THROW_ON_ERROR ) );
	}
}
if ( 200 !== $managedHead[0] || '' !== $managedHead[2] || ( $managedHead[1]['content-length'] ?? null ) !== (string) strlen( $body ) ) {
	throw new RuntimeException( 'Unexpected HEAD response: ' . json_encode( $managedHead, JSON_THROW_ON_ERROR ) );
}

echo json_encode(
	array(
		'base'           => $base,
		'appHash'        => (string) $manifest['app'],
		'scripts'        => $looseScripts,
		'managedScripts' => $managedScripts,
		'plain'          => metadataScripts( (string) file_get_contents( "$base/plain/" ) ),
		'body'           => $body,
	),
	JSON_THROW_ON_ERROR
), "\n";
$site->destroy();
