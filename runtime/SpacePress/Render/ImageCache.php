<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Live\Versions;
use SpacePress\Wp\Address;
use SpacePress\Wp\CompositeStore;
use SpacePress\Wp\Connection;
use SpacePress\Wp\DbError;
use SpacePress\Wp\LockBusy;
use SpacePress\Wp\Plugin;
use SpacePress\Wp\WpFiles;

/**
 * A private, bounded cache. The URL determines the slot so a purge reaches every build.
 * The full key, including the build and host, must match before a slot can be reused.
 * Collisions only evict a file. Nothing under this directory is served by the web server.
 */
final class ImageCache {

	public static function register(): void {
		add_action( 'sp_purge_urls', array( self::class, 'purge' ), 0 );
	}

	private static function directory(): ?string {
		$root = apply_filters( 'sp_image_cache_dir', defined( 'SP_IMAGE_CACHE_DIR' ) ? SP_IMAGE_CACHE_DIR : '' );
		if ( '' === $root ) {
			$private = WpFiles::private_root();
			if ( null === $private ) {
				return null;
			}
			$root = $private . '/images';
		}
		if ( ! is_string( $root ) || wp_is_stream( $root ) || ! path_is_absolute( $root ) || '' === trim( $root, '/\\' ) ) {
			return null;
		}
		return rtrim( $root, '/\\' ) . '/site-' . get_current_blog_id();
	}

	// The shared counters outlive a disk failure and cover hosts with separate private roots.
	// Every purge interrupts unfinished renders. Only affected slots lose published bytes.
	private const KIND = '@image';

	private static function slot( string $url ): string {
		return 'slot-' . substr( hash( 'sha256', $url ), 0, 2 );
	}

	/** @return array{int, int, int} */
	private static function versions( Connection $db, string $slot ): array {
		return Versions::read( $db, array( array( self::KIND, 'render' ), array( self::KIND, 'all' ), array( self::KIND, $slot ) ), true );
	}

	/** A different read set must never leave the old copy reusable on another server. */
	public static function retire( string $image ): void {
		Versions::advance( Plugin::instance()->connection(), self::KIND, array( self::slot( $image ) ) );
	}

	/** @param list<string> $paths root-relative paths, or the whole-host marker */
	public static function purge( array $paths ): void {
		$all   = in_array( '/*', $paths, true );
		$base  = \SpacePress\Wp\AppRouter::homePath();
		$slots = array();
		foreach ( $paths as $path ) {
			if ( $all || ! str_starts_with( $path, $base . '/' ) || str_contains( $path, '?' ) ) {
				continue;
			}
			// A direct WordPress edit can announce just the source page.
			$image                         = Images::managed( $path ) ? $path : $base . Images::path( substr( $path, strlen( $base ) ) );
			$slots[ self::slot( $image ) ] = true;
		}
		$scopes = $all ? array( 'all' ) : array_keys( $slots );
		sort( $scopes, SORT_STRING );
		$db = Plugin::instance()->connection();
		try {
			Versions::advance( $db, self::KIND, array( 'render', ...$scopes ) );
		} catch ( DbError ) {
			// A single failed batch must not strand stale files on other hosts.
			try {
				Versions::advance( $db, self::KIND, array( 'render', 'all' ) );
			} catch ( DbError $error ) {
				if ( array() === $paths ) {
					throw $error; // Wp\Purges is about to read the index, and purges the whole host instead
				}
				// The host's page cache listens on the same action, and must still hear of the write.
				error_log( 'SpacePress image cache purge failed: ' . $error::class );
			}
		}
	}

	private static function discard( string $file ): bool {
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A concurrent purge may already have removed this slot.
		return @unlink( $file ) || ! file_exists( $file );
	}

	/** Each file stores the exact URL on its first line, then a SHA-256 key, Unix expiry and image bytes. */
	private static function owner( string $file ): ?string {
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A missing slot has no owner.
		$handle = @fopen( $file, 'rb' );
		if ( false === $handle ) {
			return null;
		}
		$line = fgets( $handle, 2048 );
		fclose( $handle );
		return false === $line ? null : rtrim( $line, "\n" );
	}

	/** @param array{int, int, int} $versions */
	private static function prefix( string $image, string $key, array $versions ): string {
		return $image . "\n" . hash( 'sha256', "$key:{$versions[1]}:{$versions[2]}" );
	}

