<?php

declare(strict_types=1);

/*
 * The project's public/ folder served from wp-content/ + root symlinks + /.well-known/* PHP
 * fallback (tests/app_router.rs `public_files_serve_at_the_site_root`): tests/fixtures/public-root
 * as built, served by php -S, read over HTTP. Prints one JSON object.
 *
 *   SP_WP_THEMES=1 php tests/php/public_root.php <wp-content dir>
 */

require __DIR__ . '/wp.php';

$site = wpSite( 'public-root', array( 'wpContent' => $argv[1] ) );
$site->startServer();
$url = $site->url();

/** wpHttp() as sent (curl would otherwise remove `..` before the server sees it), one value per header. */
function fetch( string $url, string $method = 'GET', array $headers = array() ): array {
	$r            = wpHttp( $url, $method, $headers, timeout: 60, curl: array( CURLOPT_PATH_AS_IS => true ) );
	$r['headers'] = array_map( static fn ( array $values ): string => end( $values ), $r['headers'] );

	return $r + array( 'type' => $r['headers']['content-type'] ?? null );
}

$out          = array();
$publicRoot   = $site->dir . '/public-root';
$pluginPublic = $site->content . '/plugins/spacepress-app-publicroot/public';

// A link planted in the built plugin's public/ that points out of it (the build copies a linked
// file in as a file, so only a hand edit makes one): never followed and never symlinked.
symlink( dirname( __DIR__, 2 ) . '/runtime/SpacePress/Wp/Plugin.php', $pluginPublic . '/linked.txt' );
// A real file already present in the document root must never be overwritten by symlink sync.
file_put_contents( $publicRoot . '/existing-real.txt', 'real-root-file' );

// Re-sync symlinks after planting the real file and escaping symlink.
\SpacePress\Wp\PublicFiles::syncSymlinks( $site->plugin() );

// Packaged plugin must never contain refused files (.env, run.php) and must ship public/.htaccess.
$out['packaged'] = array(
	'env'                   => file_exists( $pluginPublic . '/.env' ),
	'php'                   => file_exists( $pluginPublic . '/nested/run.php' ),
	'htaccess'              => is_file( $pluginPublic . '/.htaccess' ),
	'indexSymlinked'        => is_link( $publicRoot . '/index.html' ),
	'existingPreserved'     => file_get_contents( $publicRoot . '/existing-real.txt' ),
	'logoIsSymlink'         => is_link( $publicRoot . '/logo.svg' ),
	'logoTargetInWpContent' => is_link( $publicRoot . '/logo.svg' ) && str_starts_with( (string) readlink( $publicRoot . '/logo.svg' ), (string) realpath( $site->content ) ),
);

// Direct root paths (served directly via symlinks without PHP) and /.well-known/ai.json (via PHP).
// The top-level index.html is never linked (DirectoryIndex would serve it for `/`), so PHP answers
// it at /index.html.
foreach ( array( '/compiler.wasm', '/logo.svg', '/files/blog.json', '/files/blobs/0a1b.txt', '/files/', '/og/index.png', '/.well-known/ai.json', '/notes.md', '/robots-extra.txt', "/it's.txt", '/index.html' ) as $path ) {
	$r                      = fetch( "$url$path" );
	$out['served'][ $path ] = array( $r['status'], $r['type'], strlen( $r['body'] ) );
}

// Direct wp-content URL for public/index.html works, while `/` stays WordPress's home page.
$wpIndex        = fetch( "$url/wp-content/plugins/spacepress-app-publicroot/public/index.html" );
$out['wpIndex'] = array( $wpIndex['status'], $wpIndex['type'], strlen( $wpIndex['body'] ) );
$out['home']    = str_contains( fetch( "$url/" )['body'], 'Public index' );

// WordPress's own answers stay WordPress's, whatever public/ holds: robots.txt, llms.txt, feeds,
// SpacePress Identity's discovery document.
foreach ( array( '/robots.txt', '/llms.txt', '/feed/x.txt', '/.well-known/openid-configuration' ) as $path ) {
	$file                      = (string) file_get_contents( $argv[1] . '/plugins/spacepress-app-publicroot/public' . $path );
	$out['wordpress'][ $path ] = trim( fetch( "$url$path" )['body'] ) !== trim( $file );
}

// A dynamic route at the root (`[slug]`) doesn't take a file's path.
$out['beside a dynamic route'] = $out['served']['/logo.svg'][0];

