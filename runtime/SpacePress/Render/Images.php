<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Validator;
use SpacePress\Wp\Plugin;

/** Social cards are public representations. Authorize the source page even on a conditional hit. */
final class Images {

	private const PREFIX = '/__sp/og/';
	private const SUFFIX = 'image';

	public static function register(): void {
		ImageCache::register();
	}

	/** Both paths are relative to the site's home URL. */
	public static function path( string $page ): string {
		$segments = array_map( static fn ( string $segment ): string => rawurlencode( rawurldecode( $segment ) ), explode( '/', trim( $page, '/' ) ) );
		$path     = implode( '/', $segments );
		return self::PREFIX . ( '' === $path ? '' : $path . '/' ) . self::SUFFIX;
	}

	/** Return the unique home-relative source path or null for a malformed image address. */
	public static function source( string $path ): ?string {
		if ( ! str_starts_with( $path, self::PREFIX ) || ! str_ends_with( $path, '/' . self::SUFFIX ) ) {
			return null;
		}
		foreach ( explode( '/', substr( $path, 1 ) ) as $segment ) {
			$value = rawurldecode( $segment );
			if ( '' === $value || '.' === $value || '..' === $value || rawurlencode( $value ) !== $segment
				|| ! mb_check_encoding( $value, 'UTF-8' ) || preg_match( '~[\\\\/\x00-\x1f\x7f]~', $value ) ) {
				return null;
			}
		}
		$page = '/' . substr( $path, strlen( self::PREFIX ), -strlen( '/' . self::SUFFIX ) );
		return self::path( $page ) === $path ? $page : null;
	}

	/** A purge names root-relative paths, including the home directory. */
	public static function managed( string $path ): bool {
		if ( ! str_contains( $path, self::PREFIX ) ) {
			return false;
		}
		$base = rtrim( (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH ), '/' );
		return str_starts_with( $path, $base . '/' ) && null !== self::source( substr( $path, strlen( $base ) ) );
	}

	private static function allowed( string $image, string $page, callable $allowed ): bool {
		$plugin = Plugin::instance();
		return null !== $plugin && RoutePlan::requestAllowsSharing( $plugin ) && ! is_user_logged_in()
			&& apply_filters( 'sp_image_allowed', true, $page, $image ) && $allowed()
			&& array() === preg_grep( '/^set-cookie:/i', headers_list() );
	}

	private static function bytes( string $image, string $page, string $revision, callable $allowed, callable $template, int $ttl = DAY_IN_SECONDS ): ?string {
		if ( ! self::managed( $image ) || ( $_SERVER['REQUEST_URI'] ?? '' ) !== $image || ! self::allowed( $image, $page, $allowed ) ) {
			Halt::notFound();
		}
		$bytes = ImageCache::remember(
			$image,
			$revision,
			static function () use ( $image, $page, $allowed, $template ): ?string {
				$spec = $template();
				if ( null === $spec ) {
					Halt::notFound();
				}
				$png = ImageRenderer::render( $spec );
				if ( ! self::allowed( $image, $page, $allowed ) ) {
					Halt::notFound();
				}
				return $png;
			},
			$ttl
		);
		// The host can revoke access while this request waits behind another renderer.
		if ( ! self::allowed( $image, $page, $allowed ) ) {
			Halt::notFound();
		}
		return $bytes;
	}

	/**
	 * @param callable(): bool    $allowed  Public route and item visibility, including on hits.
	 * @param callable(): ?array  $template Compiled image description for the anonymous visitor.
	 */
	public static function serve( string $image, string $page, string $revision, callable $allowed, callable $template, int $ttl = DAY_IN_SECONDS ): never {
		$status = 503;
		$bytes  = null;
		try {
			// A lagging replica could otherwise supply old content under a new cache version.
			Plugin::instance()?->connection()->pin_primary();
			$bytes = self::bytes( $image, $page, $revision, $allowed, $template, $ttl );
		} catch ( Halt | \SpacePress\HttpError ) {
			$status = 404;
		} catch ( \Throwable $error ) {
			error_log( 'SpacePress image failed: ' . $error::class );
		}
		Cache::send( Cache::PRIVATE );
		header( 'X-Content-Type-Options: nosniff' );
		if ( null === $bytes ) {
			status_header( $status );
			exit;
		}
		$etag = Validator::bytes( $bytes );
		header( 'Content-Type: image/png' );
		header( 'ETag: ' . $etag );
		if ( Validator::matches( $etag ) ) {
			status_header( 304 );
			exit;
		}
		status_header( 200 );
		if ( 'HEAD' !== strtoupper( (string) ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) ) ) {
			echo $bytes;
		}
		exit;
	}
}