	/** @return array{?string, int} The matching image, if any, and the generation for a cold render. */
	private static function read( Connection $db, string $slot, string $file, string $image, string $key ): array {
		$offset = strlen( $image ) + 1 + 64;
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Missing slots are ordinary misses.
		$data = @file_get_contents( $file, false, null, 0, $offset + 5 + ImageRenderer::OUTPUT_LIMIT );
		// Check the shared state after reading the file, including on conditional requests.
		$versions = self::versions( $db, $slot );
		if ( false === $data || strlen( $data ) <= $offset + 4 || ! str_starts_with( $data, self::prefix( $image, $key, $versions ) )
			|| unpack( 'N', $data, $offset )[1] <= time() ) {
			return array( null, $versions[0] );
		}
		$png = substr( $data, $offset + 4 );
		return array( ImageRenderer::is_png( $png ) ? $png : null, $versions[0] );
	}

	/** Retire the previous file before replacing its read set, including on a slot collision. */
	private static function record( string $file, string $image, array $reads, array $also ): bool {
		$old = self::owner( $file );
		if ( null !== $old && ! self::discard( $file ) ) {
			return false;
		}
		try {
			if ( null !== $old && $old !== $image && Images::managed( $old ) && self::slot( $old ) === self::slot( $image ) ) {
				Cache::record( Address::from( $old ), array(), replacing: static fn () => self::retire( $old ) );
			}
			return Cache::record( Address::from( $image ), $reads, $also, replacing: static fn () => self::retire( $image ) );
		} catch ( DbError ) {
			return false;
		}
	}

	/** @param callable(): ?string $generate */
	public static function remember( string $image, string $revision, callable $generate, int $ttl = DAY_IN_SECONDS ): ?string {
		$ttl   = max( 0, min( $ttl, DAY_IN_SECONDS ) );
		$store = Plugin::instance()?->app()->store;
		if ( '' === $revision || $ttl <= 0 || ! $store instanceof CompositeStore || false === has_action( 'sp_purge_urls', array( self::class, 'purge' ) ) ) {
			return $generate();
		}
		$db   = $store->db;
		$slot = self::slot( $image );
		$dir  = self::directory();
		if ( null === $dir || Cache::asked() || strlen( $image ) > 2046 || ! Cache::shareable( Address::from( $image ), array() ) || ! wp_mkdir_p( $dir ) || ! is_writable( $dir ) ) {
			$before = self::versions( $db, $slot );
			$bytes  = $generate();
			return self::versions( $db, $slot ) === $before ? $bytes : null;
		}
		$key   = hash( 'sha256', json_encode( array( 'takumi-v1', home_url( '/' ), $image, $revision, $ttl ), JSON_THROW_ON_ERROR ) );
		$file  = $dir . '/' . substr( $slot, -2 ) . '.card';
		[$hit] = self::read( $db, $slot, $file, $image, $key );
		if ( null !== $hit ) {
			return $hit;
		}
		try {
			return $db->locked(
				$db->siteLockName( 'sp:image:', $slot ),
				10,
				static function () use ( $image, $db, $slot, $file, $key, $ttl, $generate ): ?string {
					[$hit, $before] = self::read( $db, $slot, $file, $image, $key );
					if ( null !== $hit ) {
						return $hit;
					}
					$bytes = Reads::during( $generate, $reads, $also );
					if ( null === $bytes ) {
						return null;
					}
					// A template that asked for no caching is drawn for this request alone.
					$recorded = ! Cache::asked() && self::record( $file, $image, $reads, $also );
					$current  = self::versions( $db, $slot );
					if ( $before !== $current[0] ) {
						return null;
					}
					if ( $recorded ) {
						self::publish( $file, self::prefix( $image, $key, $current ) . pack( 'N', time() + $ttl ) . $bytes );
					}
					// Even a failed write must not return a result invalidated mid-render.
					return self::versions( $db, $slot ) === $current ? $bytes : null;
				}
			);
		} catch ( LockBusy ) {
			return null;
		}
	}

	/** The versioned prefix makes a late rename harmless even after a concurrent purge. */
	private static function publish( string $file, string $data ): void {
		$tmp = $file . '.tmp';
		try {
			// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- An unavailable cache leaves the live response usable.
			if ( strlen( $data ) === @file_put_contents( $tmp, $data ) ) {
				// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A failed publish only disables reuse.
				@rename( $tmp, $file );
			}
		} finally {
			self::discard( $tmp );
		}
	}
}