// App page wins over public/about, and <Link> to a public/ file keeps its root URL.
$about        = fetch( "$url/about/" );
$out['about'] = array( $about['status'], str_contains( $about['body'], '<h1>About</h1>' ), str_contains( $about['body'], 'named like a page' ) );
preg_match_all( '#<a href="([^"]+)"[^>]*class="(file|nested|page)"#', $about['body'], $links, PREG_SET_ORDER );
$out['about links'] = array();
foreach ( $links as $m ) {
	$out['about links'][ $m[2] ] = (string) parse_url( html_entity_decode( $m[1] ), PHP_URL_PATH );
}

foreach ( array( '/.env', '/nested/run.php', '/wp-json/index.json', '/wp-login.php.txt', '/files/../.env', '/files/%2e%2e/.env', '/files/..%2f.env', '/nested/', '/missing.png', '/nested/run.php.', '/nested/run.php%20', '/nested/run.php::$DATA', '/files%5c..%5c.env', '/linked.txt', '/NESTED/RUN.PHP' ) as $path ) {
	$r                       = fetch( "$url$path" );
	$out['refused'][ $path ] = array( 404 === $r['status'], str_contains( $r['body'], 'secret' ) || str_contains( $r['body'], 'echo "ran"' ) || 'ran' === $r['body'] || '{}' === $r['body'] || 'shadow' === $r['body'] || str_contains( $r['body'], 'namespace SpacePress' ) );
}

// HEAD has no body; /.well-known/ai.json (served via PHP) has ETag/304, Cache-Control, and CORS.
$head             = fetch( "$url/files/blog.json", 'HEAD' );
$out['head']      = array( $head['status'], $head['body'], $head['headers']['content-length'] ?? null );
$wk               = fetch( "$url/.well-known/ai.json" );
$etag             = $wk['headers']['etag'] ?? '';
$conditional      = static fn ( string $ifNoneMatch ): array => fetch( "$url/.well-known/ai.json", 'GET', array( "If-None-Match: $ifNoneMatch" ) );
$sameEtag         = $conditional( $etag );
$out['wellKnown'] = array(
	'cache'       => $wk['headers']['cache-control'] ?? null,
	'notModified' => array(
		$sameEtag['status'],
		...array_map( static fn ( string $v ): int => $conditional( $v )['status'], array( "W/$etag", "\"other\", $etag", '*', '"other"', '"a,*,b"', "w/$etag", "*, $etag" ) ),
	),
	'cors'        => array(
		fetch( "$url/.well-known/ai.json", 'GET', array( 'Origin: https://playground.wordpress.net' ) )['headers']['access-control-allow-origin'] ?? null,
		$sameEtag['headers']['access-control-allow-origin'] ?? null,
		$about['headers']['access-control-allow-origin'] ?? null,
	),
);
$out['post']      = fetch( "$url/logo.svg", 'POST' )['status'];

// PHP without symlink() (WordPress Studio): a changed public/ is noticed on `init`, pages still
// render, and PHP serves the files the document root has no links for.
$site->stopServer();
\SpacePress\Wp\PublicFiles::removeSymlinks();
$ini = $site->dir . '/no-symlink-ini';
mkdir( $ini );
file_put_contents( "$ini/no-symlink.ini", "disable_functions=symlink\n" );
putenv( 'PHP_INI_SCAN_DIR=' . PHP_CONFIG_FILE_SCAN_DIR . PATH_SEPARATOR . $ini );
$site->startServer();
$url                   = $site->url();
$out['without symlink'] = array(
	'linked' => is_link( $publicRoot . '/logo.svg' ),
	'about'  => fetch( "$url/about/" )['status'],
);
foreach ( array( '/logo.svg', '/files/blog.json', '/.env', '/%2eenv', '/files/../.env', '/files/%2e%2e/.env', '/nested/run.php', '/linked.txt', '/missing.png' ) as $path ) {
	$r                                = fetch( "$url$path" );
	$out['without symlink'][ $path ] = array( $r['status'], $r['type'], 200 === $r['status'] ? strlen( $r['body'] ) : null );
}
$site->stopServer();
putenv( 'PHP_INI_SCAN_DIR' );
\SpacePress\Wp\PublicFiles::syncSymlinks( $site->plugin() );

// Deactivation cleanup removes created symlinks and empty dirs while preserving pre-existing real files.
\SpacePress\Wp\PublicFiles::removeSymlinks();
$out['cleaned'] = array(
	'logoRemoved'        => ! file_exists( $publicRoot . '/logo.svg' ) && ! is_link( $publicRoot . '/logo.svg' ),
	'filesDirRemoved'    => ! is_dir( $publicRoot . '/files' ),
	'existingStillThere' => file_get_contents( $publicRoot . '/existing-real.txt' ),
);

$site->destroy();
echo json_encode( $out, JSON_UNESCAPED_SLASHES ), "\n";
