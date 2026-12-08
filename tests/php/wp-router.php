<?php

declare(strict_types=1);

$dir  = getenv( 'SP_TEST_SITE' ) ?: throw new RuntimeException( 'SP_TEST_SITE is not set' );
$site = json_decode( (string) file_get_contents( "$dir/site.json" ), true, 512, JSON_THROW_ON_ERROR );
$core = $site['core'];
$path = (string) parse_url( $_SERVER['REQUEST_URI'], PHP_URL_PATH );

if ( '/__sp_site' === $path ) {
	header( 'Content-Type: text/plain' );
	echo $dir;
	exit;
}
$base = (string) ( $site['base'] ?? '' );
if ( '' !== $base ) {
	if ( $path !== $base && ! str_starts_with( $path, "$base/" ) ) {
		http_response_code( 404 );
		exit;
	}
	$path = substr( $path, strlen( $base ) ) ?: '/';
}
if ( str_starts_with( $path, '/wp-content/uploads/spacepress-private/' ) || str_starts_with( $path, '/wp-content/uploads/typedpress-private/' ) ) {
	http_response_code( 403 );
	exit;
}
$method      = strtoupper( (string) ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) );
$decoded     = rawurldecode( $path );
$serveStatic = static function ( string $file ) use ( $method ): never {
	$type = match ( strtolower( pathinfo( $file, PATHINFO_EXTENSION ) ) ) {
		'js', 'mjs' => 'text/javascript; charset=utf-8',
		'css' => 'text/css; charset=utf-8',
		'html', 'htm' => 'text/html; charset=utf-8',
		'json' => 'application/json',
		'svg' => 'image/svg+xml',
		'png' => 'image/png',
		'jpg', 'jpeg' => 'image/jpeg',
		'gif' => 'image/gif',
		'webp' => 'image/webp',
		'avif' => 'image/avif',
		'ico' => 'image/x-icon',
		'woff' => 'font/woff',
		'woff2' => 'font/woff2',
		'ttf' => 'font/ttf',
		'otf' => 'font/otf',
		'mp4' => 'video/mp4',
		'webm' => 'video/webm',
		'mp3' => 'audio/mpeg',
		'pdf' => 'application/pdf',
		'wasm' => 'application/wasm',
		'md' => 'text/markdown; charset=utf-8',
		'txt' => 'text/plain; charset=utf-8',
		default => mime_content_type( $file ) ?: 'application/octet-stream',
	};
	header( 'Content-Type: ' . $type );
	header( 'Content-Length: ' . (string) filesize( $file ) );
	if ( 'HEAD' !== $method ) {
		readfile( $file );
	}
	exit;
};
$safeStatic  = static function ( string $candidate, array $roots ): ?string {
	if ( str_contains( $candidate, "\0" ) || str_contains( $candidate, '..' ) ) {
		return null;
	}
	if ( is_dir( $candidate ) && is_file( "$candidate/index.html" ) ) {
		$candidate = "$candidate/index.html";
	}
	if ( ! is_file( $candidate ) ) {
		return null;
	}
	$ext = strtolower( pathinfo( $candidate, PATHINFO_EXTENSION ) );
	if ( in_array( $ext, array( 'php', 'phtml', 'phar', 'php3', 'php4', 'php5', 'php7', 'php8', 'phps', 'htaccess', 'htpasswd', 'ini' ), true ) ) {
		return null;
	}
	$real = realpath( $candidate );
	if ( false === $real ) {
		return null;
	}
	foreach ( $roots as $root ) {
		$top = realpath( $root );
		if ( false !== $top && str_starts_with( $real, $top . DIRECTORY_SEPARATOR ) ) {
			return $real;
		}
	}
	return null;
};
if ( ( 'GET' === $method || 'HEAD' === $method ) && ! str_contains( $decoded, '..' ) && ! str_contains( $decoded, '\\' ) ) {
	if ( str_starts_with( $decoded, '/wp-content/' ) ) {
		$found = $safeStatic( "$dir/content/" . substr( $decoded, strlen( '/wp-content/' ) ), array( "$dir/content" ) );
		if ( null !== $found ) {
			$serveStatic( $found );
		}
	} elseif ( '/' !== $decoded ) {
		$publicRoot = "$dir/public-root";
		if ( is_dir( $publicRoot ) ) {
			$found = $safeStatic( $publicRoot . $decoded, array( "$dir/content", $publicRoot ) );
			if ( null !== $found ) {
				$serveStatic( $found );
			}
		}
		$found = $safeStatic( $core . $decoded, array( $core ) );
		if ( null !== $found ) {
			$serveStatic( $found );
		}
	}
}
if ( preg_match( '#^/(wp-login\.php|wp-admin/(?:[a-z0-9-]+\.php)?)$#', $path, $m ) === 1 ) {
	require __DIR__ . '/wp.php';
	$root = wpCliRoot( $dir );
	$file = 'wp-admin/' === $m[1] ? 'wp-admin/index.php' : $m[1];
	define( 'ABSPATH', "$root/" );
	define( 'CONCATENATE_SCRIPTS', false );
	$_SERVER['SCRIPT_NAME']     = $_SERVER['PHP_SELF'] = "$base/$file";
	$_SERVER['SCRIPT_FILENAME'] = "$root/$file";
	chdir( dirname( "$root/$file" ) );
	require "$root/$file";
	exit;
}
if ( '/wp-comments-post.php' === $path ) {
	$_SERVER['SCRIPT_NAME']     = $_SERVER['PHP_SELF'] = $base . $path;
	$_SERVER['SCRIPT_FILENAME'] = "$core/wp-comments-post.php";
	require __DIR__ . '/wp.php';
	wpDefine( $dir, $site['url'] );
	chdir( $core );
	require "$core/wp-settings.php";
	$script = (string) file_get_contents( "$core/wp-comments-post.php" );
	eval( '?>' . str_replace( "require __DIR__ . '/wp-load.php';", '', $script ) );
	exit;
}
$_SERVER['SCRIPT_NAME']     = "$base/index.php";
$_SERVER['PHP_SELF']        = "$base/index.php";
$_SERVER['SCRIPT_FILENAME'] = "$core/index.php";
require __DIR__ . '/wp.php';
wpDefine( $dir, $site['url'] );
chdir( $core );
require "$core/wp-settings.php";
wp();
require ABSPATH . WPINC . '/template-loader.php';
