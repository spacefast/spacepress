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
	define( 'SP_IMAGE_BINARY', dirname( WP_CONTENT_DIR ) . '/renderer' );
	if ( isset( $_SERVER['HTTP_X_NO_STORE'] ) ) {
		add_filter( 'sp_image_cache_dir', '__return_false' );
	}
	if ( isset( $_SERVER['HTTP_X_SECOND_HOST'] ) ) {
		add_filter( 'sp_image_cache_dir', static fn () => dirname( WP_CONTENT_DIR ) . '/other-host' );
	}
	add_filter( 'sp_image_allowed', static fn ( $allow, $page, $path ) => $allow && '/blog/notes/hello/' === $page && $image === $path && ! isset( $_SERVER['HTTP_X_PRIVATE'] ), 10, 3 );
	if ( isset( $_SERVER['HTTP_X_ASKED'] ) ) {
		nocache_headers();
	}
	Images::serve(
		$image,
		'/blog/notes/hello/',
		isset( $_SERVER['HTTP_X_UNTRACKED'] ) ? '' : ( $_SERVER['HTTP_X_BUILD'] ?? 'main' ),
		static fn () => ! isset( $_SERVER['HTTP_X_DENIED'] ),
		static function () use ( $image ) {
			if ( isset( $_SERVER['HTTP_X_REDIRECT'] ) ) {
				\SpacePress\Render\Halt::redirect( '/new/', 302 );
			}
			if ( null === \SpacePress\db()->findFirst( 'posts', array( 'where' => array( 'slug' => 'hello' ) ), new \SpacePress\Viewer( null ) ) ) {
				return null;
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
			if ( isset( $_SERVER['HTTP_X_ASKS'] ) ) {
				nocache_headers();
			}
			if ( isset( $_SERVER['HTTP_X_REVOKE'] ) ) {
				$_SERVER['HTTP_X_DENIED'] = '1';
			}
			\SpacePress\Render\Reads::global( isset( $_SERVER['HTTP_X_NEW_READS'] ) ? 'replacement' : 'theme' );
			return array( 'html' => '<div>Card</div>', 'color' => $_SERVER['HTTP_X_COLOR'] ?? '' );
		}
	);
}, 100 );
PLUGIN,
		),
	)
);
// Exercise the real process bridge. A cold request without a color fails,
// so only a cached response can succeed when the renderer has no input.
file_put_contents(
	$wp->dir . '/renderer',
	'#!' . PHP_BINARY . "\n" . <<<'PHP'
<?php
$spec = json_decode( stream_get_contents( STDIN ), true, 512, JSON_THROW_ON_ERROR );
if ( 'render-image' !== $argv[1] || '<div>Card</div>' !== $spec['html'] || '' === $spec['color'] ) {
	exit( 1 );
}
echo base64_decode( $spec['color'] );
PHP
);
chmod( $wp->dir . '/renderer', 0700 );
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
		eq( 'managed image is a PNG', $seen['content-type'] ?? null, 'image/png' );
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
Cache::record( \SpacePress\Wp\Address::from( '/blog/notes/hello/' ), array(), array( 'global:layout' ) );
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
eq( 'a template that asks for no caching is drawn', $fetch( $black, array( 'X-Build: asks', 'X-Asks: yes' ) )[1], $black );
eq( 'and drawn again for the next request', $fetch( $white, array( 'X-Build: asks', 'X-Asks: yes' ) )[1], $white );
eq( 'a request that asked first is drawn too', $fetch( $white, array( 'X-Asked: yes' ) )[1], $white );
eq( 'and a purge stops it as any other', $fetch( $white, array( 'X-Asked: yes', 'X-Race: yes' ) )[0], 503 );
eq( 'untracked inputs bypass the cache', $fetch( $black, array( 'X-Untracked: yes' ) ), $first );
eq( 'untracked renders are never reused', $fetch( $white, array( 'X-Untracked: yes' ) )[1], $white );
eq( 'truncated renderer output is rejected', $fetch( substr( $black, 0, -1 ) )[0], 503 );
eq( 'a redirect has no public card', $fetch( $white, array( 'X-Redirect: yes' ) )[0], 404 );
eq( 'a concurrent purge discards an unfinished render', $fetch( $white, array( 'X-Race: yes' ) )[0], 503 );
eq( 'revocation during rendering discards the result', $fetch( $white, array( 'X-Revoke: yes' ) )[0], 404 );
eq( 'invalid bytes are never served', $fetch( 'bad' )[0], 503 );
eq( 'failed attempts leave no stale card', $fetch( $black ), $first );
$slot = glob( $wp->dir . '/private/images/site-*/*.card' )[0];
file_put_contents( $slot, substr( file_get_contents( $slot ), 0, -1 ) );
eq( 'a truncated cache hit regenerates before evaluating the old validator', $fetch( $white, array( 'If-None-Match: ' . $etag ) ), array( 200, $white, \SpacePress\Validator::bytes( $white ) ) );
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

