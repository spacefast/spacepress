<?php

declare(strict_types=1);

use SpacePress\Render\Cache;
use SpacePress\Render\Images;
use SpacePress\Wp\Purges;

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

// Two one-pixel PNGs let a changed renderer reveal whether an old artifact was reused.
$black = base64_decode( 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGNgYGAAAAAEAAH2FzhVAAAAAElFTkSuQmCC' );
$white = base64_decode( 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGP4//8/AAX+Av4N70a4AAAAAElFTkSuQmCC' );
$jpeg  = base64_decode( '/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgICAgMCAgIDAwMDBAYEBAQEBAgGBgUGCQgKCgkICQkKDA8MCgsOCwkJDRENDg8QEBEQCgwSExIQEw8QEBD/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AKp//2Q==' );
$webp  = base64_decode( 'UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAgA0JaQAA3AA/vuUAAA=' );
$wp    = wpSite(
	'image-cache',
	array(
		'base'      => '/blog',
		'schema'    => require dirname( __DIR__ ) . '/fixtures/blog/schema.php',
		'functions' => file_get_contents( dirname( __DIR__ ) . '/fixtures/blog/functions.php' ),
		'muPlugins' => array(
			'cards' => <<<'PLUGIN'
<?php
use SpacePress\Render\Images;
use SpacePress\Wp\Plugin;

add_filter( 'sp_private_dir', static fn () => dirname( WP_CONTENT_DIR ) . '/private' );
add_action( 'init', static function (): void {
	if ( ! class_exists( Images::class ) || ! Plugin::instance() ) {
		return;
	}
	Images::register();
	$image = '/blog/__sp/og/notes/hello/image';
	if ( ! str_starts_with( $_SERVER['REQUEST_URI'] ?? '', $image ) ) {
		return;
	}
	$bytes = base64_decode( $_SERVER['HTTP_X_COLOR'] ?? '' );
	if ( isset( $_SERVER['HTTP_X_NO_STORE'] ) ) {
		add_filter( 'sp_image_cache_dir', '__return_false' );
	}
	if ( isset( $_SERVER['HTTP_X_SECOND_HOST'] ) ) {
		add_filter( 'sp_image_cache_dir', static fn () => dirname( WP_CONTENT_DIR ) . '/other-host' );
	}
	add_filter( 'sp_image_allowed', static fn ( $allow, $page, $path ) => $allow && '/blog/notes/hello/' === $page && $image === $path && ! isset( $_SERVER['HTTP_X_PRIVATE'] ), 10, 3 );
	add_filter( 'sp_render_image', static fn ( $png, $spec ) => '<div>Card</div>' === $spec['html'] ? $bytes : null, 10, 2 );
	if ( isset( $_SERVER['HTTP_X_PROVIDER'] ) ) {
		add_filter( 'sp_image_provider', static function () use ( $bytes ) {
			$provider = array(
				'render' => static function ( $page, $path ) use ( $bytes ) {
					if ( isset( $_SERVER['HTTP_X_REMOVE_PROVIDER'] ) ) {
						remove_all_filters( 'sp_image_provider' );
					}
					return '/blog/notes/hello/' === $page ? $bytes : null;
				},
			);
			return match ( $_SERVER['HTTP_X_PROVIDER'] ) {
				'asset' => array( 'bytes' => $bytes ),
				'both' => $provider + array( 'bytes' => $bytes ),
				'oversize' => array( 'bytes' => substr( $bytes, 0, -2 ) . str_repeat( 'x', 4194304 ) . substr( $bytes, -2 ) ),
				'ttl' => $provider + array( 'ttl' => 60 ),
				'none' => $provider,
				default => $provider + array( 'revision' => $_SERVER['HTTP_X_PROVIDER'] ),
			};
		} );
	}
	Images::serve(
		$image,
		'/blog/notes/hello/',
		$_SERVER['HTTP_X_BUILD'] ?? 'main',
		static fn () => ! isset( $_SERVER['HTTP_X_DENIED'] ),
		static function () use ( $image ) {
			if ( isset( $_SERVER['HTTP_X_PROVIDER'] ) ) {
				throw new LogicException( 'provider should bypass the template' );
			}
			if ( isset( $_SERVER['HTTP_X_RACE'] ) ) {
				do_action( 'sp_purge_urls', array( $image ) );
			}
			if ( isset( $_SERVER['HTTP_X_FAIL'] ) ) {
				\SpacePress\Wp\Connection::$observer = static function ( $sql ) {
					$table = 'record' === $_SERVER['HTTP_X_FAIL'] ? 'sp__app_reads' : 'sp__versions';
					if ( str_contains( $sql, $table ) ) {
						\SpacePress\Wp\Connection::$observer = null;
						throw new \SpacePress\Wp\DbError( 'simulated database failure' );
					}
				};
			}
			if ( isset( $_SERVER['HTTP_X_REVOKE'] ) ) {
				$_SERVER['HTTP_X_DENIED'] = '1';
			}
			\SpacePress\Render\Reads::global( isset( $_SERVER['HTTP_X_NEW_READS'] ) ? 'replacement' : 'theme' );
			return array( 'html' => '<div>Card</div>' );
		},
		static function () {
			if ( isset( $_SERVER['HTTP_X_REDIRECT'] ) ) {
				\SpacePress\Render\Halt::redirect( '/new/', 302 );
			}
			return null !== \SpacePress\db()->findFirst( 'posts', array( 'where' => array( 'slug' => 'hello' ) ), new \SpacePress\Viewer( null ) );
		}
	);
}, 100 );
PLUGIN,
		),
	)
);
$db = $wp->app()->db;
$wp->actAs( 1 );
$insert = static fn ( string $name ) => $db->insert(
	'posts',
	array(
		'title'  => $name,
		'slug'   => $name,
		'status' => 'published',
	),
	true
)[0]['id'];
$id     = $insert( 'hello' );
$other  = $insert( 'other' );
Purges::flush();
$wp->startServer( 2 );

$image = '/__sp/og/notes/hello/image';
$fetch = static function ( string $color, array $headers = array(), string $method = 'GET', string $suffix = '' ) use ( $wp, $image ): array {
	$ch   = curl_init( $wp->url() . $image . $suffix );
	$seen = array();
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_HTTPHEADER     => array( 'X-Color: ' . base64_encode( $color ), ...$headers ),
			CURLOPT_CUSTOMREQUEST  => $method,
			CURLOPT_NOBODY         => 'HEAD' === $method,
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 15,
			CURLOPT_HEADERFUNCTION => static function ( $handle, $line ) use ( &$seen ) {
				if ( str_contains( $line, ':' ) ) {
					[$key, $value] = explode( ':', $line, 2 );
					$seen[ strtolower( $key ) ] = trim( $value );
				}
				return strlen( $line );
			},
		)
	);
	$data = curl_exec( $ch );
	$code = curl_getinfo( $ch, CURLINFO_RESPONSE_CODE );
	eq( "$code disallows shared caches", array( $seen['cache-control'] ?? '', $seen['a8c-edge-cache'] ?? '' ), array( Cache::PRIVATE, 'no-cache' ) );
	if ( 200 === $code && 'GET' === $method ) {
		eq( 'response type matches image bytes', $seen['content-type'] ?? null, getimagesizefromstring( $data )['mime'] );
	}
	return array( $code, $data, $seen['etag'] ?? null );
};