// Bounded TTL (`maxAge`) caches cards on private disk and expires cleanly when past its timestamp.
$ttl_renders = 0;
$ttl_image   = '/blog/__sp/og/docs/getting-started/image';
/** The TTL card through the cache: a render (counted) gives $bytes. */
$remember    = static function ( string $bytes, int $ttl ) use ( &$ttl_renders, $ttl_image ): ?string {
	return \SpacePress\Render\ImageCache::remember(
		$ttl_image,
		'rev-ttl-1',
		static function () use ( &$ttl_renders, $bytes ): ?string {
			++$ttl_renders;
			return $bytes;
		},
		$ttl
	);
};
$ttl_bytes = $remember( $black, 3600 );
eq( 'ttl card renders once on cold miss', array( $ttl_renders, $ttl_bytes ), array( 1, $black ) );
$ttl_hit = $remember( $white, 3600 );
eq( 'ttl card serves from private disk cache within maxAge', array( $ttl_renders, $ttl_hit ), array( 1, $black ) );
$offset = strlen( $ttl_image ) + 1 + 64;
foreach ( glob( $wp->dir . '/private/images/site-*/*.card' ) ?: array() as $card_file ) {
	$raw = file_get_contents( $card_file );
	if ( is_string( $raw ) && str_starts_with( $raw, $ttl_image . "\n" ) ) {
		file_put_contents( $card_file, substr( $raw, 0, $offset ) . pack( 'N', time() - 1 ) . substr( $raw, $offset + 4 ) );
	}
}
$ttl_expired = $remember( $white, 3600 );
eq( 'expired ttl card re-renders after maxAge', array( $ttl_renders, $ttl_expired ), array( 2, $white ) );
$ttl_zero = $remember( $black, 0 );
eq( 'zero ttl bypasses private disk cache', array( $ttl_renders, $ttl_zero ), array( 3, $black ) );

// ImageAssets::fonts_revision() changes when font stamps change and stays empty when no fonts are active.
eq( 'empty font list yields empty revision suffix', \SpacePress\Wp\ImageAssets::fonts_revision( array() ), '' );
$rev_a = \SpacePress\Wp\ImageAssets::fonts_revision(
	array( array( 'path' => '/fonts/brand.woff2', 'family' => 'Brand', 'weight' => 600.0, 'stamp' => '100:1000' ) )
);
$rev_b = \SpacePress\Wp\ImageAssets::fonts_revision(
	array( array( 'path' => '/fonts/brand.woff2', 'family' => 'Brand', 'weight' => 600.0, 'stamp' => '100:2000' ) )
);
check( 'font revision has :fonts- prefix', str_starts_with( $rev_a, ':fonts-' ) );
check( 'font revision changes when stamp changes', $rev_a !== $rev_b );

// A card loads only the fonts of families its markup names, within the per-render byte budget.
$font_dir = sys_get_temp_dir() . '/sp-card-fonts-' . bin2hex( random_bytes( 4 ) );
mkdir( $font_dir );
$candidates = array();
foreach ( array( 'Brand', 'Brand', 'Other', 'Code' ) as $i => $family ) {
	file_put_contents( "$font_dir/$i.woff2", str_repeat( 'x', 64 ) );
	$candidates[] = array(
		'path'   => "$font_dir/$i.woff2",
		'family' => $family,
		'stamp'  => (string) $i,
	);
}
$card_fonts = static function ( string $html ) use ( $candidates ): array {
	$spec = \SpacePress\Wp\ImageAssets::spec( \SpacePress\Wp\Runtime::plugin(), $html, $candidates );
	return array_map( static fn ( array $f ): string => basename( $f['path'] ), $spec['fonts'] ?? array() );
};
eq( 'a card naming one family loads only its faces', $card_fonts( '<div style="width:100%;font-family:\'Brand\', Inter"><span>Hi</span></div>' ), array( '0.woff2', '1.woff2' ) );
eq( 'nested font-family declarations count', $card_fonts( '<div style="color:red; font-family: Brand"><span style="font-family:&quot;Code&quot;,monospace">x</span></div>' ), array( '0.woff2', '1.woff2', '3.woff2' ) );
eq( 'the font shorthand names a family too', $card_fonts( '<div style="font: 700 64px Code, monospace">Hi</div>' ), array( '3.woff2' ) );
eq( 'a family whose name contains another loads only itself', $card_fonts( '<div style="font-family:\'Brand Display\', Other">Hi</div>' ), array( '2.woff2' ) );
eq( 'a digit in a family name is not a font size', $card_fonts( '<div style="font-family:\'Brand 2 Code\'">Hi</div>' ), array() );
eq( 'a comma inside a quoted name is part of the name', $card_fonts( '<div style="font-family:&quot;Brand, Display&quot;, Code">Hi</div>' ), array( '3.woff2' ) );
eq( 'a card naming no bundled family loads none', $card_fonts( '<div style="font-family:Inter">Hi</div>' ), array() );
array_map( 'unlink', glob( "$font_dir/*" ) );
rmdir( $font_dir );

finish( 'image_cache' );