eq( 'paths retain the site subdirectory only at the HTTP boundary', Images::path( '/notes/hello/' ), $image );
eq( 'home address is unambiguous', Images::source( Images::path( '/' ) ), '/' );
eq( 'escaped Unicode path', Images::source( Images::path( '/notes/café/' ) ), '/notes/caf%C3%A9' );
foreach ( array( '/__sp/og//image', '/__sp/og/../image', '/__sp/og/%2F/image', '/__sp/og/%5C/image', '/__sp/og/%00/image', '/__sp/og/%61/image', '/__sp/og/a/image/', '/notes/a/image' ) as $bad ) {
	eq( "refuse ambiguous path $bad", Images::source( $bad ), null );
}
eq( 'no slash or Markdown expansion for the image', Purges::paths( array( '/blog' . $image ) ), array( '/blog' . $image ) );
Cache::record( '/blog/notes/hello/', array(), array( 'global:layout' ) );
$first = $fetch( $black );
$etag  = $first[2];
eq( 'initial render', $first, array( 200, $black, \SpacePress\Validator::bytes( $black ) ) );
eq( 'warm bytes need no renderer', $fetch( '' ), $first );
eq( 'anonymous conditional hit', $fetch( '', array( 'If-None-Match: W/' . $etag ) ), array( 304, '', $etag ) );
eq( 'HEAD skips the body', $fetch( '', array(), 'HEAD' ), array( 200, '', $etag ) );
eq( 'non-read method denied', $fetch( '', array(), 'POST' )[0], 404 );
eq( 'query variant denied', $fetch( '', array(), 'GET', '?extra=1' )[0], 404 );
foreach ( array( 'X-Private: yes', 'X-Denied: yes', 'Cookie: wp-postpass_test=x', 'Authorization: Bearer private' ) as $header ) {
	eq( "revocation takes precedence over validators ($header)", $fetch( '', array( $header, 'If-None-Match: *' ) ), array( 404, '', null ) );
}
$log = static fn ( string $url ) => $wp->sql( 'SELECT kind, item FROM {prefix}sp__app_reads WHERE url = ? ORDER BY kind', array( $url ) );
eq( 'the source page keeps its own read record', array_column( $log( '/notes/hello/' ), 'kind' ), array( 'global:layout' ) );
eq( 'both source and template reads are stored at the image URL', array_column( $log( $image ), 'kind' ), array( 'global:theme', 'posts' ) );
$edit = static function ( $id, $title ) use ( $db ) {
	$db->update( 'posts', array( 'title' => $title ), array( 'id' => $id ) );
	Purges::flush();
};
$edit( $other, 'Unrelated' );
eq( 'unrelated row does not evict', $fetch( $white ), $first );
$second = array( 'X-Second-Host: yes' );
eq( 'a second host renders into a separate private root', $fetch( $black, $second ), $first );
eq( 'the second host can reuse its own bytes', $fetch( '', $second ), $first );
// A writer without access to either disk must invalidate both copies, including validators.
$offline = static fn () => false;
add_filter( 'sp_image_cache_dir', $offline );
$edit( $id, 'Changed' );
remove_filter( 'sp_image_cache_dir', $offline );
eq( 'a remote edit invalidates the second host before conditional reuse', $fetch( $white, array( ...$second, 'If-None-Match: ' . $etag ) )[1], $white );
eq( 'a committed source row edit regenerates', $fetch( $white )[1], $white );
Cache::globalWritten( 'theme' );
Purges::flush();
eq( 'template-only global invalidates too', $fetch( $black ), $first );
try {
	\SpacePress\Wp\Plugin::instance()->connection()->transaction(
		static function () {
			Cache::globalWritten( 'theme' );
			throw new LogicException( 'rollback' );
		}
	);
} catch ( LogicException $error ) {
	eq( 'rollback exception', $error->getMessage(), 'rollback' );
}
Purges::flush();
eq( 'rolling back preserves the cached image', $fetch( $white ), $first );
do_action( 'sp_purge_urls', array( '/blog/notes/hello/' ) );
eq( 'a direct source purge invalidates the image', $fetch( $white )[1], $white );
eq( 'storage disabled renders directly', $fetch( $black, array( 'X-No-Store: 1' ) ), $first );
eq( 'a direct render does not overwrite the cache', $fetch( '' )[1], $white );
eq( 'a purge also stops a direct render without a private disk', $fetch( $black, array( 'X-No-Store: 1', 'X-Race: yes' ) )[0], 503 );
eq( 'the second server can refill after a purge', $fetch( $white, $second )[1], $white );
eq( 'a new build can replace the read set on the first server', $fetch( $black, array( 'X-Build: new', 'X-New-Reads: yes' ) )[1], $black );
eq( 'a server cannot serve a card whose dependencies were replaced', $fetch( '', $second )[0], 503 );
do_action( 'sp_purge_urls', array( '/*' ) );
eq( 'a wildcard clears the cache', $fetch( $black )[1], $black );
$announced = array();
$listen = static function ( $urls ) use ( &$announced ) {
	$announced[] = $urls;
};
add_action( 'sp_purge_urls', $listen );
Purges::recorded( static function () {
	throw new \SpacePress\Wp\DbError( 'read index unavailable after commit' );
} );
Purges::flush();
eq( 'failed dependency lookup announces a whole-host purge', $announced, array( array( '/*' ) ) );
eq( 'unknown dependencies retire every warm image', $fetch( $white )[1], $white );
Cache::globalWritten( 'theme' );
Purges::flush();
eq( 'the next purge still targets only recorded reads', $announced[1], array( '/blog' . $image ) );
eq( 'warm the remote root again', $fetch( $black, $second ), $first );
\SpacePress\Wp\Connection::$observer = static function ( $sql ) {
	if ( str_starts_with( $sql, 'INSERT INTO' ) && str_contains( $sql, 'sp__versions' ) ) {
		\SpacePress\Wp\Connection::$observer = null;
		throw new \SpacePress\Wp\DbError( 'transient failure retiring an image' );
	}
};
do_action( 'sp_purge_urls', array( '/blog' . $image ) );
eq( 'a failed targeted eviction falls back to invalidating all roots', $fetch( '', $second )[0], 503 );
eq( 'other host listeners still receive the purge', $announced[2], array( '/blog' . $image ) );
remove_action( 'sp_purge_urls', $listen );
eq( 'a failed read-index write can serve a current render', $fetch( $black, array( 'X-Fail: record' ) ), $first );
eq( 'unrecorded bytes were not published', $fetch( '' )[0], 503 );
eq( 'a failed read-index write cannot return a superseded render', $fetch( $white, array( 'X-Fail: record', 'X-Race: yes' ) )[0], 503 );
eq( 'a generation that cannot be validated discards the render', $fetch( $white, array( 'X-Fail: generation' ) )[0], 503 );
eq( 'build revision selects fresh bytes', $fetch( $white, array( 'X-Build: next' ) )[1], $white );
eq( 'custom provider uses its own PNG', $fetch( $white, array( 'X-Provider: r1' ) )[1], $white );
eq( 'custom revision hit', $fetch( '', array( 'X-Provider: r1' ) )[1], $white );
eq( 'new provider revision', $fetch( $black, array( 'X-Provider: r2' ) )[1], $black );
eq( 'unversioned external input requires a render', $fetch( $white, array( 'X-Provider: none' ) )[1], $white );
eq( 'unversioned external input cannot reuse', $fetch( $black, array( 'X-Provider: none' ) )[1], $black );
eq( 'a provider disappearing mid-render discards its output', $fetch( $white, array( 'X-Provider: ttl', 'X-Remove-Provider: yes' ) )[0], 503 );
eq( 'provider TTL enables reuse', $fetch( $black, array( 'X-Provider: ttl' ) )[1], $black );
eq( 'provider TTL hit', $fetch( '', array( 'X-Provider: ttl' ) )[1], $black );
$asset = array( 'X-Provider: asset' );
eq( 'supplied JPEG bytes', $fetch( $jpeg, $asset ), array( 200, $jpeg, \SpacePress\Validator::bytes( $jpeg ) ) );
eq( 'replacement asset changes validators without a provider revision', $fetch( $webp, array( ...$asset, 'If-None-Match: ' . \SpacePress\Validator::bytes( $jpeg ) ) ), array( 200, $webp, \SpacePress\Validator::bytes( $webp ) ) );
eq( 'asset access checked before a conditional hit', $fetch( $webp, array( ...$asset, 'X-Private: yes', 'If-None-Match: *' ) )[0], 404 );
eq( 'reject truncated WebP', $fetch( substr( $webp, 0, -1 ), $asset )[0], 503 );
eq( 'reject truncated JPEG', $fetch( substr( $jpeg, 0, -1 ), $asset )[0], 503 );
eq( 'a URL is not image bytes', $fetch( 'https://example.invalid/card.jpg', $asset )[0], 503 );
eq( 'reject ambiguous provider', $fetch( $jpeg, array( 'X-Provider: both' ) )[0], 503 );
eq( 'oversized assets are refused', $fetch( $jpeg, array( 'X-Provider: oversize' ) )[0], 503 );
eq( 'lazy WebP supplied by provider', $fetch( $webp, array( 'X-Provider: r3' ) )[1], $webp );
eq( 'warm WebP with no renderer', $fetch( '', array( 'X-Provider: r3' ) )[1], $webp );
eq( 'a redirect has no public card', $fetch( $white, array( 'X-Redirect: yes' ) )[0], 404 );
eq( 'a concurrent purge discards an unfinished render', $fetch( $white, array( 'X-Race: yes' ) )[0], 503 );
eq( 'revocation during rendering discards the result', $fetch( $white, array( 'X-Revoke: yes' ) )[0], 404 );
eq( 'invalid bytes are never served', $fetch( 'bad' )[0], 503 );
eq( 'failed attempts leave no stale card', $fetch( $black ), $first );
// Either worker can win the miss. Both responses must use the same published file.
do_action( 'sp_purge_urls', array( '/blog' . $image ) );
$multi = curl_multi_init();
$requests = array();
foreach ( array( $black, $white ) as $color ) {
	$ch = curl_init( $wp->url() . $image );
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_HTTPHEADER     => array( 'X-Color: ' . base64_encode( $color ) ),
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 15,
		)
	);
	curl_multi_add_handle( $multi, $ch );
	$requests[] = $ch;
}
do {
	curl_multi_exec( $multi, $running );
	if ( $running ) {
		curl_multi_select( $multi );
	}
} while ( $running );
$winner = curl_multi_getcontent( $requests[0] );
check( 'one of the submitted images won', in_array( $winner, array( $black, $white ), true ) );
eq( 'concurrent cold requests share the winner', curl_multi_getcontent( $requests[1] ), $winner );
eq( 'the shared result stays warm', $fetch( '' )[1], $winner );
foreach ( $requests as $ch ) {
	curl_multi_remove_handle( $multi, $ch );
}
finish( 'image_cache' );
